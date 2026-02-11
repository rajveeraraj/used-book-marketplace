import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import for ngModel if needed
import { ListingService, FilterState } from '../../services/listing.service';

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  category: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  image: string;
}

@Component({
  selector: 'app-marketplace',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent {
  books: Book[] = [];

  constructor(private listingService: ListingService) { }

  ngOnInit() {
    const defaultFilters: FilterState = {
      searchQuery: '',
      categories: [],
      condition: null,
      minPrice: 0,
      maxPrice: 500,
      sortBy: 'newest'
    };

    this.listingService.getListings(defaultFilters).subscribe(data => {
      this.books = data;
    });
  }

  // // Data matching your screenshots
  // books: Book[] = [
  //   {
  //     id: 1,
  //     title: 'Calculus: Early Transcendentals',
  //     author: 'James Stewart',
  //     price: 45.00,
  //     category: 'Mathematics',
  //     condition: 'Like New',
  //     image: 'https://via.placeholder.com/300x400?text=Calculus'
  //   },
  //   {
  //     id: 2,
  //     title: 'Introduction to Algorithms',
  //     author: 'Thomas H. Cormen',
  //     price: 78.50,
  //     category: 'Computer Science',
  //     condition: 'New',
  //     image: 'https://via.placeholder.com/300x400?text=Algorithms'
  //   },
  //   {
  //     id: 3,
  //     title: 'Organic Chemistry: Structure and Function',
  //     author: 'K. Peter C. Vollhardt',
  //     price: 32.00,
  //     category: 'Chemistry',
  //     condition: 'Good',
  //     image: 'https://via.placeholder.com/300x400?text=Organic+Chem'
  //   },
  //   {
  //     id: 4,
  //     title: 'Principles of Macroeconomics',
  //     author: 'N. Gregory Mankiw',
  //     price: 18.99,
  //     category: 'Economics',
  //     condition: 'Fair',
  //     image: 'https://via.placeholder.com/300x400?text=Economics'
  //   },
  //   {
  //     id: 5,
  //     title: 'Gardner\'s Art through the Ages',
  //     author: 'Fred S. Kleiner',
  //     price: 60.00,
  //     category: 'Art History',
  //     condition: 'Like New',
  //     image: 'https://via.placeholder.com/300x400?text=Art+History'
  //   },
  //   {
  //     id: 6,
  //     title: 'Fundamentals of Physics',
  //     author: 'David Halliday',
  //     price: 52.50,
  //     category: 'Physics',
  //     condition: 'Good',
  //     image: 'https://via.placeholder.com/300x400?text=Physics'
  //   }
  // ];

  departments = [
    { name: 'Computer Science', count: 12 },
    { name: 'Mathematics', count: 8 },
    { name: 'Business', count: 15 },
    { name: 'Biology', count: 6 },
    { name: 'Psychology', count: 9 }
  ];

  conditions = ['Any Condition', 'New / Like New', 'Good', 'Fair'];
}