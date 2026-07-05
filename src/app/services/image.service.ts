import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImageService {

  private apiUrl = 'http://localhost:8081/imageNews';

  constructor(private http: HttpClient) {}

  checkImageNews(file: File): Observable<any> {

    const formData = new FormData();

    formData.append('doc', file);

    return this.http.post(
      `${this.apiUrl}/check`,
      formData
    );
  }
}
