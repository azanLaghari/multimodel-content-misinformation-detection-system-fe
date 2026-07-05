import { Component } from '@angular/core';
import { NewsService } from '../services/news.service';
import { ImageService } from '../services/image.service';

@Component({
  selector: 'app-validate-new-scan',
  standalone: false,
  templateUrl: './validate-new-scan.component.html',
  styleUrls: ['./validate-new-scan.component.scss'],
})
export class ValidateNewScanComponent{

  validate = {
      newsText: '',
      doc: null as File | null
    };

    result: any;

    constructor(private newsService: NewsService,
     private imageService: ImageService ) {}

    onFileSelected(event: any) {
      this.validate.doc = event.target.files[0];
      console.log("File selected:", this.validate.doc);
    }

    submit() {

        console.log('Submit Clicked');

        alert('Submit Clicked');

        // Text API
        if (this.validate.newsText.trim()) {

          console.log('Calling Text API');

          this.newsService
            .checkNews(this.validate.newsText)
            .subscribe({
              next: (res) => {
                console.log('Text Response:', res);
              },
              error: (err) => {
                console.error('Text Error:', err);
              }
            });

          return;
        }

        // Image API
        if (this.validate.doc) {

          console.log('Calling Image API');

          this.imageService
            .checkImageNews(this.validate.doc)
            .subscribe({
              next: (res) => {
                console.log('Image Response:', res);
              },
              error: (err) => {
                console.error('Image Error:', err);
              }
            });

          return;
        }

        alert('Please enter text or upload image');
      }
    }
