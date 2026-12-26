import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.username = page.getByPlaceholder('username');
        this.password = page.getByPlaceholder('password');
        this.loginButton = page.getByRole('button', {name: 'Login'});
    }

    async open(): Promise<void> {
        await this.page.goto('/');
    }

}