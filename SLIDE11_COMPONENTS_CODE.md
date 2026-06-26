# Slide 11 — Microcomponentes Reutilizáveis (Lógica e Apresentação)

> **Nexus Edu Inclusivo** — Apresentação dos conceitos modernos do Angular 21 (Standalone, Signals, e a nova API de Inputs).

![Código MentalLoadComponent - Slide 11](/home/joelmaykon/.gemini/antigravity-cli/brain/4c6a84df-b8ae-4f63-98bd-e7ecc4225b0a/slide11_mental_load_linear_code_1782486329643.jpg)

---

## 1️⃣ Componente: MentalLoadComponent
*Responsável por calcular e renderizar o termômetro de estresse ou carga mental docente de forma dinâmica e reativa.*

### 📄 Lógica (mental-load.ts)
```typescript
import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-mental-load',
  standalone: true, // ✅ Sem necessidade de NgModule
  templateUrl: './mental-load.html',
  styleUrls: ['./mental-load.scss']
})
export class MentalLoadComponent {
  // ✅ Signal Input (Angular 21): reativo e tipado
  value = input<number>(0); 

  // ✅ Computed Signal: calcula o status automaticamente quando 'value' muda
  status = computed(() => {
    return this.value() > 70 ? 'Crítico' : 'Estável';
  });
}
```

### 📄 Template (mental-load.html)
```html
<div class="mental-load-card">
  <div class="header">
    <h3>Carga Mental</h3>
    <span class="percentage">{{ value() }}%</span>
  </div>
  
  <!-- Barra de progresso linear de leitura imediata para slides -->
  <div class="progress-bar">
    <div class="fill" [style.width.%]="value()"></div>
  </div>

  <span class="status-badge" [class]="status().toLowerCase()">
    {{ status() }}
  </span>
</div>
```

### 📄 Estilo (mental-load.scss)
```scss
.mental-load-card {
  padding: 1.2rem;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);

  .header {
    display: flex;
    justify-content: space-between;
    font-weight: 700;
  }

  .progress-bar {
    height: 8px;
    background: #f1f5f9;
    border-radius: 4px;
    overflow: hidden;
    margin: 0.8rem 0;

    .fill {
      height: 100%;
      background: #6366f1;
      transition: width 0.3s ease;
    }
  }

  .status-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    
    &.critico { background: #fee2e2; color: #ef4444; }
    &.estavel { background: #dcfce7; color: #22c55e; }
  }
}
```

---

## 2️⃣ Componente: AlertComponent
*Exibe um alerta de forma independente. Utiliza a nova diretiva de Inputs obrigatórios e a nova API de Outputs do Angular.*

### 📄 Lógica (alert.ts)
```typescript
import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.html',
  styleUrls: ['./alert.scss']
})
export class AlertComponent {
  // ✅ Signal Input Obrigatório: garante o preenchimento pelo componente pai
  title = input.required<string>();
  
  description = input<string>('');
  type = input<'success' | 'warning' | 'error'>('warning');

  // ✅ Nova API de Output: emissor de eventos nativo e mais limpo
  close = output<void>();
}
```

### 📄 Template (alert.html)
```html
<div class="alert-box" [class]="type()">
  <div class="content">
    <h4>{{ title() }}</h4>
    <p *ngIf="description()">{{ description() }}</p>
  </div>
  
  <!-- Emite o evento close ao clicar no botão -->
  <button class="close-btn" (click)="close.emit()">✕</button>
</div>
```

### 📄 Estilo (alert.scss)
```scss
.alert-box {
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-left: 4px solid;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  &.success { border-color: #10b981; background: #e6f4ea; color: #065f46; }
  &.warning { border-color: #f59e0b; background: #fef3c7; color: #92400e; }
  &.error { border-color: #ef4444; background: #fee2e2; color: #991b1b; }

  .content {
    h4 { margin: 0; font-size: 0.95rem; font-weight: 700; }
    p { margin: 0.25rem 0 0; font-size: 0.85rem; opacity: 0.9; }
  }

  .close-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    color: inherit;
    opacity: 0.6;
    &:hover { opacity: 1; }
  }
}
```

---

## 🗣️ Roteiro de Fala para a Apresentação (Pitch do Slide 11)

> *"Neste slide, apresentamos a implementação de dois dos nossos microcomponentes reutilizáveis, o **MentalLoadComponent** e o **AlertComponent**, evidenciando o uso dos padrões mais modernos do Angular 21. Adotamos o modelo **Standalone**, o que elimina totalmente o overhead de arquivos de módulo adicionais e simplifica a compilação. Para a reatividade de dados, utilizamos **Signals**, especificamente a nova API `input()` e `computed()`. Isso significa que a interface gráfica é atualizada de forma granular e cirúrgica apenas no ponto onde o dado mudou, sem a necessidade de varrer toda a árvore de componentes da tela. Essa decisão arquitetural resulta em um sistema mais leve, escalável e de manutenção extremamente simplificada."*
