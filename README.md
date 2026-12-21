# Web de SoyNanobtw

Página oficial del bot de roles de la comunidad: <https://soynanobtw.github.io/>. Es una web estática hecha con [Astro](https://astro.build), TypeScript y Tailwind CSS. No usa servidor propio, cookies ni analíticas.

## Cambiar algo

En GitHub, abre el archivo, pulsa el lápiz, edita y confirma con **Commit changes**. La web se actualiza sola: el progreso se ve en la pestaña **Actions**.

| Para cambiar                         | Archivo                                                     |
| ------------------------------------ | ----------------------------------------------------------- |
| Contacto, redes sociales y menú      | `src/data/sitio.ts`                                         |
| Términos y condiciones               | `src/pages/terms.md`                                        |
| Política de privacidad               | `src/pages/privacy.md`                                      |
| Textos de la portada                 | `src/components/Hero.astro`                                 |
| Funcionalidades                      | `src/components/Funcionalidades.astro`                      |
| Demostración de la cinta             | `src/components/Cinta.astro`                                |
| Roles                                | `src/components/Roles.astro`                                |
| «Lo que el bot no hace»              | `src/components/Limites.astro`                              |
| Colores, márgenes y ángulo del corte | `src/styles/global.css`                                     |
| Icono de la pestaña                  | `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` |
| Imágenes al compartir en Discord     | `public/og/` (PNG de 1200 × 630)                            |

Al cambiar un documento legal, pon la fecha nueva en `fecha`, arriba del archivo.

## Verla en tu PC

Necesitas [Node.js](https://nodejs.org) (versión LTS). En una terminal abierta en esta carpeta:

```
npm ci
npm run dev
```

La web queda en <http://localhost:4321> y se actualiza al guardar un cambio.

| Comando           | Qué hace                           |
| ----------------- | ---------------------------------- |
| `npm run check`   | Busca errores en el código         |
| `npm run build`   | Genera la versión final en `dist/` |
| `npm run preview` | Abre en tu PC esa versión final    |

Al instalar, npm puede avisar de vulnerabilidades moderadas en `css-what`. Solo se usa al compilar y no llega a la web publicada. No ejecutes `npm audit fix --force`: instalaría una versión antigua de Astro.

## Cómo se publica

Cada cambio en `main` pasa por `.github/workflows/deploy.yml`, que comprueba el código, compila la web y la publica en GitHub Pages. La dirección y las rutas se ajustan solas si cambia el nombre del repositorio o se añade un dominio propio.

## Créditos

Tipografías [Saira](https://github.com/Omnibus-Type/Saira) y [Archivo](https://github.com/Omnibus-Type/Archivo), con licencia SIL Open Font. Iconos de [Lucide](https://lucide.dev) y [Simple Icons](https://simpleicons.org). El logo y el nombre SoyNanobtw son de su dueño y no se pueden reutilizar.
