import { test, expect } from '@playwright/test';

test.describe('Gestão de Equipe', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/equipe');
  });

  test('deve filtrar por tipo de membro', async ({ page }) => {
    // Inicialmente temos 1 prof e 1 gestor (conforme dados simulados)
    await expect(page.locator('.user-card')).toHaveCount(2);

    // Filtra por Professores
    await page.click('button:has-text("Professores")');
    await expect(page.locator('.user-card')).toHaveCount(1);
    await expect(page.locator('.user-card')).toContainText('Professor');

    // Filtra por Gestores
    await page.click('button:has-text("Gestores")');
    await expect(page.locator('.user-card')).toHaveCount(1);
    await expect(page.locator('.user-card')).toContainText('Gestor');
  });

  test('deve abrir modal e cadastrar um novo Gestor', async ({ page }) => {
    await page.click('button:has-text("Novo Membro")');
    
    // Seleciona tipo Gestor
    await page.click('input[value="gestor"]');
    
    await page.fill('input[formControlName="name"]', 'Novo Coordenador');
    await page.fill('input[formControlName="email"]', 'coord@escola.com');
    await page.fill('input[formControlName="role"]', 'Coordenador Pedagógico');

    await page.click('button[type="submit"]');

    await expect(page.locator('.alert-toast')).toContainText('sucesso');
    await expect(page.locator('.cards-grid')).toContainText('Novo Coordenador');
  });
});
