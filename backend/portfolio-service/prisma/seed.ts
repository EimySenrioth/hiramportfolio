import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

const inicioData = {
  fullName: 'Full Name',
  professionalProfile: 'Dev Full Stack',
  age: 26,
  country: 'México',
  email: 'contact@example.com',
  phone: '+52 000 000 0000',
  cvSummary:
    'Ciclo de vida del software y diseño de sistemas · Disponible para proyectos',
};

const CV_FILE_NAME = 'CV_Sample.pdf';
const CV_FILE_KEY = `cv/${CV_FILE_NAME}`;

function ensureSamplePdf(): number {
  const dir = path.join(process.cwd(), 'uploads', 'cv');
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, CV_FILE_NAME);

  if (!fs.existsSync(filePath)) {
    const minimalPdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length 96 >> stream
BT /F1 18 Tf 50 720 Td (Hiram Gabriel Alonso Marquez - Dev Full Stack) Tj ET
BT /F1 12 Tf 50 690 Td (CV v1.0 - Reemplaza este archivo en uploads/cv/) Tj ET
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000387 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
457
%%EOF
`;
    fs.writeFileSync(filePath, minimalPdf, 'utf-8');
  }

  return fs.statSync(filePath).size;
}

async function main() {
  await prisma.inicioProfile.upsert({
    where: { id: 1 },
    update: inicioData,
    create: {
      id: 1,
      ...inicioData,
    },
  });

  const fileSize = ensureSamplePdf();

  const existingCv = await prisma.cv.findFirst({ where: { isActive: true } });
  if (!existingCv) {
    await prisma.cv.create({
      data: {
        fileName: CV_FILE_NAME,
        fileKey: CV_FILE_KEY,
        fileFormat: 'PDF',
        fileSize,
        version: 'v1.0',
        isActive: true,
        versions: {
          create: {
            versionNumber: 'v1.0',
            fileName: CV_FILE_NAME,
            fileKey: CV_FILE_KEY,
            fileSize,
            changeDescription: 'Versión inicial del CV',
            isActive: true,
          },
        },
      },
    });
  }

  console.log('Seed completado: InicioProfile y CV activo (v1.0) listos.');

  await seedProjects();
}

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const projectsSeedData = [
  {
    slug: 'hiramportfolio',
    title: 'Portafolio',
    date: 'Diciembre 2026',
    category: 'Demostración técnica',
    architecture: 'Event Driver',
    isPrivate: false,
    pdfMasterUrl:
      'https://docs.google.com/document/d/13nCZId704BglfbK0S_Pcm6YKmmpTiH7fIykL8IWemLU/edit?usp=sharing',
    repositoryUrl: 'https://github.com/EimySenrioth/hiramportfolio',
    importantFiles: [] as Array<{ name: string; fileUrl?: string | null }>,
    technologies: [
      {
        name: 'React + CSS',
        responsibility:
          'El usuario entra al navegador; React monta la interfaz y CSS le da el diseño visual. React dispara una petición HTTP hacia la API. Al final: recibe la respuesta JSON del backend, actualiza el estado en pantalla y muestra los datos (o inicia la descarga del CV).',
        purpose:
          'Capa de presentación e interfaz de usuario (UI) interactiva que ven los visitantes y reclutadores. Controla el diseño visual, la responsividad y el sistema de estilos encapsulados.',
      },
      {
        name: 'NestJS',
        responsibility:
          'Recibe la petición HTTP que envió React, valida los datos de entrada, decide si el dato ya existe en caché (Redis) o debe consultarse en base de datos, ejecuta la lógica de negocio bajo el patrón CQRS (lecturas o escrituras), publica eventos en BullMQ y devuelve la respuesta HTTP estructurada a React.',
        purpose:
          'Framework de backend para construir la lógica de negocio y la API REST de los microservicios.',
      },
      {
        name: 'Prisma ORM',
        responsibility:
          'Cuando NestJS necesita leer o guardar información real, le pide la operación a Prisma. Prisma traduce esa instrucción de código en consultas SQL y devuelve a NestJS objetos tipados listos para usar.',
        purpose:
          'Definir el modelo de datos de forma declarativa y generar un cliente tipado.',
      },
      {
        name: 'PostgreSQL',
        responsibility:
          'Almacenar de forma estructurada y consistente los datos del perfil profesional, los metadatos del CV, su historial de versiones y el registro de descargas.',
        purpose: 'Motor de base de datos relacional de la app.',
      },
      {
        name: 'Docker',
        responsibility:
          'Arranca los contenedores en el orden correcto mediante docker-compose.yml: primero levanta PostgreSQL y Redis, verifica que estén saludables (healthchecks), luego inicia NestJS (portfolio-service) y finalmente React (frontend), conectándolos todos en la red interna cvpage-net.',
        purpose: 'Contenerización y orquestación del entorno de ejecución.',
      },
      {
        name: 'Lenguaje de programación',
        responsibility:
          'TypeScript: ejecuta la lógica del servidor en NestJS y las consultas con Prisma, asegurando con su tipado estático que los datos que viajan entre NestJS ↔ Prisma ↔ API mantengan siempre la estructura correcta.\nJavaScript: rapidez y simplicidad en V1; usar JavaScript puro con React y Vite reduce el boilerplate (no hay que declarar interfaces para cada componente, prop o evento) y acelera el desarrollo visual.',
        purpose:
          'NestJS se apoya en características propias de TypeScript como decoradores (@Controller, @Injectable), inyección de dependencias por tipo y DTOs con class-validator. Para una interfaz de portafolio (mostrar perfil, trayectoria y descargar el CV), usar JavaScript puro con React y Vite reduce el boilerplate y acelera el desarrollo visual.',
      },
    ],
  },
  {
    slug: 'gestoranexo_n9',
    title: 'Anexo 9',
    date: 'Octubre 2026',
    category: 'Digitalización y automatización de procesos',
    architecture:
      'Cliente-Servidor desacoplada con Microfrontends en un Monorepo',
    isPrivate: true,
    pdfMasterUrl: null,
    repositoryUrl: null,
    importantFiles: [],
    technologies: [
      {
        name: 'React & Tailwind CSS',
        responsibility:
          'Renderizan y dan estilo visual a las vistas principales.',
        purpose:
          'Construir interfaces de usuario reactivas basadas en componentes y estilizarlas rápidamente con clases utilitarias.',
      },
      {
        name: 'Angular',
        responsibility:
          'Manejo de estado reactivo (Signals) y arquitectura estructurada.',
        purpose:
          'Opera el microfrontend aislado, encargado del asistente paso a paso para evaluar expedientes, llenar el Anexo N°9, estampar la firma digital y emitir el dictamen del Comité.',
      },
      {
        name: 'Next.js',
        responsibility:
          'Enrutamiento, renderizado optimizado y rutas de servidor (BFF/Proxy).',
        purpose:
          'Orquesta la navegación principal del frontend general y del microfrontend para enviar el formulario.',
      },
      {
        name: 'NestJS',
        responsibility:
          'Backend modular para Node.js orientado a APIs escalables y arquitectura por capas.',
        purpose:
          'Para autenticación JWT y refresh tokens, gestión de usuarios y roles, mesa de entrada/tickets, expedientes, votaciones, WebSockets y generación de PDFs.',
      },
      {
        name: 'Prisma ORM',
        responsibility:
          'Capa de acceso a datos tipada que conecta el código del backend con la base de datos.',
        purpose:
          'Define el modelo de datos, ejecuta consultas y transacciones atómicas desde NestJS (usuarios, roles, expedientes, evaluaciones, firmas, historial y tokens).',
      },
      {
        name: 'PostgreSQL',
        responsibility: 'Gestor de base de datos relacional.',
        purpose:
          'Cuentas y roles institucionales, expedientes, documentos, evaluaciones, firmas digitales, auditoría y sesiones.',
      },
      {
        name: 'Docker',
        responsibility:
          'Plataforma de contenedores para empaquetar y ejecutar servicios.',
        purpose:
          'Estandariza y levanta los servicios de infraestructura del proyecto.',
      },
      {
        name: 'Lenguaje de programación',
        responsibility: 'JavaScript para prevenir errores.',
        purpose:
          'Unifica todo el monorepo, contratos de datos consistentes (DTOs, interfaces y modelos) de extremo a extremo entre frontend y backend.',
      },
    ],
  },
  {
    slug: 'auntentificador_biometria',
    title: 'Sello Biométrico',
    date: 'Noviembre 2026',
    category: 'Reingeniería de software',
    architecture: 'microservicios orientada a solicitud-respuesta',
    isPrivate: true,
    pdfMasterUrl: null,
    repositoryUrl: null,
    importantFiles: [],
    technologies: [
      {
        name: 'React + Tailwind CSS',
        responsibility:
          'Orquestar la arquitectura del frontend, el enrutamiento y la compilación de los assets web.',
        purpose:
          'Construir y estilizar la experiencia visual e interactiva del usuario.',
      },
      {
        name: 'Next.js',
        responsibility:
          'Enrutamiento basado en carpetas (App Router): Cada subcarpeta define una pantalla de la aplicación.',
        purpose:
          'Se usó para ganar velocidad de desarrollo, tener una estructura ordenada desde el inicio y dedicar los esfuerzos al backend.',
      },
      {
        name: 'Tauri v2',
        responsibility:
          'Crear la ventana nativa y renderizar dentro el frontend generado por Next.js/React usando el WebView del sistema operativo. Conectar de forma segura el frontend (TS/React) con el backend nativo (Rust).',
        purpose:
          'Empaquetar la aplicación web como una aplicación nativa para Windows.',
      },
      {
        name: 'Lenguaje de programación',
        responsibility:
          'TypeScript: manejar el estado de la UI, validaciones en el cliente, eventos del usuario e invocar comandos de Tauri.\nRust: ejecutar lógica pesada, acceder al sistema de archivos, bases de datos locales, hardware, y exponer funciones seguras (comandos) al frontend.',
        purpose:
          'Definir la lógica de la interfaz, el tipado seguro de datos y la comunicación con el backend.',
      },
    ],
  },
  {
    slug: 'ollamachatbot',
    title: 'Minichatbot',
    date: 'Agosto 2025',
    category: 'Basic LLM-Based Chatbot',
    architecture: 'NA',
    isPrivate: false,
    pdfMasterUrl: null,
    repositoryUrl:
      'https://github.com/EimySenrioth/Integraci-n-del-Proyecto-de-Entrega-FrontEnd-Avanzado-con-React-Prop-sito-de-la-Segunda-Entrega',
    importantFiles: [
      {
        name: 'useOllama.js',
        fileUrl:
          'https://github.com/EimySenrioth/Integraci-n-del-Proyecto-de-Entrega-FrontEnd-Avanzado-con-React-Prop-sito-de-la-Segunda-Entrega/blob/main/mi-proyecto-react/src/hooks/useOllama.js',
      },
      {
        name: 'History.jsx',
        fileUrl:
          'https://github.com/EimySenrioth/Integraci-n-del-Proyecto-de-Entrega-FrontEnd-Avanzado-con-React-Prop-sito-de-la-Segunda-Entrega/blob/main/mi-proyecto-react/src/components/History.jsx',
      },
    ],
    technologies: [
      {
        name: 'Lenguaje de programación',
        responsibility: 'Interfaz Visual',
        purpose: 'Practicar la creación de interfaces web.',
      },
    ],
  },
];

async function seedProjects() {
  for (const item of projectsSeedData) {
    const project = await prisma.project.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        date: item.date,
        category: item.category,
        architecture: item.architecture,
        isPrivate: item.isPrivate,
        pdfMasterUrl: item.pdfMasterUrl,
        repositoryUrl: item.repositoryUrl,
      },
      create: {
        slug: item.slug,
        title: item.title,
        date: item.date,
        category: item.category,
        architecture: item.architecture,
        isPrivate: item.isPrivate,
        pdfMasterUrl: item.pdfMasterUrl,
        repositoryUrl: item.repositoryUrl,
      },
    });

    await prisma.projectTechnology.deleteMany({
      where: { projectId: project.id },
    });

    for (let idx = 0; idx < item.technologies.length; idx++) {
      const tech = item.technologies[idx];
      const techSlug = slugify(tech.name);

      const techRecord = await prisma.technology.upsert({
        where: { slug: techSlug },
        update: { name: tech.name },
        create: { name: tech.name, slug: techSlug },
      });

      await prisma.projectTechnology.create({
        data: {
          projectId: project.id,
          technologyId: techRecord.id,
          sortOrder: idx,
          responsibility: tech.responsibility,
          purpose: tech.purpose,
        },
      });
    }

    await prisma.projectImportantFile.deleteMany({
      where: { projectId: project.id },
    });

    if (item.importantFiles.length > 0) {
      await prisma.projectImportantFile.createMany({
        data: item.importantFiles.map((file, idx) => ({
          projectId: project.id,
          name: file.name,
          fileUrl: file.fileUrl ?? null,
          sortOrder: idx,
        })),
      });
    }
  }

  console.log(
    `Seed de proyectos completado: ${projectsSeedData.length} proyectos cargados.`,
  );
}

main()
  .catch((error) => {
    console.error('Error ejecutando seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
