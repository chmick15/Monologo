# Generación de los PDF de la Biblioteca del Taller de Nanard

Genera los 6 volúmenes PDF (`../../pdf/`) a partir de los datos del taller
(`js/data/*.js` + `js/glosario.js`), **sin inventar nada**: si un campo no
existe en los datos, no se imprime. Cada volumen lleva página de portada
(con el logo de `assets/logo/`) e índice con números de página verificados
contra los marcadores del propio PDF.

## Volúmenes

| Archivo | Contenido |
|---|---|
| `pdf/01-teoria-del-curso.pdf` | Los 22 módulos (teoría completa) |
| `pdf/02-mecanismos-del-humor.pdf` | Los 31 mecanismos con ejemplos descompuestos |
| `pdf/03-ejercicios-del-curso.pdf` | Los 102 ejercicios de los módulos |
| `pdf/04-creatividad-diaria.pdf` | Los 73 ejercicios de creatividad diaria |
| `pdf/05-sesiones-guiadas.pdf` | Las 8 sesiones guiadas |
| `pdf/06-glosario-y-fuentes.pdf` | Glosario (58 términos) y bibliografía/fuentes |

## Uso

```bash
pip install xhtml2pdf pymupdf font-roboto matplotlib
node extraer-datos.js   # genera data.json (ignorado por git)
python3 gen.py          # escribe los 6 PDF en ../../pdf/
```

## Cómo funciona

1. `extraer-datos.js` evalúa los archivos de datos con Node y vuelca un
   `data.json` junto a este script (archivo generado, no versionado).
2. `gen.py` transforma el HTML de las secciones a un HTML apto para
   xhtml2pdf (callouts, tablas, ejemplos), construye portada + índice +
   capítulos y renderiza con pisa.
3. El índice se construye en dos pasadas: la primera pagina el documento
   sin índice, lee los marcadores (outline) del PDF y la segunda inserta
   la tabla con los números reales; se repite hasta que los números se
   estabilizan.
4. `pymupdf` estampa después la cabecera (título del volumen · TALLER DE
   NANARD, con filete dorado) y el pie con número de página en todas las
   páginas menos la portada.

## Fuentes (tipografía)

- **Títulos/estructura**: Roboto (Apache 2.0), del paquete pip `font-roboto`.
- **Cuerpo de lectura**: DejaVu Serif (licencia Bitstream Vera), del paquete
  pip `matplotlib`.
- Los archivos `.ttf` se copian a `fonts/` (ignorado por git) al primer uso.

## Logo

`assets/logo/logo-taller-nanard.svg` (logotipo horizontal) y
`-badge.svg` (insignia circular) son vectoriales; el `.png` (2400×760) es el
que incrustan las portadas. Redibujan el **béret de Nanard** de la
aplicación con la misma paleta (oliva `#6b7a4f`, oro `#c9922e`, tinta
`#2e2b26`).
