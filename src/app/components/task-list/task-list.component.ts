import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TASK_STATUSES } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  loading = true;
  error: string | null = null;
  updatingId: number | null = null;
  deletingId: number | null = null;
  statuses = TASK_STATUSES;

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.error = null;
    this.taskService.getAllTasks().subscribe(
      tasks => {
        this.tasks = tasks;
        this.loading = false;
      },
      err => {
        this.error = 'Failed to load tasks. Is the backend running?';
        this.loading = false;
      }
    );
  }

  onStatusChange(task: Task, newStatus: string) {
    this.updatingId = task.id;
    this.taskService.updateStatus({ id: task.id, status: newStatus }).subscribe(
      updated => {
        task.status = updated.status;
        this.updatingId = null;
      },
      () => {
        this.updatingId = null;
        this.error = 'Failed to update status.';
      }
    );
  }

  deleteTask(task: Task) {
    if (!confirm(`Delete task "${task.title}"?`)) return;
    this.deletingId = task.id;
    this.taskService.deleteTask(task.id).subscribe(
      () => {
        this.tasks = this.tasks.filter(t => t.id !== task.id);
        this.deletingId = null;
      },
      () => {
        this.deletingId = null;
        this.error = 'Failed to delete task.';
      }
    );
  }

  viewTask(id: number) {
    this.router.navigate(['/tasks', id]);
  }

  statusClass(status: string): string {
    const map: { [key: string]: string } = {
      started: 'badge-started',
      in_progress: 'badge-progress',
      closed: 'badge-closed',
      pending: 'badge-pending'
    };
    return map[status] || 'badge-default';
  }
}
