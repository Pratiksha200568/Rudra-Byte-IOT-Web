import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: '../login/login.css'
})
export class Home {
  private router = inject(Router);
  protected readonly email =  'admin@gmail.com';

  async logout() {
    
    this.router.navigate(['/login']);
  }
}