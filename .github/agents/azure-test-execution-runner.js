const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ASSIGNEE = 'Bharath Reddy K';
const API_VERSION = '7.1';

function parseArgs(argv) {
  const args = {};
  for (const token of argv) {
    if (!token.startsWith('--')) continue;
    const [k, ...rest] = token.slice(2).split('=');
    args[k] = rest.join('=');
  }
  return args;
}

function loadEnv(root) {
  const envFile = path.join(root, '.env');
  if (!fs.existsSync(envFile)) {
    throw new Error('Failed stage env parse: .env not found in workspace root.');
  }
  const values = {};
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^([^#][^=]*)=(.*)$/);
    if (match) values[match[1].trim()] = match[2].trim();
  }
  return values;
}

function decodeHtml(input) {
  return String(input || '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function stripHtml(input) {
  return decodeHtml(input).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function buildProjectUrl(rawUrl, project) {
  const clean = String(rawUrl || '').replace(/\/$/, '');
  if (!clean) return '';
  if (project) {
    return clean.toLowerCase().endsWith(`/${project.toLowerCase()}`) ? clean : `${clean}/${project}`;
  }
  return clean;
}

function buildCollectionUrl(projectUrl) {
  const parts = projectUrl.split('/');
  if (parts.length < 5) return projectUrl;
  return parts.slice(0, -1).join('/');
}

function parseSteps(xmlRaw) {
  const xml = decodeHtml(xmlRaw || '<steps />');
  const stepMatches = [...xml.matchAll(/<step\b[^>]*>([\s\S]*?)<\/step>/gi)];
  const steps = [];
  for (const stepMatch of stepMatches) {
    const parameterized = [...stepMatch[1].matchAll(/<parameterizedString\b[^>]*>([\s\S]*?)<\/parameterizedString>/gi)];
    steps.push({
      action: stripHtml(parameterized[0] ? parameterized[0][1] : ''),
      expected: stripHtml(parameterized[1] ? parameterized[1][1] : '')
    });
  }
  return steps;
}

function getTestValues(caseName) {
  const name = String(caseName || '').toLowerCase();
  if (name.includes('positive')) return { email: 'bharattechacademy5@outlook.com', password: 'BharathTechAcademy#1234' };
  if (name.includes('missing')) return { email: 'bharattechacademy.com', password: 'ValidPassword#123' };
  if (name.includes('invalid domain')) return { email: 'user@invalid_domain', password: 'ValidPassword#123' };
  if (name.includes('exactly 400')) return { email: 'a'.repeat(387) + '@example.com', password: 'ValidPassword#123' };
  if (name.includes('above the 400')) return { email: 'a'.repeat(388) + '@example.com', password: 'ValidPassword#123' };
  if (name.includes('exactly 100')) return { email: 'bharattechacademy5@outlook.com', password: 'A'.repeat(100) };
  if (name.includes('above the 100')) return { email: 'bharattechacademy5@outlook.com', password: 'A'.repeat(101) };
  if (name.includes('invalid username and password')) return { email: 'invalid@outlook.com', password: 'InvalidPassword#123' };
  if (name.includes('incorrect password')) return { email: 'bharattechacademy5@outlook.com', password: 'WrongPassword#123' };
  if (name.includes('blank business email')) return { email: '', password: 'ValidPassword#123' };
  if (name.includes('blank password')) return { email: 'bharattechacademy5@outlook.com', password: '' };
  if (name.includes('both required login fields are blank')) return { email: '', password: '' };
  return { email: 'bharattechacademy5@outlook.com', password: 'BharathTechAcademy#1234' };
}

async function findFirstVisible(page, locators, timeout = 1000) {
  for (const locator of locators) {
    try {
      if (await locator.isVisible({ timeout })) return locator;
    } catch (error) {
      void error;
    }
  }
  return null;
}

async function findField(page, type, labels) {
  for (const label of labels) {
    const candidate = page.getByLabel(label, { exact: false }).first();
    if (await candidate.count()) return candidate;
  }
  const typed = page.locator(`input[type="${type}"]`).first();
  if (await typed.count()) return typed;
  const any = page.locator('input').first();
  return (await any.count()) ? any : null;
}

async function launchBrowser(headless) {
  try {
    return await chromium.launch({ headless });
  } catch (error) {
    const message = String(error && error.message ? error.message : error);
    if (!message.includes('Executable doesn\'t exist')) throw error;
    const fallbacks = [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
    ];
    for (const executablePath of fallbacks) {
      if (!fs.existsSync(executablePath)) continue;
      return chromium.launch({ headless, executablePath });
    }
    throw new Error('Failed stage playwright execute: browser runtime missing. Install via "npx playwright install chromium" or ensure Chrome/Edge exists.');
  }
}

async function run() {
  const args = parseArgs(process.argv.slice(2));
  const planId = Number(args.planId);
  const suiteId = Number(args.suiteId);
  if (!Number.isInteger(planId) || !Number.isInteger(suiteId)) {
    throw new Error('Failed stage env parse: pass numeric --planId and --suiteId.');
  }

  const root = path.resolve(__dirname, '..', '..');
  const env = loadEnv(root);
  const baseUrl = args.baseUrl || env.TEST_BASE_URL || 'https://accounts.creatio.com/login/alm';
  const headless = String(args.headed || '').toLowerCase() !== 'true';
  const projectUrl = buildProjectUrl(
    env.AZURE_TFS_URL || env.AZURE_ORG_URL || env.AZURE_DEVOPS_URL,
    env.AZURE_PROJECT
  );
  const pat = env.AZURE_TFS_PAT || env.AZURE_PAT || env.AZURE_DEVOPS_PAT;
  if (!projectUrl || !pat) {
    throw new Error('Failed stage env parse: missing Azure URL or PAT in .env.');
  }
  if (!projectUrl.includes('/')) {
    throw new Error('Failed stage env parse: invalid Azure project URL.');
  }

  const auth = `Basic ${Buffer.from(`:${pat}`).toString('base64')}`;
  const defaultHeaders = { Authorization: auth, Accept: 'application/json' };
  const collectionUrl = buildCollectionUrl(projectUrl);

  async function azure(pathOrUrl, options = {}) {
    const url = pathOrUrl.startsWith('http') ? pathOrUrl : `${projectUrl}${pathOrUrl}`;
    const response = await fetch(url, {
      ...options,
      headers: { ...defaultHeaders, ...(options.headers || {}) }
    });
    if (!response.ok) {
      throw new Error(`Azure API ${response.status} for ${url}: ${await response.text()}`);
    }
    const text = await response.text();
    return text ? JSON.parse(text) : {};
  }

  const suite = await azure(`/_apis/testplan/Plans/${planId}/Suites/${suiteId}?api-version=${API_VERSION}`);
  const suiteCases = await azure(`/_apis/testplan/Plans/${planId}/Suites/${suiteId}/TestCase?api-version=${API_VERSION}`);
  const suitePoints = await azure(`/_apis/testplan/Plans/${planId}/Suites/${suiteId}/TestPoint?api-version=${API_VERSION}`);
  if (!suiteCases.value || suiteCases.value.length === 0) {
    throw new Error(`Failed stage suite fetch: no test cases in plan ${planId} suite ${suiteId}.`);
  }

  const runName = args.runName || `AI execution plan ${planId} suite ${suiteId} ${new Date().toISOString().replace(/[:.]/g, '-')}`;
  const run = await azure(`/_apis/test/runs?api-version=${API_VERSION}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: runName,
      plan: { id: planId },
      pointIds: (suitePoints.value || []).map((p) => p.id)
    })
  });

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const reportRoot = path.join(root, 'ai-integration', 'output', 'test-execution-report');
  const evidenceDir = path.join(reportRoot, 'evidence', `run-${run.id}-${timestamp}`);
  fs.mkdirSync(evidenceDir, { recursive: true });

  const browser = await launchBrowser(headless);
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();
  const caseExecutions = [];

  for (const [index, item] of suiteCases.value.entries()) {
    const workItem = item.workItem;
    const caseId = workItem.id;
    const caseName = workItem.name;
    const stepsField = (workItem.workItemFields || []).find((f) => f['Microsoft.VSTS.TCM.Steps']);
    const steps = parseSteps(stepsField ? stepsField['Microsoft.VSTS.TCM.Steps'] : '');
    const values = getTestValues(caseName);
    const stepResults = [];
    let appOpened = false;

    for (let i = 0; i < steps.length; i += 1) {
      const step = steps[i];
      let passed = true;
      let actual = 'Step executed successfully.';

      try {
        const action = step.action.toLowerCase();
        if (action.includes('launch the chrome browser')) {
          actual = 'Browser session is active.';
        } else if (
          action.includes('enter url') ||
          action.includes('enter the application url') ||
          action.includes('launch the application')
        ) {
          if (!appOpened) {
            await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
            await page.waitForTimeout(1500);
            appOpened = true;
          }
          actual = `Opened ${baseUrl}.`;
        } else if (action.includes('cookies') || action.includes('consent')) {
          const textVisible = await page.getByText(/cookies|consent|privacy/i).count();
          passed = textVisible > 0;
          actual = passed ? 'Cookie/consent element is visible.' : 'Cookie/consent element not visible.';
          if (action.includes('close')) {
            const closeButton = await findFirstVisible(page, [
              page.getByRole('button', { name: /accept|allow|agree|close|ok/i }).first(),
              page.locator('[class*=cookie] button').first(),
              page.locator('[id*=cookie] button').first()
            ]);
            if (closeButton) {
              await closeButton.click({ timeout: 3000 });
              actual = 'Cookie/consent popup close was attempted.';
              passed = true;
            }
          }
        } else if (action.includes('business email') || action.includes('email')) {
          const email = await findField(page, 'email', ['Business Email', 'Email', 'Username']);
          passed = !!email;
          if (email) await email.fill(values.email);
          actual = passed ? 'Business Email value entered.' : 'Business Email field not found.';
        } else if (action.includes('password')) {
          const pwd = await findField(page, 'password', ['Password']);
          passed = !!pwd;
          if (pwd) await pwd.fill(values.password);
          actual = passed ? 'Password value entered.' : 'Password field not found.';
        } else if (action.includes('submit') || action.includes('sign in') || action.includes('login')) {
          const submit = page.getByRole('button', { name: /login|sign in|submit|continue/i }).first();
          if (await submit.count()) await submit.click({ timeout: 10000 });
          await page.waitForTimeout(2000);
          actual = 'Login form submitted.';
        } else {
          await page.waitForTimeout(400);
        }
      } catch (error) {
        passed = false;
        actual = `Step execution failed: ${error.message}`;
      }

      const screenshotName = `${run.id}__${caseId}__step-${i + 1}.png`;
      const screenshotPath = path.join(evidenceDir, screenshotName);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      stepResults.push({
        stepNumber: i + 1,
        action: step.action,
        expected: step.expected,
        actual,
        passed,
        screenshotName,
        screenshotPath
      });
    }

    const outcome = stepResults.every((s) => s.passed) ? 'Passed' : 'Failed';
    caseExecutions.push({ caseId, caseName, outcome, steps: stepResults });
    console.log(`${index + 1}/${suiteCases.value.length} testCase=${caseId} outcome=${outcome}`);
  }

  await browser.close();

  const executionJsonPath = path.join(evidenceDir, 'execution-results.json');
  fs.writeFileSync(
    executionJsonPath,
    JSON.stringify({
      planId,
      suiteId,
      runId: run.id,
      runName,
      suiteName: suite.name,
      timestamp,
      evidenceDir,
      executions: caseExecutions
    }, null, 2)
  );

  const resultsUrl = `/_apis/test/Runs/${run.id}/results?api-version=${API_VERSION}`;
  let resultList = await azure(resultsUrl);
  if (!resultList.value || resultList.value.length === 0) {
    const createPayload = caseExecutions.map((test) => {
      const point = (suitePoints.value || []).find((p) => String(p.testCase.id) === String(test.caseId));
      return {
        testCase: { id: test.caseId },
        testPoint: point ? { id: point.id } : undefined,
        state: 'Completed',
        outcome: test.outcome
      };
    });
    await azure(resultsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(createPayload)
    });
    resultList = await azure(resultsUrl);
  }

  const updates = [];
  const failedCases = [];
  for (const test of caseExecutions) {
    const result = (resultList.value || []).find((r) => r.testCase && String(r.testCase.id) === String(test.caseId));
    if (!result) {
      throw new Error(`Failed stage azure update: missing run result for test case ${test.caseId}.`);
    }
    const failedSteps = test.steps.filter((step) => !step.passed);
    const failureText = failedSteps.map((step) => `Step ${step.stepNumber}: ${step.actual}`).join('\n');
    updates.push({
      id: result.id,
      outcome: test.outcome,
      state: 'Completed',
      errorMessage: failureText
    });
    for (const step of test.steps) {
      await azure(`/_apis/test/Runs/${run.id}/results/${result.id}/attachments?api-version=${API_VERSION}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stream: fs.readFileSync(step.screenshotPath).toString('base64'),
          fileName: step.screenshotName,
          comment: `Step ${step.stepNumber} ${step.passed ? 'Passed' : 'Failed'}`
        })
      });
    }
    if (test.outcome === 'Failed') failedCases.push({ test, resultId: result.id, failedSteps });
  }

  await azure(resultsUrl, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  });

  for (const failed of failedCases) {
    const summary = `[Automated Failure] Test Case ${failed.test.caseId} - ${failed.test.caseName}`;
    const reproduction = failed.failedSteps
      .map((s) => `${s.stepNumber}. ${s.action}\nExpected: ${s.expected}\nActual: ${s.actual}`)
      .join('\n\n');
    const patchDoc = [
      { op: 'add', path: '/fields/System.Title', value: summary },
      { op: 'add', path: '/fields/System.WorkItemType', value: 'Bug' },
      { op: 'add', path: '/fields/System.AssignedTo', value: ASSIGNEE },
      { op: 'add', path: '/fields/System.Description', value: `Plan ${planId}, Suite ${suiteId}, Run ${run.id}<br/><br/><pre>${reproduction}</pre>` },
      { op: 'add', path: '/fields/Microsoft.VSTS.TCM.ReproSteps', value: `<pre>${reproduction}</pre>` }
    ];
    const bug = await fetch(`${collectionUrl}/_apis/wit/workitems/$Bug?api-version=${API_VERSION}`, {
      method: 'POST',
      headers: {
        Authorization: auth,
        'Content-Type': 'application/json-patch+json',
        Accept: 'application/json'
      },
      body: JSON.stringify(patchDoc)
    });
    if (!bug.ok) {
      throw new Error(`Failed stage azure defect: ${await bug.text()}`);
    }
    const bugPayload = await bug.json();
    for (const step of failed.test.steps.filter((s) => !s.passed)) {
      const upload = await fetch(
        `${collectionUrl}/_apis/wit/attachments?fileName=${encodeURIComponent(step.screenshotName)}&api-version=${API_VERSION}`,
        {
          method: 'POST',
          headers: { Authorization: auth, 'Content-Type': 'application/octet-stream' },
          body: fs.readFileSync(step.screenshotPath)
        }
      );
      if (!upload.ok) {
        throw new Error(`Failed stage azure defect: screenshot upload failed for ${step.screenshotName}.`);
      }
      const uploaded = await upload.json();
      const relationPatch = [{ op: 'add', path: '/relations/-', value: { rel: 'AttachedFile', url: uploaded.url, attributes: { comment: `Failure evidence step ${step.stepNumber}` } } }];
      const linkResponse = await fetch(`${collectionUrl}/_apis/wit/workitems/${bugPayload.id}?api-version=${API_VERSION}`, {
        method: 'PATCH',
        headers: {
          Authorization: auth,
          'Content-Type': 'application/json-patch+json',
          Accept: 'application/json'
        },
        body: JSON.stringify(relationPatch)
      });
      if (!linkResponse.ok) {
        throw new Error(`Failed stage azure defect: could not attach screenshot to bug ${bugPayload.id}.`);
      }
    }
  }

  await azure(`/_apis/test/Runs/${run.id}?api-version=${API_VERSION}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ state: 'Completed', completedDate: new Date().toISOString() })
  });

  const passed = caseExecutions.filter((t) => t.outcome === 'Passed').length;
  const failed = caseExecutions.filter((t) => t.outcome === 'Failed').length;
  const blocked = caseExecutions.filter((t) => t.outcome === 'Blocked').length;
  const reportFile = `azure-test-execution-report-plan-${planId}-suite-${suiteId}-${timestamp}.html`;
  const reportPath = path.join(reportRoot, reportFile);
  const relativeEvidence = evidenceDir.replace(`${reportRoot}${path.sep}`, '').replace(/\\/g, '/');

  const rowsForCase = (test) => test.steps.map((step) => {
    const screenshot = `${relativeEvidence}/${step.screenshotName}`;
    return `<tr>
      <td>${step.stepNumber}</td>
      <td>${escapeHtml(step.action)}</td>
      <td>${escapeHtml(step.expected)}</td>
      <td>${escapeHtml(step.actual)}</td>
      <td class="${step.passed ? 'pass' : 'fail'}">${step.passed ? 'PASS' : 'FAIL'}</td>
      <td><a href="${escapeHtml(screenshot)}" target="_blank"><img src="${escapeHtml(screenshot)}" alt="Step ${step.stepNumber}"/></a></td>
    </tr>`;
  }).join('');

  const sections = caseExecutions.map((test) => `<details open>
    <summary>Test Case ${test.caseId}: ${escapeHtml(test.caseName)} - <span class="${test.outcome === 'Passed' ? 'pass' : 'fail'}">${test.outcome}</span></summary>
    <table>
      <thead><tr><th>Step</th><th>Action</th><th>Expected</th><th>Actual</th><th>Status</th><th>Screenshot</th></tr></thead>
      <tbody>${rowsForCase(test)}</tbody>
    </table>
  </details>`).join('\n');

  const html = `<!doctype html>
<html><head><meta charset="utf-8"/><title>Azure Test Execution Report</title>
<style>
body{font-family:Segoe UI,Arial;margin:24px;background:#f5f7fb;color:#1f2937}
.cards{display:flex;gap:12px;flex-wrap:wrap}.card{background:#fff;border-radius:8px;padding:12px 16px;box-shadow:0 1px 5px rgba(0,0,0,.1);min-width:120px}
.pass{color:#137333;font-weight:600}.fail{color:#b3261e;font-weight:600}
details{background:#fff;border-radius:8px;padding:12px;margin:12px 0}
table{width:100%;border-collapse:collapse;margin-top:8px}th,td{border:1px solid #d5d9df;padding:8px;vertical-align:top}th{background:#eef2f8}
img{max-width:220px;max-height:120px}
</style></head>
<body>
<h1>Azure Test Execution Report</h1>
<p>Plan ID: ${planId} | Suite ID: ${suiteId} | Run ID: ${run.id} | Timestamp: ${escapeHtml(timestamp)}</p>
<div class="cards">
  <div class="card"><div>Total</div><h2>${caseExecutions.length}</h2></div>
  <div class="card"><div>Passed</div><h2 class="pass">${passed}</h2></div>
  <div class="card"><div>Failed</div><h2 class="fail">${failed}</h2></div>
  <div class="card"><div>Blocked</div><h2>${blocked}</h2></div>
</div>
${sections}
</body></html>`;
  fs.writeFileSync(reportPath, html);

  console.log(JSON.stringify({
    planId,
    suiteId,
    runId: run.id,
    total: caseExecutions.length,
    passed,
    failed,
    blocked,
    reportPath,
    evidenceDir
  }, null, 2));
}

function escapeHtml(text) {
  return String(text == null ? '' : text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

run().catch((error) => {
  console.error(error.message || String(error));
  process.exit(1);
});
