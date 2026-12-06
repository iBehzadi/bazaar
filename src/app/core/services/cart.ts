import { Injectable, computed, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class Cart {
  private readonly items = signal<{ id: number; qty: number }[]>([
    { id: 1, qty: 3 },
  ]);

  readonly count = computed(() =>
    this.items().reduce((sum, item) => sum + item.qty, 0),
  );

  add(id: number) {
    this.items.update((list) => {
      const found = list.find((i) => i.id === id);
      return found
        ? list.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
        : [...list, { id, qty: 1 }];
    });
  }
}
