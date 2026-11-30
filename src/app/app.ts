import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  newTaskTitle: string = '';
  tasks: Task[] = [];
  private readonly storageKey = 'angular_todo_items';

  ngOnInit(): void {
    this.loadTasks();
  }

  // Adds a task if input is not blank
  addTask(): void {
    const trimmedTitle = this.newTaskTitle.trim();
    if (!trimmedTitle) {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: trimmedTitle,
      completed: false,
    };

    this.tasks.push(newTask);
    this.newTaskTitle = '';
    this.saveTasks();
  }

  // Toggles the completed status of a task
  toggleTask(task: Task): void {
    task.completed = !task.completed;
    this.saveTasks();
  }

  // Deletes a task by ID
  deleteTask(id: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.saveTasks();
  }

  // Saves current task list to browser localStorage
  private saveTasks(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
    } catch (e) {
      console.error('Failed to save tasks to localStorage', e);
    }
  }

  // Loads task list from browser localStorage
  private loadTasks(): void {
    try {
      const savedTasks = localStorage.getItem(this.storageKey);
      if (savedTasks) {
        this.tasks = JSON.parse(savedTasks);
      }
    } catch (e) {
      console.error('Failed to load tasks from localStorage', e);
      this.tasks = [];
    }
  }
}
