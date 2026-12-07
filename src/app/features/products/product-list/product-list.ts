import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductService } from '../../../core/services/product';
import { CartService } from '../../../core/services/cart';
import { PricePipe } from '../../../shared/pipes/price-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [PricePipe, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  private readonly productService = inject(ProductService);
  protected readonly cart = inject(CartService);

  protected readonly products = toSignal(this.productService.getAll(), {
    initialValue: [],
  });

}