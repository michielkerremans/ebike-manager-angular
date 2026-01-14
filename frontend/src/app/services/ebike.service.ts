import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ebike } from '../models/ebike.model';

@Injectable({
  providedIn: 'root'
})
export class EbikeService {
  // Relative URL works for both dev (with CORS) and production (same origin serving)
  private apiUrl = '/api/ebike';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Ebike[]> {
    return this.http.get<Ebike[]>(this.apiUrl);
  }

  getById(id: number): Observable<Ebike> {
    return this.http.get<Ebike>(`${this.apiUrl}/${id}`);
  }

  create(ebike: Ebike): Observable<Ebike> {
    return this.http.post<Ebike>(this.apiUrl, ebike);
  }

  update(id: number, ebike: Ebike): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, ebike);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
