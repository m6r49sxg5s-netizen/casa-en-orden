# Casa en Orden 🏠

Sitio para repartir las tareas del hogar. Usa GitHub Pages (el sitio) y Firebase (guarda los datos y las claves, gratis para una familia).

## 1. Crear el proyecto en Firebase
1. Entra a https://console.firebase.google.com y crea un proyecto (sin Analytics).
2. En **Configuración del proyecto → Tus apps**, agrega una app **Web** (`</>`). Copia los valores de `firebaseConfig`.
3. Abre `index.html` y pega esos valores en `CONFIG`. Cambia también `FAMILIA` y `PREMIO_SEMANA` si quieres.

## 2. Accesos de la familia
1. **Authentication → Comenzar → Correo/contraseña → Habilitar.**
2. En **Users → Add user**, crea las 4 cuentas (un correo y una clave por persona).
3. En **Settings → User actions**, desactiva **Enable create (sign-up)** para que nadie más pueda crear cuentas.

## 3. Base de datos y reglas
1. **Firestore Database → Crear base de datos** (modo producción).
2. Pestaña **Reglas**: pega el contenido de `firestore.rules`, cambia los dos correos de adultos y pulsa **Publicar**.

## 4. Publicar en GitHub
1. En GitHub: **New repository** (por ejemplo `casa-en-orden`).
2. **Add file → Upload files** y sube `index.html`.
3. **Settings → Pages →** Branch `main`, carpeta `/ (root)` → Save. Tu link será `https://TU-USUARIO.github.io/casa-en-orden/`.
4. En Firebase, **Authentication → Settings → Authorized domains → Add domain**: `TU-USUARIO.github.io`.

## 5. Primer uso
Cada persona entra con su correo y clave, escribe su nombre y elige si es adulto o niño. Un adulto pulsa **Cargar tareas de ejemplo** en la pestaña Tareas.

## Tareas de los padres (novedad)
- Los adultos también tienen tareas: en la pestaña **Tareas** elige **Ambos adultos** o el nombre de un adulto en «Para quién».
- Son tareas sin puntos, plata ni premios, y los niños no las ven.
- Cada adulto las marca como hechas en **Mis tareas** (quedan validadas al tiro, sin revisión) y en esa misma pestaña ambos ven el **Seguimiento de adultos**: % de la meta semanal, días activos y las últimas tareas.
- Para asignar una tarea a un adulto en particular, esa persona debe haber entrado al menos una vez. «Ambos adultos» funciona siempre.
- Si ya habías publicado las reglas antes, vuelve a pegar `firestore.rules` y publica: tiene un ajuste para que los adultos registren sus tareas.

## Tareas compartidas entre los niños (novedad)
Al crear una tarea para «Todos los niños» eliges **Cómo se reparte**:
- **Cada niño hace la suya:** aparece a los dos (cama, ropa sucia, ordenar la pieza).
- **Un solo niño, rota cada día:** el sitio alterna quién la hace (poner la mesa).
- **Un solo niño, se elige en la mañana:** aparece en «Para elegir» y los niños se turnan; el primero en elegir cambia cada día. Quien tiene el turno puede **Pasar**. Se puede **Soltar** una tarea elegida antes de hacerla.
- Desde la hora `HORA_LIBRE` (en `index.html`, por defecto 14) las que quedaron sin elegir quedan libres para cualquiera.
- Al editar tareas antiguas verás «Cada niño hace la suya» por defecto: no cambia nada para ellas.
- **Publica primero las reglas nuevas** (`firestore.rules`) y después sube `index.html`.

## Horarios
- Cada tarea tiene un **horario** (mañana, mediodía, tarde, noche) y «Hoy», «Mis tareas» y «Tareas» las agrupan por bloque.
- Los adultos pueden cambiarlo en cada tarea con el selector «Horario». El botón **Aplicar horarios sugeridos** carga de una vez los de la lista `HORARIOS` de `index.html` a las tareas que aún no tienen.

## Valores, pesos y ranking (novedad)
- **Puntos por dificultad:** 🌱 1 · 🌟 2 · 🚀 4 (se cambian en `PTS`). Ya no se escribe un valor en cada tarea.
- **Presupuesto semanal por niño:** 3.000 pesos al inicio (`PRESUPUESTO_INICIAL`). Se cambia en Ranking, «Presupuesto semanal», y **vale desde el lunes siguiente**. El valor de cada punto = presupuesto ÷ puntos que el niño puede ganar en la semana si hace todo.
- Los pesos de cada tarea se fijan al validarla, y nadie puede cobrar más que el presupuesto de esa semana.
- **Ranking** de 0 a 100: 40% constancia, 30% calidad (estrellas), 30% mejora. El mejor elige la película (`PREMIO_SEMANA`) y el otro el snack (`PREMIO_CONSUELO`).
- La pestaña **❓ Reglas** explica todo a los niños con los números reales.
- **Publica primero `firestore.rules`** (agrega la colección `config`) y después sube `index.html`.

## Obligaciones, tareas difíciles y Bonus Track (entrega 1)
- Cada tarea tiene un **tipo**: 🧱 Obligación (no se paga, desbloquea privilegios), 💪 Tarea difícil (2, 3 o 5 pts, con plata) o 🌟 Bonus Track (3, 5 o 10 pts, con aprobación y un tope extra semanal `BONUS_TOPE` ($2.000 por semana)).
- Las obligaciones quedan **validadas al tiro**. Los adultos intervienen por excepción con «No cumplida» y un motivo (pestaña Revisar).
- **Pantallas:** se desbloquean cuando se cumplen todas las obligaciones del día y no hay convivencia «no cumplida». **Privilegios del fin de semana:** 80% de las obligaciones de la semana.
- **Convivencia y descuentos** (solo adultos, en Revisar): sin problemas / reparada / no cumplida, y descuentos de 1 o 2 pts con motivo. Los descuentos no quitan plata ya ganada.
- Cada tarea tiene **«Qué cuenta como hecho»** y **«Activa desde»**. El botón **📥 Cargar el plan nuevo de tareas** (pestaña Tareas) agrega el catálogo (`PLAN`) y renombra «ropa seca» y «aspiradora».
- La pestaña **❓ Reglas** incluye la regla de oro, el compromiso y cómo convivimos.
- **Publica primero `firestore.rules`** (agrega `ajustes` y permite registrar obligaciones) y después sube `index.html`.

## Entrega 2 (novedades)
- **Racha:** 7 días seguidos de Duolingo o Smartick dan +5 pts solos (Bonus Track, ya validado); cada 7 días más, otro +5. Un adulto puede **Anular** una racha en Revisar → «🔥 Rachas de la semana». Requiere las reglas nuevas (`firestore.rules`).
- **Zona «📅 Una vez por semana»:** las tareas semanales salen aparte de los bloques mañana/mediodía/tarde en Hoy, Mis tareas y Tareas.
- **Pestaña 📆 Semana:** tabla por actividad y día (✅ hecha, ⏳ en revisión, ✕ no hecha) con flechas para ver semanas anteriores. Cada niño ve la suya; los adultos eligen a quién mirar.
- **Registrar lo que olvidaron:** en Revisar, al final, la herramienta «🛠️ Registrar lo que olvidaron» deja a un adulto marcar lo que un niño SÍ hizo en alguno de los últimos 7 días y no registró. Las obligaciones quedan validadas y las pantallas se recalculan al tiro (te muestra el antes y el después); las tareas con puntos pasan a «Por revisar» para poner estrellas y %. Requiere las reglas nuevas (`firestore.rules`: un adulto puede crear registros a nombre de un niño).
- **Cualquier adulto:** en Tareas → «Para quién» hay una opción nueva. La tarea aparece a los dos adultos, la marca el que la hace y queda hecha para ambos (se ve «Hecha por…»). Cuenta en el seguimiento de los dos.
- **Reglas con vistazo:** cada regla de la pestaña ❓ Reglas muestra una mini infografía de colores y, debajo, el desplegable «Ver la explicación» con el texto completo. Los montos, la racha, el tope y la hora libre se toman de los valores reales del sitio.
- **Semana y pantallas:** la tabla de 📆 Semana tiene una fila «📺 Pantallas del día» con 📺 en cada día en que el niño tuvo pantallas (ganadas por las obligaciones del día anterior), 🔒 si no, y ⏳/📺 para mañana según lo que lleva hoy.
- **Pantallas del día siguiente:** cumplir todas las obligaciones de un día gana las pantallas de la mañana siguiente. Hoy y Mañana se ven en el recuadro de Hoy (niños) y en el panel «📺 Pantallas» de Revisar y Mis tareas (adultos). La convivencia sin reparar sigue quitando las pantallas de *ese* día. El día `PANT_ARRANQUE` (14-dic-2026) las pantallas de la mañana son libres porque no hay «ayer».
- **Validación:** las obligaciones y la racha se validan solas (el adulto interviene con «No cumplida» o «Anular»). Las tareas difíciles y los Bonus siguen pasando por Revisar.
- **Propuestas de los niños:** las tareas y películas propuestas llegan a un bloque «📥 Propuestas por revisar» arriba de Revisar, y la pestaña Revisar muestra una insignia con el total de pendientes (propuestas y tareas por validar). El adulto puede **Aprobar**, **Rechazar** (con motivo opcional) o **Ver / editar**. El niño ve el estado en **Tareas → 📨 Mis propuestas** y en **Ranking**, y al abrir la app recibe un aviso con las respuestas nuevas. Ranking guarda además el historial de películas de semanas anteriores. Requiere las reglas nuevas (`firestore.rules`: el niño puede retirar sus propias propuestas).
- **Publica primero `firestore.rules`** y después `index.html`.

## Avisos en el iPhone/iPad: número en el ícono + notificaciones (entrega 3)
Cada persona ve en el ícono de la app el **número de obligaciones del día que faltan** (niños: sus obligaciones; adultos: sus tareas diarias). Además llegan avisos a las **7:30, 17:00 y 20:00** (hora de Chile) solo si hay pendientes. El número baja solo cuando marcas algo en la app; los avisos de GitHub Actions lo vuelven a poner al día aunque la app esté cerrada.

**Qué se agregó:** `manifest.webmanifest` y `sw.js` (van en la raíz, junto a `index.html`), la carpeta `.github/` (el envío automático) y la regla `devices` en `firestore.rules`.

### Configuración (una sola vez)
1. **Claves VAPID.** En un computador abre el sitio, pulsa F12 → pestaña **Console**, pega esto y Enter (si el navegador pide escribir «allow pasting», hazlo):
   ```js
(async()=>{const k=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]),j=await crypto.subtle.exportKey("jwk",k.privateKey),d=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-s.length%4)%4)),c=>c.charCodeAt(0)),e=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");console.log("VAPID_PUBLIC:\n"+e(new Uint8Array([4,...d(j.x),...d(j.y)]))+"\n\nVAPID_PRIVATE:\n"+j.d)})()
   ```
   Te muestra una clave **pública** y una **privada**. La privada no se comparte ni se sube al repositorio.
2. Pega la **pública** en `index.html`, en `VAPID_PUBLIC`.
3. **Cuenta de servicio.** En Firebase: **Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada**. Se descarga un archivo `.json`. No lo subas al repositorio.
4. En GitHub, **Settings → Secrets and variables → Actions → New repository secret**, crea cuatro:
   - `FIREBASE_SERVICE_ACCOUNT`: el contenido completo del `.json`.
   - `VAPID_PUBLIC`: la clave pública.
   - `VAPID_PRIVATE`: la clave privada.
   - `VAPID_SUBJECT`: `mailto:tucorreo@ejemplo.com`.
5. **Publica primero `firestore.rules`** (agrega `devices`) y después sube a GitHub: `index.html`, `sw.js`, `manifest.webmanifest` y la carpeta `.github`. Si la web no te deja subir carpetas ocultas, usa **Add file → Create new file** y escribe la ruta con barras (`.github/workflows/avisos.yml`, `.github/scripts/package.json`, `.github/scripts/calc.mjs`, `.github/scripts/enviar.mjs`).
6. **En cada iPhone/iPad** (iOS 16.4 o superior): borra el acceso directo antiguo y créalo de nuevo (Safari → Compartir → **Agregar a inicio**, con «Abrir como app web» activado). Ábrelo desde ese ícono, entra con tu cuenta y toca **Activar avisos → Permitir**. Hay que recrearlo porque iOS toma el manifest al crear el acceso directo.
7. **Prueba:** en GitHub → **Actions → Avisos de tareas → Run workflow**, escribe `manana` en el campo y ejecuta. Debería llegar el aviso al tiro.

### Cosas que conviene saber
- GitHub puede atrasar los horarios unos minutos (a veces hasta ~30). Si pasa más de 55 minutos, ese aviso se omite.
- Si no hay pendientes, no se envía nada (iOS obliga a mostrar una notificación en cada aviso).
- Al **Salir** de la app, ese dispositivo deja de recibir avisos de esa cuenta hasta que alguien vuelva a entrar.
- GitHub **pausa los horarios automáticos tras 60 días sin actividad** en un repositorio público. Si un día dejan de llegar, entra a **Actions** y vuelve a habilitar el flujo.
- `.github/scripts/calc.mjs` repite el cálculo de obligaciones de `index.html`. Si cambias cómo se calculan en el sitio, cámbialo también ahí.
- `manifest.webmanifest` usa `apple-touch-icon.png` como ícono (180×180).

## Notas
- Las claves de `CONFIG` no son secretas; la seguridad la dan las reglas del paso 3.
- El repositorio es público: usa apodos si prefieres no mostrar nombres. El código no contiene datos de la familia.

## Entrega 4: bloques del día, racha, elogios y resumen
- **Bloques del día:** en Hoy y Mis tareas sale primero el bloque de ahora (⏰ Ahora). Después vienen los bloques que ya pasaron y tienen obligaciones pendientes (⏰ N atrasadas), luego los que vienen y al final los que ya están listos ✅. «Sin horario» ahora se llama «🕐 Cuando puedas». Las horas de corte están en `BLOQUES` de `index.html`: mañana hasta las 12, mediodía hasta las 15, tarde hasta las 19 y noche desde las 19.
- **Avisos por bloque** (`.github/scripts/enviar.mjs`):
  - 7:30: lo de la mañana y lo de «cuando puedas», más cuántas quedan para el resto del día.
  - 17:00: primero lo atrasado de la mañana y del mediodía (⏰), luego lo de la tarde.
  - 20:00: todo lo que falte.
  - El número del ícono sigue siendo el total del día.
- **🔥 Racha de obligaciones:** son los días seguidos con todas las obligaciones cumplidas, la misma regla que da las pantallas.
  - Los días sin obligaciones no suman ni cortan, y hoy no corta hasta que termina.
  - Se muestra arriba en Hoy (racha actual y mejor racha) y en el panel 📺 Pantallas de los adultos.
  - Se celebra a los 3, 7, 14 y 30 días (`HITOS`).
  - Cuenta desde `RACHA_INICIO` (14-dic-2026).
  - No da puntos. La racha de Duolingo/Smartick, que sí da puntos, ahora usa el ícono 📚 para no confundirse.
- **💬 Elogios:** al validar una tarea difícil o un Bonus en Revisar, el adulto puede elegir un emoji y escribir un comentario de hasta 80 caracteres.
  - En 📆 Semana, un adulto que mira a un niño puede tocar cualquier ✅, también de obligaciones, para dejar, cambiar o quitar un elogio.
  - El niño ve el emoji en su tabla (lo toca para leerlo), en la tarjeta de la tarea en Hoy y en Saldo, y en el aviso al abrir la app cuando hay elogios nuevos.
  - No hace falta cambiar `firestore.rules`.
- **📊 Resumen:** en 📆 Semana, para cada niño, con las obligaciones de las últimas 4 semanas hasta ayer.
  - Muestra lo que más le cuesta, su fuerte, su día difícil, la tendencia (últimos 7 días contra los 7 anteriores) y su mejor momento del día.
  - Aparece cuando hay al menos 7 días de datos.
- **Ajustes para que el pasado no cambie:**
  - Las tareas nuevas y las propuestas aprobadas quedan «Activa desde» hoy si no se indica otra fecha.
  - La rotación de días pasados considera solo las tareas que ya existían ese día.
  - Pausar una obligación o cambiarle la frecuencia sí puede cambiar cómo se ven los días pasados en la racha y el resumen.
- **Qué subir:** `index.html` y `.github/scripts/enviar.mjs`. `calc.mjs`, `sw.js` y `firestore.rules` no cambian.
