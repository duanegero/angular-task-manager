import { Component, computed, inject, input } from '@angular/core';
import { TaskItem } from '../../models/task-item.model';
import { TaskService } from '../../services/task.service';

// Component to handle ech list itme in Angular application
@Component({
  selector: 'app-task-list-item', //<app-task-list-item> used in root HTML
  imports: [],
  templateUrl: './task-list-item.component.html', // external HTML template
  styleUrl: './task-list-item.component.css', // external CSS styles
})
export class TaskListItemComponent {
  // Input property for the task item
  taskItem = input.required<TaskItem>();

  // Array of task status
  statusValues = ['To Do', 'In Progress', 'Completed'];

  // Inject the TaskService so we can access and manage tasks
  taskService = inject(TaskService);

  // Computed action to find out the other 2 statuses that it is not
  action = computed(() => {
    // Get it's status
    const taskItemValue = this.taskItem();

    // Return other status
    return this.statusValues.filter((x) => taskItemValue.status !== x);
  });

  // Method to update status of task
  markAs(text: string, updatedStatus: string) {
    // text is currnet status and updatedStatus is new one
    this.taskService.markAsStatus(text, updatedStatus);
  }
}
