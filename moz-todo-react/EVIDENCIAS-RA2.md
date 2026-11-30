# Festival React — Lógica de Agenda (RA2)

Aplicación en React que gestiona el cartel de conciertos de un festival y permite filtrar por artista y género, así como construir una agenda personal evitando duplicados y solapamientos horarios.

## Estructura del proyecto

* `src/data/conciertos.js`: catálogo de conciertos ficticios con `id`, `artista`, `genero`, `escenario`, `inicio` y `fin` (en minutos desde medianoche).
* `src/utils/agenda.js`: funciones puras de negocio (`hora`, `duracion`, `solapan`, `motivoRechazo`, `minutosTotales`, `filtrar`, `agregar`, `quitar`) y acción de registro (`registrarLog`).
* `src/App.jsx`: interfaz React con gestión de estado (`useState`) y eventos de formulario (`onChange`, `onSubmit`) y botones (`onClick`).
* `evidencias/`: capturas de pantalla de las pruebas realizadas sobre la aplicación.