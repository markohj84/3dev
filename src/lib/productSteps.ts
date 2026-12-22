export const productSteps = [
  {
    id: 'web', label: 'Sitios web', title: 'De una búsqueda a la carta.',
    description: 'Explora el sitio de Mesa de Barrio. Consulta los platillos y los horarios antes de ir.',
    link: '/web', action: 'Ver planes web',
  },
  {
    id: 'app', label: 'Apps a medida', title: 'De la carta al pedido.',
    description: 'Arma tu pedido y mira cómo cambia el total en la app.',
    link: '/contacto', action: 'Quiero una app',
  },
  {
    id: 'ai', label: 'Agentes de IA', title: 'Del chat a la mesa.',
    description: 'Simula una reserva con el asistente de Mesa de Barrio.',
    link: '/contacto', action: 'Quiero un asistente',
  },
] as const;
