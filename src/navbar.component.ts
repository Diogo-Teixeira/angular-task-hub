import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="brand">Angular Task Hub</div>
      <div class="links">
        <a routerLink="/tarefas" routerLinkActive="active">Tarefas</a>
        <a routerLink="/sobre" routerLinkActive="active">Sobre</a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 20px;
      background: #1e293b;
      color: #ffffff;
    }
    .brand {
      font-weight: 700;
      font-size: 1.1rem;
    }
    .links {
      display: flex;
      gap: 16px;
    }
    a {
      color: #cbd5e1;
      text-decoration: none;
      font-weight: 500;
    }
    a.active {
      color: #38bdf8;
      border-bottom: 2px solid #38bdf8;
      padding-bottom: 2px;
    }
  `]
})
export class NavbarComponent {}
