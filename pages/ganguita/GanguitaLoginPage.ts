import { type Locator, type Page, expect } from '@playwright/test';

export type GanguitaLoginVariant = 'participant' | 'admin';

export class GanguitaLoginPage {
  readonly page: Page;
  readonly variant: GanguitaLoginVariant;
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly headingWelcome: Locator;

  constructor(page: Page, variant: GanguitaLoginVariant = 'participant') {
    this.page = page;
    this.variant = variant;
    this.email = page.getByRole('textbox', { name: 'Correo electrónico' });
    this.password = page.getByRole('textbox', { name: 'Contraseña' });
    this.submit = page.getByRole('button', { name: 'Iniciar sesión' });
    this.headingWelcome = page.getByRole('heading', { name: 'Bienvenido de vuelta' });
  }

  get loginPath(): string {
    return this.variant === 'participant' ? '/login' : '/admin/login';
  }

  async open(): Promise<void> {
    await this.page.goto(this.loginPath);
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
  }

  async submitLogin(): Promise<void> {
    await this.submit.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillCredentials(email, password);
    await this.submitLogin();
  }

  async expectStillOnLogin(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${this.loginPath.replace('/', '\\/')}$`));
    await expect(this.headingWelcome).toBeVisible();
  }

  async expectLoginErrorVisible(): Promise<void> {
    const error = this.page
      .getByRole('alert')
      .or(this.page.locator('[aria-live="assertive"], [aria-live="polite"]'))
      .or(
        this.page.getByText(
          /incorrect|inválid|no pudimos|error|correo|contraseña/i
        )
      );
    await expect(error.first()).toBeVisible({ timeout: 15_000 });
  }

  async expectFieldInvalid(locator: Locator): Promise<void> {
    await expect(locator).toHaveJSProperty('validity.valid', false, {
      timeout: 5_000,
    });
  }

  // Solo login participante
  readonly staffEntranceLink = () =>
    this.page.getByRole('link', { name: 'Entra aquí' });
  readonly registerLink = () => this.page.getByRole('link', { name: 'Regístrate' });
  readonly supportLink = () =>
    this.page.getByRole('link', { name: /¿No puedes entrar/i });
  readonly skipToContentLink = () =>
    this.page.getByRole('link', { name: 'Saltar al contenido' });
  readonly homeLogoLink = () => this.page.locator('header a[href="/"], a[href="/"]').first();

  async expectAdminAuditCopy(): Promise<void> {
    await expect(
      this.page.getByText('Ingreso al panel operativo. Cada acción queda auditada.')
    ).toBeVisible();
  }
}