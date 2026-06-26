# Slide 12 — Orquestração de Microcomponentes no Dashboard

> **Nexus Edu Inclusivo** — Integração de múltiplos microcomponentes standalone no contêiner principal da página.

![Orquestração no Dashboard - Slide 12](/home/joelmaykon/.gemini/antigravity-cli/brain/4c6a84df-b8ae-4f63-98bd-e7ecc4225b0a/slide12_dashboard_code_1782487085282.jpg)

---

## 📄 Lógica (dashboard.ts)
*O contêiner importa diretamente os componentes que irá consumir. Sem NgModules, cada arquivo declara e gerencia de forma explícita suas dependências.*

```typescript
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// 📥 Importando os microcomponentes Standalone de forma direta e semântica
import { MentalLoadComponent } from '@domains/dashboard/ui-mental-load/mental-load';
import { AttendanceAlertsComponent } from '@domains/dashboard/ui-attendance-alerts/attendance-alerts';
import { StudentAttentionComponent } from '@domains/dashboard/ui-student-attention/student-attention';
import { QuickActionsComponent } from '@domains/dashboard/ui-quick-actions/quick-actions';
import { AiSuggestionsComponent } from '@domains/dashboard/ui-ai-suggestions/ai-suggestions';

@Component({
  selector: 'app-dashboard',
  standalone: true, // ✅ Standalone Component
  imports: [
    CommonModule,
    MentalLoadComponent,       // 🧠 Carga mental
    AttendanceAlertsComponent, // 🔔 Alertas de frequência
    StudentAttentionComponent, // 👥 Foco em alunos NEE
    QuickActionsComponent,     // ⚡ Ações de acesso rápido
    AiSuggestionsComponent     // 🤖 Copiloto de IA
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  // ✅ Estado reativo simples mantido na lona principal com Signals
  metrics = signal([
    { label: 'Alunos NEE', value: '5', icon: '📈' },
    { label: 'Total Alunos', value: '28', icon: '👥' }
  ]);
}
```

---

## 📄 Template (dashboard.html)
*A lona distribui os seletores customizados e passa os dados necessários. O código fica altamente limpo, declarativo e sem acoplamento de lógica.*

```html
<div class="dashboard-container">
  <!-- Cabeçalho Principal -->
  <header class="dashboard-header">
    <h1>Painel de Controle Docente</h1>
    <p>Nexus Edu Inclusivo — Resumo diário de suporte pedagógico</p>
  </header>

  <!-- Lona (Grid de Organização dos Microcomponentes) -->
  <div class="dashboard-layout">
    
    <!-- 1️⃣ Camada Superior: Termômetro de Carga Mental Docente -->
    <div class="top-section">
      <app-mental-load></app-mental-load>
    </div>

    <!-- 2️⃣ Corpo Principal: Alertas e Fluxo de Alunos -->
    <div class="middle-section">
      <main class="main-column">
        <app-attendance-alerts></app-attendance-alerts>
        <app-student-attention></app-student-attention>
      </main>

      <!-- 3️⃣ Barra Lateral Contextual: Ações Rápidas + IA -->
      <aside class="side-column">
        <app-quick-actions></app-quick-actions>
        <app-ai-suggestions></app-ai-suggestions>
      </aside>
    </div>
    
  </div>
</div>
```

---

## 📄 Estilo (dashboard.scss)
*CSS baseado em Grid Moderno e Flexbox para gerenciar o layout de forma responsiva sem frameworks pesados como Bootstrap ou Tailwind.*

```scss
.dashboard-container {
  padding: 1.5rem 2rem;
  background: #f8fafc;
  min-height: 100vh;

  .dashboard-header {
    margin-bottom: 2rem;
    h1 { font-size: 1.8rem; color: #1e293b; margin: 0; }
    p { color: #64748b; margin: 0.25rem 0 0; }
  }

  .dashboard-layout {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .middle-section {
    display: grid;
    grid-template-columns: 1fr 320px; // Principal largo + sidebar estreito
    gap: 1.5rem;

    // Adaptativo para telas menores
    @media (max-width: 1024px) {
      grid-template-columns: 1fr;
    }
  }

  .main-column, .side-column {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
}
```

---

## 🗣️ Roteiro de Fala para a Apresentação (Pitch do Slide 12)

> *"Neste slide, apresentamos a orquestração da tela principal do nosso sistema, o **DashboardComponent**, que atua como a lona integradora. Aqui podemos observar como a arquitetura em microcomponentes facilita o desenvolvimento declarativo no HTML. Em vez de termos um arquivo gigante com centenas de linhas de lógica e estilos acoplados, nós simplesmente orquestramos seletores customizados como `<app-mental-load>`, `<app-attendance-alerts>` e `<app-student-attention>`. Cada um desses blocos é isolado, gerencia seu próprio estado visual e se comunica com o contêiner de forma limpa. Do ponto de vista de estilo, utilizamos CSS Grid e Flexbox nativos, garantindo que o layout seja completamente fluido e adaptativo para dispositivos móveis ou desktops sem carregar bibliotecas externas de CSS, mantendo o bundle leve."*
