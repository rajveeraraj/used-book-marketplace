import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Book {
  id: number;
  title: string;
  author: string; // or subject like "Calculus"
  price: number;
  originalPrice: number;
  condition: 'Like New' | 'Good' | 'Fair';
  sellerName: string;
  image: string; // placeholder URL
}

@Injectable({
  providedIn: 'root'
})
export class BookService {

  constructor() { }

  getFeaturedBooks(): Observable<Book[]> {
    // Mock data matching your image
    const books: Book[] = [
      {
        id: 1,
        title: 'Calculus: Early Transcendentals',
        author: 'James Stewart',
        price: 45.00,
        originalPrice: 120.00,
        condition: 'Like New',
        sellerName: 'Alex M.',
        image: 'https://via.placeholder.com/150x200?text=Calculus'
      },
      {
        id: 2,
        title: 'Introduction to Psychology',
        author: 'David G. Myers',
        price: 30.00,
        originalPrice: 85.00,
        condition: 'Good',
        sellerName: 'Sarah J.',
        image: 'https://via.placeholder.com/150x200?text=Psychology'
      },
      {
        id: 3,
        title: 'Organic Chemistry',
        author: 'Paula Bruice',
        price: 55.00,
        originalPrice: 140.00,
        condition: 'Like New',
        sellerName: 'David K.',
        image: 'https://via.placeholder.com/150x200?text=Chemistry'
      },
      {
        id: 4,
        title: 'Principles of Microeconomics',
        author: 'N. Gregory Mankiw',
        price: 25.00,
        originalPrice: 90.00,
        condition: 'Fair',
        sellerName: 'Emily R.',
        image: 'https://via.placeholder.com/150x200?text=Economics'
      }
    ];
    return of(books);
  }
}