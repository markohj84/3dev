export const sites = {
  cafe: {
    name: 'Casa Tueste', kind: 'Barra de café', action: 'Elige tu preparación',
    entries: [
      { label: 'Filtrado', title: 'Filtro lento.', image: 'sector-cafe.jpg', alt: 'Preparación manual de café filtrado', detail: 'Café negro, ligero y aromático.', facts: [['Proporción', '15 g / 250 ml'], ['Molienda', 'Media']], note: 'El agua recorre el café poco a poco. Pídelo solo para apreciar su perfil limpio.' },
      { label: 'Latte', title: 'Leche y café.', image: 'barra-latte.jpg', alt: 'Café con leche texturizada', detail: 'Espresso y leche de textura sedosa.', facts: [['Base', 'Espresso doble'], ['Textura', 'Microespuma']], note: 'Una base corta de espresso con leche al vapor. La bebida más suave de nuestra barra.' }
    ]
  },
  mesa: {
    name: 'Mesa de Barrio', kind: 'Cocina de temporada', action: 'Recorre la carta',
    entries: [
      { label: 'Cocina', title: 'Pesto de la casa.', image: 'sector-cocina.jpg', alt: 'Pasta con pesto y jitomates', detail: 'Pasta fresca · Albahaca · Parmesano', facts: [['Tiempo', 'Plato fuerte'], ['Para acompañar', 'Agua de limón']], note: 'Pasta bañada en pesto de albahaca, terminada con jitomates y parmesano. Contiene trigo y leche.' },
      { label: 'Postres', title: 'Cacao intenso.', image: 'mesa-postre.jpg', alt: 'Pastel de chocolate', detail: 'Chocolate · Bizcocho · Crema', facts: [['Tiempo', 'Postre'], ['Para acompañar', 'Café negro']], note: 'Un bizcocho de cacao con capas de crema de chocolate. Contiene trigo, huevo y leche.' }
    ]
  },
  servicios: {
    name: 'NORTE', kind: 'Estudio de arquitectura', action: 'Explora los proyectos',
    entries: [
      { label: 'Casa Patio', title: 'Casa Patio', image: 'interior.jpg', alt: 'Interior abierto de Casa Patio', detail: 'Vivienda · Interiorismo', facts: [['Materiales', 'Madera y concreto'], ['Intervención', 'Planta abierta']], note: 'El proyecto parte de una pregunta: cómo conectar comedor, cocina y sala sin perder intimidad. Los materiales cálidos dan continuidad entre los espacios.' },
      { label: 'Casa Umbral', title: 'Casa Umbral', image: 'norte-umbral.jpg', alt: 'Sala luminosa de Casa Umbral', detail: 'Vivienda · Remodelación', facts: [['Atmósfera', 'Luz natural'], ['Intervención', 'Sala de estar']], note: 'La luz natural organiza esta intervención. El mobiliario bajo y las superficies claras dejan que la mirada recorra toda la sala.' }
    ]
  }
} as const;

export type SiteId = keyof typeof sites;
