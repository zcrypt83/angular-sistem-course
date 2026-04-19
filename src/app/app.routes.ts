import { Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { LayoutComponent } from './components/layout.component';
import { DashboardComponent } from './components/dashboard.component';
import { CoursesComponent } from './components/courses.component';
import { CourseDetailComponent } from './components/course-detail.component';
import { ProfileComponent } from './components/profile.component';
import { SettingsComponent } from './components/settings.component';
import { UsersComponent } from './components/users.component';
import { MyCoursesComponent } from './components/my-courses.component';
import { NotFoundComponent } from './components/not-found.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      {
        path: 'cursos',
        component: CoursesComponent
      },
      {
        path: 'cursos/:id',
        component: CourseDetailComponent
      },
      {
        path: 'mis-cursos',
        component: MyCoursesComponent,
        canActivate: [roleGuard],
        data: { roles: ['estudiante'] }
      },
      {
        path: 'perfil',
        component: ProfileComponent
      },
      {
        path: 'configuracion',
        component: SettingsComponent,
        canActivate: [roleGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'usuarios',
        component: UsersComponent,
        canActivate: [roleGuard],
        data: { roles: ['admin'] }
      }
    ]
  },
  {
    path: '**',
    component: NotFoundComponent
  }
];
