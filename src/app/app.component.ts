import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [CommonModule],
})
export class AppComponent {
  componentTitle = 'My To Do List';

  filter: 'all' | 'active' | 'done' = 'all'; //union type

  allItems = [
    { description: 'eat', done: true },
    { description: 'read', done: false },
    { description: 'exercise', done: false },
    { description: 'work on your app', done: false },
  ];
  get items() {
    if (this.filter === 'all') {
      return this.allItems;
    }

    return this.allItems.filter((item) => (this.filter === 'done' ? item.done : !item.done));
  }
}
