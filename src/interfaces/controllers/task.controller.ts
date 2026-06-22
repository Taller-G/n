import { CreateTaskUseCase } from '../../application/use-cases/create-task.use-case';
import { GetTaskSummaryUseCase } from '../../application/use-cases/get-task-summary.use-case';
import { ListTasksUseCase } from '../../application/use-cases/list-tasks.use-case';

export class TaskController {
  constructor(
    private readonly createTaskUseCase: CreateTaskUseCase,
    private readonly listTasksUseCase: ListTasksUseCase,
    private readonly getTaskSummaryUseCase: GetTaskSummaryUseCase,
  ) {}

  create(title: string) {
    return this.createTaskUseCase.execute({ title });
  }

  list() {
    return this.listTasksUseCase.execute();
  }

  summary() {
    return this.getTaskSummaryUseCase.execute();
  }
}
