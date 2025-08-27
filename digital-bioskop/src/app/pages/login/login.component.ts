import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    if (!this.email || !this.password) {
      alert('Molimo unesite email i lozinku');
      return;
    }

    const success = this.auth.login(this.email, this.password);
    if (success) {
      alert('Uspešno ste se prijavili!');
      this.router.navigate(['/movies']); // preusmerava na filmove
    } else {
      alert('Neispravan email ili lozinka!');
    }
  }
}
