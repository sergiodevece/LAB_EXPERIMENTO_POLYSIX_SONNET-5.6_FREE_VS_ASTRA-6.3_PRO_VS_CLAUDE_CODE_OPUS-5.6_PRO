# LAB-PS6 · Revisión técnica de la entrega de Astra

**VITALAB Audio Pro · 29 de diciembre de 2026 · Antes de la escucha de Dirección**

**Dictamen** — Elegiría esta versión como base de ingeniería. Resuelve los dos casos de HOLD que fallaron en Sonnet, cuida la transición al robar voces y separa síntesis, efectos y gestión de eventos. Corregiría el alcance de las órdenes MIDI antes de usarla con varias fuentes en directo. Quedan abiertas la aceptación musical y la validación en el equipo de estudio.

El HTML de 80.697 bytes coincide byte a byte con el único archivo del ZIP. Se ha leído y ejecutado sin modificarlo. SHA-256 del HTML de Astra `8b053c3bcd448c1e09126a8eb808e68d6546c249e27a58673b98fe86e4bfff17`. Referencia de Sonnet `6812b235ecb70ca02e95f0ec49f7b6cafc0f73dcbb7b878e37f8af616a42fa56`. La comparación cubre dos entregas realizadas en entornos distintos con el mismo pliego. El resultado de una sola ejecución no permite aislar el efecto del modelo, los subagentes ni el presupuesto de cálculo.

## 1. Juicio de ingeniería

Se conservan los cinco apartados técnicos de la revisión anterior. Las puntuaciones expresan criterio profesional. No son porcentajes de pruebas superadas.

| Apartado | Sonnet | Astra | Evidencia que más pesa |
|---|---:|---:|---|
| Arquitectura y código | 8/10 | 9/10 | Clases separadas, estados de voz y búferes reutilizables. Aún hay asignaciones en el hilo de audio. |
| Filtro y resonancia | 9/10 | 9/10 | Pendiente prácticamente idéntica en la prueba de baja saturación. La resonancia extrema sigue pendiente de escucha. |
| Polifonía y voces | 9/10 | 9,5/10 | Prioridad de robo comprobada y fundido independiente para la voz saliente. |
| Estabilidad | 7/15 | 13/15 | HOLD correcto en cuatro escenarios. Estrés sin valores no finitos. Pendiente el comportamiento en tiempo real bajo carga. |
| MIDI y arpegiador | 7/10 | 8,5/10 | Buen reloj interno y mayor expresividad. CC123 tiene alcance global. |
| **Total técnico** | **40/55** | **49/55** | **Ventaja de Astra en esta pareja de archivos.** |

Quedan fuera la estética, la calidad musical de osciladores y efectos, el proceso de entrega y la exactitud del informe del autor. Este subtotal no se compara directamente con el anterior de 62/80 ni se extrapola a 100.

## 2. Hallazgo reproducible en MIDI

**Prioridad media para un intérprete con varias fuentes.** En Chromium con entrada simulada, mantener Q en el ordenador, añadir la nota 69 por el canal MIDI 1 y la 64 por el canal 2. Enviar CC123 con valor cero al canal 1. La lista de notas pasa de [60, 69, 64] a vacía. También vuelven a cero la modulación y el pitch bend en esta prueba.

La causa está en `midiEvent` (líneas 1455–1473). CC120 y CC123 llaman al mismo `panic()` global de las líneas 1198–1203. El pedal distingue canales y la identificación de cada nota incluye el canal. El motor ya dispone de información para delimitar el apagado. Las ruedas operan sobre parámetros globales.

**Criterio de corrección propuesto** — Con pedal y HOLD desactivados, CC123 en el canal 1 debe liberar únicamente sus notas y conservar Q y la nota del canal 2. Probar CC120 por separado, con apagado inmediato del canal afectado. Reservar el borrado de todas las fuentes para PANIC. Repetir con pedal, HOLD y arpegiador. La prueba ejecutada usó CC123. El comportamiento de CC120 se deduce de la misma rama de código.

## 3. Motor, voces y reloj

- **Separación funcional.** `PS6Synth` (222–506), `PS6FX` (508–658) y `PS6Engine` (662–810) se pueden ejecutar sin la interfaz. AudioWorklet procesa ambos canales con una única instancia. Existe un modo alternativo con ScriptProcessor de 512 muestras, sin verificar aquí.
- **Robo de voces.** Hay seis voces musicales y seis estados auxiliares para fundidos. Con 48, 55, 60, 64, 67 y 71 pulsadas, la 72 sustituyó a la 48. A los 2 ms aún se procesaba la cola de 48. A los 5 ms ya había terminado. Al soltar 55 y añadir 73, reutilizó esa voz. El código prevé 4 ms de fundido. La ausencia de clics audibles queda pendiente.
- **HOLD.** En Poly Brass a 48 kHz, activar HOLD antes o durante el acorde 60, 64, 67, soltar las teclas y quitar HOLD después de 1,5 s. Con ARP encendido y apagado, las cuatro variantes retuvieron las notas y terminaron sin voces activas dos segundos después. Se repitió en Chromium el caso de las notas colgadas de Sonnet con ARP apagado. La máscara de voces pasó de 7 a 0.
- **Arpegiador.** Tres direcciones por tres rangos, 10 s por combinación, 121 BPM y 48 kHz. El error máximo de los inicios internos frente a la rejilla ideal de corcheas fue 0,992 muestras, unos 20,7 µs. No mide la latencia de entrada ni la del dispositivo de audio.
- **Síntesis.** PolyBLEP en los flancos, suboscilador ligado a la fase, deriva determinista por voz y suavizado por bloques de hasta 16 muestras con interpolación de parámetros. La referencia de afinación es 440 Hz. Con modulación a cero, la deriva seguía activa y el pico de La4 se estimó en 440,13 Hz en la ventana examinada.
- **Filtro.** Cuatro etapas trapezoidales por voz con realimentación y una corrección de Newton para la saturación. A 96 kHz, con sierra, corte a 110 Hz frente a 18 kHz, sustain al máximo y resonancia, drive, seguimiento, intensidad de envolvente y LFO a cero, las atenuaciones relativas fueron −49,22, −72,50 y −96,32 dB a 440, 880 y 1.760 Hz. Se analizó un segundo tras 250 ms de estabilización con ventana Hann y relleno de ceros. Resultan 23,28 y 23,81 dB/octava. La prueba no acredita fidelidad al circuito original.
- **Ensemble.** Tres lecturas moduladas por canal, interpolación cúbica, dos velocidades de modulación y filtrado del envío. En Dream Ensemble a 48 kHz, con el mismo acorde, la correlación L/R bajó de +0,999 en OFF a +0,658 con Ensemble. Mide separación, sin establecer preferencia musical ni garantizar el resultado en mono.

## 4. Niveles y estabilidad

Motor original ejecutado en Node.js 24.24.0, bloques de 128 muestras, instancia nueva por ensayo. Seis notas simultáneas 48, 55, 60, 64, 67 y 71 durante cuatro segundos. Velocidad 0,84 de Astra, igual a la del teclado de ordenador. Analog Lead arranca en Unison. Se ensayaron los ocho programas a 44,1, 48 y 96 kHz con volumen al 60 % y al 77 %. Las 48 ejecuciones dieron muestras finitas sin superar la escala completa.

| Programa | Pico Astra 44,1 kHz | 48 kHz | 96 kHz | Diferencia RMS Astra − Sonnet a 48 kHz |
|---|---:|---:|---:|---:|
| Warm Analog Pad | 0,489 | 0,490 | 0,489 | −7,40 dB |
| Vintage Strings | 0,556 | 0,556 | 0,556 | −3,24 dB |
| Poly Brass | 0,330 | 0,330 | 0,332 | −2,72 dB |
| Deep Bass | 0,283 | 0,283 | 0,283 | −7,00 dB |
| Analog Lead | 0,291 | 0,287 | 0,291 | −3,44 dB |
| Dream Ensemble | 0,413 | 0,413 | 0,414 | −6,92 dB |
| Eighties Pluck | 0,335 | 0,334 | 0,340 | −1,83 dB |
| Dark Atmosphere | 0,417 | 0,418 | 0,418 | −4,40 dB |

Tabla con los volúmenes iniciales de cada entrega, Astra al 77 % y Sonnet al 60 %. Se emplearon los RMS de la auditoría previa de Sonnet. Al 60 % en ambas, el pico máximo de Astra fue 0,338 y la diferencia de RMS osciló entre −6,17 y −11,73 dB. La curva de volumen de Astra es cuadrática. Además los programas homónimos cambian la síntesis. Warm Analog Pad usa sierra sin sub y Ensemble en Astra, PWM con sub y Chorus en Sonnet. Para juzgar el motor conviene igualar el patch y el nivel percibido. El RMS del acorde no equivale a sonoridad percibida.

**PANIC.** Las 48 pruebas quedaron sin voces activas. Entre 100 y 150 ms persistió un máximo de 0,000444 (−67,1 dBFS de pico) en Dark Atmosphere. A 48 kHz, entre 200 y 250 ms, el máximo ya era 0,00000290. Es una cola decreciente, compatible con el filtro de continua de 8 Hz cuyo estado se conserva. Sonnet dejó menos residuo en esta ventana.

**Estrés.** A 48 kHz se aplicaron 1.000 cambios de configuración en 20 segundos de audio calculado, con seis notas, volumen máximo, resonancia al máximo, corte alternado de 24 Hz a 18 kHz, cambios de modo, arpegiador y efectos. Pico 0,664. Tras soltar y procesar otros siete segundos, no quedaban voces. Esta prueba evalúa estabilidad numérica. No detecta fallos de entrega a tiempo al dispositivo.

## 5. Coste y navegación

Tiempo de cálculo en milisegundos por segundo de audio estéreo a 48 kHz en Node.js sobre Xeon Platinum 8573C. Bucles alternados, 1 s de calentamiento por instancia, 4 s medidos, primera ejecución descartada y mediana de siete por caso. Los programas tienen ajustes distintos. Estas cifras caracterizan las entregas en esta máquina y no predicen la carga de Safari en el M5.

| Programa | Sonnet | Astra |
|---|---:|---:|
| Vintage Strings | 24,19 | 30,99 |
| Poly Brass | 20,44 | 27,11 |
| Dark Atmosphere | 25,98 | 31,45 |

Astra empleó entre un 21 % y un 33 % más de tiempo en estos tres casos. El bucle por muestra reutiliza búferes, pero al cambiar notas y pasos, `pattern()`, `status()`, `on()` y `off()` crean objetos o listas. No se midieron pausas del recolector ni se les atribuyen crujidos.

**Prueba de interfaz funcional.** Chromium 143 en Linux, sin pantalla, red desactivada, archivo local. AudioWorklet a 44,1 kHz. Se contaron 37 teclas y 21 potenciómetros. Arrastrar Cutoff 18 píxeles cambió 2.200 a 4.510 Hz. Otros 18 píxeles con Mayús lo llevaron a 4.926 Hz. Guardar y recargar recuperó ese valor. Tres contactos simulados pulsaron y soltaron 48, 52 y 55. Con dos puertos MIDI simulados se probó selección, desconexión, velocidad, Note On a velocidad cero, pedal, CC1 y pitch bend. POWER suspendió y reanudó el contexto. No se registraron excepciones de página.

Quedan sin verificar Safari y macOS reales, controlador y multitáctil físicos, latencia, sesiones largas, aliasing residual, picos entre muestras, valoración estética, sonido y respuesta física. No se ha modificado ninguno de los dos sintetizadores.
