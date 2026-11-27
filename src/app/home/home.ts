import { Component, inject } from '@angular/core';
import { HttpClientBase } from '../services/http-client-base';

import { IComment } from '../models/comment';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected httpclientbase = inject(HttpClientBase);
  builder = inject(FormBuilder);
  commentForm: FormGroup = this.builder.group({
    postId: [1, [Validators.required]],
    id: [1, [Validators.required]],
    name: ['', [Validators.required, Validators.maxLength(10)]],
    email: ['', [Validators.required, Validators.email]],
    body: ['', [Validators.required, Validators.minLength(10)]],
  });
  comments: any;
  formData: IComment = { postId: 1, id: 1, name: '', email: '', body: '' };
  submit() {
    this.commentForm.setValue(this.commentForm.value);
    this.httpclientbase
      .POST('https://jsonplaceholder.typicode.com/comments', this.commentForm.value)
      .subscribe((data) => {
        this.comments.push(data);
      });
  }
  show() {
    this.httpclientbase.GET('https://jsonplaceholder.typicode.com/comments').subscribe((data) => {
      this.comments = data;
    });
  }
}
