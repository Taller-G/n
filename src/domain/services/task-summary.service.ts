import { Task } from '../entities/task.entity';

export class TaskSummaryService {
  incompleteCount(tasks: Task[]): number {
    return tasks.filter((task) => task.status !== 'done').length;
  }
}
