# Registro de cambios

Todos los cambios importantes de Melarmonía se apuntan aquí.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

## [1.0.0] — Primera versión

Primera versión completa de Melarmonía: un reproductor de música para Android, sin anuncios, sin cuentas y sin internet.

### Incluye
- Biblioteca automática con canciones, artistas y álbumes, carátulas, índice A–Z y actualización automática.
- Reproducción en segundo plano, con controles en la notificación, la pantalla de bloqueo y los auriculares.
- Mini reproductor y reproductor completo con aleatorio, repetir, gestos y fondo con el color de la carátula.
- Cola editable, favoritos y listas de reproducción.
- Búsqueda en vivo y búsquedas recientes.
- Tema oscuro, claro o del sistema; 6 colores y color personalizado.
- Carpetas excluidas y duración mínima configurables.
- Logo propio de Melarmonía.

### Añadido en esta versión
- Pantalla de **Créditos** (antes Licencias), con el desarrollador bien visible y las licencias en letra pequeña al final.
- Botón **Detener** en el reproductor, para parar la música y vaciar la cola.
- Pruebas automáticas y comprobaciones en GitHub (tipos, estilo y pruebas).

### Corregido (en las pruebas con el APK de prueba)
- Al tocar otra canción, la anterior seguía sonando a la vez, y podía quedar música sonando sin controles. Ahora hay una sola lista de reproducción.
- El APK no compilaba por dos copias de Media3 (unificadas con un plugin de configuración).
- Una lista vacía mostraba dos botones «Añadir canciones».
- Guías de publicación y de pruebas en el teléfono.

## [0.8.0] — Etapa 8: pulido visual y rendimiento

### Añadido
- El fondo del reproductor toma el color de la carátula.
- Logo de Melarmonía: una "m" hecha de la melodía, con el eco de la armonía y una nota musical. Se usa en el icono (adaptable y monocromo), la pantalla de carga y la bienvenida.
- Ilustraciones en los estados vacíos.
- Animación de entrada del mini reproductor.

### Cambiado
- El ecualizador animado se queda quieto si el teléfono tiene "Quitar animaciones".
- El texto respeta el tamaño de letra del sistema hasta 1,4×.
- El progreso de la reproducción se actualiza cada 1 s, para gastar menos batería.

## [0.7.0] — Etapa 7: ajustes y personalización

### Añadido
- Pantalla de **Ajustes** completa: Apariencia, Biblioteca, Reproducción y Acerca de.
- Colores preparados (morado, azul, verde, rojo, naranja, rosa) con un toque.
- **Color personalizado** con tono, saturación, luminosidad y código, vista previa en vivo y control de contraste.
- **Carpetas excluidas**: añadir reglas, excluir carpetas con música con un toque y restaurar las predeterminadas.
- **Duración mínima** de los audios (Todas / 15 / 30 / 60 s).
- Buscar música de nuevo, con el total y la hora de la última búsqueda.
- Versión, enlace al manual y pantalla de licencias.

## [0.6.0] — Etapa 6: búsqueda

### Añadido
- Pestaña **Buscar** con resultados en vivo agrupados en Canciones, Artistas y Álbumes.
- Búsqueda sin mayúsculas ni tildes, con varias palabras y orden por relevancia.
- **Ver todos** en Canciones y Artistas.
- Búsquedas recientes (las 10 últimas), con opción de quitar una o borrarlas todas.
- Mensaje cuando no hay resultados.

## [0.5.0] — Etapa 5: favoritos y listas

### Añadido
- Favoritos: botón ❤ en el reproductor y en el menú ⋮; lista fija **Favoritos**.
- Listas de reproducción: crear, renombrar y borrar (con confirmación).
- Detalle de lista: reproducir, aleatorio, reordenar arrastrando y quitar deslizando.
- Pantalla **Añadir canciones** con buscador y selección múltiple.
- **Añadir a lista…** desde el menú ⋮, con opción de crear una lista nueva.
- Mosaico de 4 carátulas por lista.
- Tablas `favorites`, `playlists` y `playlist_songs` (migración 2).

## [0.4.0] — Etapa 4: cola de reproducción

### Añadido
- Pantalla **Cola** (desde el reproductor): "Reproduciendo ahora" y "A continuación".
- Reordenar arrastrando, quitar deslizando, tocar para saltar a una canción y **Vaciar**.
- Menú ⋮ en todas las canciones y en el reproductor: **Reproducir a continuación**, **Añadir a la cola**, **Ir al álbum** e **Ir al artista**.
- Botones ⋮ y **Cola** en el reproductor completo.
- Componente de hoja inferior reutilizable.

## [0.3.0] — Etapa 3: reproductor

### Añadido
- Reproducción con `expo-audio`: en segundo plano, con controles en la notificación y en la pantalla de bloqueo (título, artista, álbum y carátula).
- Botones de los auriculares y del Bluetooth; pausa al desconectarlos.
- Tocar una canción la reproduce y deja el resto de la lista a continuación.
- Botones **Reproducir** y **Aleatorio** en Canciones, álbumes y artistas.
- Mini reproductor fijo sobre el menú inferior, con barra de progreso.
- Reproductor completo: carátula grande, barra de progreso, aleatorio, repetir (desactivado / todas / una), deslizar la carátula para cambiar de canción y deslizar hacia abajo para cerrar.
- Ecualizador animado en la canción que suena.
- Aviso y salto a la siguiente si un archivo no se puede reproducir.
- Continuar donde te quedaste: la última cola y la posición se recuperan al abrir la app.

### Cambiado
- `expo-audio` sustituye a `react-native-track-player` en la arquitectura.
- La Biblioteca tiene su propia pila de pantallas, para que el menú inferior y el mini reproductor se vean en los detalles.
- Se pide el permiso de notificaciones (Android 13+) y se bloquea el de micrófono.

### Quitado del alcance de la 1.0
- Transición suave entre canciones y reanudar al conectar el Bluetooth: pasan a ideas futuras.

## [0.2.0] — Etapa 2: biblioteca de música

### Añadido
- Pantalla de bienvenida con el degradado de marca y la solicitud del permiso de música (incluido el caso de rechazo).
- Búsqueda de la música del teléfono: lectura de título, artista, álbum, pista, año y carátula.
- Base de datos SQLite de canciones; las búsquedas siguientes solo leen lo nuevo o modificado.
- Filtro de audios de menos de 30 s y de carpetas de notas de voz, grabaciones y tonos.
- Biblioteca con Canciones, Artistas y Álbumes; detalle de álbum y de artista.
- Orden de las canciones (nombre, artista, recientes, duración), índice A–Z y deslizar para actualizar.
- Actualización automática al abrir la app, al volver a ella y cuando cambian los audios del teléfono.
- Estados: buscando música, biblioteca vacía y canción sin carátula.

### Cambiado
- Solo se pide el permiso de audio; se bloquean los de fotos, vídeos y otros que no hacen falta.

## [0.1.0] — Etapa 1: base del proyecto

### Añadido
- Proyecto Expo SDK 58 con TypeScript y Expo Router.
- Sistema de temas: colores de la guía de diseño (oscuro y claro), colores de marca preparados y cálculo del color personalizado.
- Tipografía Poppins + Inter, escala de espaciado y bordes.
- Ajustes guardados con MMKV (tema y color).
- Menú inferior con 4 pestañas: Biblioteca, Buscar, Listas y Ajustes.
- Ajustes: selector de tema y vista de la paleta actual.
- Icono provisional y pantalla de carga con el degradado de marca.
- Configuración de EAS Build para generar APK, ESLint y Prettier.

## [0.0.0] — Etapa 0: documentación

### Añadido
- Documentación inicial: visión general, guía de diseño, pantallas y flujos, arquitectura técnica y manual de usuario.
- Plan del proyecto dividido en 10 etapas (`docs/06-plan-por-etapas.md`).
