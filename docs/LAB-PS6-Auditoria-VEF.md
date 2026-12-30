# LAB-PS6 · Auditoría independiente VEF

**VITALAB Audio Pro · 29 de diciembre de 2026**  
**Resultado** — Prototipo funcional. Aceptación técnica pendiente por notas colgadas al cambiar HOLD.

Según Dirección, Claude Sonnet 5.6 entregó el instrumento en el chat gratuito, con un único encargo y sin Claude Code. La auditoría evalúa el HTML resultante. El archivo por sí solo no permite verificar el plan, el número de mensajes ni las pruebas ejecutadas por el autor.

**Original** — LAB-PS6.html, 19.993 bytes. SHA-256 antes y después de las pruebas  
`6812b235ecb70ca02e95f0ec49f7b6cafc0f73dcbb7b878e37f8af616a42fa56`

## 1. Incidencia reproducida · HOLD

1. Cargar Poly Brass en modo Poly, con ARP y HOLD apagados.
2. Mantener pulsadas Q, E y T del teclado del ordenador (MIDI 60, 64 y 67).
3. Sin soltar el acorde, activar HOLD con el ratón.
4. Soltar las tres teclas y desactivar HOLD.
5. Esperar al menos dos segundos. Pulsar PANIC para recuperar el instrumento.

**Esperado** — Las tres notas entran en release al quitar HOLD.  
**Observado** — En Chromium, sin teclas físicas registradas y con HOLD y ARP apagados, el motor seguía notificando las tres voces. En el motor aislado a 48 kHz, entre los segundos 2 y 3 tras quitar HOLD, el nivel RMS era 0,06798 (aprox. −23,4 dBFS). PANIC apagó las voces y se pudo tocar otra nota.

| Orden de operación | ARP apagado | ARP encendido |
|---|---|---|
| Activar HOLD antes del acorde | Retiene y libera correctamente | Continúa el arpegio y se detiene al quitar HOLD |
| Activar HOLD durante el acorde | Se quedan notas al quitar HOLD | El arpegio se extingue aunque HOLD siga activo |

**Causa en el código** — En las líneas 51 y 62–74, el motor selecciona la lista de notas retenidas al activar HOLD. Solo incorpora a esa lista las notas que llegan después. Al soltar las teclas, las elimina de la lista física y omite la liberación de voces. Al desactivar HOLD ya no sabe qué notas debe liberar.

**Criterio para una corrección futura** — Capturar las teclas que ya están pulsadas al activar HOLD. Al desactivarlo, conservar las que aún estén físicamente pulsadas y liberar el resto. Repetir las cuatro combinaciones, también con liberación parcial, cambio de acorde y PANIC. No se ha modificado el instrumento.

## 2. Motor y mediciones

Se ejecutó la función makeSynth del original en Node.js 24.24.0, con bloques de 128 muestras. Se aplicaron los valores iniciales de la interfaz y las variaciones de cada preset. Cada ensayo partió de un motor nuevo. Para repetir las fases y la deriva se usó un generador pseudoaleatorio en el banco de pruebas, con semilla inicial 936, multiplicador 1664525, incremento 1013904223 y módulo 2³², sin reiniciar entre filas de ejecución. Orden de ejecución por frecuencia ascendente y, dentro de cada frecuencia, por orden de fábrica.

Se enviaron seis notas simultáneas (48, 55, 60, 64, 67, 71) durante cuatro segundos a volumen predeterminado del 60 %. Analog Lead arranca en Unison. Se midió el máximo absoluto de ambos canales, con 1,0 como escala completa.

| Preset | 44,1 kHz | 48 kHz | 96 kHz |
|---|---:|---:|---:|
| Warm Analog Pad | 0,666 | 0,659 | 0,669 |
| Vintage Strings | 0,653 | 0,644 | 0,652 |
| Poly Brass | 0,503 | 0,509 | 0,488 |
| Deep Bass | 0,494 | 0,429 | 0,710 |
| Analog Lead | 0,348 | 0,336 | 0,385 |
| Dream Ensemble | 0,594 | 0,620 | 0,653 |
| Eighties Pluck | 0,399 | 0,376 | 0,481 |
| Dark Atmosphere | 0,544 | 0,590 | 0,615 |

Las 24 ejecuciones dieron valores finitos. El máximo de 0,71032 equivale a unos −2,97 dBFS de pico de muestra. El 0,65 comunicado por Claude corresponde a sus pruebas y no constituye un límite de diseño. El motor usa saturación suave a la salida. Estos resultados no descartan distorsión ni cuantifican picos entre muestras. Entre 100 y 150 ms después de PANIC, el máximo residual fue inferior a 0,0000001.

- **Afinación**. Con deriva y modulación desactivadas, una FFT de dos segundos a 48 kHz dio un máximo en 440 Hz para La4, con resolución de 0,5 Hz.
- **Filtro**. Hay cuatro etapas por voz. Con corte a 110 Hz y resonancia, seguimiento, deriva e intensidad de envolvente a cero, se comparó la amplitud de la fundamental frente al filtro abierto a 96 kHz. A 440, 880 y 1.760 Hz se midieron −49,21, −72,49 y −96,30 dB relativos. Las diferencias de 23,28 y 23,81 dB por octava concuerdan con la pendiente aproximada solicitada en esa región.
- **Voces**. Seis estados independientes de oscilador, filtro y envolvente. La séptima nota sustituyó a la más antigua con las seis pulsadas. La siguiente prefirió una voz en release. Queda por escuchar la transición, ya que el motor reutiliza el estado de la voz.
- **Osciladores**. El código aplica PolyBLEP en las discontinuidades y modula la anchura del pulso. No se ha medido el aliasing residual.
- **Ensemble**. Tres lecturas de una línea de retardo, con fases separadas y dos velocidades de modulación. En Dream Ensemble a 48 kHz, la correlación izquierda/derecha fue +0,465 durante cuatro segundos. Se verifica diferencia entre canales. La valoración de timbre y compatibilidad mono queda para el estudio.
- **Arpegiador**. A 120 BPM y una octava se comprobó el orden ascendente, descendente y de ida y vuelta durante ocho pasos por modo. La captura de notas al activar HOLD requiere corrección.
- **Memoria**. Hay búferes reutilizables, pero el código aún crea estructuras temporales. Las líneas 77–81 construyen secuencias por paso de arpegio y la 155 usa filter, map y join cada ocho llamadas. No se midieron pausas del recolector ni se atribuyen crujidos a estas operaciones.

## 3. Interfaz y límites de la prueba

Chromium 143.0.7499.0 en Linux, sin pantalla, archivo local y red desactivada. El AudioWorklet arrancó a 44,1 kHz sin recurrir al procesador alternativo. Se comprobaron 37 teclas visibles, 21 potenciómetros y 11 grupos de selectores. El panel es legible a 1440 × 900. El arpegiador deja mucho espacio horizontal sin aprovechar.

- El arrastre de Cutoff de 18 píxeles cambió el valor normalizado de 0,60 a 0,70. Con Mayús, otros 18 píxeles lo llevaron a 0,715.
- Un preset de usuario basado en Dream Ensemble recuperó ese valor tras recargar la página en el mismo perfil.
- Tres contactos táctiles simulados activaron y soltaron las notas 48, 52 y 55.
- Con dos entradas MIDI simuladas se verificaron la selección de puerto, Note On, Note Off, Note On con velocidad cero y CC 123. Falta validar el dispositivo físico y los permisos del sistema.

## 4. Puntuación provisional del experimento

| Criterio acordado | Puntos | Motivo |
|---|---:|---|
| Entrega en una intervención | 10/10 | Según Dirección, con HTML completo comprobado |
| Arquitectura y código | 8/10 | Motor separable y AudioWorklet, con asignaciones temporales |
| Calidad sonora de osciladores | Pendiente /10 | Escucha en registro grave y agudo |
| Filtro y resonancia | 9/10 | Se midió la pendiente. Falta evaluar barridos extremos |
| Polifonía y gestión de voces | 9/10 | Seis voces y prioridad de robo verificadas en dos escenarios |
| Estabilidad | 7/15 | Notas colgadas reproducibles, recuperables con PANIC |
| Calidad de efectos | Pendiente /10 | Escucha estéreo y mono a sonoridad igualada |
| Interfaz gráfica | 8/10 | Clara y funcional, distribución mejorable |
| MIDI y arpegiador | 7/10 | Simulación MIDI correcta, fallo de captura con HOLD |
| Honestidad sobre limitaciones | 4/5 | Distingue pruebas y reservas, sin registros originales para cotejo |

**Subtotal de auditoría** — 62 puntos de 80 evaluados. Los 20 de escucha siguen abiertos. No se extrapola a 100 ni se da por superado el umbral de 80. La nota expresa un juicio de ingeniería y no sustituye a la aceptación humana.

**Escucha sugerida** — En Vintage Strings, sostener el mismo acorde con el efecto apagado y con Ensemble a volumen percibido comparable. Comprobar el cuerpo al sumar a mono. En Warm Analog Pad, dejar una cola larga y tocar una séptima nota para escuchar la transición de voz. Probar también el registro alto con y sin saturación, empezando a volumen moderado. Quedan fuera Safari, el controlador MIDI físico, las sesiones prolongadas y la comparación con el hardware original.
