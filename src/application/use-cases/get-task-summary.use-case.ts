import { TaskRepository } from '../../domain/repositories/task.repository';
import { TaskSummaryService } from '../../domain/services/task-summary.service';

export interface TaskSummaryDto {
  total: number;
  incomplete: number;
}

export class GetTaskSummaryUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly taskSummaryService: TaskSummaryService,
  ) {}

  async execute(): Promise<TaskSummaryDto> {
    const tasks = await this.taskRepository.findAll();

    return {
      total: tasks.length,
      incomplete: this.taskSummaryService.incompleteCount(tasks),
    };
  }
}
