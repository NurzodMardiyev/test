import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, from, throwError } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import {AuthSession, AuthUser, LoginRequest} from './auth.model';

const SESSION_KEY = 'logistics_session';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly usersUrl = 'assets/mock/user.json';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login(request: LoginRequest): Observable<AuthSession> {
    const normalizedPhone = this.normalizePhone(request.phone);

    return this.http.get<AuthUser[]>(this.usersUrl).pipe(
      map(users => {
        const user = users.find(
          u => this.normalizePhone(u.phone) === normalizedPhone &&
            u.password === request.password
        );

        if (!user) {
          throw new Error('Telefon raqam yoki parol noto\'g\'ri');
        }

        const session: AuthSession = {
          user: {
            id:          user.id,
            phone:       user.phone,
            fullName:    user.fullName,
            role:        user.role,
            permissions: user.permissions
          },
          token:     this.generateToken(user),
          expiresAt: Date.now() + 8 * 60 * 60 * 1000
        };

        sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return session;
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.router.navigate(['/login']);
  }

  getSession(): AuthSession | null {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      const session: AuthSession = JSON.parse(raw);
      if (Date.now() > session.expiresAt) {
        this.logout();
        return null;
      }
      return session;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return this.getSession() !== null;
  }

  getUserPermissions(): string[] {
    return this.getSession()?.user?.permissions ?? [];
  }

  getUserRole(): string | null {
    return this.getSession()?.user?.role ?? null;
  }

  private normalizePhone(phone: string): string {
    return phone.replace(/[\s\+\-\(\)]/g, '');
  }

  private generateToken(user: AuthUser): string {
    const payload = `${user.id}|${user.role}|${Date.now()}`;
    return btoa(payload);
  }
}
