/** Contenido institucional tomado del Dossier Oficial y del documento de presentación de la CDC. */

export const SECTORES = [
  'Hoteles y resorts',
  'Restaurantes de excelencia',
  'Centros de convenciones y negocios',
  'Servicios corporativos',
  'Instituciones educativas',
  'Operadores turísticos',
  'Centros médicos especializados',
  'Firmas jurídicas y consultoras',
  'Empresas tecnológicas',
  'Instituciones financieras',
  'Marcas premium',
]

// [título, descripción, trazo SVG 24x24]
export const BENEFICIOS = [
  ['Reconocimiento internacional', 'Su organización forma parte de una red asociada a la diplomacia, la cooperación y el desarrollo empresarial.', 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z'],
  ['Certificado oficial', 'Documento institucional que acredita su afiliación al Club Diplomático & Consular.', 'M5 3h14v14H5zM8 7h8M8 10h8M8 13h5M14 17l1 4 2-1.5 2 1.5 1-4'],
  ['Credencial CDC', 'Credencial personalizada para identificación institucional, eventos y networking.', 'M3 6h18v12H3zM7 10h4M7 13h6M15.5 11.5a1.5 1.5 0 1 0 0-.01'],
  ['Sello oficial', 'Exhiba su afiliación en su web, redes, publicidad, material impreso y firmas electrónicas.', 'M12 3a6 6 0 1 0 0 12 6 6 0 1 0 0-12zM9 14l-2 7 5-2 5 2-2-7'],
  ['Directorio Oficial', 'Perfil con descripción, servicios, ubicación, contacto y enlaces corporativos.', 'M4 4h16v16H4zM4 9h16M9 9v11'],
  ['Difusión institucional', 'Publicaciones, redes oficiales, boletines internacionales y comunicados.', 'M3 11l14-6v14L3 13zM17 9a3 3 0 0 1 0 6M6 13l1 6h3l-1-5.5'],
  ['Visibilidad global', 'Acceso a empresarios, representaciones diplomáticas, organismos multilaterales e inversionistas.', 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'],
  ['Networking y eventos', 'Acceso preferencial a encuentros de diplomacia económica, comercio e inversión.', 'M8 8a3 3 0 1 0 0-.01M16 8a3 3 0 1 0 0-.01M3 20c0-3 2.5-5 5-5s5 2 5 5M11 20c0-3 2.5-5 5-5s5 2 5 5'],
]

export const VALORES = [
  ['Integridad', 'Relaciones basadas en la confianza y la transparencia.'],
  ['Excelencia', 'Los más altos estándares profesionales.'],
  ['Cooperación', 'Diálogo y colaboración internacional.'],
  ['Innovación', 'Herramientas modernas para una comunidad global.'],
  ['Internacionalización', 'Conexiones sin fronteras.'],
]

export const TIPOS_REPRESENTACION = ['Embajada', 'Consulado general', 'Consulado honorario', 'Cámara de comercio']

// Filtros del Directorio Internacional (tipos tal como se guardan en la base de datos)
export const DIR_FILTROS = [
  { id: 'todos', label: 'Todos', tipos: null },
  { id: 'embajadas', label: 'Embajadas', tipos: ['Embajada', 'Representación especial'] },
  { id: 'consulados', label: 'Consulados', tipos: ['Consulado general', 'Consulado honorario', 'Oficina consular'] },
  { id: 'camaras', label: 'Cámaras de comercio', tipos: ['Cámara de comercio'] },
]

export const CONTACTO = {
  web: 'www.clubdiplomaticoconsular.org',
  email: 'info@clubdiplomaticoconsular.org',
}

export const AVISO_CREDENCIAL =
  'La membresía y la credencial del Club Diplomático & Consular no constituyen, en ningún caso, un documento de identidad oficial consular o diplomático, y no otorgan ninguna protección diplomática o consular a sus miembros.'