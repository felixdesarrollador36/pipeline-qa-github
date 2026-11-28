export class LoginPage {
  constructor(page) {
    this.page = page;
    this.inputCorreo = page.getByPlaceholder('tu@correo.com');
    this.inputContrasena = page.getByPlaceholder('Tu contraseña');
    this.botonLogin = page.getByTestId('mt-button-login-submit');
  }

  async navegarPagina(url) {
    await this.page.goto(url);
  }

  async fillCorreo(correo) {
    await this.inputCorreo.fill(correo);
  }

  async fillContrasena(contrasena) {
    await this.inputContrasena.fill(contrasena);
  }

  async clickLogin() {
    await this.botonLogin.click();
  }

  async validarError() {
    await this.page.getByText('Email o contraseña incorrectos.').waitFor();
  }

  async capturarPantalla(nombre) {
    await this.page.screenshot({ path: `screenshots/${nombre}.png` });
  }

  async adjuntarScreenshot(nombre, testInfo) {
    await testInfo.attach(nombre, {
      path: `screenshots/${nombre}.png`,
      contentType: 'image/png',
    });
  }

  async flujoCapturaPantalla(nombre, testInfo) {
    await this.capturarPantalla(nombre);
    await this.adjuntarScreenshot(nombre, testInfo);
  }
}