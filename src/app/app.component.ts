import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Todo = { id: string; description: string; done: boolean };
type Filter = 'all' | 'active' | 'done';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [CommonModule, FormsModule],
})
export class AppComponent {
  componentTitle = 'My To Do List';

  filter: Filter = 'all';

  allItems: Todo[] = [
    { id: '1', description: 'eat', done: true },
    { id: '2', description: 'read', done: false },
    { id: '3', description: 'exercise', done: false },
    { id: '4', description: 'work on your app', done: false },
  ];

  // Add a new todo; returns true if added, false otherwise
  addItem(description: string): boolean {
    const text = description?.trim();
    if (!text) return false;

    // Generate a simple ID (in production, use a proper UUID library)
    const newId = (this.allItems.length + 1).toString();
    this.allItems = [...this.allItems, { id: newId, description: text, done: false }];
    return true;
  }
  editingId: string | null = null;
  editDraft = '';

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
  editItem(id: string) {
    this.editingId = id;
    const item = this.allItems.find((item) => item.id === id);
    this.editDraft = item ? item.description : '';
  }

  cancelEdit() {
    this.editingId = null;
    this.editDraft = '';
  }

  saveEdit(id: string) {
    const text = this.editDraft.trim();
    if (!text) {
      return this.cancelEdit();
    }

    // Find and update the item
    const itemIndex = this.allItems.findIndex((item) => item.id === id);
    if (itemIndex !== -1) {
      this.allItems[itemIndex] = {
        ...this.allItems[itemIndex],
        description: text,
      };
    }
    this.cancelEdit();
  }
  deleteItem(id: string): void {
    this.allItems = this.allItems.filter((item) => item.id !== id);
  }
}
