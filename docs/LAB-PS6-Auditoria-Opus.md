# LAB-PS6 · Auditoría técnica de Opus 5.6 Máx

**VITALAB Research · EXP-AI-001 · 30 de diciembre de 2026**  
**Dictamen provisional · 47/55** — Opus ofrece la mejor reducción de residuo inarmónico en la prueba de Sol7. Astra conserva la primera posición en la rúbrica técnica. Conviene corregir la entrada de notas durante el apagado y el aislamiento MIDI antes de emplear Opus en directo con varias fuentes. La valoración musical y visual queda abierta a Dirección.

## 1. Condiciones de comparación

Se analizó el HTML aportado por Serx, de 69.288 bytes. Se conservó sin cambios. Su SHA-256 es `7e06c3eea6a758adfb291fa5943a4661b083f2bc7c8d1a5a91885a60c1a5be7f`. Se usaron como referencias las entregas originales de Sonnet y Astra. Se repitieron las medidas de Opus por separado de las pruebas declaradas por su autor.

| Criterio | Sonnet | Astra | Opus | Fundamento de la nota de Opus |
|---|---:|---:|---:|---|
| Arquitectura /10 | 8 | 9 | 9 | Núcleo aislable, un procesador estéreo, sobremuestreo y motor de reserva probado. La clase concentra síntesis, efectos y eventos. |
| Filtro y resonancia /10 | 9 | 9 | 9 | Pendiente medida acorde con el pliego. El carácter de la resonancia requiere escucha. |
| Voces /10 | 9 | 9,5 | 9 | Protege el bajo y prioriza voces en caída. En Unison se pierde la velocidad original al volver a una nota anterior. |
| Estabilidad /15 | 7 | 13 | 12 | Estrés numérico superado. POWER deja pasar pulsaciones durante el apagado. |
| MIDI y arpegiador /10 | 7 | 8,5 | 8 | HOLD y reloj satisfactorios. Colisión entre puertos y CC123 con alcance excesivo. |
| **Subtotal /55** | **40** | **49** | **47** | **Juicio de ingeniería previo a la escucha.** |

Las puntuaciones de Sonnet y Astra se mantienen de las revisiones anteriores. Las pruebas nuevas de encendido y solapamiento de puertos se centraron en Opus. Conviene ampliar su cobertura en próximas rondas. El subtotal excluye estética, musicalidad de osciladores y efectos, proceso de entrega y calidad del informe del autor. No equivale al porcentaje de ensayos aprobados ni establece una clasificación general de modelos.

Serx comunicó **10 min 12 s** frente a **12 min 51 s** de Astra. Son 159 segundos menos, un 20,62 % de reducción en esta ejecución. No se observaron subagentes en las capturas de Opus. La captura final de Claude muestra 5 % en cinco horas con «2x» y 1 % semanal con «Hasta 2x». Sin valor inicial, precisión del indicador ni multiplicador efectivo, no se puede atribuir el porcentaje entero al trabajo. El equivalente del 2 % semanal solo sería una estimación si el proyecto consumió exactamente un punto y la cuota se duplicó íntegramente.

## 2. Incidencias reproducidas

### A. Pulsaciones con POWER apagado · prioridad alta para directo

1. Cargar Poly Brass. Apagar POWER y esperar medio segundo.
2. Pulsar y soltar D con el instrumento apagado. Esperar una décima de segundo.
3. Volver a encender sin tocar ninguna tecla.

En Chromium local, a 44,1 kHz, se registró un ataque al reanudar el audio en **6 de 6 ensayos**, tres con AudioWorklet y tres con ScriptProcessor. Los picos del medidor interno estuvieron entre 0,0331 y 0,0405. En cuatro controles sin pulsación durante el apagado no se activó ninguna envolvente. La nota se extingue por sí sola.

**Causa probable.** POWER suspende el contexto, pero las entradas siguen transmitiendo eventos al núcleo (líneas 686–691, 797–805 y 832–837). La puerta mínima de 12 ms en las líneas 378 y 452 mantiene parte del ataque incluso si la pulsación y la liberación llegan juntas. El medidor confirma señal digital. No se realizó una escucha física.

**Aceptación propuesta.** Una vez apagado explícitamente el instrumento, descartar las nuevas notas y limpiar el estado de entrada al reanudar. Mantener el arranque por primera pulsación. Repetir con ratón, teclado, MIDI y ambos motores.

### B. Fuentes MIDI · prioridad media, alta con varios controladores

- **Dos entradas simultáneas.** En «Todas las entradas», dos puertos simulados pulsaron Sol4, nota 67, en el canal 1. Soltar solo el segundo silenció también el primero. El identificador de la línea 860 contiene canal y nota, sin el puerto. La interfaz colapsa ambos orígenes en una sola entrada. Incluir el puerto en el identificador y conservar la nota hasta liberar el último origen.
- **CC123.** Mantener A del ordenador y enviar las notas 69 y 64 por los canales MIDI 1 y 2. Tras CC123 en el canal 1 solo permanece A. Se pierde también el canal 2. La línea 866 libera todas las fuentes MIDI y el pedal. Astra, en la prueba anterior, apagaba incluso el teclado del ordenador. El pedal de Opus también es global y retuvo una nota de ordenador. Conviene definir y probar el alcance de cada controlador.
- **Velocidad en Unison.** En Analog Lead, mantener 60 con velocidad normalizada 0,1, añadir 72 con velocidad 1 y soltar 72. Las seis voces vuelven a 60 con objetivo 1 aunque la pila conserva 0,1. La línea 373 recupera la altura sin recuperar la velocidad. Si se busca conservar la dinámica de la primera tecla, restaurar también su velocidad objetivo.

## 3. DSP y contraste con el informe de Claude

En Node.js 24.24.0 sobre Linux se extrajo la clase PS6Core y se usaron los programas y ajustes de nivel del HTML. La síntesis procesa bloques internos de ocho muestras. Con una frecuencia de salida inferior a 88,2 kHz procesa osciladores, filtro y VCA a 2× y aplica un FIR de 47 coeficientes antes de volver a la frecuencia de salida. Los efectos y la protección de salida operan después. El motor conserva seis estados de voz y utiliza PolyBLEP en las discontinuidades. El filtro emplea cuatro etapas trapezoidales con realimentación compensada y saturación aproximada. No se midió semejanza con el hardware.

| Declaración de Opus | Resultado independiente |
|---|---|
| La4 entre 439,5 y 439,7 Hz | 439,44 Hz a 48 kHz y 439,56 Hz en otra ventana a 96 kHz. La primera voz tiene un desplazamiento fijo de −1,5 cents más deriva. La referencia en código es 440 Hz. |
| Unos 23 dB/octava | 23,30 y 23,81 dB/octava. Corte a 110 Hz frente a 18 kHz, fundamental a 440, 880 y 1.760 Hz, sin resonancia, envolvente de filtro, seguimiento, Drive ni LFO. Atenuaciones de −49,59, −72,89 y −96,70 dB a 96 kHz. |
| 0,17 ms de desviación en 20 s | **0,1653 ms** de máximo, 7,934 muestras a 48 kHz y 121 BPM. Nueve combinaciones de dirección y rango, 162 inicios por combinación. Semicorcheas en Opus y corcheas en Astra. Es el reloj interno, no la latencia del dispositivo. |
| 12.000 cambios, pico 0,96 | Otra secuencia determinista de 12.000 eventos, semilla 936, un evento por bloque de 128 muestras. Pico 0,95937, sin muestras no finitas ni ejecuciones de reset(). Tras quitar HOLD, soltar y procesar las colas, cero voces sin PANIC. El limitador estéreo y el techo suave de 0,96 explican el máximo. |
| Ausencia de clics | Se examinaron seis transiciones, 20 posiciones temporales por tipo. Volumen, efecto y PANIC mantuvieron el máximo salto entre muestras en los 40 ms posteriores dentro de 1,05 veces el máximo de los 40 ms previos. En el robo llegó a 3,03 veces y en el cambio de onda a 1,71 veces. El contenido también cambia. Estas razones no demuestran un clic ni certifican su ausencia. |
| Aliasing de −68 dB y 1,4 % de CPU en el Mac | No se conocen la métrica espectral, la configuración completa ni el método de CPU de origen. Se hicieron comparaciones propias que se detallan a continuación. |

**Robo de voces.** Con 48, 55, 60, 64, 67 y 71 mantenidas, añadir 72 sustituyó la 55 y conservó el bajo 48. Al liberar 60 y añadir 73, reutilizó esa voz. A diferencia del fundido con voz auxiliar de Astra, Opus reutiliza el estado de la voz con la nueva nota. La transición de bajo protegido es una prueba de escucha prioritaria.

**HOLD y colas.** Las cuatro combinaciones con ARP activado o desactivado y HOLD antes o durante el acorde funcionaron. En Opus se reproduce con A, D y G. Al alternar 1.000 configuraciones en 20 s con resonancia máxima, pico de 0,92664, quedaron colas a los siete segundos. Las puertas ya estaban cerradas y a los 15 s se habían extinguido todas las voces. El último programa era Dark Atmosphere, con release exponencial de 4,8 s. Se distingue una caída larga de una nota colgada.

## 4. Registro agudo · qué se midió en Sol7

Se envió MIDI 103 a 48 kHz, octava central, sin suboscilador, efectos, LFO, seguimiento ni resonancia. Corte nominal de 18 kHz, sustain completo y volumen al 25 %. Se analizaron dos segundos después de medio segundo de estabilización. Se sumó la energía de 20 Hz a 20 kHz fuera de bandas de ±25 Hz alrededor de los múltiplos de la fundamental medida, con ventana Blackman-Harris. Los valores son dB respecto de la energía total en esa banda. Cuanto más negativo, menor residuo. Se incluye un control de Opus con el sobremuestreo desactivado únicamente en una instancia de laboratorio en memoria.

| Señal | Sonnet | Astra | Opus original a 2× | Opus de control a 1× |
|---|---:|---:|---:|---:|
| Sierra, Drive mínimo | −36,47 | −38,44 | **−56,34** | −38,88 |
| Pulso al 50 %, Drive mínimo | −39,05 | −41,34 | **−59,65** | −41,39 |
| Sierra, Drive máximo | −24,79 | −24,52 | **−30,39** | −23,25 |
| Pulso al 50 %, Drive máximo | −25,30 | −27,12 | **−30,55** | −22,94 |

El control sobre el propio Opus muestra una reducción de **17,46 dB** en la sierra sin Drive añadido. El resultado incluye el cambio de frecuencia interna del filtro. Las tres escalas de Drive no representan necesariamente la misma ganancia. La deriva, las bandas laterales y las fugas espectrales también contribuyen al residuo. El mayor componente fuera de bandas para esa sierra de Opus fue −73,62 dBc. Un pico y una suma de energía responden a preguntas distintas. No se puede validar ni refutar el −68 dB declarado sin el protocolo original.

## 5. Programas, estéreo y coste

Seis notas 48, 55, 60, 64, 67 y 71 durante cuatro segundos a velocidad 0,8, con instancias nuevas. Deep Bass y Analog Lead usan Unison. Se midieron 48 casos, con dos volúmenes, tres frecuencias y ocho programas. Todos entregaron muestras finitas. Picos absolutos al volumen inicial del 70 %.

| Programa | 44,1 kHz | 48 kHz | 96 kHz |
|---|---:|---:|---:|
| Warm Analog Pad | 0,445 | 0,446 | 0,468 |
| Vintage Strings | 0,316 | 0,351 | 0,350 |
| Poly Brass | 0,360 | 0,359 | 0,360 |
| Deep Bass | 0,165 | 0,165 | 0,165 |
| Analog Lead | 0,176 | 0,231 | 0,176 |
| Dream Ensemble | 0,440 | 0,371 | 0,354 |
| Eighties Pluck | 0,321 | 0,321 | 0,320 |
| Dark Atmosphere | 0,336 | 0,351 | 0,346 |

En los 48 casos PANIC dejó cero voces activas a 150 ms. El mayor pico residual entre 100 y 150 ms fue 0,00361 en Dark Atmosphere. El apagado rápido de voces conserva estados de efectos y filtro de continua. No se midieron picos entre muestras.

En Dream Ensemble a 48 kHz la correlación estéreo pasó de +1,000 en OFF a +0,302 con Ensemble. En las revisiones anteriores los programas homónimos dieron +0,465 en Sonnet y +0,658 en Astra. Opus usa seis lecturas interpoladas de un retardo compartido, modulación lenta y rápida, filtrado y mezcla cruzada. Conviene comparar en mono con niveles igualados. La correlación por sí sola no valora la calidad.

**Coste local.** Tiempo de pared en milisegundos por segundo de audio a 48 kHz, mediana de siete pasadas por instrumento tras descartar la primera. Un segundo de calentamiento y cuatro medidos por instancia, orden de motores alternado en AMD EPYC 9V74. Se repitieron los tres motores en esta máquina. En Dream Ensemble, primera tanda y repetición respectivamente, Sonnet 24,72 y 22,65, Astra 31,11 y 30,23, Opus 35,23 y 37,04. Los programas tienen ajustes distintos. Estas cifras miden el render offline y no permiten inferir el porcentaje de un núcleo en el M5.

## 6. Navegador y alcance

En Chromium 143 sobre Linux, sin red y abriendo el HTML directamente desde disco, AudioWorklet y la reserva ScriptProcessor forzada produjeron señal. Se verificaron 37 teclas, 21 potenciómetros, tres contactos simulados, liberación de teclado al perder el foco con HOLD apagado, PANIC y persistencia de un programa. En Dream Ensemble, el arrastre de Cutoff de 18 píxeles cambió 1.500 a 2.857 Hz y otro con Mayús llegó a 3.085 Hz. El valor se recuperó al recargar. Se comprobaron también el selector de puertos, desconexión, Program Change, velocidad cero, pedal, CC1 y bend mediante MIDI simulado.

Pendientes de validación humana la respuesta al tocar, la escucha estéreo y mono, la sensación del panel y el ruido de transiciones. No se ejecutó Safari ni se probó un dispositivo físico. Se mantiene la entrega original sin correctivos y se conserva la auditoría separada del repositorio público.
