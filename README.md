# The Brothers Barbershop

Sitio de la barbería de Usera, Madrid. La [portada](https://thebrothers.es/) y la [tarjeta digital](https://thebrothers.es/tarjeta) se publican desde `public/` en Firebase Hosting.

## Desarrollo local

Con Firebase CLI instalado, ejecuta desde la raíz del repositorio

```sh
firebase emulators:start --only hosting --project thebrothers-6dc88
```

Abre [la portada local](http://127.0.0.1:4799/) y [la tarjeta local](http://127.0.0.1:4799/tarjeta). El sitio usa HTML, CSS y JavaScript estáticos. El emulador aplica las rutas de `firebase.json`.

## Mantenimiento

- En `public/index.html` están el catálogo de servicios, el equipo, las fotos, los contactos y los datos estructurados del negocio.
- En `public/app.js` se controlan las categorías, la galería, el horario de Madrid y las tarifas de temporada.
- En `public/tarjeta.html` están los accesos de reserva, teléfono, WhatsApp y redes sociales. Comprueba los enlaces de ambas páginas cuando cambie un contacto.
- Conserva la etiqueta de verificación de Google en la portada para mantener el acceso a Search Console. Actualiza `public/sitemap.xml` si añades páginas indexables.

## Publicación

Después de probar las dos páginas en móvil y escritorio, usa una cuenta autorizada para publicar únicamente Hosting

```sh
firebase deploy --only hosting --project thebrothers-6dc88
```

Comprueba también la redirección de `www.thebrothers.es/tarjeta` y la selección de servicios en Fresha.
