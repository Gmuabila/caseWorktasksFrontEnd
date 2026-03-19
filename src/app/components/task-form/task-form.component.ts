import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TASK_STATUSES } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent implements OnInit {
  form: FormGroup;
  saving = false;
  error: string | null = null;
  statuses = TASK_STATUSES;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      status: ['started', Validators.required],
      due: [null]
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.error = null;

    const value = this.form.value;
    const payload = {
      title: value.title,
      description: value.description || undefined,
      status: value.status,
      due: value.due || null
    };

    this.taskService.createTask(payload).subscribe(
      () => {
        this.router.navigate(['/tasks']);
      },
      () => {
        this.error = 'Failed to create task. Please try again.';
        this.saving = false;
      }
    );
  }

  get titleControl() { return this.form.get('title'); }
}
