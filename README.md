# TRIBURIA — Expedientes de la informalidad

Primera versión web jugable. Unidad de Investigación Fiscal ficticia. Simulación educativa, no es SUNAT ni una plataforma oficial. Personajes, documentos y cifras de casos inventados.

## Abrir en Windows
1. Extrae todo el ZIP en una carpeta nueva (no en Unity).
2. Abre `index.html` con Chrome o Edge. Conserva `assets`, `style.css`, `data.js` y `app.js` juntos.
3. Si prefieres editar desde VS Code: Archivo > Abrir carpeta > TRIBURIA_WEB. Puedes usar Live Server, o, si tienes Python, `python -m http.server 8000` y abrir `http://localhost:8000`.
4. No requiere npm, React, Firebase ni conexión a internet para jugar. Los enlaces oficiales de la biblioteca sí requieren conexión. Al cambiar de ruta/origen/navegador el guardado puede no aparecer: el progreso es local y depende del navegador. No se comparte entre equipos. Nueva investigación reemplaza la anterior.

## Archivos
- `index.html`: punto de entrada.
- `style.css`: interfaz y adaptación a pantalla.
- `data.js`: caso 001, 20 evidencias, 6 personajes, preguntas y requisitos, solicitudes, biblioteca y evaluaciones.
- `app.js`: motor de estado, vistas, reglas de desbloqueo, tablero, laboratorio, guardado y evaluación.
- `assets/`: recortes de una imagen de concepto generada para el proyecto. Personajes ficticios; no representan personas reales.

## Alcance
Caso 001: El negocio de las dos cajas. Investigar, formular preguntas, solicitar documentos con finalidad pertinente, cruzar información, registrar vínculos, conciliar, redactar informe y aplicar lo aprendido a situaciones nuevas. Guías voluntarias, dos niveles de pistas. No necesita IA. Las conversaciones están escritas y se desbloquean con requisitos; las acusaciones infundadas afectan la evaluación. El texto libre se exporta para revisión humana, no se evalúa semánticamente. Los casos 002–005 son sinopsis de futuras investigaciones, no jugables. No incluye homicidios jugables, audio, autenticación real ni panel remoto de resultados.

## Evaluación
Los puntajes se calculan mediante reglas explícitas. El diagnóstico y la evaluación posterior constan de cuatro situaciones distintas y son instrumentos exploratorios; no están validados. CSV exportado por sesión con código, sin nombre. El informe TXT sí incluye alias. No se recopila información remota. Las guías no penalizan. Para un piloto, obtener consentimiento y recopilar exportaciones voluntariamente; no inferir eficacia causal con una sola sesión.

## Referencias de consulta
- SUNAT — Boleta de venta: https://emprender.sunat.gob.pe/comprobantes-libros/comprobantes-pago/boleta-venta
- SUNAT — Boleta electrónica: https://cpe.sunat.gob.pe/tipos_de_comprobantes/boleta
- SUNAT — Facultad de fiscalización: https://emprender.sunat.gob.pe/acciones-sunat/facultad-fiscalizacion/facultad-fiscalizacion
- SUNAT — Código Tributario: https://www.sunat.gob.pe/legislacion/codigo/

El caso no calcula tributos ni impone sanciones reales. Las operaciones de ejemplo tienen importes brutos, sin cálculo de IGV. Una medida legal requiere procedimiento y autoridad competente.

## Pruebas
Se probó en Chromium con el HTML autocontenido cargado en un documento de prueba y almacenamiento local emulado por restricciones del entorno: ruta positiva completa, 20 evidencias, tablero, conciliación, informe, evaluación posterior y exportación CSV. La persistencia real y apertura como archivo local deben comprobarse en tu navegador. No se ha publicado aún en internet.

## Versión 2
Registro local con cargo, bienvenida y sinopsis, chat con respuestas escalonadas y orden cronológico, panel desplazable. No hay IA ni autenticación remota: las líneas de entrevista son escritas y las respuestas aparecen con retardo. La advertencia de ficción se mantiene al inicio y los documentos llevan identificación discreta sin validez oficial. El progreso V1 se puede recuperar si se conserva el mismo origen y ruta.

## Versión 3 — Investigación guiada y archivo documental
- Conserva el almacenamiento de V2 (`triburia-investigacion-v1`). Se amplía el estado sin cambiar el identificador. Usa la misma ubicación del index.html y el mismo navegador para intentar conservar tu avance. Haz copia de la carpeta antes de reemplazar los archivos; no inicies otra investigación si deseas continuar la actual.
- Orientación contextual en la central y la guía, acceso a pistas en documentos y líneas reservadas, cronología por fecha documental y alertas según los hallazgos.
- Preguntas libres mediante reconocimiento de temas, no IA generativa. Si la pregunta es ambigua o no pertenece al caso, se pide aclaración. Las preguntas desbloqueadas previamente siguen disponibles. Las acusaciones infundadas restringen el canal y se puede rectificar sin borrar la observación ética. Se incluyen 12 líneas secundarias sobre motivaciones, control, formación, confianza y prevención.
- Formatos diferenciados de extractos, comunicaciones, contratos, declaraciones, cuaderno y capturas de pagos; todos son representaciones originales de datos del expediente, no documentos oficiales. Las anotaciones por evidencia se guardan y exportan con las notas.
- Se mantienen las 20 evidencias y los cálculos, seis entrevistados y la evaluación educativa. No incorpora retratos adicionales, audio, tablero arrastrable ni otro caso jugable. No requiere dependencias.
- Se verificó la ruta completa en Chromium y la recuperación de una sesión de V2 usando almacenamiento emulado. Se verificaron también el chat libre, las líneas bloqueadas, la rectificación y las anotaciones. El almacenamiento real en el navegador del usuario sigue pendiente de comprobar.

## Versión 4 — Mesa detectivesca y comunicaciones
- Conserva el guardado y los 20 documentos. El tablero admite piezas arrastrables, hipótesis propias y vínculos con motivos, con posiciones persistentes. Usa la franja superior o las flechas del teclado para mover piezas. Los documentos deben estar revisados para fijarlos. Una pieza enlazada no se puede retirar hasta quitar su vínculo.
- Cuatro comunicaciones de voz con transcripción se activan por hallazgos ya existentes. La lectura usa síntesis de voz del navegador si está disponible; no son grabaciones. El ambiente sonoro es una síntesis simple opcional, se activa manualmente y se detiene al cambiar de pestaña.
- No incorpora fotografías nuevas ni otro expediente jugable. No cambia la lógica de evaluación ni las evidencias.

## V4.1 — Personalidades de entrevista
Seis perfiles de conversación con respuestas diferenciadas a saludos, cumplidos, despedidas, agradecimientos, disculpas, comentarios personales, insultos y preguntas sobre el estado de ánimo. Respuestas de seguimiento limitadas al contexto y variación según mensajes anteriores. No es IA generativa; no inventa hechos del expediente ni desbloquea documentos con conversación social. Conserva el mismo almacenamiento y las reglas del caso.

## V4.2 — Conexiones y voz
Pulsa Conectar en dos piezas diferentes para abrir el formulario de tipo y justificación. La primera queda resaltada; puedes cancelar la selección. El formulario antiguo también sigue disponible. Las conexiones y posiciones conservan el guardado anterior. Las llamadas ofrecen un selector de voces en español, sugieren una voz femenina por nombre y no reproducen una voz desconocida automáticamente. El navegador no expone un campo de género; la disponibilidad depende de Windows/Chrome y se puede elegir otra voz. El chat y el caso no cambian.

## V4.3 — Llamadas entrantes y colores
Las llamadas se ofrecen automáticamente una sola vez por evento durante la investigación, permanecen 25 segundos y se guardan en Comunicaciones si no se atienden. No cierran documentos abiertos ni bloquean el chat. El timbre funciona con Ambiente activado. La voz depende de las voces instaladas en el navegador: Helena intenta usar una voz femenina identificable; si falla, queda la transcripción. El contacto recuperado de Mateo se presenta como número desconocido. No se añaden requisitos para resolver el expediente. La leyenda está encima del tablero y en la ventana de conexión, con vista previa del color según el tipo.

## V4.4 — Comunicaciones anónimas
Dos llamadas narrativas nuevas en el expediente 001 tras revisar EV-06 y EV-15. Se ofrecen una sola vez y no bloquean ni modifican pruebas, puntuación o conclusión. Se pueden recuperar como mensajes de voz del archivo narrativo; registrar una incidencia añade una respuesta de Helena al terminal. La identidad del interlocutor queda sin verificar. La lectura de voz es opcional, con selección independiente de Helena y tono más bajo si el motor lo admite; sigue dependiendo de las voces disponibles en el dispositivo.

## V5 — La última transmisión
- En Expedientes, abre 002. Disponible sin cerrar 001. Se conserva el estado original con su clave anterior; 002 usa una clave separada vinculada al código de investigador. Para recuperar partidas conserva la misma carpeta, archivo y navegador. No uses Nueva investigación si deseas conservar el perfil.
- Caso 002: 20 documentos, 6 entrevistados, preguntas libres por palabras clave, 4 solicitudes, llamadas automáticas, guía, anotaciones, cronología, conciliación, conexiones justificadas, informe y transferencia a la vida cotidiana. El caso termina con una conclusión tributaria y una derivación penal, no con la identificación del autor del fallecimiento. Las voces dependen del navegador. El tablero de 002 es una versión de fichas y vínculos registrados, todavía no arrastrable como el de 001. Los personajes nuevos utilizan iniciales. Los expedientes 003–005 permanecen pendientes.
- Evaluación: reglas de cifras, decisiones y grupos documentales; motivación libre requiere revisión humana. Los resultados del segundo caso son exportables por separado. No representa un procedimiento oficial ni determina impuestos o sanciones.
- Prueba en Chromium con almacenamiento emulado: acceso a ambos expedientes, 20 evidencias del 002, solicitudes y entrevistas, cálculo, informe con resultado esperado, retorno a 001 sin modificar documentos revisados. No se ha probado persistencia real en Windows ni la síntesis de voz instalada.

## V6 — Archivo reservado
- Actualizar V5 copiando app.js, case2.js, style.css, README.md y los dos medios de assets/ a la misma carpeta. No borrar data.js, index.html ni las imágenes anteriores.
- Registro de varias credenciales locales. Se importa automáticamente el perfil activo de V5 y se conserva su clave de caso 002. El almacenamiento no es autenticación ni sincronización en la nube. Mantener la misma URL y navegador.
- Inicio: registrar, iniciar partida, seleccionar perfil, consultar manual; bienvenida y diagnóstico antes del selector. La guía contextual anterior sigue disponible.
- Caso 002 visible pero bloqueado hasta la presentación definitiva del informe de 001, incluso si se había iniciado en V5; el progreso de 002 se conserva. No se requiere puntuación mínima. Los casos 003–005 siguen sin implementar.
- Archivo audiovisual: AV-001 es un clip animado de la imagen preexistente del café; AV-002 es lectura sintética de la transcripción LT-02. No son grabaciones originales ni pruebas independientes, no suman al total de 20 evidencias y no son obligatorios para cerrar el caso. Las notas se guardan por perfil y expediente. No incluye todavía video POV grabado, actores ni visita 3D.
- Estética oscura y roja con tipografías del sistema. Los documentos conservan identificación discreta de ficción. Se diferencian también los formatos de varios documentos de 002.
- Prueba: Chromium con almacenamiento emulado validó registro, selector, bloqueo, acceso tras resultado, observaciones y recuperación del perfil. La reproducción multimedia local fue bloqueada por el entorno de prueba; verificar en Chrome del usuario. FFmpeg verificó codificación de ambos medios.


## V7
Caso 003 jugable tras cierre de 001 y 002. Guardado por código de investigador. 20 evidencias, seis entrevistados, solicitudes, laboratorio, informe y llamadas. Visita documental sin video nuevo; tablero de vínculos por formulario. Copiar app.js, case3.js e index.html; conservar los demás archivos.

## V7.1 — GitHub Pages
El proyecto incluye las imágenes originales y los dos medios. Copiar el contenido a la raíz del repositorio, incluido .nojekyll. En Inicio, Exportar partidas descarga todos los perfiles y expedientes 001–003 guardados. Importar reemplaza las partidas locales tras confirmación y descarga de una copia previa. No subir el JSON al repositorio. El guardado usa localStorage: no hay sincronización entre dispositivos ni autenticación remota. Mantener la misma URL y navegador. El repositorio público contiene datos narrativos y soluciones; no publicar datos personales ni claves.


## V8 — El precio del silencio
Expediente 004 tras cierre de 003. 20 evidencias, 6 entrevistados, 4 solicitudes, 4 llamadas, laboratorio, informe y evaluación. Guardado independiente incluido en respaldo. No incluye nuevos retratos o clips; trabajo de campo documental. Conservar assets y casos anteriores.

## V9 — El hospital que nunca llegó
Cinco expedientes disponibles por orden de cierre. HSP-05 aborda presupuesto, desembolsos, anticipo, ejecución, transparencia y cumplimiento voluntario. Guardado local independiente 005 y respaldo compatible con V8. La resolución económica no determina autoría penal. Los documentos son ficticios.

## V10 — Archivo fotográfico y tablero ampliado
20 retratos ficticios nuevos y 4 portadas de referencia recortadas de arte conceptual. Casos 002–005 con tablero arrastrable, hilos según relaciones, selección de dos piezas, persistencia de posiciones. Se mantienen las claves de almacenamiento, el esquema de respaldos y las reglas de desbloqueo. Las imágenes no constituyen pruebas adicionales ni alteran el resultado. No se incluyen videos nuevos ni grabaciones humanas.


## V11 — Archivo sonoro
22 llamadas y 7 lecturas de testimonios en MP3 con voz sintética. Sin nuevas evidencias ni cambios de guardado. Se corrige un chat del caso 004 que reproducía información del 003.

## V12 — Cierre de temporada
Archivo final accesible desde Expedientes tras presentar los cinco informes, o desde el informe 005. Síntesis de los hallazgos, métricas por expediente, seis situaciones de aplicación con retroalimentación y CSV sin nombre (incluye código de participante). Las respuestas se guardan dentro del perfil existente; los respaldos V11 siguen incluyendo este perfil. No modifica el criterio de desbloqueo de los casos. La investigación penal queda abierta. Se añaden metadatos de documentos en 002–005 y se presenta el mensaje 004/09 en forma de chat a partir de su texto original. No contiene grabaciones nuevas ni evaluación psicométrica validada.


## V13 — Prueba piloto y acabado documental
Conserva claves de partidas. Nueva página piloto.html, participación voluntaria de adultos, cuatro preguntas antes/después, valoración de experiencia y CSV individual. No transmite datos ni reemplaza el diagnóstico de la temporada. No subir los CSV a GitHub. production.js contiene una lista de archivos opcionales que se activa al añadir grabaciones dramatizadas reales. Por defecto mantiene medios V11. El estilo de EV-06 y EV-11 se mejora sin cambiar la fuente de los hechos.

## V14 — Investigación de campo fotográfica
- Expediente 001: cuatro zonas, visor, ampliación, captura virtual o recepción desde Sebastián Ríos, notas y archivo complementario CF-001 a CF-004.
- Fotos disponibles en Evidencias, Cronología y Conexiones. Los 20 documentos y la evaluación no cambian. Estado `fieldwork14` dentro de la partida existente (respaldo incluido). No requiere permisos de cámara ni servicios externos.
- Fotografías de escenas ficticias; no usar como prueba real ni leer cantidades de las imágenes generadas. Expedientes 002–005 conservan su funcionamiento previo. Las voces existentes son sintéticas.
- Instalación: copiar el contenido de TRIBURIA_WEB sobre la carpeta del repositorio existente, conservar .git, aceptar reemplazos, git add . / git commit / git push. No borrar datos del navegador.

## V15 — Investigación fotográfica completa
Los casos 002–005 añaden tres zonas cada uno, con captura virtual, remisión por Sebastián, notas, galería, cronología y tablero. En 003–005 se requiere obtener el acta 14. Las fotos son recreaciones complementarias, no modifican las 20 evidencias ni el informe. Se guardan dentro del estado existente de cada caso, incluido en el respaldo JSON. El audio de Alma se conserva. No se incorporan nuevas voces humanas.
