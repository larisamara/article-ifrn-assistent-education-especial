import { test, expect } from '@playwright/test';

test.describe('Navegação e Interface', () => {
  test.beforeEach(async ({ page }) => {
    // Atalho: ir direto ao dashboard (em um sistema real usaríamos cookies de sessão)
    await page.goto('/dashboard');
  });

  test('deve navegar para a tela de Equipe via Sidebar', async ({ page }) => {
    const sidebar = page.locator('app-sidebar aside');
    await sidebar.click('text=Equipe');
    await expect(page).toHaveURL(/.*equipe/);
    await expect(page.locator('h1')).toContainText('Gestão de Equipe');
  });

  test('deve realizar logout corretamente', async ({ page }) => {
    await page.click('.logout-btn');
    await expect(page).toHaveURL(/\/$/); // Volta para a raiz
    await expect(page.locator('.auth-card')).toBeVisible();
  });
});
