import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({ providedIn: 'root' })
export class InMemoryDataService implements InMemoryDbService {
  createDb() {
    const categories = [
      { id: 1, name: 'Women' },
      { id: 2, name: 'Men' },
      { id: 3, name: 'Kids' },
      { id: 4, name: 'Accessories' },
    ];

    const PEXELS = [
      'https://zandokh.com/image/cache/catalog/products/2025-05/21225031129/ZANDO3004202521096-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2025-04/1122501835/DSC0000-24-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2025-01/5162408039/IMG_0172-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2025-05/5142411062%20replace/ZANDO2105202525831-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2025-05/5142411062%20replace/ZANDO2105202525831-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2023-12/2222310362/New/425767777_703555735281064_3548103269737564680_n-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2025-02/22224121129/OSA_8435-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2025-08/2522506758/TEN11%20-%20thumbler%20Blind%20Box%2002%20(3)-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2024-11/4122407201/Regular%20Jackets%20(1)-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2024-11/2122409806/Loose-Fit-Trouser%20(2)-cr-450x672.jpg',
      'https://zandokh.com/image/cache/catalog/products/2025-01/5162408041/IMG_0054-cr-450x672.jpg'
    ];
    const buildImages = (idx: number) => {
      const a = PEXELS[idx % PEXELS.length];
      const b = PEXELS[(idx + 3) % PEXELS.length];
      return [a, b];
    };

    const productNames = [
      'Classic Crewneck Tee',
      'Relaxed Fit Linen Shirt',
      'Everyday Slim Jeans',
      'Lightweight Cotton Hoodie',
      'Essential V-Neck Tee',
      'Tailored Chino Pants',
      'Oversized Denim Jacket',
      'Ribbed Knit Sweater',
      'Pleated Midi Skirt',
      'Athletic Jogger Pants',
      'Puffer Quilted Jacket',
      'Breathable Polo Shirt',
      'Satin Slip Dress',
      'Classic Oxford Shirt',
      'High-Rise Mom Jeans',
      'Merino Wool Cardigan',
      'Relaxed Cargo Pants',
      'Boxy Crop Tee',
      'Fleece Zip Hoodie',
      'A-Line Day Dress',
      'Seamless Active Leggings',
      'Casual Henley Shirt',
      'Utility Overshirt',
      'Chic Wrap Blouse'
    ];

    const products = Array.from({ length: 24 }).map((_, i) => ({
      id: i + 1,
      name: productNames[i % productNames.length],
      price: Math.round((Math.random() * 100 + 20) * 100) / 100,
      discount: i % 3 === 0 ? 10 : 0,
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      images: buildImages(i + 1),
      categoryId: categories[(i % categories.length)].id,
      colors: ['black', 'white', 'red', 'blue'].slice(0, (i % 4) + 1),
      sizes: ['XS', 'S', 'M', 'L', 'XL'].slice(0, (i % 5) + 1),
      description: 'Minimalist premium fabric. Comfortable daily wear with a modern silhouette.',
    }));

    // Highlighted product to feature on the Home page
    const highlighted = {
      id: 1000,
      name: 'Sreyne Premium Tee',
      price: 49.99,
      discount: 15,
      rating: 4.7,
      images: buildImages(9999),
      categoryId: categories[0].id,
      colors: ['black', 'white', 'sand'],
      sizes: ['S', 'M', 'L', 'XL'],
      description: 'Ultra-soft organic cotton tee with a modern, minimal fit and durable stitching.',
    };

    const users = [
      { id: 1, email: 'admin@example.com', password: 'admin', role: 'admin', name: 'Admin' },
      { id: 2, email: 'user@example.com', password: 'user', role: 'user', name: 'Jane Doe' },
    ];

    const orders: any[] = [];
    const wishlist: number[] = [];

    return { products: [highlighted, ...products], categories, users, orders, wishlist };
  }
}


