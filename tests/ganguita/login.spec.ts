import { test, expect } from '@playwright/test';
import { GanguitaLoginPage } from '../../pages/ganguita/GanguitaLoginPage';
import {
  getAdminCredentials,
  getParticipantCredentials,
} from '../../data/ganguita-auth';

test.describe('La Ganguita RD — Login', () => {
  test.describe.configure({ mode: 'serial' });

  test.describe('Participante /login', () => {
    test('TC-LOGIN-001 — login participante exitoso', async ({ page }) => {
      const creds = getParticipantCredentials();
      test.skip(!creds, 'Configura GANGITA_USER_EMAIL y GANGITA_USER_PASSWORD en .env');

      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      await login.login(creds!.email, creds!.password);

      await expect(page).not.toHaveURL(/\/login$/);
      await expect(page).not.toHaveTitle(/Iniciar sesión/i);
    });

    test('TC-LOGIN-002 — contraseña incorrecta', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      const email = `qa-wrong-pass-${Date.now()}@example.com`;
      await login.login(email, 'WrongPass123!');

      await login.expectStillOnLogin();
      await login.expectLoginErrorVisible();
    });

    test('TC-LOGIN-003 — cuenta inexistente', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      const email = `qa-nonexistent-${Date.now()}@example.com`;
      await login.login(email, 'WrongPass123!');

      await login.expectStillOnLogin();
      await login.expectLoginErrorVisible();
    });

    test('TC-LOGIN-004 — campos obligatorios vacíos', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();

      await login.submit.click();
      await login.expectStillOnLogin();
      await login.expectFieldInvalid(login.email);
      await login.expectFieldInvalid(login.password);

      await login.email.fill('test@example.com');
      await login.submit.click();
      await login.expectStillOnLogin();
      await login.expectFieldInvalid(login.password);

      await login.email.clear();
      await login.password.fill('Test1234!');
      await login.submit.click();
      await login.expectStillOnLogin();
      await login.expectFieldInvalid(login.email);
    });

    test('TC-LOGIN-005 — formato de correo inválido', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      await login.fillCredentials('correo-sin-arroba', 'Test1234!');
      const clientValid = await login.email.evaluate(
        (el: HTMLInputElement) => el.validity.valid
      );

      await login.submitLogin();
      await login.expectStillOnLogin();

      if (!clientValid) {
        await login.expectFieldInvalid(login.email);
      } else {
        await login.expectStillOnLogin();
      }
    });

    test('TC-LOGIN-006 — navegación al panel operativo', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      await login.staffEntranceLink().click();

      await expect(page).toHaveURL(/\/admin\/login/);
      await expect(page).toHaveTitle(/Ingreso · Panel/);

      const adminLogin = new GanguitaLoginPage(page, 'admin');
      await adminLogin.expectAdminAuditCopy();
    });

    test('TC-LOGIN-010 — enlace Regístrate', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      await login.registerLink().click();

      await expect(page).toHaveURL(/\/registro/);
      await expect(page).toHaveTitle(/Crear cuenta/);
      await expect(
        page.getByRole('heading', { name: 'Crea tu cuenta' })
      ).toBeVisible();
    });

    test('TC-LOGIN-011 — enlace soporte tiene destino', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      const href = await login.supportLink().getAttribute('href');
      expect(href).toBeTruthy();
      expect(href).not.toBe('#');
    });

    test('TC-LOGIN-012 — saltar al contenido', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();

      const skipLink = login.skipToContentLink();
      await expect(skipLink).toHaveAttribute('href', '#auth-main');
      await skipLink.click();
      await expect(page.locator('#auth-main')).toBeInViewport();
    });

    test('TC-LOGIN-013 — elementos de marca', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();

      await expect(page).toHaveTitle(/La Ganguita RD/);
      await expect(
        page.getByText('Tu suerte empieza con un número.')
      ).toBeVisible();
    });

    test('TC-LOGIN-014 — enlace al inicio', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      await login.homeLogoLink().click();
      await expect(page).toHaveURL(/\/$/);
    });

    test('TC-LOGIN-016 — estado tras error de login', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'participant');
      await login.open();
      const email = 'persist-check@example.com';
      await login.login(email, 'WrongPass123!');
      await login.expectStillOnLogin();

      await expect(login.email).toHaveValue(email);
    });
  });

  test.describe('Panel /admin/login', () => {
    test('TC-LOGIN-007 — login staff exitoso', async ({ page }) => {
      const creds = getAdminCredentials();
      test.skip(!creds, 'Configura GANGITA_ADMIN_EMAIL y GANGITA_ADMIN_PASSWORD en .env');

      const login = new GanguitaLoginPage(page, 'admin');
      await login.open();
      await login.login(creds!.email, creds!.password);

      await expect(page).not.toHaveURL(/\/admin\/login$/);
    });

    test('TC-LOGIN-008 — staff credenciales inválidas', async ({ page }) => {
      const login = new GanguitaLoginPage(page, 'admin');
      await login.open();
      await login.login('staff-qa@example.com', 'WrongPass123!');

      await login.expectStillOnLogin();
      await login.expectLoginErrorVisible();
    });

    test('TC-LOGIN-009 — participante rechazado en admin', async ({ page }) => {
      const creds = getParticipantCredentials();
      test.skip(!creds, 'Configura credenciales de participante para este caso');

      const login = new GanguitaLoginPage(page, 'admin');
      await login.open();
      await login.login(creds!.email, creds!.password);

      await expect(page).toHaveURL(/\/admin\/login/);
    });
  });
});