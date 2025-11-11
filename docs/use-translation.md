# Documentación para la tradución
Los espacios de nombres se ubucan en la carpeta de `/public/locales/es` y en `/public/locales/en`. Dentro de estas se podrá poner diferentes archivos .json para agregar las claves y valor de las palabras que corresponden a un idioma. Separamos las que siempre hay em común en los archivos `common.json`, ya para los otros módulos se pueden crear otros archivos para agregarlos, por ejemplo, `client.json`.

# Proxy
Detecta el idioma del navegador: Utiliza la propiedad nextUrl.locale para determinar si la solicitud está buscando un idioma en particular.

Redirige a las rutas con prefijo de idioma: Si la ruta no tiene el prefijo del idioma, redirige automáticamente a la URL con el idioma predeterminado o el detectado.

Permite control centralizado de rutas: Este archivo centraliza todo el enrutamiento relacionado con la internacionalización.

Lib - Guía
https://next-intl.dev/docs/getting-started/app-router
https://nextjs.org/docs/app/guides/internationalization#routing-overview