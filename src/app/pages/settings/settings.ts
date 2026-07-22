import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

  constructor(private taskService: TaskService){}

  deleteAll(){

    if(confirm('هل أنت متأكد من حذف جميع المهام؟')){

      this.taskService.tasks = [];
      this.taskService.saveTasks();

    }

  }

}