import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent {
  user: User | null = null;
  editMode = false;

  allGenres = ['Akcija', 'Drama', 'Sci-Fi', 'Triler', 'Komedia', 'Avantura'];

  constructor(private auth: AuthService) {
    this.user = this.auth.getUser();
  }

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  toggleGenre(genre: string) {
    if (!this.user) return;
    if (this.user.favoriteGenres.includes(genre)) {
      this.user.favoriteGenres = this.user.favoriteGenres.filter(g => g !== genre);
    } else {
      this.user.favoriteGenres.push(genre);
    }
  }

  saveChanges() {
    if (!this.user) return;

    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex(u => u.email === this.user!.email);
    if (index !== -1) {
      users[index] = this.user;
      localStorage.setItem('users', JSON.stringify(users));
      alert('Podaci uspešno izmenjeni!');
      this.editMode = false;
    }
  }
}



