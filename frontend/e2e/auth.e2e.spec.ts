import { test, expect } from '@playwright/test';

test.describe('Fluxo de Autenticação', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('deve exibir a landing page com o slogan correto', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Cada aluno é único');
  });

  test('deve alternar para o modo de cadastro', async ({ page }) => {
    await page.click('button:has-text("Cadastrar")');
    await expect(page.locator('h2')).toContainText('Começar agora');
  });

  test('deve realizar login e redirecionar para o dashboard', async ({ page }) => {
    // Preenche o formulário
    await page.fill('input[type="email"]', 'professor@escola.com');
    await page.fill('input[type="password"]', 'senha123');
    
    // Clica no botão de entrar
    await page.click('button[type="submit"]');

    // Verifica se navegou para o dashboard (URL contém /dashboard)
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Verifica se a Sidebar de navegação apareceu
    await expect(page.locator('app-sidebar aside')).toBeVisible();
    await expect(page.locator('h1')).toContainText('Olá, Professor(a)');
  });
});
