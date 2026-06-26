# Slide 10 — Configurações e Lona do Projeto para Microcomponentes

> **Nexus Edu Inclusivo** — Plataforma Angular para auxílio na Educação Especial (Gestão de PEI)

![Infográfico - Configurações e Lona do Projeto](/home/joelmaykon/.gemini/antigravity-cli/brain/4c6a84df-b8ae-4f63-98bd-e7ecc4225b0a/slide10_project_canvas_1782483897378.jpg)

---

## 1. Estrutura de Pastas (Lona do Projeto)

A árvore abaixo reflete a organização **real** do projeto, seguindo a convenção **Domain-Driven** com prefixos semânticos (`feature-`, `ui-`, `util-`).

```plaintext
frontend/src/
├── index.html                              ← Ponto de entrada HTML
├── main.ts                                 ← Bootstrap da aplicação Angular
├── styles.scss                             ← Estilos globais (variáveis, tipografia)
│
└── app/
    ├── app.ts                              ← 🏗️ AppComponent (Componente Raiz)
    ├── app.config.ts                       ← Configuração standalone (providers)
    ├── app.routes.ts                       ← Mapa de rotas com Lazy Loading
    │
    └── domains/                            ← 📦 Organização por Domínio de Negócio
        │
        ├── shell/                          ← 🟣 CAMADA ESTRUTURAL
        │   └── feature-layout/
        │       ├── layout.ts               ←   LayoutComponent (Sidebar + RouterOutlet)
        │       ├── layout.html
        │       └── sidebar/
        │           ├── sidebar.ts          ←   SidebarComponent (Menu de navegação)
        │           └── sidebar.html
        │
        ├── auth/                           ← 🔐 Autenticação
        │   └── feature-login/
        │       └── auth.ts                 ←   AuthComponent (Login/Registro)
        │
        ├── dashboard/                      ← 📊 DOMÍNIO DASHBOARD
        │   ├── feature-overview/
        │   │   └── dashboard.ts            ←   🔵 DashboardComponent (Página)
        │   ├── feature-management/
        │   │   └── management-dashboard.ts ←   ManagementDashboardComponent
        │   │
        │   ├── ui-mental-load/             ← ⭐ MICROCOMPONENTE
        │   │   └── mental-load.ts          ←   🌡️ Termômetro de carga mental
        │   ├── ui-attendance-alerts/       ← ⭐ MICROCOMPONENTE
        │   │   └── attendance-alerts.ts    ←   🔔 Alertas de frequência
        │   ├── ui-student-attention/       ← ⭐ MICROCOMPONENTE
        │   │   └── student-attention.ts    ←   👁️ Cards de alunos NEE
        │   ├── ui-quick-actions/           ← ⭐ MICROCOMPONENTE
        │   │   └── quick-actions.ts        ←   ⚡ Botões de ação rápida
        │   └── ui-ai-suggestions/          ← ⭐ MICROCOMPONENTE
        │       └── ai-suggestions.ts       ←   🤖 Sugestões com IA
        │
        ├── students/                       ← 👥 DOMÍNIO ALUNOS
        │   ├── feature-management/
        │   │   ├── students.ts             ←   🔵 StudentsComponent (Minha Turma)
        │   │   └── student-detail/
        │   │       └── student-detail.ts   ←   StudentDetailComponent
        │   ├── models/
        │   │   └── student.model.ts        ←   📐 Interface Student (Model)
        │   └── services/
        │       └── student.service.ts      ←   ⚙️ StudentService (Estado reativo)
        │
        ├── shared/                         ← 🟢 COMPONENTES COMPARTILHADOS
        │   ├── ui-alert/
        │   │   └── alert.ts                ← ⭐ MICROCOMPONENTE (genérico)
        │   └── util-alert/
        │       └── alert.service.ts        ←   AlertService (injetável global)
        │
        ├── pei/                            ← 📄 Plano de Ensino Individualizado
        ├── team/                           ← 🧑‍🤝‍🧑 Equipe Pedagógica
        ├── lesson-planner/                 ← 📖 Plano de Aula
        ├── library/                        ← 📚 Biblioteca de Recursos
        └── communication/                  ← 💬 Comunicação
```

> **Convenção de prefixos:**
> - `feature-` → Smart Component (lógica de negócio)
> - `ui-` → Presentational Component (microcomponente reutilizável) ⭐
> - `util-` → Serviço utilitário

---

## 2. Configurações do Ambiente

### 2.1 package.json — Dependências Principais

```json
{
  "dependencies": {
    "@angular/core": "^21.2.0",       // Framework principal (inclui Signals nativos)
    "@angular/common": "^21.2.0",     // Diretivas comuns (ngIf, ngFor, etc.)
    "@angular/forms": "^21.2.0",      // Formulários reativos (ReactiveFormsModule)
    "@angular/router": "^21.2.0",     // Roteamento SPA com Lazy Loading
    "@angular/platform-browser": "^21.2.0",
    "rxjs": "~7.8.0",                // Programação reativa (Observables)
    "tslib": "^2.3.0"                // Helpers do TypeScript
  },
  "devDependencies": {
    "@angular/cli": "^21.2.6",        // CLI para scaffolding e build
    "@angular/build": "^21.2.6",      // Builder oficial (esbuild)
    "typescript": "~5.9.2",           // Compilador TypeScript
    "vitest": "^4.0.8",              // Framework de testes unitários
    "@playwright/test": "^1.50.0",    // Testes E2E automatizados
    "husky": "^9.1.7",              // Git hooks (qualidade de commit)
    "@commitlint/cli": "^20.5.0"     // Padronização de commits
  }
}
```

### 2.2 angular.json — Configuração de Build

```json
{
  "projects": {
    "angular-app": {
      "projectType": "application",
      "sourceRoot": "src",
      "prefix": "app",                     // Prefixo dos seletores: app-*
      "schematics": {
        "@schematics/angular:component": {
          "style": "scss"                   // Todos os componentes usam SCSS
        }
      },
      "architect": {
        "build": {
          "builder": "@angular/build:application",  // Builder moderno (esbuild)
          "options": {
            "browser": "src/main.ts",       // 👈 Ponto de entrada da aplicação
            "tsConfig": "tsconfig.app.json",
            "inlineStyleLanguage": "scss",
            "styles": ["src/styles.scss"]   // 👈 Estilos globais
          },
          "configurations": {
            "production": {
              "budgets": [
                { "type": "initial", "maximumWarning": "500kB", "maximumError": "1MB" }
              ],
              "outputHashing": "all"        // Cache-busting em produção
            },
            "development": {
              "optimization": false,
              "sourceMap": true              // Source maps para debugging
            }
          }
        }
      }
    }
  }
}
```

### 2.3 tsconfig.json — Opções de Compilação

```json
{
  "compilerOptions": {
    "strict": true,                         // ✅ Modo estrito do TypeScript
    "target": "ES2022",                     // JavaScript moderno
    "module": "preserve",                   // Preserva import/export para o bundler
    "experimentalDecorators": true,         // Suporte a @Component, @Injectable
    "noImplicitReturns": true,              // Exige retorno explícito
    "noFallthroughCasesInSwitch": true,     // Segurança em switch/case
    "isolatedModules": true,                // Compilação isolada (esbuild)

    "baseUrl": "./",
    "paths": {
      "@app/*": ["src/app/*"],              // 👈 Atalho para app/
      "@domains/*": ["src/app/domains/*"],  // 👈 Atalho para domínios
      "@env/*": ["src/environments/*"]      // 👈 Atalho para ambientes
    }
  },
  "angularCompilerOptions": {
    "strictTemplates": true,                // ✅ Validação estrita nos templates HTML
    "strictInjectionParameters": true,      // ✅ DI tipada
    "strictInputAccessModifiers": true      // ✅ @Input() com acesso controlado
  }
}
```

> [!IMPORTANT]
> Os **path aliases** (`@domains/*`) permitem imports limpos como:
> `import { AlertComponent } from '@domains/shared/ui-alert/alert'`
> em vez de caminhos relativos longos como `'../../../shared/ui-alert/alert'`

---

## 3. Módulo Principal (Integração Standalone)

> **Nota:** O Nexus Edu Inclusivo utiliza a arquitetura **Standalone** do Angular 21 — não existe `app.module.ts`. A integração é feita via `app.config.ts` + `app.routes.ts`.

### 3.1 app.config.ts — Configuração de Providers

```typescript
// Substitui o antigo AppModule — configuração sem NgModule
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),  // Captura erros globais
    provideRouter(routes)                  // Registra todas as rotas (com lazy loading)
  ]
};
```

### 3.2 app.routes.ts — Registro dos Componentes via Rotas

```typescript
import { Routes } from '@angular/router';
import { LayoutComponent } from '@domains/shell/feature-layout/layout';

export const routes: Routes = [
  // Rota pública — fora do layout
  { 
    path: '', 
    loadComponent: () => import('@domains/auth/feature-login/auth')
      .then(m => m.AuthComponent) 
  },
  
  // Rotas internas — dentro do LayoutComponent (Sidebar + RouterOutlet)
  {
    path: '',
    component: LayoutComponent,         // 👈 "Lona" que envolve todas as páginas
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('@domains/dashboard/feature-overview/dashboard')
          .then(m => m.DashboardComponent)     // 👈 Lazy Loading
      },
      { 
        path: 'turmas', 
        loadComponent: () => import('@domains/students/feature-management/students')
          .then(m => m.StudentsComponent) 
      },
      { 
        path: 'turmas/:id', 
        loadComponent: () => import('@domains/students/feature-management/student-detail/student-detail')
          .then(m => m.StudentDetailComponent) 
      },
      { path: 'pei',         loadComponent: () => import('@domains/pei/feature-management/pei').then(m => m.PeiComponent) },
      { path: 'equipe',      loadComponent: () => import('@domains/team/feature-management/team').then(m => m.TeamComponent) },
      { path: 'plano-aula',  loadComponent: () => import('@domains/lesson-planner/feature-management/lesson-planner').then(m => m.LessonPlannerComponent) },
      { path: 'biblioteca',  loadComponent: () => import('@domains/library/feature-management/library').then(m => m.LibraryComponent) },
      { path: 'comunicacao',  loadComponent: () => import('@domains/communication/feature-management/communication').then(m => m.CommunicationComponent) },
      { path: 'gestao',      loadComponent: () => import('@domains/dashboard/feature-management/management-dashboard').then(m => m.ManagementDashboardComponent) },
    ]
  },
  
  { path: '**', redirectTo: '' }  // Wildcard → redireciona para login
];
```

---

## 4. AppComponent — A "Lona" Final

### 4.1 app.ts — Componente Raiz

```typescript
// O componente raiz é minimalista — apenas carrega o roteamento
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',           // 👈 Usado no index.html: <app-root></app-root>
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      width: 100%;
    }
  `]
})
export class App {
  // O componente root apenas carrega o roteamento principal.
  // A lógica real de visualização acontece no Layout e nas Páginas.
}
```

### 4.2 layout.html — A "Lona" que Recebe os Microcomponentes

```html
<!-- LayoutComponent: Casca visual que envolve TODAS as páginas internas -->
<div class="app-shell">
  <!-- Componente do Menu Lateral (fixo, persistente) -->
  <app-sidebar></app-sidebar>

  <!-- Área de Conteúdo que muda conforme a rota -->
  <main class="main-content">
    <router-outlet></router-outlet>  <!-- 👈 Aqui entra o Dashboard, Turmas, PEI... -->
  </main>
</div>
```

### 4.3 dashboard.ts — Onde os Microcomponentes São Montados

```typescript
// O DashboardComponent importa e orquestra os 5 microcomponentes
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MentalLoadComponent } from '@domains/dashboard/ui-mental-load/mental-load';
import { AttendanceAlertsComponent } from '@domains/dashboard/ui-attendance-alerts/attendance-alerts';
import { StudentAttentionComponent } from '@domains/dashboard/ui-student-attention/student-attention';
import { QuickActionsComponent } from '@domains/dashboard/ui-quick-actions/quick-actions';
import { AiSuggestionsComponent } from '@domains/dashboard/ui-ai-suggestions/ai-suggestions';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MentalLoadComponent,        // 🌡️ Microcomponente: Termômetro de carga
    AttendanceAlertsComponent,  // 🔔 Microcomponente: Alertas de frequência
    StudentAttentionComponent,  // 👁️ Microcomponente: Cards de alunos NEE
    QuickActionsComponent,      // ⚡ Microcomponente: Ações rápidas
    AiSuggestionsComponent      // 🤖 Microcomponente: Sugestões IA
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  // Dados reativos via Signals (sem RxJS aqui — mais simples e performático)
  metrics = signal([
    { label: 'Alunos NEE', value: '5', icon: '📈', color: 'blue' },
    { label: 'Total Alunos', value: '28', icon: '↗️', color: 'green' },
    { label: 'Horas/Semana', value: '32h', icon: '📅', color: 'purple' },
    { label: 'Tarefas Pendentes', value: '12', icon: '⚠️', color: 'orange' }
  ]);
}
```

---

## 5. Setup Inicial / Bootstrap

### 5.1 index.html — Ponto de Entrada HTML

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Nexus Edu Inclusivo</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <app-root></app-root>  <!-- 👈 Angular injeta o AppComponent aqui -->
</body>
</html>
```

### 5.2 main.ts — Inicialização da Aplicação

```typescript
// Bootstrap standalone (Angular 21 — sem platformBrowserDynamic)
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)   // 👈 Inicializa o AppComponent com os providers
  .catch((err) => console.error(err));
```

> [!NOTE]
> No Angular 21 com **Standalone Components**, o bootstrap usa `bootstrapApplication()` em vez do antigo `platformBrowserDynamic().bootstrapModule(AppModule)`. Isso elimina a necessidade de NgModules.

---

## 6. Comandos de Criação dos Microcomponentes

Comandos `ng generate` equivalentes utilizados para criar os microcomponentes com a padronização do projeto:

```bash
# 🌡️ Termômetro de Carga Mental
ng generate component domains/dashboard/ui-mental-load/mental-load --standalone --skip-tests

# 🔔 Alertas de Frequência
ng generate component domains/dashboard/ui-attendance-alerts/attendance-alerts --standalone --skip-tests

# 👁️ Cards de Alunos que Precisam de Atenção
ng generate component domains/dashboard/ui-student-attention/student-attention --standalone --skip-tests

# ⚡ Ações Rápidas
ng generate component domains/dashboard/ui-quick-actions/quick-actions --standalone --skip-tests

# 🤖 Sugestões com IA
ng generate component domains/dashboard/ui-ai-suggestions/ai-suggestions --standalone --skip-tests

# ⚠️ Alerta Genérico (Shared — reutilizável entre domínios)
ng generate component domains/shared/ui-alert/alert --standalone --skip-tests

# ⚙️ Serviço de Alertas (injetável global)
ng generate service domains/shared/util-alert/alert --skip-tests
```

> **Padrão observado:** Todos os microcomponentes são gerados com a flag `--standalone`, eliminando a necessidade de declaração em NgModules. Cada um reside em sua própria pasta `ui-*` dentro do domínio correspondente.

---

## 7. Resumo Técnico para o Slide

| Aspecto | Tecnologia / Padrão |
|:---|:---|
| **Framework** | Angular 21.2.0 |
| **Linguagem** | TypeScript 5.9 (strict mode) |
| **Reatividade** | Signals (nativo Angular) + RxJS 7.8 |
| **Arquitetura** | Standalone Components (sem NgModules) |
| **Organização** | Domain-Driven com prefixos `feature-`, `ui-`, `util-` |
| **Carregamento** | Lazy Loading via `loadComponent()` |
| **Estilização** | SCSS com variáveis globais |
| **Testes** | Vitest (unitários) + Playwright (E2E) |
| **Qualidade** | Husky + Commitlint (commits convencionais) |
| **Builder** | esbuild (`@angular/build:application`) |
| **Path Aliases** | `@domains/*`, `@app/*`, `@env/*` |

---

*Conteúdo extraído diretamente do código-fonte do projeto Nexus Edu Inclusivo para o Slide 10 da apresentação de TCC — IFRN.*
