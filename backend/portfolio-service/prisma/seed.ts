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
}

main()
  .catch((error) => {
    console.error('Error ejecutando seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
