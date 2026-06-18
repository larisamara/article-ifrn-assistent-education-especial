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
    MentalLoadComponent, 
    AttendanceAlertsComponent, 
    StudentAttentionComponent,
    QuickActionsComponent,
    AiSuggestionsComponent
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  metrics = signal([
    { label: 'Alunos NEE', value: '5', icon: '📈', color: 'blue' },
    { label: 'Total Alunos', value: '28', icon: '↗️', color: 'green' },
    { label: 'Horas/Semana', value: '32h', icon: '📅', color: 'purple' },
    { label: 'Tarefas Pendentes', value: '12', icon: '⚠️', color: 'orange' }
  ]);
}
