import { Component, signal, inject, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormArray } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertComponent } from '@domains/shared/ui-alert/alert';
import { AlertService } from '@domains/shared/util-alert/alert.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AlertComponent],
  templateUrl: './students.html',
  styleUrls: ['./students.scss']
})
export class StudentsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private alertService = inject(AlertService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Estados da UI
  searchText = signal('');
  currentFilter = signal('Todos');
  isModalOpen = signal(false);
  isEditing = signal(false);
  loading = signal(false);

  // Lista simulada de alunos baseada no protótipo
  users = signal<any[]>([
    { 
      id: 1, 
      name: 'Lucas Oliveira', 
      age: 8,
      grade: '4º Ano A',
      status: 'Atenção',
      needs: ['TEA', 'Hipersensibilidade'],
      emotionalState: 'Ansioso',
      frequency: 75,
      lastUpdate: '2026-04-01',
      avatarColor: '#6366f1'
    },
    { 
      id: 2, 
      name: 'Mariana Santos', 
      age: 9,
      grade: '4º Ano A',
      status: 'Estável',
      needs: ['TDAH'],
      emotionalState: 'Animada',
      frequency: 92,
      lastUpdate: '2026-04-02',
      avatarColor: '#6366f1'
    },
    { 
      id: 3, 
      name: 'João Pedro Lima', 
      age: 9,
      grade: '4º Ano A',
      status: 'Estável',
      needs: ['TEA', 'Comunicação não-verbal'],
      emotionalState: 'Calmo',
      frequency: 80,
      lastUpdate: '2026-04-02',
      avatarColor: '#6366f1'
    },
    { 
      id: 4, 
      name: 'Pedro Costa', 
      age: 10,
      grade: '4º Ano A',
      status: 'Evoluindo',
      needs: ['Altas Habilidades', 'Superdotação'],
      emotionalState: 'Entediado',
      frequency: 88,
      lastUpdate: '2026-04-02',
      avatarColor: '#6366f1'
    },
    { 
      id: 5, 
      name: 'Ana Paula Silva', 
      age: 7,
      grade: '4º Ano A',
      status: 'Evoluindo',
      needs: ['Dislexia'],
      emotionalState: 'Confiante',
      frequency: 95,
      lastUpdate: '2026-04-01',
      avatarColor: '#6366f1'
    }
  ]);

  // Colunas do Kanban
  columns = [
    { id: 'Atenção', label: 'Necessita Atenção', color: 'red' },
    { id: 'Estável', label: 'Estável', color: 'purple' },
    { id: 'Evoluindo', label: 'Evoluindo', color: 'green' }
  ];

  // Opções de NEE
  neeOptions = ['TEA', 'TDAH', 'Dislexia', 'Altas Habilidades', 'Deficiência Visual', 'Deficiência Auditiva', 'Hipersensibilidade'];

  // Formulário Reativo
  regForm: FormGroup = this.createForm();

  createForm() {
    return this.fb.group({
      id: [null],
      name: ['', [Validators.required, Validators.minLength(3)]],
      birthDate: ['', Validators.required],
      grade: ['', Validators.required],
      age: [null, Validators.required],
      address: [''],
      status: ['Estável', Validators.required],
      needs: [[]], 
      emotionalState: ['Calmo'],
      frequency: [100],
      guardians: this.fb.array([this.createGuardian()])
    });
  }

  createGuardian() {
    return this.fb.group({
      name: ['', Validators.required],
      relationship: ['Mãe', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.email]],
      whatsapp: ['']
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['edit']) {
        const student = this.users().find(u => u.id === +params['edit']);
        if (student) {
          setTimeout(() => this.openModal(student), 100);
        }
      }
    });
  }

  get guardians() {
    return this.regForm.get('guardians') as FormArray;
  }

  addGuardian() {
    this.guardians.push(this.createGuardian());
  }

  removeGuardian(index: number) {
    if (this.guardians.length > 1) {
      this.guardians.removeAt(index);
    }
  }

  toggleNeed(need: string) {
    const currentNeeds = this.regForm.get('needs')?.value as string[];
    if (currentNeeds.includes(need)) {
      this.regForm.get('needs')?.setValue(currentNeeds.filter(n => n !== need));
    } else {
      this.regForm.get('needs')?.setValue([...currentNeeds, need]);
    }
  }

  isNeedSelected(need: string): boolean {
    return (this.regForm.get('needs')?.value as string[]).includes(need);
  }

  // Filtragem reativa
  filteredUsers = computed(() => {
    const search = this.searchText().toLowerCase();
    const filter = this.currentFilter();
    
    return this.users().filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(search) || 
                          u.needs.some((t: string) => t.toLowerCase().includes(search));
      const matchesFilter = filter === 'Todos' || u.status === filter;
      return matchesSearch && matchesFilter;
    });
  });

  // Agrupamento por status para o layout Kanban
  studentsByStatus(status: string) {
    return this.filteredUsers().filter(u => u.status === status);
  }

  setFilter(filter: string) {
    this.currentFilter.set(filter);
  }

  // Estatísticas
  totalStudents = computed(() => this.users().length);
  neeStudents = computed(() => this.users().filter(u => u.needs.length > 0).length);

  viewStudent(student: any) {
    this.router.navigate(['/turmas', student.id]);
  }

  // Controle do Modal
  openModal(user: any = null) {
    this.isEditing.set(!!user);
    this.regForm.reset({ 
      status: 'Estável', 
      emotionalState: 'Calmo', 
      frequency: 100,
      needs: [],
      guardians: []
    });
    
    while (this.guardians.length) {
      this.guardians.removeAt(0);
    }

    if (user) {
      if (user.guardians) {
        user.guardians.forEach(() => this.addGuardian());
      } else {
        this.addGuardian();
      }
      this.regForm.patchValue(user);
    } else {
      this.addGuardian();
    }
    
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.regForm.invalid) {
      this.alertService.show('Verifique os campos obrigatórios.', 'warning');
      return;
    }

    this.loading.set(true);

    setTimeout(() => {
      const data = this.regForm.value;
      
      if (this.isEditing()) {
        this.users.update(list => list.map(u => u.id === data.id ? { ...u, ...data } : u));
        this.alertService.show('Dados do aluno atualizados!', 'success');
      } else {
        const newStudent = { 
          ...data, 
          id: Date.now(), 
          lastUpdate: new Date().toISOString().split('T')[0],
          avatarColor: '#6366f1'
        };
        this.users.update(list => [...list, newStudent]);
        this.alertService.show('Aluno matriculado com sucesso!', 'success');
      }

      this.loading.set(false);
      this.closeModal();
    }, 800);
  }

  updateSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchText.set(value);
  }
}
