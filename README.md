# LAB-PS6 · Dos sintetizadores a partir del mismo encargo

**VITALAB Research · EXP-AI-001 · 29 de diciembre de 2026**

¿Hasta dónde llega un asistente de programación con un solo encargo? Pedimos un sintetizador de seis voces inspirado en el Korg Polysix de 1981. Tenía que caber en un único HTML, sonar sin conexión y permitir tocar, editar y guardar sonidos. Se hicieron dos ejecuciones, una en Claude Chat Free y otra en Codex Pro.

**Las dos entregas funcionan.** La diferencia más clara se puede probar con tres teclas. Al activar HOLD a mitad de un acorde y después desactivarlo, Sonnet puede dejar las notas sonando. Astra las libera, aunque su manejo de MIDI tiene otro problema que puede silenciar notas ajenas al canal seleccionado.

[Leer el encargo original](docs/LAB-PS6-Prompt-original.txt) · [Ver la conversación de Claude](docs/claude/conversacion.md) · [Repetir las pruebas](pruebas/README.md)

## Tocar los dos instrumentos

Descarga el repositorio desde **Code → Download ZIP**, descomprímelo y abre el HTML de cada carpeta en un navegador de escritorio. Los dos archivos tienen el mismo nombre. Empieza con el volumen bajo y pulsa una tecla para activar el audio. El botón **PANIC** detiene las voces.

### Claude Chat Free · Sonnet 5.6

[HTML original](sonnet/LAB-PS6.html) · [Captura del Mac con Dark Atmosphere](docs/imagenes/sonnet.webp) · [Auditoría de Sonnet](docs/LAB-PS6-Auditoria-VEF.md)

[![Panel de Sonnet con el programa Dream Ensemble](docs/imagenes/sonnet-dream.webp)](docs/imagenes/sonnet-dream.webp)

### Codex Pro · GPT-6.3 Astra Ultra

[HTML original](astra/LAB-PS6.html) · [Captura del Mac con Analog Lead modificado](docs/imagenes/astra.webp) · [Auditoría de Astra](docs/LAB-PS6-Auditoria-Astra.md)

[![Panel de Astra con el programa Dream Ensemble](docs/imagenes/astra-dream.webp)](docs/imagenes/astra-dream.webp)

Las imágenes grandes muestran ambos HTML abiertos en Chromium con **Dream Ensemble**. Los enlaces de cada apartado llevan a las capturas de la sesión en el Mac, recortadas para excluir el escritorio. Los programas homónimos usan ajustes distintos.

## Qué ocurrió en cada sesión

| Condición | Sonnet | Astra |
|---|---|---|
| Entorno declarado por Serx | Claude Chat gratuito, sin Claude Code | Codex Pro, proyecto nuevo y razonamiento Ultra |
| Intervención humana | Un encargo pegado en el chat | El mismo texto como archivo y una aclaración para que lo ejecutara |
| Actividad observada | Carga de `frontend-design`, actualización de memoria, creación, revisión y pruebas | Tres subagentes para DSP, efectos y QA |
| Duración comunicada | Sin registro fiable | 12 min 51 s |
| Consumo comunicado | Sin registro | 4 % de la cuota semanal |
| Tamaño del HTML | 19.993 bytes | 80.697 bytes |

Los tiempos y el consumo de Codex proceden de Serx. La actualización de memoria que aparece en Claude no revela qué información tenía disponible al principio. Se comparan dos entregas concretas hechas con herramientas y recursos distintos. Con una ejecución por entorno no se pueden aislar las causas de las diferencias ni estimar un coste estable por instrumento.

## Qué se pudo medir

| Prueba | Sonnet | Astra |
|---|---:|---:|
| Presets de fábrica | 8 | 8 |
| Voces musicales independientes | 6 | 6 |
| Pendiente medida entre 880 y 1.760 Hz con corte a 110 Hz | 23,81 dB/oct | 23,81 dB/oct |
| HOLD antes y durante el acorde, con y sin ARP | 2 de 4 | 4 de 4 |
| Pico máximo de muestra con el volumen inicial de cada versión | 0,710 | 0,557 |
| Valoración técnica provisional de la auditoría | 40/55 | 49/55 |

La puntuación resume cinco criterios de ingeniería. El informe inicial de Sonnet también puntúa entrega, interfaz y comunicación de límites, de ahí su subtotal distinto. Los picos corresponden a seis notas durante cuatro segundos a 44,1, 48 y 96 kHz. El volumen inicial era del 60 % en Sonnet y del 77 % en Astra. [Consultar los registros](registros/).

### Dos fallos que se pueden reproducir

1. **Sonnet y HOLD.** Selecciona Poly Brass, apaga ARP y HOLD, mantén Q, E y T, activa HOLD y suelta las teclas. Desactiva HOLD. En la prueba las voces permanecieron activas después de dos segundos. Pulsa PANIC para recuperarte. Con ARP encendido, la misma secuencia puede interrumpir el arpegio antes de desactivar HOLD.
2. **Astra y CC123.** Mantén Q en el ordenador y añade notas por los canales MIDI 1 y 2. Envía CC123 al canal 1. En la prueba simulada se silenciaron las tres fuentes porque la orden llama a PANIC global.

### Escucha en el estudio

Serx prefirió Astra por la calidez, la respuesta del filtro, la naturalidad de los efectos y la distribución de los controles. Valoró la interfaz con un notable alto. En Sonnet observó crujidos en el móvil que no se repitieron en el MacBook M5. La causa quedó sin determinar.

La escucha fue abierta. A 48 kHz los niveles RMS de Astra quedaron entre 1,83 y 7,40 dB por debajo de Sonnet según el preset. Para comparar únicamente el timbre conviene igualar el registro, la forma de onda, la envolvente y la sonoridad, primero sin efectos.

## Material y trazabilidad

- [Sesión de Claude y dos capturas de actividad](docs/claude/conversacion.md). Las pruebas que Claude declaró aparecen separadas de los resultados de la auditoría posterior.
- [Método de reproducción](pruebas/README.md) y [registros originales](registros/). Los ensayos de navegador usan Chromium y entradas simuladas. El cálculo de audio fuera del navegador no mide los cortes en un dispositivo real.
- [Huellas SHA-256](SHA256SUMS). Permiten comprobar los dos instrumentos, el encargo, las auditorías y las imágenes.

Los dos prototipos se publican tal como se recibieron, incluidos los fallos descritos. Queda abierta la validación con hardware MIDI físico y la comparación con el sintetizador original.
