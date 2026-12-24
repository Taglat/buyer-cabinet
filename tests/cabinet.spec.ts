import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

const normalize = (text: string | null) => (text ?? '').replace(/\s/g, ' ')

test('суммы в учебных данных сходятся', async () => {
  const order = JSON.parse(await readFile('src/data/order.json', 'utf8'))
  let total = 0
  for (const item of order.items) {
    if (item.status !== 'matched') continue
    expect(item.quantity * item.unitPriceKopecks, `позиция ${item.id}`).toBe(item.lineTotalKopecks)
    total += item.lineTotalKopecks
  }
  expect(total).toBe(order.totalKopecks)
})

test('исходное состояние: 9 из 10 подобрано, итог предварительный', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Заявка № 853933' })).toBeVisible()
  expect(normalize(await page.getByTestId('total').textContent())).toBe('131 786 ₽')
  await expect(page.getByText('за 9 из 10 позиций')).toBeVisible()
  await expect(page.getByText('Это не окончательная сумма')).toBeVisible()
  await expect(page.getByTestId('payment')).toHaveText('Пока не требуется')

  const pending = page.getByTestId('item-10')
  await expect(pending).toContainText('Ещё подбираем товар')
  await expect(pending).toContainText('Цена и срок появятся, когда найдём товар')
  await expect(pending).not.toContainText('₽')
})

test('покупатель подтверждает заказ, после этого ждём оплату', async ({ page }) => {
  await page.goto('/?state=approval')
  await page.getByRole('button', { name: 'Подтвердить 9 позиций' }).click()
  await expect(page.getByRole('heading', { name: 'Заказ подтверждён, ждём оплату' })).toBeVisible()
  await expect(page.getByTestId('payment')).toHaveText('Ждём оплату')
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Предложение готово, проверьте его' })).toBeVisible()
})

test('счёт скачивается и совпадает с исходным PDF', async ({ page }) => {
  await page.goto('/')
  const downloading = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Скачать счёт, PDF' }).click()
  const download = await downloading
  expect(download.suggestedFilename()).toBe('Счёт DEMO-853933.pdf')
  const [actual, source] = await Promise.all([readFile(await download.path()), readFile('public/invoice-demo.pdf')])
  expect(actual.equals(source)).toBe(true)
})

test('ни в одном состоянии страница не прокручивается вбок', async ({ page }) => {
  for (const state of ['received', 'matching', 'approval', 'awaitingPayment', 'paid', 'shipped']) {
    await page.goto(`/?state=${state}`)
    await expect(page.locator('h1')).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, state).toBeLessThanOrEqual(0)
  }
})

test('ссылка ведёт к неподобранной позиции и не остаётся в адресе следующего этапа', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Показать эту позицию' }).click()
  await expect(page.getByTestId('item-10')).toBeInViewport()
  await page.getByRole('button', { name: 'Дальше' }).click()
  await expect(page).toHaveURL(/\?state=approval$/)
})
