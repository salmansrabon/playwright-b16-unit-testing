import { test, expect } from "@playwright/test";
import path from 'path';

test("has title 1", async ({ page }) => {
  await page.goto("https://demoqa.com/text-box", { timeout: 10000 });
  await expect(page).toHaveTitle(/DEMOQA/);
});
import { generateRandomNumber } from "../utils/utils.ts";
import { faker } from "@faker-js/faker";

test("Create new user", async ({ page }) => {
  await page.goto("https://demoqa.com/text-box");
  await page
    .getByRole("textbox", { name: "Full Name" })
    .fill(faker.person.fullName());
  await page
    .getByPlaceholder("name@example.com")
    .fill(`salmansrabon+${generateRandomNumber(1000, 9999)}@gmail.com`);
  await page.getByRole("button", { name: "Submit" }).click();
  await page.pause();
});

test("Button click", async ({ page }) => {
  await page.goto("https://demoqa.com/buttons");
  await page.getByRole("button", { name: "Double Click Me" }).dblclick();
  const txtActual = await page.getByText("double click").nth(1).textContent();
  expect(txtActual).toContain("You have done a double click");

  await page
    .getByRole("button", { name: "Right Click Me" })
    .click({ button: "right" });
  const txtActual2 = await page.getByText("right click").nth(1).textContent();
  expect(txtActual2).toContain("You have done a right click");
  await page.pause();
});

test("Handle Alert", async ({ page }) => {
  await page.goto("https://demoqa.com/alerts");
  page.on("dialog", async (dialog) => {
    console.log("Message", dialog.message());
    await dialog.accept();
  });
  await page.getByRole("button", { name: "Click me" }).first().click();
  //await page.pause();
  await page.waitForTimeout(5000);
});

test("Form submission", async ({ page }) => {
  await page.goto("https://demoqa.com/text-box");
  await page.getByPlaceholder("Full Name").fill("Test user");
  await page.getByPlaceholder("name@example.com").fill("test@example.com");
  await page.getByRole("textbox", { exact: true }).nth(3).fill("Dhaka");
  await page.locator("#submit").click();
  await page.pause();
});
test("Manual scroll", async ({ page }) => {
  await page.goto("https://demoqa.com/text-box");
  await page.evaluate(() => {
    window.scrollTo(0, 600);
  });
  await page.pause();
});

test("Tab Handling", async ({ page, context }) => {
  await page.goto("https://demoqa.com/browser-windows");
  const pagePromise = context.waitForEvent("page");
  await page.getByRole("button", { name: "New Tab" }).click(); //event triggering
  const newPage = await pagePromise;
  const txtActual = await newPage.getByText("sample page").textContent();
  console.log(txtActual);
  await newPage.close();
  await page.getByRole("button", { name: "New Tab" }).click();
  await page.pause();
});
test("Window Handling", async ({ page, context }) => {
  await page.goto("https://demoqa.com/browser-windows", {
    waitUntil: "domcontentloaded",
    timeout: 75000,
  });
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "New Window" }).first().click();
  const popupPage = await popupPromise;
  const txtActual = await popupPage.getByText("sample page").textContent();
  console.log(txtActual);
  await popupPage.close();
  await page.pause();
});

test("Select static dropdown", async ({ page }) => {
  await page.goto("https://demoqa.com/select-menu");
  await page
    .getByRole("combobox", { exact: true })
    .selectOption({ label: "Blue" });
  await page.pause();
});
test("Select dynamic dropdown", async ({ page }) => {
  await page.goto("https://demoqa.com/select-menu");
  await page.locator("#withOptGroup").click();
  await page.locator("#react-select-2-input").press("ArrowDown");
  await page.locator("#react-select-2-input").press("Enter");
  await page.pause();
});

test("Upload Files",async({page})=>{
  await page.goto("https://demoqa.com/upload-download")
  const filepath=path.join(process.cwd(),'resources','logo.png');
  await page.locator("#uploadFile").setInputFiles(filepath);
  await page.pause();
})
test("Scrap table data", async ({ page }) => {
  await page.goto("https://demoqa.com/webtables");
  const tableTexts = await page.locator(".rt-tbody .rt-td").allInnerTexts();
  console.log(tableTexts);
  await page.pause();
});

