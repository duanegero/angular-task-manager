import { Component, input } from '@angular/core';
import { TaskItem } from '../../models/task-item.model';
import { TaskListItemComponent } from '../task-list-item/task-list-item.component';

// Component to handel the lists of task in Angular application
@Component({
  selector: 'app-task-list', //<app-task-list> used in root HTML
  imports: [TaskListItemComponent], // Importing list component to control the list
  templateUrl: './task-list.component.html', // External HTML file for the form UI
  styleUrl: './task-list.component.css', // External CSS for form styling
})
export class TaskListComponent {
  // Input property for the list heading
  heading = input.required<string>();

  // Input property for the array for objects
  tasks = input.required<TaskItem[]>();
}
