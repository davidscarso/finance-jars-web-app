import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  // Categories
  getCategories(): Observable<any> {
    return this.http.get('/api/categories/tree');
  }

  createCategory(dto: any): Observable<any> {
    return this.http.post('/api/categories', dto);
  }

  updateCategory(id: string, dto: any): Observable<any> {
    return this.http.put(`/api/categories/${id}`, dto);
  }

  deleteCategory(id: string): Observable<any> {
    return this.http.delete(`/api/categories/${id}`);
  }

  activateCategory(id: string): Observable<any> {
    return this.http.post(`/api/categories/${id}/activate`, {});
  }

  deactivateCategory(id: string): Observable<any> {
    return this.http.post(`/api/categories/${id}/deactivate`, {});
  }

  // Months
  getCurrentJars(userId: string): Observable<any> {
    return this.http.get(`/api/months/current/jars`, { params: { userId } });
  }

  // Reports
  getSummary(userId: string): Observable<any> {
    return this.http.get(`/api/reports/summary`, { params: { userId } });
  }

  // Transactions
  quickTransaction(userId: string, text: string): Observable<any> {
    return this.http.post(`/api/transactions/quick`, null, { 
      params: { userId, text } 
    });
  }
}
