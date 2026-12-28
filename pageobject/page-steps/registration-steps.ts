import { Page} from "@playwright/test";
import { UICommons } from "../../commons/ui/ui-commons";
import registration from "../../pageobject/page-elements/registration.json" with { type: 'json' };


export class registrationPage {

    page: Page
    webElement: UICommons

    constructor(page: Page) {
        this.page = page;
        this.webElement = new UICommons(page);
    }


    async verifyHomePageisVisible() {
        await this.webElement.verifyElementIsVisible(registration.verifyHomepge);

    }

    async clickSignUpLink() {
        await this.webElement.click(registration.singUpLink);
    }

    async verifyNewUserisVisible() {
        await this.webElement.verifyElementIsVisible(registration.newUserSignUp);
    }

    async enterNameAndEmail(name: string, email: string) {
        await this.webElement.fill(registration.userName, name);
        await this.webElement.fill(registration.emailadrs, email);
        await this.webElement.click(registration.signUpButton);
    }

    async clickSignUpButton() {
        await this.webElement.click(registration.signUpButton);
    }

    async verifyAccountInformationisVisible() {
        await this.webElement.verifyElementIsVisible(registration.enterAccountInfo);

    }

    async fillDetails(name: string,password: string, day: string, month: string, year: string, firstName: string, lastName: string, address: string, country: string, state: string, city: string, zipcode: string, mobileNumber: string,userName: string, emailadrs:string) {

        await this.webElement.click(registration.titleRadio);
        await this.webElement.fill(registration.name, name);
        //await this.webElement.fill(registration.emailid, email);
        await this.webElement.fill(registration.password, password);
        await this.webElement.selectDropDownValue(registration.selectDay,day);
        await this.webElement.selectDropDownValue(registration.selectMonth,month);
        await this.webElement.selectDropDownValue(registration.selectYear,year);
        //await this.webElement.selectCheckBox(registration.checkbox);
       /* await this.webElement.click(registration.checkbox);
        await this.webElement.click(registration.adrsFirstName);
        await this.webElement.fill(registration.adrsFirstName, firstName);
        await this.webElement.fill(registration.adrsLastName, lastName);
        await this.webElement.fill(registration.address1, address);
        await this.webElement.selectDropDownValue(registration.selectCountry, country);
        await this.webElement.fill(registration.state, state);
        await this.webElement.fill(registration.city, city);
        await this.webElement.fill(registration.zipcode, zipcode);
        await this.webElement.fill(registration.mobileNumber, mobileNumber);*/
    }

    async clickCreateAccountButton() {
        await this.webElement.click(registration.createAccount);

    }

    /*async mouseHover(){
        await this.webElement.click(registration.homepage.homepagelink);
        await this.webElement.mouseHover(registration.homepage.addtocarthover);
        await this.webElement.click(registration.homepage.addtocart);

    }*/

    async handleIframe(){
        await this.webElement.click(registration.iframe.iframelink);
        await this.wait()
        await this.webElement.handleIframe(registration.iframe.iframelocator,registration.iframe.Alllink);
        await this.webElement.handleIframe(registration.iframe.iframelocator,registration.iframe.automationlink);
    }

    async wait() {
        await this.page.waitForTimeout(2000);
}
}