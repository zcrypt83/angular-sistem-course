# Sistema de Gestión de Cursos con Angular

Aplicación web desarrollada con Angular para administrar un catálogo académico, gestionar accesos por rol y simular la experiencia de una plataforma educativa moderna. El proyecto está orientado a mostrar una arquitectura frontend organizada, navegación protegida y manejo de datos con servicios y datos mock.

## Descripción general

Este sistema permite trabajar con distintos tipos de usuarios dentro de una misma interfaz:

- `Administrador`: puede acceder a configuración y gestión de usuarios.
- `Profesor`: puede visualizar la plataforma y consultar la información académica disponible.
- `Estudiante`: puede explorar cursos, ver detalles y revisar sus cursos asignados.

La aplicación utiliza autenticación simulada con almacenamiento en `localStorage`, rutas protegidas mediante guards y un conjunto amplio de datos de prueba para usuarios, cursos, módulos, horarios, objetivos y requisitos.

## Funcionalidades principales

- Inicio de sesión con credenciales demo por rol.
- Protección de rutas mediante `authGuard`.
- Restricción de vistas según rol mediante `roleGuard`.
- Dashboard principal con navegación interna.
- Listado de cursos disponibles.
- Vista de detalle por curso.
- Sección de cursos del estudiante.
- Perfil de usuario.
- Configuración para administradores.
- Gestión de usuarios para administradores.
- Página `404` para rutas no encontradas.
- Persistencia básica de sesión y preferencias en `localStorage`.

## Tecnologías utilizadas

- Angular `21.2.x`
- TypeScript
- Angular Router
- Angular Forms
- RxJS
- Vitest para pruebas
- npm como gestor de paquetes

## Arquitectura del proyecto

El proyecto sigue una estructura simple y clara basada en componentes, servicios, guards y tipos:

```text
src/
  app/
    components/   -> pantallas y componentes principales
    guards/       -> protección y control de acceso por rol
    services/     -> autenticación, cursos, usuarios y datos mock
    types/        -> interfaces y tipos compartidos
```

## Credenciales de prueba

Puedes ingresar rápidamente con cualquiera de estos usuarios demo:

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | `admin@institucion.edu` | `admin123` |
| Profesor | `carlos.mendoza@institucion.edu` | `profesor123` |
| Estudiante | `juan.perez@estudiante.edu` | `estudiante123` |

## Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- Node.js
- npm
- Angular CLI

Si no tienes Angular CLI instalado globalmente, puedes hacerlo con:

```bash
npm install -g @angular/cli
```

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/zcrypt83/angular-sistem-course.git
```

2. Ingresa a la carpeta del proyecto:

```bash
cd angular-sistem-course
```

3. Instala las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

Para iniciar el servidor local:

```bash
npm start
```

O también:

```bash
ng serve
```

Luego abre tu navegador en:

```text
http://localhost:4200/
```

La aplicación se recargará automáticamente cuando hagas cambios en el código fuente.

## Scripts disponibles

- `npm start`: inicia la aplicación en modo desarrollo.
- `npm run build`: genera la compilación del proyecto.
- `npm run watch`: compila en modo observación para desarrollo.
- `npm test`: ejecuta las pruebas configuradas.

## Compilación para producción

Para generar la versión compilada:

```bash
npm run build
```

Los archivos resultantes se almacenan en la carpeta `dist/`.

## Pruebas

Para ejecutar las pruebas unitarias:

```bash
npm test
```

## Comportamiento actual del sistema

- La autenticación es simulada; no existe una API real conectada.
- El token JWT es generado localmente solo con fines demostrativos.
- Los usuarios y cursos provienen de datos mock definidos en el proyecto.
- La sesión y algunas preferencias se guardan en `localStorage`.

Esto hace que el proyecto sea ideal para prácticas, demostraciones académicas, prototipos funcionales y presentaciones de curso.

## Posibles mejoras futuras

- Integración con un backend real.
- Registro de usuarios.
- CRUD completo de cursos.
- Matrícula de estudiantes en tiempo real.
- Panel docente con seguimiento de alumnos.
- Consumo de API REST con `HttpClient`.
- Validaciones más avanzadas y manejo centralizado de errores.
- Pruebas unitarias y de integración más completas.

## Objetivo académico del proyecto

Este proyecto puede utilizarse como base para:

- prácticas de Angular con componentes standalone,
- implementación de rutas protegidas,
- manejo de roles y permisos,
- consumo y organización de datos en servicios,
- construcción de interfaces para sistemas educativos.

## Autor

Desarrollado como proyecto académico de gestión de cursos con Angular.

## Repositorio

Repositorio oficial del proyecto:

[https://github.com/zcrypt83/angular-sistem-course](https://github.com/zcrypt83/angular-sistem-course)
