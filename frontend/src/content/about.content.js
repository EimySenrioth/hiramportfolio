/**
 * Sección Acerca de mí: separador fotográfico nocturno + 3 pestañas (Mascotas, Quién soy, Mis pasatiempos)
 */
export const aboutMock = {
  sideTitle: 'Acerca de mi',
  bannerImageUrl: '/IMG_20220317_210120307.webp',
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
          location: 'Gatos y perros',
          description:
            'Tengo 4 gatos llamados Haru, Luna, Cronos y Momo chan, y un perro llamado Firulais. Los gatos son de varios colores: negro, amarillo, combinado e incluso gris; ellos tienen la costumbre de rasgar mi puerta para que les abra durante las noches, y he llegado a pensar que Haru tiene una personalidad yandere; soy la única persona con quien se deja cargar como bebé, pero se indigna si no lo apapacho.',
          highlights: [
            'Suelo acariciarlos para despejar el estrés, lo recomiendo.',
            'Tomo baños de sol con mis gatos en el jardín y nunca olvido traerme un helado.',
          ],
        },
        {
          id: 'pet-002',
          chapter: 'Compañero 02',
          title: 'Rutinas y paseo',
          meta: 'Desconexión saludable',
          location: 'Siempre cerca del escritorio',
          description:
            'Durante las noches, en especial los fines de semana, salgo al parque a hacer ejercicio y a correr con Firulais. Otras veces simplemente voy a ejercitarme en el parque o voy al gym a trabajar los músculos. Por cierto, llevo audífonos y agua de horchata. Un buen sorbo de mi agua favorita alivia la fatiga.',
          highlights: [
            'Entreno en casa para mantener un cuerpo saludable.',
            'Estudio inglés todos los días durante la noche, y un poco de ucraniano.',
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
          meta: 'Responsable de documentación',
          location: 'Desarrollo & Gestión de Proyectos',
          description:
            'Gestiono, elaboro y mantengo la documentación técnica y funcional de proyectos de software, estructurando requisitos, especificaciones, arquitecturas, procesos y entregables. Facilito la trazabilidad de los cambios, el control de versiones y la comunicación entre los integrantes del equipo. Asimismo, desarrollo e implemento soluciones de software, programando funcionalidades, interfaces e integraciones entre sistemas (ciclo de vida del software).',
          highlights: [
            'Me gusta la parte del diseño de interfaces para el usuario.',
            'Me gusta crear las funcionalidades con la base de datos para ver el trabajo hecho.',
          ],
        },
        {
          id: 'who-002',
          chapter: 'Filosofía · V2',
          title: 'Cómo trabajo en equipo',
          meta: 'Claridad y mantenibilidad',
          location: 'Buenas prácticas',
          description:
            'Trabajo colaborativamente mediante una comunicación constante y efectiva con los integrantes del equipo, compartiendo avances, presentando resultados y dando seguimiento a las actividades y responsabilidades asignadas. Considero fundamental el intercambio de ideas y la resolución conjunta de problemas para mantener una coordinación adecuada durante el desarrollo del proyecto e identificar oportunidades de mejora con el fin de entregar un producto de calidad.',
          highlights: [
            'Siempre hago preguntas si algo no queda claro.',
            'Expongo ideas técnicas en lenguaje común a usuarios finales.',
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
          title: 'Escritor de Novelas Web',
          meta: "Pelimorada - Lut lu - Core90'sgirl - Gomi Love Bi",
          location: 'Plasmo mi creatividad en papel',
          description:
            'Experto en escritura formal y literaria, mi apodo literario es Birbly y estos son algunos de mis personajes: Gomi nunca llega a verse a sí misma como alguien amada durante toda su historia, pero el lector conoce desde su nombre que siempre lo fue; o por ejemplo Lut lu posee una habilidad única llamada “Nuestra película” que permite capturar la continuidad temporal de una persona y almacenarla en una cinta de casete, convirtiendo su existencia en una secuencia de fotogramas que representan sus recuerdos y experiencias.',
          highlights: [
            'Escribo personajes multidimensionales con capas de contradicción humana.',
            'Manejo el sentido sintáctico de la prosa de las historias.',
          ],
        },
        {
          id: 'hob-002',
          chapter: 'Hobby 02',
          title: 'Videojuegos & Fotografía nocturna',
          meta: 'Paisajes urbanos',
          location: 'Creatividad',
          description:
            'Tomo fotos urbanas durante la noche; en ellas capturo la composición lumínica de los edificios. Puedo cambiar de plano y ajustar las configuraciones de la cámara para lograr la toma perfecta. Por otra parte, juego videojuegos y he tomado referencias de su diseño de colores y composición para crear interfaces dedicadas a mobile.',
          highlights: [
            'Inspiran mejores diseños dedicados a la experiencia de usuario.',
            'Exploro la creatividad enfocada en solucionar problemas.',
          ],
        },
      ],
    },
  ],
};
