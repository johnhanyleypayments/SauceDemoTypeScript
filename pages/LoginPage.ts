import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly clickMenuButton: Locator;
    readonly logoutButton: Locator;
    readonly addTshirtToCart: Locator;
    readonly shoppingCart: Locator;
    readonly removeToCart: Locator;
    readonly checkoutButton: Locator;
    readonly firstnameInput: Locator;
    readonly lastnameInput: Locator;
    readonly postalcodeInput: Locator;
    readonly contiueButton: Locator;
    readonly finishButton: Locator;

    constructor (page: Page) {
        this.page = page;
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.getByRole('alert');
        this.clickMenuButton = page.getByRole('button', { name: 'Open Menu' });
        this.logoutButton = page.getByRole('button', { name: 'Logout '});
        this.addTshirtToCart = page.locator('#add-to-cart-sauce-labs-bolt-t-shirt');
        this.shoppingCart = this.page.locator('[data-test="shopping-cart-link"]');
        this.cartItemName = this.page.locator('[data-test="inventory-item-name"]');
        this.removeToCart = this.page.getByRole('button', { name: 'Remove' });
        this.checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
        this.firstnameInput = this.page.getByRole('textbox', { name: 'First Name' });
        this.lastnameInput = this.page.getByRole('textbox', { name: 'Last Name' });
        this.postalcodeInput = this.page.getByRole('textbox', { name: 'Zip/Postal Code' });
        this.contiueButton = this.page.locator('#continue');
        this.finishButton = this.page.getByRole('button', { name: 'Finish' });

        }

    async navigateToLoginPage() {
        await this.page.goto('/')
        }

     async enter_Username(username: string) {
                await this.usernameInput.fill(username);
            }

     async enter_Password(password: string) {
                await this.passwordInput.fill(password);
            }

    async enter_FirstName(fname: string) {
        await this.firstnameInput.fill(fname);
        }

    async enter_LastName(lname: string) {
        await this.lastnameInput.fill(lname);
        }

    async enter_PostalCode(postcode: string) {
        await this.postalcodeInput.fill(postcode);
        }

     async click_Login_Button() {
                await this.loginButton.click();
            }
     async click_Menu_Side_Bar () {
                await this.clickMenuButton.click();
            }

    async click_Logout_Button () {
                await this.logoutButton.click();
            }
     async add_Cart_Tshirt () {
            await this.addTshirtToCart.click();
         }
     async click_shopping_cart () {
            await this.shoppingCart.click();

         }

     async click_Remove_To_Cart (){
         await this.removeToCart.click();
         }

     async click_Checkout_Button () {
         await this.checkoutButton.click();
         }

     async click_Continue_Button () {
         await this.contiueButton.click();
         }

     async click_Finish_Button () {
        await this.finishButton.click();
        }


    async login_With_Credentials (username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async validate_empty_username () {
        await expect(this.errorMessage).toHaveText('Epic sadface: Username is required');
        }

    async validate_empty_password () {
         await expect(this.errorMessage).toHaveText('Epic sadface: Password is required');

         }

     async validate_successfully_login() {
         await expect(this.page).toHaveURL(/inventory.html/);
         }

     async validate_successfully_logout() {
         await expect(this.page).toHaveURL(/saucedemo.com/);
         }

     async validate_Cart_Item(itemName: string) {
         await expect(this.cartItemName).toHaveText(itemName);
         }

     async validate_Product_Removed() {
         await expect(this.cartItemName).toHaveCount(0);
         }

     async validate_successfully_checkout() {
          await expect(this.page).toHaveURL(/checkout-complete.html/);
          }
}