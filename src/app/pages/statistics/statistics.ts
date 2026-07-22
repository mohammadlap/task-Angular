import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class Statistics {

  constructor(public taskService: TaskService){}

  get tasks(){
    return this.taskService.getTasks();
  }

  get total(){
    return this.tasks.length;
  }

  get completed(){
    return this.tasks.filter((t:any)=>t.status==="مكتمل").length;
  }

  get progress(){
    return this.tasks.filter((t:any)=>t.status==="قيد التنفيذ").length;
  }

  get pending(){
    return this.tasks.filter((t:any)=>t.status==="لم يبدأ").length;
  }

}