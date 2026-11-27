import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list.component';
import { AboutComponent } from './about.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tarefas', pathMatch: 'full' },
  { path: 'tarefas', component: TaskListComponent },
  { path: 'sobre', component: AboutComponent },
  { path: '**', redirectTo: 'tarefas' }
];

