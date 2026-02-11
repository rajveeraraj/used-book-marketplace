import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent implements OnInit {
  loginForm!: FormGroup;
  isSubmitting = false;
  showPassword = false; // State for toggling password visibility

  constructor(
    private fb: FormBuilder,
    // private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }

  // Helper for easy access to form fields in HTML
  get f() { return this.loginForm.controls; }

  // Toggle password eye icon
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    // Simulate API call
    console.log('Login Data:', this.loginForm.value);
    
    // this.authService.login(this.loginForm.value).subscribe({
    //   next: (res) => {
    //     this.router.navigate(['/home']);
    //   },
    //   error: (err) => {
    //     console.error('Login error', err);
    //     this.isSubmitting = false;
    //   }
    // });
  }
}