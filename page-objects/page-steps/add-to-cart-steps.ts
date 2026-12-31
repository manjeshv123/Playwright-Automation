import { Page, expect } from "@playwright/test";
import { WebCommons } from "../../commons/ui/web-commons";
import addToCartPageElements from "../page-elements/add-to-cart.json";  
import testData from "../../testdata/ui/data.json";
import { NumberFormat } from "xlsx";



export class AddToCartSteps{ 
    
     page:Page;
     web:WebCommons;

    constructor(page:Page){
        this.page = page;
        this.web = new WebCommons(page);
    }

    async addItemsToCart(){
        const numberOfItems:number = testData["Saucelab"].addtocartitemscount;
        for(let i=1;i<numberOfItems;i++){
            await this.page.locator('//button[text()="Add to cart"]').nth(i).click();
        }
    }

    async verifyCartItemsCount(){
        const cartItemsCount=await this.web.getText(addToCartPageElements.carticon);
        const numberOfItems:number = testData["Saucelab"].addtocartitemscount;
        await expect(numberOfItems).toBe(numberOfItems);
    }

    async clickOnCartIcon(){
        await this.web.click(addToCartPageElements.carticon);
    }
    
}