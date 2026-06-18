import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AlertService } from '@domains/shared/util-alert/alert.service';
import { AlertComponent } from '@domains/shared/ui-alert/alert';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AlertComponent],
  templateUrl: './team.html',
  styleUrls: ['./team.scss']
})
export class TeamComponent {
  private fb = inject(FormBuilder);
  private alertService = inject(AlertService);

  // Filtros e Estado da UI
  equipeFilter = signal<'todos' | 'professor' | 'gestor'>('todos');
  searchText = signal('');
  isModalOpen = signal(false);
  isEditing = signal(false);
  loading = signal(false);

  // Opções de Especialização
  specOptions = ['Educação Inclusiva', 'TEA', 'TDAH', 'Dislexia', 'Altas Habilidades', 'Libras', 'Psicopedagogia'];

  // Lista de usuários da equipe
  users = signal<any[]>([
    { 
      id: 1, 
      type: 'professor', 
      name: 'Ana Silva', 
      email: 'ana.silva@escola.com', 
      phone: '(11) 98765-1234', 
      disciplines: ['Matemática', 'Ciências'], 
      classes: ['5º Ano A', '5º Ano B'], 
      specializations: ['Educação Inclusiva', 'TEA'] 
    },
    { 
      id: 2, 
      type: 'professor', 
      name: 'Carla Souza', 
      email: 'carla@escola.com',
      phone: '(11) 99999-8888', 
      disciplines: ['Língua Portuguesa'], 
      classes: ['6º A', '7º B'], 
      specializations: ['Mestrado em Ed.'], 
    },
    { 
      id: 3, 
      type: 'gestor', 
      name: 'Ricardo Melo', 
      role: 'Diretor Financeiro', 
      phone: '(11) 98888-7777', 
      email: 'ricardo@escola.com',
      specializations: ['Gestão Escolar']
    },
    {
      id: 4,
      type: 'gestor',
      name: 'Carlos Mendes',
      role: 'Coordenador Pedagógico',
      email: 'carlos.mendes@escola.com',
      phone: '(11) 99876-5432',
      specializations: ['Educação Especial']
    }
  ]);

  // Estatísticas calculadas reativamente
  teamStats = computed(() => {
    const team = this.users();
    return {
      total: team.length,
      professores: team.filter(u => u.type === 'professor').length,
      gestores: team.filter(u => u.type === 'gestor').length
    };
  });

  // Formulário Reativo
  regForm: FormGroup = this.fb.group({
    id: [null],
    type: ['professor'], // 'professor' ou 'gestor'
    name: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    disciplines: [[]],
    classes: [[]],
    specializations: [[]],
    role: [''], // Campo específico para gestor
    disciplineInput: [''], // Campo auxiliar
    classInput: [''] // Campo auxiliar
  });

  // Lista filtrada baseada no tipo e na busca por texto
  filteredUsers = computed(() => {
    let list = this.users();
    const filter = this.equipeFilter();
    const search = this.searchText().toLowerCase();

    if (filter !== 'todos') {
      list = list.filter(u => u.type === filter);
    }

    if (search) {
      list = list.filter(u => 
        u.name.toLowerCase().includes(search) || 
        u.email?.toLowerCase().includes(search) ||
        u.specializations?.some((s: string) => s.toLowerCase().includes(search))
      );
    }
    return list;
  });

  // Abrir modal para novo ou edição
  openModal(user: any = null) {
    this.isEditing.set(!!user);
    this.regForm.reset({ 
      type: user?.type || 'professor',
      specializations: [],
      disciplines: [],
      classes: []
    });
    
    if (user) {
      this.regForm.patchValue({
        ...user,
        disciplineInput: user.disciplines?.join(', '),
        classInput: user.classes?.join(', ')
      });
    }
    
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  toggleSpec(spec: string) {
    const currentSpecs = this.regForm.get('specializations')?.value as string[];
    if (currentSpecs.includes(spec)) {
      this.regForm.get('specializations')?.setValue(currentSpecs.filter(s => s !== spec));
    } else {
      this.regForm.get('specializations')?.setValue([...currentSpecs, spec]);
    }
  }

  isSpecSelected(spec: string): boolean {
    return (this.regForm.get('specializations')?.value as string[]).includes(spec);
  }

  // Submissão do formulário
  onSubmit() {
    if (this.regForm.invalid) {
      this.alertService.show('Por favor, preencha os campos obrigatórios.', 'warning');
      return;
    }

    this.loading.set(true);

    setTimeout(() => {
      const formValue = this.regForm.value;
      const data = { ...formValue };

      // Processar inputs de texto para arrays
      if (data.type === 'professor') {
        data.disciplines = data.disciplineInput ? data.disciplineInput.split(',').map((s: string) => s.trim()) : [];
        data.classes = data.classInput ? data.classInput.split(',').map((s: string) => s.trim()) : [];
      }

      delete data.disciplineInput;
      delete data.classInput;

      if (this.isEditing()) {
        this.users.update(list => list.map(u => u.id === data.id ? { ...u, ...data } : u));
        this.alertService.show('Cadastro atualizado com sucesso!', 'success');
      } else {
        const newUser = { ...data, id: Date.now() };
        this.users.update(list => [...list, newUser]);
        this.alertService.show('Membro adicionado à equipe!', 'success');
      }

      this.loading.set(false);
      this.closeModal();
    }, 800);
  }

  updateSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchText.set(value);
  }

  setEquipeFilter(filter: 'todos' | 'professor' | 'gestor') {
    this.equipeFilter.set(filter);
  }
}
