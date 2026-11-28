import { type Page, type Locator } from '@playwright/test';
import type { TestInfo } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly inputCorreo: Locator;
  readonly inputContrasena: Locator;
  readonly botonLogin: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inputCorreo = page.getByPlaceholder('tu@correo.com');
    this.inputContrasena = page.getByPlaceholder('Tu contraseña');
    this.botonLogin = page.getByTestId('mt-button-login-submit');
  }

  async navegarPagina(path: string = '/login?theme=light') {
    await this.page.goto(path);
  }

  async fillCorreo(correo: string) {
    await this.inputCorreo.fill(correo);
  }

  async fillContrasena(contrasena: string) {
    await this.inputContrasena.fill(contrasena);
  }

  async clickLogin() {
    await this.botonLogin.click();
  }

  async validarError() {
    await this.page.getByText('Email o contraseña incorrectos.').waitFor();
  }

  async flujoCapturaPantalla(nombre: string, testInfo: TestInfo) {
    const filePath = `screenshots/${nombre}.png`;
    await this.page.screenshot({ path: filePath });
    await testInfo.attach(nombre, {
      path: filePath,
      contentType: 'image/png',
    });
  }
}