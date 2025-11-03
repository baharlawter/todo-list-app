import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Todo = { description: string; done: boolean };
type Filter = 'all' | 'active' | 'done';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [CommonModule],
})
export class AppComponent {
  componentTitle = 'My To Do List';

  filter: Filter = 'all';

  allItems: Todo[] = [
    { description: 'eat', done: true },
    { description: 'read', done: false },
    { description: 'exercise', done: false },
    { description: 'work on your app', done: false },
  ];

  // Add a new todo; returns true if added, false otherwise
  addItem(description: string): boolean {
    const text = description?.trim();
    if (!text) return false;

    this.allItems = [...this.allItems, { description: text, done: false }];
    return true;
  }

  get items(): Todo[] {
    if (this.filter === 'all') {
      return this.allItems;
    }
    if (this.filter === 'done') {
      return this.allItems.filter((item) => item.done);
    }
    // active
    return this.allItems.filter((item) => !item.done);
  }

  // helpful for ngFor trackBy (use unique id in production)
  trackByDescription(index: number, item: Todo) {
    return item.description;
  }
}
