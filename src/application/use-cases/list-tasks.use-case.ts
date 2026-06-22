import { TaskRepository } from '../../domain/repositories/task.repository';
import { TaskResponseDto } from '../dtos/task-response.dto';

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(): Promise<TaskResponseDto[]> {
    const tasks = await this.taskRepository.findAll();

    return tasks.map((task) => ({
      id: task.id,
      title: task.title.value,
      status: task.status,
    }));
  }
}
