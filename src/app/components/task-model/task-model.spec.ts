import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskModel } from './task-model';

describe('TaskModel', () => {
  let component: TaskModel;
  let fixture: ComponentFixture<TaskModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskModel],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskModel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
