import { Injectable, computed, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: AuthUser;
}

interface SupabaseUser {
  id: string;
  email?: string;
  user_metadata?: { name?: string; full_name?: string };
}

interface SupabaseSessionResponse {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  user: SupabaseUser;
}

const STORAGE_KEY = 'pv_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly sessionState = signal<AuthSession | null>(this.readSession());

  readonly user = computed(() => this.sessionState()?.user ?? null);
  readonly isLoggedIn = computed(() => !!this.sessionState()?.access_token);

  token(): string | null {
    const session = this.sessionState();
    if (!session) return null;
    if (session.expires_at * 1000 <= Date.now()) {
      this.clearSession();
      return null;
    }
    return session.access_token;
  }

  async login(email: string, password: string): Promise<void> {
    const data = await this.request<SupabaseSessionResponse>(
      `/auth/v1/token?grant_type=password`,
      { method: 'POST', body: { email, password } },
    );
    this.setSession(data);
  }

  async register(name: string, email: string, password: string): Promise<void> {
    const data = await this.request<SupabaseSessionResponse | { user: SupabaseUser | null; session: SupabaseSessionResponse | null }>(
      `/auth/v1/signup`,
      { method: 'POST', body: { email, password, data: { name } } },
    );
    const session = 'access_token' in data ? data : (data as { session: SupabaseSessionResponse | null }).session;
    if (!session) {
      throw new Error('Revisa tu correo para confirmar tu cuenta.');
    }
    if (!session.user.user_metadata?.name && name) {
      session.user.user_metadata = { ...session.user.user_metadata, name };
    }
    this.setSession(session);
  }

  async logout(): Promise<void> {
    const token = this.token();
    this.clearSession();
    if (!token || !this.configured()) return;
    try {
      await fetch(`${this.supabaseUrl}/auth/v1/logout`, {
        method: 'POST',
        headers: this.headers(token),
      });
    } catch {
      return;
    }
  }

  configured(): boolean {
    return !!environment.supabaseUrl && !!environment.supabaseAnonKey;
  }

  private get supabaseUrl(): string {
    return environment.supabaseUrl.replace(/\/$/, '');
  }

  private setSession(data: SupabaseSessionResponse): void {
    const session: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at,
      user: this.mapUser(data.user),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    this.sessionState.set(session);
  }

  private clearSession(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.sessionState.set(null);
  }

  private readSession(): AuthSession | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthSession) : null;
    } catch {
      return null;
    }
  }

  private mapUser(user: SupabaseUser): AuthUser {
    const meta = user.user_metadata ?? {};
    return {
      id: user.id,
      email: user.email ?? '',
      name: meta.name || meta.full_name || (user.email?.split('@')[0] ?? ''),
    };
  }

  private headers(token?: string): Record<string, string> {
    const headers: Record<string, string> = {
      apikey: environment.supabaseAnonKey,
      'Content-Type': 'application/json',
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  }

  private async request<T>(path: string, opts: { method: string; body?: unknown }): Promise<T> {
    if (!this.configured()) {
      throw new Error('Falta supabaseAnonKey en src/environments/environment.ts (Supabase > Project Settings > API > anon public).');
    }
    const res = await fetch(`${this.supabaseUrl}${path}`, {
      method: opts.method,
      headers: this.headers(),
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = (data as { error_description?: string; msg?: string; message?: string }).error_description
        || (data as { msg?: string }).msg
        || (data as { message?: string }).message
        || 'No se pudo completar la acción.';
      throw new Error(msg);
    }
    return data as T;
  }
}
