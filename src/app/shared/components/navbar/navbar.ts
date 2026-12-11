import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../../core/services/cart';
import { } from '@angular/material';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected readonly cart = inject(CartService);
  protected readonly menuOpen = signal(false);
  protected readonly links = [
    { label: 'خانه', path: '/' },
    { label: 'محصولات', path: '/products' },
    { label: 'تماس با ما', path: '/contact' },
    { label: 'درباره ما', path: '/about' },
  ];

  protected toggleMenu() {
    this.menuOpen.update(v => !v);
  }
}