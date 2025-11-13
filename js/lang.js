const translations = {
  es: {
    "titulo-seccion": "Reserva tu Mesa",
    "descripcion-seccion": "Haz tu reserva y vive una experiencia gastronómica inclusiva y única.",
    "nombre": "Nombre completo",
    "correo": "Correo electrónico",
    "personas": "Número de personas",
    "fecha": "Fecha",
    "hora": "Hora",
    "btn-confirmar": "Confirmar Reserva",
    "reserva-exito": "¡Reservación con éxito! Te esperamos pronto 🍷",
    "contacto-titulo": "Contacto",
    "ubicacion-titulo": "Ubicación",
    "nav-inicio": "Inicio",
    "nav-menu": "Menú",
    "nav-reservas": "Reservas",
    "nav-impacto": "Impacto Social",
    "nav-inicio": "Inicio",
    "nav-menu": "Menú",
    "nav-reservas": "Reservas",
    "nav-impacto": "Impacto Social",
    "heroTitulo": "Nuestro Menú",
    "heroTexto": "Entradas, platos principales, postres y bebidas pensadas para todos los gustos.",
    "entradas": "Entradas",
    "bruschetta": "Bruschetta artesanal",
    "bruschetta-desc": "Pan tostado, tomate, ajo y aceite de oliva.",
    "footer": "© 2025 El Sabor de la Noche — Menú",
  },
  en: {
    "titulo-seccion": "Book Your Table",
    "descripcion-seccion": "Make your reservation and enjoy a unique, inclusive dining experience.",
    "nombre": "Full name",
    "correo": "Email address",
    "personas": "Number of people",
    "fecha": "Date",
    "hora": "Time",
    "btn-confirmar": "Confirm Reservation",
    "reserva-exito": "Reservation successful! We look forward to seeing you 🍷",
    "contacto-titulo": "Contact",
    "ubicacion-titulo": "Location",
    "nav-inicio": "Home",
    "nav-menu": "Menu",
    "nav-reservas": "Booking",
    "nav-impacto": "Social Impact"
  },
  fr: {
    "titulo-seccion": "Réservez votre table",
    "descripcion-seccion": "Faites votre réservation et profitez d'une expérience gastronomique inclusive et unique.",
    "nombre": "Nom complet",
    "correo": "Adresse e-mail",
    "personas": "Nombre de personnes",
    "fecha": "Date",
    "hora": "Heure",
    "btn-confirmar": "Confirmer la réservation",
    "reserva-exito": "Réservation réussie ! À très bientôt 🍷",
    "contacto-titulo": "Contact",
    "ubicacion-titulo": "Emplacement",
    "nav-inicio": "Accueil",
    "nav-menu": "Menu",
    "nav-reservas": "Réservations",
    "nav-impacto": "Impact social"
  }
};

document.getElementById("language-selector").addEventListener("change", (e) => {
  const lang = e.target.value;
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    el.textContent = translations[lang][key];
  });
});

