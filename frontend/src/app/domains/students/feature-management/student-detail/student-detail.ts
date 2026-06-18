import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-detail.html',
  styleUrls: ['./student-detail.scss']
})
export class StudentDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Simulação de dados (em um caso real viria de um service)
  student = signal<any>(null);

  ngOnInit() {
    // Pegar o ID da rota e "buscar" o aluno (mock)
    const id = this.route.snapshot.paramMap.get('id');
    this.mockStudentData(id);
  }

  mockStudentData(id: string | null) {
    // Mock baseado no Lucas Oliveira da imagem
    this.student.set({
      id: 1,
      name: 'Lucas Oliveira',
      age: 8,
      status: 'Atenção',
      emotionalState: 'Ansioso',
      tags: ['TEA', 'Hipersensibilidade'],
      frequency: 75,
      avatarColor: '#f87171',
      timeline: [
        { type: 'Comportamento', date: '2026-03-28', description: 'Episódio de sobrecarga sensorial durante recreio', score: 2, icon: '😊' },
        { type: 'Aprendizado', date: '2026-03-25', description: 'Excelente progresso em matemática com material visual', score: 4, icon: '📚' },
        { type: 'Social', date: '2026-03-20', description: 'Interagiu positivamente com colega no trabalho em dupla', score: 5, icon: '🤝' }
      ],
      interactions: [
        { type: 'Família', date: '2026-03-30', description: 'Mãe relatou crise em casa após prova', response: 'Resposta: Vamos adaptar formato de avaliações', color: 'pink' },
        { type: 'Coordenação', date: '2026-03-15', description: 'Solicitação de apoio de psicopedagoga', color: 'blue' }
      ],
      strategies: [
        'Reduzir estímulos visuais e sonoros',
        'Permitir pausas sensoriais',
        'Usar materiais visuais estruturados',
        'Comunicar mudanças com antecedência'
      ]
    });
  }

  goBack() {
    this.router.navigate(['/turmas']);
  }

  editStudent() {
    // No protótipo, podemos emitir um evento ou navegar com queryParams
    // Para simplificar, vamos apenas alertar ou simular a abertura do modal
    console.log('Editar aluno:', this.student().id);
    // Em um sistema real, redirecionaríamos para turmas?edit=true&id=...
    this.router.navigate(['/turmas'], { queryParams: { edit: this.student().id } });
  }
}
