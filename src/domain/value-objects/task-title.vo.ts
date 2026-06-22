export class TaskTitle {
  public readonly value: string;

  constructor(value: string) {
    const normalized = value.trim();

    if (normalized.length === 0) {
      throw new Error('Task title cannot be empty.');
    }

    if (normalized.length > 120) {
      throw new Error('Task title cannot exceed 120 characters.');
    }

    this.value = normalized;
  }
}
