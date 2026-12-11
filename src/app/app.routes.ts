import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    loadComponent: () => import("./features/home/home").then((m) => m.Home),
  },
  {
    path: "products",
    loadComponent: () =>
      import("./features/products/product-list/product-list").then(
        (m) => m.ProductList,
      ),
  },
  {
    path: "cart",
    loadComponent: () => import("./features/cart/cart").then((m) => m.Cart),
  },
  {
    path: "products/:id",
    loadComponent: () =>
      import("./features/products/product-detail/product-detail").then(
        (m) => m.ProductDetail,
      ),
  },
  {
    path: "about",
    loadComponent: () =>
      import("./features/about-us/about-us").then((m) => m.AboutUs),
  },
  {
    path: "contact",
    loadComponent: () =>
      import("./features/contact-us/contact-us").then((m) => m.ContactUs),
  },
  { path: "**", redirectTo: "" },
];
