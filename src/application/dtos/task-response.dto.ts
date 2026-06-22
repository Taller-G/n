export interface TaskResponseDto {
  id: string;
  title: string;
  status: 'todo' | 'done';
}
