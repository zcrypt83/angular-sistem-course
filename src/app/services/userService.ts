import { User, UserRole } from '../types';
import { getNextUserId, mockUsers } from './mockData';
import { authService } from './authService';

class UserService {
  private users: User[] = [...mockUsers];

  private async simulateNetworkDelay(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  private ensureAuthenticated(): void {
    if (!authService.isAuthenticated()) {
      throw new Error('No autenticado. Por favor inicie sesión.');
    }
  }

  private ensureAdminRole(): void {
    if (!authService.hasRole('admin')) {
      throw new Error('No tiene permisos de administrador');
    }
  }

  async getAllUsers(): Promise<User[]> {
    this.ensureAuthenticated();
    this.ensureAdminRole();
    await this.simulateNetworkDelay();
    return this.users.map(({ password, ...user }) => user);
  }

  async getUserById(id: number): Promise<User | null> {
    this.ensureAuthenticated();
    this.ensureAdminRole();
    await this.simulateNetworkDelay();

    const user = this.users.find(u => u.id === id);
    if (!user) return null;

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async createUser(userData: Omit<User, 'id'>): Promise<User> {
    this.ensureAuthenticated();
    this.ensureAdminRole();
    await this.simulateNetworkDelay();

    if (this.users.some(u => u.email === userData.email)) {
      throw new Error('El email ya está registrado');
    }

    const newUser: User = {
      ...userData,
      id: getNextUserId(),
      fechaRegistro: new Date().toISOString().split('T')[0]
    };

    this.users.push(newUser);
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User> {
    this.ensureAuthenticated();
    this.ensureAdminRole();
    await this.simulateNetworkDelay();

    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) {
      throw new Error('Usuario no encontrado');
    }

    if (userData.email && userData.email !== this.users[index].email) {
      if (this.users.some(u => u.email === userData.email)) {
        throw new Error('El email ya está registrado');
      }
    }

    this.users[index] = {
      ...this.users[index],
      ...userData,
      id
    };

    const { password, ...userWithoutPassword } = this.users[index];
    return userWithoutPassword;
  }

  async deleteUser(id: number): Promise<void> {
    this.ensureAuthenticated();
    this.ensureAdminRole();
    await this.simulateNetworkDelay();

    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) {
      throw new Error('Usuario no encontrado');
    }

    const currentUser = authService.getCurrentUser();
    if (currentUser?.id === id) {
      throw new Error('No puede eliminar su propia cuenta mientras está activa');
    }

    this.users.splice(index, 1);
  }

  async getUserStats(): Promise<{ total: number; byRole: Record<UserRole, number> }> {
    this.ensureAuthenticated();
    await this.simulateNetworkDelay();

    return {
      total: this.users.length,
      byRole: {
        admin: this.users.filter(u => u.rol === 'admin').length,
        profesor: this.users.filter(u => u.rol === 'profesor').length,
        estudiante: this.users.filter(u => u.rol === 'estudiante').length
      }
    };
  }

  async searchUsers(query: string): Promise<User[]> {
    this.ensureAuthenticated();
    this.ensureAdminRole();
    await this.simulateNetworkDelay();

    const lowerQuery = query.toLowerCase();
    return this.users
      .filter(
        u =>
          u.nombre.toLowerCase().includes(lowerQuery) ||
          u.email.toLowerCase().includes(lowerQuery)
      )
      .map(({ password, ...user }) => user);
  }

  async getUsersByRole(rol: UserRole): Promise<User[]> {
    this.ensureAuthenticated();
    await this.simulateNetworkDelay();

    return this.users
      .filter(u => u.rol === rol)
      .map(({ password, ...user }) => user)
      .sort((a, b) => a.nombre.localeCompare(b.nombre));
  }

  async updateOwnProfile(userId: number, userData: Partial<User>): Promise<User> {
    this.ensureAuthenticated();
    await this.simulateNetworkDelay();

    const currentUser = authService.getCurrentUser();
    if (currentUser?.id !== userId) {
      throw new Error('Solo puedes actualizar tu propio perfil');
    }

    const index = this.users.findIndex(u => u.id === userId);
    if (index === -1) {
      throw new Error('Usuario no encontrado');
    }

    if (userData.email && userData.email !== this.users[index].email) {
      if (this.users.some(u => u.email === userData.email)) {
        throw new Error('El email ya está registrado');
      }
    }

    const { rol, ...allowedData } = userData;

    this.users[index] = {
      ...this.users[index],
      ...allowedData,
      id: userId,
      rol: this.users[index].rol
    };

    localStorage.setItem('auth_user', JSON.stringify(this.users[index]));

    const { password, ...userWithoutPassword } = this.users[index];
    return userWithoutPassword;
  }
}

export const userService = new UserService();
