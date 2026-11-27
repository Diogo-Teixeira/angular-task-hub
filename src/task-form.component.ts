import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from './task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="task-form">
      <input
        type="text"
        formControlName="title"
        placeholder="Digite uma nova tarefa..."
        class="input-title"
      />
      <select formControlName="priority" class="select-priority">
        <option value="Baixa">Baixa</option>
        <option value="Média">Média</option>
        <option value="Alta">Alta</option>
      </select>
      <button type="submit" [disabled]="form.invalid" class="btn-add">
        Adicionar
      </button>
    </form>
  `,
  styles: [`
    .task-form {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }
    .input-title {
      flex: 1 1 200px;
      padding: 10px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      font-size: 0.95rem;
    }
    .select-priority {
      padding: 10px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: #ffffff;
    }
    .btn-add {
      padding: 10px 16px;
      border: none;
      border-radius: 6px;
      background: #0284c7;
      color: #ffffff;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-add:disabled {
      background: #94a3b8;
      cursor: not-allowed;
    }
  `]
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    priority: ['Média' as 'Baixa' | 'Média' | 'Alta', Validators.required]
  });

  onSubmit(): void {
    if (this.form.valid) {
      const title = this.form.value.title ?? '';
      const priority = this.form.value.priority ?? 'Média';
      this.taskService.addTask(title, priority);
      this.form.reset({ title: '', priority: 'Média' });
    }
  }
}

