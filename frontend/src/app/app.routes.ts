import { Routes } from '@angular/router';
import { LayoutComponent } from '@domains/shell/feature-layout/layout';

export const routes: Routes = [
  // Rota de Login / Landing Page (Fora do Layout com Sidebar)
  { 
    path: '', 
    loadComponent: () => import('@domains/auth/feature-login/auth').then(m => m.AuthComponent) 
  },
  
  // Rotas Internas (Dentro do Layout com Sidebar)
  {
    path: '',
    component: LayoutComponent,
    children: [
      { 
        path: 'dashboard', 
        loadComponent: () => import('@domains/dashboard/feature-overview/dashboard').then(m => m.DashboardComponent) 
      },
      { 
        path: 'turmas', 
        loadComponent: () => import('@domains/students/feature-management/students').then(m => m.StudentsComponent) 
      },
      { 
        path: 'turmas/:id', 
        loadComponent: () => import('@domains/students/feature-management/student-detail/student-detail').then(m => m.StudentDetailComponent) 
      },
      { 
        path: 'equipe', 
        loadComponent: () => import('@domains/team/feature-management/team').then(m => m.TeamComponent) 
      },
      // Placeholder routes
      { 
        path: 'pei', 
        loadComponent: () => import('@domains/pei/feature-management/pei').then(m => m.PeiComponent) 
      },
      { 
        path: 'plano-aula', 
        loadComponent: () => import('@domains/lesson-planner/feature-management/lesson-planner').then(m => m.LessonPlannerComponent) 
      },
      { 
        path: 'biblioteca', 
        loadComponent: () => import('@domains/library/feature-management/library').then(m => m.LibraryComponent) 
      },
      { 
        path: 'comunicacao', 
        loadComponent: () => import('@domains/communication/feature-management/communication').then(m => m.CommunicationComponent) 
      },
      { 
        path: 'gestao', 
        loadComponent: () => import('@domains/dashboard/feature-management/management-dashboard').then(m => m.ManagementDashboardComponent) 
      },
      { path: 'ajuda', loadComponent: () => import('@domains/dashboard/feature-overview/dashboard').then(m => m.DashboardComponent) },
      { path: 'configuracao', loadComponent: () => import('@domains/dashboard/feature-overview/dashboard').then(m => m.DashboardComponent) },
    ]
  },
  
  // Wildcard para redirecionar ao login em caso de rota não encontrada
  { path: '**', redirectTo: '' }
];
