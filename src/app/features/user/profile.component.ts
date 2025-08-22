import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12" *ngIf="auth.user() as u; else guest">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-semibold">Welcome, {{ u.name }}</h1>
        <button class="text-sm underline" (click)="auth.logout()">Logout</button>
      </div>

      <div class="mt-8 grid md:grid-cols-2 gap-6">
        <section class="p-4 rounded-lg border bg-white">
          <h2 class="font-semibold">Order history</h2>
          <p class="mt-2 text-sm text-gray-600">No orders yet.</p>
        </section>
        <section class="p-4 rounded-lg border bg-white">
          <h2 class="font-semibold">Wishlist</h2>
          <p class="mt-2 text-sm text-gray-600">Coming soon.</p>
        </section>
      </div>
    </div>
    <ng-template #guest>
      <div class="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p class="text-gray-600">Please <a routerLink="/auth/login" class="underline">login</a> to view your profile.</p>
      </div>
    </ng-template>
  `,
})
export class ProfileComponent {
  readonly auth = inject(AuthService);
}


