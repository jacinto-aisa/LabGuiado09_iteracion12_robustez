import { Page } from '@playwright/test';
import { PaginaBase } from './PaginaBase';

export class PagInicio extends PaginaBase {
  constructor(page: Page) {
    super(page, '/index.html', /Jacinto Aisa Ib[aá]ñez/i);
  }

  async estaImagenFotoVisible(): Promise<boolean> {
    return await this.page.getByAltText(/Jacinto Aisa Ib[aá]ñez/i).isVisible();
  }

  async recuperarNombre(): Promise<string | null> {
    return await this.page
      .getByRole('heading', { name: /Jacinto Aisa Ib[aá]ñez/i })
      .textContent();
  }
}
