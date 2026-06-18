import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pei',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pei.html',
  styleUrls: ['./pei.scss']
})
export class PeiComponent {
  student = signal({
    name: 'Lucas Oliveira',
    age: 8,
    tags: ['TEA', 'Hipersensibilidade'],
    lastUpdate: '19/03/2024'
  });

  team = signal([
    { name: 'Ana Silva', role: 'Professor(a) Regente' },
    { name: 'Maria Oliveira', role: 'Mãe' },
    { name: 'Dr. João Mendes', role: 'Psicólogo' },
    { name: 'Carlos Santos', role: 'Coordenador Pedagógico' }
  ]);

  profile = signal({
    strengths: [
      'Excelente memória visual',
      'Gosta de atividades estruturadas',
      'Interesse especial em dinossauros',
      'Bom raciocínio lógico-matemático'
    ],
    challenges: [
      'Dificuldade em situações com muito barulho',
      'Resistência a mudanças de rotina',
      'Socialização com colegas',
      'Transições entre atividades'
    ],
    preferences: [
      'Trabalhar individualmente ou em dupla',
      'Ambientes silenciosos',
      'Uso de materiais visuais',
      'Tempo extra para processar informações'
    ]
  });

  adaptations = signal({
    classroom: [
      'Sentar próximo ao professor',
      'Acesso ao cantinho calmo quando necessário',
      'Rotina visual afixada na carteira',
      'Uso de fones de ouvido quando permitido'
    ],
    evaluation: [
      'Tempo estendido em provas (50% a mais)',
      'Leitura de comandos pelo professor',
      'Ambiente separado para avaliações',
      'Avaliações divididas em partes menores'
    ],
    materials: [
      'Material impresso em fonte maior',
      'Uso de marcador de texto',
      'Caderno com linhas coloridas',
      'Fidget para autorregulação'
    ]
  });

  familyCycle = signal([
    { type: 'Reunião', date: '14/03/2024', description: 'Revisão de progresso - família reportou melhorias em casa com as estratégias aplicadas' },
    { type: 'Comunicação', date: '09/02/2024', description: 'Mãe compartilhou que Lucas está mais calmo nas manhãs após implementação da rotina visual' }
  ]);

  goals = signal([
    {
      type: 'Acadêmica',
      duration: '3 meses',
      title: 'Melhorar a compreensão de textos narrativos',
      strategies: [
        'Uso de organizadores gráficos',
        'Leitura compartilhada com professor',
        'Audiobooks como suporte'
      ],
      progress: 65
    },
    {
      type: 'Social',
      duration: '4 meses',
      title: 'Participar de atividades em grupo pequeno (2-3 colegas)',
      strategies: [
        'Começar com atividades estruturadas de 15min',
        'Usar interesse em dinossauros como ponte',
        'Preparação prévia sobre a atividade'
      ],
      progress: 40
    },
    {
      type: 'Sensorial',
      duration: '6 meses',
      title: 'Desenvolver autorregulação em ambientes barulhentos',
      strategies: [
        'Uso de protetores auriculares quando necessário',
        'Ensinar técnicas de respiração',
        'Criação de "cantinho calmo" na sala'
      ],
      progress: 80
    }
  ]);
}
