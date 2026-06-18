import { test, expect } from '@playwright/test';

test.describe('Gestão de Alunos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/turmas');
  });

  test('deve cadastrar um novo aluno com sucesso', async ({ page }) => {
    // Abre o modal
    await page.click('button:has-text("Novo Aluno")');
    await expect(page.locator('.modal-container')).toBeVisible();

    // Preenche dados básicos
    await page.fill('input[formControlName="name"]', 'Aluno de Teste E2E');
    await page.fill('input[formControlName="grade"]', '1º Ano X');
    await page.fill('textarea[formControlName="needs"]', 'Nenhuma');

    // Preenche responsável
    const respGroup = page.locator('.responsible-box').first();
    await respGroup.locator('input[formControlName="name"]').fill('Responsável E2E');
    await respGroup.locator('input[formControlName="phone"]').fill('11999999999');

    // Salva
    await page.click('button[type="submit"]');

    // Verifica feedback de sucesso
    await expect(page.locator('.alert-toast')).toBeVisible();
    await expect(page.locator('.alert-toast')).toContainText('sucesso');

    // Verifica se o novo aluno aparece na lista
    await expect(page.locator('.cards-grid')).toContainText('Aluno de Teste E2E');
  });

  test('deve filtrar alunos na busca', async ({ page }) => {
    await page.fill('input[placeholder="Buscar aluno..."]', 'Lucas');
    await expect(page.locator('.user-card')).toHaveCount(1);
    await expect(page.locator('.user-card')).toContainText('Lucas Oliveira');
  });
});
