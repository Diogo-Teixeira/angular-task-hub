import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="about-box">
      <h2>Sobre a Aplicação</h2>
      <p>
        Projeto prático desenvolvido em Angular para a disciplina de Front-end Frameworks,
        demonstrando componentização, injeção de dependências, roteamento, formulários reativos,
        consumo de API HTTP e gerenciamento de estado com Signals.
      </p>
      <p>
        <strong>Integrantes:</strong> Diogo da Silva Teixeira (04211959); Berg William (04213987); Vinícius Silva Alves (04210056); Arthur Pereira Ferreira (04203560).
      </p>
    </section>
  `,
  styles: [`
    .about-box {
      max-width: 720px;
      margin: 24px auto;
      padding: 20px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: #f8fafc;
      line-height: 1.5;
    }
  `]
})
export class AboutComponent {}
