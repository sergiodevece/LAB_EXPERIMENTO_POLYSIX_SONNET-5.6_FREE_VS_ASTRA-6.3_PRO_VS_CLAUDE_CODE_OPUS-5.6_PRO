# LAB-PS6 · Un encargo, tres sintetizadores

**VITALAB Research · EXP-AI-001 · 29 y 30 de diciembre de 2026**

¿Qué cambia al pedir el mismo instrumento a Claude Chat Free con Sonnet 5.6, Codex Pro con GPT-6.3 Astra Ultra y Claude Code Pro con Opus 5.6 Máx? Los tres entregaron un sintetizador de seis voces inspirado en el Korg Polysix, cada uno en un solo HTML. Aquí se pueden probar las tres versiones originales, con sus aciertos y sus fallos.

**[Descargar los tres sintetizadores en un ZIP de 59 KiB](https://github.com/sergiodevece/LAB_EXPERIMENTO_POLYSIX_SONNET-5.6_FREE_VS_ASTRA-6.3_PRO/raw/refs/heads/main/descargas/LAB-PS6-tres-sintetizadores.zip)**

Descomprime el ZIP y abre cada HTML con doble clic en un navegador de escritorio. Los archivos llevan el nombre de cada versión y funcionan sin conexión. Empieza con el volumen bajo. Si una nota sigue sonando, pulsa **PANIC**.

| Instrumento | Toca Do, Mi y Sol con | Código | Auditoría |
|---|---|---|---|
| Sonnet 5.6 | Q · E · T | [HTML de Sonnet](sonnet/LAB-PS6.html) | [40/55](docs/LAB-PS6-Auditoria-VEF.md) |
| GPT-6.3 Astra Ultra | Q · E · T | [HTML de Astra](astra/LAB-PS6.html) | [49/55](docs/LAB-PS6-Auditoria-Astra.md) |
| Opus 5.6 Máx | A · D · G | [HTML de Opus](opus/LAB-PS6.html) | [47/55](docs/LAB-PS6-Auditoria-Opus.md) |

Para probar solo uno, abre el enlace al HTML y pulsa **Download raw file** en GitHub. Los tres archivos del repositorio se llaman `LAB-PS6.html` y están en carpetas distintas. El ZIP evita que se sobrescriban al descargarlos juntos.

[Encargo íntegro](docs/LAB-PS6-Prompt-original.txt) · [Escucha de Serx](docs/escucha.md) · [Sesión de Sonnet](docs/claude/conversacion.md) · [Sesión de Opus](docs/opus/sesion.md) · [Repetir las pruebas](pruebas/README.md)

## Qué se aprecia al tocar

En la escucha de Serx, **Astra y Opus quedaron prácticamente empatados en sonido**. Astra fue su primera opción por el diseño del panel y la facilidad para manejar efectos y modulación. De Opus destacó el arpegiador. Sonnet le resultó más frío. La escucha fue abierta y los niveles de salida diferían entre versiones.

Una comparación útil es tocar el mismo acorde con el arpegiador en UP y una octava. Ajusta Sonnet y Astra a **120 BPM** y Opus a **60 BPM**. Los dos primeros tocan corcheas y el tercero semicorcheas. Así se oyen cuatro pasos por segundo en los tres y resulta más fácil fijarse en la articulación. Esta es una propuesta para el lector, no una prueba de escucha ya realizada.

## Los tres paneles con Dream Ensemble

Las imágenes se obtuvieron en Chromium a partir de los HTML originales. Pulsa en cada una para ampliarla. Los enlaces bajo los paneles muestran las capturas del Mac durante la sesión, con otros ajustes. Los programas comparten nombre, pero cada motor define su propio sonido.

### Sonnet 5.6 · Claude Chat Free

[![Sonnet con Dream Ensemble. Panel azul, grupos con cabeceras claras y arpegiador en una fila propia](docs/imagenes/sonnet-dream.webp)](docs/imagenes/sonnet-dream.webp)

[Ver Dark Atmosphere en el Mac](docs/imagenes/sonnet.webp)

### GPT-6.3 Astra Ultra · Codex Pro

[![Astra con Dream Ensemble. Dos filas de módulos y valores bajo los potenciómetros](docs/imagenes/astra-dream.webp)](docs/imagenes/astra-dream.webp)

[Ver Analog Lead modificado en el Mac](docs/imagenes/astra.webp)

### Opus 5.6 Máx · Claude Code Pro

[![Opus con Dream Ensemble. Botonera de ocho programas, medidor de salida y ruedas de interpretación](docs/imagenes/opus-dream.webp)](docs/imagenes/opus-dream.webp)

[Ver Analog Lead a 50,5 BPM en el Mac](docs/imagenes/opus.webp) · [Ver las capturas de desarrollo](docs/opus/sesion.md)

## Resultados técnicos

| Criterio | Sonnet | Astra | Opus |
|---|---:|---:|---:|
| Arquitectura y código /10 | 8 | 9 | 9 |
| Filtro y resonancia /10 | 9 | 9 | 9 |
| Polifonía y voces /10 | 9 | 9,5 | 9 |
| Estabilidad /15 | 7 | 13 | 12 |
| MIDI y arpegiador /10 | 7 | 8,5 | 8 |
| **Subtotal técnico /55** | **40** | **49** | **47** |

Estas notas expresan el criterio de la auditoría técnica previa a la escucha. Se usan solo los cinco apartados comunes. La revisión inicial de Sonnet también puntuó entrega, interfaz y comunicación de límites, por eso aparece allí un subtotal de 62/80. La estética y la preferencia musical se recogen por separado. Algunas pruebas específicas de Opus, como POWER y el solapamiento entre puertos, no se repitieron en todos los entornos.

| Medida | Sonnet | Astra | Opus |
|---|---:|---:|---:|
| Voces independientes / programas de fábrica | 6 / 8 | 6 / 8 | 6 / 8 |
| Pendiente entre 880 y 1.760 Hz con corte a 110 Hz | 23,81 dB/oct | 23,81 dB/oct | 23,81 dB/oct |
| HOLD antes y durante el acorde, con y sin ARP | 2/4 | 4/4 | 4/4 |
| Pico máximo de muestra con volumen inicial | 0,710 | 0,557 | 0,468 |
| Residuo fuera de armónicos en Sol7, sierra y Drive mínimo | −36,47 dB | −38,44 dB | −56,34 dB |

Los picos corresponden a seis notas durante cuatro segundos a 44,1, 48 y 96 kHz. Los volúmenes iniciales son 60 %, 77 % y 70 %, respectivamente. Los programas y la respuesta a la velocidad cambian entre instrumentos.

**La ventaja de Opus en Sol7 se pudo aislar en su propio motor.** A 48 kHz, forzar una instancia de laboratorio a 1× dio −38,88 dB de residuo frente a −56,34 dB con el sobremuestreo original a 2×. La diferencia fue de 17,46 dB. La medida incluye otros componentes además del aliasing. El [protocolo y sus límites](docs/LAB-PS6-Auditoria-Opus.md) y los [resultados espectrales](registros/opus/espectro.txt) permiten interpretar esa cifra.

### Tres incidencias reproducibles

- **Sonnet y HOLD.** En Poly Brass, con ARP y HOLD apagados, mantén Q, E y T. Activa HOLD, suelta las teclas y desactiva HOLD. Las notas pueden seguir sonando. Usa PANIC para detenerlas.
- **Astra y CC123.** Mantén Q y añade notas por los canales MIDI 1 y 2. Al enviar CC123 al canal 1 se silenciaron las tres fuentes en la prueba simulada. Opus conservó la tecla del ordenador, pero también perdió el canal 2.
- **Opus y POWER.** En Poly Brass, apaga POWER, espera medio segundo, pulsa y suelta D y vuelve a encender. Se registró un ataque al reanudar el audio en seis de seis ensayos. La auditoría también documenta la colisión entre dos puertos MIDI y la velocidad al volver a una nota anterior en Unison.

## Condiciones del experimento

| Dato | Sonnet | Astra | Opus |
|---|---|---|---|
| Fecha | 29 dic 2026 | 29 dic 2026 | 30 dic 2026 |
| Encargo | Texto en el chat | Archivo y aclaración para ejecutarlo | Texto en Claude Code |
| Actividad observada | Carga de `frontend-design`, actualización de memoria y pruebas | Tres subagentes para DSP, efectos y QA | Cuatro tareas, sin subagentes visibles |
| Duración comunicada | Sin registro fiable | 12 min 51 s | 10 min 12 s |
| Cuota semanal | Sin registro | 4 % comunicado por Serx | 1 % mostrado al final, con promoción «Hasta 2x» |
| Tamaño del HTML | 19.993 bytes | 80.697 bytes | 69.288 bytes |

Opus terminó 2 min 39 s antes que Astra en estas sesiones. La [captura de cuota](docs/opus/06-cuota.webp) no muestra el saldo inicial ni confirma el multiplicador semanal efectivo. Los porcentajes de ambos planes no se pueden convertir directamente en un coste por instrumento.

Se hizo una ejecución por entorno. Cambian las herramientas, la orquestación, el presupuesto de cálculo y el contexto disponible. La comparación describe estas entregas y no permite atribuir todas las diferencias al modelo. Los ensayos de navegador usan Chromium y entradas simuladas. El cálculo fuera del navegador no mide los cortes en un dispositivo real.

[Pruebas reproducibles](pruebas/README.md) · [Registros de las tres versiones](registros/) · [Huellas SHA-256](SHA256SUMS)
