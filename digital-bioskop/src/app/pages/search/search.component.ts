import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './search.html',
  styleUrls: ['./search.scss']
})
export class SearchComponent implements OnInit {
  movies: Movie[] = [];
  results: Movie[] = [];

  // kriterijumi pretrage
  title = '';
  description = '';
  
  // žanrovi sa checkbox-ovima
  genres = ['Akcija', 'Drama', 'Sci-Fi', 'Triler', 'Komedia', 'Romansa', 'Muzika'];
  selectedGenres: string[] = [];

  // dropdown
  directors: string[] = [];
  selectedDirector = '';
  actors: string[] = [];
  selectedActor = '';

  // numerički i datum
  durationMin?: number;
  durationMax?: number;
  releaseDate?: string;
  projectionDate?: string;
  priceMin?: number;
  priceMax?: number;
  reviewRating?: number;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movies = this.movieService.getMovies();
    this.results = [...this.movies];

    // popuni dropdown liste na osnovu filmova
    const directorSet = new Set<string>();
    const actorSet = new Set<string>();
    this.movies.forEach(m => {
      directorSet.add(m.director);
      m.actors.forEach(a => actorSet.add(a));
    });
    this.directors = Array.from(directorSet);
    this.actors = Array.from(actorSet);
  }

  onGenreChange(event: any) {
    const genre = event.target.value;
    if (event.target.checked) {
      this.selectedGenres.push(genre);
    } else {
      this.selectedGenres = this.selectedGenres.filter(g => g !== genre);
    }
  }

  search(): void {
    this.results = this.movies.filter(movie => {
      let matches = true;

      // Tekstualni kriterijumi
      if (this.title) {
        matches = matches && movie.title.toLowerCase().includes(this.title.toLowerCase());
      }
      if (this.description) {
        matches = matches && movie.description.toLowerCase().includes(this.description.toLowerCase());
      }

      // Žanrovi (checkbox)
      if (this.selectedGenres.length > 0) {
        matches = matches && this.selectedGenres.some(g => movie.genre.toLowerCase().includes(g.toLowerCase()));
      }

      // Režiser (dropdown)
      if (this.selectedDirector) {
        matches = matches && movie.director.toLowerCase() === this.selectedDirector.toLowerCase();
      }

      // Glumac (dropdown)
      if (this.selectedActor) {
        matches = matches && movie.actors.some(a => a.toLowerCase() === this.selectedActor.toLowerCase());
      }

      // Numerički kriterijumi
      if (this.durationMin != null) matches = matches && movie.duration >= this.durationMin;
      if (this.durationMax != null) matches = matches && movie.duration <= this.durationMax;
      if (this.releaseDate) matches = matches && movie.releaseDate === this.releaseDate;

      // Projekcije
      if (this.projectionDate) {
        matches = matches && ((movie.projections?.some(p => p.dateTime?.startsWith(this.projectionDate!))) ?? false);
      }
      if (this.priceMin != null) {
        matches = matches && ((movie.projections?.some(p => p.price != null && p.price >= this.priceMin!)) ?? false);
      }
      if (this.priceMax != null) {
        matches = matches && ((movie.projections?.some(p => p.price != null && p.price <= this.priceMax!)) ?? false);
      }

      // Recenzije
      if (this.reviewRating != null) {
        matches = matches && ((movie.reviews?.some(r => r.rating != null && r.rating >= this.reviewRating!)) ?? false);
      }

      return matches;
    });
  }
  resetFilters(): void {
  this.title = '';
  this.description = '';
  this.genres = [];       // promenjeno sa genre
  this.durationMin = undefined;
  this.durationMax = undefined;
  this.directors = [];    // promenjeno sa director
  this.actors = [];       // promenjeno sa actor
  this.releaseDate = undefined;
  this.projectionDate = undefined;
  this.priceMin = undefined;
  this.priceMax = undefined;
  this.reviewRating = undefined;

  // Ponovo prikazujemo sve filmove
  this.results = [...this.movies];
}

}
