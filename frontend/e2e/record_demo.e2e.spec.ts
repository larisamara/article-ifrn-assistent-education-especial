import { test } from '@playwright/test';

test.use({
  video: 'on',
  viewport: { width: 1280, height: 720 },
});

test('record navigation demo', async ({ page }) => {
  // 1. Ir para a página de login
  await page.goto('/');
  await page.waitForTimeout(1000);

  // 2. Preencher formulário de login (simulado)
  await page.fill('input[type="email"]', 'professor@escola.com');
  await page.fill('input[type="password"]', 'senha123');
  await page.waitForTimeout(500);
  await page.click('button[type="submit"]');

  // 3. Aguardar o Dashboard e mostrar as métricas
  await page.waitForURL('**/dashboard');
  await page.waitForTimeout(2500);

  // 4. Navegar para a seção "Minha Turma"
  await page.click('text=Minha Turma');
  await page.waitForURL('**/turmas');
  await page.waitForTimeout(2500);

  // 5. Navegar para a seção "PEI"
  await page.click('text=PEI');
  await page.waitForURL('**/pei');
  await page.waitForTimeout(2500);
});
