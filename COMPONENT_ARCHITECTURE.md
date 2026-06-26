# Arquitetura de Componentes — Nexus Edu Inclusivo

Estrutura de componentes do frontend Angular, organizada por funcionalidade macro do menu lateral. Conteúdo para integração em artigo científico.

---

## Resumo Visual — Esboço dos Componentes da Interface

![Esboço da Arquitetura de Componentes do Nexus Edu Inclusivo](/home/joelmaykon/.gemini/antigravity-cli/brain/4c6a84df-b8ae-4f63-98bd-e7ecc4225b0a/component_architecture_diagram_1782480799601.jpg)

> O esboço acima apresenta a **visão panorâmica** da divisão de componentes Angular na interface do Nexus Edu Inclusivo. O `AppComponent` (raiz) orquestra três blocos estruturais — **Sidebar**, **Header** e **Footer** — enquanto a área central alterna dinamicamente entre o `DashboardComponent` e as demais páginas via `<router-outlet>`. Na base, os **microcomponentes reutilizáveis** (MetricCard, AlertCard, Thermometer, QuickAction, StudentCard) são consumidos por múltiplas telas, garantindo consistência visual e manutenibilidade.

---

## 1. Estrutura Geral (Shell da Aplicação)

O `AppComponent` é o ponto de entrada. Ele carrega ou a tela de login (rota `/`) ou o `LayoutComponent`, que contém a **Sidebar fixa** e uma área de conteúdo dinâmica.

```mermaid
graph TD
    classDef root fill:#6366f1,stroke:#4f46e5,color:#fff,font-weight:bold
    classDef shell fill:#8b5cf6,stroke:#7c3aed,color:#fff

    App["AppComponent"]:::root
    App -->|"rota /"| Auth["AuthComponent<br/>Login"]:::shell
    App -->|"rotas internas"| Layout["LayoutComponent"]:::root

    Layout --> Sidebar["SidebarComponent"]:::shell
    Layout -->|"router-outlet"| Content["Conteudo Dinamico<br/>por rota"]:::shell
```

> A `SidebarComponent` é **persistente** — renderizada uma única vez e compartilhada por todas as páginas internas.

---

## 2. Esboço Visual da Interface

```mermaid
block-beta
  columns 3
  block:side["SidebarComponent"]:1
    S1["Dashboard"]
    S2["Minha Turma"]
    S3["PEI"]
    S4["Equipe"]
    S5["Plano de Aula"]
    S6["Biblioteca"]
    S7["Comunicacao"]
    S8["Gestao Escolar"]
  end
  block:content["Conteudo Dinamico via router-outlet"]:2
    C1["Componente da rota ativa"]
  end
```

---

## 3. Componentes por Funcionalidade Macro

Cada subseção abaixo representa um item do menu lateral e seus componentes internos.

---

### 3.1 Dashboard (Visão Geral)

Rota: `/dashboard` — Orquestra 5 sub-componentes de UI.

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold
    classDef ui fill:#06b6d4,stroke:#0891b2,color:#fff

    Dash["DashboardComponent"]:::feature

    Dash --> ML["MentalLoadComponent<br/>Termometro de Carga Mental"]:::ui
    Dash --> AA["AttendanceAlertsComponent<br/>Alertas de Frequencia"]:::ui
    Dash --> SA["StudentAttentionComponent<br/>Cards de Alunos NEE"]:::ui
    Dash --> QA["QuickActionsComponent<br/>Acoes Rapidas"]:::ui
    Dash --> AI["AiSuggestionsComponent<br/>Sugestoes de IA"]:::ui
```

| Componente | Tipo | Responsabilidade |
|:---|:---|:---|
| `DashboardComponent` | Feature | Orquestra UI, gerencia métricas via `signal()` |
| `MentalLoadComponent` | UI | Termômetro visual de sobrecarga docente |
| `AttendanceAlertsComponent` | UI | Lista de alertas de frequência |
| `StudentAttentionComponent` | UI | Cards de alunos que precisam de atenção |
| `QuickActionsComponent` | UI | Botões de ação rápida |
| `AiSuggestionsComponent` | UI | Sugestões geradas por IA |

---

### 3.2 Minha Turma (Gestão de Alunos)

Rotas: `/turmas` e `/turmas/:id`

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold
    classDef ui fill:#06b6d4,stroke:#0891b2,color:#fff
    classDef shared fill:#10b981,stroke:#059669,color:#fff
    classDef model fill:#f59e0b,stroke:#d97706,color:#fff

    Students["StudentsComponent<br/>Kanban + Formulario"]:::feature
    Students --> Alert["AlertComponent<br/>Notificacoes"]:::shared
    Students --> Service["StudentService<br/>Estado Reativo"]:::model
    Students --> Model["Student Model<br/>Interface TS"]:::model

    Detail["StudentDetailComponent<br/>Perfil do Aluno"]:::feature
    Detail --> Service
```

| Componente | Tipo | Responsabilidade |
|:---|:---|:---|
| `StudentsComponent` | Feature | Kanban de alunos, busca, filtros, modal de cadastro |
| `StudentDetailComponent` | Feature | Visualização detalhada de um aluno |
| `AlertComponent` | Shared | Notificações genéricas (sucesso, erro, aviso) |
| `StudentService` | Service | Estado reativo dos alunos (CRUD em memória) |
| `Student` | Model | Interface TypeScript do aluno |

---

### 3.3 PEI (Plano de Ensino Individualizado)

Rota: `/pei`

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold
    classDef model fill:#f59e0b,stroke:#d97706,color:#fff

    PEI["PeiComponent<br/>Metas e Estrategias"]:::feature
    PEI --> PService["PeiService<br/>Gerencia documentos"]:::model
    PEI --> PModel["PeiGoal Model<br/>Interface de Metas"]:::model
```

---

### 3.4 Equipe

Rota: `/equipe`

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold

    Team["TeamComponent<br/>Gestao da equipe pedagogica"]:::feature
```

---

### 3.5 Plano de Aula

Rota: `/plano-aula`

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold

    Lesson["LessonPlannerComponent<br/>Planejamento de aulas"]:::feature
```

---

### 3.6 Biblioteca

Rota: `/biblioteca`

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold

    Library["LibraryComponent<br/>Materiais e recursos"]:::feature
```

---

### 3.7 Comunicação

Rota: `/comunicacao`

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold

    Comm["CommunicationComponent<br/>Mensagens e avisos"]:::feature
```

---

### 3.8 Gestão Escolar

Rota: `/gestao`

```mermaid
graph TD
    classDef feature fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold

    Mgmt["ManagementDashboardComponent<br/>Painel administrativo"]:::feature
```

---

## 4. Hierarquia em Foco: App → Dashboard → StudentAttention

Caminho completo desde o componente raiz até os cards de alunos:

```mermaid
graph LR
    classDef l1 fill:#6366f1,stroke:#4f46e5,color:#fff,font-weight:bold
    classDef l2 fill:#8b5cf6,stroke:#7c3aed,color:#fff,font-weight:bold
    classDef l3 fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold
    classDef l4 fill:#06b6d4,stroke:#0891b2,color:#fff,font-weight:bold

    A["AppComponent"]:::l1
    B["LayoutComponent"]:::l2
    C["DashboardComponent"]:::l3
    D["StudentAttentionComponent"]:::l4

    A -->|"rota interna"| B
    B -->|"/dashboard"| C
    C -->|"app-student-attention"| D
```

| Nível | Componente | Papel |
|:---:|:---|:---|
| 1 | `AppComponent` | Bootstrap e roteamento raiz |
| 2 | `LayoutComponent` | Sidebar fixa + área dinâmica |
| 3 | `DashboardComponent` | Orquestra 5 componentes UI |
| 4 | `StudentAttentionComponent` | Cards de alunos NEE |

---

## 5. Reutilização de Componentes

### 5.1 Mapa de Consumo — Organizado por Camadas

Para tornar a arquitetura clara, os componentes foram organizados em **três camadas**:

```mermaid
graph TD
    classDef estrutural fill:#8b5cf6,stroke:#7c3aed,color:#fff,font-weight:bold
    classDef pagina fill:#3b82f6,stroke:#2563eb,color:#fff,font-weight:bold
    classDef micro fill:#10b981,stroke:#059669,color:#fff,font-weight:bold

    subgraph ESTRUTURAL["1 - CAMADA ESTRUTURAL"]
        Layout["LayoutComponent"]:::estrutural
        Sidebar["SidebarComponent"]:::estrutural
    end

    subgraph PAGINAS["2 - CAMADA DE PAGINAS"]
        Dashboard["DashboardComponent"]:::pagina
        Students["StudentsComponent"]:::pagina
    end

    subgraph MICRO["3 - CAMADA DE MICROCOMPONENTES"]
        ML["MentalLoadComponent"]:::micro
        AA["AttendanceAlertsComponent"]:::micro
        SA["StudentAttentionComponent"]:::micro
        QA["QuickActionsComponent"]:::micro
        AI["AiSuggestionsComponent"]:::micro
        Alert["AlertComponent"]:::micro
    end

    Layout --> Sidebar
    Dashboard --> ML
    Dashboard --> AA
    Dashboard --> SA
    Dashboard --> QA
    Dashboard --> AI
    Students --> Alert

    style ESTRUTURAL fill:#8b5cf610,stroke:#8b5cf6,stroke-width:2px,color:#8b5cf6
    style PAGINAS fill:#3b82f610,stroke:#3b82f6,stroke-width:2px,color:#3b82f6
    style MICRO fill:#10b98110,stroke:#10b981,stroke-width:2px,color:#10b981
```

### 5.2 Descrição das Camadas

**1️⃣ Camada Estrutural** (Roxo) — É a base da aplicação. O `LayoutComponent` define a moldura da tela e o `SidebarComponent` gerencia o menu de navegação. São fixos e estão presentes em toda a aplicação.

**2️⃣ Camada de Páginas** (Azul) — São as telas principais que o professor acessa. O `DashboardComponent` é o painel inicial com métricas gerais. O `StudentsComponent` é a página "Minha Turma", onde o professor vê a lista de alunos.

**3️⃣ Camada de Microcomponentes** (Verde) — Blocos reutilizáveis que compõem as páginas. Cada um tem uma responsabilidade única:

| Microcomponente | Responsabilidade |
|:---|:---|
| `MentalLoadComponent` | Exibe o termômetro de carga mental |
| `AttendanceAlertsComponent` | Lista os alertas críticos de frequência |
| `StudentAttentionComponent` | Mostra o status de atenção de cada aluno |
| `QuickActionsComponent` | Botões de ações rápidas |
| `AiSuggestionsComponent` | Sugestões com IA (trabalho futuro) |
| `AlertComponent` | Item de alerta reutilizável, usado dentro da lista de alertas |

> [!TIP]
> Essa separação por camadas facilita a **manutenção**, permite **testes isolados** e garante que os mesmos microcomponentes possam ser reutilizados em diferentes páginas.

### 5.3 Tabela de Reutilização

| Componente | Camada | Consumido por | Escopo |
|:---|:---|:---|:---|
| `SidebarComponent` | 1️⃣ Estrutural | `LayoutComponent` | Todas as rotas internas |
| `DashboardComponent` | 2️⃣ Página | `LayoutComponent` (via rota) | Painel inicial |
| `StudentsComponent` | 2️⃣ Página | `LayoutComponent` (via rota) | Minha Turma |
| `MentalLoadComponent` | 3️⃣ Micro | `DashboardComponent` | Relatórios |
| `AttendanceAlertsComponent` | 3️⃣ Micro | `DashboardComponent` | Turma |
| `StudentAttentionComponent` | 3️⃣ Micro | `DashboardComponent` | Dashboard e Turma |
| `QuickActionsComponent` | 3️⃣ Micro | `DashboardComponent` | Sidebar contextual |
| `AiSuggestionsComponent` | 3️⃣ Micro | `DashboardComponent` | PEI e Plano de Aula |
| `AlertComponent` | 3️⃣ Micro | `StudentsComponent` | Qualquer domínio |

### 5.4 Padrões Arquiteturais

```mermaid
mindmap
  root((Reutilizacao))
    Standalone
      Sem NgModule
      Import direto
    Lazy Loading
      loadComponent por rota
      Bundle otimizado
    Prefixos
      feature: smart component
      ui: presentational
      util: servico
    Shared
      AlertComponent global
      AlertService injetavel
```

> [!IMPORTANT]
> Componentes `ui-*` são **presentational** — sem lógica de negócio, recebem dados via `signal()`. Isso maximiza a reutilização.

---

## 6. Estrutura de Diretórios

```
frontend/src/app/
├── app.ts                          ← AppComponent (Root)
├── app.routes.ts                   ← Rotas
├── domains/
│   ├── auth/
│   │   └── feature-login/          ← AuthComponent
│   ├── dashboard/
│   │   ├── feature-overview/       ← DashboardComponent
│   │   ├── feature-management/     ← ManagementDashboardComponent
│   │   ├── ui-mental-load/         ← MentalLoadComponent
│   │   ├── ui-attendance-alerts/   ← AttendanceAlertsComponent
│   │   ├── ui-student-attention/   ← StudentAttentionComponent
│   │   ├── ui-quick-actions/       ← QuickActionsComponent
│   │   └── ui-ai-suggestions/     ← AiSuggestionsComponent
│   ├── students/
│   │   ├── feature-management/     ← StudentsComponent
│   │   ├── models/                 ← Student interface
│   │   └── services/               ← StudentService
│   ├── shell/
│   │   └── feature-layout/         ← LayoutComponent
│   │       └── sidebar/            ← SidebarComponent
│   ├── shared/
│   │   ├── ui-alert/               ← AlertComponent
│   │   └── util-alert/             ← AlertService
│   ├── pei/                        ← PeiComponent
│   ├── team/                       ← TeamComponent
│   ├── lesson-planner/             ← LessonPlannerComponent
│   ├── library/                    ← LibraryComponent
│   └── communication/              ← CommunicationComponent
```

---

## 7. Fluxo de Dados (Dashboard)

```mermaid
sequenceDiagram
    autonumber
    participant Router as Router
    participant Layout as LayoutComponent
    participant Dash as DashboardComponent
    participant SA as StudentAttentionComponent

    Router->>Layout: Rota interna
    Layout->>Router: router-outlet /dashboard
    Router->>Dash: Lazy load
    Dash->>Dash: Inicializa metrics signal
    Dash->>SA: Renderiza componente
    SA->>SA: Exibe cards de alunos
```

---

*Documento para a seção de Arquitetura do artigo científico — IFRN, Nexus Edu Inclusivo.*
