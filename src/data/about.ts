/** Contenido de /sobre-nosotros/. Datos del equipo y del nombre facilitados por el fundador (27/12/2026). */

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Ruta a una foto en src/assets/team/ (import). Sin foto, se muestra la rejilla del logo. */
  photo?: ImageMetadata;
}

export const team: TeamMember[] = [
  {
    name: 'Juan David Marulanda',
    role: 'Fundador',
    bio: 'Analítico y creativo a partes iguales. Lleva la parte operativa: el software, el CRM, la fidelización y también la creación de contenido y la venta. Quiere que los negocios de Mallorca facturen más sin perder dinero en el día a día.',
  },
  {
    name: 'Cristina Bennasar Rodriguez',
    role: 'Estratega de contenido',
    bio: 'Es la parte creativa. Se encarga de la producción y la postproducción de todo lo que ves en redes. También es la cara más visible de CERAMIS, casi siempre con una sonrisa.',
  },
  {
    name: 'Miguel Rosselló',
    role: 'Legal, clientes y comercial',
    bio: 'Revisa los contratos y lleva la parte legal, atiende a los clientes y estudia las analíticas. Si tienes una duda sobre tu servicio o tus números, hablarás con él.',
  },
];

export const nameStory = {
  paragraphs: [
    'El nombre salió de un fondo de pantalla. Juan David buscaba cómo llamar a la empresa y tenía ahí a sus referentes y a las personas que le habían empujado a crearla. De lo que veía en ellas salieron las siete letras: Constancia, Estrategia, Resultados, Acción Masiva Imperfecta y Siempre a tu lado.',
    'La idea de la empresa venía de antes, de una cocina. Su padre es jefe de cocina desde hace más de 15 años, y Juan David quería quitarle trabajo de encima: juntar todas las reservas en un sitio, olvidarse del papel y que ninguna llamada se quedara sin contestar, en el idioma que fuera. Así nació Celia, nuestro agente de IA para llamadas.',
    'Después llegaron la creación de contenido y la tarjeta de fidelización. Y para que cada cliente lo viera todo en un mismo sitio, sin complicarse, creamos el Portal del Cliente.',
    'Queremos ser una de las mejores agencias de Mallorca, con un equipo que crece y sin perder el trato personal con cada negocio.',
  ],
  quote: 'Todo lo que creamos nace de la unión y el apoyo mutuo.',
  quoteAuthor: 'Equipo CERAMIS',
};

export const whyHospitality = [
  {
    title: 'Hablamos tu idioma',
    text: 'Turnos, mise en place, temporada alta y baja. No tenemos que aprender tu negocio desde cero.',
  },
  {
    title: 'Herramientas hechas para ti',
    text: 'Reservas, fidelización y redes pensadas para un restaurante, no adaptadas de otra cosa.',
  },
  {
    title: 'Lo que funciona, lo sabemos',
    text: 'Trabajar con un solo sector nos permite repetir lo que da resultados y descartar rápido lo que no.',
  },
];
