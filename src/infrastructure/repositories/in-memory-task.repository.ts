import { Task } from '../../domain/entities/task.entity';
import { TaskRepository } from '../../domain/repositories/task.repository';

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks: Task[] = [];

  async save(task: Task): Promise<void> {
    const index = this.tasks.findIndex((existingTask) => existingTask.id === task.id);

    if (index >= 0) {
      this.tasks[index] = task;
      return;
    }

    this.tasks.push(task);
  }

  async findAll(): Promise<Task[]> {
    return [...this.tasks];
  }
}
