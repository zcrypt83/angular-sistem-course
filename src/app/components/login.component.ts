import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginCredentials } from '../types';
import { authService } from '../services/authService';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  credentials: LoginCredentials = {
    email: '',
    password: ''
  };

  error = '';
  loading = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  async handleSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.error = '';
    this.loading = true;

    try {
      await authService.login(this.credentials);
      await this.router.navigateByUrl('/dashboard', { replaceUrl: true });
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al iniciar sesión';
    } finally {
      this.loading = false;
    }
  }

  fillDemo(role: 'admin' | 'profesor' | 'estudiante'): void {
    const demos: Record<'admin' | 'profesor' | 'estudiante', LoginCredentials> = {
      admin: { email: 'admin@institucion.edu', password: 'admin123' },
      profesor: { email: 'carlos.mendoza@institucion.edu', password: 'profesor123' },
      estudiante: { email: 'juan.perez@estudiante.edu', password: 'estudiante123' }
    };

    this.credentials = demos[role];
  }
}
