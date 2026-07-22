import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(public taskService: TaskService) {}

  get tasks() {
    return this.taskService.getTasks();
  }

  get totalTasks() {
    return this.tasks.length;
  }

  get completedTasks() {
    return this.tasks.filter(t => t.status === 'مكتمل').length;
  }

  get inProgressTasks() {
    return this.tasks.filter(t => t.status === 'قيد التنفيذ').length;
  }

  get lateTasks() {
    const today = new Date();

    return this.tasks.filter(task => {
      return task.deadline &&
             new Date(task.deadline) < today &&
             task.status !== 'مكتمل';
    }).length;
  }

  get progress() {

    if (this.totalTasks === 0) return 0;

    return Math.round(
      (this.completedTasks / this.totalTasks) * 100
    );

  }

}
