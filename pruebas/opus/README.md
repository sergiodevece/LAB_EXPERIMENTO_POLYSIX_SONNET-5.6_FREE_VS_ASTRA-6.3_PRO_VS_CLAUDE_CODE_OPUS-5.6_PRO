# EXP-AI-001 · Banco de pruebas de la tercera entrega

[Comparativa](../../README.md) · [Auditoría de Opus](../../docs/LAB-PS6-Auditoria-Opus.md) · [Registros de referencia](../../registros/opus/)

Los scripts ejecutan el JavaScript de los tres instrumentos del repositorio. Usa copias de confianza. Las rutas se han adaptado al repositorio y el comparador reutiliza el banco de Astra. Para esta prueba usa el repositorio completo. La descarga ligera contiene solo los instrumentos.

## Repetición en macOS o Linux

Desde la raíz del repositorio y con Node.js 24 y Python 3 instalados, ejecuta las operaciones que necesites. La instalación de dependencias requiere conexión. Las pruebas del sintetizador en Chromium se hacen en un contexto sin red.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install numpy scipy playwright
python -m playwright install chromium
cd pruebas/opus
node bench.cjs
node extras.cjs
node recovery.cjs
node transitions.cjs
node control.cjs
node compare.cjs
python spectrum.py
python browser.py
python power.py
cd ../..
```

Si usas otro Chromium, define CHROMIUM_PATH con la ruta al ejecutable. En la auditoría se utilizó esa opción con Chromium 143. Los resultados se imprimen en la terminal y los ficheros .raw temporales se escriben en la carpeta de ejecución. La carpeta `registros/opus` contiene los valores de referencia de esta auditoría.

## Lectura de resultados

- bench.cjs calcula los picos, RMS, correlación, residuo de PANIC y voces activas en las filas preset. Los programas se numeran del 0 al 7. Las filas arp muestran rango, dirección, primeros pasos, número total de inicios y desviación máxima en muestras.
- extras.cjs comprueba 12.000 eventos, saltos en la muestra de frontera, velocidad de retorno en Unison y caída de envolventes. recovery.cjs prolonga hasta 18 s la observación de las colas tras 1.000 configuraciones.
- transitions.cjs compara 40 ms a cada lado de cada cambio. Las columnas muestran el evento, máximos de primera diferencia antes y después y mayor razón individual sobre veinte ensayos.
- control.cjs fuerza el factor 1× en una instancia efímera. compare.cjs carga Sonnet y Astra además de Opus. Calcula señales de referencia y tiempos para los tres motores en ese orden. Los índices 1, 2, 7 y 5 corresponden a Vintage Strings, Poly Brass, Dark Atmosphere y Dream Ensemble.
- spectrum.py requiere ejecutar antes bench.cjs, extras.cjs, control.cjs y compare.cjs. En los datos de Sol7 los prefijos g0, g1, s103 y base corresponden a Sonnet, Astra, Opus y Opus 1×. Los dos últimos dígitos representan Drive (0 mínimo, 1 máximo) y onda (0 sierra, 1 pulso). Las columnas muestran frecuencia, residuo agregado en dB y mayor componente en dBc.
- browser.py y power.py observan el estado y medidor del propio núcleo. En power.txt el primer booleano indica si se forzó la reserva y el segundo si hubo una tecla con POWER apagado. Tras la reactivación se informa del pico, el máximo de envolvente y el número de mensajes de estado. Los valores temporales pueden variar.
