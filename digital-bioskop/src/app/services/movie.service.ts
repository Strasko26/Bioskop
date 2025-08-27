import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';
import { Projection } from '../models/projection';
import { Review } from '../models/review';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private movies: Movie[] = [
    {
      id: 1,
      title: 'Inception',
      description: 'Lopov koji krade poslovne tajne kroz deljenje snova.',
      genre: 'Sci-Fi',
      duration: 148,
      director: 'Christopher Nolan',
      actors: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt'],
      releaseDate: '2010-07-16',
      projections: [
        { id: 1, dateTime: '2025-08-18T18:00', price: 600, status: 'slobodno' },
        { id: 2, dateTime: '2025-08-19T20:00', price: 600, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Marko Marković', comment: 'Neverovatni vizuelni efekti i priča!', rating: 5, date: '2025-08-01' },
        { userName: 'Jelena Janković', comment: 'Zbunjujuće, ali uzbudljivo.', rating: 4, date: '2025-08-02' }
      ],
      imageUrl: 'images/inception.jpg'
    },
    {
      id: 2,
      title: 'The Dark Knight',
      description: 'Batman se suočava sa Džokerom, kriminalnim genijem.',
      genre: 'Akcija',
      duration: 152,
      director: 'Christopher Nolan',
      actors: ['Christian Bale', 'Heath Ledger'],
      releaseDate: '2008-07-18',
      projections: [
        { id: 3, dateTime: '2025-08-18T20:00', price: 650, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Nikola Petrović', comment: 'Heath Ledger je fenomenalan!', rating: 5, date: '2025-08-03' }
      ],
      imageUrl: 'images/the-dark-knight.jpg'
    },
    {
      id: 3,
      title: 'Interstellar',
      description: 'Ekspedicija putuje kroz crvotočinu u svemiru.',
      genre: 'Sci-Fi',
      duration: 169,
      director: 'Christopher Nolan',
      actors: ['Matthew McConaughey', 'Anne Hathaway'],
      releaseDate: '2014-11-07',
      projections: [
        { id: 4, dateTime: '2025-08-20T19:00', price: 700, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Ana Ilić', comment: 'Prelepa i emotivna naučna fantastika.', rating: 5, date: '2025-08-04' }
      ],
      imageUrl: 'images/interstellar.jpg'
    },
    {
      id: 4,
      title: 'The Godfather',
      description: 'Ostarjeli patriota predaje kontrolu nad imperijom svom sinu.',
      genre: 'Krimi/Drama',
      duration: 175,
      director: 'Francis Ford Coppola',
      actors: ['Marlon Brando', 'Al Pacino'],
      releaseDate: '1972-03-24',
      projections: [
        { id: 5, dateTime: '2025-08-21T18:30', price: 550, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Milan Stojanović', comment: 'Bezvremenski klasik.', rating: 5, date: '2025-08-05' }
      ],
      imageUrl: 'images/the-godfather.jpg'
    },
    {
      id: 5,
      title: 'Pulp Fiction',
      description: 'Životni putevi plaćenika, boksera i drugih se prepliću u LA.',
      genre: 'Krimi/Drama',
      duration: 154,
      director: 'Quentin Tarantino',
      actors: ['John Travolta', 'Uma Thurman'],
      releaseDate: '1994-10-14',
      projections: [
        { id: 6, dateTime: '2025-08-22T20:00', price: 500, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Ivana Kostić', comment: 'Zabavno, mračno i ikonično.', rating: 5, date: '2025-08-06' }
      ],
      imageUrl: 'images/pulp-fiction.jpg'
    },
    {
      id: 6,
      title: 'The Shawshank Redemption',
      description: 'Dva zatvorenika razvijaju prijateljstvo tokom decenija.',
      genre: 'Drama',
      duration: 142,
      director: 'Frank Darabont',
      actors: ['Tim Robbins', 'Morgan Freeman'],
      releaseDate: '1994-09-23',
      projections: [
        { id: 7, dateTime: '2025-08-23T18:00', price: 550, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Petar Marković', comment: 'Topao i inspirativan film.', rating: 5, date: '2025-08-07' }
      ],
      imageUrl: 'images/the-shawshank-redemption.jpg'
    },
    {
      id: 7,
      title: 'Avengers: Endgame',
      description: 'Osvetnici se okupljaju da ponište Thanosove postupke.',
      genre: 'Akcija/Sci-Fi',
      duration: 181,
      director: 'Anthony & Joe Russo',
      actors: ['Robert Downey Jr.', 'Chris Evans'],
      releaseDate: '2019-04-26',
      projections: [
        { id: 8, dateTime: '2025-08-24T19:00', price: 700, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Sofija Jovanović', comment: 'Epski završetak sage.', rating: 5, date: '2025-08-08' }
      ],
      imageUrl: 'images/avengers-endgame.jpg'
    },
    {
      id: 8,
      title: 'Parasite',
      description: 'Siromašna porodica se infiltrira u bogatu porodicu.',
      genre: 'Triler/Drama',
      duration: 132,
      director: 'Bong Joon-ho',
      actors: ['Song Kang-ho', 'Lee Sun-kyun'],
      releaseDate: '2019-05-30',
      projections: [
        { id: 9, dateTime: '2025-08-25T20:30', price: 600, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Vuk Radulović', comment: 'Genijalna društvena kritika.', rating: 5, date: '2025-08-09' }
      ],
      imageUrl: 'images/parasite.jpg'
    },
    {
      id: 9,
      title: 'Joker',
      description: 'Arthur Fleck se spušta u ludilo i postaje Džoker.',
      genre: 'Drama/Triler',
      duration: 122,
      director: 'Todd Phillips',
      actors: ['Joaquin Phoenix', 'Robert De Niro'],
      releaseDate: '2019-10-04',
      projections: [
        { id: 10, dateTime: '2025-08-26T21:00', price: 650, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Lana Đorđević', comment: 'Intenzivna i jeziva izvedba.', rating: 5, date: '2025-08-10' }
      ],
      imageUrl: 'images/joker.jpg'
    },
    {
      id: 10,
      title: 'La La Land',
      description: 'Džez muzičar i glumica se zaljubljuju u Los Anđelesu.',
      genre: 'Muzika/Romansa',
      duration: 128,
      director: 'Damien Chazelle',
      actors: ['Ryan Gosling', 'Emma Stone'],
      releaseDate: '2016-12-09',
      projections: [
        { id: 11, dateTime: '2025-08-27T18:00', price: 550, status: 'slobodno' }
      ],
      reviews: [
        { userName: 'Maja Nikolić', comment: 'Prelepa muzika i vizuelni efekti.', rating: 5, date: '2025-08-11' }
      ],
      imageUrl: 'images/la-la-land.jpg'
    }
  ];

  constructor() {}

  getMovies(): Movie[] {
    return this.movies;
  }

  getMovieById(id: number): Movie | undefined {
    return this.movies.find(m => m.id === id);
  }

  searchMovies(criteria: any): Movie[] {
    return this.movies.filter(movie => {
      let matches = true;
      if (criteria.title) matches = matches && movie.title.toLowerCase().includes(criteria.title.toLowerCase());
      if (criteria.genre) matches = matches && movie.genre.toLowerCase() === criteria.genre.toLowerCase();
      if (criteria.director) matches = matches && movie.director.toLowerCase().includes(criteria.director.toLowerCase());
      return matches;
    });
  }
}

