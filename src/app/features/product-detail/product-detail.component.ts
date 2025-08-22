import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Product, ProductService } from '../../core/services/product.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8" *ngIf="product() as p">
      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img [src]="selectedImage()" (error)="imgError($event)" referrerpolicy="no-referrer" class="w-full h-full object-cover" />
          </div>
          <div class="mt-3 grid grid-cols-4 gap-2">
            <button *ngFor="let img of p.images" (click)="selectImage(img)" class="aspect-square rounded border overflow-hidden">
              <img [src]="img" (error)="imgError($event)" referrerpolicy="no-referrer" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <div>
          <h1 class="text-2xl font-semibold">{{ p.name }}</h1>
          <div class="mt-2 flex items-center gap-3">
            <span class="text-2xl font-bold">{{ p.price | currency:'USD':'symbol':'1.2-2' }}</span>
            <span *ngIf="p.discount" class="px-2 py-0.5 text-xs rounded bg-rose-100 text-rose-700">-{{ p.discount }}%</span>
          </div>
          <p class="mt-4 text-gray-600">{{ p.description }}</p>

          <div class="mt-6 grid grid-cols-2 gap-4">
            <div>
              <label class="text-sm font-medium">Color</label>
              <div class="mt-2 flex flex-wrap gap-2">
                <button *ngFor="let c of p.colors" (click)="selectedColor = c" [class]="'px-3 py-1 rounded border ' + (selectedColor === c ? 'border-gray-900' : 'border-gray-300')">{{ c }}</button>
              </div>
            </div>
            <div>
              <label class="text-sm font-medium">Size</label>
              <div class="mt-2 flex flex-wrap gap-2">
                <button *ngFor="let s of p.sizes" (click)="selectedSize = s" [class]="'px-3 py-1 rounded border ' + (selectedSize === s ? 'border-gray-900' : 'border-gray-300')">{{ s }}</button>
              </div>
            </div>
          </div>

          <div class="mt-6 flex items-center gap-3">
            <button (click)="addToCart(p)" class="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-white">Add to cart</button>
            <button
              type="button"
              (click)="toggleWishlist(p.id)"
              class="inline-flex items-center rounded-md border px-4 py-2"
              [attr.aria-pressed]="isInWishlist(p.id)"
              [attr.aria-label]="isInWishlist(p.id) ? 'Remove from wishlist' : 'Add to wishlist'"
            >
              <svg [attr.fill]="isInWishlist(p.id) ? '#e11d48' : 'none'" stroke="#e11d48" stroke-width="1.8" viewBox="0 0 24 24" width="18" height="18" class="mr-2">
                <path d="M12 21s-6.716-4.167-9.108-7.692C.082 10.63 2.03 6 6.348 6c2.038 0 3.403 1.26 3.652 1.517C10.25 7.26 11.616 6 13.652 6 17.97 6 19.918 10.63 21.108 13.308 18.716 16.833 12 21 12 21z" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              {{ isInWishlist(p.id) ? 'Remove from wishlist' : 'Add to wishlist' }}
            </button>
            <a routerLink="/products" class="inline-flex items-center rounded-md border px-4 py-2">Back</a>
          </div>

          <div class="mt-10">
            <h2 class="text-lg font-semibold">Related</h2>
            <div class="mt-3 grid grid-cols-2 md:grid-cols-3 gap-4">
              <a *ngFor="let r of related()" [routerLink]="['/products', r.id]" class="group block">
                <div class="aspect-square rounded-lg bg-gray-100 overflow-hidden">
                  <img [src]="r.images[0]" class="w-full h-full object-cover group-hover:scale-105 transition" />
                </div>
                <div class="mt-1 text-sm flex items-center justify-between">
                  <span>{{ r.name }}</span>
                  <span class="font-semibold">{{ r.price | currency:'USD':'symbol':'1.2-2' }}</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly wishlist = inject(WishlistService);

  readonly product = signal<Product | null>(null);
  readonly related = signal<Product[]>([]);
  selectedImage = signal<string | null>(null);
  selectedColor?: string;
  selectedSize?: string;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe((p) => {
      this.product.set(p);
      this.selectedImage.set(p.images[0]);
      this.productService.getProducts({ categoryId: p.categoryId }).subscribe((list) =>
        this.related.set(list.filter((x) => x.id !== p.id).slice(0, 6))
      );
    });
  }

  selectImage(img: string) {
    this.selectedImage.set(img);
  }

  addToCart(p: Product) {
    this.cartService.add({ product: p, quantity: 1, selectedColor: this.selectedColor, selectedSize: this.selectedSize });
  }

  imgError(ev: Event) {
    const img = ev.target as HTMLImageElement;
    if (img && !img.getAttribute('data-fallback')) {
      img.src = 'https://placehold.co/800x800?text=Image';
      img.setAttribute('data-fallback', '1');
    }
  }

  toggleWishlist(productId: number) {
    this.wishlist.toggle(productId);
  }

  isInWishlist(productId: number): boolean {
    return this.wishlist.productIds().includes(productId);
  }
}


