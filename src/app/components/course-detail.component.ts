import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Course, User } from '../types';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';
import { userService } from '../services/userService';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css'
})
export class CourseDetailComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  user = authService.getCurrentUser();
  course: Course | null = null;
  profesor: User | null = null;
  loading = true;
  enrollmentLoading = false;
  error = '';
  message = '';

  get canEdit(): boolean {
    return this.user?.rol === 'admin' || this.user?.rol === 'profesor';
  }

  get isStudent(): boolean {
    return this.user?.rol === 'estudiante';
  }

  isEnrolledInCourse = false;

  get canViewCourseContent(): boolean {
    return !this.isStudent || this.isEnrolledInCourse;
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    await this.loadCourseDetail();
  }

  async loadCourseDetail(): Promise<void> {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      this.error = 'Curso no encontrado';
      this.loading = false;
      this.cdr.detectChanges();
      return;
    }

    try {
      const data = await courseService.getCourseById(Number(idParam));
      if (!data) {
        this.error = 'Curso no encontrado';
        return;
      }

      this.course = data;
      if (this.isStudent) {
        await this.checkEnrollmentStatus();
      }
      await this.loadProfesor(data.profesor);
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al cargar el curso';
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  async loadProfesor(nombreProfesor: string): Promise<void> {
    try {
      const profesores = await userService.getUsersByRole('profesor');
      this.profesor =
        profesores.find(
          p =>
            p.nombre.toLowerCase().includes(nombreProfesor.toLowerCase()) ||
            nombreProfesor.toLowerCase().includes(p.nombre.toLowerCase())
        ) ?? null;
    } catch (err) {
      console.error('Error al cargar profesor', err);
    } finally {
      this.cdr.detectChanges();
    }
  }

  async handleDelete(): Promise<void> {
    if (!this.course || !confirm('¿Está seguro de eliminar este curso?')) return;

    try {
      await courseService.deleteCourse(this.course.id);
      await this.router.navigateByUrl('/cursos');
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error al eliminar curso';
    } finally {
      this.cdr.detectChanges();
    }
  }

  async checkEnrollmentStatus(): Promise<void> {
    if (!this.course || !this.isStudent) return;

    this.isEnrolledInCourse = await courseService.isStudentEnrolledInCourse(this.course.id);
  }

  async handleEnroll(): Promise<void> {
    if (!this.course || !this.isStudent || this.isEnrolledInCourse) return;

    this.enrollmentLoading = true;
    this.error = '';
    this.message = '';

    try {
      await courseService.enrollInCourse(this.course.id);
      this.isEnrolledInCourse = true;
      this.message = 'Inscripción realizada correctamente. Ya puedes ver el contenido del curso.';
      this.course = await courseService.getCourseById(this.course.id);
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'No se pudo completar la inscripción';
    } finally {
      this.enrollmentLoading = false;
      this.cdr.detectChanges();
    }
  }
}
