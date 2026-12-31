import{test,expect} from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons";
import { SauceLoginSteps } from "../../page-objects/page-steps/sauce-login-steps";
import {AddToCartSteps} from "../../page-objects/page-steps/add-to-cart-steps";
import { PlaceOrderSteps } from "../../page-objects/page-steps/place-order-steps";
import data from "../../testdata/ui/data.json";


let web:WebCommons;
let login: SauceLoginSteps;
let placeorder: PlaceOrderSteps;
let addtocart:AddToCartSteps;

test.beforeEach(async ({ page }) => {
    web = new WebCommons(page);
    login = new SauceLoginSteps(page);
    addtocart = new AddToCartSteps(page);
    placeorder = new PlaceOrderSteps(page);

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

test('Add Items to Cart and Verify Cart Items Count', async () => {
    const testdata = data['Saucelab'];
   await login.launchApplication()
   await login.enterCredentials(testdata.username,testdata.password);
   await login.clickOnLogin();
   await login.verifyLoginSuccessMessageIsDisplayed();
   await addtocart.addItemsToCart();
   await addtocart.verifyCartItemsCount();
});

test.only('Place Order and Verify Checkout Success Message', async () => {
    const testdata = data['Saucelab'];
    await login.launchApplication(); 
    await login.enterCredentials(testdata.username,testdata.password);
    await login.clickOnLogin();
    await login.verifyLoginSuccessMessageIsDisplayed(); 
    await addtocart.addItemsToCart();
    await addtocart.verifyCartItemsCount();
    await addtocart.clickOnCartIcon();
    await placeorder.clickOnCheckout();
    await placeorder.enterCheckoutDetails(testdata.checkoutfirstname,testdata.checkoutlastname,testdata.checkoutzipcode);
    await placeorder.clickOnContinue();
    await placeorder.clickOnFinish();
    await placeorder.verifyCheckoutSuccessMessageIsDisplayed();
});
   
