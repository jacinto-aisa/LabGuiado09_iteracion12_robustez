import { expect, type Locator, type Page, type Response } from '@playwright/test';

export type PredicadoRespuesta = (response: Response) => boolean | Promise<boolean>;

export async function esperarElementoAccionable(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible();
  await expect(locator).toBeEnabled();
}

export async function navegarYEsperarDocumentoBasico(
  page: Page,
  ruta: string
): Promise<Response | null> {
  const response = await page.goto(ruta, {
    waitUntil: 'domcontentloaded',
  });

  expect(response?.ok(), `La navegación a ${ruta} debe devolver una respuesta OK`).toBeTruthy();
  await expect(page.locator('body')).toBeVisible();

  return response;
}

export async function navegarYEsperarPantalla(
  page: Page,
  ruta: string,
  titulo: string | RegExp
): Promise<Response | null> {
  const response = await navegarYEsperarDocumentoBasico(page, ruta);

  await expect(
    page.getByRole('heading', {
      name: titulo,
    })
  ).toBeVisible();

  return response;
}

export async function clickYEsperarRespuesta(
  page: Page,
  accion: () => Promise<void>,
  predicado: PredicadoRespuesta
): Promise<Response> {
  const responsePromise = page.waitForResponse(predicado);

  await accion();

  const response = await responsePromise;
  expect(response.ok(), `La respuesta ${response.url()} debe ser OK`).toBeTruthy();

  return response;
}

export async function clickYEsperarURL(
  page: Page,
  locator: Locator,
  urlEsperada: RegExp | string
): Promise<void> {
  const urlPromise = page.waitForURL(urlEsperada);

  await esperarElementoAccionable(locator);
  await locator.click();
  await urlPromise;
}

export async function esperarSinSpinnerVisible(page: Page): Promise<void> {
  await expect(page.getByRole('status').filter({ hasText: /cargando|procesando/i })).toHaveCount(0);
}
