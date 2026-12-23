import { siInstagram, siKick, siTiktok } from 'simple-icons';

/** Datos que se repiten en toda la web. Lo que cambies aquí cambia en todas las páginas. */
export const sitio = {
  nombre: 'SoyNanobtw',
  descripcion:
    'El bot oficial de la comunidad SoyNanobtw: da roles en Discord, pone fecha de salida a los temporales y los retira automáticamente cuando llega el día.',
};

export const redes = [
  { nombre: 'Kick', url: 'https://kick.com/soynanobtw', icono: siKick.path },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@nanobtw', icono: siTiktok.path },
  { nombre: 'Instagram', url: 'https://www.instagram.com/nanobtw_/', icono: siInstagram.path },
];

export const [kick, , instagram] = redes;

/** Vía de contacto de los términos y la política de privacidad. Discord exige que haya una. */
export const contacto = { ...instagram, texto: 'Escribir a @nanobtw_' };

export const menu = [
  { texto: 'Funcionalidades', ruta: '/#funcionalidades' },
  { texto: 'Roles', ruta: '/#roles' },
  { texto: 'Boosters', ruta: '/#boosters' },
  { texto: 'Términos', ruta: '/terms/' },
  { texto: 'Privacidad', ruta: '/privacy/' },
];

/** Convierte «/terms/» en la dirección correcta también cuando la web vive en una subcarpeta. */
export function ruta(destino: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + destino;
}
