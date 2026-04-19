import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { authService } from '../services/authService';
import { User, UserRole } from '../types';

interface NavItem {
  path: string;
  label: string;
  code: string;
  roles: UserRole[];
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  user: User | null = authService.getCurrentUser();
  sidebarOpen = false;

  navItems: NavItem[] = [
    { path: '/dashboard', label: 'Dashboard', code: 'DB', roles: ['admin', 'profesor', 'estudiante'] },
    { path: '/cursos', label: 'Catálogo de Cursos', code: 'CR', roles: ['admin', 'profesor', 'estudiante'] },
    { path: '/mis-cursos', label: 'Mis Cursos', code: 'MC', roles: ['estudiante'] },
    { path: '/perfil', label: 'Mi Cuenta', code: 'PF', roles: ['admin', 'profesor', 'estudiante'] },
    { path: '/configuracion', label: 'Configuración', code: 'CF', roles: ['admin'] },
    { path: '/usuarios', label: 'Gestión de Usuarios', code: 'US', roles: ['admin'] }
  ];

  constructor(private router: Router) {}

  get visibleNavItems(): NavItem[] {
    if (!this.user) return [];
    return this.navItems.filter(item => item.roles.includes(this.user!.rol));
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar(): void {
    this.sidebarOpen = false;
  }

  async handleLogout(): Promise<void> {
    authService.logout();
    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
