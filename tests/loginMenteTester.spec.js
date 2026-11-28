// ejemplo de login de mente tester
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

let  correo = 'admin@mentetester.com';
let  contrasena = 'Admin123!';
let contrasenaInvalida = 'Admin12dsdfs3';



test('validar acceso con credenciales validas', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
  //pausar la prueba
  await page.pause();
  await loginPage.navegarPagina('https://mentetester.com/login?theme=light');   
  await loginPage.fillCorreo(correo);
  await loginPage.fillContrasena(contrasena);
  await loginPage.clickLogin();
  await loginPage.flujoCapturaPantalla('login_valido', testInfo);
});



test('validar acceso con credenciales invalidas', async ({ page }, testInfo) => {
  const loginPage = new LoginPage(page);
  await page.pause();

  await loginPage.navegarPagina('https://mentetester.com/login?theme=light');   
  await loginPage.fillCorreo(correo);
  await loginPage.fillContrasena(contrasenaInvalida);
  await loginPage.clickLogin();
  await loginPage.validarError();
  await loginPage.flujoCapturaPantalla('login_invalido', testInfo);
});