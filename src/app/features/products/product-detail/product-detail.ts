import { Component, inject, computed, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { map, switchMap } from "rxjs";

import { ProductService } from "../../../core/services/product";
import { CartService } from "../../../core/services/cart";
import { PricePipe } from "../../../shared/pipes/price-pipe";

@Component({
  selector: "app-product-detail",
  imports: [RouterLink, PricePipe],
  templateUrl: "./product-detail.html",
  styleUrl: "./product-detail.css",
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly productId = Number(this.route.snapshot.paramMap.get("id"));
  
  // دریافت سرویس سبد خرید
  protected readonly cart = inject(CartService);

  protected readonly products = toSignal(this.productService.getAll(), {
    initialValue: [],
  });

  protected readonly product = computed(() =>
    this.products().find((item) => item.id === this.productId),
  );
}
