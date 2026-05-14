import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PastryItem } from '../../models/pastry-item.model';
import { PastryItemService } from '../../services/pastry-item.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-pastry-item-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pastry-item-detail.component.html'
})
export class PastryItemDetailComponent implements OnInit {
  item: PastryItem | null = null;
  loading = false;

  constructor(
    private pastryItemService: PastryItemService,
    private toastService: ToastService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/']); return; }
    this.loading = true;
    this.pastryItemService.getById(+id).subscribe({
      next: item => {
        this.zone.run(() => {
          this.item = item;
          this.loading = false;
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.zone.run(() => {
          this.toastService.show('Item not found.', 'error');
          this.router.navigate(['/']);
        });
      }
    });
  }

  categoryClass(category: string): string {
    return `badge badge-${category} fs-6`;
  }

  get imageSource(): string {
    return this.item?.imageUrl?.trim()
      ? this.item.imageUrl
      : 'https://via.placeholder.com/600x320?text=No+Image';
  }
}
