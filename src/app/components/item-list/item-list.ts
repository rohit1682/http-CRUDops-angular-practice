import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data';
import { Item } from '../../models/item.model';
import { ItemForm } from '../item-form/item-form';

@Component({
  selector: 'app-item-list',
  imports: [CommonModule, ItemForm],
  templateUrl: './item-list.html',
  styleUrl: './item-list.css',
})
export class ItemList implements OnInit {
  items: Item[] = [];
  selectedItem: Item | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.dataService.getAll().subscribe({
      next: (data) => this.items = data,
      error: (err) => console.error('Error loading items:', err)
    });
  }

  selectItem(item: Item): void {
    this.selectedItem = { ...item };
  }

  deleteItem(id: number | undefined): void {
    if (!id) return;
    if (confirm('Are you sure you want to delete this item?')) {
      this.dataService.delete(id).subscribe({
        next: () => this.loadItems(),
        error: (err) => console.error('Error deleting item:', err)
      });
    }
  }

  onItemSaved(): void {
    this.selectedItem = null;
    this.loadItems();
  }

  cancelEdit(): void {
    this.selectedItem = null;
  }
}
