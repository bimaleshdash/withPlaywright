import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly header: Locator;
  readonly navLinks: Locator;
  readonly hero: Locator;
  readonly contactForm: Locator;
  readonly status: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('header.site-header');
    this.navLinks = page.locator('header.site-header .main-nav a');
    this.hero = page.locator('.hero');
    this.contactForm = page.locator('#contact-form');
    this.status = page.locator('#submit-status');
  }

  async goto() {
    await this.page.goto('/');
  }

  async submitContact(name: string, email: string, message = 'Hello') {
    await this.contactForm.locator('#name').fill(name);
    await this.contactForm.locator('#email').fill(email);
    await this.contactForm.locator('#message').fill(message);
    await this.contactForm.locator('button[type="submit"]').click();
  }
}
