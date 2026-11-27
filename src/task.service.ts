import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

  private tasksSignal = signal<Task[]>([]);
  searchTerm = signal<string>('');
  loading = signal<boolean>(false);

  filteredTasks = computed(() => {
    const query = this.searchTerm().toLowerCase().trim();
    const list = this.tasksSignal();
    if (!query) {
      return list;
    }
    return list.filter(task => task.title.toLowerCase().includes(query));
  });

  totalCount = computed(() => this.tasksSignal().length);
  completedCount = computed(() => this.tasksSignal().filter(t => t.completed).length);

  loadInitialTasks(): void {
    this.loading.set(true);
    const sampleTitles = [
      'Configurar arquitetura Standalone no Angular',
      'Implementar gerenciamento de estado com Signals',
      'Integrar serviço HTTP com API REST',
      'Criar sistema de rotas e navegação',
      'Revisar layout responsivo e publicar no GitHub'
    ];

    this.http.get<Array<{ id: number; title: string; completed: boolean }>>(this.apiUrl)
      .subscribe({
        next: (items) => {
          const mapped: Task[] = items.map((item, index) => ({
            id: item.id,
            title: sampleTitles[index] ?? item.title,
            completed: item.completed,
            priority: index === 0 ? 'Alta' : item.completed ? 'Baixa' : 'Média'
          }));
          this.tasksSignal.set(mapped);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      });
  }

  addTask(title: string, priority: 'Baixa' | 'Média' | 'Alta'): void {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      return;
    }
    const newTask: Task = {
      id: Date.now(),
      title: cleanTitle,
      completed: false,
      priority
    };
    this.tasksSignal.update(current => [newTask, ...current]);
  }

  toggleTask(id: number): void {
    this.tasksSignal.update(current =>
      current.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  removeTask(id: number): void {
    this.tasksSignal.update(current => current.filter(task => task.id !== id));
  }
}
