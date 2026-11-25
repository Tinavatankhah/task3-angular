import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IComment } from '../models/comment';

@Injectable({
  providedIn: 'root',
})
export class HttpClientBase {
  public http = inject(HttpClient);

  GET(url: string) {
    return this.http.get(url);
  }
  POST(url: string, newData: IComment) {
    return this.http.post(url, newData);
  }
}
