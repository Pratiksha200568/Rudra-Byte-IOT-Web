import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: '../login/login.css'
})
export class Home {
  private router = inject(Router);
  protected readonly email = auth.currentUser?.email;

  async logout() {
    await signOut(auth);
    this.router.navigate(['/login']);
  }
}