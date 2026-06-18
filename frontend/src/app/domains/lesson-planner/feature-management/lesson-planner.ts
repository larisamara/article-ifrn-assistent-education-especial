import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-lesson-planner',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './lesson-planner.html',
  styleUrls: ['./lesson-planner.scss']
})
export class LessonPlannerComponent {
  private fb = inject(FormBuilder);

  isGenerating = signal(false);
  planGenerated = signal(false);

  plannerForm: FormGroup = this.fb.group({
    theme: ['Sistema Solar', Validators.required],
    series: ['4º Ano'],
    discipline: ['Matemática'],
    neeProfiles: this.fb.group({
      tea: [true],
      tdah: [true],
      dislexia: [true],
      altasHabilidades: [true]
    })
  });

  savedPlans = signal([
    { title: 'Sistema Solar', discipline: 'Ciências', series: '4º ano' },
    { title: 'Frações e Pizza', discipline: 'Matemática', series: '5º ano' },
    { title: 'Contos de Fadas Adaptados', discipline: 'Português', series: '3º ano' }
  ]);

  aiTips = signal([
    'Use materiais concretos sempre que possível',
    'Varie os formatos: visual, auditivo, cinestésico',
    'Permita múltiplas formas de expressão',
    'Comunique a estrutura da aula com antecedência'
  ]);

  generatedData = signal({
    title: 'Sistema Solar',
    base: {
      objective: 'Compreender a organização do Sistema Solar e características dos planetas',
      duration: '50 minutos',
      materials: 'Bolas de isopor, tintas, imagens dos planetas, vídeo educativo'
    },
    adaptations: [
      { 
        type: 'TEA', 
        students: 2, 
        items: [
          'Usar materiais visuais estruturados (cartões, diagramas)',
          'Reduzir estímulos sonoros durante explicação',
          'Permitir pausas sensoriais a cada 15 minutos',
          'Comunicar etapas da aula com antecedência'
        ] 
      },
      { 
        type: 'TDAH', 
        students: 1, 
        items: [
          'Dividir conteúdo em blocos de 10-15 minutos',
          'Incluir movimentação entre atividades',
          'Usar elementos lúdicos e interativos',
          'Checklist visual para acompanhar progresso'
        ] 
      },
      { 
        type: 'Dislexia', 
        students: 1, 
        items: [
          'Usar fonte dyslexic-friendly (OpenDyslexic)',
          'Fornecer material em áudio',
          'Mais tempo para leitura e escrita',
          'Avaliação oral como opção'
        ] 
      },
      { 
        type: 'Altas Habilidades', 
        students: 1, 
        items: [
          'Desafios avançados e projetos de aprofundamento',
          'Autonomia para pesquisar além do conteúdo',
          'Oportunidade de ensinar colegas',
          'Conexões interdisciplinares'
        ] 
      }
    ]
  });

  generatePlan() {
    console.log('Botão clicado! Status do formulário:', this.plannerForm.valid);
    
    if (this.plannerForm.valid) {
      this.isGenerating.set(true);
      this.planGenerated.set(false);

      console.log('Iniciando simulação de 2 segundos...');
      
      // Simulação de geração por IA
      setTimeout(() => {
        console.log('Simulação concluída. Exibindo resultados.');
        this.isGenerating.set(false);
        this.planGenerated.set(true);
      }, 2000);
    } else {
      console.warn('Formulário inválido. Preencha todos os campos obrigatórios.');
      Object.keys(this.plannerForm.controls).forEach(key => {
        const controlErrors = this.plannerForm.get(key)?.errors;
        if (controlErrors != null) {
          console.log('Erro no campo ' + key + ':', controlErrors);
        }
      });
    }
  }
}
