import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase';

@Component({
  selector: 'app-forgot-password',
  imports: [RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: '../login/login.css'
})
export class ForgotPassword {
  protected readonly message = signal('');

  async onSubmit(event: Event, email: string) {
    event.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      this.message.set('If this email is registered, a reset link has been sent.');
    } catch {
      this.message.set('Could not send the link. Please try again.');
    }
  }
}