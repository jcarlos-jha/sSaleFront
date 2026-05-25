import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private apiUrl = 'http://localhost:8080/category'

  constructor(
    private http : HttpClient
  ){}

  getActiveCategories(): Observable<any[]>
  {
    return this.http.get<any[]>(`${this.apiUrl}`);
  }

  createCategory(category: { name: string }): Observable<any> {
    return this.http.post(this.apiUrl, category);
  }
}
