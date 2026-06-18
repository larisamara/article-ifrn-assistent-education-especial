import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class SidebarComponent {
  private router = inject(Router);
  
  isOpen = signal(false);

  menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '🏠' },
    { label: 'Minha Turma', path: '/turmas', icon: '👥' },
    { label: 'PEI', path: '/pei', icon: '📄' },
    { label: 'Equipe', path: '/equipe', icon: '🧑‍🤝‍🧑' },
    { label: 'Plano de Aula', path: '/plano-aula', icon: '📖' },
    { label: 'Biblioteca', path: '/biblioteca', icon: '📚' },
    { label: 'Comunicação', path: '/comunicacao', icon: '💬' },
    { label: 'Gestão Escolar', path: '/gestao', icon: '📊' },
    { label: 'Ajuda', path: '/ajuda', icon: '❓' },
    { label: 'Configurações', path: '/configuracao', icon: '⚙️' }
  ];

  toggle() {
    this.isOpen.update(v => !v);
  }

  logout() {
    this.router.navigate(['/']);
  }

  closeOnMobile() {
    if (window.innerWidth < 768) {
      this.isOpen.set(false);
    }
  }
}
