import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-model.html',
  styleUrl: './task-model.css'
})
export class TaskModal implements OnInit {

  @Input() taskEdit?: Task;

  @Output() close = new EventEmitter<void>();

  task: Task = {
    id: 0,
    title: '',
    trainee: '',
    track: 'Frontend',
    priority: 'Medium',
    deadline: '',
    status: 'Pending'
  };

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    if (this.taskEdit) {
      this.task = { ...this.taskEdit };
    }
  }

  closeModal(): void {
    this.close.emit();
  }

 saveTask(): void {
    if (this.taskEdit) {
  
    } else {
      this.taskService.addTask(this.task);
    }
    this.closeModal();
  }
}