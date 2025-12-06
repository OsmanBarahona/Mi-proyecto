import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl: string;

  constructor(private http: HttpClient) {
    this.loadApiUrl();
  }

  private loadApiUrl(): void {
    const savedUrl = localStorage.getItem('ngrokUrl');
    this.apiUrl = savedUrl || 'http://localhost:3000';
    console.log('API URL configurada:', this.apiUrl);
  }

  searchItems(filters: { search?: string; category?: string; author?: string }): Observable<{ success: boolean; count: number; data: Item[] }> {
    let params = new HttpParams();
    
    if (filters.search) params = params.set('search', filters.search);
    if (filters.category) params = params.set('category', filters.category);
    if (filters.author) params = params.set('author', filters.author);

    return this.http.get<{ success: boolean; count: number; data: Item[] }>(
      `${this.apiUrl}/api/items`,
      { params }
    );
  }

  updateApiUrl(url: string): void {
    localStorage.setItem('ngrokUrl', url);
    this.apiUrl = url;
    console.log('Nueva URL de API:', this.apiUrl);
  }

  getCurrentApiUrl(): string {
    return this.apiUrl;
  }
}