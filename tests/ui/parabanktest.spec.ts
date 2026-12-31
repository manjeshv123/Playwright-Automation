import { test, expect, Page } from '@playwright/test';

//launch the browser and navigate to the URL

test.beforeEach(async ({ page }) => {

    await page.goto('https://parabank.parasoft.com/');

});

test('verify the appliction logo is displayed', async ({ page }) => {
    await expect(page.getByAltText('ParaBank')).toBeVisible();
});

test('verify the application caption displayed as Experience the difference', async ({ page }) => {
    const caption = await page.locator('//p[@class="caption"]').textContent();
    console.log(caption);
    await expect(caption).toEqual('Experience the difference');
});

test('login with inalid credentials', async ({ page }) => {
    await page.locator('input[name="username"]').fill('test@test.com');
    await page.locator('input[name="password"]').fill('');
    await page.locator('input.button').click();
    const errorMeg = await page.locator('//p[@class="error"]').textContent();
    await expect(errorMeg).toBe('Please enter a username and password.');
})

test('On admin page select soap radio button', async ({ page }) => {
    await page.getByRole('link', { name: 'Admin Page' }).click();
    await selectRadioButton('REST (JSON)', page);
})

test('Select loan type from the dropdown', async ({ page }) => {
    await page.getByRole('link', { name: 'Admin Page' }).click();
    await page.locator('//b[text()="Loan Provider:"]').scrollIntoViewIfNeeded();
    await selectDropDownValue('JMS', page);
    await page.locator('//input[@value="Submit"]').click();
    const seccessMeg = await page.locator('(//h1[@class="title"]//following::b)[1]').textContent();
    await expect(seccessMeg).toBe('Settings saved successfully.');
});

test('Service Page', async ({ page }) => {
    await page.locator('(//a[text()="Services"])[1]').click();
    await page.locator('//span[text()="Bookstore services:"]').scrollIntoViewIfNeeded();
    const rowCount = await page.locator('//table[2]/tbody/tr').count();
    console.log(`Total Rows are : ${rowCount}`);
    for (let row: number = 1; row <= rowCount; row++) {
        for (let col: number = 1; col <= 3; col++) {
            const getCellValue = await page.locator('//table[2]/tbody/tr[' + row + ']/td[' + col + ']').textContent();
            console.log("Row " + [row] + " Col " + [col] + " Value is : " + getCellValue);
        }
    }
})

async function selectDropDownValue(value: string, page: any) {
    await page.locator('//select[@id="loanProvider"]').selectOption(value);
}

async function selectRadioButton(radiobutton: string, page: any) {
    switch (radiobutton) {
        case 'SOAP':
            await page.locator('input[value="soap"]').check();
            break;
        case 'REST (XML)':
            await page.locator('input[value="restxml"]').check();
            break;
        case 'REST (JSON)':
            await page.locator('input[value="restjson"]').check();
            break;
        default:
            throw new Error(`Invalid radio button: ${radiobutton}`);
    }
}