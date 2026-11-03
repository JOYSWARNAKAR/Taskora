import { apiService } from './api';
class TaskService {
  async getTasks(token) {
    return await apiService.get('/api/tasks', token);
  }
  async createTask(taskData, token) {
    return await apiService.post('/api/tasks', taskData, token);
  }
  async updateTask(taskId, taskData, token) {
    return await apiService.put(`/api/tasks/${taskId}`, taskData, token);
  }
  async deleteTask(taskId, token) {
    return await apiService.delete(`/api/tasks/${taskId}`, token);
  }
  async toggleTaskComplete(taskId, token) {
    return await apiService.put(`/api/tasks/${taskId}/toggle`, undefined, token);
  }
}

export const taskService = new TaskService();