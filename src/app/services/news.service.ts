import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NewsService {

  private apiUrl = 'http://localhost:8081/textNews';

  constructor(private http: HttpClient) {}

  checkNews(text: string) {

    return this.http.post(
      `${this.apiUrl}/check`,
      { text }
    );
  }
}
