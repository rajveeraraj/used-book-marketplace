import { Routes } from '@angular/router';
// import { AuthGuard } from './core/guards/auth.guard'; // Ensure this guard exists

export const routes: Routes = [
  // 1. Default Route: Redirect empty URL to home
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  // 2. Feature Modules (Lazy Loaded)
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'books',
    loadChildren: () => import('./features/books/books.module').then(m => m.BooksModule),
    // canActivate: [AuthGuard] // Protects this route
  },
  {
    path: 'profile',
    loadChildren: () => import('./features/profile/profile.module').then(m => m.ProfileModule),
    // canActivate: [AuthGuard] // Protects this route
  },
  {
    path: 'messages',
    loadChildren: () => import('./features/messages/messages.module').then(m => m.MessagesModule),
    // canActivate: [AuthGuard] // Protects this route
  },

  // 3. Fallback Route: Redirects unknown URLs back to home
  {
    path: '**',
    redirectTo: 'home'
  }
];