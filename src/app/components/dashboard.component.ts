import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Course, User } from '../types';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';
import { userService } from '../services/userService';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  user = authService.getCurrentUser();
  courses: Course[] = [];
  profesores: User[] = [];
  upcomingCourses: Course[] = [];
  priorityCourses: Course[] = [];
  loading = true;

  stats = {
    totalCursos: 0,
    totalUsuarios: 0,
    totalEstudiantes: 0,
    totalProfesores: 0
  };

  async ngOnInit(): Promise<void> {
    await this.loadDashboardData();
  }

  async loadDashboardData(): Promise<void> {
    try {
      const coursesData = await courseService.getAllCourses();
      this.courses = coursesData.slice(0, 5);
      this.upcomingCourses = [...coursesData]
        .sort((a, b) => (a.fechaInicio ?? '').localeCompare(b.fechaInicio ?? ''))
        .slice(0, 4);
      this.priorityCourses = [...coursesData]
        .sort((a, b) => b.estudiantes - a.estudiantes)
        .slice(0, 3);

      this.profesores = await userService.getUsersByRole('profesor');

      if (this.user?.rol === 'admin') {
        const userStats = await userService.getUserStats();
        this.stats = {
          totalCursos: coursesData.length,
          totalUsuarios: userStats.total,
          totalEstudiantes: userStats.byRole.estudiante,
          totalProfesores: userStats.byRole.profesor
        };
      } else {
        this.stats = {
          totalCursos: coursesData.length,
          totalUsuarios: 0,
          totalEstudiantes: 0,
          totalProfesores: 0
        };
      }
    } catch (error) {
      console.error('Error loading dashboard', error);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  getProfesorEspecialidades(nombreProfesor: string): string[] {
    const profesor = this.profesores.find(
      p =>
        p.nombre.toLowerCase().includes(nombreProfesor.toLowerCase()) ||
        nombreProfesor.toLowerCase().includes(p.nombre.toLowerCase())
    );
    return profesor?.especialidad ?? [];
  }

  getCourseProgress(course: Course, index: number): number {
    const base = Math.min(92, Math.max(24, 28 + course.estudiantes / 2));
    const variation = (index * 7) % 11;
    return Math.min(96, Math.round(base + variation));
  }

  getKpiCaption(type: 'courses' | 'users' | 'teachers' | 'students'): string {
    switch (type) {
      case 'courses':
        return 'Portafolio académico activo';
      case 'users':
        return 'Comunidad total registrada';
      case 'teachers':
        return 'Equipo docente operativo';
      case 'students':
        return 'Matrícula en plataforma';
      default:
        return '';
    }
  }
}
