import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  showPassword = false;
  message = '';

  constructor(private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login(email: string, password: string) {
    if (email === 'admin@gmail.com' && password === '123456') {
      this.router.navigate(['/home']);
    } else {
      this.message = 'Wrong email or password';
    }
  }
}