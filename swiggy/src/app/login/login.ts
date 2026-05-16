import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

   constructor(private router: Router) {}

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    let { email, password } = form.value;

    email = email.trim();
    password = password.trim();

    const signupDataString = sessionStorage.getItem('signupData');

    if (!signupDataString) {
      alert('No signup data found. Please signup first.');
      return;
    }

    const signupData = JSON.parse(signupDataString);

    if (signupData.email === email && signupData.password === password) {
      // Login successful
      sessionStorage.setItem('loggedIn', 'true');
      window.dispatchEvent(new Event('user-logged-in'));
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid email or password');
    }
  }
}
