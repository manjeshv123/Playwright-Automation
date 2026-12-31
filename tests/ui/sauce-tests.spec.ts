import{test,expect} from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons";
import { SauceLoginSteps } from "../../page-objects/page-steps/sauce-login-steps";
import data from "../../testdata/ui/data.json";


let web:WebCommons;
let login: SauceLoginSteps;

test.beforeEach(async ({ page }) => {
    web = new WebCommons(page);
    login = new SauceLoginSteps(page);
});

test('verify Application Launch', async () => {
    await login.launchApplication();
});

test('verify Login Page is launched successfully', async () => {
    await login.launchApplication();
    await login.verifyLoginPageIsLaunchedSuccessfully();
});

test('verify Login with valid credentials', async () => {
    const testdata = data['Saucelab'];
    await login.launchApplication();
    await login.enterCredentials(testdata.username, testdata.password);
    await login.clickOnLogin();
    await login.verifyLoginSuccessMessageIsDisplayed();
});