import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  private apiUrl = 'http://localhost:3000/api/foods';

  constructor(private http: HttpClient) {}

  getFoods(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addFood(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData);
  }

  deleteFood(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
