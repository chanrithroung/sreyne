import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-2xl font-semibold">Checkout</h1>
      <div class="mt-6 grid md:grid-cols-3 gap-8">
        <form class="md:col-span-2 space-y-4" (ngSubmit)="submit()">
          <div class="grid sm:grid-cols-2 gap-4">
            <input placeholder="First name" class="border rounded-md px-3 py-2" required />
            <input placeholder="Last name" class="border rounded-md px-3 py-2" required />
            <input type="email" placeholder="Email" class="border rounded-md px-3 py-2 sm:col-span-2" required />
            <input placeholder="Address" class="border rounded-md px-3 py-2 sm:col-span-2" required />
            <input placeholder="City" class="border rounded-md px-3 py-2" required />
            <input placeholder="Postal code" class="border rounded-md px-3 py-2" required />
          </div>
          <div class="space-y-2">
            <p class="text-sm font-medium">Payment method</p>
            <label class="flex items-center gap-2"><input type="radio" name="pm" checked /> Credit card (mock)</label>
            <label class="flex items-center gap-2"><input type="radio" name="pm" /> PayPal (mock)</label>
            <label class="flex items-center gap-2"><input type="radio" name="pm" /> Apple Pay (mock)</label>
          </div>
          <button class="inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text-white">Place order</button>
        </form>

        <aside>
          <div class="p-4 rounded-lg border bg-white">
            <h2 class="font-semibold">Order Summary</h2>
            <div class="mt-3 space-y-2">
              <div class="flex items-center justify-between text-sm" *ngFor="let i of cart.items()">
                <span>{{ i.product.name }} × {{ i.quantity }}</span>
                <span>{{ (i.product.price * i.quantity) | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
              <div class="flex items-center justify-between text-sm border-t pt-2">
                <span>Subtotal</span>
                <span>{{ cart.getSubtotal() | currency:'USD':'symbol':'1.2-2' }}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `,
})
export class CheckoutComponent {
  readonly cart = inject(CartService);

  submit() {
    alert('Order placed (mock)!');
    this.cart.clear();
  }
}


