import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './components/home/home.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';



@NgModule({
  declarations: [],
  imports: [
    HomeComponent,
    SearchBarComponent,
    CommonModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
