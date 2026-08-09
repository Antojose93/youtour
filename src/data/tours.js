export const business = {
  name: "Cartagena Tours",
  whatsapp: "573000000000", // Reemplazar antes de publicar.
  email: "hola@REPLACE_WITH_DOMAIN", // Reemplazar antes de publicar.
  gaMeasurementId: "", // Añadir el ID de GA4 para activar medición tras consentimiento.
};

export const categories = [
  { id: "baru", name: "Isla Barú" },
  { id: "rosario", name: "Islas del Rosario" },
  { id: "ciudad", name: "Ciudad" },
  { id: "lujo", name: "Tours de lujo" },
];

export const tours = [
  {
    id: "playa-blanca",
    category: "baru",
    title: "Pasadía VIP Playa Blanca & Playa Tranquila",
    description:
      "Transporte climatizado, almuerzo típico, cama de playa y atardecer caribeño.",
    adultPrice: 140000,
    childPrice: 110000,
    duration: "Todo el día",
    departure: "Cartagena",
    includes: [
      "Transporte climatizado",
      "Almuerzo típico",
      "Cama de playa",
      "Tiempo libre en Playa Blanca",
    ],
    excludes: [
      "Consumos adicionales",
      "Actividades acuáticas no especificadas",
    ],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "cinco-islas",
    category: "rosario",
    title: "Tour 5 Islas en Lancha Rápida + Snorkel",
    description:
      "Recorrido por la bahía, snorkel e ingreso a club de playa privado.",
    adultPrice: 280000,
    childPrice: 230000,
    duration: "8 horas",
    departure: "Muelle de Cartagena",
    includes: [
      "Lancha rápida",
      "Recorrido por 5 islas",
      "Actividad de snorkel",
      "Ingreso a club de playa",
    ],
    excludes: ["Consumos personales", "Servicios no mencionados"],
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "city-tour",
    category: "ciudad",
    title: "City Tour Histórico & Castillo San Felipe",
    description:
      "Recorrido guiado por el centro histórico, las murallas y lugares emblemáticos.",
    adultPrice: 90000,
    childPrice: 70000,
    duration: "4 horas",
    departure: "Centro de Cartagena",
    includes: [
      "Bus climatizado",
      "Guía turístico",
      "Centro histórico",
      "Murallas",
    ],
    excludes: ["Entradas no especificadas", "Alimentación"],
    image:
      "https://images.unsplash.com/photo-1583531352515-8884af319dc1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "yate-privado",
    category: "lujo",
    title: "Alquiler de Yate Privado 38FT a Islas",
    description:
      "Yate para hasta 12 personas con capitán, marinero, combustible y sonido Bluetooth.",
    adultPrice: 3500000,
    childPrice: 3500000,
    duration: "8 horas",
    departure: "Muelle privado",
    includes: [
      "Yate privado 38FT",
      "Capitán y marinero",
      "Combustible",
      "Sonido Bluetooth",
      "Cava con hielo",
    ],
    excludes: ["Alimentos y bebidas no contratados", "Servicios adicionales"],
    image:
      "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "catamaran",
    category: "ciudad",
    title: "Atardecer en Catamarán por la Bahía",
    description:
      "Navegación de dos horas al atardecer con copa de bienvenida y vistas de Cartagena.",
    adultPrice: 110000,
    childPrice: 85000,
    duration: "2 horas",
    departure: "Bahía de Cartagena",
    includes: [
      "Navegación en catamarán",
      "Copa de bienvenida",
      "Vista panorámica",
    ],
    excludes: ["Consumos adicionales", "Transporte terrestre"],
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "bora-bora",
    category: "rosario",
    title: "Pasadía Resort Bora Bora Island",
    description:
      "Experiencia de playa con cóctel de bienvenida, cama de playa y almuerzo gourmet.",
    adultPrice: 320000,
    childPrice: 280000,
    duration: "Todo el día",
    departure: "Muelle de Cartagena",
    includes: [
      "Transporte marítimo",
      "Ingreso al resort",
      "Cóctel de bienvenida",
      "Almuerzo gourmet",
    ],
    excludes: ["Consumos adicionales", "Servicios del resort"],
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=1200&auto=format&fit=crop",
  },
];
