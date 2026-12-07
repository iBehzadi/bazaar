export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;        // به تومان
  category: string;
  image: string;
  rating: number;       // از ۱ تا ۵
  stock: number;
}