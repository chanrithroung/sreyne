import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-12">
      <h1 class="text-2xl font-semibold">Login</h1>
      <form class="mt-6 space-y-4" (ngSubmit)="submit()">
        <input [(ngModel)]="email" name="email" type="email" placeholder="Email" class="w-full border rounded-md px-3 py-2" required />
        <input [(ngModel)]="password" name="password" type="password" placeholder="Password" class="w-full border rounded-md px-3 py-2" required />
        <button class="inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-white">Sign in</button>
      </form>
      <p class="mt-3 text-sm text-gray-600">No account? <a routerLink="/auth/register" class="underline">Register</a></p>
    </div>
  `,
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = 'user@example.com';
  password = 'user';

  async submit() {
    const ok = await this.auth.login(this.email, this.password);
    if (ok) this.router.navigateByUrl('/');
    else alert('Invalid credentials');
  }
}


