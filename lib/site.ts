// Constantes compartilhadas — alterar aqui propaga para todos os componentes.

export const SITE = {
  brand: "P&L Advocacia e Consultoria Jurídica",
  tagline: "Advocacia · Consultoria Jurídica",
  oab: "OAB / BA  79.655",
  oabShort: "79.655",
  lawyer: "Dra. Paula Botelho de Moraes",
  intern: "Lara Botelho",
  phones: [
    { display: "(73) 99191-1132", tel: "+5573991911132" },
    { display: "(71) 99257-6697", tel: "+5571992576697" },
  ],
  email: "advocaciaeconsultoriajuridica2026@gmail.com",
  address: {
    line1: "Rua 02, nº 33 · Térreo",
    neighborhood: "Jardim Primavera",
    city: "Itabuna",
    state: "BA",
  },
  whatsappMessage:
    "Olá, gostaria de solicitar um atendimento com o escritório P&L Advocacia.",
};

export const WHATSAPP_URL =
  "https://wa.me/5573991911132?text=" +
  encodeURIComponent(SITE.whatsappMessage);

export const MAPS_URL =
  "https://maps.google.com/?q=Rua+02,+33,+Jardim+Primavera,+Itabuna,+Bahia";
