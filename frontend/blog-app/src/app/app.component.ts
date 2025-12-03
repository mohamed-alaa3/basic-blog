import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Post {
  id: number;
  title: string;
  description: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  posts: Post[] = [];
  openedId: number | null = null; // which post is expanded

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Adjust backend port if needed
    this.http.get<Post[]>('http://localhost:3000/api/posts').subscribe(
      (data) => (this.posts = data),
      (err) => console.error(err)
    );
  }

  toggle(post: Post) {
    this.openedId = this.openedId === post.id ? null : post.id;
  }
}
