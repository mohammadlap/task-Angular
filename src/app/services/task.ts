import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  tasks: any[] = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.loadTasks();
  }

  loadTasks() {

    if (isPlatformBrowser(this.platformId)) {

      const data = localStorage.getItem('tasks');

      if (data) {
        this.tasks = JSON.parse(data);
      }

    }

  }

  saveTasks() {

    if (isPlatformBrowser(this.platformId)) {

      localStorage.setItem(
        'tasks',
        JSON.stringify(this.tasks)
      );

    }

  }

  getTasks() {
    return this.tasks;
  }

  addTask(task: any) {
    this.tasks.push(task);
    this.saveTasks();
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
    this.saveTasks();
  }

  updateTask(index: number, task: any) {
    this.tasks[index] = task;
    this.saveTasks();
  }

}