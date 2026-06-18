import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-management-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './management-dashboard.html',
  styleUrls: ['./management-dashboard.scss']
})
export class ManagementDashboardComponent {
  // Dados simulados da rede municipal
  schoolsData = signal([
    { name: 'EM Ana Costa', neeStudents: 42, teachers: 12, criticalLoad: 92, absenteeism: 18, status: 'Crítico' },
    { name: 'EM João Silva', neeStudents: 35, teachers: 15, criticalLoad: 75, absenteeism: 12, status: 'Atenção' },
    { name: 'EM José Santos', neeStudents: 28, teachers: 10, criticalLoad: 85, absenteeism: 15, status: 'Crítico' },
    { name: 'EM Maria Lima', neeStudents: 22, teachers: 14, criticalLoad: 60, absenteeism: 8, status: 'Normal' },
    { name: 'EM Pedro Costa', neeStudents: 31, teachers: 13, criticalLoad: 82, absenteeism: 14, status: 'Atenção' },
    { name: 'EM Rosa Silva', neeStudents: 18, teachers: 12, criticalLoad: 55, absenteeism: 5, status: 'Normal' }
  ]);

  // Estatísticas calculadas
  totalNEEStudents = computed(() => this.schoolsData().reduce((acc, s) => acc + s.neeStudents, 0));
  totalTeachers = computed(() => this.schoolsData().reduce((acc, s) => acc + s.teachers, 0));
  avgLoad = computed(() => Math.round(this.schoolsData().reduce((acc, s) => acc + s.criticalLoad, 0) / this.schoolsData().length));
  avgAbsenteeism = computed(() => Math.round(this.schoolsData().reduce((acc, s) => acc + s.absenteeism, 0) / this.schoolsData().length));

  // Distribuição por NEE
  neeDistribution = [
    { name: 'TEA', value: 45, color: '#6366f1' },
    { name: 'TDAH', value: 32, color: '#8b5cf6' },
    { name: 'Dislexia', value: 28, color: '#ec4899' },
    { name: 'Altas Hab.', value: 18, color: '#f97316' },
    { name: 'Outros', value: 22, color: '#14b8a6' }
  ];

  // Alertas
  alerts = [
    { school: 'EM Ana Costa', message: 'Carga crítica de 92% - necessita reforço imediato', type: 'critical' },
    { school: 'EM João Silva', message: 'Absenteísmo docente em 18%', type: 'warning' },
    { school: 'EM José Santos', message: 'Proporção NEE/professor acima da média', type: 'warning' }
  ];

  // Recomendações
  recommendations = [
    'Redistribuir alunos NEE em escolas críticas',
    'Contratar auxiliares para EM Ana Costa',
    'Oferecer formação continuada em TEA',
    'Investigar causas do absenteísmo docente'
  ];

  // Handlers
  exportReport() {
    console.log('Exportando relatório...');
  }
}
