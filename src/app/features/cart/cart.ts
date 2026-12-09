import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart';
import { PricePipe } from '../../shared/pipes/price-pipe';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, PricePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  protected readonly cart = inject(CartService);
}