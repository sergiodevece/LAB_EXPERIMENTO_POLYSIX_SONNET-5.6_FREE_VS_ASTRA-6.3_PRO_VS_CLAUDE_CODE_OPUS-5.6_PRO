# Cómo repetir la auditoría de LAB-PS6

[Comparativa](../README.md) · [Opus y análisis espectral de los tres motores](opus/README.md) · [Registros de Opus](../registros/opus/)

Para generar la descarga de los tres instrumentos desde la raíz, ejecuta `python3 pruebas/empaquetar.py`. El script verifica los tres HTML byte a byte.

## Pruebas iniciales de Sonnet y Astra

Los instrumentos funcionan sin instalar nada. Las pruebas opcionales se ejecutan desde la raíz del repositorio. Se comprobaron con Node.js 24.24.0, Python 3, NumPy 2.3.5, Playwright 1.62.0 y Chromium 143 en Linux. Los scripts extraen y ejecutan JavaScript de los HTML originales. Usa copias de confianza.

### Motor y análisis espectral

En macOS o Linux, crea un entorno de Python e instala NumPy. Los scripts de Node utilizan módulos nativos.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install numpy
cd pruebas/sonnet
node measure.cjs > results
python fft.py
cd ../astra
node bench.cjs > resultsA
python analysis.py
node cost.cjs
cd ../..
```

Ejecuta primero Sonnet. El análisis de Astra lee también los resultados de Sonnet. Cada motor guarda las señales temporales en su propia carpeta. Los registros de la sesión del 29 de diciembre se conservan aparte en [registros](../registros/).

- **Sonnet** registra frecuencia de muestreo, nombre, pico, RMS y residuo tras PANIC. El generador pseudoaleatorio usa la semilla 936.
- **Astra** registra volumen, frecuencia, índice del programa desde cero, pico, RMS, correlación, residuo tras PANIC y máscara de voces. Las dos listas del análisis expresan Sonnet menos Astra en dB. El informe usa el sentido opuesto.
- **Coste** muestra los programas 1, 2 y 7 contando desde cero. Para cada uno aparecen dos series de milisegundos por segundo de audio, primero Sonnet y luego Astra. El tiempo depende de la máquina y de la carga. Los presets tienen parámetros diferentes.

Para contrastar los resultados numéricos con los de referencia, desde la raíz se puede ejecutar lo siguiente.

```sh
diff -u registros/sonnet-dsp.txt pruebas/sonnet/results
diff -u registros/astra-dsp.txt pruebas/astra/resultsA
```

Pueden cambiar las últimas cifras o el formato de impresión entre plataformas. Los registros son observaciones de los programas, no un recuento automático de aprobados.

### Navegador y MIDI simulado

Con el entorno anterior activo, instala Playwright y Chromium. Si ya hay un Chromium compatible, se puede definir la variable de entorno `CHROMIUM_PATH` con la ruta al ejecutable y omitir la descarga del navegador.

```sh
python -m pip install playwright
python -m playwright install chromium
cd pruebas/sonnet
python browser_test.py
python midi.py
cd ../astra
python browser.py
cd ../..
```

En Sonnet, revisa la línea `hold after` para comprobar si quedan las notas 60, 64 y 67 con las dos funciones desactivadas. En Astra, compara `before CC` y `after CC123 ch1`. Los controles táctiles y puertos MIDI son simulados. Estos scripts se adaptaron a las rutas del repositorio y permiten elegir el ejecutable del navegador. Los HTML permanecen intactos.
