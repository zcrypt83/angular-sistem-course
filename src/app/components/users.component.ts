import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User, UserRole } from '../types';
import { userService } from '../services/userService';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  users: User[] = [];
  loading = true;
  showModal = false;
  editingUser: User | null = null;
  searchQuery = '';
  especialidadInput = '';
  error = '';

  formData: {
    nombre: string;
    email: string;
    password: string;
    rol: UserRole;
    especialidad: string[];
  } = {
    nombre: '',
    email: '',
    password: '',
    rol: 'estudiante',
    especialidad: []
  };

  async ngOnInit(): Promise<void> {
    await this.loadUsers();
  }

  async loadUsers(): Promise<void> {
    try {
      this.users = await userService.getAllUsers();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al cargar usuarios';
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  async handleSearch(): Promise<void> {
    if (!this.searchQuery.trim()) {
      await this.loadUsers();
      return;
    }

    try {
      this.users = await userService.searchUsers(this.searchQuery);
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error en la búsqueda';
    } finally {
      this.cdr.detectChanges();
    }
  }

  openCreateModal(): void {
    this.editingUser = null;
    this.formData = {
      nombre: '',
      email: '',
      password: '',
      rol: 'estudiante',
      especialidad: []
    };
    this.especialidadInput = '';
    this.error = '';
    this.showModal = true;
  }

  openEditModal(user: User): void {
    this.editingUser = user;
    this.formData = {
      nombre: user.nombre,
      email: user.email,
      password: '',
      rol: user.rol,
      especialidad: user.especialidad ?? []
    };
    this.especialidadInput = '';
    this.error = '';
    this.showModal = true;
  }

  addEspecialidad(): void {
    const value = this.especialidadInput.trim();
    if (!value) return;
    if (this.formData.especialidad.includes(value)) return;
    this.formData.especialidad = [...this.formData.especialidad, value];
    this.especialidadInput = '';
  }

  removeEspecialidad(index: number): void {
    this.formData.especialidad = this.formData.especialidad.filter((_, i) => i !== index);
  }

  async handleSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.error = '';

    try {
      if (this.editingUser) {
        const updateData: Partial<User> = {
          nombre: this.formData.nombre,
          email: this.formData.email,
          rol: this.formData.rol,
          especialidad: this.formData.rol === 'profesor' ? this.formData.especialidad : undefined
        };
        if (this.formData.password) {
          updateData.password = this.formData.password;
        }
        await userService.updateUser(this.editingUser.id, updateData);
      } else {
        await userService.createUser({
          ...this.formData,
          especialidad: this.formData.rol === 'profesor' ? this.formData.especialidad : undefined,
          fechaRegistro: new Date().toISOString().split('T')[0]
        });
      }

      this.showModal = false;
      await this.loadUsers();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al guardar usuario';
    } finally {
      this.cdr.detectChanges();
    }
  }

  async handleDelete(id: number): Promise<void> {
    if (!confirm('¿Está seguro de eliminar este usuario?')) return;

    try {
      await userService.deleteUser(id);
      await this.loadUsers();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al eliminar usuario';
    } finally {
      this.cdr.detectChanges();
    }
  }
}
