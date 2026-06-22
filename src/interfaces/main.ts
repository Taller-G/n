import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskController } from './controllers/task.controller';
import { CreateTaskUseCase } from '../application/use-cases/create-task.use-case';
import { ListTasksUseCase } from '../application/use-cases/list-tasks.use-case';
import { GetTaskSummaryUseCase } from '../application/use-cases/get-task-summary.use-case';
import { defaultTaskRepository } from '../infrastructure/config/default-task-repository';
import { TaskSummaryService } from '../domain/services/task-summary.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="container">
      <section class="card">
        <h1>nuevsas</h1>
        <p class="subtitle">Angular + TypeScript + Clean Architecture starter</p>

        <form (ngSubmit)="createTask()" class="form">
          <input
            name="title"
            [(ngModel)]="title"
            placeholder="Add a new task"
            aria-label="Task title"
          />
          <button type="submit">Create</button>
        </form>

        <div class="summary" *ngIf="summary as s">
          <strong>Total:</strong> {{ s.total }} | <strong>Incomplete:</strong> {{ s.incomplete }}
        </div>

        <ul>
          <li *ngFor="let task of tasks">{{ task.title }} — {{ task.status }}</li>
        </ul>
      </section>
    </main>
  `,
})
class AppComponent {
  title = '';
  tasks: { id: string; title: string; status: 'todo' | 'done' }[] = [];
  summary: { total: number; incomplete: number } | null = null;

  private readonly controller = new TaskController(
    new CreateTaskUseCase(defaultTaskRepository),
    new ListTasksUseCase(defaultTaskRepository),
    new GetTaskSummaryUseCase(defaultTaskRepository, new TaskSummaryService()),
  );

  async createTask(): Promise<void> {
    if (!this.title.trim()) {
      return;
    }

    await this.controller.create(this.title);
    this.title = '';
    this.tasks = await this.controller.list();
    this.summary = await this.controller.summary();
  }

  constructor() {
    void this.refresh();
  }

  private async refresh(): Promise<void> {
    this.tasks = await this.controller.list();
    this.summary = await this.controller.summary();
  }
}

bootstrapApplication(AppComponent).catch((error) => console.error(error));
