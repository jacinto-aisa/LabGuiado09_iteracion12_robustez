import { expect, Locator, Page } from '@playwright/test';
import { esperarElementoAccionable } from '@support/RobustezPlaywright';
import { PaginaBase } from './PaginaBase';

export class PagCursosGrafico extends PaginaBase {
  constructor(page: Page) {
    super(page, '/cursos_graph.html', /Cursos graph/i);
  }

  private burbujaPorNumero(numero: number): Locator {
    return this.page
      .locator('#bubbleSvg g')
      .nth(numero - 1)
      .locator('circle');
  }

  private grupoPorNumero(numero: number): Locator {
    return this.page.locator('#courseGroups > div').nth(numero - 1);
  }

  async seleccionarBurbujaPorNumero(numero: number): Promise<void> {
    const burbuja = this.burbujaPorNumero(numero);

    await expect(burbuja).toBeVisible();
    await burbuja.click();
    await this.deberiaMostrarGruposDeCursos();
  }

  async desplegarGrupoPorNumero(numero: number): Promise<void> {
    const grupo = this.grupoPorNumero(numero);
    const botonDesplegar = grupo.locator('.cg-chev');

    await expect(grupo).toBeVisible();
    await expect(botonDesplegar).toBeVisible();
    await botonDesplegar.click();
    await expect(grupo.getByRole('link', { name: /solicitar/i }).first()).toBeVisible();
  }

  async solicitarPrimerCursoDelGrupo(numeroGrupo: number): Promise<void> {
    const enlaceSolicitud = this.grupoPorNumero(numeroGrupo)
      .getByRole('link', { name: /solicitar/i })
      .first();

    await esperarElementoAccionable(enlaceSolicitud);
    await expect(enlaceSolicitud).toHaveAttribute('href', /^mailto:/);
    await enlaceSolicitud.click();
  }

  async deberiaMostrarGruposDeCursos(): Promise<void> {
    const grupos = this.page.locator('#courseGroups > div');

    await expect(this.page.locator('#courseGroups')).toBeVisible();
    await expect(grupos.first()).toBeVisible();
  }
}
