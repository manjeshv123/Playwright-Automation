import { Page, expect } from "@playwright/test";

export class UICommons {

    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    element(locator: string) {
        return this.page.locator(locator);
    }

    async click(locator: string) {
        await this.element(locator).click();
    }

    async check(locator: string) {
        await this.element(locator).check();
    }

    async fill(locator: string, value: string) {
        await this.element(locator).fill(value);
    }

    async keyPress(locator: string, value: string) {
        await this.element(locator).press(value);
    }

    async selectDropDownValue(locator: string, value: string) {
        await this.element(locator).selectOption(value)
    }

    async selectCheckBox(locator: string) {
        await this.element(locator).check();
    }

    async verifyElementIsVisible(locator: string) {
        await expect(this.element(locator)).toBeVisible();
    }

    async compareValues(actual: string, expected: string) {
        await expect(actual).toBe(expected);
    }
    async getText(locator: string) {
        const getText = await this.element(locator).textContent();
        return getText;
    }

    async mouseHover(locator: string) {
        await this.element(locator).hover();
    }

    async handleIframe(iframelocator: string, locator: string) {

        await this.page.frameLocator(iframelocator).locator(locator).click();
    };

    async switchToNewTab(index:number,locator:string) {
        const getwindow=await this.page.context().pages();
       const newWindow = getwindow[index];
       if (newWindow) {
           await newWindow.locator(locator).click();
       }
    }

}

















