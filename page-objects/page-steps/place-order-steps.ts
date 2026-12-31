import {Page,expect} from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons";
import placeOrderPageElements from "../page-elements/place-order.json";  
import testData from "../../testdata/ui/data.json"; 

export class PlaceOrderSteps{

    page:Page;
    web:WebCommons;       

    constructor(page:Page){
        this.page = page;
        this.web = new WebCommons(page);
    }   

    async clickOnCheckout(){
        await this.web.click(placeOrderPageElements.checkout);
    }   

    async enterCheckoutDetails(firstname:string,lastname:string,zipcode:string){
        await this.web.enterText(placeOrderPageElements.firstname,firstname);
        await this.web.enterText(placeOrderPageElements.lastname,lastname);
        await this.web.enterText(placeOrderPageElements.zipcode,zipcode);
    }

    async clickOnContinue(){
        await this.web.click(placeOrderPageElements.continue);
    }

    async clickOnFinish(){
        await this.web.click(placeOrderPageElements.finish);
    }

    async verifyCheckoutSuccessMessageIsDisplayed(){
        //await expect(this.page.locator(placeOrderPageElements.checkoutsuccessmessage)).toHaveText('Thank you for your order!');
        await this.web.elementIsVisible(placeOrderPageElements.checkoutsuccessmessage);
    }

}
