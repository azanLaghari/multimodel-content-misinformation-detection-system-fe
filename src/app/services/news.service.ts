import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AnalysisResponse } from '../models/AnalyzeResponse';

@Injectable({
    providedIn: 'root'
})
export class NewsService {

    private apiUrl = 'http://localhost:8080/api/v1/fake-news';

    constructor(private http: HttpClient) {
        console.log('NewsService initialized');
    }

    checkNews(text: string): Observable<AnalysisResponse> {
        console.log('Sending to:', `${this.apiUrl}/analyze-text`);
        console.log('Text:', text);

        return this.http.post<AnalysisResponse>(
            `${this.apiUrl}/analyze-text`,
            { text }
        );
    }
}
