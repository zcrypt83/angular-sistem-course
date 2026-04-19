import {
  Course,
  PreferredScheduleMode,
  ScheduleConflict,
  StudentScheduleEntry,
  StudentSchedulePreferences
} from '../types';
import { allCourses, getNextCourseId } from './mockData';
import { authService } from './authService';

class CourseService {
  private courses: Course[] = [...allCourses];
  private readonly enrollmentKey = 'student_enrollments';
  private readonly schedulePreferencesKey = 'student_schedule_preferences';
  private readonly dayOrder = [
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
    'Domingo'
  ];

  private async simulateNetworkDelay(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  private ensureAuthenticated(): void {
    if (!authService.isAuthenticated()) {
      throw new Error('No autenticado. Por favor inicie sesión.');
    }
  }

  private ensureStudentRole(): void {
    if (!authService.hasRole('estudiante')) {
      throw new Error('Esta operación es solo para estudiantes');
    }
  }

  private getCurrentStudentId(): number {
    this.ensureAuthenticated();
    this.ensureStudentRole();

    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      throw new Error('Usuario no encontrado');
    }

    return currentUser.id;
  }

  private getEnrollmentsMap(): Record<string, number[]> {
    const raw = localStorage.getItem(this.enrollmentKey);
    if (!raw) return {};

    try {
      return JSON.parse(raw) as Record<string, number[]>;
    } catch {
      return {};
    }
  }

  private saveEnrollmentsMap(map: Record<string, number[]>): void {
    localStorage.setItem(this.enrollmentKey, JSON.stringify(map));
  }

  private getSchedulePreferencesMap(): Record<string, StudentSchedulePreferences> {
    const raw = localStorage.getItem(this.schedulePreferencesKey);
    if (!raw) return {};

    try {
      return JSON.parse(raw) as Record<string, StudentSchedulePreferences>;
    } catch {
      return {};
    }
  }

  private saveSchedulePreferencesMap(map: Record<string, StudentSchedulePreferences>): void {
    localStorage.setItem(this.schedulePreferencesKey, JSON.stringify(map));
  }

  private getDefaultSchedulePreferences(): StudentSchedulePreferences {
    return {
      preferredMode: 'Todas',
      preferredDays: []
    };
  }

  private parseTimeToMinutes(time: string): number {
    const [hh, mm] = time.split(':').map(Number);
    return hh * 60 + mm;
  }

  private filterCoursesByRole(courses: Course[]): Course[] {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) return [];

    if (currentUser.rol === 'admin' || currentUser.rol === 'estudiante') {
      return courses;
    }

    if (currentUser.rol === 'profesor') {
      return courses.filter(course => {
        const profesorNombre = course.profesor.toLowerCase();
        const usuarioNombre = currentUser.nombre.toLowerCase();
        return (
          profesorNombre.includes(usuarioNombre) ||
          usuarioNombre.includes(profesorNombre.split(' ')[0])
        );
      });
    }

    return [];
  }

  async getAllCourses(): Promise<Course[]> {
    this.ensureAuthenticated();
    await this.simulateNetworkDelay();
    return [...this.filterCoursesByRole(this.courses)];
  }

  async getCourseById(id: number): Promise<Course | null> {
    this.ensureAuthenticated();
    await this.simulateNetworkDelay();
    return this.courses.find(c => c.id === id) ?? null;
  }

  async createCourse(courseData: Omit<Course, 'id'>): Promise<Course> {
    this.ensureAuthenticated();
    if (!authService.hasAnyRole(['admin', 'profesor'])) {
      throw new Error('No tiene permisos para crear cursos');
    }
    await this.simulateNetworkDelay();

    const newCourse: Course = {
      ...courseData,
      id: getNextCourseId()
    };

    this.courses.push(newCourse);
    return newCourse;
  }

  async updateCourse(id: number, courseData: Partial<Course>): Promise<Course> {
    this.ensureAuthenticated();
    if (!authService.hasAnyRole(['admin', 'profesor'])) {
      throw new Error('No tiene permisos para actualizar cursos');
    }
    await this.simulateNetworkDelay();

    const index = this.courses.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Curso no encontrado');
    }

    this.courses[index] = {
      ...this.courses[index],
      ...courseData,
      id
    };

    return this.courses[index];
  }

  async deleteCourse(id: number): Promise<void> {
    this.ensureAuthenticated();
    if (!authService.hasRole('admin')) {
      throw new Error('No tiene permisos para eliminar cursos');
    }
    await this.simulateNetworkDelay();

    const index = this.courses.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Curso no encontrado');
    }

    this.courses.splice(index, 1);
  }

  async searchCourses(query: string): Promise<Course[]> {
    this.ensureAuthenticated();
    await this.simulateNetworkDelay();

    const lowerQuery = query.toLowerCase();
    const searchResults = this.courses.filter(
      c =>
        c.nombre.toLowerCase().includes(lowerQuery) ||
        c.profesor.toLowerCase().includes(lowerQuery) ||
        c.descripcion.toLowerCase().includes(lowerQuery)
    );

    return this.filterCoursesByRole(searchResults);
  }

  async getEnrolledCourseIds(): Promise<number[]> {
    const studentId = this.getCurrentStudentId();
    await this.simulateNetworkDelay();

    const enrollmentMap = this.getEnrollmentsMap();
    const ids = enrollmentMap[String(studentId)] ?? [];
    return [...new Set(ids)];
  }

  async getMyCourses(): Promise<Course[]> {
    const enrolledCourseIds = await this.getEnrolledCourseIds();
    const studentCourses = this.courses.filter(course => enrolledCourseIds.includes(course.id));
    return [...studentCourses];
  }

  async getAvailableCoursesForStudent(): Promise<Course[]> {
    const studentId = this.getCurrentStudentId();
    await this.simulateNetworkDelay();

    const enrollmentMap = this.getEnrollmentsMap();
    const enrolledCourseIds = new Set(enrollmentMap[String(studentId)] ?? []);

    return this.courses.filter(course => !enrolledCourseIds.has(course.id));
  }

  async enrollInCourse(courseId: number): Promise<void> {
    const studentId = this.getCurrentStudentId();
    await this.simulateNetworkDelay();

    const course = this.courses.find(c => c.id === courseId);
    if (!course) {
      throw new Error('Curso no encontrado');
    }

    const enrollmentMap = this.getEnrollmentsMap();
    const key = String(studentId);
    const currentEnrollments = new Set(enrollmentMap[key] ?? []);

    if (currentEnrollments.has(courseId)) {
      throw new Error('Ya estás inscrito en este curso');
    }

    currentEnrollments.add(courseId);
    enrollmentMap[key] = [...currentEnrollments];
    this.saveEnrollmentsMap(enrollmentMap);

    course.estudiantes += 1;
  }

  async unenrollFromCourse(courseId: number): Promise<void> {
    const studentId = this.getCurrentStudentId();
    await this.simulateNetworkDelay();

    const enrollmentMap = this.getEnrollmentsMap();
    const key = String(studentId);
    const currentEnrollments = new Set(enrollmentMap[key] ?? []);

    if (!currentEnrollments.has(courseId)) {
      throw new Error('No estás inscrito en este curso');
    }

    currentEnrollments.delete(courseId);
    enrollmentMap[key] = [...currentEnrollments];
    this.saveEnrollmentsMap(enrollmentMap);

    const course = this.courses.find(c => c.id === courseId);
    if (course) {
      course.estudiantes = Math.max(0, course.estudiantes - 1);
    }
  }

  async isStudentEnrolledInCourse(courseId: number): Promise<boolean> {
    const enrolledCourseIds = await this.getEnrolledCourseIds();
    return enrolledCourseIds.includes(courseId);
  }

  async getStudentSchedulePreferences(): Promise<StudentSchedulePreferences> {
    const studentId = this.getCurrentStudentId();
    await this.simulateNetworkDelay();

    const preferenceMap = this.getSchedulePreferencesMap();
    return preferenceMap[String(studentId)] ?? this.getDefaultSchedulePreferences();
  }

  async updateStudentSchedulePreferences(
    partialPreferences: Partial<StudentSchedulePreferences>
  ): Promise<StudentSchedulePreferences> {
    const studentId = this.getCurrentStudentId();
    await this.simulateNetworkDelay();

    const preferenceMap = this.getSchedulePreferencesMap();
    const current = preferenceMap[String(studentId)] ?? this.getDefaultSchedulePreferences();

    const normalizedMode: PreferredScheduleMode =
      partialPreferences.preferredMode ?? current.preferredMode;
    const normalizedDays = [...new Set(partialPreferences.preferredDays ?? current.preferredDays)];

    const next: StudentSchedulePreferences = {
      preferredMode: normalizedMode,
      preferredDays: normalizedDays
    };

    preferenceMap[String(studentId)] = next;
    this.saveSchedulePreferencesMap(preferenceMap);
    return next;
  }

  async getStudentScheduleEntries(): Promise<StudentScheduleEntry[]> {
    const preferences = await this.getStudentSchedulePreferences();
    const myCourses = await this.getMyCourses();

    const entries: StudentScheduleEntry[] = [];

    for (const course of myCourses) {
      if (!course.horario) continue;

      if (
        preferences.preferredMode !== 'Todas' &&
        course.horario.modalidad !== preferences.preferredMode
      ) {
        continue;
      }

      const days =
        preferences.preferredDays.length > 0
          ? course.horario.dias.filter(day => preferences.preferredDays.includes(day))
          : course.horario.dias;

      for (const day of days) {
        entries.push({
          courseId: course.id,
          courseName: course.nombre,
          profesor: course.profesor,
          modalidad: course.horario.modalidad,
          dia: day,
          horaInicio: course.horario.horaInicio,
          horaFin: course.horario.horaFin,
          salon: course.horario.salon,
          enlaceVirtual: course.horario.enlaceVirtual
        });
      }
    }

    return entries.sort((a, b) => {
      const dayDiff = this.dayOrder.indexOf(a.dia) - this.dayOrder.indexOf(b.dia);
      if (dayDiff !== 0) return dayDiff;
      return this.parseTimeToMinutes(a.horaInicio) - this.parseTimeToMinutes(b.horaInicio);
    });
  }

  async getStudentScheduleConflicts(): Promise<ScheduleConflict[]> {
    const entries = await this.getStudentScheduleEntries();
    const conflicts: ScheduleConflict[] = [];

    for (let i = 0; i < entries.length; i += 1) {
      for (let j = i + 1; j < entries.length; j += 1) {
        const first = entries[i];
        const second = entries[j];

        if (first.dia !== second.dia) continue;

        const firstStart = this.parseTimeToMinutes(first.horaInicio);
        const firstEnd = this.parseTimeToMinutes(first.horaFin);
        const secondStart = this.parseTimeToMinutes(second.horaInicio);
        const secondEnd = this.parseTimeToMinutes(second.horaFin);

        const overlaps = firstStart < secondEnd && secondStart < firstEnd;
        if (!overlaps) continue;

        conflicts.push({
          dia: first.dia,
          horaInicio: `${first.horaInicio} / ${second.horaInicio}`,
          horaFin: `${first.horaFin} / ${second.horaFin}`,
          firstCourseName: first.courseName,
          secondCourseName: second.courseName
        });
      }
    }

    return conflicts;
  }
}

export const courseService = new CourseService();
