import { Task } from '../../domain/entities/task.entity';
import { TaskTitle } from '../../domain/value-objects/task-title.vo';
import { TaskRepository } from '../../domain/repositories/task.repository';
import { CreateTaskDto } from '../dtos/create-task.dto';
import { TaskResponseDto } from '../dtos/task-response.dto';

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(dto: CreateTaskDto): Promise<TaskResponseDto> {
    const task = new Task(crypto.randomUUID(), new TaskTitle(dto.title));
    await this.taskRepository.save(task);

    return {
      id: task.id,
      title: task.title.value,
      status: task.status,
    };
  }
}
