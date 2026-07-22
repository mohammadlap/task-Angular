import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css',
})
export class Statistics {

  @Input() tasks: any[] = [];


  get completed() {
    return this.tasks.filter(
      task => task.status === 'مكتمل'
    ).length;
  }


  get pending() {
    return this.tasks.filter(
      task => task.status === 'لم يبدأ'
    ).length;
  }


  get progress() {
    return this.tasks.filter(
      task => task.status === 'قيد التنفيذ'
    ).length;
  }


  get lateTasks() {

    const today = new Date();

    return this.tasks.filter(task => {

      const deadline = new Date(task.deadline);

      return deadline < today && task.status !== 'مكتمل';

    }).length;

  }

}