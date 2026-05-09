import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router'; // 👈 NUEVO

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  role: string = '';

  constructor(
    private authService: AuthService,
    private router: Router // 👈 NUEVO
  ) {}

  ngOnInit(): void {
    this.role = this.authService.getRole();
  }

  // 👇 MÉTODO QUE FALTABA
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

}
