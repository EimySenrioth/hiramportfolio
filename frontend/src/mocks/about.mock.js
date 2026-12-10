/**
 * Sección Acerca de mí: separador fotográfico nocturno + 3 pestañas (Mascotas, Quién soy, Mis pasatiempos)
 */
export const aboutMock = {
  sideTitle: 'Acerca de mi',
  bannerImageUrl: '/IMG_20220317_210120307.jpg',
  bannerAlt: 'Vista nocturna de edificios iluminados reflejados sobre el agua',
  tabs: [
    {
      id: 'mascotas',
      label: 'Mascotas',
      sectionTag: 'Compañía diaria',
      items: [
        {
          id: 'pet-001',
          chapter: 'Compañero 01',
          title: 'Mis mascotas en casa',
          meta: 'Siempre cerca del escritorio',
          location: 'Zona de código',
          description:
            'Parte esencial de mi rutina diaria mientras diseño interfaces, depuro microservicios o estudio nuevas tecnologías. Siempre aportan calma y buena energía en las sesiones largas.',
          highlights: [
            'Pausas activas entre bloques de programación y pruebas.',
            'Inspiración constante para detalles creativos y avatares del portafolio.',
          ],
        },
        {
          id: 'pet-002',
          chapter: 'Compañero 02',
          title: 'Rutinas y paseos',
          meta: 'Desconexión saludable',
          location: 'Aire libre',
          description:
            'Salir a caminar al final del día me ayuda a despejar la mente y regresar con mejores soluciones para problemas complejos de arquitectura.',
          highlights: [
            'Balance entre concentración técnica y descanso real.',
            'Fotografía casual durante paseos al atardecer y de noche.',
          ],
        },
      ],
    },
    {
      id: 'quien-soy',
      label: 'Quién soy',
      sectionTag: 'Perfil personal',
      items: [
        {
          id: 'who-001',
          chapter: 'Identidad · V1',
          title: 'EimySenrioth · Software Developer',
          meta: 'México · Full-Stack JS',
          location: 'Desarrollo & Arquitectura',
          description:
            'Desarrollador apasionado por construir software limpio, modular y con una identidad visual memorable. Disfruto unir ingeniería backend sólida con interfaces inspiradas en HUDs modernos.',
          highlights: [
            'Enfoque en sistemas de diseño escalables con tokens reutilizables.',
            'Aprendizaje continuo en microservicios, bases de datos y automatización.',
          ],
        },
        {
          id: 'who-002',
          chapter: 'Filosofía · V2',
          title: 'Cómo trabajo en equipo',
          meta: 'Claridad y mantenibilidad',
          location: 'Buenas prácticas',
          description:
            'Priorizo código legible, separación clara de responsabilidades, documentación útil y entregas iterativas verificables desde el primer día.',
          highlights: [
            'Comunicación directa y foco en resolver el problema real del usuario.',
            'Revisión cuidadosa de detalles visuales, accesibilidad y rendimiento.',
          ],
        },
      ],
    },
    {
      id: 'pasatiempos',
      label: 'Mis pasatiempos',
      sectionTag: 'Fuera del editor',
      items: [
        {
          id: 'hob-001',
          chapter: 'Hobby 01',
          title: 'Videojuegos & Diseño UI',
          meta: 'Estética HUD & Sci-Fi',
          location: 'Inspiración visual',
          description:
            'Analizo menús, animaciones, tipografías y sistemas de información de videojuegos RPG y sci-fi para adaptar sus mejores ideas a aplicaciones web reales.',
          highlights: [
            'Estudio de micro-interacciones, jerarquía visual y contraste.',
            'Colección de referencias de interfaces limpias y responsivas.',
          ],
        },
        {
          id: 'hob-002',
          chapter: 'Hobby 02',
          title: 'Fotografía nocturna & Música',
          meta: 'Paisajes urbanos',
          location: 'Creatividad',
          description:
            'Capturar luces nocturnas reflejadas en el agua y escuchar bandas sonoras instrumentales mientras programo o boceto nuevas secciones.',
          highlights: [
            'Exploración de paletas oscuras con acentos cálidos y neón.',
            'Playlists de concentración para sesiones de desarrollo profundo.',
          ],
        },
      ],
    },
  ],
};
