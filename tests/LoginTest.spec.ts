import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test.describe('LettsPay Login Automation', () => {
      let loginPage: LoginPage;

     test.beforeEach(async ({ page }) =>{
              loginPage = new LoginPage(page);

              //Navigate to LoginPage
              await loginPage.navigateToLoginPage();
     });

     test('Verify error message when username is empty', async ({ page }) => {

                //empty username
                await loginPage.enter_Username('');

                //Enter password
                await loginPage.enter_Password('secret_sauce');

                //enter login button
                await loginPage.click_Login_Button('');

                //validate the empty username and password
                await loginPage.validate_empty_username();
            });

        test('Verify error message when password is empty', async ({ page }) => {

               //Enter username
               await loginPage.enter_Username('standard_user');

               //Empty password
               await loginPage.enter_Password('');

               //enter login button
               await loginPage.click_Login_Button('');

               //validate the empty username and password
               await loginPage.validate_empty_password();
        });

    test('Verify successfully login', async ({ page }) => {

            //Enter username and password
            await loginPage.login_With_Credentials(
            process.env.SAUCEDEMO_USERNAME!,
            process.env.SAUCEDEMO_PASSWORD!);

            // Validate successful login
            await loginPage.validate_successfully_login();
        });

    test('Verify successfully logout', async ({ page }) => {
          //Enter username and password
          await loginPage.login_With_Credentials(
          process.env.SAUCEDEMO_USERNAME!,
          process.env.SAUCEDEMO_PASSWORD!);

          //Click the menu side bar
          await loginPage.click_Menu_Side_Bar();

          //Click the logout button
          await loginPage.click_Logout_Button();

          //Validate successfully logout
          await loginPage.validate_successfully_logout();
    });

    test('Verify successfully adding to cart', async ({ page }) => {
         //Enter username and password
         await loginPage.login_With_Credentials(
         process.env.SAUCEDEMO_USERNAME!,
         process.env.SAUCEDEMO_PASSWORD!);

         //click item to add the cart
         await loginPage.add_Cart_Tshirt();

         //click the shopping cart
         await loginPage.click_shopping_cart();

         //Validate the item on the cart
         await loginPage.validate_Cart_Item('Sauce Labs Bolt T-Shirt');
        });

     test('Verify successfully removed to cart', async ({ page }) => {
         //Enter username and password
         await loginPage.login_With_Credentials(
         process.env.SAUCEDEMO_USERNAME!,
         process.env.SAUCEDEMO_PASSWORD!);

         //click item to add the cart
         await loginPage.add_Cart_Tshirt();

         //click the shopping cart
         await loginPage.click_shopping_cart();

         //click remove button
         await loginPage.click_Remove_To_Cart();

         //validate removed from the cart
         await loginPage.validate_Product_Removed();

         });

      test.only('Verify successfully checkout the item', async ({ page }) => {
              //Enter username and password
              await loginPage.login_With_Credentials(
              process.env.SAUCEDEMO_USERNAME!,
              process.env.SAUCEDEMO_PASSWORD!);

              //click item to add the cart
              await loginPage.add_Cart_Tshirt();

              //click the shopping cart
              await loginPage.click_shopping_cart();

              //Click the checkout button
              await loginPage.click_Checkout_Button();

              //Enter First Name
              await loginPage.enter_FirstName('Juan');

              //Enter Last Name
              await loginPage.enter_LastName('Dela Cruz');

              //Enter Postal Code
              await loginPage.enter_PostalCode('4103');

              //Click Continue Button
              await loginPage.click_Continue_Button();

              //Click finish button
              await loginPage.click_Finish_Button();

              //Validate Successfully Checkout
              await loginPage.validate_successfully_checkout();

              });

});