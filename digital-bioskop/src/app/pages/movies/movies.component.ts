import { Component, OnInit, inject } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Movie } from '../../models/movie';
import { Projection } from '../../models/projection';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movies.html',
  styleUrls: ['./movies.scss']
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = [];

  private movieService = inject(MovieService);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.movies = this.movieService.getMovies();
  }

  reserveProjection(movie: Movie, projection: Projection) {
  if (!this.authService.isLoggedIn()) {
    alert('Morate biti prijavljeni da rezervišete projekciju.');
    this.router.navigate(['/login']);
    return;
  }

  if (projection.status === 'slobodno' || projection.status === 'otkazano') {
    projection.status = 'rezervisano';

    // Dodavanje u korpu
    const existing = this.cartService.getCartItems().find(
      item => item.projection.id === projection.id
    );

    if (!existing) {
      this.cartService.addToCart({ movie, projection });
    }

    alert(`Rezervacija uspešna: ${movie.title} - ${projection.dateTime}`);
  } else {
    alert(`Projekcija već ima status: ${projection.status}`);
  }
}

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}
