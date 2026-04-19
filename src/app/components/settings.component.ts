import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { authService } from '../services/authService';

interface Permission {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
}

interface RolePermissions {
  admin: string[];
  profesor: string[];
  estudiante: string[];
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  currentUser = authService.getCurrentUser();
  loading = false;
  selectedRole: 'admin' | 'profesor' | 'estudiante' = 'profesor';
  message: { type: 'success' | 'error'; text: string } | null = null;
  darkMode = localStorage.getItem('theme') === 'dark';

  availablePermissions: Permission[] = [
    { id: 'courses.view', nombre: 'Ver Cursos', descripcion: 'Permite ver la lista de cursos', categoria: 'Cursos' },
    { id: 'courses.create', nombre: 'Crear Cursos', descripcion: 'Permite crear nuevos cursos', categoria: 'Cursos' },
    { id: 'courses.edit', nombre: 'Editar Cursos', descripcion: 'Permite editar cursos existentes', categoria: 'Cursos' },
    { id: 'courses.delete', nombre: 'Eliminar Cursos', descripcion: 'Permite eliminar cursos', categoria: 'Cursos' },
    { id: 'users.view', nombre: 'Ver Usuarios', descripcion: 'Permite ver la lista de usuarios', categoria: 'Usuarios' },
    { id: 'users.create', nombre: 'Crear Usuarios', descripcion: 'Permite crear nuevos usuarios', categoria: 'Usuarios' },
    { id: 'users.edit', nombre: 'Editar Usuarios', descripcion: 'Permite editar usuarios', categoria: 'Usuarios' },
    { id: 'users.delete', nombre: 'Eliminar Usuarios', descripcion: 'Permite eliminar usuarios', categoria: 'Usuarios' },
    { id: 'grades.view', nombre: 'Ver Calificaciones', descripcion: 'Permite ver calificaciones', categoria: 'Calificaciones' },
    { id: 'grades.edit', nombre: 'Editar Calificaciones', descripcion: 'Permite modificar calificaciones', categoria: 'Calificaciones' },
    { id: 'system.settings', nombre: 'Configuración del Sistema', descripcion: 'Permite modificar ajustes globales', categoria: 'Sistema' }
  ];

  rolePermissions: RolePermissions = {
    admin: this.availablePermissions.map(p => p.id),
    profesor: ['courses.view', 'courses.edit', 'grades.view', 'grades.edit'],
    estudiante: ['courses.view', 'grades.view']
  };

  systemSettings = {
    allowSelfRegistration: true,
    requireEmailVerification: false,
    enableNotifications: true,
    allowPublicCourses: false,
    maxUploadSize: 10,
    sessionTimeout: 480,
    enableAuditLog: true,
    maintenanceMode: false
  };

  get groupedPermissions(): Record<string, Permission[]> {
    return this.availablePermissions.reduce((acc, permission) => {
      if (!acc[permission.categoria]) {
        acc[permission.categoria] = [];
      }
      acc[permission.categoria].push(permission);
      return acc;
    }, {} as Record<string, Permission[]>);
  }

  hasPermission(permission: string): boolean {
    return this.rolePermissions[this.selectedRole].includes(permission);
  }

  togglePermission(permission: string): void {
    const current = this.rolePermissions[this.selectedRole];
    this.rolePermissions = {
      ...this.rolePermissions,
      [this.selectedRole]: current.includes(permission)
        ? current.filter(p => p !== permission)
        : [...current, permission]
    };
  }

  async handleSavePermissions(): Promise<void> {
    this.loading = true;
    this.message = null;

    try {
      await new Promise(resolve => setTimeout(resolve, 700));
      this.message = { type: 'success', text: 'Permisos guardados exitosamente' };
    } catch {
      this.message = { type: 'error', text: 'Error al guardar permisos' };
    } finally {
      this.loading = false;
    }
  }

  async handleSaveSettings(): Promise<void> {
    this.loading = true;
    this.message = null;

    try {
      await new Promise(resolve => setTimeout(resolve, 700));
      this.message = { type: 'success', text: 'Configuración guardada exitosamente' };
    } catch {
      this.message = { type: 'error', text: 'Error al guardar configuración' };
    } finally {
      this.loading = false;
    }
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;

    if (this.darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }
}
