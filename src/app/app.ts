import { Component, signal, computed, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CartService } from './core/services/cart.service';
import { WishlistService } from './core/services/wishlist.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('sreyne-shop');
  protected readonly currentYear = new Date().getFullYear();
  private readonly cart = inject(CartService);
  private readonly wishlist = inject(WishlistService);
  protected readonly cartCount = computed(() =>
    this.cart.items().reduce((sum, i) => sum + i.quantity, 0)
  );
  protected readonly wishlistCount = computed(() => this.wishlist.productIds().length);
}
