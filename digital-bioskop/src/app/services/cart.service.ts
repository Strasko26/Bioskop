import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: CartItem[] = [];

  getCartItems(): CartItem[] {
    return this.items;
  }

  addToCart(item: CartItem) {
    const exists = this.items.some(i => i.projection.id === item.projection.id);
    if (!exists) {
      this.items.push(item);
    }
  }

  removeFromCart(projectionId: number) {
    this.items = this.items.filter(item => item.projection.id !== projectionId);
  }

  getTotalPrice(): number {
    return this.items.reduce((sum, item) => sum + item.projection.price, 0);
  }

  clearCart() {
    this.items = [];
  }

  updateStatus(projectionId: number, newStatus: 'slobodno' | 'rezervisano' | 'gledano' | 'otkazano') {
  const item = this.items.find(i => i.projection.id === projectionId);
  if (item) {
    item.projection.status = newStatus;
  }
} 
}



