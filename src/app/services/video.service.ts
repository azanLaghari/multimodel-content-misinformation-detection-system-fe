import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AnalysisResponse } from '../models/AnalyzeResponse';

@Injectable({
    providedIn: 'root'
})
export class VideoService {

    private apiUrl = 'http://localhost:8080/api/v1/fake-news';

    constructor(private http: HttpClient) {}

    checkVideoNews(file: File): Observable<AnalysisResponse> {
        const formData = new FormData();
        formData.append('doc', file);

        return this.http.post<AnalysisResponse>(
            `${this.apiUrl}/analyze-video`,
            formData
        ).pipe(
            catchError(this.handleError)
        );
    }

    private handleError(error: HttpErrorResponse) {
        let errorMessage = 'An error occurred while analyzing the video.';

        if (error.error instanceof ErrorEvent) {
            errorMessage = `Error: ${error.error.message}`;
        } else {
            errorMessage = `Server Error: ${error.status} - ${error.message}`;
        }

        console.error('Video API Error:', errorMessage);
        return throwError(() => new Error(errorMessage));
    }
}
