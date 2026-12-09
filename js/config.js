/* ==========================================================================
   DATOS EDITABLES DEL SITIO — Tapizados Limpios
   Todo lo marcado como DEMO es ficticio y debe reemplazarse con datos reales.
   ========================================================================== */
window.SITE = {
  brand: { name: 'Tapizados Limpios' },

  contact: {
    // DEMO: número ficticio. Formato internacional sin "+" ni espacios (para wa.me).
    whatsappNumber: '5490000000000',
    whatsappDisplay: '+54 9 00 0000-0000',
    whatsappMessage: 'Hola, quisiera solicitar un presupuesto de limpieza de tapizados.',
    phone: '+54 00 0000-0000',
    email: 'contacto@ejemplo.com',
    area: 'Zona de ejemplo: Ciudad y alrededores',
    hours: 'Lunes a sábados, 9:00 a 18:00 (horario de ejemplo)'
  },

  // DEMO: redes ficticias. Poner url real (o dejar '#') cuando existan.
  social: [
    { name: 'Instagram', url: '#', icon: 'instagram' },
    { name: 'Facebook', url: '#', icon: 'facebook' },
    { name: 'TikTok', url: '#', icon: 'tiktok' }
  ],

  // Servicios (lista definitiva a confirmar con el dueño). Imágenes: assets/img/
  services: [
    { title: 'Limpieza de sillones', img: 'assets/img/servicio-sillones.svg', alt: 'Sillón limpio (imagen ilustrativa)',
      text: 'Eliminamos manchas, polvo y olores de sillones de tela, pana, chenille y otros materiales.' },
    { title: 'Limpieza de colchones', img: 'assets/img/servicio-colchones.svg', alt: 'Colchón limpio (imagen ilustrativa)',
      text: 'Higienizamos en profundidad para un descanso más fresco y un ambiente más saludable.' },
    { title: 'Sillas y butacas', img: 'assets/img/servicio-sillas.svg', alt: 'Sillas tapizadas limpias (imagen ilustrativa)',
      text: 'Sillas de comedor, de oficina y butacas: recuperan su color y su suavidad.' },
    { title: 'Limpieza de alfombras', img: 'assets/img/servicio-alfombras.svg', alt: 'Alfombra limpia (imagen ilustrativa)',
      text: 'Limpieza de fibras y retiro de suciedad acumulada, cuidando colores y texturas.' },
    { title: 'Interiores de vehículos', img: 'assets/img/servicio-vehiculos.svg', alt: 'Interior de auto limpio (imagen ilustrativa)',
      text: 'Asientos, alfombras y tapizados del auto como recién estrenados.' },
    { title: 'Otros tapizados', img: 'assets/img/servicio-otros.svg', alt: 'Pouf y almohadones limpios (imagen ilustrativa)',
      text: 'Puffs, cabeceras, almohadones y otros muebles tapizados. Consultanos por tu caso.' }
  ],

  benefits: [
    { title: 'Atención personalizada', text: 'Evaluamos cada pieza y te asesoramos antes de empezar.', icon: 'user' },
    { title: 'Productos adecuados', text: 'Elegimos el producto según el tipo de superficie y mancha.', icon: 'flask' },
    { title: 'Equipamiento profesional', text: 'Trabajamos con herramientas pensadas para limpiar en profundidad.', icon: 'tool' },
    { title: 'Cuidado de los tejidos', text: 'Priorizamos que tus muebles conserven su aspecto y su textura.', icon: 'leaf' },
    { title: 'Resultados visibles', text: 'Notás la diferencia en color, frescura y sensación al tacto.', icon: 'spark' }
  ],

  about: {
    // DEMO: texto ficticio y editable. No incluye años de experiencia ni certificaciones.
    title: 'Un servicio cercano, cuidadoso y prolijo',
    paragraphs: [
      'Somos un equipo dedicado a devolverle frescura a los muebles y tapizados de hogares y negocios. Nos interesa que cada trabajo se vea y se sienta bien.',
      'Escuchamos qué necesitás, revisamos cada superficie y elegimos el método más adecuado. [Texto de ejemplo: reemplazar con la historia real del negocio.]'
    ],
    points: ['Presupuestos claros', 'Trato amable y puntual', 'Cuidado de tu hogar durante el trabajo']
  },

  testimonials: [ // DEMO: opiniones inventadas, NO reales.
    { name: 'Cliente de ejemplo 1', role: 'Limpieza de sillón', text: 'Texto de ejemplo: «El sillón quedó mucho más limpio y con muy buen aspecto.»' },
    { name: 'Cliente de ejemplo 2', role: 'Limpieza de colchón', text: 'Texto de ejemplo: «Trato amable y un resultado que se nota.»' },
    { name: 'Cliente de ejemplo 3', role: 'Interior de vehículo', text: 'Texto de ejemplo: «Mi auto parecía otro después de la limpieza.»' }
  ],

  faqs: [ // DEMO: respuestas orientativas, a confirmar con el dueño.
    { q: '¿Cuánto demora una limpieza?', a: 'Depende del tipo y la cantidad de piezas. Como referencia (a confirmar), un sillón puede llevar entre 1 y 2 horas. Te damos un estimado al pedir el presupuesto.' },
    { q: '¿Qué tipos de tapizados limpian?', a: 'Sillones, colchones, sillas, butacas, alfombras, interiores de vehículos y otros muebles tapizados. Si tenés dudas sobre un material, consultanos.' },
    { q: '¿Cuánto cuesta el servicio?', a: 'El precio depende del tipo de mueble, su tamaño y su estado. Enviános fotos por WhatsApp y te pasamos un presupuesto sin compromiso. [Valores a definir con el dueño.]' },
    { q: '¿Cuánto tarda en secarse un sillón?', a: 'El tiempo de secado varía según el material, la humedad y la ventilación. Te indicamos un tiempo estimado luego de evaluar la pieza. [A confirmar.]' },
    { q: '¿Cómo puedo solicitar un presupuesto?', a: 'Escribinos por WhatsApp con fotos del mueble o completá el formulario de contacto (cuando esté activo). Te respondemos a la brevedad.' }
  ],

  // Antes y después: imágenes ILUSTRATIVAS, no son trabajos reales.
  compare: [
    { label: 'Sillón', before: 'assets/img/antes-sillon.svg', after: 'assets/img/despues-sillon.svg' },
    { label: 'Colchón', before: 'assets/img/antes-colchon.svg', after: 'assets/img/despues-colchon.svg' }
  ]
};
