import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WhatsAppPreviewComponent } from './components/whatsapp-preview';

@Component({
  selector: 'app-communication',
  standalone: true,
  imports: [CommonModule, FormsModule, WhatsAppPreviewComponent],
  templateUrl: './communication.html',
  styleUrls: ['./communication.scss']
})
export class CommunicationComponent {
  selectedChannel = signal('whatsapp');
  messageText = signal('');
  showPreview = signal(true);
  
  turmas = signal([
    { id: 1, name: '5º Ano A', selected: false },
    { id: 2, name: '5º Ano B', selected: false },
    { id: 3, name: '4º Ano A', selected: false },
    { id: 4, name: '4º Ano B', selected: false },
    { id: 5, name: '3º Ano A', selected: false }
  ]);

  students = signal([
    { id: 1, name: 'Lucas Oliveira', grade: '5º B', selected: false },
    { id: 2, name: 'Mariana Santos', grade: '5º B', selected: false },
    { id: 3, name: 'Pedro Costa', grade: '5º B', selected: false },
    { id: 4, name: 'Ana Paula Silva', grade: '5º B', selected: false },
    { id: 5, name: 'João Pedro Lima', grade: '5º B', selected: false }
  ]);

  templates = signal([
    { id: 1, name: 'Feedback Positivo', channel: 'whatsapp', text: 'Olá! Venho compartilhar uma notícia ótima: [ALUNO] teve um dia excelente hoje. [CONQUISTA]. Continue incentivando em casa! 😊' },
    { id: 2, name: 'Alerta de Comportamento', channel: 'whatsapp', text: 'Olá, tudo bem? Gostaria de agendar uma conversa sobre o comportamento de [ALUNO] hoje. Podemos falar às [HORARIO]?' },
    { id: 3, name: 'Solicitação de Apoio', channel: 'whatsapp', text: 'Olá! Notamos que [ALUNO] está com dificuldade em [MATERIA]. Sugerimos reforçar [ATIVIDADE] este final de semana.' },
    { id: 4, name: 'Relatório Semanal', channel: 'whatsapp', text: 'Segue o resumo das atividades de [ALUNO] desta semana. Em anexo o relatório pedagógico.' },
    { id: 5, name: 'Relatório de Incidente', channel: 'coord', text: 'Prezada coordenação, venho relatar um incidente ocorrido com [ALUNO] durante a aula de [MATERIA]. [SITUAÇÃO].' },
    { id: 6, name: 'Pedido de Material', channel: 'coord', text: 'Solicito a disponibilização de [MATERIAL] para atividades adaptadas da turma [TURMA].' }
  ]);

  selectedTemplate = signal<number | null>(null);

  filteredTemplates = computed(() => {
    return this.templates().filter(t => t.channel === this.selectedChannel());
  });

  selectedClassesCount = computed(() => this.turmas().filter(t => t.selected).length);
  selectedStudents = computed(() => this.students().filter(s => s.selected));
  selectedCount = computed(() => this.selectedStudents().length);
  allStudentsSelected = computed(() => this.students().length > 0 && this.students().every(s => s.selected));

  recipientText = computed(() => {
    if (this.selectedChannel() === 'coord') return 'Coordenação';
    const sCount = this.selectedCount();
    const tCount = this.selectedClassesCount();
    if (sCount === 0 && tCount === 0) return 'responsáveis';
    
    let parts = [];
    if (sCount > 0) parts.push(`${sCount} aluno(s)`);
    if (tCount > 0) parts.push(`${tCount * 25} responsáveis (turmas)`);
    return parts.join(' e ');
  });

  canSend = computed(() => {
    if (!this.messageText()) return false;
    if (this.selectedChannel() === 'coord') return true;
    return this.selectedCount() > 0 || this.selectedClassesCount() > 0;
  });

  applyTemplate(template: any) {
    this.selectedTemplate.set(template.id);
    this.messageText.set(template.text);
  }

  toggleTurma(id: number) {
    this.turmas.update(list => list.map(t => t.id === id ? { ...t, selected: !t.selected } : t));
  }

  toggleStudent(id: number) {
    this.students.update(list => list.map(s => s.id === id ? { ...s, selected: !s.selected } : s));
  }

  toggleAllStudents() {
    const target = !this.allStudentsSelected();
    this.students.update(list => list.map(s => ({ ...s, selected: target })));
  }

  togglePreview() {
    this.showPreview.update(v => !v);
  }

  sendMessage() {
    console.log('Enviando mensagem via', this.selectedChannel(), ':', this.messageText());
  }
}
