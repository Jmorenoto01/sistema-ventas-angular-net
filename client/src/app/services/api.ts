import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:5111/api';

  constructor(private http: HttpClient) {}

  getProductos(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/productos`);
  }

  getSales(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/sales`);
  }
  
  getSaleById(id: number): Observable<any> {
  return this.http.get<any>(`${this.baseUrl}/sales/${id}`);
}

  postSale(sale: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/sales`, sale);
  }
}