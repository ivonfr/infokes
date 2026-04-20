import { test, expect } from '@playwright/test'

test('click folder → show content', async ({ page }) => {
  
  // buka frontend
  await page.goto('http://localhost:5173')

  // klik folder pertama di kiri
  await page.click('.folder-item')

  // tunggu data muncul di kanan
  await page.waitForSelector('.content-panel')

  // cek apakah folder tampil
  const content = await page.locator('.content-panel').textContent()

  expect(content).toContain('API') // sesuaikan data
})