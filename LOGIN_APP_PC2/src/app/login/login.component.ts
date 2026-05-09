import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {

    if (this.loginForm.valid) {

      this.loading = true;

      const { email, password } = this.loginForm.value;

      console.log('Datos ingresados:', email, password);

      this.authService.login(email, password).subscribe({

        next: (success) => {

          console.log('Resultado login:', success);

          if (success) {

            alert('Login correcto');

            this.router.navigate(['/dashboard']);

          } else {

            alert('Credenciales incorrectas');

          }

          this.loading = false;

        },

        error: () => {

          alert('Error del servidor');

          this.loading = false;

        }

      });

    } else {

      console.log('Formulario inválido');

    }

  }

}