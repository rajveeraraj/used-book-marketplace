import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Needed for routerLink

// Components
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoaderComponent } from './components/loader/loader.component';
import { BookCardComponent } from './components/book-card/book-card.component';
import { ConfirmationDialogComponent } from './components/confirmation-dialog/confirmation-dialog.component';

// Directives
import { ImageFallbackDirective } from './directives/image-fallback.directive';

// Pipes
import { TruncatePipe } from './pipes/truncate.pipe';
import { CurrencyFormatPipe } from './pipes/currency-format.pipe';

@NgModule({
  declarations: [
    // Register the components/pipes/directives here
    LoaderComponent,
    BookCardComponent,
    ConfirmationDialogComponent,
    ImageFallbackDirective,
    TruncatePipe,
    CurrencyFormatPipe
  ],
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent
  ],
  exports: [
    // Export them so other modules (like HomeModule) can use them
    HeaderComponent,
    FooterComponent,
    LoaderComponent,
    BookCardComponent,
    ConfirmationDialogComponent,
    ImageFallbackDirective,
    TruncatePipe,
    CurrencyFormatPipe,
    CommonModule // Re-export CommonModule for convenience
  ]
})
export class SharedModule { }