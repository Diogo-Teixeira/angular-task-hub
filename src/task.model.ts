export interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'Baixa' | 'Média' | 'Alta';
}
