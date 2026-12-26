---
layout: ../layouts/Legal.astro
titulo: Política de privacidad
descripcion: 'Qué datos guarda el bot de Discord de la comunidad SoyNanobtw, para qué los usa, durante cuánto tiempo y cómo pedir que se borren.'
imagen: privacidad.png
fecha: '2026-12-26'
resumen:
  - 'Si te dan un rol temporal, el bot guarda lo necesario para quitártelo a tiempo y mostrarte en la lista del panel: tu ID y tu nombre de usuario de Discord, el rol y la fecha de retiro. De GIFTER, que es permanente, no guarda fecha de retiro.'
  - 'Además, guarda durante 90 días un historial de lo que se hace con los roles: qué rol, a quién, quién lo hizo y cuándo. En él no hay nombres, solo los ID de Discord, y solo lo ve el equipo que gestiona los roles.'
  - 'Los avisos privados de /avisos están desactivados hasta que tú los activas. Si los activas, guarda solo que lo hiciste, cuándo y qué recordatorios te envió. Lo borra en cuanto los desactivas y, si dejas el servidor, en aproximadamente un día.'
  - 'Si impulsas el servidor y eliges un color en el panel de Boosters, guarda qué color elegiste y desde cuándo, para quitártelo si dejas de impulsar. Los avisos de Boosters, como los demás, están desactivados hasta que los activas.'
  - 'Si envías una confesión, una respuesta anónima o un reporte, el bot lo publica, o se lo pasa al equipo, sin conservar quién lo envió. Discord sí lo sabe, como con cualquier bot, y lo que escribes puede identificarte: lee abajo lo que el bot no puede garantizar.'
  - 'Si publicas anuncios oficiales con /ann (solo la persona propietaria del servidor y quien ella autoriza), el bot guarda cada anuncio y quién lo publicó, editó o eliminó, por su ID de Discord, durante 365 días; los borradores, 30 días. De quien lee los anuncios no guarda nada.'
  - 'Cuando entras en el servidor, el bot prepara tu bienvenida animada, una imagen con tu avatar y tu nombre de usuario, y la publica en el canal de bienvenidas, que ve todo el servidor, mencionándote solo a ti: no menciona a nadie más. El equipo también puede probarlas en un canal privado. El bot no guarda ni el avatar ni el nombre.'
  - Lo guarda todo cifrado en el PC de la persona que administra el bot, sin subirlo a ninguna nube.
  - No lee tus mensajes, no vende tus datos y no los usa para publicidad.
  - 'Tu registro se borra cuando el bot te quita el rol o ve que te lo quitaron a mano; el de tu color, cuando lo quitas o dejas de impulsar; y el historial, a los 90 días. Las copias de seguridad los conservan unos días más. También puedes pedir que los borremos antes.'
escribir: 'Para preguntas sobre tus datos, o para pedir que los corrijamos o los borremos, escríbenos por mensaje directo en Instagram.'
---

## Introducción

Esta política explica qué datos usa el bot de Discord de la comunidad SoyNanobtw («el bot»), para qué y durante cuánto tiempo. También se aplica a esta página web.

La persona que administra la comunidad SoyNanobtw es la responsable de esos datos. Cuando aquí decimos «nosotros», nos referimos a ella. El equipo del servidor la ayuda a gestionar los roles y puede ver la lista del panel y el historial.

Discord trata tus datos por su cuenta, según su propia [Política de privacidad](https://discord.com/privacy).

## Información que recopila el bot

Toda la información le llega a través de Discord.

### Lo que guarda

Cuando el equipo te da un rol temporal desde el panel, o registra con /registrar-suscripcion una suscripción que empezó antes, el bot crea un registro con tu ID de usuario, tu nombre de usuario, el rol, el servidor y la fecha en que debe quitártelo. GIFTER es permanente y no tiene fecha, así que al darlo no se crea ese registro. También guarda en qué canal y mensaje están el panel de roles y el de Boosters.

### Los colores de los Boosters

Si impulsas el servidor y eliges un color en el panel de Boosters, el bot crea un registro con tu ID de usuario, el ID del servidor, el ID del rol de color que elegiste y desde cuándo lo tienes. Si ya tenías uno de los colores del panel sin haberlo elegido en él, el bot puede apuntarlo igual cuando lo ve, al usar tú el panel o al comprobar si impulsas, y desde entonces lo trata como si lo hubieras elegido. Si cambias de color, el registro pasa al nuevo; si lo quitas, se borra. No guarda tu nombre. Si sales del servidor, apunta también desde cuándo no te encuentra.

### El historial de los roles

El bot también lleva un historial de lo que se hace con los roles. Cada entrada dice:

- Qué se hizo: dar un rol, cambiar o extender su duración, registrar una suscripción anterior (como «regularización administrativa»), quitarlo desde el panel, dar GIFTER, el retiro del bot al llegar la fecha, o que el bot vio que el rol se había quitado en Discord sin el panel y borró su fecha de retiro. Con los colores de los Boosters: elegir, cambiar o quitarse un color, que el bot lo retirara al dejar de impulsar, o que corrigiera su registro, por ejemplo porque el color se quitó a mano en Discord, el rol de color dejó de existir, la persona ya tenía ese color sin el panel o llevaba más de 30 días fuera del servidor.
- El rol, el servidor y a quién se le hizo, con sus ID.
- Quién lo hizo, con su ID, o que fue el bot.
- Cuándo, las fechas de retiro de antes y de después, si las había, y, en un cambio de color, cuál había antes.
- Si no se pudo hacer, el motivo, por ejemplo que Discord no lo permitió.

El historial no guarda nombres ni mensajes, solo esos ID, fechas y motivos. El equipo ve los nombres porque Discord los muestra al consultarlo.

Empezó vacío al ponerse en marcha. Lo que se hizo antes no se registró, y el bot no lo reconstruye.

### Los avisos privados

Con el comando /avisos, cualquier miembro del servidor puede pedir que el bot le escriba por mensaje privado cuando recibe un rol, cuando cambian o extienden su duración, aproximadamente 24 horas antes de que venza y cuando vence y se le retira. De GIFTER, solo cuando lo recibe. Están desactivados para todos hasta que cada persona pulsa «Activar avisos»: hasta entonces, el bot no le escribe.

Si los activas, el bot guarda:

- Tu ID de usuario, el ID del servidor y cuándo los activaste.
- De cada recordatorio que te envía, el ID del rol y la fecha de retiro a la que se refiere, para no enviártelo dos veces aunque el bot se reinicie.

No guarda tu nombre ni el texto de los avisos. Cada aviso dice qué pasó con tu rol, su nombre, su duración y sus fechas, en hora de República Dominicana, y trae un botón para desactivarlos.

### Los avisos de Boosters

Con /avisos también se pueden activar, aparte, los avisos de Boosters: un mensaje privado cuando empiezas a impulsar el servidor y otro cuando dejas de hacerlo y termina tu color exclusivo. Como los otros, están desactivados hasta que pulsas su botón, y al activarlos el bot no te escribe por lo que pasó antes.

Si los activas, el bot guarda tu ID de usuario, el ID del servidor, cuándo los activaste y si impulsabas el servidor la última vez que lo comprobó, para saber cuándo empiezas o dejas de hacerlo. No guarda tu nombre ni el texto de los avisos, y cada aviso trae un botón para desactivarlos.

### Las confesiones anónimas

Con /confesar, o con el botón «Enviar confesión» del panel de confesiones, cualquier miembro verificado que tenga acceso al canal de confesiones puede escribir una confesión en un formulario. El bot lo comprueba en cada envío y en cada botón, también si usas /confesar desde otro canal: quien no tiene acceso a ese canal no puede confesar, responder de forma anónima ni reportar. El bot la publica al momento en el canal de confesiones, como un mensaje suyo con un número («Confesión n.º 42») y sin tu nombre. Debajo de cada confesión se puede responder en público (en su hilo, con tu cuenta, como cualquier mensaje), responder de forma anónima (el bot publica la respuesta en el hilo, sin tu nombre) o reportarla al equipo.

De quien envía una confesión, una respuesta anónima o un reporte, el bot no conserva nada: ni tu ID de usuario, ni tu nombre, ni una huella que te identifique, ni la hora de tu envío, ni los datos de tu interacción con el formulario o el botón. Tampoco guarda el texto: solo está en el mensaje publicado en Discord. El bot no tiene ningún comando para averiguar quién escribió algo, tampoco para la persona que administra la comunidad ni para el equipo.

Si reportas una confesión o una respuesta, eliges un motivo de una lista y, si quieres, escribes una descripción (sin enlaces ni menciones). El equipo de moderación lo recibe en un aviso interno, en su canal privado, con el número de la publicación, el motivo y tu descripción, sin tu nombre: no te añade a ese aviso ni a su conversación, y los reportes de una misma publicación se juntan en el mismo aviso. Tu descripción solo está en ese aviso, en Discord: el bot no la guarda.

Hay que distinguir dos cosas:

- **Lo que queda publicado en Discord**: las confesiones y las respuestas anónimas (mensajes del bot, sin tu nombre), sus hilos, las respuestas en público y las reacciones (con tu nombre, como cualquier mensaje), y los avisos de los reportes con su descripción, en el canal privado del equipo. Están en los servidores de Discord, según su política, y se quedan hasta que el equipo los retira o los borra. Borrar lo que guarda el bot no los borra.
- **Lo que guarda NanoManager**, cifrado en el PC de la persona que lo administra, sin el texto ni a nadie que escriba, responda o reporte. Es lo necesario para que las respuestas, los reportes y la retirada funcionen:

- De cada confesión: su número, el canal y el mensaje donde está, su hilo de respuestas, cuántas respuestas anónimas lleva y si se retiró.
- De cada publicación reportada: cuál es, dónde está su aviso, si está abierto o cerrado y qué se decidió, cuántos reportes recibió y por qué motivos (sin quién ni cuándo), y lo que hizo el equipo: quién lo atendió, lo retiró, lo mantuvo o lo cerró, y cuándo. Las únicas personas que aparecen son las del equipo, por lo que hicieron.
- Los ajustes (las reacciones, las esperas y las palabras bloqueadas), el último número publicado y cuatro totales: confesiones, respuestas anónimas, reportes y retiradas. Nada de nadie.

Para frenar el spam, mientras está en marcha, el bot recuerda solo en su memoria, sin escribirlo en ningún archivo, que acabas de enviar algo, durante la espera (60 segundos entre dos confesiones y 15 entre dos respuestas anónimas, salvo que el equipo las cambie), y cuántos reportes has enviado en la hora en curso. No lo recuerda con tu ID, sino con una huella hecha con una clave al azar que cambia cada vez que el bot arranca y no se guarda en ningún sitio. Recuerda también, sin nadie, las huellas de los textos publicados en la hora en curso, para no publicar dos veces lo mismo, y cuántas confesiones y respuestas salieron en los últimos 10 minutos. Al reiniciarse, lo olvida todo.

Lo que el bot no puede garantizar:

- Discord sabe quién envía cada formulario y pulsa cada botón, como con cualquier bot, y lo trata según su propia política. Podría tener que entregarlo si una autoridad se lo exige.
- La confesión se publica al momento, así que su hora es la de tu envío. Si a esa hora había poca gente conectada, eso puede dar pistas.
- Lo que escribes, o cómo lo escribes, puede identificarte. Evita la información personal, tuya o de otras personas.
- Lo que haces con tu cuenta se ve con tu nombre, como siempre en Discord: responder en público, unirte al hilo de una confesión o seguirlo, y reaccionar.
- El bot funciona en el PC de la persona que lo administra, y quien controla ese PC podría cambiar el programa. El programa no tiene ninguna forma de identificar a quien escribe, y sus pruebas comprueban que no guarda nada de quien escribe, responde o reporta.
- Lo que se ve en tu pantalla, como la confirmación o el formulario abierto, puede verse en una captura o en una transmisión en directo.

### Los anuncios oficiales

La persona propietaria del servidor y quien ella autoriza, que además tiene en Discord el permiso «Gestionar servidor» o Administrador, pueden publicar anuncios oficiales con /ann. De cada anuncio, el bot guarda lo que lleva, para poder editarlo: su número, el canal y el mensaje donde está, el título, el texto, la categoría, los botones con enlace si los tiene, la mención elegida y, si lleva una imagen adicional, su nombre (la imagen no: está en el mensaje de Discord). Para /ann-historial guarda además el ID de usuario de quien lo publicó, de quien lo editó por última vez y de quien lo eliminó, con sus horas. De un anuncio eliminado solo conserva el título y esos datos.

Los borradores y las plantillas guardan lo mismo, sin imagen, con el ID de quien los guardó por última vez y cuándo.

De quien lee los anuncios, el bot no guarda nada: ni quién los ve, ni quién reacciona. La mención la elige quien publica (@everyone, @here o uno de los roles que permite el servidor), siempre después de confirmarla; lo escrito en el texto, aunque lleve @everyone o el nombre de alguien, no avisa a nadie.

### Las bienvenidas animadas

El bot sabe preparar una bienvenida animada: una imagen con el avatar de una persona, su nombre de usuario y un texto de bienvenida, sobre un fondo de temporada. Es la bienvenida pública de la comunidad: sustituye a la que daba otro bot.

Para darlas, Discord avisa al bot cuando alguien entra en el servidor. Ese aviso llega con un permiso que Discord llama «Server Members Intent», con el que también avisa cuando alguien sale o cambia su ficha de miembro (su apodo, su avatar o sus roles): el bot usa solo el aviso de entrada e ignora los demás al momento, sin guardarlos ni recordarlos, y tampoco pide la lista de miembros. Con cada entrada, el bot dibuja la bienvenida de esa persona y la publica en el canal de bienvenidas, que ve todo el servidor, **mencionando únicamente a esa persona**: el bot nunca menciona a nadie más, ni a @everyone, a @here o a ningún rol. Cuando el equipo las pone en modo de prueba, la publica en cambio en un canal privado del equipo, sin mencionarla: la persona no recibe ningún aviso y no ve ese canal. A los bots no les da la bienvenida, y a quien entra y sale varias veces, solo una cada 10 minutos: para eso recuerda su ID en la memoria del programa durante esos 10 minutos.

Además, quien tiene en Discord el permiso «Gestionar servidor» puede probarlas con /bienvenida-prueba, con su propia cuenta o con la de un miembro que elige. Para dibujarla, el bot pide a Discord el avatar de esa persona (el que usa en el servidor, si tiene uno) y usa su nombre de usuario y, si el equipo lo pone en los textos, su nombre visible. Lo hace todo en la memoria del PC que lo administra, sin escribirlo en ningún archivo, y se olvida al terminar. La bienvenida de prueba la ve solo quien la pide o, si así lo elige, se publica en un canal privado del equipo sin mencionar a nadie.

El bot no guarda nada de ninguna bienvenida: ni el avatar, ni el nombre, ni de quién era. Solo guarda la configuración (los canales, los textos, la temática y sus efectos) y los fondos de cada temática, que no tienen datos de nadie. Algunos fondos están hechos con inteligencia artificial a partir de una descripción, nunca con el avatar ni con datos de nadie.

### Lo que usa en el momento y no guarda

- Tu ficha de miembro del servidor, con datos como tu nombre, tu apodo, tu avatar, tus roles y tu fecha de entrada. Discord se la envía cuando el equipo te elige en el panel, cuando usas /avisos, el panel de Boosters o sus botones y cuando el bot te da o te quita un rol. Si activaste los avisos, el bot también la pide antes de enviarte cada uno y una vez al día, para comprobar que sigues en el servidor y que aún tienes el rol del que te avisa. Si tienes un rol temporal con fecha de retiro, la pide además una vez cada hora, para comprobar que lo conservas. De esa comprobación solo recuerda si tenías el rol o ya no estabas en el servidor, y únicamente mientras el programa está abierto: no lo guarda en ningún archivo.
- Si impulsas el servidor y desde cuándo, que también vienen en tu ficha de miembro. El bot los mira cuando usas el panel de Boosters y, si tienes un color o los avisos de Boosters, también al encenderse y después cada 15 minutos más o menos, para comprobar que sigues impulsando. Para eso pide a Discord tu ficha, y solo la tuya: no pide la lista de miembros. Discord sí le avisa de los cambios de las fichas, por el permiso de las bienvenidas, pero el bot no usa esos avisos para esto. «Mi estado Booster» te enseña esa fecha solo a ti. De esa comprobación solo guarda, si tienes los avisos de Boosters, si impulsabas; lo demás lo recuerda únicamente mientras el programa está abierto. Discord no dice cuántos impulsos tiene cada persona, y el bot no lo calcula.
- Si activaste los avisos, el canal de mensajes privados entre el bot y tú, para enviártelos.
- El miembro, el rol y la duración que se eligen en el panel, y el resultado del último cambio. Se ven en él hasta que se usa de nuevo, se pulsa «Limpiar» o pasan unos 10 minutos.
- Los permisos y los roles de quien usa los paneles o consulta el historial, para comprobar que puede hacerlo. Su ID queda en el historial cuando cambia un rol, y su nombre solo en las anotaciones que se explican abajo.
- Los filtros y la página que alguien del equipo elige al consultar el historial. Van en el propio mensaje de la consulta, que solo ve esa persona.
- El día en que empezó una suscripción anterior y sus meses, cuando alguien del equipo la registra con /registrar-suscripcion. Van en el mensaje que solo ve esa persona, hasta que pulsa «Registrar» o «Cancelar».
- Lo que escribes en el formulario de una confesión, una respuesta anónima o un reporte, solo el tiempo de comprobarlo y publicarlo, y tu ficha de miembro, que Discord envía con cada clic y con cada formulario. Con ella, el bot mira también si tienes acceso al canal de confesiones (por tus roles), sin guardarlo. Si el equipo pide un tiempo mínimo en el servidor para confesar, el bot mira tu fecha de entrada, sin guardarla.
- Lo que escribe en el formulario de /ann quien prepara un anuncio, y la imagen adicional que sube, solo en la memoria del programa, hasta que lo publica, lo cancela o pasa una hora sin usar la vista previa, o el bot se reinicia. Antes de publicar la imagen, el bot le quita sus metadatos, como el lugar donde se hizo la foto. Los permisos y los roles de quien usa /ann, para comprobar en cada clic que puede hacerlo.
- Cuando entras en el servidor, el aviso de Discord con tu ficha de miembro, y tu avatar y tu nombre para dibujar tu bienvenida, solo en la memoria del programa, mientras se dibuja y se envía; tu ID, 10 minutos, para no repetirla. Los avisos de salidas y de cambios de ficha, que llegan con el mismo permiso, el bot los ignora al momento. Para una bienvenida pedida por el equipo, el avatar y el nombre de la persona elegida, igual. Los permisos de quien la pide, para comprobar en cada clic que puede hacerlo.
- La información del servidor que Discord envía al conectarse: canales, roles, permisos y quién está en un canal de voz. Esto último no lo usa para nada.

### Lo que deja anotado

- **En la ventana del programa.** Muestra quién dio o quitó cada rol, a quién y hasta cuándo, o que es permanente, y de quién borró la fecha de retiro porque ya no tenía el rol, además de los fallos. También qué color de Booster se eligió o se retiró, sin decir a quién. De los avisos privados solo dice cuántas personas los tienen activados y qué aviso salió y de qué rol, sin decir a quién; de los de Boosters, cuántas personas los tienen y qué aviso salió, también sin decir a quién. De las confesiones no dice nada de cada una: solo los fallos, con su tipo y su código de Discord, nunca quién ni el texto. De los anuncios, solo su número y el canal donde se publicó, nunca quién ni el texto. De las bienvenidas, solo que se publicó una, si fue en el canal de prueba, y cómo (con una imagen animada, una fija o solo texto), nunca de quién. El bot no guarda esas líneas en ningún archivo.
- **En el registro de auditoría del servidor.** Es una función de Discord, y la ve quien tenga permiso para consultarla. Al darte un rol, el bot anota quién lo hizo, desde el panel o al registrar una suscripción anterior, y la fecha de retiro, o que es permanente. Al quitártelo, anota quién lo hizo o que llegó la fecha. Al darte o quitarte un color de Booster, anota si lo elegiste o quitaste tú desde el panel de Boosters o si fue el bot porque dejaste de impulsar. De las confesiones, Discord anota a nombre del bot la creación del hilo de cada una y su cierre si se retira; nunca quién la escribió.

### Lo que nos envías tú

Si nos escribes por Instagram, recibimos tu usuario y lo que nos cuentes. Lo usamos solo para atender tu mensaje.

### Lo que no recopila

El bot no recibe los mensajes que escribes en el servidor ni tus mensajes privados, tampoco lo que contestes a sus avisos: de ellos solo le llegan los clics en sus botones. Tampoco conoce tu correo, tu dirección IP, tus datos de pago, ni siquiera los de tus impulsos, ni tus cuentas de Kick, TikTok o Instagram.

## Finalidad del tratamiento de los datos

Usamos estos datos únicamente para:

- Dar roles y, en los temporales, cambiar o extender su duración y retirarlos.
- Comprobar que quien tiene una fecha de retiro conserva su rol, para no guardar fechas que ya no sirven.
- Mostrar en el panel los roles temporales que tienen fecha de retiro.
- Dejar que quien impulsa el servidor elija el color de su nombre, comprobar que sigue impulsando y quitarle el color cuando deja de hacerlo.
- Comprobar que quien usa los paneles o consulta el historial tiene permiso.
- Que el equipo pueda revisar quién hizo cada cambio de rol y cuándo, para resolver dudas o reclamaciones y detectar errores o abusos.
- Enviarte avisos privados sobre tus roles y, aparte, sobre tu boost, si los activas.
- Publicar las confesiones y las respuestas anónimas que envías, permitir reportarlas y que el equipo retire lo que incumpla las reglas.
- Publicar los anuncios oficiales de la comunidad, poder editarlos y saber quién publicó, editó o eliminó cada uno.
- Dar la bienvenida a quien entra en el servidor, y que el equipo pueda probarla antes en privado.
- Detectar y corregir fallos.

No los usamos para publicidad, para crear perfiles ni para entrenar sistemas de inteligencia artificial.

Si te protege el Reglamento General de Protección de Datos de la Unión Europea, la base legal es nuestro interés legítimo en gestionar los roles de la comunidad, también los colores de los Boosters, y en poder revisar cómo se gestionan. Para los avisos privados, también los de Boosters, es tu consentimiento, que das al activarlos y puedes retirar cuando quieras, desactivándolos. Para las confesiones, es tu decisión de enviar lo que quieres publicar y nuestro interés legítimo en moderarlas y en frenar el spam. Para los anuncios, es nuestro interés legítimo en informar a la comunidad y en saber quién de la administración publicó cada uno. Para las bienvenidas, es nuestro interés legítimo en dar y preparar bien la bienvenida de quien se une a la comunidad.

## Identificadores de usuarios, servidores y roles

Discord identifica cada cuenta, servidor, rol, canal y mensaje con un número, su ID. El bot guarda estos, junto con tu nombre de usuario:

| Dato                       | Para qué lo usa                                                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| ID de usuario              | Saber a quién debe quitarle el rol o el color, a quién se le hizo cada cambio del historial y quién activó los avisos privados  |
| Nombre de usuario          | Reconocerte en la lista del panel. No se guarda en el historial, en los colores ni en los avisos                                |
| ID de quien hizo el cambio | Saber en el historial quién lo hizo: alguien del equipo o, en los colores de Booster, la propia persona                         |
| ID del rol                 | Saber qué rol debe quitar, qué color elegiste, con qué rol se hizo cada cambio del historial y de qué rol era cada recordatorio |
| ID del servidor            | Saber en qué servidor tiene que actuar                                                                                          |
| ID del canal y del mensaje | Encontrar los paneles después de un reinicio. No identifican a ninguna persona                                                  |

El nombre de usuario es el que tenías cuando se te dio el rol, cuando se cambió o extendió su duración o cuando se registró tu suscripción anterior. Si te lo cambias en Discord, el registro conserva el anterior.

De las confesiones, el bot guarda los ID del canal, del mensaje y del hilo de cada una, que no identifican a ninguna persona. Nunca guarda el ID de usuario ni el nombre de quien escribe, responde o reporta.

De los anuncios, el bot guarda los ID del canal y del mensaje de cada uno y el ID de usuario de quien lo publicó, editó o eliminó, o guardó un borrador o una plantilla. Solo de quien usa /ann: nunca de quien los lee.

## Fechas de asignación y vencimiento

El bot guarda la fecha y la hora en que debe quitarte un rol temporal. Si el equipo cambia o extiende la duración, o registra una suscripción anterior, la fecha nueva sustituye a la anterior en tu registro. De una suscripción anterior no guarda el día en que empezó: solo la fecha de retiro que sale de él, a las 00:00 del día siguiente al vencimiento estimado.

El historial guarda, durante 90 días, cuándo se te dio, cambió, extendió o quitó cada rol, con la fecha de retiro de antes y la de después. Las horas se muestran en la de República Dominicana. Esos momentos constan también en el registro de auditoría de Discord y, hasta que se cierra, en la ventana del programa.

GIFTER no vence, así que no tiene fecha de retiro que guardar. En el historial queda cuándo se dio y quién lo dio. Las fechas que tenía cuando era temporal se borraron al hacerse permanente, y el rol se conservó.

Si activaste los avisos privados, el bot guarda también cuándo lo hiciste y, de cada recordatorio que te envió, la fecha de retiro a la que se refería. De los avisos de Boosters guarda cuándo los activaste.

De tu color de Booster, el bot guarda desde cuándo lo tienes y, si sales del servidor, desde cuándo no te encuentra. La fecha desde la que impulsas el servidor no la guarda: se la pregunta a Discord cada vez que la necesita.

## Métodos de almacenamiento

Los registros, el historial, los colores de los Boosters, los avisos privados y lo que guarda de las confesiones y de los anuncios se guardan cifrados, cada uno por separado, en una base de datos local (SQLite), en el PC de la persona que administra el bot. Cada día que el bot está en marcha, guarda además una copia de seguridad cifrada de los registros, otra del historial, otra de los colores, otra de las confesiones y otra de los anuncios, en el mismo PC. No hace copias de los avisos privados, tampoco de los de Boosters. Ni la base de datos ni las copias se suben a ninguna nube.

Los roles temporales con fecha de retiro también aparecen en el mensaje del panel, con el nombre de cada persona, el rol y la fecha de retiro. Ese mensaje está en Discord y lo puede ver quien tenga acceso a su canal. El panel de Boosters también está en un canal de Discord, pero no muestra datos de nadie: lo que responden sus botones solo lo ve quien los pulsa.

El historial no se publica en ningún canal. Quien tiene en Discord el permiso «Gestionar roles» puede consultarlo con el comando /historial, y la consulta solo la ve esa persona. Con /estadisticas, que también es solo para quien tiene ese permiso y solo lo ve quien lo pide, ve cuántos miembros tiene cada rol, los próximos vencimientos y las fechas de retiro de quien ya no conserva su rol. De los Boosters solo ve cifras, sin nombres: cuántos hay, cuántos impulsos tiene el servidor y cuántas personas tienen cada color.

Las confesiones y las respuestas anónimas se publican en el canal de confesiones, y las ve quien tenga acceso a ese canal, también otros bots del servidor: el texto, no quién lo envió. Los reportes llegan como avisos internos a un canal privado del equipo de moderación, sin decir quién escribió ni quién reportó, y los ve solo quien tiene acceso a ese canal. Con /confesiones-estadisticas, la persona propietaria y el equipo de las confesiones ven cuántas confesiones, respuestas, reportes y retiradas hay, nunca por persona.

Los anuncios se publican en su canal y los ve quien tenga acceso a él. /ann-historial, con quién publicó, editó o eliminó cada uno, solo lo puede pedir quien puede usar /ann, y la respuesta solo la ve esa persona.

La configuración de las bienvenidas y sus fondos se guardan sin cifrar en el mismo PC, porque no tienen datos de nadie. Las bienvenidas se publican en el canal de bienvenidas, que ve todo el servidor; las de prueba, en el canal privado del equipo, y las ve solo quien tiene acceso a él.

Los avisos privados te llegan por mensaje privado de Discord, y solo los ves tú. Con /avisos, cada persona ve y cambia solo los suyos, en un mensaje que solo ve ella.

## Tiempo de conservación de los datos

- **Hasta que el bot te quita el rol.** Lo hace en la fecha de retiro, o antes si el equipo lo quita desde el panel, y entonces borra el registro. Cada duración que se elige en el panel es de hasta 24 meses; si el equipo extiende el rol, se suma a la fecha que ya tenía y el registro dura hasta la nueva.
- **Si te quitan el rol a mano en Discord.** El bot lo comprueba cada hora: si ve que ya no lo tienes y 10 minutos después sigues sin él, borra el registro y lo anota en el historial.
- **Si sales del servidor o el rol deja de existir.** El registro se conserva hasta la fecha de retiro. Si vuelves al servidor sin el rol, se borra como en el punto anterior.
- **Si en esa fecha el bot no puede actuar.** Si está apagado, sin conexión, sin permiso o fuera del servidor, el registro se conserva hasta que pueda.
- **Historial.** Cada entrada se borra sola al cumplir 90 días. Las copias del historial se borran al cumplir 7 días, así que una entrada puede seguir en ellas hasta 7 días más. El bot hace esta limpieza al encenderse, antes incluso de conectarse a Discord, y después cada minuto, aunque Discord no responda. Si algo impide borrar una entrada o una copia, lo vuelve a intentar cada minuto; mientras tanto, esa entrada ya no aparece al consultar el historial. Restaurar una copia no recupera lo que ya había caducado.
- **Avisos privados.** Que los activaste se guarda hasta que los desactivas, con /avisos o con el botón de cualquier aviso, y en ese momento se borra, junto con los recordatorios apuntados. Si sales del servidor, el bot deja de escribirte y lo borra igual: antes de enviarte cada aviso comprueba que sigues en el servidor y, mientras está en marcha, lo comprueba también una vez al día, así que lo borra en aproximadamente un día. Si vuelves cuando ya lo borró, estarán desactivados hasta que los actives de nuevo. Como no forman parte de las copias de seguridad, restaurar una copia no los vuelve a activar. Cada recordatorio apuntado se borra además cuando su fecha de retiro deja de existir: cuando se te quita el rol o cambia su fecha. Los mensajes que ya te envió siguen en tus mensajes privados de Discord hasta que los borres tú.
- **Colores de Booster.** El registro dura mientras tengas el color. Se borra cuando lo quitas con «Quitar color», cuando el bot te lo retira porque dejaste de impulsar y cuando ve que ya no lo tienes, por ejemplo porque alguien te lo quitó a mano o el rol de color dejó de existir. Si eliges otro, el registro pasa a ese. Si sales del servidor, lo borra a los 30 días; si vuelves antes, comprueba otra vez si impulsas y si conservas el color. De las copias de los colores, el bot conserva las de los 7 últimos días en que estuvo en marcha, como las de los registros: un color quitado sigue en las copias de los días anteriores hasta que estas se borran, en una semana como mucho si el bot funciona a diario.
- **Avisos de Boosters.** Como los otros avisos privados: lo que guarda se borra en cuanto los desactivas, con /avisos o con el botón de cualquier aviso. Si sales del servidor, el bot deja de escribirte y lo borra cuando lo comprueba: mientras está en marcha, en unos 15 minutos. Tampoco forman parte de las copias de seguridad, así que restaurar una copia no los vuelve a activar.
- **Copias de seguridad de los registros.** El bot conserva las copias de los 7 últimos días en que estuvo en marcha y borra las más antiguas. Un registro borrado sigue en las copias de los días anteriores hasta que estas se borran: si el bot funciona a diario, en una semana como mucho. Si alguna vez hay que restaurar una copia porque la base de datos se dañó, la base dañada se aparta y se borra a los 7 días.
- **Confesiones.** Lo que el bot guarda de cada confesión (qué mensaje es) se borra a los 365 días de publicarse, y lo de cada publicación reportada, a los 30 días de lo último que pasó con ella (un reporte o algo que hizo el equipo). Las copias de las confesiones se borran al cumplir 7 días, así que lo borrado puede seguir en ellas hasta 7 días más. Pasado ese año, la confesión sigue en Discord, pero ya no admite respuestas anónimas ni reportes desde el bot. El mensaje publicado se queda en Discord hasta que el equipo lo retira o lo borra. Lo que el bot recuerda en memoria dura lo que dura la espera, o la hora en curso, y se pierde al reiniciarse.
- **Anuncios.** Lo que el bot guarda de cada anuncio se borra a los 365 días de publicarse, y cada borrador, a los 30 días de guardarse por última vez; las plantillas, hasta que alguien las elimina. Las copias de los anuncios se borran al cumplir 7 días, así que lo borrado puede seguir en ellas hasta 7 días más. El mensaje publicado se queda en Discord hasta que se elimina: borrar lo que guarda el bot no lo borra.
- **Bienvenidas.** El bot no guarda nada de ellas. La que se publica, en el canal de bienvenidas o en el privado del equipo, se queda en Discord hasta que el equipo la borra; si es la tuya, puedes pedirnos que la borremos.
- **Si nos pides que borremos tus datos.** Los quitamos del registro, de los colores, del historial, de los avisos privados y de todas las copias, sin esperar a esos plazos. Las copias que no se pueden revisar, por ejemplo porque están dañadas, se borran enteras.
- **Registro de auditoría.** Discord conserva cada entrada 45 días.
- **Ventana del programa.** Sus líneas se pierden al cerrarla.
- **Si nos escribes.** Conservamos la conversación mientras haga falta para atenderte.
- **Si cerramos el bot.** Borraremos la base de datos, el historial, los colores, los avisos privados, lo que guarda de las confesiones y de los anuncios, sus copias de seguridad y los mensajes de los paneles.

Al borrar un registro, un color, una entrada del historial, lo que guardaba de tus avisos privados o lo de una confesión, un reporte o un anuncio, el bot sobrescribe con ceros el espacio que ocupaba en la base de datos, en lugar de dejarlo ahí hasta que se reutilice, así que no quedan restos que se puedan recuperar de ella. Lo que sigue en las copias de seguridad desaparece cuando estas se borran, en los plazos de arriba.

## Acceso y seguridad de la información

- La base de datos y sus copias de seguridad están cifradas con AES-256-GCM.
- La clave que las descifra se guarda aparte, en el Administrador de credenciales de Windows de ese PC.
- Esos archivos solo pueden abrirlos la cuenta de Windows de la persona que administra el bot y los administradores de ese PC.
- El panel de roles, el historial, /estadisticas, /registrar-suscripcion y /panel-boosters solo responden a quien tiene en Discord el permiso «Gestionar roles», y el bot lo vuelve a comprobar en cada clic.
- El panel de Boosters solo deja elegir color a quien impulsa el servidor, solo cambia el color de quien lo usa y nunca da un rol de color con más permisos que cualquier miembro, ni en el servidor ni en ningún canal.
- /avisos y los botones de los avisos solo cambian los avisos de quien los usa.
- /panel-confesiones, /confesiones-config, /confesiones-estadisticas, /confesiones-pausar y los botones de los reportes solo responden a la persona propietaria del servidor y a quien ella nombre para las confesiones con el permiso «Gestionar mensajes», y el bot lo vuelve a comprobar en cada clic. Tener el permiso de Administrador no basta, y ninguna cuenta bot puede usarlos, tenga los roles que tenga. Ninguno sirve para saber quién escribió algo.
- /ann, /ann-editar, /ann-eliminar y /ann-historial solo responden a la persona propietaria del servidor y a quien ella autoriza, si además tiene el permiso «Gestionar servidor» o Administrador, y el bot lo vuelve a comprobar en cada clic.
- /bienvenida-configurar, /bienvenida-prueba, /bienvenida-tema, /bienvenida-activar y /bienvenida-desactivar solo responden a quien tiene en Discord el permiso «Gestionar servidor», y el bot lo vuelve a comprobar en cada clic.
- La comunicación entre el bot y Discord viaja cifrada.

Ningún sistema es infalible. Si alguien accediera a los datos sin autorización, avisaríamos a Discord y a las personas afectadas según exijan la ley y las normas de Discord.

## Información compartida con terceros

No vendemos los datos ni los compartimos con nadie, salvo en estos casos:

- **Discord.** Recibe los cambios de rol, con su motivo, lo que muestran los paneles, /estadisticas, /registrar-suscripcion y las consultas del historial y, si los activaste, los avisos privados que te envía el bot, también los de Boosters. También las confesiones, las respuestas anónimas y los reportes que publica el bot, los anuncios oficiales y las bienvenidas, y sabe quién envió cada formulario.
- **La ley.** Si una autoridad nos obliga, entregaremos lo que la ley exija.

Nuestro contacto es por mensaje directo en Instagram. Meta trata esas conversaciones según su [Política de privacidad](https://privacycenter.instagram.com/policy).

Esta página web está alojada en GitHub Pages. GitHub registra la dirección IP de quien la visita por motivos de seguridad, como indica en [su documentación](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages#data-collection), y la trata según su [Declaración de privacidad](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement). La web no usa cookies, analíticas ni contenido de terceros.

## Procedimiento para solicitar la eliminación de datos

Para dejar de recibir avisos privados no hace falta escribirnos: desactívalos con /avisos o con el botón de cualquier aviso, y el bot borra al momento lo que guardaba de ellos. Para quitarte el color de Booster, tampoco: pulsa «Quitar color» en el panel de Boosters y el bot borra su registro al momento.

1. Escríbenos por nuestro [contacto](#contacto) y pide que borremos tus datos. Indica tu ID de usuario de Discord o, si no lo sabes, tu nombre de usuario actual y el que tenías cuando recibiste el rol. Si hace falta, te pediremos que confirmes que la cuenta es tuya.
2. El equipo te quita el rol desde el panel y el bot borra tu registro en ese momento. Si ya no estás en el servidor o el rol ya no existe, lo borramos a mano. En los dos casos, lo borramos también de las copias de seguridad. Si tienes un color de Booster, el equipo también te lo quita en Discord.
3. Borramos del historial, y de sus copias, todas las entradas sobre ti, y lo que guardaba de tus colores y de tus avisos privados: dejas de recibirlos. Si formas parte del equipo, lee también el apartado siguiente.
4. Atendemos la solicitud sin demora injustificada, conforme a las políticas de Discord y a la legislación aplicable, y te avisamos cuando esté hecho.

Primero se limpian las copias de seguridad y después la base de datos, para que ninguna copia que se restaure después pueda devolver lo borrado.

Sin ese registro, el bot no puede saber cuándo quitarte el rol. Por eso, borrar tus datos implica perder el rol temporal. GIFTER no necesita registro para conservarse, así que puedes mantenerlo. Con el color de Booster pasa lo mismo que con los roles temporales: sin su registro, el bot no sabría quitártelo cuando dejes de impulsar, así que también lo pierdes, aunque puedes volver a elegirlo.

Las anotaciones del registro de auditoría pertenecen a Discord y no podemos borrarlas. Desaparecen a los 45 días.

### Las confesiones

De las confesiones, las respuestas anónimas y los reportes, el bot no guarda nada que te identifique, así que no puede encontrar los tuyos ni darte una copia de ellos: no sabe cuáles son. Si quieres que se retire una confesión o una respuesta, porque la escribiste tú o porque habla de ti, repórtala con su botón «Reportar» o escríbenos por nuestro [contacto](#contacto) con su número. El equipo la retira por su contenido, sin que nadie tenga que saber quién la escribió: queda el número, sin el texto. Si eres del equipo de moderación, lo que hiciste en los avisos de reportes se guarda con tu ID; si lo pides, lo borramos y queda sin decir quién fue.

### Si formas parte del equipo

Si gestionas roles con el panel o con /registrar-suscripcion y nos pides que borremos tus datos:

- Borramos tu registro, si tienes un rol temporal, y todas las entradas del historial sobre ti, como con cualquier otra persona.
- Las entradas de lo que hiciste con los roles de otras personas no se borran, porque forman parte del historial de esas personas: dicen qué rol se les dio, cambió o quitó, y cuándo. En ellas quitamos tu ID y ponemos en su lugar una marca que solo dice que lo hizo «alguien que pidió borrar sus datos». No guardamos en ningún sitio a quién corresponde esa marca. Esas entradas se borran al cumplir 90 días, como las demás.
- Si publicaste, editaste o eliminaste anuncios, o guardaste borradores o plantillas, hacemos lo mismo: quitamos tu ID y ponemos esa marca. Los anuncios se quedan publicados.
- Hacemos lo mismo en todas las copias de seguridad del historial.
- Si después vuelves a usar el panel, lo que hagas a partir de entonces se registra con tu ID, como el resto del equipo.
- Las anotaciones del registro de auditoría de Discord incluyen tu nombre en los cambios de rol que hiciste desde el panel o con /registrar-suscripcion. No podemos borrarlas: siguen allí hasta que Discord las borra, a los 45 días. Hasta entonces, quien pueda consultar ese registro podría relacionar con ellas las entradas marcadas del historial.

## Derechos de los usuarios

Puedes pedirnos, gratis y sin dar explicaciones:

- Saber qué datos tuyos guarda el bot, también en el historial, en los colores y en los avisos privados, y recibir una copia.
- Corregirlos si están mal.
- Borrarlos.
- Que dejemos de usarlos o que no volvamos a asignarte roles con el bot.

Tu consentimiento a los avisos privados, también a los de Boosters, puedes retirarlo cuando quieras sin pedírnoslo: basta con desactivarlos.

De las confesiones no hay datos tuyos que darte, corregir o borrar, porque el bot no conserva quién las escribe. Para retirar una confesión, mira el apartado anterior, «Las confesiones».

Si la respuesta no te convence, puedes reclamar ante la autoridad de protección de datos de tu país.

El bot no está dirigido a menores de 13 años ni a quienes no alcancen la edad mínima que Discord exige en su país. Si crees que guarda datos de alguien así, avísanos y los borraremos.

## Cambios en la política

Si cambia la forma en que el bot usa los datos, actualizaremos esta página y su fecha de última actualización.
