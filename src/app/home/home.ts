import { Component, inject } from '@angular/core';
import { HttpClientBase } from '../services/http-client-base';

import { IComment } from '../models/comment';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected httpclientbase = inject(HttpClientBase);
  comments: any;
  formData: IComment = { postId: 1, id: 1, name: '', email: '', body: '' };
  submit(form: NgForm) {
    form.setValue(this.formData);
    this.httpclientbase
      .POST('https://jsonplaceholder.typicode.com/comments', this.formData)
      .subscribe((data) => {
        this.comments.push(data);
      });
  }
  show() {
    console.log(this.comments);
    this.httpclientbase.GET('https://jsonplaceholder.typicode.com/comments').subscribe((data) => {
      this.comments = data;
    });
  }
}
