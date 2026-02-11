import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-category-filter',
  standalone : true,
  imports: [
    CommonModule
  ],
  templateUrl: './category-filter.component.html',
  styleUrls: ['./category-filter.component.css']
})
export class CategoryFilterComponent {
  categories = [
    { name: 'Semester 1', icon: 'fas fa-sort-numeric-down' },
    { name: 'Semester 2', icon: 'fas fa-sort-numeric-up' },
    { name: 'Engineering', icon: 'fas fa-book-reader' },
    { name: 'Business', icon: 'fas fa-briefcase' },
    { name: 'Medical', icon: 'fas fa-user-md' },
    { name: 'Arts & Humanities', icon: 'fas fa-palette' }
  ];
}