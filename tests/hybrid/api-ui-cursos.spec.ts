import { test, expect } from '@fixtures/CoverageFixtures';
import { API_BASE_URL } from '@support/env';
import { crearDecoradorTestsPorEntorno } from '@support/DecoradorTestPorEntorno';
import { navegarYEsperarPantalla } from '@support/RobustezPlaywright';

const testsPorEntorno = crearDecoradorTestsPorEntorno(test);

testsPorEntorno.describeSoloLocalFirst('Pruebas híbridas API + UI local-first', () => {
  test('devuelve contrato mínimo de cursos y lo valida en la UI local', async ({
    request,
    page,
  }) => {
    const response = await request.get(`${API_BASE_URL}/api/cursos`, {
      params: { tecnologia: 'Azure' },
    });

    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.total).toBeGreaterThan(0);

    const titulo = body.data[0].titulo;

    await navegarYEsperarPantalla(page, '/cursos_graph.html', /cursos/i);
    await expect(page.getByText(titulo).first()).toBeVisible();
  });
});
