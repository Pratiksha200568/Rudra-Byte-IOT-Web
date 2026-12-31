import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private router = inject(Router);
  protected readonly showPassword = signal(false);
  protected readonly message = signal('');

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  async onSubmit(event: Event, email: string, password: string) {
    event.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      this.router.navigate(['/home']);
    } catch {
      this.message.set('Wrong email or password.');
    }
  }

  async googleLogin() {
    try {
      await signInWithPopup(auth, googleProvider);
      this.router.navigate(['/home']);
    } catch {
      this.message.set('Google sign-in failed. Try again.');
    }
  }
}