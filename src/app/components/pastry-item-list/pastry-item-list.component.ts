import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PastryItem } from '../../models/pastry-item.model';
import { PastryItemService } from '../../services/pastry-item.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-pastry-item-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pastry-item-list.component.html'
})
export class PastryItemListComponent implements OnInit {
  items: PastryItem[] = [];
  loading = false;
  deleteInProgress: number | null = null;

  constructor(
    private pastryItemService: PastryItemService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.loading = true;
    this.pastryItemService.getAll().subscribe({
      next: items => {
        this.zone.run(() => {
          this.items = items;
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.zone.run(() => {
          this.toastService.show('Failed to load pastry items. Is the API running?', 'error');
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  confirmDelete(item: PastryItem): void {
    if (!confirm(`Delete "${item.name}"? This cannot be undone.`)) return;
    this.deleteInProgress = item.id;
    this.pastryItemService.delete(item.id).subscribe({
      next: () => {
        this.zone.run(() => {
          this.items = this.items.filter(i => i.id !== item.id);
          this.toastService.show(`"${item.name}" deleted successfully.`);
          this.deleteInProgress = null;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.zone.run(() => {
          this.toastService.show('Failed to delete item.', 'error');
          this.deleteInProgress = null;
          this.cdr.detectChanges();
        });
      }
    });
  }

  categoryClass(category: string): string {
    return `badge badge-${category}`;
  }
}
