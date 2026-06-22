import { TaskTitle } from '../value-objects/task-title.vo';

export type TaskStatus = 'todo' | 'done';

export class Task {
  constructor(
    public readonly id: string,
    public title: TaskTitle,
    public status: TaskStatus = 'todo',
  ) {
    if (!id.trim()) {
      throw new Error('Task id is required.');
    }
  }

  markDone(): void {
    this.status = 'done';
  }
}
