import{Page,expect} from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons";
import sauceLoginPageElements from "../page-elements/sauce-login-page.json";   



export class SauceLoginSteps{

    page:Page;
    web:WebCommons;

    constructor(page:Page){
        this.page = page;
        this.web = new WebCommons(page);
    }

    // Method to launch the application
    async launchApplication(){
        await this.web.launchTheApplication();
    }

    // Method to verify login pages launched successfully
    async verifyLoginPageIsLaunchedSuccessfully(){
        await this.web.elementIsVisible(sauceLoginPageElements.loginPageHeader);
    }

    //Method to enter credentials With password as an optional parameter
    async enterCredentials(username: string, password: string){
        await this.web.enterText(sauceLoginPageElements.usernametxt, username); 
        await this.web.enterText(sauceLoginPageElements.passwordtxt, password);
    }

    // Method to click on the login button.
    async clickOnLogin(){
        await this.web.click(sauceLoginPageElements.loginbtn);
    }

    async verifyLoginSuccessMessageIsDisplayed(){
        await this.web.elementIsVisible(sauceLoginPageElements.loginSuccessMessage);
    }
}
