import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { Projection } from '../../models/projection';
import { Movie } from '../../models/movie';
import { Review } from '../../models/review';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss']
})
export class CartComponent implements OnInit {
  cartItems: { movie: Movie; projection: Projection; canReview?: boolean; selectedRating?: number; comment?: string; hoveredStar?: number; }[] = [];
  totalPrice: number = 0;

  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    // Provera da li je korisnik prijavljen
    if (!this.authService.isLoggedIn()) {
      alert('Morate biti prijavljeni da pristupite korpi.');
      this.router.navigate(['/login']);
      return;
    }

    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCartItems();
    this.calculateTotal();
  }

  calculateTotal() {
    // Računamo ukupnu cenu samo za rezervisane projekcije
    this.totalPrice = this.cartItems
      .filter(item => item.projection.status === 'rezervisano')
      .reduce((sum, item) => sum + item.projection.price, 0);
  }

  // Uklanjanje projekcije iz korpe
  removeFromCart(projectionId: number) {
    this.cartService.removeFromCart(projectionId);
    this.loadCart();
  }

  // Označavanje projekcije kao gledano
  markAsWatched(item: any) {
    this.cartService.updateStatus(item.projection.id, 'gledano');
    item.projection.status = 'gledano';
    item.canReview = true; // prikazuje formu za review
    item.hoveredStar = 0;
  }

  // Otkazivanje rezervacije
  cancelReservation(projectionId: number) {
    this.cartService.updateStatus(projectionId, 'otkazano');
    this.loadCart();
  }

  // Slanje recenzije
  submitReview(item: any) {
    if (!item.selectedRating || item.selectedRating < 1) {
      alert('Molimo vas da ocenite film.');
      return;
    }
    

    const review: Review = {
      userName: this.authService.getLoggedInUserName?.() || 'Nepoznat korisnik',
      comment: item.comment || '',
      rating: item.selectedRating,
      date: new Date().toISOString()
    };

    if (!item.movie.reviews) {
      item.movie.reviews = [];
    }
    item.movie.reviews.push(review);

    item.canReview = false;
    alert('Hvala što ste ocenili film!');
  }

  // Pomoćna funkcija za prikaz statusa u tekstu ili boji
  getStatusLabel(status: 'rezervisano' | 'gledano' | 'otkazano'): string {
    switch (status) {
      case 'rezervisano':
        return 'Rezervisano';
      case 'gledano':
        return 'Gledano';
      case 'otkazano':
        return 'Otkazano';
    }
  }
}
