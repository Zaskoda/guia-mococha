---
key: about
title: "Acerca de esta guía"
navTitle: "Acerca de la guía"
description: "Qué es Guía Mocochá, quién la hace, cómo verificamos la información y cómo agregar tu negocio o corregir un dato."
lead: "Una guía independiente y bilingüe de Mocochá, hecha por vecinos para vecinos, recién llegados y visitantes."
icon: book
---
## Qué es

La información sobre Mocochá está regada entre grupos de Facebook, mapas con datos viejos, anuncios de renta y lo que sabe cada quien. Esta guía la junta, la ordena y le pone fecha.

- **No es un sitio oficial.** No pertenece al Ayuntamiento ni a ningún partido, y no opina de política local. Para lo oficial, enlazamos a las fuentes oficiales.
- **No es una red social.** No hay cuentas, comentarios ni foro. Te mandamos a donde la comunidad ya platica.
- **No vende nada.** Aparecer es gratis. No hay anuncios pagados.
- **Está en español y en inglés**, porque el pueblo tiene vecinos y visitantes de los dos idiomas.

## Cómo trabajamos

1. **Verificado, no copiado.** Cada lugar del directorio debe estar confirmado en persona. No copiamos fichas de Google Maps.
2. **Con fuente y con fecha.** Al pie de cada página están las fuentes y la fecha de la última revisión.
3. **Honestidad con lo que no sabemos.** Lo que falta confirmar se marca así: {% tbd "ejemplo" %} En esta primera versión hay bastante.
4. **Privacidad.** No ponemos casas particulares en el mapa ni perfiles de personas sin su permiso por escrito. Si sales en una foto y quieres que la quitemos, se quita.
5. **Lo que cambia rápido, se enlaza.** Programas de fiestas, horarios de camión y ofertas viven en su fuente; aquí va lo que dura.

<h2 id="corregir">Agregar o corregir un dato</h2>

¿Tienes un negocio o das un servicio en Mocochá, Tekat o Toó? ¿Viste un error? ¿Sabes algo de lo marcado «por confirmar»?

<div class="note">

{% if site.contact.whatsapp or site.contact.email or site.contact.form %}
{% if site.contact.whatsapp %}- **WhatsApp:** [{{ site.contact.whatsapp }}](https://wa.me/{{ site.contact.whatsapp | replace("+", "") | replace(" ", "") }}){% endif %}
{% if site.contact.email %}- **Correo:** [{{ site.contact.email }}](mailto:{{ site.contact.email }}){% endif %}
{% if site.contact.form %}- **Formulario:** [abrir]({{ site.contact.form }}){% endif %}
{% else %}
{% tbd "El contacto de la guía (WhatsApp o formulario) se publicará aquí antes del lanzamiento." %}
{% endif %}

</div>

Para aparecer en el directorio necesitamos:

- Nombre del negocio o servicio y qué ofrece.
- Ubicación (calle y cruzamientos) u «a domicilio».
- Horario, teléfono o WhatsApp, y redes si tienes.
- Una foto, si quieres.
- Tu visto bueno para publicarlo.

## Quién la hace

La guía la inició un vecino de Mocochá con ayuda de herramientas de inteligencia artificial para investigar y redactar, y con la intención de que la revise y la continúe gente del pueblo. El código y los datos están en un repositorio que cualquiera de aquí podría retomar.

<div class="note note--warn">

**Sobre el español de esta versión.** Los textos en español de esta primera versión todavía no han sido revisados por una persona del pueblo. Si algo suena raro o no se dice así aquí, tienes razón tú: [dínoslo](#corregir).

</div>

## Créditos y licencias

Fotos, mapas y datos: en [Créditos]({{ 'credits' | href }}).
