import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CurriculoService {
  private apiUrl = "http://localhost:8080/api/curriculos";

  constructor(private http: HttpClient) { }

  salvarCurriculo(curriculo: FormData): Observable<any> {
    return this.http.post<any>(this.apiUrl, curriculo);
  }
}
