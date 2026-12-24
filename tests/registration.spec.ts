import { Page } from '@playwright/test';
import {test,expect} from '@playwright/test';
import { registrationPage } from "../pageobject/page-steps/registration-steps";
import config from "../config/config.json" with { type: 'json' };
import testdata from "../testdata/testdata.json" with { type: 'json' };

let regPage: registrationPage;


test.beforeEach(async ({ page }) => {
    regPage = new registrationPage(page);
    await page.goto(config.URL);
})

test('Verify that user can register successfully', async () => {
    const data = testdata.RegistrationForm;
    await regPage.verifyHomePageisVisible();
    await regPage.clickSignUpLink();
    await regPage.verifyNewUserisVisible();
    await regPage.enterNameAndEmail(data.username, data.emailaddress);
   // await regPage.clickSignUpButton();
    await regPage.verifyAccountInformationisVisible();
    await regPage.fillDetails(data.name, data.password, data.day, data.month, data.year, data.firstName, data.lastName, data.address, data.country, data.state, data.city, data.zipcode, data.mobileNumber,data.emailaddress,data.username);
    //await regPage.clickCreateAccountButton();
});

test.skip('mouseHover',async () =>{
    await regPage.mouseHover();
})

test.skip('Ifrmaes',async ({page}) =>{
   await page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/#Open%20New%20Tab');
    await regPage.handleIframe();
});


