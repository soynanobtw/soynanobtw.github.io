---
layout: ../layouts/Legal.astro
titulo: Política de privacidad
descripcion: 'Qué datos guarda el bot de Discord de la comunidad SoyNanobtw, para qué los usa, durante cuánto tiempo y cómo pedir que se borren.'
imagen: privacidad.png
fecha: '2026-12-22'
resumen:
  - 'Si te dan un rol temporal, el bot guarda lo necesario para quitártelo a tiempo y mostrarte en la lista del panel: tu ID y tu nombre de usuario de Discord, el rol y la fecha de retiro. De GIFTER, que es permanente, no guarda ningún registro.'
  - Lo guarda cifrado en el PC de la persona que administra el bot, sin subirlo a ninguna nube.
  - No lee tus mensajes, no vende tus datos y no los usa para publicidad.
  - Tu registro se borra cuando el bot te quita el rol, y las copias de seguridad lo conservan unos días más. También puedes pedir que lo borremos antes.
escribir: 'Para preguntas sobre tus datos, o para pedir que los corrijamos o los borremos, escríbenos por mensaje directo en Instagram.'
---

## Introducción

Esta política explica qué datos usa el bot de Discord de la comunidad SoyNanobtw («el bot»), para qué y durante cuánto tiempo. También se aplica a esta página web.

La persona que administra la comunidad SoyNanobtw es la responsable de esos datos. Cuando aquí decimos «nosotros», nos referimos a ella. El equipo del servidor la ayuda a gestionar los roles y puede ver la lista del panel.

Discord trata tus datos por su cuenta, según su propia [Política de privacidad](https://discord.com/privacy).

## Información que recopila el bot

Toda la información le llega a través de Discord.

### Lo que guarda

Cuando el equipo te da un rol temporal desde el panel, el bot crea un registro con tu ID de usuario, tu nombre de usuario, el rol, el servidor y la fecha en que debe quitártelo. GIFTER es permanente y no tiene fecha, así que al darlo no se crea ningún registro. También guarda en qué canal y mensaje está el panel.

### Lo que usa en el momento y no guarda

- Tu ficha de miembro del servidor, con datos como tu nombre, tu apodo, tu avatar, tus roles y tu fecha de entrada. Discord se la envía cuando el equipo te elige en el panel y cuando el bot te da o te quita un rol.
- El miembro, el rol y la duración que se eligen en el panel, y el resultado del último cambio. Se ven en él hasta que se usa de nuevo, se pulsa «Limpiar» o pasan unos 10 minutos.
- El ID, los permisos y los roles de quien usa el panel, para comprobar que puede hacerlo. Su nombre se usa en las anotaciones que se explican abajo.
- La información del servidor que Discord envía al conectarse: canales, roles, permisos y quién está en un canal de voz. Esto último no lo usa para nada.

### Lo que deja anotado

- **En la ventana del programa.** Muestra quién dio o quitó cada rol, a quién y hasta cuándo, o que es permanente, además de los fallos. El bot no guarda esas líneas en ningún archivo.
- **En el registro de auditoría del servidor.** Es una función de Discord, y la ve quien tenga permiso para consultarla. Al darte un rol, el bot anota quién lo hizo desde el panel y la fecha de retiro, o que es permanente. Al quitártelo, anota quién lo hizo o que llegó la fecha.

### Lo que nos envías tú

Si nos escribes por Instagram, recibimos tu usuario y lo que nos cuentes. Lo usamos solo para atender tu mensaje.

### Lo que no recopila

El bot no recibe los mensajes que escribes en el servidor ni tus mensajes privados. Tampoco conoce tu correo, tu dirección IP, tus datos de pago ni tus cuentas de Kick, TikTok o Instagram.

## Finalidad del tratamiento de los datos

Usamos estos datos únicamente para:

- Dar roles y, en los temporales, cambiar o extender su duración y retirarlos.
- Mostrar en el panel los roles que se han dado desde él.
- Comprobar que quien usa el panel tiene permiso.
- Detectar y corregir fallos.

No los usamos para publicidad, para crear perfiles ni para entrenar sistemas de inteligencia artificial.

Si te protege el Reglamento General de Protección de Datos de la Unión Europea, la base legal es nuestro interés legítimo en gestionar los roles de la comunidad.

## Identificadores de usuarios, servidores y roles

Discord identifica cada cuenta, servidor, rol, canal y mensaje con un número, su ID. El bot guarda estos, junto con tu nombre de usuario:

| Dato                       | Para qué lo usa                                                             |
| -------------------------- | --------------------------------------------------------------------------- |
| ID de usuario              | Saber a quién debe quitarle el rol                                          |
| Nombre de usuario          | Reconocerte en la lista del panel                                           |
| ID del rol                 | Saber qué rol debe quitar                                                   |
| ID del servidor            | Saber en qué servidor tiene que actuar                                      |
| ID del canal y del mensaje | Encontrar el panel después de un reinicio. No identifican a ninguna persona |

El nombre de usuario es el que tenías cuando se te dio el rol o cuando se cambió o extendió su duración. Si te lo cambias en Discord, el registro conserva el anterior.

## Fechas de asignación y vencimiento

El bot guarda la fecha y la hora en que debe quitarte un rol temporal. Si el equipo cambia o extiende la duración, la fecha nueva sustituye a la anterior.

GIFTER no vence, así que no tiene fecha que guardar. Las fechas que tenía cuando era temporal se borraron al hacerse permanente, y el rol se conservó.

No guarda cuándo se te dio. Ese momento consta en el registro de auditoría de Discord y, hasta que se cierra, en la ventana del programa.

## Métodos de almacenamiento

Los registros se guardan cifrados en una base de datos local (SQLite), en el PC de la persona que administra el bot. Cada día que el bot está en marcha, guarda además una copia de seguridad cifrada de esa base de datos en el mismo PC. Ni la base de datos ni las copias se suben a ninguna nube.

Los roles temporales dados desde el panel también aparecen en el mensaje del panel, con el nombre de cada persona, el rol y la fecha de retiro. Ese mensaje está en Discord y lo puede ver quien tenga acceso a su canal.

## Tiempo de conservación de los datos

- **Hasta que el bot te quita el rol.** Lo hace en la fecha de retiro, o antes si el equipo lo quita desde el panel, y entonces borra el registro. Cada duración que se elige en el panel es de hasta 24 meses; si el equipo extiende el rol, se suma a la fecha que ya tenía y el registro dura hasta la nueva.
- **Si pierdes el rol de otra forma.** Si te lo quitan a mano en Discord, sales del servidor o el rol deja de existir, el registro se conserva hasta la fecha de retiro.
- **Si en esa fecha el bot no puede actuar.** Si está apagado, sin conexión, sin permiso o fuera del servidor, el registro se conserva hasta que pueda.
- **Copias de seguridad.** El bot conserva las copias de los 7 últimos días en que estuvo en marcha y borra las más antiguas. Un registro borrado sigue en las copias de los días anteriores hasta que estas se borran: si el bot funciona a diario, en una semana como mucho. Si nos pides que borremos tus datos, los quitamos también de las copias.
- **Registro de auditoría.** Discord conserva cada entrada 45 días.
- **Ventana del programa.** Sus líneas se pierden al cerrarla.
- **Si nos escribes.** Conservamos la conversación mientras haga falta para atenderte.
- **Si cerramos el bot.** Borraremos la base de datos, sus copias de seguridad y el mensaje del panel.

Al borrar un registro pueden quedar restos que el bot ya no usa en los archivos de la base de datos, por ejemplo hasta que se reutiliza el espacio que ocupaba. Esos restos también están cifrados.

## Acceso y seguridad de la información

- La base de datos y sus copias de seguridad están cifradas con AES-256-GCM.
- La clave que las descifra se guarda aparte, en el Administrador de credenciales de Windows de ese PC.
- Esos archivos solo pueden abrirlos la cuenta de Windows de la persona que administra el bot y los administradores de ese PC.
- El panel solo responde a quien tiene en Discord el permiso «Gestionar roles».
- La comunicación entre el bot y Discord viaja cifrada.

Ningún sistema es infalible. Si alguien accediera a los datos sin autorización, avisaríamos a Discord y a las personas afectadas según exijan la ley y las normas de Discord.

## Información compartida con terceros

No vendemos los datos ni los compartimos con nadie, salvo en estos casos:

- **Discord.** Recibe los cambios de rol, con su motivo, y lo que muestra el panel.
- **La ley.** Si una autoridad nos obliga, entregaremos lo que la ley exija.

Nuestro contacto es por mensaje directo en Instagram. Meta trata esas conversaciones según su [Política de privacidad](https://privacycenter.instagram.com/policy).

Esta página web está alojada en GitHub Pages. GitHub registra la dirección IP de quien la visita por motivos de seguridad, como indica en [su documentación](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages#data-collection), y la trata según su [Declaración de privacidad](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement). La web no usa cookies, analíticas ni contenido de terceros.

## Procedimiento para solicitar la eliminación de datos

1. Escríbenos por nuestro [contacto](#contacto) y pide que borremos tus datos. Indica tu ID de usuario de Discord o, si no lo sabes, tu nombre de usuario actual y el que tenías cuando recibiste el rol. Si hace falta, te pediremos que confirmes que la cuenta es tuya.
2. El equipo te quita el rol desde el panel y el bot borra tu registro en ese momento. Si ya no estás en el servidor o el rol ya no existe, lo borramos a mano. En los dos casos, lo borramos también de las copias de seguridad.
3. Atendemos la solicitud sin demora injustificada, conforme a las políticas de Discord y a la legislación aplicable, y te avisamos cuando esté hecho.

Sin ese registro, el bot no puede saber cuándo quitarte el rol. Por eso, borrar tus datos implica perder el rol temporal. GIFTER no deja registro en el bot, así que puedes conservarlo.

Las anotaciones del registro de auditoría pertenecen a Discord y no podemos borrarlas. Desaparecen a los 45 días.

## Derechos de los usuarios

Puedes pedirnos, gratis y sin dar explicaciones:

- Saber qué datos tuyos guarda el bot y recibir una copia.
- Corregirlos si están mal.
- Borrarlos.
- Que dejemos de usarlos o que no volvamos a asignarte roles con el bot.

Si la respuesta no te convence, puedes reclamar ante la autoridad de protección de datos de tu país.

El bot no está dirigido a menores de 13 años ni a quienes no alcancen la edad mínima que Discord exige en su país. Si crees que guarda datos de alguien así, avísanos y los borraremos.

## Cambios en la política

Si cambia la forma en que el bot usa los datos, actualizaremos esta página y su fecha de última actualización.
