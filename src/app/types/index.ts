// Tipos de roles de usuario
export type UserRole = 'admin' | 'profesor' | 'estudiante';

// Interface para Usuario
export interface User {
  id: number;
  nombre: string;
  email: string;
  rol: UserRole;
  password?: string;
  fechaRegistro: string;
  especialidad?: string[]; // Array de especialidades (solo para profesores)
}

// Interface para Lección dentro de un módulo
export interface Lesson {
  id: number;
  titulo: string;
  duracion: string;
  tipo: 'video' | 'lectura' | 'ejercicio' | 'quiz';
  contenido?: string;
}

// Interface para Módulo del curso
export interface CourseModule {
  id: number;
  titulo: string;
  descripcion: string;
  duracion: string;
  lecciones: Lesson[];
}

// Interface para Horario del curso
export interface CourseSchedule {
  dias: string[];
  horaInicio: string;
  horaFin: string;
  modalidad: 'Presencial' | 'Virtual' | 'Híbrido';
  salon?: string;
  enlaceVirtual?: string;
}

// Interface para Curso
export interface Course {
  id: number;
  nombre: string;
  descripcion: string;
  profesor: string;
  duracion: string;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado';
  estudiantes: number;
  imagen?: string;
  modulos?: CourseModule[];
  horario?: CourseSchedule;
  categoria?: string;
  requisitos?: string[];
  objetivos?: string[];
  fechaInicio?: string;
  fechaFin?: string;
}

// Interface para el payload del JWT
export interface JWTPayload {
  userId: number;
  email: string;
  rol: UserRole;
  nombre: string;
  exp: number;
  iat: number;
}

// Interface para respuesta de login
export interface LoginResponse {
  token: string;
  user: User;
}

// Interface para credenciales de login
export interface LoginCredentials {
  email: string;
  password: string;
}

// Interface para estadísticas del dashboard
export interface DashboardStats {
  totalCursos: number;
  totalUsuarios: number;
  totalEstudiantes: number;
  totalProfesores: number;
}

export type PreferredScheduleMode = 'Todas' | 'Presencial' | 'Virtual' | 'Híbrido';

export interface StudentSchedulePreferences {
  preferredMode: PreferredScheduleMode;
  preferredDays: string[];
}

export interface StudentScheduleEntry {
  courseId: number;
  courseName: string;
  profesor: string;
  modalidad: 'Presencial' | 'Virtual' | 'Híbrido';
  dia: string;
  horaInicio: string;
  horaFin: string;
  salon?: string;
  enlaceVirtual?: string;
}

export interface ScheduleConflict {
  dia: string;
  horaInicio: string;
  horaFin: string;
  firstCourseName: string;
  secondCourseName: string;
}
