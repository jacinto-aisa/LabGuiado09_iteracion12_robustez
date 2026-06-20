import { test, expect } from '@fixtures/CoverageFixtures';
import { crearDecoradorTestsPorEntorno } from '@support/DecoradorTestPorEntorno';
import {
  clickYEsperarRespuesta,
  esperarElementoAccionable,
  navegarYEsperarPantalla,
} from '@support/RobustezPlaywright';

const testsPorEntorno = crearDecoradorTestsPorEntorno(test);

testsPorEntorno.describeSoloLocalFirst(
  'Iteración 12 · robustez, sincronización y señales observables',
  () => {
    test('espera un botón visible pero todavía no accionable', async ({ page }) => {
      await navegarYEsperarPantalla(
        page,
        '/robustez_lab.html',
        /laboratorio de robustez/i
      );

      const boton = page.getByRole('button', { name: /procesar estado/i });

      await expect(boton).toBeVisible();
      await expect(boton).toBeDisabled();
      await esperarElementoAccionable(boton);

      await boton.click();
      await expect(page.getByRole('status').filter({ hasText: /procesado/i }))
        .toBeVisible();
    });

    test('prepara waitForResponse antes de la acción que dispara la API', async ({
      page,
    }) => {
      await navegarYEsperarPantalla(
        page,
        '/robustez_lab.html',
        /laboratorio de robustez/i
      );

      const response = await clickYEsperarRespuesta(
        page,
        async () => {
          await page.getByRole('button', { name: /buscar cursos azure/i }).click();
        },
        apiResponse =>
          apiResponse.url().includes('/api/cursos') &&
          apiResponse.request().method() === 'GET' &&
          apiResponse.status() === 200
      );

      const body = await response.json();
      expect(body.total).toBeGreaterThan(0);

      const resultados = page.locator('#listaCursos');

      await expect(resultados.getByRole('listitem')).not.toHaveCount(0);
      await expect(resultados).toContainText(/Azure/i);
    });

    test('resuelve un overlay en vez de forzar el click', async ({ page }) => {
      await navegarYEsperarPantalla(
        page,
        '/robustez_lab.html',
        /laboratorio de robustez/i
      );

      const overlay = page.getByRole('dialog', { name: /aviso de laboratorio/i });
      await expect(overlay).toBeVisible();

      await overlay.getByRole('button', { name: /aceptar y continuar/i }).click();
      await expect(overlay).toBeHidden();

      const boton = page.getByRole('button', { name: /acción protegida/i });
      await esperarElementoAccionable(boton);
      await boton.click();

      await expect(page.getByRole('status').filter({ hasText: /ejecutada/i }))
        .toBeVisible();
    });
  }
);
