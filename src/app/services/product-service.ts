import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private apiUrl = 'http://localhost:8080/product';

  constructor(private http: HttpClient) {}

  /*getAvailableProducts(): Observable<ProductResponseDto[]> { 
    return this.http.get<ProductResponseDto[]>(`${this.apiUrl}/available`);
  }*/
  getAvailableProducts(): Observable<any[]> { 
    return this.http.get<any[]>(`${this.apiUrl}`);
  }
  /*getAllProducts(): Observable<ProductResponseDto[]> {
    return this.http.get<ProductResponseDto[]>(this.apiUrl);
  }*/
 createProduct(product :any): Observable<any>{
  return this.http.post(this.apiUrl,product)
 }
  
}
