import { Component, OnInit, inject } from '@angular/core';
import { TaskService } from './task.service';
import { TaskFormComponent } from './task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskFormComponent],
  template: `
    <section class="container">
      <h2>Gerenciador de Tarefas</h2>

      <div class="stats">
        <span>Total: <strong>{{ taskService.totalCount() }}</strong></span>
        <span>Concluídas: <strong>{{ taskService.completedCount() }}</strong></span>
      </div>

      <app-task-form />

      <input
        type="text"
        placeholder="Filtrar tarefas pelo título..."
        [value]="taskService.searchTerm()"
        (input)="onSearch($event)"
        class="search-input"
      />

      @if (taskService.loading()) {
        <p class="status-msg">Carregando tarefas da API...</p>
      } @else {
        <ul class="task-list">
          @for (task of taskService.filteredTasks(); track task.id) {
            <li class="task-item" [class.done]="task.completed">
              <div class="task-info" (click)="taskService.toggleTask(task.id)">
                <input type="checkbox" [checked]="task.completed" readOnly />
                <span class="title">{{ task.title }}</span>
                <span class="badge">{{ task.priority }}</span>
              </div>
              <button type="button" class="btn-delete" (click)="taskService.removeTask(task.id)">
                Excluir
              </button>
            </li>
          } @empty {
            <p class="status-msg">Nenhuma tarefa encontrada.</p>
          }
        </ul>
      }
    </section>
  `,
  styles: [`
    .container {
      max-width: 720px;
      margin: 24px auto;
      padding: 0 16px;
      font-family: Arial, sans-serif;
    }
    .stats {
      display: flex;
      gap: 20px;
      margin-bottom: 14px;
      padding: 10px 14px;
      background: #f1f5f9;
      border-radius: 6px;
    }
    .search-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      margin-bottom: 14px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
    }
    .task-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .task-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 12px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      background: #ffffff;
    }
    .task-item.done .title {
      text-decoration: line-through;
      color: #64748b;
    }
    .task-info {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      flex: 1;
    }
    .badge {
      font-size: 0.78rem;
      padding: 2px 8px;
      border-radius: 12px;
      background: #e0f2fe;
      color: #0369a1;
    }
    .btn-delete {
      background: #ef4444;
      color: #ffffff;
      border: none;
      border-radius: 4px;
      padding: 6px 10px;
      cursor: pointer;
    }
    .status-msg {
      color: #475569;
      text-align: center;
      padding: 16px;
    }
  `]
})
export class TaskListComponent implements OnInit {
  taskService = inject(TaskService);

  ngOnInit(): void {
    this.taskService.loadInitialTasks();
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.taskService.searchTerm.set(input.value);
  }
}
