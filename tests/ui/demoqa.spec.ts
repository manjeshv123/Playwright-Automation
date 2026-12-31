import { test, expect, Page } from "@playwright/test";
import testdata from '../../testdata/ui/data.json';
import { AnyAaaaRecord } from "node:dns";

test.beforeEach('Laucnh URL', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    //await page.goto('https://demoqa.com/alerts');
})

test('verify application is opened', async ({ page }) => {
    await expect(page.locator('//h1[text()="Practice Form"]')).toBeVisible();
})

test('Fill the form', async ({ page }) => {
    const data = testdata.demoqa;
    await page.getByPlaceholder('First Name').fill(data.firstname);
    await page.getByPlaceholder('Last Name').fill(data.lastname);
    await page.getByPlaceholder('name@example.com').fill(data.emailid);
    await selectRadioButton('Female', page);
    await page.getByPlaceholder('Mobile Number').fill(data.mobnum);
    await page.locator('//input[@id="dateOfBirthInput"]').click();
    await selectDropDownValue('March', '2027', '13', page);
    await selectSubjects(['Maths', 'English'], page);
    //await page.locator('//input[@id="subjectsInput"]').fill(data.subject);
    await selectCheckBox('Reading', page);
    await page.locator('//input[@id="uploadPicture"]').setInputFiles(['c:/Users/ManjeshaV/Downloads/Document Validations - Copy.xlsx']);
    await page.getByPlaceholder('Current Address').fill(data.address);
    await page.locator('//input[@role="combobox" and @id="react-select-3-input"]').click();
    await page.locator('//div[text()="NCR"]').click();
    await page.locator('//button[@id="submit"]').click();
    await expect(page.locator('//div[@class="modal-title h4"]')).toBeVisible();

})

async function selectSubjects(subjects: string[], page: any) {
    for (const sub of subjects) {
        await page.locator('//input[@id="subjectsInput"]').fill(sub);
        await page.locator('//input[@id="subjectsInput"]').press('Enter');
    }
}

async function selectRadioButton(radionButton: string, page: any) {
    await page.locator('input[value="' + radionButton + '"]').check();
}

async function selectDropDownValue(Month: string, Year: string, date: string, page: any) {
    const dropdownMonth = await page.locator('select.react-datepicker__month-select');
    await dropdownMonth.selectOption(Month);
    const dropdownYear = await page.locator('select.react-datepicker__year-select');
    await dropdownYear.selectOption(Year);
    const dropdownDate = await page.locator('//div[text()="' + date + '"]');
    await dropdownDate.click();

}

async function selectCheckBox(value: string, page: any) {
    await page.locator('//label[text()="' + value + '"]').check();
}

//ALERTS

test('Alerts', async ({ page }) => {
    await handleAlerts('accept', page);
    await page.locator('(//button[@class="btn btn-primary"])[1]').click();
    await handleAlerts('dismiss', page);
    await page.locator('(//button[@class="btn btn-primary"])[3]').click();
    await handleAlerts('prompt', page);
    await page.locator('(//button[@class="btn btn-primary"])[4]').click();
    });


async function handleAlerts(alertType: string, page: any) {
    switch (alertType) {
        case 'accept':
            await page.once('dialog', (dialog: any) => {
                console.log(dialog.message());
                dialog.accept();
            });
            break;
        case 'dismiss':
            await page.once('dialog', (dialog: any) => {
                console.log(dialog.message());
                dialog.dismiss();
            });
            break;
        case 'prompt':
            await page.once('dialog', (dialog: any) => {
                console.log(dialog.message());
                dialog.accept('Test');
            });
            break;
        default:
            throw new Error('Invalid alert type: ' + alertType);
    };

   

}

 //IFRAMES

    test('iframes', async ({ page }) => { 

        await page.goto('https://the-internet.herokuapp.com/iframe');
        const getval = await page.frameLocator('//iframe[@title="Rich Text Area"]').locator('//body[@id="tinymce"]/p').textContent();
        console.log(getval);  
    });

// WINDOW SWITCHING

test('Window Switching', async({page})=>{
    await page.goto('https://demoqa.com/browser-windows');
    await expect.soft(page.waitForEvent('popup'));
    await page.locator('//button[@id="tabButton"]').click();
    const getwindow = await page.context().pages();
    const totalWindow=getwindow.length;
    console.log(totalWindow);
    const parentwindow:any=getwindow[0];
    const newwindow:any=getwindow[1];
    const pText=await parentwindow.locator('//h1[@class="text-center"]').textContent();
    const cText=await newwindow.locator('//h1[@id="sampleHeading"]').textContent();
    console.log(pText);
    console.log(cText);

})

//SCREENSHOT

test.only('Take screenshots',async ({page})=>{
    //element screenshot
    const data = testdata.demoqa;
    await page.getByPlaceholder('First Name').fill(data.firstname);
    await page.getByPlaceholder('First Name').screenshot({path:'C:/Users/ManjeshaV/Downloads/screenshots/firstname.png'});

    await page.getByPlaceholder('Last Name').fill(data.lastname);
    await page.screenshot({path:'C:/Users/ManjeshaV/Downloads/screenshots/visiblewindow.png'});


    await page.getByPlaceholder('name@example.com').fill(data.emailid);
    await selectRadioButton('Female', page);
    await page.getByPlaceholder('Mobile Number').fill(data.mobnum);
    await page.locator('//input[@id="dateOfBirthInput"]').click();
    await selectDropDownValue('March', '2027', '13', page);
    //await selectSubjects(['Maths', 'English'], page);
    await page.locator('//input[@id="subjectsInput"]').fill(data.subject);
    await page.locator('//input[@id="subjectsInput"]').press('Enter');
    await selectCheckBox('Reading', page);
    await page.locator('//input[@id="uploadPicture"]').setInputFiles(['C:/Users/ManjeshaV/Downloads/Document Validations - Copy.xlsx']);
    await page.getByPlaceholder('Current Address').fill(data.address);
    await page.locator('//input[@role="combobox" and @id="react-select-3-input"]').click();
    await page.locator('//div[text()="NCR"]').click();
    await page.locator('//button[@id="submit"]').click();
    await expect(page.locator('//div[@class="modal-title h4"]')).toBeVisible();
    await page.screenshot({path:'C:/Users/ManjeshaV/Downloads/screenshots/fullpage.png',fullPage:true});
})

