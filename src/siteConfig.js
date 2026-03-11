const siteConfig = {
  business: {
    name: 'La Casa del Chapistero',
    tagline: 'Pintura Automotriz & Chapistería',
    description:
      'Tu taller de confianza en Panamá. Reparamos abolladuras, aplicamos pintura de alta calidad y vendemos los mejores productos para chapistería.',
    address: 'PH Galerías Plaza Carolina, Panamá, Provincia de Panamá',
    phone: '6105-6852',
    whatsapp: 'https://wa.me/50761056852',
    whatsappMessage: 'Hola, me interesa un servicio de chapistería.',
    instagram: 'https://www.instagram.com/lacasadelchapistero/',
    instagramHandle: '@lacasadelchapistero',
    googleRating: 4.8,
    googleReviewCount: '+20',
  },
  hours: [
    { day: 'Lunes – Viernes', time: '8:00 a.m. – 5:00 p.m.' },
    { day: 'Sábado', time: 'Consultar disponibilidad' },
    { day: 'Domingo', time: 'Cerrado' },
  ],
  services: [
    {
      icon: 'FaCar',
      title: 'Pintura Automotriz',
      description:
        'Aplicación profesional de pintura para restaurar o cambiar el color de tu vehículo con acabados de alta calidad.',
    },
    {
      icon: 'FaTools',
      title: 'Chapistería',
      description:
        'Reparación de golpes, rayones y deformaciones en la carrocería. Chapa y pintura con resultados de fábrica.',
    },
    {
      icon: 'FaMagnet',
      title: 'Extracción de Abolladuras',
      description:
        'Usamos pullers y herramientas especializadas para eliminar abolladuras sin dañar la pintura original.',
    },
    {
      icon: 'FaPaintBrush',
      title: 'Venta de Pinturas Preparadas',
      description:
        'Pinturas automotrices listas para aplicar, mezcladas con precisión para igualar el color exacto de tu vehículo.',
    },
    {
      icon: 'FaBoxOpen',
      title: 'Venta de Plastobond',
      description:
        'Masilla plástica para carrocería de primera calidad, ideal para reparaciones de todo tipo.',
    },
    {
      icon: 'FaWrench',
      title: 'Accesorios y Herramientas',
      description:
        'Distribuidor autorizado de SKYCO y otras marcas. Herramientas profesionales para talleres de chapistería.',
    },
  ],
  reviews: [
    {
      name: 'Joaquín González',
      badge: 'Local Guide · 517 opiniones',
      stars: 5,
      text: 'Excelente calidad, atención y precio. Sin duda el mejor taller de chapistería que he visitado en Panamá.',
    },
    {
      name: 'Raquel Jiménez Rodríguez',
      badge: 'Local Guide · 179 opiniones',
      stars: 5,
      text: 'Recomendables. Trabajo profesional y precios justos. Quedé muy satisfecha con el resultado.',
    },
    {
      name: 'Carlos Méndez',
      badge: 'Cliente verificado',
      stars: 5,
      text: 'Me repararon un golpe que tenía meses y quedó como nuevo. El equipo es muy profesional y amable.',
    },
    {
      name: 'Ana Rodríguez',
      badge: 'Cliente verificada',
      stars: 5,
      text: 'Excelente servicio. La pintura quedó perfecta, no se nota nada. Los precios son muy competitivos.',
    },
  ],
  faq: [
    {
      q: '¿Cuánto tiempo tarda una reparación de chapa y pintura?',
      a: 'Depende del tipo de daño. Una abolladura pequeña puede estar lista en 1–2 días. Daños mayores con repintado pueden tomar 3–5 días. Te damos el tiempo estimado al momento de la evaluación.',
    },
    {
      q: '¿Ofrecen garantía en sus trabajos?',
      a: 'Sí. Todos nuestros trabajos de pintura y chapistería tienen garantía. Si tienes algún inconveniente con el acabado, lo resolvemos sin costo adicional.',
    },
    {
      q: '¿Venden materiales para talleres que no son clientes de servicio?',
      a: 'Absolutamente. Somos distribuidores de pinturas, Plastobond, pullers y accesorios. Atendemos tanto a talleres como a clientes particulares.',
    },
    {
      q: '¿Trabajan con todos los modelos de vehículos?',
      a: 'Sí, atendemos cualquier marca y modelo de automóvil, camioneta o van. Si tienes dudas, escríbenos por WhatsApp con fotos del daño y te damos presupuesto.',
    },
    {
      q: '¿Hacen cotizaciones gratuitas?',
      a: 'Sí. La evaluación y cotización es completamente gratis. Puedes enviarnos fotos por WhatsApp o visitar el taller directamente.',
    },
  ],
  promo: {
    title: '¡Ofertas Especiales',
    subtitle: 'en La Casa del Chapistero!',
    items: [
      {
        tag: 'PROMO VIGENTE',
        title: 'Plastobond con Descuento',
        description:
          'Lleva tu Plastobond a precio especial. La masilla de carrocería más confiable del mercado, ahora más accesible.',
        badge: 'Pregunta por disponibilidad',
      },
      {
        tag: 'DISTRIBUIDOR OFICIAL',
        title: 'Pinturas Preparadas SKYCO',
        description:
          'Como distribuidores autorizados, te ofrecemos pinturas automotrices preparadas a precio de distribuidor.',
        badge: 'Mayor calidad, mejor precio',
      },
    ],
    disclaimer:
      '* Las promociones pueden cambiar. Consulta disponibilidad por WhatsApp.',
  },
  brands: ['SKYCO', 'Refinish Center Panamá', 'Plastobond'],
  trustStats: [
    { value: '4.8★', label: 'Calificación Google' },
    { value: '100%', label: 'Clientes satisfechos' },
    { value: '+5 años', label: 'De experiencia' },
    { value: 'Nacional', label: 'Distribución en Panamá' },
  ],
}

export default siteConfig
