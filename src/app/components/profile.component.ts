import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { authService } from '../services/authService';
import { userService } from '../services/userService';
import { User } from '../types';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  currentUser = authService.getCurrentUser();
  isEditing = false;
  loading = false;
  message: { type: 'success' | 'error'; text: string } | null = null;

  formData = {
    nombre: this.currentUser?.nombre ?? '',
    email: this.currentUser?.email ?? '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  async handleSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.message = null;
    this.loading = true;

    try {
      if (!this.currentUser) {
        throw new Error('Usuario no autenticado');
      }

      if (this.formData.newPassword) {
        if (this.formData.newPassword !== this.formData.confirmPassword) {
          throw new Error('Las contraseñas nuevas no coinciden');
        }
        if (this.formData.newPassword.length < 6) {
          throw new Error('La nueva contraseña debe tener al menos 6 caracteres');
        }
      }

      const updatedUser = await userService.updateOwnProfile(this.currentUser.id, {
        nombre: this.formData.nombre,
        email: this.formData.email,
        ...(this.formData.newPassword ? { password: this.formData.newPassword } : {})
      });

      this.currentUser = updatedUser as User;
      this.message = { type: 'success', text: 'Perfil actualizado exitosamente' };
      this.isEditing = false;
      this.formData.currentPassword = '';
      this.formData.newPassword = '';
      this.formData.confirmPassword = '';
    } catch (error) {
      this.message = {
        type: 'error',
        text: error instanceof Error ? error.message : 'Error al actualizar perfil'
      };
    } finally {
      this.loading = false;
    }
  }

  handleCancel(): void {
    this.isEditing = false;
    this.message = null;
    this.formData = {
      nombre: this.currentUser?.nombre ?? '',
      email: this.currentUser?.email ?? '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    };
  }
}
