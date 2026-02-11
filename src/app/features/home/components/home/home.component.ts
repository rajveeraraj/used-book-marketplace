import { Component } from '@angular/core';
import { HeaderComponent } from '../../../../shared/components/header/header.component';
import { FooterComponent } from '../../../../shared/components/footer/footer.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { CategoryFilterComponent } from '../category-filter/category-filter.component';
import { FeaturedBooksComponent } from '../featured-books/featured-books.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone : true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    SearchBarComponent,
    CategoryFilterComponent,
    FeaturedBooksComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  departments = [
    { name: 'Computer Science', icon: 'fas fa-laptop-code', listings: 128 },
    { name: 'Biology & Life', icon: 'fas fa-microscope', listings: 84 },
    { name: 'Law & Politics', icon: 'fas fa-balance-scale', listings: 56 },
    { name: 'Mathematics', icon: 'fas fa-calculator', listings: 210 },
  ];
}