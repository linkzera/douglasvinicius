import { expect, test } from '@playwright/test'

test('home page loads and displays main CTA', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Douglas Vinicius/i)
  await expect(page.getByRole('heading', { name: /Douglas Vinicius/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /E-mail/i }).first()).toBeVisible()
  await expect(page.getByRole('heading', { name: /Projetos/i }).first()).toBeVisible()
})
