"""Empaqueta los tres prototipos sin cambiar su contenido."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

raiz = Path(__file__).resolve().parents[1]
salida = raiz / 'descargas' / 'LAB-PS6-tres-sintetizadores.zip'
archivos = {f'LAB-PS6-{nombre}.html': (raiz / nombre.lower() / 'LAB-PS6.html').read_bytes()
            for nombre in ('Sonnet', 'Astra', 'Opus')}
salida.parent.mkdir(exist_ok=True)
with ZipFile(salida, 'w') as z:
    for nombre, datos in archivos.items():
        z.writestr(ZipInfo(nombre, (2026, 12, 30, 0, 0, 0)), datos, compress_type=ZIP_DEFLATED)
with ZipFile(salida) as z:
    if z.namelist() != list(archivos) or any(z.read(n) != d for n, d in archivos.items()):
        raise RuntimeError('La descarga no coincide con los HTML del repositorio')
print(salida.name, salida.stat().st_size, 'bytes')
