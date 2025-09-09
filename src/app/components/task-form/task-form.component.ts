import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

//Component for the form in Angular application
@Component({
  selector: 'app-task-form', // <app-task-form> used in root HTML
  imports: [ReactiveFormsModule], //importing modules
  templateUrl: './task-form.component.html', // external HTML template
  styleUrl: './task-form.component.css', // external CSS styles
})
export class TaskFormComponent {
  // Inject the TaskService so we can access and manage tasks
  taskService = inject(TaskService);

  // Make a new form group using Angular built in Form controls
  taskForm = new FormGroup({
    // Task will be a input/textarea for user
    task: new FormControl('', {
      nonNullable: true,
    }),
    // Select will allow user to choose the status
    status: new FormControl('To Do', {
      nonNullable: true,
    }),
  });

  // Function that runs when the form is submitted
  onSubmit() {
    // Extract current values from the form (task + status)
    const rawValue = this.taskForm.getRawValue();

    // Call TaskService to add a new task using extracted values
    this.taskService.addTask(rawValue.task, rawValue.status);

    // Reset form fields after submission
    this.taskForm.reset();
  }
}
