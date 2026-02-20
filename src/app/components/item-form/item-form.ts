import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-item-form',
  imports: [FormsModule],
  templateUrl: './item-form.html',
  styleUrl: './item-form.css',
})
export class ItemForm {
  @Input() item: Item = { name: '', description: '' };
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  constructor(private dataService: DataService) {}

  onSubmit(): void {
    if (this.item.id) {
      this.dataService.update(this.item.id, this.item).subscribe({
        next: () => this.saved.emit(),
        error: (err) => console.error('Error updating item:', err)
      });
    } else {
      this.dataService.create(this.item).subscribe({
        next: () => this.saved.emit(),
        error: (err) => console.error('Error creating item:', err)
      });
    }
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
