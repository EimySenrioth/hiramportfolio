import {
  Award,
  BrainCircuit,
  FlaskConical,
  FolderKanban,
  GitBranch,
  GraduationCap,
} from 'lucide-react';

export const TRAYECTORIA_CATEGORIES = [
  {
    id: 'certificados',
    label: 'Certificados',
    ctaText: 'Ir al certificado',
    icon: Award,
  },
  {
    id: 'proyectos',
    label: 'Experiencia',
    ctaText: 'Ir a experiencia',
    icon: FolderKanban,
  },
  {
    id: 'trayectoria',
    label: 'Educación',
    ctaText: 'Ir a educación',
    icon: GraduationCap,
  },
  {
    id: 'ia',
    label: 'IA',
    ctaText: 'Ir a IA',
    icon: BrainCircuit,
  },
  {
    id: 'testing',
    label: 'Testing',
    ctaText: 'Ir a testing',
    icon: FlaskConical,
  },
  {
    id: 'gestion',
    label: 'Gestión de software',
    ctaText: 'Ir a gestión',
    icon: GitBranch,
  },
];
