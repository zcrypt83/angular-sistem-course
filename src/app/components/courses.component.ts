import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Course, User } from '../types';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';
import { userService } from '../services/userService';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  user = authService.getCurrentUser();
  courses: Course[] = [];
  profesores: User[] = [];
  loading = true;
  showModal = false;
  editingCourse: Course | null = null;
  searchQuery = '';
  error = '';

  formData: {
    nombre: string;
    descripcion: string;
    profesor: string;
    duracion: string;
    nivel: 'Básico' | 'Intermedio' | 'Avanzado';
    estudiantes: number;
  } = {
    nombre: '',
    descripcion: '',
    profesor: '',
    duracion: '',
    nivel: 'Básico',
    estudiantes: 0
  };

  get canEdit(): boolean {
    return this.user?.rol === 'admin' || this.user?.rol === 'profesor';
  }

  get totalStudents(): number {
    return this.courses.reduce((acc, c) => acc + c.estudiantes, 0);
  }

  async ngOnInit(): Promise<void> {
    await Promise.all([this.loadCourses(), this.loadProfesores()]);
  }

  async loadProfesores(): Promise<void> {
    try {
      if (this.user?.rol === 'admin') {
        this.profesores = await userService.getUsersByRole('profesor');
      }
    } catch (err) {
      console.error('Error al cargar profesores', err);
    } finally {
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

  async loadCourses(): Promise<void> {
    try {
      this.courses = await courseService.getAllCourses();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al cargar cursos';
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  async handleSearch(): Promise<void> {
    if (!this.searchQuery.trim()) {
      await this.loadCourses();
      return;
    }

    try {
      this.courses = await courseService.searchCourses(this.searchQuery);
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error en la búsqueda';
    } finally {
      this.cdr.detectChanges();
    }
  }

  openCreateModal(): void {
    this.editingCourse = null;
    this.formData = {
      nombre: '',
      descripcion: '',
      profesor: this.user?.nombre ?? '',
      duracion: '',
      nivel: 'Básico',
      estudiantes: 0
    };
    this.error = '';
    this.showModal = true;
  }

  openEditModal(course: Course): void {
    this.editingCourse = course;
    this.formData = {
      nombre: course.nombre,
      descripcion: course.descripcion,
      profesor: course.profesor,
      duracion: course.duracion,
      nivel: course.nivel,
      estudiantes: course.estudiantes
    };
    this.error = '';
    this.showModal = true;
  }

  async handleSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.error = '';

    try {
      if (this.editingCourse) {
        await courseService.updateCourse(this.editingCourse.id, this.formData);
      } else {
        await courseService.createCourse(this.formData);
      }
      this.showModal = false;
      await this.loadCourses();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al guardar curso';
    } finally {
      this.cdr.detectChanges();
    }
  }

  async handleDelete(id: number): Promise<void> {
    if (!confirm('¿Está seguro de eliminar este curso?')) return;

    try {
      await courseService.deleteCourse(id);
      await this.loadCourses();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al eliminar curso';
    } finally {
      this.cdr.detectChanges();
    }
  }

  getCourseMode(course: Course): string {
    return course.horario?.modalidad ?? 'Virtual';
  }

  getDemandTag(course: Course): 'Alta' | 'Media' | 'Nueva' {
    if (course.estudiantes >= 60) return 'Alta';
    if (course.estudiantes >= 30) return 'Media';
    return 'Nueva';
  }

  getCourseProgress(course: Course, index: number): number {
    const base = Math.min(90, Math.max(15, 20 + course.estudiantes / 2.8));
    const variation = (index * 5) % 12;
    return Math.min(95, Math.round(base + variation));
  }
}
