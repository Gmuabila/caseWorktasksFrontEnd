import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TASK_STATUSES } from '../../models/task.model';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.scss']
})
export class TaskDetailComponent implements OnInit {
  task: Task | null = null;
  loading = true;
  error: string | null = null;
  saving = false;
  deleting = false;
  selectedStatus: string;
  statuses = TASK_STATUSES;
  successMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.taskService.getTaskById(id).subscribe(
      task => {
        this.task = task;
        this.selectedStatus = task.status;
        this.loading = false;
      },
      () => {
        this.error = 'Task not found or server unavailable.';
        this.loading = false;
      }
    );
  }

  updateStatus() {
    if (!this.task || this.selectedStatus === this.task.status) return;
    this.saving = true;
    this.error = null;
    this.taskService.updateStatus({ id: this.task.id, status: this.selectedStatus }).subscribe(
      updated => {
        this.task.status = updated.status;
        this.selectedStatus = updated.status;
        this.saving = false;
        this.successMessage = 'Status updated successfully.';
        setTimeout(() => this.successMessage = null, 3000);
      },
      () => {
        this.error = 'Failed to update status.';
        this.saving = false;
      }
    );
  }

  deleteTask() {
    if (!confirm(`Delete task "${this.task.title}"?`)) return;
    this.deleting = true;
    this.taskService.deleteTask(this.task.id).subscribe(
      () => this.router.navigate(['/tasks']),
      () => {
        this.error = 'Failed to delete task.';
        this.deleting = false;
      }
    );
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
