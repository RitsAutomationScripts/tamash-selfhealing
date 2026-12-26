import { expect, test } from './fixtures/test-fixtures'

test('logs in to Sauce Demo successfully', async ({ loginPage, page }) => {

  await loginPage.username.fill('standard_user');
  await loginPage.password.fill('secret_sauce');
  await loginPage.loginButton.click();

  await expect(page).toHaveURL('\/inventory.html');
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

// test('logs in to Sauce Demo successfully', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');
//   await page.getByPlaceholder('Username').fill('standard_user');
//   await page.getByPlaceholder('Password').fill('secret_sauce');
//   await page.getByRole('button', { name: 'Login' }).click();

//   await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
//   await expect(page.getByText('Products', { exact: true })).toBeVisible();
// });