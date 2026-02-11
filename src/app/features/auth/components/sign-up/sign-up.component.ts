import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
// import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {
  signUpForm!: FormGroup;
  isSubmitting = false;
  
  // Track the selected role: 'buyer' or 'seller'
  selectedRole: 'buyer' | 'seller' = 'buyer';

  constructor(
    private fb: FormBuilder,
    // private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.signUpForm = this.fb.group({
      role: ['buyer', Validators.required], // Store role in form
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      termsAccepted: [false, Validators.requiredTrue] // Require checkbox
    }, {
      validators: this.passwordMatchValidator
    });
  }

  // --- Helper Methods ---

  get f() { return this.signUpForm.controls; }

  // Custom validator for matching passwords
  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword && control.get('confirmPassword')?.touched) {
      control.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      return null;
    }
  }

  // --- User Interactions ---

  // Called when clicking the Buy/Sell buttons
  setRole(role: 'buyer' | 'seller'): void {
    this.selectedRole = role;
    this.signUpForm.patchValue({ role: role });
  }

  onSubmit(): void {
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched(); // Show errors if they try to submit empty
      return;
    }

    this.isSubmitting = true;

    // Simulate API call
    console.log('Form Submitted:', this.signUpForm.value);

    // this.authService.register(this.signUpForm.value).subscribe({
    //   next: (res) => {
    //     this.router.navigate(['/auth/sign-in']);
    //   },
    //   error: (err) => {
    //     console.error('Registration failed', err);
    //     this.isSubmitting = false;
    //   }
    // });
  }

  loginWithSocial(provider: 'google' | 'apple'): void {
    console.log(`Logging in with ${provider}...`);
    // Add social auth logic here later
  }
}