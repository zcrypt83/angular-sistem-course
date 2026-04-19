import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Course, ScheduleConflict, StudentScheduleEntry, StudentSchedulePreferences } from '../types';
import { authService } from '../services/authService';
import { courseService } from '../services/courseService';

interface DayScheduleGroup {
  day: string;
  entries: StudentScheduleEntry[];
}

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './my-courses.component.html',
  styleUrl: './my-courses.component.css'
})
export class MyCoursesComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private readonly weekDays = [
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
    'Domingo'
  ];

  user = authService.getCurrentUser();
  loading = true;
  searching = false;
  preferencesSaving = false;
  message = '';
  error = '';

  myCourses: Course[] = [];
  availableCourses: Course[] = [];
  scheduleEntries: StudentScheduleEntry[] = [];
  scheduleConflicts: ScheduleConflict[] = [];

  searchQuery = '';
  preferences: StudentSchedulePreferences = {
    preferredMode: 'Todas',
    preferredDays: []
  };

  async ngOnInit(): Promise<void> {
    await this.loadPanelData();
  }

  get filteredAvailableCourses(): Course[] {
    if (!this.searchQuery.trim()) return this.availableCourses;
    const query = this.searchQuery.toLowerCase();

    return this.availableCourses.filter(
      course =>
        course.nombre.toLowerCase().includes(query) ||
        course.profesor.toLowerCase().includes(query) ||
        (course.categoria ?? '').toLowerCase().includes(query)
    );
  }

  get scheduleByDay(): DayScheduleGroup[] {
    return this.weekDays.map(day => ({
      day,
      entries: this.scheduleEntries.filter(entry => entry.dia === day)
    }));
  }

  isPreferredDay(day: string): boolean {
    return this.preferences.preferredDays.includes(day);
  }

  async loadPanelData(): Promise<void> {
    this.loading = true;
    this.error = '';

    try {
      const [preferences, myCourses, availableCourses] = await Promise.all([
        courseService.getStudentSchedulePreferences(),
        courseService.getMyCourses(),
        courseService.getAvailableCoursesForStudent()
      ]);

      this.preferences = preferences;
      this.myCourses = myCourses;
      this.availableCourses = availableCourses;
      await this.refreshScheduleData();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'No se pudo cargar Mis Cursos';
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  async refreshScheduleData(): Promise<void> {
    const [entries, conflicts] = await Promise.all([
      courseService.getStudentScheduleEntries(),
      courseService.getStudentScheduleConflicts()
    ]);

    this.scheduleEntries = entries;
    this.scheduleConflicts = conflicts;
  }

  async enroll(courseId: number): Promise<void> {
    this.error = '';
    this.message = '';
    this.searching = true;

    try {
      await courseService.enrollInCourse(courseId);
      this.message = 'Inscripción realizada correctamente.';
      await this.loadPanelData();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'No se pudo completar la inscripción';
    } finally {
      this.searching = false;
      this.cdr.detectChanges();
    }
  }

  async unenroll(courseId: number): Promise<void> {
    if (!confirm('¿Deseas retirarte de este curso?')) return;

    this.error = '';
    this.message = '';
    this.searching = true;

    try {
      await courseService.unenrollFromCourse(courseId);
      this.message = 'Retiro de curso realizado correctamente.';
      await this.loadPanelData();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'No se pudo completar el retiro';
    } finally {
      this.searching = false;
      this.cdr.detectChanges();
    }
  }

  async updatePreferredMode(mode: StudentSchedulePreferences['preferredMode']): Promise<void> {
    this.preferences.preferredMode = mode;
    await this.persistPreferences();
  }

  async togglePreferredDay(day: string): Promise<void> {
    if (this.preferences.preferredDays.includes(day)) {
      this.preferences.preferredDays = this.preferences.preferredDays.filter(d => d !== day);
    } else {
      this.preferences.preferredDays = [...this.preferences.preferredDays, day];
    }

    await this.persistPreferences();
  }

  private async persistPreferences(): Promise<void> {
    this.preferencesSaving = true;
    this.error = '';

    try {
      this.preferences = await courseService.updateStudentSchedulePreferences(this.preferences);
      await this.refreshScheduleData();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'No se pudo guardar la configuración de horario';
    } finally {
      this.preferencesSaving = false;
      this.cdr.detectChanges();
    }
  }
}
