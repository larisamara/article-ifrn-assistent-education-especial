import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '@domains/shell/feature-layout/sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  templateUrl: './layout.html',
  styleUrls: ['./layout.scss']
})
export class LayoutComponent {
  // Este componente serve como "casca" ou Layout para as páginas internas.
  // Ele contém a Sidebar fixa e um espaço dinâmico (RouterOutlet).
}
