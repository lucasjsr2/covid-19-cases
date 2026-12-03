import { expect, test } from './fixtures';

const stat = (page: import('@playwright/test').Page, label: string) =>
  page.locator('.stat-card', { hasText: label }).locator('.stat-value');

test('redirects to /home and shows Acre by default', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/\/home$/);
  await expect(page.getByRole('heading', { name: 'COVID-19 Brasil' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Estado: Acre' })).toBeVisible();
  await expect(stat(page, 'Confirmados')).toHaveText('160.000');
  await expect(stat(page, 'Mortes')).toHaveText('2.000');
  await expect(page.getByText('Atualizado em 10/05/2023')).toBeVisible();
});

test('searching and picking a state updates the stats', async ({ page }) => {
  await page.goto('/home');

  await page.getByRole('button', { name: 'Estado: Acre' }).click();
  const modal = page.locator('ion-modal');
  await expect(modal.getByText('Selecionar Estado')).toBeVisible();

  await modal.getByPlaceholder('Buscar estado...').fill('par');
  await expect(modal.locator('ion-item')).toHaveCount(1);
  await modal.locator('ion-item', { hasText: 'Paraná' }).click();

  await expect(modal).toBeHidden();
  await expect(page.getByRole('button', { name: 'Estado: Paraná' })).toBeVisible();
  await expect(stat(page, 'Confirmados')).toHaveText('2.900.000');
});

test('lists states alphabetically and shows a message when nothing matches', async ({ page }) => {
  await page.goto('/home');
  await page.getByRole('button', { name: 'Estado: Acre' }).click();
  const modal = page.locator('ion-modal');

  await expect(modal.locator('ion-item')).toHaveText(['Acre', 'Paraná', 'São Paulo']);

  await modal.getByPlaceholder('Buscar estado...').fill('xyz');
  await expect(modal.getByText('Nenhum resultado encontrado.')).toBeVisible();

  await modal.getByRole('button', { name: 'Fechar' }).click();
  await expect(modal).toBeHidden();
  await expect(page.getByRole('button', { name: 'Estado: Acre' })).toBeVisible();
});

test.describe('when the API fails', () => {
  test.use({ apiFails: true });

  test('shows the error message instead of the stats', async ({ page }) => {
    await page.goto('/home');

    await expect(
      page.getByText('Falha ao carregar dados. Tente novamente mais tarde.')
    ).toBeVisible();
    await expect(page.locator('.stat-card')).toHaveCount(0);
  });
});
