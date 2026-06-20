import { Page } from '@playwright/test';
import { clickYEsperarURL } from '@support/RobustezPlaywright';

export class HeaderComponent {
  constructor(private readonly page: Page) {}

  async irAInicio(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: /inicio/i }),
      /index\.html$/
    );
  }

  async irAMetodo(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: 'Método', exact: true }),
      /metodo_docente\.html$/
    );
  }

  async irAExperiencia(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: /experiencia/i }),
      /experiencia\.html$/
    );
  }

  async irAJardin(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: 'JARDIN', exact: true }),
      /jardin\.html$/
    );
  }

  async irACursosGrafico(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: 'Cursos graph', exact: true }),
      /cursos_graph\.html$/
    );
  }

  async irACursosEtiquetas(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: 'Cursos etiquetas', exact: true }),
      /cursos_etiquetas\.html$/
    );
  }

  async irAClientes(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: /clientes/i }),
      /clientes\.html$/
    );
  }

  async irACertificaciones(): Promise<void> {
    await clickYEsperarURL(
      this.page,
      this.page.getByRole('link', { name: /certificaciones/i }).first(),
      /certificaciones\.html$/
    );
  }
}
