import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { PastryItemService } from '../../services/pastry-item.service';
import { ToastService } from '../../services/toast.service';
import { CATEGORIES } from '../../models/pastry-item.model';

@Component({
  selector: 'app-pastry-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './pastry-item-form.component.html'
})
export class PastryItemFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  itemId: number | null = null;
  loading = false;
  submitting = false;
  categories = CATEGORIES;

  constructor(
    private fb: FormBuilder,
    private pastryItemService: PastryItemService,
    private toastService: ToastService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name:        ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.maxLength(500)]],
      price:       [null, [Validators.required, Validators.min(0.01)]],
      category:    ['', Validators.required],
      imageUrl:    ['', Validators.maxLength(500)],
      isAvailable: [true]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.itemId = +id;
      this.loading = true;
      this.pastryItemService.getById(this.itemId).subscribe({
        next: item => {
          this.zone.run(() => {
            this.form.patchValue(item);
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
  }

  get f() { return this.form.controls; }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;

    if (this.isEditMode && this.itemId !== null) {
      const payload = { id: this.itemId, ...this.form.value, createdAt: '' };
      this.pastryItemService.update(this.itemId, payload).subscribe({
        next: () => {
          this.zone.run(() => {
            this.toastService.show(`"${this.form.value.name}" updated successfully.`);
            this.router.navigate(['/']);
          });
        },
        error: () => {
          this.zone.run(() => {
            this.toastService.show('Failed to update item.', 'error');
            this.submitting = false;
            this.cdr.detectChanges();
          });
        }
      });
    } else {
      this.pastryItemService.create(this.form.value).subscribe({
        next: () => {
          this.zone.run(() => {
            this.toastService.show(`"${this.form.value.name}" added successfully.`);
            this.router.navigate(['/']);
          });
        },
        error: () => {
          this.zone.run(() => {
            this.toastService.show('Failed to create item.', 'error');
            this.submitting = false;
            this.cdr.detectChanges();
          });
        }
      });
    }
  }
}
