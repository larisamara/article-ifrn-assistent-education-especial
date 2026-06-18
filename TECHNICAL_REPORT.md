# Relatório Técnico de Arquitetura e Implementação: Projeto Nexus Edu Inclusivo

Este documento detalha a fundamentação arquitetural e os requisitos técnicos do sistema Nexus Edu Inclusivo, formatado para integração em artigos científicos e documentação técnica de alta credibilidade.

---

## 1. Implementação da Arquitetura MVC (Model-View-Controller)

A arquitetura MVC foi adotada para garantir a separação de preocupações (Separation of Concerns), facilitando a manutenção e escalabilidade do software. Abaixo, exemplificamos a implementação em três domínios fundamentais.

### Exemplo 1: Domínio Dashboard (Métricas e Carga Mental)
Neste módulo, o **Model** gerencia o estado da carga mental e métricas de desempenho, o **Controller** orquestra a atualização desses dados e a **View** renderiza o termômetro de sobrecarga.

```typescript
// MODEL: DashboardService (services/dashboard.service.ts)
@Injectable({ providedIn: 'root' })
export class DashboardService {
  // Estado reativo utilizando Signals
  mentalLoad = signal<number>(78); 
  metrics = signal({ totalStudents: 28, neeStudents: 5, weeklyHours: 32, pendingTasks: 12 });
}

// CONTROLLER: DashboardComponent (feature-overview/dashboard.ts)
@Component({ ... })
export class DashboardComponent {
  private dashService = inject(DashboardService);
  
  // Expõe os dados do Model para a View
  currentLoad = this.dashService.mentalLoad;
  stats = this.dashService.metrics;
}

// VIEW: DashboardTemplate (feature-overview/dashboard.html)
<div class="thermometer">
  <span>Carga Mental: {{ currentLoad() }}%</span>
  <div class="bar" [style.width.%]="currentLoad()"></div>
</div>
```

### Exemplo 2: Domínio Minha Turma (Gestão de Alunos)
A gestão de alunos utiliza o Model para persistência em memória (mock) e lógica de filtragem, enquanto o Controller lida com a interação do usuário nos filtros.

```typescript
// MODEL: Student (models/student.model.ts)
export interface Student {
  id: number;
  name: string;
  status: 'Atenção' | 'Estável' | 'Evoluindo';
  needs: string[];
}

// CONTROLLER: StudentsComponent (feature-management/students.ts)
export class StudentsComponent {
  private studentService = inject(StudentService);
  searchText = signal('');

  // Lógica de filtragem delegada ao Controller para otimização da View
  filteredStudents = computed(() => {
    return this.studentService.students().filter(s => 
      s.name.toLowerCase().includes(this.searchText().toLowerCase())
    );
  });
}
```

### Exemplo 3: Domínio PEI (Plano de Ensino Individualizado)
O módulo PEI exemplifica a complexidade do Model ao lidar com múltiplos campos e metas pedagógicas.

```typescript
// MODEL: Pei (models/pei.model.ts)
export interface PeiGoal {
  title: string;
  strategies: string[];
  progress: number;
}

// CONTROLLER: PeiComponent (feature-management/pei.ts)
export class PeiComponent {
  private peiService = inject(PeiService);
  
  // Ação do Controller que invoca o Model para processar dados
  exportPdf() {
    this.peiService.generateDocument(this.currentStudentId);
  }
}
```

---

## 2. Diagramas e Requisitos

### 2.1 Tabela de Casos de Uso (Use Cases)

| ID | Caso de Uso | Ator Principal | Descrição |
|:---|:---|:---|:---|
| UC01 | Monitorar Carga Mental | Professor | Visualização do nível de sobrecarga baseado em tarefas pendentes e carga horária. |
| UC02 | Gerenciar Alunos NEE | Professor / Coordenador | Cadastro e acompanhamento de estudantes com necessidades educacionais especiais. |
| UC03 | Elaborar PEI | Professor | Definição de metas, estratégias e acompanhamento do progresso pedagógico individual. |
| UC04 | Analisar Métricas da Turma | Coordenador / Gestor | Visão macro da frequência e evolução dos alunos da instituição. |

### 2.2 Requisitos Funcionais e Não Funcionais (RF e RNF)

| Tipo | Código | Requisito | Objetivo |
|:---|:---|:---|:---|
| **RF** | RF01 | Autenticação JWT | Garantir acesso seguro baseado em perfis (Professor, Gestor). |
| **RF** | RF02 | Gráfico de Carga Mental | Notificar o usuário quando a sobrecarga ultrapassar 75%. |
| **RF** | RF03 | Exportação de PEI | Gerar documentos em PDF para fins legais e pedagógicos. |
| **RNF** | RNF01 | Design Inclusivo | Interface acessível seguindo padrões de alto contraste e legibilidade. |
| **RNF** | RNF02 | Performance Reativa | Utilização de Signals para atualizações de UI em tempo real sem lag. |
| **RNF** | RNF03 | Escalabilidade MVC | Código modularizado para fácil inserção de novos domínios. |

---

## 3. Diagrama de Classes (Estrutura MVC)

```mermaid
classDiagram
    class DashboardService {
        +mentalLoad: Signal~number~
        +metrics: Signal~Stats~
        +getMetrics()
    }
    class StudentService {
        +students: Signal~Student[]~
        +addStudent(data)
        +filterByStatus(status)
    }
    class PeiService {
        +currentPei: Signal~Pei~
        +updateGoal(id, progress)
        +exportPdf()
    }
    
    class DashboardComponent {
        -dashService: DashboardService
        +renderChart()
    }
    class StudentsComponent {
        -studentService: StudentService
        +openModal()
        +search(term)
    }
    class PeiComponent {
        -peiService: PeiService
        +onSave()
    }

    DashboardComponent ..> DashboardService : Controller -> Model
    StudentsComponent ..> StudentService : Controller -> Model
    PeiComponent ..> PeiService : Controller -> Model
```

---

## 4. Análise de Dados e Visualização: O Termômetro de Carga Mental

Para o contexto de um artigo científico, a visualização de dados do Nexus Edu Inclusivo foi projetada para mitigar o esgotamento docente.

### Cenário de Exemplo:
O sistema apresenta um **Termômetro de Carga Mental** operando em **78%**. Este valor é derivado de uma função multivariada que processa:
1.  **Volume Populacional:** 28 alunos totais.
2.  **Complexidade Pedagógica:** 5 alunos com NEE (Necessidades Educacionais Especiais), que demandam elaboração de PEI.
3.  **Intensidade Laboral:** 32 horas semanais de carga direta.
4.  **Pendências:** 12 tarefas acumuladas (correções, registros, reuniões).

**Interpretação Científica:**
O índice de 78% aciona um alerta visual de "Atenção Crítica". O sistema, através do Controller, sugere ao usuário o **adiamento de tarefas não essenciais** e a **delegação de responsabilidades**, atuando como uma ferramenta de suporte à decisão clínica-pedagógica para preservação da saúde mental do educador.

```mermaid
pie title Distribuição da Turma (Exemplo Científico)
    "Alunos Regulares (82%)" : 23
    "Alunos NEE (18%)" : 5
```

---
*Nota: Este documento fornece a base estrutural para a redação de resultados e discussão em publicações acadêmicas.*
