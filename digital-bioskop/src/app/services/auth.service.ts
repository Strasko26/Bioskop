import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _loggedInUser: User | null = null;
  private readonly storageKey = 'users';
  private readonly loggedInKey = 'loggedInUser';

  constructor() {
    // pokušaj da učita trenutno ulogovanog korisnika iz localStorage
    const savedUser = localStorage.getItem(this.loggedInKey);
    if (savedUser) {
      this._loggedInUser = JSON.parse(savedUser);
    }
  }

  // Registracija korisnika
  register(user: User): boolean {
    const users = this.getAllUsers();
    const exists = users.find(u => u.email === user.email);
    if (exists) return false; // korisnik već postoji
    users.push(user);
    localStorage.setItem(this.storageKey, JSON.stringify(users));
    return true;
  }

  // Login korisnika (po email-u)
  login(email: string, password: string): boolean {
    const users = this.getAllUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      this._loggedInUser = user;
      localStorage.setItem(this.loggedInKey, JSON.stringify(user));
      return true;
    }
    return false;
  }

  // Logout korisnika
  logout(): void {
    this._loggedInUser = null;
    localStorage.removeItem(this.loggedInKey);
  }

  // Provera da li je korisnik ulogovan
  isLoggedIn(): boolean {
    return this._loggedInUser !== null;
  }

  // Dobijanje trenutno ulogovanog korisnika
  getUser(): User | null {
    return this._loggedInUser;
  }

  // 👉 NOVO: Vraća ime ili email korisnika koji je ulogovan
  getLoggedInUserName(): string {
    return this._loggedInUser?.username || this._loggedInUser?.email || 'Nepoznat korisnik';
  }

  // Svi registrovani korisnici
  private getAllUsers(): User[] {
    const saved = localStorage.getItem(this.storageKey);
    return saved ? JSON.parse(saved) : [];
  }
}

