import { User, Course, CourseModule } from '../types';

// Datos de usuarios simulados (100 estudiantes + profesores + admin)
export const mockUsers: User[] = [
  // Admin
  {
    id: 1,
    nombre: 'Admin Principal',
    email: 'admin@institucion.edu',
    password: 'admin123',
    rol: 'admin',
    fechaRegistro: '2024-01-15'
  },
  // Profesores
  {
    id: 2,
    nombre: 'Dr. Carlos Mendoza',
    email: 'carlos.mendoza@institucion.edu',
    password: 'profesor123',
    rol: 'profesor',
    fechaRegistro: '2024-02-10',
    especialidad: ['Desarrollo Web Frontend', 'Desarrollo Backend', 'Angular', 'Node.js']
  },
  {
    id: 3,
    nombre: 'Dra. María González',
    email: 'maria.gonzalez@institucion.edu',
    password: 'profesor123',
    rol: 'profesor',
    fechaRegistro: '2024-02-12',
    especialidad: ['Desarrollo Web Frontend', 'React', 'Bases de Datos NoSQL', 'MongoDB']
  },
  {
    id: 4,
    nombre: 'Ing. Roberto Sánchez',
    email: 'roberto.sanchez@institucion.edu',
    password: 'profesor123',
    rol: 'profesor',
    fechaRegistro: '2024-02-15',
    especialidad: ['Desarrollo Web Frontend', 'Vue.js', 'Bases de Datos SQL', 'PostgreSQL', 'Java']
  },
  {
    id: 5,
    nombre: 'Dra. Ana Martínez',
    email: 'ana.martinez@institucion.edu',
    password: 'profesor123',
    rol: 'profesor',
    fechaRegistro: '2024-02-18',
    especialidad: ['Desarrollo Backend', 'Python', 'Django', 'TypeScript']
  },
  {
    id: 6,
    nombre: 'Mtr. Luis Fernández',
    email: 'luis.fernandez@institucion.edu',
    password: 'profesor123',
    rol: 'profesor',
    fechaRegistro: '2024-02-20',
    especialidad: ['Desarrollo Backend', 'Python', 'FastAPI', 'Fundamentos de Programación']
  },
  // Estudiante demo fijo para acceso rápido
  {
    id: 7,
    nombre: 'Juan Pérez Demo',
    email: 'juan.perez@estudiante.edu',
    password: 'estudiante123',
    rol: 'estudiante',
    fechaRegistro: '2024-03-01'
  },
  // Estudiantes (99 adicionales)
  ...Array.from({ length: 99 }, (_, i) => {
    const nombres = ['Juan', 'María', 'Pedro', 'Ana', 'Luis', 'Carmen', 'José', 'Laura', 'Miguel', 'Sofia', 'Diego', 'Elena', 'Carlos', 'Isabel', 'Fernando', 'Patricia', 'Ricardo', 'Gabriela', 'Andrés', 'Valentina'];
    const apellidos = ['García', 'Rodríguez', 'Martínez', 'López', 'González', 'Pérez', 'Sánchez', 'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez', 'Díaz', 'Cruz', 'Morales', 'Reyes', 'Jiménez', 'Hernández', 'Ruiz', 'Vargas'];

    const nombre = nombres[i % nombres.length];
    const apellido1 = apellidos[Math.floor(i / nombres.length) % apellidos.length];
    const apellido2 = apellidos[(i * 3) % apellidos.length];
    const nombreCompleto = `${nombre} ${apellido1} ${apellido2}`;

    const normalizeEmailPart = (value: string): string =>
      value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    const emailNombre = normalizeEmailPart(nombre);
    const emailApellido = normalizeEmailPart(apellido1);
    const email = `${emailNombre}.${emailApellido}${i + 1}@estudiante.edu`;

    const fechas = ['2024-03-01', '2024-03-05', '2024-03-10', '2024-03-15', '2024-03-20', '2024-03-25', '2024-04-01'];

    return {
      id: 8 + i,
      nombre: nombreCompleto,
      email: email,
      password: 'estudiante123',
      rol: 'estudiante' as const,
      fechaRegistro: fechas[i % fechas.length]
    };
  })
];

// Datos de cursos simulados (50 cursos con detalles completos)
const mockCourses: Course[] = [
  // Cursos de Desarrollo Web
  {
    id: 1,
    nombre: 'Desarrollo Web con Angular',
    descripcion: 'Aprende a desarrollar aplicaciones web modernas con Angular, TypeScript y componentes reutilizables. Domina el framework más popular para aplicaciones empresariales.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '12 semanas',
    nivel: 'Intermedio',
    estudiantes: 45,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-05-01',
    fechaFin: '2024-07-24',
    horario: {
      dias: ['Lunes', 'Miércoles'],
      horaInicio: '18:00',
      horaFin: '20:00',
      modalidad: 'Virtual',
      enlaceVirtual: 'https://meet.google.com/abc-defg-hij'
    },
    requisitos: [
      'Conocimientos básicos de HTML, CSS y JavaScript',
      'Familiaridad con TypeScript',
      'Computadora con al menos 8GB de RAM'
    ],
    objetivos: [
      'Desarrollar aplicaciones web completas con Angular',
      'Dominar el sistema de componentes y servicios',
      'Implementar enrutamiento y guards de seguridad',
      'Consumir APIs REST y manejar estado'
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Introducción a Angular',
        descripcion: 'Fundamentos de Angular, configuración del entorno y creación del primer proyecto',
        duracion: '2 semanas',
        lecciones: [
          { id: 1, titulo: 'Qué es Angular y su ecosistema', duracion: '45 min', tipo: 'video' },
          { id: 2, titulo: 'Instalación de Node.js y Angular CLI', duracion: '30 min', tipo: 'video' },
          { id: 3, titulo: 'Creación del primer proyecto', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 4, titulo: 'Estructura de un proyecto Angular', duracion: '40 min', tipo: 'lectura' },
          { id: 5, titulo: 'Quiz: Fundamentos de Angular', duracion: '15 min', tipo: 'quiz' }
        ]
      },
      {
        id: 2,
        titulo: 'Componentes y Templates',
        descripcion: 'Creación y gestión de componentes, data binding y directivas',
        duracion: '3 semanas',
        lecciones: [
          { id: 6, titulo: 'Anatomía de un componente', duracion: '50 min', tipo: 'video' },
          { id: 7, titulo: 'Data Binding: Interpolación y Property Binding', duracion: '1 hora', tipo: 'video' },
          { id: 8, titulo: 'Event Binding y Two-Way Binding', duracion: '55 min', tipo: 'video' },
          { id: 9, titulo: 'Directivas estructurales: *ngIf, *ngFor', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 10, titulo: 'Creación de directivas personalizadas', duracion: '1.5 horas', tipo: 'ejercicio' }
        ]
      },
      {
        id: 3,
        titulo: 'Servicios y Dependency Injection',
        descripcion: 'Inyección de dependencias, servicios y comunicación entre componentes',
        duracion: '2 semanas',
        lecciones: [
          { id: 11, titulo: 'Qué son los servicios en Angular', duracion: '40 min', tipo: 'video' },
          { id: 12, titulo: 'Dependency Injection explained', duracion: '1 hora', tipo: 'video' },
          { id: 13, titulo: 'Crear y usar servicios', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 14, titulo: 'Comunicación entre componentes', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'Enrutamiento y Navegación',
        descripcion: 'Sistema de rutas, guards y lazy loading',
        duracion: '2 semanas',
        lecciones: [
          { id: 15, titulo: 'Configuración del Router', duracion: '45 min', tipo: 'video' },
          { id: 16, titulo: 'Guards de autenticación y autorización', duracion: '1.5 horas', tipo: 'video' },
          { id: 17, titulo: 'Lazy Loading de módulos', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 18, titulo: 'Navegación programática', duracion: '45 min', tipo: 'ejercicio' }
        ]
      },
      {
        id: 5,
        titulo: 'HTTP y APIs REST',
        descripcion: 'Consumo de APIs, HttpClient y manejo de respuestas',
        duracion: '2 semanas',
        lecciones: [
          { id: 19, titulo: 'HttpClient y observables', duracion: '1 hora', tipo: 'video' },
          { id: 20, titulo: 'GET, POST, PUT, DELETE requests', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 21, titulo: 'Interceptors y manejo de errores', duracion: '1 hora', tipo: 'video' },
          { id: 22, titulo: 'Autenticación con JWT', duracion: '2 horas', tipo: 'ejercicio' }
        ]
      },
      {
        id: 6,
        titulo: 'Proyecto Final',
        descripcion: 'Desarrollo de una aplicación completa integrando todos los conceptos',
        duracion: '1 semana',
        lecciones: [
          { id: 23, titulo: 'Planificación del proyecto', duracion: '1 hora', tipo: 'lectura' },
          { id: 24, titulo: 'Desarrollo del proyecto', duracion: '8 horas', tipo: 'ejercicio' },
          { id: 25, titulo: 'Presentación y defensa', duracion: '30 min', tipo: 'ejercicio' }
        ]
      }
    ]
  },
  {
    id: 2,
    nombre: 'Fundamentos de TypeScript',
    descripcion: 'Domina TypeScript desde cero: tipos de datos, interfaces, clases y programación orientada a objetos. La base para Angular, React y Node.js.',
    profesor: 'Dra. María González',
    duracion: '8 semanas',
    nivel: 'Básico',
    estudiantes: 62,
    categoria: 'Programación',
    fechaInicio: '2024-04-15',
    fechaFin: '2024-06-10',
    horario: {
      dias: ['Martes', 'Jueves'],
      horaInicio: '19:00',
      horaFin: '21:00',
      modalidad: 'Híbrido',
      salon: 'Aula 201',
      enlaceVirtual: 'https://zoom.us/j/123456789'
    },
    requisitos: [
      'Conocimientos básicos de JavaScript',
      'Lógica de programación',
      'Editor de código (VS Code recomendado)'
    ],
    objetivos: [
      'Dominar el sistema de tipos de TypeScript',
      'Crear interfaces y tipos complejos',
      'Aplicar POO con clases y herencia',
      'Configurar proyectos TypeScript'
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Introducción a TypeScript',
        descripcion: 'Qué es TypeScript, instalación y configuración',
        duracion: '1 semana',
        lecciones: [
          { id: 1, titulo: 'TypeScript vs JavaScript', duracion: '30 min', tipo: 'video' },
          { id: 2, titulo: 'Instalación y configuración', duracion: '40 min', tipo: 'video' },
          { id: 3, titulo: 'Primer programa en TypeScript', duracion: '45 min', tipo: 'ejercicio' },
          { id: 4, titulo: 'tsconfig.json explicado', duracion: '35 min', tipo: 'lectura' }
        ]
      },
      {
        id: 2,
        titulo: 'Tipos Básicos',
        descripcion: 'String, number, boolean, array, tuple, enum',
        duracion: '1.5 semanas',
        lecciones: [
          { id: 5, titulo: 'Tipos primitivos', duracion: '50 min', tipo: 'video' },
          { id: 6, titulo: 'Arrays y Tuplas', duracion: '45 min', tipo: 'video' },
          { id: 7, titulo: 'Enums y su uso práctico', duracion: '40 min', tipo: 'ejercicio' },
          { id: 8, titulo: 'Any, Unknown y Never', duracion: '50 min', tipo: 'video' }
        ]
      },
      {
        id: 3,
        titulo: 'Interfaces y Tipos',
        descripcion: 'Definición de interfaces, tipos personalizados y union types',
        duracion: '2 semanas',
        lecciones: [
          { id: 9, titulo: 'Interfaces en TypeScript', duracion: '1 hora', tipo: 'video' },
          { id: 10, titulo: 'Type aliases', duracion: '45 min', tipo: 'video' },
          { id: 11, titulo: 'Union y Intersection types', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 12, titulo: 'Interfaces vs Types', duracion: '30 min', tipo: 'lectura' }
        ]
      },
      {
        id: 4,
        titulo: 'Funciones',
        descripcion: 'Tipado de funciones, parámetros opcionales y sobrecarga',
        duracion: '1.5 semanas',
        lecciones: [
          { id: 13, titulo: 'Funciones tipadas', duracion: '50 min', tipo: 'video' },
          { id: 14, titulo: 'Parámetros opcionales y por defecto', duracion: '45 min', tipo: 'ejercicio' },
          { id: 15, titulo: 'Rest parameters', duracion: '40 min', tipo: 'video' },
          { id: 16, titulo: 'Function overloading', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 5,
        titulo: 'Clases y POO',
        descripcion: 'Clases, herencia, modificadores de acceso y abstract classes',
        duracion: '2 semanas',
        lecciones: [
          { id: 17, titulo: 'Clases en TypeScript', duracion: '1 hora', tipo: 'video' },
          { id: 18, titulo: 'Herencia y polimorfismo', duracion: '1.5 horas', tipo: 'video' },
          { id: 19, titulo: 'Modificadores: public, private, protected', duracion: '50 min', tipo: 'ejercicio' },
          { id: 20, titulo: 'Clases abstractas e interfaces', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      }
    ]
  },
  {
    id: 3,
    nombre: 'React desde Cero',
    descripcion: 'Aprende React.js, hooks, context API y gestión de estado. Crea aplicaciones web modernas con el framework más popular.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '10 semanas',
    nivel: 'Intermedio',
    estudiantes: 58,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-05-15',
    fechaFin: '2024-07-24',
    horario: {
      dias: ['Lunes', 'Miércoles', 'Viernes'],
      horaInicio: '17:00',
      horaFin: '19:00',
      modalidad: 'Virtual',
      enlaceVirtual: 'https://meet.google.com/xyz-abcd-efg'
    },
    requisitos: [
      'JavaScript ES6+',
      'HTML y CSS',
      'NPM o Yarn'
    ],
    objetivos: [
      'Crear componentes reutilizables',
      'Dominar hooks de React',
      'Gestionar estado global',
      'Consumir APIs REST'
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Fundamentos de React',
        descripcion: 'JSX, componentes y props',
        duracion: '2 semanas',
        lecciones: [
          { id: 1, titulo: 'Introducción a React', duracion: '40 min', tipo: 'video' },
          { id: 2, titulo: 'JSX y sintaxis', duracion: '50 min', tipo: 'video' },
          { id: 3, titulo: 'Componentes funcionales', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 4, titulo: 'Props y comunicación', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 2,
        titulo: 'Hooks de React',
        descripcion: 'useState, useEffect, useContext, useReducer',
        duracion: '3 semanas',
        lecciones: [
          { id: 5, titulo: 'useState: Gestión de estado', duracion: '1 hora', tipo: 'video' },
          { id: 6, titulo: 'useEffect: Efectos secundarios', duracion: '1.5 horas', tipo: 'video' },
          { id: 7, titulo: 'useContext: Estado global', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 8, titulo: 'useReducer: Estado complejo', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 9, titulo: 'Custom hooks', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 3,
        titulo: 'React Router',
        descripcion: 'Navegación y rutas en aplicaciones SPA',
        duracion: '2 semanas',
        lecciones: [
          { id: 10, titulo: 'Configuración de rutas', duracion: '50 min', tipo: 'video' },
          { id: 11, titulo: 'Rutas dinámicas y parámetros', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 12, titulo: 'Navegación programática', duracion: '45 min', tipo: 'ejercicio' },
          { id: 13, titulo: 'Rutas protegidas', duracion: '1.5 horas', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'Proyecto Final',
        descripcion: 'Aplicación completa con React',
        duracion: '3 semanas',
        lecciones: [
          { id: 14, titulo: 'Planificación', duracion: '1 hora', tipo: 'lectura' },
          { id: 15, titulo: 'Desarrollo', duracion: '10 horas', tipo: 'ejercicio' },
          { id: 16, titulo: 'Deploy y presentación', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      }
    ]
  },
  {
    id: 4,
    nombre: 'Python para Ciencia de Datos',
    descripcion: 'Aprende Python desde cero enfocado en análisis de datos. Pandas, NumPy, Matplotlib y Machine Learning básico.',
    profesor: 'Dra. Ana Martínez',
    duracion: '14 semanas',
    nivel: 'Básico',
    estudiantes: 72,
    categoria: 'Ciencia de Datos',
    fechaInicio: '2024-04-20',
    fechaFin: '2024-07-27',
    horario: {
      dias: ['Martes', 'Jueves'],
      horaInicio: '18:30',
      horaFin: '20:30',
      modalidad: 'Presencial',
      salon: 'Laboratorio 3'
    },
    requisitos: [
      'Ninguno - curso desde cero',
      'Computadora personal',
      'Ganas de aprender'
    ],
    objetivos: [
      'Dominar sintaxis de Python',
      'Analizar datos con Pandas',
      'Crear visualizaciones',
      'Aplicar ML básico'
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Introducción a Python',
        descripcion: 'Sintaxis básica, variables y estructuras de control',
        duracion: '3 semanas',
        lecciones: [
          { id: 1, titulo: 'Instalación de Python y Jupyter', duracion: '30 min', tipo: 'video' },
          { id: 2, titulo: 'Variables y tipos de datos', duracion: '1 hora', tipo: 'video' },
          { id: 3, titulo: 'Estructuras de control', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 4, titulo: 'Funciones en Python', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 5, titulo: 'Listas, tuplas y diccionarios', duracion: '1.5 horas', tipo: 'ejercicio' }
        ]
      },
      {
        id: 2,
        titulo: 'NumPy para Arrays',
        descripcion: 'Operaciones con arrays y álgebra lineal',
        duracion: '2 semanas',
        lecciones: [
          { id: 6, titulo: 'Introducción a NumPy', duracion: '45 min', tipo: 'video' },
          { id: 7, titulo: 'Creación y manipulación de arrays', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 8, titulo: 'Operaciones matemáticas', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 9, titulo: 'Broadcasting e indexing', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 3,
        titulo: 'Pandas para Análisis de Datos',
        descripcion: 'DataFrames, limpieza y transformación de datos',
        duracion: '4 semanas',
        lecciones: [
          { id: 10, titulo: 'Series y DataFrames', duracion: '1 hora', tipo: 'video' },
          { id: 11, titulo: 'Lectura de archivos CSV, Excel', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 12, titulo: 'Filtrado y selección de datos', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 13, titulo: 'Groupby y agregaciones', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 14, titulo: 'Merge y join de DataFrames', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 15, titulo: 'Limpieza de datos faltantes', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'Visualización con Matplotlib y Seaborn',
        descripcion: 'Gráficos estadísticos y visualización de datos',
        duracion: '2 semanas',
        lecciones: [
          { id: 16, titulo: 'Matplotlib básico', duracion: '1 hora', tipo: 'video' },
          { id: 17, titulo: 'Gráficos avanzados', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 18, titulo: 'Seaborn para visualizaciones estadísticas', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 19, titulo: 'Dashboard con Plotly', duracion: '2 horas', tipo: 'ejercicio' }
        ]
      },
      {
        id: 5,
        titulo: 'Machine Learning Básico',
        descripcion: 'Scikit-learn y primeros modelos predictivos',
        duracion: '3 semanas',
        lecciones: [
          { id: 20, titulo: 'Introducción a Machine Learning', duracion: '1 hora', tipo: 'video' },
          { id: 21, titulo: 'Regresión lineal', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 22, titulo: 'Clasificación con árboles de decisión', duracion: '2 horas', tipo: 'ejercicio' },
          { id: 23, titulo: 'Evaluación de modelos', duracion: '1.5 horas', tipo: 'ejercicio' }
        ]
      }
    ]
  },
  {
    id: 5,
    nombre: 'Base de Datos SQL',
    descripcion: 'SQL desde cero, diseño de bases de datos, normalización y optimización de consultas. MySQL y PostgreSQL.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '10 semanas',
    nivel: 'Básico',
    estudiantes: 52,
    categoria: 'Bases de Datos',
    fechaInicio: '2024-05-10',
    fechaFin: '2024-07-19',
    horario: {
      dias: ['Lunes', 'Miércoles'],
      horaInicio: '16:00',
      horaFin: '18:00',
      modalidad: 'Híbrido',
      salon: 'Aula 105',
      enlaceVirtual: 'https://teams.microsoft.com/link123'
    },
    requisitos: [
      'Lógica básica de programación',
      'Computadora con MySQL Workbench'
    ],
    objetivos: [
      'Diseñar bases de datos relacionales',
      'Dominar SQL (SELECT, JOIN, subqueries)',
      'Normalizar estructuras de datos',
      'Optimizar consultas complejas'
    ],
    modulos: [
      {
        id: 1,
        titulo: 'Fundamentos de Bases de Datos',
        descripcion: 'Conceptos básicos y diseño de esquemas',
        duracion: '2 semanas',
        lecciones: [
          { id: 1, titulo: 'Qué es una base de datos', duracion: '40 min', tipo: 'video' },
          { id: 2, titulo: 'Modelo relacional', duracion: '50 min', tipo: 'video' },
          { id: 3, titulo: 'Diagramas ER', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 4, titulo: 'Instalación de MySQL', duracion: '30 min', tipo: 'ejercicio' }
        ]
      },
      {
        id: 2,
        titulo: 'SQL Básico',
        descripcion: 'CREATE, INSERT, SELECT, UPDATE, DELETE',
        duracion: '3 semanas',
        lecciones: [
          { id: 5, titulo: 'Crear tablas (CREATE TABLE)', duracion: '1 hora', tipo: 'video' },
          { id: 6, titulo: 'Insertar datos (INSERT)', duracion: '45 min', tipo: 'ejercicio' },
          { id: 7, titulo: 'Consultas SELECT', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 8, titulo: 'WHERE, ORDER BY, LIMIT', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 9, titulo: 'UPDATE y DELETE', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 3,
        titulo: 'SQL Avanzado',
        descripcion: 'JOINs, subqueries, funciones de agregación',
        duracion: '3 semanas',
        lecciones: [
          { id: 10, titulo: 'INNER JOIN', duracion: '1 hora', tipo: 'video' },
          { id: 11, titulo: 'LEFT, RIGHT, FULL JOIN', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 12, titulo: 'GROUP BY y HAVING', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 13, titulo: 'Subqueries', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 14, titulo: 'Funciones de ventana', duracion: '1 hora', tipo: 'video' }
        ]
      },
      {
        id: 4,
        titulo: 'Normalización y Diseño',
        descripcion: 'Formas normales y mejores prácticas',
        duracion: '2 semanas',
        lecciones: [
          { id: 15, titulo: 'Primera, segunda y tercera forma normal', duracion: '1.5 horas', tipo: 'video' },
          { id: 16, titulo: 'Denormalización controlada', duracion: '1 hora', tipo: 'lectura' },
          { id: 17, titulo: 'Proyecto: Diseño de BD completa', duracion: '3 horas', tipo: 'ejercicio' }
        ]
      }
    ]
  },
  // Continúo con más cursos de diferentes categorías...
  {
    id: 6,
    nombre: 'JavaScript Moderno ES6+',
    descripcion: 'Domina JavaScript moderno: arrow functions, destructuring, async/await, modules y más.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '9 semanas',
    nivel: 'Intermedio',
    estudiantes: 67,
    categoria: 'Programación',
    fechaInicio: '2024-05-05',
    fechaFin: '2024-07-07',
    horario: {
      dias: ['Martes', 'Jueves'],
      horaInicio: '17:30',
      horaFin: '19:30',
      modalidad: 'Virtual',
      enlaceVirtual: 'https://meet.google.com/js-modern'
    },
    requisitos: ['JavaScript básico', 'HTML y CSS'],
    objetivos: ['Dominar ES6+ features', 'Programación asíncrona', 'Módulos ES6', 'Clean code'],
    modulos: [
      {
        id: 1,
        titulo: 'ES6 Fundamentals',
        descripcion: 'Let, const, arrow functions, template literals',
        duracion: '2 semanas',
        lecciones: [
          { id: 1, titulo: 'Let y const vs var', duracion: '40 min', tipo: 'video' },
          { id: 2, titulo: 'Arrow functions', duracion: '50 min', tipo: 'ejercicio' },
          { id: 3, titulo: 'Template literals', duracion: '30 min', tipo: 'ejercicio' },
          { id: 4, titulo: 'Default parameters', duracion: '35 min', tipo: 'video' }
        ]
      },
      {
        id: 2,
        titulo: 'Destructuring y Spread',
        descripcion: 'Destructuring de arrays y objetos, spread operator',
        duracion: '1.5 semanas',
        lecciones: [
          { id: 5, titulo: 'Array destructuring', duracion: '45 min', tipo: 'video' },
          { id: 6, titulo: 'Object destructuring', duracion: '50 min', tipo: 'ejercicio' },
          { id: 7, titulo: 'Spread y rest operators', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 3,
        titulo: 'Promesas y Async/Await',
        descripcion: 'Programación asíncrona moderna',
        duracion: '3 semanas',
        lecciones: [
          { id: 8, titulo: 'Callbacks y callback hell', duracion: '40 min', tipo: 'video' },
          { id: 9, titulo: 'Promesas en JavaScript', duracion: '1.5 horas', tipo: 'video' },
          { id: 10, titulo: 'Async/Await', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 11, titulo: 'Manejo de errores', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 12, titulo: 'Promise.all y Promise.race', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'Módulos y Classes',
        descripcion: 'Import/export y clases ES6',
        duracion: '2.5 semanas',
        lecciones: [
          { id: 13, titulo: 'Módulos ES6', duracion: '1 hora', tipo: 'video' },
          { id: 14, titulo: 'Import y export', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 15, titulo: 'Clases en JavaScript', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 16, titulo: 'Herencia y super', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      }
    ]
  },
  {
    id: 7,
    nombre: 'Node.js y Express',
    descripcion: 'Crea APIs REST con Node.js y Express. Autenticación, bases de datos y deploy.',
    profesor: 'Dra. María González',
    duracion: '12 semanas',
    nivel: 'Intermedio',
    estudiantes: 48,
    categoria: 'Backend',
    fechaInicio: '2024-06-01',
    fechaFin: '2024-08-24',
    horario: {
      dias: ['Lunes', 'Miércoles', 'Viernes'],
      horaInicio: '19:00',
      horaFin: '21:00',
      modalidad: 'Virtual',
      enlaceVirtual: 'https://zoom.us/nodejs-express'
    },
    requisitos: ['JavaScript ES6+', 'NPM básico', 'HTTP fundamentals'],
    objetivos: ['Crear APIs RESTful', 'Integrar MongoDB', 'Autenticación JWT', 'Deploy en producción'],
    modulos: [
      {
        id: 1,
        titulo: 'Introducción a Node.js',
        descripcion: 'Event loop, módulos nativos y NPM',
        duracion: '2 semanas',
        lecciones: [
          { id: 1, titulo: 'Qué es Node.js', duracion: '45 min', tipo: 'video' },
          { id: 2, titulo: 'Instalación y primer servidor', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 3, titulo: 'Módulos nativos (fs, path, http)', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 4, titulo: 'NPM y package.json', duracion: '50 min', tipo: 'video' }
        ]
      },
      {
        id: 2,
        titulo: 'Express Framework',
        descripcion: 'Routing, middleware y manejo de errores',
        duracion: '3 semanas',
        lecciones: [
          { id: 5, titulo: 'Instalación de Express', duracion: '30 min', tipo: 'video' },
          { id: 6, titulo: 'Rutas y métodos HTTP', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 7, titulo: 'Middleware en Express', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 8, titulo: 'Manejo de errores', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 9, titulo: 'Validación de datos', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 3,
        titulo: 'MongoDB e Integración',
        descripcion: 'Mongoose, CRUD operations y relaciones',
        duracion: '3 semanas',
        lecciones: [
          { id: 10, titulo: 'MongoDB basics', duracion: '1 hora', tipo: 'video' },
          { id: 11, titulo: 'Mongoose ODM', duracion: '1.5 horas', tipo: 'video' },
          { id: 12, titulo: 'Schemas y models', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 13, titulo: 'CRUD completo', duracion: '2 horas', tipo: 'ejercicio' },
          { id: 14, titulo: 'Relaciones entre colecciones', duracion: '1.5 horas', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'Autenticación y Seguridad',
        descripcion: 'JWT, bcrypt y buenas prácticas',
        duracion: '2 semanas',
        lecciones: [
          { id: 15, titulo: 'Hashing con bcrypt', duracion: '1 hora', tipo: 'video' },
          { id: 16, titulo: 'JWT tokens', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 17, titulo: 'Middleware de autenticación', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 18, titulo: 'CORS y seguridad', duracion: '1 hora', tipo: 'video' }
        ]
      },
      {
        id: 5,
        titulo: 'Testing y Deploy',
        descripcion: 'Jest, Supertest y deployment',
        duracion: '2 semanas',
        lecciones: [
          { id: 19, titulo: 'Testing con Jest', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 20, titulo: 'API testing con Supertest', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 21, titulo: 'Deploy en Heroku/Railway', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 22, titulo: 'Variables de entorno', duracion: '45 min', tipo: 'video' }
        ]
      }
    ]
  },
  {
    id: 8,
    nombre: 'Git y GitHub Profesional',
    descripcion: 'Control de versiones, branching strategies, GitHub Actions y colaboración en equipo.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '6 semanas',
    nivel: 'Básico',
    estudiantes: 83,
    categoria: 'DevOps',
    fechaInicio: '2024-04-25',
    fechaFin: '2024-06-06',
    horario: {
      dias: ['Sábados'],
      horaInicio: '10:00',
      horaFin: '13:00',
      modalidad: 'Virtual',
      enlaceVirtual: 'https://meet.google.com/git-github'
    },
    requisitos: ['Conocimientos básicos de línea de comandos'],
    objetivos: ['Dominar Git', 'Flujos de trabajo profesionales', 'GitHub Actions', 'Code review'],
    modulos: [
      {
        id: 1,
        titulo: 'Fundamentos de Git',
        descripcion: 'Instalación, configuración y comandos básicos',
        duracion: '1.5 semanas',
        lecciones: [
          { id: 1, titulo: 'Qué es control de versiones', duracion: '30 min', tipo: 'video' },
          { id: 2, titulo: 'Instalación y configuración', duracion: '40 min', tipo: 'ejercicio' },
          { id: 3, titulo: 'git init, add, commit', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 4, titulo: 'git log, diff, status', duracion: '45 min', tipo: 'ejercicio' }
        ]
      },
      {
        id: 2,
        titulo: 'Branching y Merging',
        descripcion: 'Ramas, fusión y resolución de conflictos',
        duracion: '2 semanas',
        lecciones: [
          { id: 5, titulo: 'Crear y cambiar ramas', duracion: '50 min', tipo: 'video' },
          { id: 6, titulo: 'Merge strategies', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 7, titulo: 'Resolución de conflictos', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 8, titulo: 'Rebase vs Merge', duracion: '1 hora', tipo: 'video' }
        ]
      },
      {
        id: 3,
        titulo: 'GitHub y Colaboración',
        descripcion: 'Pull requests, issues, projects',
        duracion: '1.5 semanas',
        lecciones: [
          { id: 9, titulo: 'Fork y clone', duracion: '40 min', tipo: 'ejercicio' },
          { id: 10, titulo: 'Pull Requests', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 11, titulo: 'Code review', duracion: '1 hora', tipo: 'video' },
          { id: 12, titulo: 'GitHub Issues y Projects', duracion: '45 min', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'GitHub Actions',
        descripcion: 'CI/CD básico con GitHub Actions',
        duracion: '1 semana',
        lecciones: [
          { id: 13, titulo: 'Introducción a CI/CD', duracion: '45 min', tipo: 'video' },
          { id: 14, titulo: 'Crear workflows', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 15, titulo: 'Testing automatizado', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      }
    ]
  },
  {
    id: 9,
    nombre: 'Docker y Contenedores',
    descripcion: 'Aprende Docker desde cero: imágenes, contenedores, Docker Compose y despliegue.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '8 semanas',
    nivel: 'Intermedio',
    estudiantes: 41,
    categoria: 'DevOps',
    fechaInicio: '2024-05-20',
    fechaFin: '2024-07-15',
    horario: {
      dias: ['Martes', 'Jueves'],
      horaInicio: '18:00',
      horaFin: '20:00',
      modalidad: 'Híbrido',
      salon: 'Aula 301',
      enlaceVirtual: 'https://teams.microsoft.com/docker'
    },
    requisitos: ['Linux básico', 'Línea de comandos'],
    objetivos: ['Crear imágenes Docker', 'Docker Compose', 'Orquestación básica', 'Mejores prácticas'],
    modulos: [
      {
        id: 1,
        titulo: 'Introducción a Docker',
        descripcion: 'Conceptos y primeros contenedores',
        duracion: '2 semanas',
        lecciones: [
          { id: 1, titulo: 'Qué es Docker', duracion: '40 min', tipo: 'video' },
          { id: 2, titulo: 'Instalación de Docker', duracion: '30 min', tipo: 'ejercicio' },
          { id: 3, titulo: 'Primer contenedor', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 4, titulo: 'Docker Hub', duracion: '45 min', tipo: 'video' }
        ]
      },
      {
        id: 2,
        titulo: 'Imágenes y Dockerfiles',
        descripcion: 'Crear imágenes personalizadas',
        duracion: '3 semanas',
        lecciones: [
          { id: 5, titulo: 'Anatomía de un Dockerfile', duracion: '1 hora', tipo: 'video' },
          { id: 6, titulo: 'Crear imágenes', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 7, titulo: 'Layers y caché', duracion: '1 hora', tipo: 'video' },
          { id: 8, titulo: 'Multi-stage builds', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 9, titulo: 'Mejores prácticas', duracion: '1 hora', tipo: 'lectura' }
        ]
      },
      {
        id: 3,
        titulo: 'Docker Compose',
        descripcion: 'Orquestación de múltiples contenedores',
        duracion: '2 semanas',
        lecciones: [
          { id: 10, titulo: 'Introducción a Compose', duracion: '45 min', tipo: 'video' },
          { id: 11, titulo: 'docker-compose.yml', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 12, titulo: 'Redes y volúmenes', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 13, titulo: 'Proyecto completo', duracion: '2 horas', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'Deploy y Producción',
        descripcion: 'Despliegue de aplicaciones',
        duracion: '1 semana',
        lecciones: [
          { id: 14, titulo: 'Docker en producción', duracion: '1 hora', tipo: 'video' },
          { id: 15, titulo: 'Deploy en cloud', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 16, titulo: 'Seguridad en Docker', duracion: '1 hora', tipo: 'lectura' }
        ]
      }
    ]
  },
  {
    id: 10,
    nombre: 'Vue.js 3 Composition API',
    descripcion: 'Framework progresivo Vue.js 3 con Composition API, Pinia y Vue Router.',
    profesor: 'Dra. Ana Martínez',
    duracion: '11 semanas',
    nivel: 'Intermedio',
    estudiantes: 39,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-06-05',
    fechaFin: '2024-08-21',
    horario: {
      dias: ['Miércoles', 'Viernes'],
      horaInicio: '17:00',
      horaFin: '19:30',
      modalidad: 'Virtual',
      enlaceVirtual: 'https://meet.google.com/vue-3'
    },
    requisitos: ['JavaScript ES6+', 'HTML/CSS'],
    objetivos: ['Dominar Vue 3', 'Composition API', 'Pinia store', 'Vue Router'],
    modulos: [
      {
        id: 1,
        titulo: 'Vue 3 Basics',
        descripcion: 'Reactive data, computed, watchers',
        duracion: '2 semanas',
        lecciones: [
          { id: 1, titulo: 'Introducción a Vue 3', duracion: '45 min', tipo: 'video' },
          { id: 2, titulo: 'Reactive data con ref y reactive', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 3, titulo: 'Computed properties', duracion: '50 min', tipo: 'ejercicio' },
          { id: 4, titulo: 'Watchers', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 2,
        titulo: 'Composition API',
        descripcion: 'Setup, composables y lifecycle',
        duracion: '3 semanas',
        lecciones: [
          { id: 5, titulo: 'Composition API vs Options API', duracion: '50 min', tipo: 'video' },
          { id: 6, titulo: 'Setup function', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 7, titulo: 'Lifecycle hooks', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 8, titulo: 'Composables reutilizables', duracion: '2 horas', tipo: 'ejercicio' },
          { id: 9, titulo: 'Provide/Inject', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 3,
        titulo: 'Vue Router',
        descripcion: 'Navegación y rutas dinámicas',
        duracion: '2 semanas',
        lecciones: [
          { id: 10, titulo: 'Instalación y configuración', duracion: '45 min', tipo: 'video' },
          { id: 11, titulo: 'Rutas y navegación', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 12, titulo: 'Navigation guards', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 13, titulo: 'Rutas dinámicas', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 4,
        titulo: 'Pinia State Management',
        descripcion: 'Gestión de estado global',
        duracion: '2 semanas',
        lecciones: [
          { id: 14, titulo: 'Introducción a Pinia', duracion: '50 min', tipo: 'video' },
          { id: 15, titulo: 'Stores y actions', duracion: '1.5 horas', tipo: 'ejercicio' },
          { id: 16, titulo: 'Getters', duracion: '1 hora', tipo: 'ejercicio' },
          { id: 17, titulo: 'Plugins de Pinia', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      },
      {
        id: 5,
        titulo: 'Proyecto Final',
        descripcion: 'Aplicación completa con Vue 3',
        duracion: '2 semanas',
        lecciones: [
          { id: 18, titulo: 'Planificación', duracion: '1 hora', tipo: 'lectura' },
          { id: 19, titulo: 'Desarrollo', duracion: '10 horas', tipo: 'ejercicio' },
          { id: 20, titulo: 'Presentación', duracion: '1 hora', tipo: 'ejercicio' }
        ]
      }
    ]
  }
];

// 40 cursos adicionales con diferentes temáticas
const additionalCourses = ([
  {
    nombre: 'Diseño UX/UI con Figma',
    descripcion: 'Diseño de interfaces de usuario, prototipado y sistemas de diseño con Figma.',
    profesor: 'Dra. Ana Martínez',
    duracion: '10 semanas',
    nivel: 'Básico',
    estudiantes: 55,
    categoria: 'Diseño',
    fechaInicio: '2024-05-12',
    fechaFin: '2024-07-21',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '18:00', horaFin: '20:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/figma' },
    requisitos: ['Conocimientos básicos de diseño', 'Figma instalado'],
    objetivos: ['Crear diseños profesionales', 'Prototipos interactivos', 'Sistemas de diseño'],
    modulos: [
      { id: 1, titulo: 'Fundamentos de UX', descripcion: 'Investigación de usuarios y wireframes', duracion: '2 semanas', lecciones: [
        { id: 1, titulo: 'Principios de UX', duracion: '1 hora', tipo: 'video' },
        { id: 2, titulo: 'Research y personas', duracion: '1.5 horas', tipo: 'ejercicio' }
      ]},
      { id: 2, titulo: 'Figma Interface', descripcion: 'Herramientas y componentes', duracion: '3 semanas', lecciones: [
        { id: 3, titulo: 'Interfaz de Figma', duracion: '1 hora', tipo: 'video' },
        { id: 4, titulo: 'Componentes y variantes', duracion: '2 horas', tipo: 'ejercicio' }
      ]},
      { id: 3, titulo: 'Prototipado', descripcion: 'Interacciones y animaciones', duracion: '2 semanas', lecciones: [
        { id: 5, titulo: 'Crear prototipos', duracion: '1.5 horas', tipo: 'ejercicio' }
      ]}
    ]
  },
  {
    nombre: 'Kotlin para Android',
    descripcion: 'Desarrollo de aplicaciones Android nativas con Kotlin y Jetpack Compose.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '14 semanas',
    nivel: 'Intermedio',
    estudiantes: 42,
    categoria: 'Móvil',
    fechaInicio: '2024-06-10',
    fechaFin: '2024-09-16',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '19:00', horaFin: '21:30', modalidad: 'Presencial', salon: 'Lab 5' },
    requisitos: ['Programación básica', 'Android Studio'],
    objetivos: ['Crear apps Android', 'Jetpack Compose', 'MVVM pattern'],
    modulos: [
      { id: 1, titulo: 'Kotlin Basics', descripcion: 'Sintaxis y fundamentos', duracion: '3 semanas', lecciones: [] },
      { id: 2, titulo: 'Android Components', descripcion: 'Activities, fragments, services', duracion: '4 semanas', lecciones: [] },
      { id: 3, titulo: 'Jetpack Compose', descripcion: 'UI declarativa', duracion: '4 semanas', lecciones: [] },
      { id: 4, titulo: 'Proyecto Final', descripcion: 'App completa', duracion: '3 semanas', lecciones: [] }
    ]
  },
  {
    nombre: 'Swift y SwiftUI para iOS',
    descripcion: 'Desarrollo de aplicaciones iOS con Swift y SwiftUI.',
    profesor: 'Dra. María González',
    duracion: '14 semanas',
    nivel: 'Intermedio',
    estudiantes: 38,
    categoria: 'Móvil',
    fechaInicio: '2024-06-15',
    fechaFin: '2024-09-21',
    horario: { dias: ['Lunes', 'Miércoles', 'Viernes'], horaInicio: '17:00', horaFin: '19:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/swift' },
    requisitos: ['Programación básica', 'Mac con Xcode'],
    objetivos: ['Crear apps iOS', 'SwiftUI', 'App Store deployment'],
    modulos: []
  },
  {
    nombre: 'Flutter Multiplataforma',
    descripcion: 'Desarrollo de apps para iOS y Android con un solo código en Flutter.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '12 semanas',
    nivel: 'Intermedio',
    estudiantes: 51,
    categoria: 'Móvil',
    fechaInicio: '2024-05-25',
    fechaFin: '2024-08-17',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '18:30', horaFin: '21:00', modalidad: 'Híbrido', salon: 'Aula 202', enlaceVirtual: 'https://meet.google.com/flutter' },
    requisitos: ['Dart básico', 'Programación orientada a objetos'],
    objetivos: ['Apps multiplataforma', 'State management', 'Firebase integration'],
    modulos: []
  },
  {
    nombre: 'Machine Learning con Python',
    descripcion: 'Algoritmos de ML, scikit-learn, redes neuronales y deep learning con TensorFlow.',
    profesor: 'Dra. Ana Martínez',
    duracion: '16 semanas',
    nivel: 'Avanzado',
    estudiantes: 35,
    categoria: 'Inteligencia Artificial',
    fechaInicio: '2024-05-01',
    fechaFin: '2024-08-24',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '19:00', horaFin: '22:00', modalidad: 'Presencial', salon: 'Lab AI' },
    requisitos: ['Python avanzado', 'Matemáticas (álgebra lineal)', 'Estadística'],
    objetivos: ['Implementar algoritmos ML', 'Redes neuronales', 'Proyectos reales'],
    modulos: []
  },
  {
    nombre: 'Deep Learning con TensorFlow',
    descripcion: 'Redes neuronales profundas, CNNs, RNNs y Transfer Learning.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '14 semanas',
    nivel: 'Avanzado',
    estudiantes: 28,
    categoria: 'Inteligencia Artificial',
    fechaInicio: '2024-06-20',
    fechaFin: '2024-09-26',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '18:00', horaFin: '21:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/dl-tf' },
    requisitos: ['Machine Learning básico', 'Python', 'NumPy'],
    objetivos: ['CNNs', 'RNNs', 'Transfer Learning', 'Proyectos'],
    modulos: []
  },
  {
    nombre: 'Ciberseguridad y Ethical Hacking',
    descripcion: 'Seguridad informática, penetration testing y defensa de sistemas.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '16 semanas',
    nivel: 'Avanzado',
    estudiantes: 44,
    categoria: 'Seguridad',
    fechaInicio: '2024-04-25',
    fechaFin: '2024-08-17',
    horario: { dias: ['Miércoles', 'Viernes'], horaInicio: '18:00', horaFin: '21:00', modalidad: 'Presencial', salon: 'Lab Seguridad' },
    requisitos: ['Redes', 'Linux', 'Programación'],
    objetivos: ['Pentesting', 'Vulnerabilidades', 'Defensa'],
    modulos: []
  },
  {
    nombre: 'AWS Cloud Practitioner',
    descripcion: 'Fundamentos de Amazon Web Services: EC2, S3, Lambda, RDS y más.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '10 semanas',
    nivel: 'Básico',
    estudiantes: 68,
    categoria: 'Cloud Computing',
    fechaInicio: '2024-05-15',
    fechaFin: '2024-07-24',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '17:00', horaFin: '19:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/aws' },
    requisitos: ['Conocimientos básicos de IT'],
    objetivos: ['Certificación AWS', 'Servicios cloud', 'Deploy'],
    modulos: []
  },
  {
    nombre: 'Azure Administrator',
    descripcion: 'Administración de Microsoft Azure: VMs, Storage, Networking.',
    profesor: 'Dra. María González',
    duracion: '12 semanas',
    nivel: 'Intermedio',
    estudiantes: 46,
    categoria: 'Cloud Computing',
    fechaInicio: '2024-06-01',
    fechaFin: '2024-08-24',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '18:00', horaFin: '20:30', modalidad: 'Híbrido', salon: 'Aula 303', enlaceVirtual: 'https://teams.microsoft.com/azure' },
    requisitos: ['Networking básico', 'Windows Server'],
    objetivos: ['Administrar Azure', 'Networking', 'Security'],
    modulos: []
  },
  {
    nombre: 'Google Cloud Platform',
    descripcion: 'GCP desde cero: Compute Engine, Cloud Storage, BigQuery.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '10 semanas',
    nivel: 'Básico',
    estudiantes: 53,
    categoria: 'Cloud Computing',
    fechaInicio: '2024-05-20',
    fechaFin: '2024-07-29',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '19:00', horaFin: '21:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/gcp' },
    requisitos: ['Conocimientos de cloud'],
    objetivos: ['Servicios GCP', 'BigQuery', 'Deploy'],
    modulos: []
  },
  {
    nombre: 'Blockchain y Ethereum',
    descripcion: 'Tecnología blockchain, smart contracts con Solidity y dApps.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '14 semanas',
    nivel: 'Avanzado',
    estudiantes: 31,
    categoria: 'Blockchain',
    fechaInicio: '2024-06-10',
    fechaFin: '2024-09-16',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '19:00', horaFin: '22:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/blockchain' },
    requisitos: ['JavaScript', 'Criptografía básica'],
    objetivos: ['Smart contracts', 'Solidity', 'dApps'],
    modulos: []
  },
  {
    nombre: 'Desarrollo de Videojuegos con Unity',
    descripcion: 'Creación de videojuegos 2D y 3D con Unity y C#.',
    profesor: 'Dra. Ana Martínez',
    duracion: '16 semanas',
    nivel: 'Intermedio',
    estudiantes: 47,
    categoria: 'Game Dev',
    fechaInicio: '2024-04-22',
    fechaFin: '2024-08-12',
    horario: { dias: ['Lunes', 'Miércoles', 'Viernes'], horaInicio: '17:00', horaFin: '19:30', modalidad: 'Presencial', salon: 'Lab Game Dev' },
    requisitos: ['C# básico', 'Lógica de programación'],
    objetivos: ['Juegos 2D/3D', 'Física', 'Deploy'],
    modulos: []
  },
  {
    nombre: 'Unreal Engine para AAA Games',
    descripcion: 'Desarrollo de juegos con Unreal Engine 5 y Blueprints.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '18 semanas',
    nivel: 'Avanzado',
    estudiantes: 26,
    categoria: 'Game Dev',
    fechaInicio: '2024-05-05',
    fechaFin: '2024-09-02',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '18:00', horaFin: '21:30', modalidad: 'Presencial', salon: 'Lab UE5' },
    requisitos: ['C++', 'Unity o motor similar'],
    objetivos: ['UE5', 'Blueprints', 'Lighting', 'Proyecto AAA'],
    modulos: []
  },
  {
    nombre: 'Testing y QA Automation',
    descripcion: 'Testing automatizado: Selenium, Cypress, Jest y buenas prácticas.',
    profesor: 'Dra. María González',
    duracion: '10 semanas',
    nivel: 'Intermedio',
    estudiantes: 54,
    categoria: 'QA',
    fechaInicio: '2024-05-10',
    fechaFin: '2024-07-19',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '18:30', horaFin: '20:30', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/qa' },
    requisitos: ['Programación básica'],
    objetivos: ['Test automation', 'CI/CD', 'Coverage'],
    modulos: []
  },
  {
    nombre: 'Scrum Master Certification',
    descripcion: 'Metodología Scrum, rol del Scrum Master y preparación para certificación.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '6 semanas',
    nivel: 'Básico',
    estudiantes: 76,
    categoria: 'Gestión de Proyectos',
    fechaInicio: '2024-04-30',
    fechaFin: '2024-06-11',
    horario: { dias: ['Sábados'], horaInicio: '09:00', horaFin: '13:00', modalidad: 'Híbrido', salon: 'Aula 101', enlaceVirtual: 'https://meet.google.com/scrum' },
    requisitos: ['Ninguno'],
    objetivos: ['Certificación PSM I', 'Scrum framework', 'Facilitation'],
    modulos: []
  },
  {
    nombre: 'Product Management',
    descripcion: 'Gestión de productos digitales: roadmap, métricas y liderazgo.',
    profesor: 'Dra. Ana Martínez',
    duracion: '12 semanas',
    nivel: 'Intermedio',
    estudiantes: 41,
    categoria: 'Gestión de Productos',
    fechaInicio: '2024-05-18',
    fechaFin: '2024-08-10',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '19:00', horaFin: '21:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/pm' },
    requisitos: ['Experiencia en tech'],
    objetivos: ['Product strategy', 'Roadmaps', 'Metrics'],
    modulos: []
  },
  {
    nombre: 'GraphQL APIs',
    descripcion: 'Diseño e implementación de APIs con GraphQL y Apollo.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '8 semanas',
    nivel: 'Intermedio',
    estudiantes: 37,
    categoria: 'Backend',
    fechaInicio: '2024-06-05',
    fechaFin: '2024-07-31',
    horario: { dias: ['Miércoles', 'Viernes'], horaInicio: '18:00', horaFin: '20:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/graphql' },
    requisitos: ['REST APIs', 'Node.js'],
    objetivos: ['GraphQL schemas', 'Resolvers', 'Apollo Server'],
    modulos: []
  },
  {
    nombre: 'Microservicios con Spring Boot',
    descripcion: 'Arquitectura de microservicios con Java Spring Boot.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '14 semanas',
    nivel: 'Avanzado',
    estudiantes: 33,
    categoria: 'Backend',
    fechaInicio: '2024-05-22',
    fechaFin: '2024-08-28',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '19:00', horaFin: '21:30', modalidad: 'Presencial', salon: 'Aula 204' },
    requisitos: ['Java', 'Spring Framework'],
    objetivos: ['Microservices', 'Spring Cloud', 'Docker'],
    modulos: []
  },
  {
    nombre: 'Rust Programming',
    descripcion: 'Lenguaje Rust: ownership, memory safety y performance.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '12 semanas',
    nivel: 'Avanzado',
    estudiantes: 24,
    categoria: 'Programación',
    fechaInicio: '2024-06-12',
    fechaFin: '2024-09-04',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '18:00', horaFin: '20:30', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/rust' },
    requisitos: ['C++ o sistemas'],
    objetivos: ['Rust syntax', 'Ownership', 'Concurrency'],
    modulos: []
  },
  {
    nombre: 'Go (Golang) Backend',
    descripcion: 'Desarrollo backend con Go: concurrencia, APIs y performance.',
    profesor: 'Dra. María González',
    duracion: '10 semanas',
    nivel: 'Intermedio',
    estudiantes: 45,
    categoria: 'Backend',
    fechaInicio: '2024-05-28',
    fechaFin: '2024-08-06',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '17:30', horaFin: '19:30', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/golang' },
    requisitos: ['Programación backend'],
    objetivos: ['Go fundamentals', 'Goroutines', 'APIs'],
    modulos: []
  },
  {
    nombre: 'MongoDB Avanzado',
    descripcion: 'Base de datos NoSQL: modelado, agregaciones y optimización.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '8 semanas',
    nivel: 'Intermedio',
    estudiantes: 49,
    categoria: 'Bases de Datos',
    fechaInicio: '2024-05-15',
    fechaFin: '2024-07-10',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '19:00', horaFin: '21:00', modalidad: 'Híbrido', salon: 'Lab DB', enlaceVirtual: 'https://meet.google.com/mongo' },
    requisitos: ['MongoDB básico'],
    objetivos: ['Aggregation framework', 'Indexing', 'Replication'],
    modulos: []
  },
  {
    nombre: 'Redis y Caching Strategies',
    descripcion: 'Base de datos en memoria Redis para caching y performance.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '6 semanas',
    nivel: 'Intermedio',
    estudiantes: 41,
    categoria: 'Bases de Datos',
    fechaInicio: '2024-06-08',
    fechaFin: '2024-07-20',
    horario: { dias: ['Sábados'], horaInicio: '10:00', horaFin: '13:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/redis' },
    requisitos: ['Backend development'],
    objetivos: ['Redis fundamentals', 'Caching patterns', 'Pub/Sub'],
    modulos: []
  },
  {
    nombre: 'Elasticsearch y Búsquedas',
    descripcion: 'Motor de búsqueda Elasticsearch para aplicaciones escalables.',
    profesor: 'Dra. Ana Martínez',
    duracion: '8 semanas',
    nivel: 'Avanzado',
    estudiantes: 29,
    categoria: 'Bases de Datos',
    fechaInicio: '2024-06-15',
    fechaFin: '2024-08-10',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '18:00', horaFin: '20:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/elastic' },
    requisitos: ['NoSQL', 'JSON'],
    objetivos: ['Full-text search', 'Analyzers', 'Aggregations'],
    modulos: []
  },
  {
    nombre: 'Tailwind CSS',
    descripcion: 'Framework CSS utility-first para diseño rápido y responsive.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '5 semanas',
    nivel: 'Básico',
    estudiantes: 71,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-05-08',
    fechaFin: '2024-06-12',
    horario: { dias: ['Miércoles', 'Viernes'], horaInicio: '17:00', horaFin: '19:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/tailwind' },
    requisitos: ['HTML y CSS básico'],
    objetivos: ['Utility classes', 'Responsive design', 'Custom themes'],
    modulos: []
  },
  {
    nombre: 'Bootstrap 5',
    descripcion: 'Framework CSS Bootstrap para desarrollo web rápido.',
    profesor: 'Dra. María González',
    duracion: '5 semanas',
    nivel: 'Básico',
    estudiantes: 64,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-04-28',
    fechaFin: '2024-06-02',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '16:00', horaFin: '18:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/bootstrap' },
    requisitos: ['HTML y CSS'],
    objetivos: ['Grid system', 'Components', 'Customization'],
    modulos: []
  },
  {
    nombre: 'Next.js y Server-Side Rendering',
    descripcion: 'Framework React Next.js: SSR, SSG, API routes.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '10 semanas',
    nivel: 'Avanzado',
    estudiantes: 43,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-06-18',
    fechaFin: '2024-08-27',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '19:00', horaFin: '21:30', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/nextjs' },
    requisitos: ['React avanzado'],
    objetivos: ['SSR/SSG', 'API Routes', 'Deployment'],
    modulos: []
  },
  {
    nombre: 'Remix Framework',
    descripcion: 'Framework React Remix para aplicaciones full-stack.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '8 semanas',
    nivel: 'Avanzado',
    estudiantes: 27,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-06-22',
    fechaFin: '2024-08-17',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '18:00', horaFin: '20:30', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/remix' },
    requisitos: ['React', 'Web fundamentals'],
    objetivos: ['Remix patterns', 'Loaders', 'Actions'],
    modulos: []
  },
  {
    nombre: 'Svelte y SvelteKit',
    descripcion: 'Framework Svelte para aplicaciones web reactivas sin virtual DOM.',
    profesor: 'Dra. Ana Martínez',
    duracion: '9 semanas',
    nivel: 'Intermedio',
    estudiantes: 36,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-05-30',
    fechaFin: '2024-07-27',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '17:00', horaFin: '19:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/svelte' },
    requisitos: ['JavaScript'],
    objetivos: ['Svelte reactivity', 'SvelteKit', 'Performance'],
    modulos: []
  },
  {
    nombre: 'Astro para Sitios Estáticos',
    descripcion: 'Framework Astro para sitios web ultra-rápidos.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '6 semanas',
    nivel: 'Básico',
    estudiantes: 48,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-06-03',
    fechaFin: '2024-07-15',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '17:30', horaFin: '19:30', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/astro' },
    requisitos: ['HTML, CSS, JS'],
    objetivos: ['Island architecture', 'Content collections', 'Deploy'],
    modulos: []
  },
  {
    nombre: 'Three.js y WebGL',
    descripcion: 'Gráficos 3D en el navegador con Three.js.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '12 semanas',
    nivel: 'Avanzado',
    estudiantes: 32,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-05-12',
    fechaFin: '2024-08-04',
    horario: { dias: ['Lunes', 'Miércoles', 'Viernes'], horaInicio: '18:00', horaFin: '20:00', modalidad: 'Presencial', salon: 'Lab 3D' },
    requisitos: ['JavaScript avanzado'],
    objetivos: ['Escenas 3D', 'Shaders', 'Animaciones'],
    modulos: []
  },
  {
    nombre: 'WebAssembly',
    descripcion: 'Ejecución de código de alto rendimiento en el navegador.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '8 semanas',
    nivel: 'Avanzado',
    estudiantes: 21,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-06-25',
    fechaFin: '2024-08-20',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '19:00', horaFin: '21:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/wasm' },
    requisitos: ['C/C++ o Rust'],
    objetivos: ['WASM modules', 'Integration', 'Performance'],
    modulos: []
  },
  {
    nombre: 'Progressive Web Apps (PWA)',
    descripcion: 'Aplicaciones web progresivas: Service Workers, offline, push.',
    profesor: 'Dra. María González',
    duracion: '7 semanas',
    nivel: 'Intermedio',
    estudiantes: 52,
    categoria: 'Desarrollo Web',
    fechaInicio: '2024-05-16',
    fechaFin: '2024-07-04',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '18:00', horaFin: '20:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/pwa' },
    requisitos: ['JavaScript', 'APIs web'],
    objetivos: ['Service Workers', 'Offline first', 'Install prompt'],
    modulos: []
  },
  {
    nombre: 'RxJS y Programación Reactiva',
    descripcion: 'Reactive Extensions para JavaScript: observables y operators.',
    profesor: 'Dra. Ana Martínez',
    duracion: '8 semanas',
    nivel: 'Avanzado',
    estudiantes: 34,
    categoria: 'Programación',
    fechaInicio: '2024-06-08',
    fechaFin: '2024-08-03',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '18:30', horaFin: '20:30', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/rxjs' },
    requisitos: ['JavaScript avanzado'],
    objetivos: ['Observables', 'Operators', 'State management'],
    modulos: []
  },
  {
    nombre: 'Webpack y Build Tools',
    descripcion: 'Module bundlers: Webpack, Vite, esbuild.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '6 semanas',
    nivel: 'Intermedio',
    estudiantes: 44,
    categoria: 'DevOps',
    fechaInicio: '2024-05-20',
    fechaFin: '2024-07-01',
    horario: { dias: ['Lunes', 'Miércoles'], horaInicio: '17:00', horaFin: '19:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/webpack' },
    requisitos: ['JavaScript', 'NPM'],
    objetivos: ['Webpack config', 'Optimization', 'Build process'],
    modulos: []
  },
  {
    nombre: 'Electron para Apps Desktop',
    descripcion: 'Aplicaciones de escritorio multiplataforma con Electron.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '10 semanas',
    nivel: 'Intermedio',
    estudiantes: 38,
    categoria: 'Desarrollo Desktop',
    fechaInicio: '2024-06-12',
    fechaFin: '2024-08-21',
    horario: { dias: ['Miércoles', 'Viernes'], horaInicio: '18:00', horaFin: '20:30', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/electron' },
    requisitos: ['JavaScript', 'Node.js'],
    objetivos: ['Electron apps', 'IPC', 'Distribution'],
    modulos: []
  },
  {
    nombre: 'Tauri para Apps Ligeras',
    descripcion: 'Alternativa ligera a Electron con Rust y web technologies.',
    profesor: 'Ing. Roberto Sánchez',
    duracion: '8 semanas',
    nivel: 'Avanzado',
    estudiantes: 25,
    categoria: 'Desarrollo Desktop',
    fechaInicio: '2024-06-20',
    fechaFin: '2024-08-15',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '19:00', horaFin: '21:00', modalidad: 'Virtual', enlaceVirtual: 'https://meet.google.com/tauri' },
    requisitos: ['Rust básico', 'Web dev'],
    objetivos: ['Tauri apps', 'Commands', 'Build'],
    modulos: []
  },
  {
    nombre: 'Algoritmos y Estructuras de Datos',
    descripcion: 'Algoritmos fundamentales y estructuras de datos para entrevistas técnicas.',
    profesor: 'Dra. Ana Martínez',
    duracion: '14 semanas',
    nivel: 'Intermedio',
    estudiantes: 59,
    categoria: 'Programación',
    fechaInicio: '2024-04-20',
    fechaFin: '2024-07-27',
    horario: { dias: ['Lunes', 'Miércoles', 'Viernes'], horaInicio: '17:00', horaFin: '19:00', modalidad: 'Presencial', salon: 'Aula 205' },
    requisitos: ['Programación básica'],
    objetivos: ['Sorting', 'Trees', 'Graphs', 'Dynamic programming'],
    modulos: []
  },
  {
    nombre: 'Preparación para Entrevistas FAANG',
    descripcion: 'Preparación intensiva para entrevistas en Big Tech.',
    profesor: 'Dr. Carlos Mendoza',
    duracion: '10 semanas',
    nivel: 'Avanzado',
    estudiantes: 42,
    categoria: 'Carrera',
    fechaInicio: '2024-05-25',
    fechaFin: '2024-08-03',
    horario: { dias: ['Sábados', 'Domingos'], horaInicio: '10:00', horaFin: '14:00', modalidad: 'Virtual', enlaceVirtual: 'https://zoom.us/faang' },
    requisitos: ['Algoritmos', 'Experiencia en desarrollo'],
    objetivos: ['Coding interviews', 'System design', 'Behavioral'],
    modulos: []
  },
  {
    nombre: 'Excel Avanzado para Análisis',
    descripcion: 'Excel profesional: tablas dinámicas, macros y Power Query.',
    profesor: 'Mtr. Luis Fernández',
    duracion: '6 semanas',
    nivel: 'Intermedio',
    estudiantes: 81,
    categoria: 'Productividad',
    fechaInicio: '2024-05-02',
    fechaFin: '2024-06-13',
    horario: { dias: ['Martes', 'Jueves'], horaInicio: '18:00', horaFin: '20:00', modalidad: 'Híbrido', salon: 'Aula 102', enlaceVirtual: 'https://teams.microsoft.com/excel' },
    requisitos: ['Excel básico'],
    objetivos: ['Pivot tables', 'Macros VBA', 'Power Query'],
    modulos: []
  }
] as Array<Omit<Course, 'id'>>).map((course, index) => ({ ...course, id: 11 + index }));

// Exportar todos los cursos
export const allCourses = [...mockCourses, ...additionalCourses];

// Función para obtener el siguiente ID
export const getNextUserId = (): number => {
  return Math.max(...mockUsers.map(u => u.id), 0) + 1;
};

export const getNextCourseId = (): number => {
  return Math.max(...allCourses.map(c => c.id), 0) + 1;
};
