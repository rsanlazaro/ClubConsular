import countries from 'i18n-iso-countries'
import es from 'i18n-iso-countries/langs/es.json'

countries.registerLocale(es)

// Nombres más usados en México que los oficiales de la norma ISO
const OVERRIDES = {
  US: 'Estados Unidos',
  GB: 'Reino Unido',
  KR: 'Corea del Sur',
  KP: 'Corea del Norte',
  RU: 'Rusia',
  IR: 'Irán',
  SY: 'Siria',
  VE: 'Venezuela',
  BO: 'Bolivia',
  TZ: 'Tanzania',
  LA: 'Laos',
  VN: 'Vietnam',
  MD: 'Moldavia',
  CD: 'República Democrática del Congo',
  CG: 'República del Congo',
  CZ: 'Chequia',
  MK: 'Macedonia del Norte',
  TW: 'Taiwán',
  PS: 'Palestina',
}

/** Convierte el id numérico del mapa (ISO 3166-1 numérico) a alfa-2. */
export const numericToIso2 = (id) => (id ? countries.numericToAlpha2(String(id).padStart(3, '0')) || null : null)

export const countryName = (iso, fallback = '') => (iso && (OVERRIDES[iso] || countries.getName(iso, 'es'))) || fallback

export const isValidIso2 = (iso) => Boolean(iso && countries.isValid(iso.toUpperCase()))