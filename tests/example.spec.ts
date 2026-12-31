import { test, expect } from '@playwright/test';

<<<<<<< HEAD
test.beforeEach(async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  await page.waitForTimeout(2000);
});

test.skip('test01',async ({page})=>{
await expect(page.getByRole('heading', { name: 'Welcome to the-internet' })).toBeVisible();
})

  test.skip('test02',async ({page})=>{
    await page.getByRole('link', { name: 'Form Authentication' }).click();  
    await expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: ' Login' }).click();
    await page.waitForTimeout(2000);
    await expect(page.locator('//div[@id="flash"]')).toBeVisible();
  });

  test.skip('test03',async ({page})=>{
    await page.locator('//a[text()="WebSocket"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    const vis:boolean = await page.getByRole('link', { name: 'WebSocket' }).isVisible();
    await page.waitForTimeout(2000);
    if(vis){
      console.log("WebSocket link is visible: "+vis);
    }
      else{
  console.log("WebSocket link is not visible: "+vis);
      }
  });

  test.skip('test04',async ({page})=>{
    await page.locator('//a[text()="Checkboxes"]').click();
    let checkbox:boolean=await page.locator('(//input[@type="checkbox"])[2]').isChecked();
    if(checkbox){
      console.log("is checked : "+checkbox);
    }
    else{
      console.log("is not checked : "+checkbox);
    }
  });

  test.skip('test05',async ({page})=>{
    await page.locator('a[href="/form_validation"]').click();
    await page.locator('input[id="username"]').fill("test01");
    await page.locator('input[id="username"]').press('Enter');
    await page.waitForTimeout(2000);
  });

  test.skip('test06',async ({page})=>{
    await page.locator('//a[text()="Hovers"]').click();
    await page.waitForTimeout(2000);
    for(let i=1;i<=3;i++){
    await page.locator(('(//img[@alt="User Avatar"])['+i+']')).hover();
    const val1=await page.locator('(//div[@class="figcaption"]/h5)['+i+']').textContent();
    console.log("User Name is : "+val1); 
    }
    
  });

  test.skip('test07',async ({page})=>{
  await page.locator('//a[text()="Dropdown"]').click();
  //await page.locator('select[id="dropdown"]').selectOption('Option 1');
  await page.locator('select[id="dropdown"]').selectOption({index: 2});
  await page.waitForTimeout(2000);
  const varstr=await page.locator('select[id="dropdown"]').innerText();
  console.log("Selected Option is : "+varstr);
  });

  test.skip('test08',async ({page})=>{
    await page.locator('//a[text()="File Upload"]').click();
    await page.locator('//input[@id="file-upload"]').setInputFiles(['C:/Users/ManjeshaV/Downloads/Document Validations - Copy.xlsx']);
    await page.waitForTimeout(5000);
    await page.locator('//input[@id="file-submit"]').click()
    const str=await page.locator('//h3[text()="File Uploaded!"]').isVisible();
    console.log("File Uploaded Successfully : "+str);
  })

  test('test09 hard/soft assertions',async ({page})=>{
    const a = "Hello World";
    const b = "rock";
    expect.soft(a).toContain(b);
    expect(a).toContain(b);
    console.log("Soft Assertion is executed");
  })
=======
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});


>>>>>>> f0749a1f1dac99fec8f2d92a419497bc9a95445d

