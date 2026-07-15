import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('catálogo, curso y lector funcionan', async ({ page }) => {
  await page.goto('/cursos')
  await expect(page.getByRole('heading', { name: 'Elige dónde conectar.' })).toBeVisible()
  await page.locator('a[href="/cursos/programacion-3"]').click()
  await expect(page.getByRole('heading', { name: 'Programación 3' })).toBeVisible()
  await expect(page.locator('a[href="/cursos/programacion-3/csharp-type-system"]').first()).toHaveAttribute('href', '/cursos/programacion-3/csharp-type-system')
  await page.goto('/cursos/programacion-3/csharp-type-system')
  await expect(page.getByRole('heading', { name: 'Sistema de tipos, nullabilidad y memoria' })).toBeVisible()
  await expect(page.getByText('int lives = 3;', { exact: true })).toBeAttached()
  await expect(page.getByRole('heading', { name: 'Explorador de tipos C#' })).toBeAttached()
})

test('la guía NFS migrada conserva su contenido', async ({ page }) => {
  await page.goto('/cursos/redes-computacionales-1/nfs-ubuntu')
  await expect(page.locator('main')).toContainText('NFS (Network File System)')
  await expect(page.locator('main')).toContainText('¿Qué es NFS?')
})

test('los iconos pedagógicos se renderizan como SVG', async ({ page }) => {
  await page.goto('/cursos/programacion-1/intro-java')
  const section = page.getByRole('heading', { name: '4. Características principales' }).locator('..')
  await expect(section.locator('svg')).toHaveCount(4)
  await expect(section.getByText('Icon', { exact: true })).toHaveCount(0)
  await expect(section.getByText('box', { exact: true })).toHaveCount(0)
  await expect(section.getByText('globe', { exact: true })).toHaveCount(0)
})

test('el lector no desborda horizontalmente', async ({ page }) => {
  await page.goto('/cursos/programacion-3/csharp-type-system')
  const sizes = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }))
  expect(sizes.page).toBeLessThanOrEqual(sizes.viewport)
})

test('la composición se adapta de 390 a 1920 px', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'La matriz completa se ejecuta una sola vez.')
  const widths = [390, 768, 1024, 1280, 1440, 1920]

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const home = await page.evaluate(() => {
      const heading = document.querySelector('main h1')?.getBoundingClientRect()
      const map = document.querySelector('[aria-label="Mapa del método NODO"]')?.getBoundingClientRect()
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        heading: heading && { left: heading.left, right: heading.right, top: heading.top, bottom: heading.bottom },
        map: map && { left: map.left, right: map.right, top: map.top, bottom: map.bottom },
      }
    })
    expect(home.scrollWidth, `Inicio a ${width}px`).toBeLessThanOrEqual(home.clientWidth)
    expect(home.heading).toBeTruthy()
    expect(home.map).toBeTruthy()
    if (width > 1120) expect(home.heading!.right, `Hero superpuesto a ${width}px`).toBeLessThan(home.map!.left)
    else expect(home.map!.top, `Hero apilado a ${width}px`).toBeGreaterThan(home.heading!.bottom)

    await page.goto('/cursos/redes-computacionales-1/dhcp-teoria')
    const lesson = await page.evaluate(() => {
      const heading = document.querySelector('main h1')?.getBoundingClientRect()
      const center = document.querySelector('main > div')?.getBoundingClientRect()
      return {
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        heading: heading && { left: heading.left, right: heading.right },
        center: center && { left: center.left, right: center.right },
      }
    })
    expect(lesson.scrollWidth, `Lector a ${width}px`).toBeLessThanOrEqual(lesson.clientWidth)
    expect(lesson.heading).toBeTruthy()
    expect(lesson.center).toBeTruthy()
    expect(lesson.heading!.left).toBeGreaterThanOrEqual(lesson.center!.left)
    expect(lesson.heading!.right).toBeLessThanOrEqual(lesson.center!.right)
  }
})

test('inicio no presenta violaciones críticas de accesibilidad', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations.filter((item) => item.impact === 'critical')).toEqual([])
})
