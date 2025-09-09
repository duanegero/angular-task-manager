import { Injectable, signal } from '@angular/core';
import { TaskItem } from '../models/task-item.model';

// Creating one instance yo TaskService to inject anywhere in application
@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Reactive signal that holds array of tasks, when tasks change array will auto update
  tasks = signal<TaskItem[]>([]);

  // Add a new task to array
  addTask(task: string, status: string) {
    // Use update to modify safely
    this.tasks.update((previousState) => {
      // Spread and append the new task
      return [...previousState, { task, status }];
    });
  }

  // Update the status of an existing task
  markAsStatus(text: string, updatedStatus: string) {
    // Update the tasks signal
    this.tasks.update((existingCollection) => {
      // Find the task that matches the provided text
      const findTask = existingCollection.find((x) => x.task === text);

      // If found Filter out the old version of the task and Add back a new object with the updated status
      if (findTask) {
        return [
          ...existingCollection.filter((x) => x.task !== text),
          { task: text, status: updatedStatus },
        ];
      } else {
        // If no match is found, just return the list unchanged
        return existingCollection;
      }
    });
  }
}
