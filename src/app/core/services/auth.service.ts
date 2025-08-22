import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
  token?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly storageKey = 'sreyne_auth_v1';
  readonly user = signal<User | null>(this.loadUser());

  private loadUser(): User | null {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private persist(): void {
    const u = this.user();
    if (u) localStorage.setItem(this.storageKey, JSON.stringify(u));
    else localStorage.removeItem(this.storageKey);
  }

  async login(email: string, password: string): Promise<boolean> {
    const users = await this.http.get<any[]>(`/api/users`).toPromise();
    const match = users?.find((u) => u.email === email && u.password === password);
    if (match) {
      this.user.set({ id: match.id, email: match.email, name: match.name, role: match.role, token: 'mock-jwt' });
      this.persist();
      return true;
    }
    return false;
  }

  logout(): void {
    this.user.set(null);
    this.persist();
  }

  register(email: string, name: string, password: string): Promise<boolean> {
    return this.http
      .post<any>(`/api/users`, { email, name, password, role: 'user' })
      .toPromise()
      .then(() => true)
      .catch(() => false);
  }
}


