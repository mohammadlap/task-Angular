import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Sidebar } from './components/sidebar/sidebar';
import { TaskModal } from './components/task-model/task-model';
import { TaskService } from './services/task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    Sidebar,
    TaskModal
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  showModal = false;


  constructor(
    public taskService: TaskService
  ) {}


  openModal(){

    this.showModal = true;

  }


  closeModal(){

    this.showModal = false;

  }

}