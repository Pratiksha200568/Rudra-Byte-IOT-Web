import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

@Component({
  selector: 'app-register',
  imports: [RouterLink],
  templateUrl: './register.html',
  styleUrl: '../login/login.css'
})
export class Register {
  private router = inject(Router);
  protected readonly message = signal('');

  async onSubmit(event: Event, email: string, password: string) {
    event.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      this.router.navigate(['/home']);
    } catch {
      this.message.set('Could not register. Use a new email and at least 6 characters.');
    }
  }
}