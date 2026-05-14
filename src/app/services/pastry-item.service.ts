import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PastryItem } from '../models/pastry-item.model';

@Injectable({ providedIn: 'root' })
export class PastryItemService {
  private readonly apiUrl = 'http://localhost:5000/api/pastryitems';

  constructor(private http: HttpClient) {}

  getAll(): Observable<PastryItem[]> {
    return this.http.get<PastryItem[]>(this.apiUrl);
  }

  getById(id: number): Observable<PastryItem> {
    return this.http.get<PastryItem>(`${this.apiUrl}/${id}`);
  }

  create(item: Omit<PastryItem, 'id' | 'createdAt'>): Observable<PastryItem> {
    return this.http.post<PastryItem>(this.apiUrl, item);
  }

  update(id: number, item: PastryItem): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, item);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
