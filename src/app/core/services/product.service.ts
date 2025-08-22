import { inject, Injectable, Signal, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
  discount: number;
  rating: number;
  images: string[];
  categoryId: number;
  colors: string[];
  sizes: string[];
  description: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api';

  getProducts(params?: Record<string, string | number | boolean>): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`, { params: params as any });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }

  getCategories(): Observable<{ id: number; name: string }[]> {
    return this.http.get<{ id: number; name: string }[]>(`${this.baseUrl}/categories`);
  }

  search(query: string): Observable<Product[]> {
    return this.getProducts({ q: query }).pipe(map((items) => items.slice(0, 10)));
  }
}


