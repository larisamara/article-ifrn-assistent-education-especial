import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-library',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './library.html',
  styleUrls: ['./library.scss']
})
export class LibraryComponent {
  private router = inject(Router);

  searchText = signal('');
  selectedDiscipline = signal('Todas');
  selectedSeries = signal('Todas');
  selectedTags = signal<string[]>([]);

  subjects = ['Português', 'Matemática', 'Ciências', 'História', 'Geografia'];
  grades = ['1º Ano', '2º Ano', '3º Ano', '4º Ano', '5º Ano'];
  allTags = [
    'Visual', 'Prático', 'Lúdico', 'Movimento', 'Interativo',
    'TEA-adaptado', 'TDAH-adaptado', 'Dislexia-adaptado',
    'Experimento', 'Criativo', 'Estruturado'
  ];

  metrics = signal([
    { label: 'Total de Planos', value: 6, icon: '📖', color: 'blue' },
    { label: 'Favoritos', value: 3, icon: '⭐', color: 'purple' },
    { label: 'Disciplinas', value: 5, icon: '📁', color: 'green' },
    { label: 'Tags', value: 11, icon: '🏷️', color: 'orange' }
  ]);

  plans = signal([
    {
      id: 1,
      title: 'Sistema Solar e Planetas',
      description: 'Exploração do sistema solar com materiais táteis e visuais estruturados',
      subject: 'Ciências',
      grade: '5º Ano',
      favorite: true,
      tags: ['Visual', 'Prático', 'TEA-adaptado'],
      adaptations: ['TEA', 'TDAH', 'Dislexia'],
      author: 'Ana Silva',
      createdAt: '14/03/2024'
    },
    {
      id: 2,
      title: 'Frações e Partes do Todo',
      description: 'Ensino de frações usando materiais manipuláveis e jogos',
      subject: 'Matemática',
      grade: '4º Ano',
      favorite: false,
      tags: ['Lúdico', 'Manipulável', 'TDAH-adaptado'],
      adaptations: ['TDAH', 'Dislexia'],
      author: 'Carlos Mendes',
      createdAt: '09/03/2024'
    },
    {
      id: 3,
      title: 'Verbos de Ação - Português',
      description: 'Aprendizado de verbos através de atividades de movimento',
      subject: 'Português',
      grade: '3º Ano',
      favorite: true,
      tags: ['Movimento', 'Interativo', 'Cinestésico'],
      adaptations: ['TDAH', 'TEA'],
      author: 'Beatriz Costa',
      createdAt: '07/03/2024'
    },
    {
      id: 4,
      title: 'Ciclo da Água',
      description: 'Experimentos práticos para entender o ciclo da água',
      subject: 'Ciências',
      grade: '4º Ano',
      favorite: false,
      tags: ['Experimento', 'Visual', 'Prático'],
      adaptations: ['TEA', 'Altas Habilidades'],
      author: 'Ana Silva',
      createdAt: '04/03/2024'
    },
    {
      id: 5,
      title: 'Adição e Subtração com Reagrupamento',
      description: 'Operações matemáticas com material dourado e passo a passo visual',
      subject: 'Matemática',
      grade: '3º Ano',
      favorite: true,
      tags: ['Concreto', 'Passo-a-passo', 'Dislexia-adaptado'],
      adaptations: ['Dislexia', 'TDAH'],
      author: 'Carlos Mendes',
      createdAt: '29/02/2024'
    },
    {
      id: 6,
      title: 'Produção de Texto - Narrativa',
      description: 'Escrita criativa com estrutura visual e exemplos',
      subject: 'Português',
      grade: '5º Ano',
      favorite: false,
      tags: ['Criativo', 'Estruturado', 'Altas-Habilidades'],
      adaptations: ['Dislexia', 'Altas Habilidades'],
      author: 'Beatriz Costa',
      createdAt: '27/02/2024'
    }
  ]);

  filteredPlans = computed(() => {
    const search = this.searchText().toLowerCase();
    const disc = this.selectedDiscipline();
    const seri = this.selectedSeries();
    const tags = this.selectedTags();

    return this.plans().filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search) || p.description.toLowerCase().includes(search);
      const matchesDisc = disc === 'Todas' || p.subject === disc;
      const matchesSeri = seri === 'Todas' || p.grade === seri;
      const matchesTags = tags.length === 0 || tags.every(t => p.tags.includes(t));
      return matchesSearch && matchesDisc && matchesSeri && matchesTags;
    });
  });

  toggleFavorite(plan: any) {
    this.plans.update(list => list.map(p => p.id === plan.id ? { ...p, favorite: !p.favorite } : p));
  }

  toggleTag(tag: string) {
    this.selectedTags.update(tags => 
      tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags, tag]
    );
  }

  clearFilters() {
    this.selectedDiscipline.set('Todas');
    this.selectedSeries.set('Todas');
    this.selectedTags.set([]);
    this.searchText.set('');
  }

  hasActiveFilters() {
    return this.selectedDiscipline() !== 'Todas' || 
           this.selectedSeries() !== 'Todas' || 
           this.selectedTags().length > 0 || 
           this.searchText() !== '';
  }

  goToPlanner() {
    this.router.navigate(['/plano-aula']);
  }
}
