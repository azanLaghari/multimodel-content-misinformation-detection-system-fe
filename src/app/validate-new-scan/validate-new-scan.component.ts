import { Component, ChangeDetectorRef } from '@angular/core';
import { NewsService } from '../services/news.service';
import { ImageService } from '../services/image.service';
import { VideoService } from '../services/video.service';
import { AnalysisResponse } from '../models/AnalyzeResponse';

@Component({
    selector: 'app-validate-new-scan',
    standalone: false,
    templateUrl: './validate-new-scan.component.html',
    styleUrls: ['./validate-new-scan.component.scss'],
})
export class ValidateNewScanComponent {

    validate = {
        newsText: '',
        doc: null as File | null
    };

    result: AnalysisResponse | null = null;
    previewUrl: string | null = null;
    fileType: string = '';
    isLoading: boolean = false;
    errorMessage: string | null = null;
    private currentText: string = '';
    private currentFile: File | null = null;

    constructor(
        private newsService: NewsService,
        private imageService: ImageService,
        private videoService: VideoService,
        private cdr: ChangeDetectorRef
    ) {
        console.log('✅ Component initialized');
    }

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (!file) return;

        this.validate.doc = file;
        this.currentFile = file;
        this.fileType = file.type;
        this.previewUrl = URL.createObjectURL(file);
        this.clearOutput();

        console.log('📎 File selected:', file.name);
    }

    submit() {
        const text = this.validate.newsText.trim();
        const hasFile = this.validate.doc !== null;

        if (!text && !hasFile) {
            alert('Please enter text or upload a file to analyze.');
            return;
        }

        this.clearOutput();

        if (text) {
            this.analyzeText(text);
        }

        if (hasFile && this.currentFile) {
            this.analyzeFile(this.currentFile);
        }
    }

    private analyzeText(text: string) {
        this.isLoading = true;
        this.currentText = text;
        console.log('🔍 Analyzing Text:', text);
        this.cdr.detectChanges();

        this.newsService.checkNews(text).subscribe({
            next: (res: AnalysisResponse) => {
                console.log('✅ Text Analysis Response:', res);
                if (this.currentText === text) {
                    this.result = res;
                    this.isLoading = false;
                    this.errorMessage = null;
                    this.cdr.detectChanges();
                }
            },
            error: (error: Error) => {
                console.error('❌ Text Analysis Error:', error);
                if (this.currentText === text) {
                    this.errorMessage = 'Server error analyzing text. Please try again.';
                    this.isLoading = false;
                    this.cdr.detectChanges();
                }
            }
        });
    }

    private analyzeFile(file: File) {
        this.isLoading = true;
        console.log('🔍 Analyzing File:', file.name);
        this.cdr.detectChanges();

        if (file.type.startsWith('image/')) {
            this.imageService.checkImageNews(file).subscribe({
                next: (res: AnalysisResponse) => {
                    console.log('✅ Image Analysis Response:', res);
                    this.handleFileResponse(res);
                },
                error: (error) => {
                    console.error('❌ Image Analysis Error:', error);
                    this.errorMessage = 'Server error analyzing image.';
                    this.isLoading = false;
                    this.cdr.detectChanges();
                }
            });
        } else if (file.type.startsWith('video/')) {
            this.videoService.checkVideoNews(file).subscribe({
                next: (res: AnalysisResponse) => {
                    console.log('✅ Video Analysis Response:', res);
                    this.handleFileResponse(res);
                },
                error: (error) => {
                      console.error('❌ FULL IMAGE ERROR:', error);
                        console.log('Status:', error.status);
                        console.log('Message:', error.message);
                        console.log('Error body:', error.error);

                        this.errorMessage =
                            error.error?.message ||
                            `Server error: ${error.status} ${error.statusText}`;

                    this.isLoading = false;
                    this.cdr.detectChanges();
                }
            });
        } else {
            this.errorMessage = 'Unsupported file type. Please upload image or video.';
            this.isLoading = false;
            this.cdr.detectChanges();
        }
    }

    private handleFileResponse(res: AnalysisResponse) {
        if (this.result) {
            // Merge responses
            this.result = {
                inputType: 'combined',
                claims: [...(this.result.claims || []), ...(res.claims || [])]
            };
        } else {
            this.result = res;
        }
        this.isLoading = false;
        this.errorMessage = null;
        this.cdr.detectChanges();
    }

    clearOutput() {
        this.result = null;
        this.errorMessage = null;
        this.isLoading = false;
        this.cdr.detectChanges();
    }

    clearAll() {
        this.validate.newsText = '';
        this.validate.doc = null;
        this.currentFile = null;
        this.previewUrl = null;
        this.fileType = '';
        this.currentText = '';
        this.clearOutput();
        console.log('🧹 Cleared all');
    }
}
