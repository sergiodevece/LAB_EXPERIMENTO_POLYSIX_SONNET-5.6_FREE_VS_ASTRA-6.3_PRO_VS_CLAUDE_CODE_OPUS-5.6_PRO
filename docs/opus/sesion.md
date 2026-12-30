# Opus 5.6 Máx · Sesión de Claude Code

**30 de diciembre de 2026 · Inicio comunicado a las 11:00 · Duración comunicada de 10 min 12 s**

[Comparativa](../../README.md) · [Encargo](../LAB-PS6-Prompt-original.txt) · [Instrumento](../../opus/LAB-PS6.html) · [Auditoría](../LAB-PS6-Auditoria-Opus.md) · [Escucha posterior](../escucha.md)

## Cronología de la ejecución

Las seis capturas aportadas por Serx se presentan recortadas para excluir el escritorio, las rutas locales y otros proyectos. La captura de entrega se ha dividido en dos detalles. Los tiempos de proceso proceden del contador visible en la aplicación. La duración final la comunicó Serx. No se observaron subagentes en las capturas.

| Momento | Actividad visible | Evidencia |
|---|---|---|
| 3 min 22 s | Cuatro tareas y un contador de 19,3 k tokens en ese momento | [Plan](01-plan.webp) |
| 6 min 56 s | El HTML ya aparece en Resultados. La ejecución sigue abierta. | [Primer archivo](02-html.webp) |
| Hacia el minuto 8 | El modo automático bloquea una acción sobre la pantalla por falta de una captura previa. | [Aviso de automatización](03-automatizacion.webp) |
| 8 min 25 s | Claude comunica que ha corregido el ancho del panel y pasa a las pruebas de navegador. | [Estado de las pruebas](04-navegador.webp) |
| Tras la entrega | Resumen de las limitaciones y panel de cuota | [Entrega](05-entrega.webp) · [Cuota](06-cuota.webp) |
| Prueba de Serx | Analog Lead, Unison, Chorus, arpegiador ascendente de una octava a 50,5 BPM | [Panel en el Mac](../imagenes/opus.webp) |

La vista previa de desarrollo utilizó un servidor local. En la auditoría posterior se abrió el archivo directamente desde disco sin red. La captura de límites del plan Pro muestra un 5 % en la ventana de cinco horas con «2x» y un 1 % semanal con «Hasta 2x». No se dispone de una captura inicial que permita calcular el consumo neto del encargo.

## Informe de Claude Code

Transcripción aportada por Serx. Los resultados de esta sección son declaraciones de Claude. El contraste independiente y los fallos adicionales figuran en la [auditoría técnica](../LAB-PS6-Auditoria-Opus.md).

---

Escribo el instrumento con un núcleo DSP propio en AudioWorklet. Así puedo probarlo también fuera del navegador con medidas reales.

El motor pasa las medidas offline. He corregido el ancho del panel, que se desbordaba, y ahora pruebo la interfaz y el audio en el navegador.

Funciona desde `file://` en Chrome real, también en multitáctil y con el motor de reserva. Reviso el acabado visual a tamaño completo antes de entregar.

El sintetizador está terminado: LAB-PS6.html, un único archivo de 69 KB sin dependencias. Ábrelo con doble clic; el audio se activa con la primera pulsación.

Todo el sonido se calcula en un motor propio dentro de un AudioWorklet, no con nodos por nota. Así no se acumulan nodos y el arpegiador cuenta directamente en muestras de audio.

### Verificado

**Motor de audio, medido fuera del navegador**

| Prueba | Resultado |
|---|---|
| Afinación de A4 | 439,5–439,7 Hz, con la deriva analógica incluida |
| Filtro | unos 23 dB por octava |
| Aliasing en G7 | −68 dB |
| Arpegiador | desviación máxima de 0,17 ms en 20 s, sin error acumulado |
| 12.000 cambios aleatorios de mandos y notas | pico de 0,96, sin errores numéricos ni notas colgadas |
| Clics (volumen, onda, efecto, robo de voces, PANIC) | sin saltos bruscos en la señal |
| CPU con seis voces y Ensemble | alrededor del 1,4 % de un núcleo en este Mac |

**Chrome, abriendo el archivo directamente desde el disco**

- El audio arranca y suena, y tres toques simultáneos dan tres notas.
- El motor de reserva, para navegadores sin AudioWorklet, también funciona.

**Navegador integrado de la app**

- Probé ratón, teclado del ordenador, arrastre de mandos, HOLD, PANIC y guardar y recuperar presets.
- Las notas se sueltan al perder el foco de la ventana.

### Sin verificar

- **El sonido de oído:** ajusté los presets y el Ensemble con medidas de nivel y estéreo, no escuchándolos.
- **Safari:** no lo he ejecutado.
- **MIDI:** está programado, pero no lo he probado con un teclado físico.

### Limitaciones

- **MIDI en Safari:** no ofrece Web MIDI, así que el selector mostrará «NO DISPONIBLE».
- **Carácter Polysix:** es una inspiración, no una emulación circuito a circuito.
- **Efectos:** Chorus, Phaser y Ensemble no se pueden usar a la vez, solo uno.
- **Mandos atenuados:** los que no actúan en el modo elegido se ven apagados, por ejemplo PWM con onda Saw.
- **Presets de usuario:** hay ocho memorias, que se quedan en ese navegador y se pierden si borras sus datos.

Añadí algunos controles que no pedías: Drive, nivel de VCA, ruedas de Bend y Mod, y Power.

---

## Notas de la revisión

La auditoría se redactó antes de recibir las impresiones de Serx y antes de publicar esta tercera entrega. Se conserva tal como se emitió. El encargo sí incluía saturación suave controlada, aunque no especificaba el nombre del mando Drive. La cifra de −68 dB carece de protocolo adjunto. Por eso se documenta una medida propia de residuo espectral y se conserva la diferencia entre ambos métodos.
