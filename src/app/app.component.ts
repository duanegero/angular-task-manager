import { Component, computed, inject } from '@angular/core';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskService } from './services/task.service';

// Root App component for the entire Angular application
@Component({
  selector: 'app-root', // <app-root> is the entry selector in index.html
  imports: [TaskFormComponent, TaskListComponent], // importing standalone child components
  templateUrl: './app.component.html', // external HTML template
  styleUrl: './app.component.css', // external CSS styles
})
export class AppComponent {
  // Inject the TaskService so we can access and manage tasks
  taskService = inject(TaskService);

  // Reference to the reactive tasks signal from TaskService
  private tasks = this.taskService.tasks;

  // Computed signal: returns only tasks with status "To Do"
  toDoItems = computed(() => {
    const tasks = this.tasks(); // read the signal
    return tasks.filter((x) => x.status === 'To Do');
  });

  // Computed signal: returns only tasks with status "In Progress"
  inProgressItems = computed(() => {
    const tasks = this.tasks(); // read the signal
    return tasks.filter((x) => x.status === 'In Progress');
  });

  // Computed signal: returns only tasks with status "Completed"
  completedItems = computed(() => {
    const tasks = this.tasks(); // read the signal
    return tasks.filter((x) => x.status === 'Completed');
  });
}
