export interface Task {
  id: number;
  title: string;
  trainee: string;
  track: string;
  priority: 'Low' | 'Medium' | 'High';
  deadline: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}
