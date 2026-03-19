import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, UpdateStatusPayload } from '../models/task.model';

const API_BASE = 'http://localhost:8080';

@Injectable({ providedIn: 'root' })
export class TaskService {
  constructor(private http: HttpClient) {}

  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${API_BASE}/allcasetasks`);
  }

  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${API_BASE}/tasksbyid/${id}`);
  }

  createTask(task: Omit<Task, 'id'>): Observable<Task> {
    return this.http.post<Task>(`${API_BASE}/createTask`, task);
  }

  updateStatus(payload: UpdateStatusPayload): Observable<Task> {
    return this.http.put<Task>(`${API_BASE}/updatestatus`, payload);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${API_BASE}/deletetask/${id}`);
  }
}
