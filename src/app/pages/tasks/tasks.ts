import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TaskService } from '../../services/task';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks {

  constructor(public taskService: TaskService){}

  search='';

  get tasks(){

    return this.taskService.getTasks().filter((task: any) => {

      return task.title
      .toLowerCase()
      .includes(this.search.toLowerCase());

    });

  }

  deleteTask(index:number){

    this.taskService.deleteTask(index);

  }

editTask(index: number) {

  const task = this.tasks[index];

  const title = prompt("اسم المهمة", task.title);

  if (title === null) return;

  task.title = title;

  this.taskService.updateTask(index, task);

}
}