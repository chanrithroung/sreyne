import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-12">
      <h1 class="text-2xl font-semibold">Register</h1>
      <form class="mt-6 space-y-4" (ngSubmit)="submit()">
        <input [(ngModel)]="name" name="name" placeholder="Name" class="w-full border rounded-md px-3 py-2" required />
        <input [(ngModel)]="email" name="email" type="email" placeholder="Email" class="w-full border rounded-md px-3 py-2" required />
        <input [(ngModel)]="password" name="password" type="password" placeholder="Password" class="w-full border rounded-md px-3 py-2" required />
        <button class="inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-white">Create account</button>
      </form>
      <p class="mt-3 text-sm text-gray-600">Have an account? <a routerLink="/auth/login" class="underline">Login</a></p>
    </div>
  `,
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  name = '';
  email = '';
  password = '';

  async submit() {
    const ok = await this.auth.register(this.email, this.name, this.password);
    if (ok) this.router.navigateByUrl('/auth/login');
    else alert('Registration failed');
  }
}


