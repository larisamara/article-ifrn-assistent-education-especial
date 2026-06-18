export interface Guardian {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
  whatsapp?: string;
}

export interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
  status: 'Atenção' | 'Estável' | 'Evoluindo';
  needs: string[];
  emotionalState: string;
  frequency: number;
  lastUpdate: string;
  avatarColor: string;
  birthDate?: string;
  address?: string;
  guardians?: Guardian[];
}
