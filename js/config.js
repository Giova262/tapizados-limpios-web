/* ==========================================================================
   DATOS COMERCIALES PENDIENTES — Tapizados Limpios
   Completar estos valores cuando el cliente los confirme. Mientras un campo
   esté vacío ('') el sitio NO lo muestra y no crea ningún enlace falso.
   ========================================================================== */
window.SITE = {
  contact: {
    // WhatsApp: número en formato internacional, solo dígitos. Ej. Argentina móvil: '5491112345678'
    whatsappNumber: '',
    whatsappMessage: 'Hola, quisiera solicitar un presupuesto.',
    phone: '',     // Ej.: '+54 11 1234-5678'
    email: '',     // Ej.: 'contacto@dominio.com'
    area: '',      // Zona de cobertura. Ej.: 'Zona Norte de Buenos Aires'
    hours: ''      // Ej.: 'Lunes a viernes de 9 a 18 h'
  },

  // Redes sociales: completar la URL completa. Las que queden vacías no se muestran.
  social: [
    { name: 'Instagram', url: '', icon: 'instagram' },
    { name: 'Facebook',  url: '', icon: 'facebook' },
    { name: 'TikTok',    url: '', icon: 'tiktok' }
  ],

  // Servicio de envío del formulario (p. ej. Formspree, o una Pages Function).
  // Vacío = el formulario NO envía nada y lo informa al usuario.
  formEndpoint: ''
};
