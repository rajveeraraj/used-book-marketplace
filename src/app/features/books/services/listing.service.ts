import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map, delay } from 'rxjs/operators';

// Define the Data Model
export interface BookListing {
  id: number;
  title: string;
  author: string;
  price: number;
  category: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  image: string;
  postedDate: Date;
  sellerId: string;
}

// Define Filter Options
export interface FilterState {
  searchQuery: string;
  categories: string[];
  condition: string | null;
  minPrice: number;
  maxPrice: number;
  sortBy: 'relevance' | 'price_low' | 'price_high' | 'newest';
}

@Injectable({
  providedIn: 'root'
})
export class ListingService {
  
  // Mock Data (matches your dark theme design)
  private mockBooks: BookListing[] = [
    {
      id: 1,
      title: 'Calculus: Early Transcendentals',
      author: 'James Stewart',
      price: 45.00,
      category: 'Mathematics',
      condition: 'Like New',
      image: 'https://via.placeholder.com/300x400?text=Calculus',
      postedDate: new Date('2025-12-25'),
      sellerId: 'user1'
    },
    {
      id: 2,
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      price: 78.50,
      category: 'Computer Science',
      condition: 'New',
      image: 'https://via.placeholder.com/300x400?text=Algorithms',
      postedDate: new Date('2025-12-28'),
      sellerId: 'user2'
    },
    {
      id: 3,
      title: 'Organic Chemistry: Structure and Function',
      author: 'K. Peter C. Vollhardt',
      price: 32.00,
      category: 'Chemistry',
      condition: 'Good',
      image: 'https://via.placeholder.com/300x400?text=Organic+Chem',
      postedDate: new Date('2025-12-20'),
      sellerId: 'user3'
    },
    {
      id: 4,
      title: 'Principles of Macroeconomics',
      author: 'N. Gregory Mankiw',
      price: 18.99,
      category: 'Economics',
      condition: 'Fair',
      image: 'https://via.placeholder.com/300x400?text=Economics',
      postedDate: new Date('2025-12-15'),
      sellerId: 'user4'
    },
    {
      id: 5,
      title: 'Gardner\'s Art through the Ages',
      author: 'Fred S. Kleiner',
      price: 60.00,
      category: 'Art History',
      condition: 'Like New',
      image: 'https://via.placeholder.com/300x400?text=Art+History',
      postedDate: new Date('2025-12-29'),
      sellerId: 'user5'
    },
    {
      id: 6,
      title: 'Fundamentals of Physics',
      author: 'David Halliday',
      price: 52.50,
      category: 'Physics',
      condition: 'Good',
      image: 'https://via.placeholder.com/300x400?text=Physics',
      postedDate: new Date('2025-12-22'),
      sellerId: 'user6'
    }
  ];

  constructor() { }

  /**
   * Fetch all listings with optional filters
   */
  getListings(filters: FilterState): Observable<BookListing[]> {
    // We use 'of' to simulate an Observable response (like an HTTP call)
    // 'delay(500)' simulates network latency
    return of(this.mockBooks).pipe(
      delay(500),
      map(books => this.applyFilters(books, filters))
    );
  }

  /**
   * Internal helper to filter and sort the raw data
   */
  private applyFilters(books: BookListing[], filters: FilterState): BookListing[] {
    let result = [...books];

    // 1. Text Search
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(query) || 
        b.author.toLowerCase().includes(query)
      );
    }

    // 2. Category Filter (Sidebar Checkboxes)
    if (filters.categories.length > 0) {
      result = result.filter(b => filters.categories.includes(b.category));
    }

    // 3. Condition Filter (Sidebar Radios)
    if (filters.condition && filters.condition !== 'Any Condition') {
      if (filters.condition === 'New / Like New') {
        result = result.filter(b => b.condition === 'New' || b.condition === 'Like New');
      } else {
        result = result.filter(b => b.condition === filters.condition);
      }
    }

    // 4. Price Filter
    result = result.filter(b => b.price >= filters.minPrice && b.price <= filters.maxPrice);

    // 5. Sorting
    switch (filters.sortBy) {
      case 'price_low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => b.postedDate.getTime() - a.postedDate.getTime());
        break;
      default:
        // Relevance or default id sort
        break;
    }

    return result;
  }

  // --- Utility Methods for UI ---

  getDepartments() {
    return [
      { name: 'Computer Science', count: 12 },
      { name: 'Mathematics', count: 8 },
      { name: 'Business', count: 15 },
      { name: 'Biology', count: 6 },
      { name: 'Psychology', count: 9 },
      { name: 'Physics', count: 4 },
      { name: 'Art History', count: 2 },
      { name: 'Economics', count: 10 }
    ];
  }

  getConditions() {
    return ['Any Condition', 'New / Like New', 'Good', 'Fair'];
  }
}