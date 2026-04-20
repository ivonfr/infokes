# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/e2e/folder.e2e.spec.ts >> click folder → show content
- Location: tests/e2e/folder.e2e.spec.ts:3:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:5173/
Call log:
  - navigating to "http://localhost:5173/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test('click folder → show content', async ({ page }) => {
  4  |   
  5  |   // buka frontend
> 6  |   await page.goto('http://localhost:5173')
     |              ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:5173/
  7  | 
  8  |   // klik folder pertama di kiri
  9  |   await page.click('.folder-item')
  10 | 
  11 |   // tunggu data muncul di kanan
  12 |   await page.waitForSelector('.content-panel')
  13 | 
  14 |   // cek apakah folder tampil
  15 |   const content = await page.locator('.content-panel').textContent()
  16 | 
  17 |   expect(content).toContain('API') // sesuaikan data
  18 | })
```