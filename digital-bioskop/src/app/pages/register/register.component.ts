import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { User } from '../../models/user'; // koristi tvoj User model

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class RegisterComponent {
  firstName = '';
  lastName = '';
  email = '';
  phone = '';
  address = '';
  username = '';
  password = '';
  confirmPassword = '';
  favoriteGenres: string[] = [];
  genres = ['Akcija', 'Drama', 'Sci-Fi', 'Triler', 'Komedia', 'Avantura'];

  constructor(private router: Router) {}

  toggleGenre(genre: string) {
    if (this.favoriteGenres.includes(genre)) {
      this.favoriteGenres = this.favoriteGenres.filter(g => g !== genre);
    } else {
      this.favoriteGenres.push(genre);
    }
  }

  register() {
    if (this.password !== this.confirmPassword) {
      alert('Lozinke se ne poklapaju!');
      return;
    }

    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.email === this.email || u.username === this.username)) {
      alert('Korisnik sa ovim emailom ili korisničkim imenom već postoji!');
      return;
    }

    const newUser: User = {
      id: users.length + 1,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      phone: this.phone,
      address: this.address,
      username: this.username,
      password: this.password,
      favoriteGenres: this.favoriteGenres
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    alert('Uspešna registracija! Prijavite se.');
    this.router.navigate(['/login']);
  }
}
