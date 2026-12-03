#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Biblioteca del Taller de Nanard — generación de los 6 volúmenes PDF.

Contenido: extraído íntegramente de los datos del repositorio
chmick15/Monologo (standup-workshop). Nada se inventa: si un campo no
existe, no se imprime. Fuentes citadas en el volumen 6.

Uso:  python3 gen.py   (lee /tmp/pdfgen/data.json, escribe en /tmp/pdfgen/out/)
"""
import datetime
import html as html_mod
import json
import os
import io
import re

from xhtml2pdf import pisa
import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
OUT = os.path.join(ROOT, 'standup-workshop', 'pdf')
os.makedirs(OUT, exist_ok=True)

LOGO = os.path.join(ROOT, 'standup-workshop', 'assets', 'logo',
                    'logo-taller-nanard.png')

def _staging_fonts():
    """Prepara una carpeta con las fuentes necesarias (Roboto y DejaVu Serif).

    Origen: los paquetes pip `font-roboto` y `matplotlib`. Si ya existe la
    carpeta fonts/ con los archivos, no se toca.
    """
    d = os.path.join(HERE, 'fonts')
    need = ['Roboto-Regular.ttf', 'Roboto-Bold.ttf', 'Roboto-Italic.ttf',
            'Roboto-BoldItalic.ttf', 'Roboto-Light.ttf', 'Roboto-Medium.ttf',
            'DejaVuSerif.ttf', 'DejaVuSerif-Bold.ttf', 'DejaVuSerif-Italic.ttf',
            'DejaVuSerif-BoldItalic.ttf']
    if all(os.path.exists(os.path.join(d, n)) for n in need):
        return d
    os.makedirs(d, exist_ok=True)
    import shutil
    roboto_dir = None
    try:
        import font_roboto
        roboto_dir = os.path.join(os.path.dirname(font_roboto.__file__), 'files')
    except Exception:
        pass
    mpl_dir = None
    try:
        import matplotlib
        mpl_dir = os.path.join(os.path.dirname(matplotlib.__file__),
                               'mpl-data', 'fonts', 'ttf')
    except Exception:
        pass
    for n in need:
        dst = os.path.join(d, n)
        if os.path.exists(dst):
            continue
        base = roboto_dir if n.startswith('Roboto') else mpl_dir
        if not base or not os.path.exists(os.path.join(base, n)):
            raise SystemExit('Fuente no encontrada: %s (instala `pip install '
                             'font-roboto matplotlib`)' % n)
        shutil.copy(os.path.join(base, n), dst)
    return d

FONTS = _staging_fonts()

INK = '#2e2b26'
INK_SOFT = '#5b554a'
INK_FAINT = '#8a8272'
LINE = '#cfc4a9'
LINE_SOFT = '#e4dcc9'
GOLD = '#c9922e'
CREAM = '#f6f1e6'
CREAM_CARD = '#faf6ef'
OLIVE = '#6b7a4f'

D = json.load(open(os.path.join(HERE, 'data.json')))  # generado por extraer-datos.js
MODULOS = D['DATA']['modulos']
CREATIVIDAD = D['DATA']['creatividad']
SESIONES = D['DATA']['sesiones']
BIBLIO = D['DATA']['biblio']
MECH = D['MECHANISMS']
GLOSARIO = D['GLOSARIO']

TODAY = datetime.date.today()
MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
         'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
FECHA = f'{MESES[TODAY.month - 1]} de {TODAY.year}'



# ----------------------------------------------------------------- utils ----
def esc(s):
    return html_mod.escape(str(s), quote=False)

def escH(s):
    """Escape para titulares (fuente sans): los caracteres que Roboto
    no cubre se envuelven en un span con la fuente del cuerpo."""
    s = esc(clean(s))
    for ch in ('→', '↔', '□'):
        s = s.replace(ch, '<span class="fixchar">%s</span>' % ch)
    return s

CHAR_MAP = [
    (re.compile(r'⏸\s*\(([^)]*)\)'), r'[pausa \1]'),
    (re.compile(r'⏸'), '[pausa]'),
    (re.compile(r'✕'), '×'),
    (re.compile(r'☐'), '□'),
    (re.compile(r'✓'), '√'),
]

def clean(s):
    for rx, rep in CHAR_MAP:
        s = rx.sub(rep, s)
    return s

def tx(s):
    """Texto plano (o lista) -> HTML escapado."""
    if isinstance(s, list):
        return '<br/>'.join(esc(clean(str(x))) for x in s)
    if not isinstance(s, str):
        s = str(s)
    return esc(clean(s))

def rich(s):
    """HTML del contenido -> HTML apto para pisa."""
    s = clean(s)
    s = re.sub(r'<div class="table-scroll">(.*?)</div>', r'\1', s, flags=re.S)
    s = s.replace('<div class="inset">', '<div class="callout">')
    s = s.replace('<div class="example">', '<div class="callout example">')
    s = re.sub(r'<a href="#[^"]*">(.*?)</a>', r'<em>\1</em>', s, flags=re.S)
    s = re.sub(r'<a href="(https?://[^"]*)"[^>]*>(.*?)</a>',
               r'<a href="\1">\2</a>', s, flags=re.S)
    def fix_example(m):
        inner = m.group(1)
        inner = re.sub(r'<span class="ex-label">(.*?)</span>',
                       r'<span class="exlabel">\1</span>', inner, flags=re.S)
        inner = inner.replace('\n', '<br/>')
        return '<div class="callout example">%s</div>' % inner.strip()
    s = re.sub(r'<div class="callout example">(.*?)</div>', fix_example, s, flags=re.S)
    return s


# ------------------------------------------------------------------- CSS ----
CSS = '''
@font-face { font-family: TNBook; src: url('%(F)s/DejaVuSerif.ttf'); }
@font-face { font-family: TNBook; src: url('%(F)s/DejaVuSerif-Bold.ttf'); font-weight: bold; }
@font-face { font-family: TNBook; src: url('%(F)s/DejaVuSerif-Italic.ttf'); font-style: italic; }
@font-face { font-family: TNBook; src: url('%(F)s/DejaVuSerif-BoldItalic.ttf'); font-weight: bold; font-style: italic; }
@font-face { font-family: TNSans; src: url('%(F)s/Roboto-Regular.ttf'); }
@font-face { font-family: TNSans; src: url('%(F)s/Roboto-Bold.ttf'); font-weight: bold; }
@font-face { font-family: TNSans; src: url('%(F)s/Roboto-Italic.ttf'); font-style: italic; }
@font-face { font-family: TNSans; src: url('%(F)s/Roboto-BoldItalic.ttf'); font-weight: bold; font-style: italic; }
@font-face { font-family: TNSansLight; src: url('%(F)s/Roboto-Light.ttf'); }
@font-face { font-family: TNSansMed; src: url('%(F)s/Roboto-Medium.ttf'); }

@page { size: a4 portrait; margin: 2.3cm 1.9cm 2.5cm 1.9cm; }

body { font-family: TNBook; font-size: 9.5pt; color: %(INK)s; line-height: 1.55; }
p { margin: 4pt 0 6pt 0; }
strong { font-weight: bold; }
em { font-style: italic; }

h1 { font-family: TNSansMed; font-size: 19pt; color: %(INK)s;
     margin: 0 0 2pt 0; -pdf-outline: true; -pdf-outline-level: 0; }
h2 { font-family: TNSansMed; font-size: 12.5pt; color: %(INK)s;
     margin: 14pt 0 4pt 0; -pdf-keep-with-next: true; }
h3 { font-family: TNSansMed; font-size: 10.5pt; color: %(INK)s; margin: 10pt 0 3pt 0; }

.kicker { font-family: TNSansMed; font-size: 8pt; color: %(GOLD)s;
          letter-spacing: 2.5pt; margin: 0 0 1pt 0; -pdf-keep-with-next: true; }
.sub { font-family: TNBook; font-style: italic; font-size: 10.5pt; color: %(INK_SOFT)s;
       margin: 0 0 8pt 0; }
.meta { font-family: TNSans; font-size: 8.5pt; color: %(INK_FAINT)s; margin: 2pt 0 8pt 0; }
.meta b { color: %(INK_SOFT)s; }

.callout { background-color: %(CREAM)s; border-left: 2.5pt solid %(GOLD)s;
           padding: 7pt 10pt 4pt 10pt; margin: 7pt 0; }
.callout.example { border-left-color: %(OLIVE)s; }
.exlabel { font-family: TNSansMed; font-size: 7.5pt; color: %(GOLD)s;
           letter-spacing: 1.5pt; }
.callout.example .exlabel { color: %(OLIVE)s; }

table { width: 100%%; border: 0.6pt solid %(LINE)s; margin: 6pt 0;
        border-collapse: collapse; }
th { font-family: TNSansMed; font-size: 8.5pt; background-color: %(CREAM)s;
     color: %(INK)s; padding: 4pt 6pt; border: 0.6pt solid %(LINE)s; }
td { font-family: TNBook; font-size: 9pt; padding: 4pt 6pt; border: 0.6pt solid %(LINE_SOFT)s; }

.fixchar { font-family: TNBook; }

ul, ol { margin: 3pt 0 7pt 14pt; }
li { margin: 0 0 2.5pt 0; }

a { color: %(INK_SOFT)s; text-decoration: none; }
.href { font-family: TNSans; font-size: 8pt; color: %(INK_FAINT)s; }

hr { color: %(LINE_SOFT)s; }

/* ---------- portada ---------- */
.cover { background-color: %(CREAM_CARD)s; margin: -20pt -14pt 0 -14pt;
         padding: 90pt 60pt 50pt 60pt; }
.cover-kicker { font-family: TNSansMed; font-size: 8.5pt; color: %(GOLD)s;
                letter-spacing: 3pt; margin: 0 0 26pt 0; }
.cover-title { font-family: TNSansLight; font-size: 40pt; color: %(INK)s;
               margin: 0 0 6pt 0; }
.cover-title b { font-family: TNSansMed; font-weight: normal; }
.cover-sub { font-family: TNBook; font-style: italic; font-size: 12.5pt;
             color: %(INK_SOFT)s; margin: 0 0 30pt 0; }
.cover-rule { background-color: %(GOLD)s; height: 3pt; width: 90pt; margin: 0 0 26pt 0; }
.cover-meta { font-family: TNSans; font-size: 9.5pt; color: %(INK_SOFT)s;
              margin: 0 0 4pt 0; }
.cover-note { font-family: TNSans; font-size: 8pt; color: %(INK_FAINT)s;
              margin: 30pt 0 0 0; }

/* ---------- indice ---------- */
.toc-title { font-family: TNSansLight; font-size: 26pt; color: %(INK)s;
             margin: 0 0 4pt 0; }
.toc-rule { background-color: %(GOLD)s; height: 3pt; width: 90pt; margin: 0 0 18pt 0; }
table.toctable { border: none; margin-top: 10pt; }
table.toctable td { border: none; font-family: TNBook; font-size: 10.5pt;
                    padding: 3pt 0; }
table.toctable td.tct { text-align: left; }
table.toctable td.tcp { text-align: right; width: 34pt; font-family: TNSans;
                        font-size: 9.5pt; color: %(INK_SOFT)s; }
''' % {'F': FONTS, 'INK': INK, 'INK_SOFT': INK_SOFT, 'INK_FAINT': INK_FAINT,
       'LINE': LINE, 'LINE_SOFT': LINE_SOFT, 'GOLD': GOLD, 'CREAM': CREAM,
       'CREAM_CARD': CREAM_CARD, 'OLIVE': OLIVE}


# ------------------------------------------------------------ componentes ---
def cover(vol, total, title, title_bold, sub, meta_lines, note):
    meta = ''.join('<p class="cover-meta">%s</p>' % m for m in meta_lines)
    return '''
    <div class="cover">
      <img src="%s" style="width: 330pt; margin-bottom: 40pt;"/>
      <p class="cover-kicker">BIBLIOTECA DEL TALLER DE NANARD · VOLUMEN %d DE %d</p>
      <div class="cover-title">%s <b>%s</b></div>
      <p class="cover-sub">%s</p>
      <div class="cover-rule"></div>
      %s
      <p class="cover-note">%s</p>
    </div>''' % (LOGO, vol, total, esc(title), esc(title_bold), esc(sub), meta, note)

def toc_page():
    return ('<div class="toc-title">Índice</div><div class="toc-rule"></div>'
            '<!--TOC-->')

def toc_html(entries):
    rows = ''.join(
        '<tr><td class="tct">%s</td><td class="tcp">%d</td></tr>' % (t, p)
        for t, p in entries)
    return '<table class="toctable">%s</table>' % rows

def kicker(t):
    return '<p class="kicker">%s</p>' % escH(t)

def h1(t):
    return '<h1>%s</h1>' % escH(t)

def callout(label, content_html):
    return '<div class="callout"><span class="exlabel">%s</span><br/>%s</div>' % (
        esc(label), content_html)

def url_list(items, with_inspira=False):
    out = []
    for f in items:
        line = '<b>%s</b>' % esc(f.get('titulo', ''))
        if f.get('inspira') and with_inspira:
            line += ' <span class="href">(aterriza en: %s)</span>' % esc(', '.join(f['inspira']))
        line += '<br/><span class="href">%s</span>' % esc(f.get('url', ''))
        out.append('<li>%s</li>' % line)
    return '<ul>%s</ul>' % ''.join(out)

def ej_block(ej, with_fields=True):
    out = ['<h2>%s</h2>' % escH(ej['titulo'])]
    meta = []
    if ej.get('duracion'): meta.append(esc(ej['duracion']))
    out.append('<p class="meta">%s</p>' % ' · '.join(meta))
    if ej.get('objetivo'):
        out.append('<p><em>%s</em></p>' % tx(ej['objetivo']))
    if ej.get('consigna'):
        out.append(rich(ej['consigna']))
    if with_fields and ej.get('fields'):
        lis = ''.join('<li>%s</li>' % tx(f.get('label', f.get('key', '')))
                      for f in ej['fields'])
        out.append('<p class="meta">A responder en el cuaderno:</p><ul>%s</ul>' % lis)
    if ej.get('ejemplo'):
        out.append(callout('Ejemplo', '<p>%s</p>' % tx(ej['ejemplo'])))
    if ej.get('consejos'):
        lis = ''.join('<li>%s</li>' % tx(c) for c in ej['consejos'])
        out.append('<p class="meta">Consejos:</p><ul>%s</ul>' % lis)
    if ej.get('criterios'):
        lis = ''.join('<li>%s</li>' % tx(c) for c in ej['criterios'])
        out.append('<p class="meta">Autoevaluación:</p><ul>%s</ul>' % lis)
    return ''.join(out)


# ------------------------------------------------------------- documentos ---
def doc_teoria():
    mods = MODULOS
    n_sec = sum(len(m.get('secciones', [])) for m in mods)
    body = [cover(
        1, 6, 'Teoría del', 'curso',
        'Los %d módulos del taller: de la materia prima al show de una hora' % len(mods),
        ['%d módulos · %d secciones de teoría' % (len(mods), n_sec),
         'Edición actualizada · %s' % FECHA],
        'Contenido pedagógico original en español, redactado a partir de los enfoques '
        'citados en la bibliografía (volumen 6). Generado a partir del repositorio '
        'chmick15/Monologo%s.')]
    body.append('<pdf:nextpage />')
    body.append(toc_page())
    body.append('<pdf:nextpage />')
    for m in mods:
        num = str(m.get('num', '')).zfill(2)
        body.append(kicker('MÓDULO %s' % num))
        body.append(h1('%s · %s' % (num, m['titulo'])))
        if m.get('sub'):
            body.append('<p class="sub">%s</p>' % tx(m['sub']))
        if m.get('objetivo'):
            body.append(callout('Objetivo', '<p>%s</p>' % tx(m['objetivo'])))
        if m.get('comoUsarlo'):
            body.append('<p class="meta">Cómo usar este módulo</p><p>%s</p>' % tx(m['comoUsarlo']))
        for s in m.get('secciones', []):
            body.append('<h2>%s</h2>' % escH(s['t']))
            body.append(rich(s['h']))
        if m.get('resultado'):
            body.append(callout('Al terminar este módulo', '<p>%s</p>' % tx(m['resultado'])))
        if m.get('ejercicios'):
            n = len(m['ejercicios'])
            body.append('<p class="meta">Ejercicios de este módulo: %d (volumen 3 de esta colección).</p>' % n)
    return '01-teoria-del-curso.pdf', ''.join(body), {'Módulos': len(mods)}


def doc_mecanismos():
    body = [cover(
        2, 6, 'Mecanismos del', 'humor',
        '%d herramientas prácticas de escritura, con ejemplos descompuestos' % len(MECH),
        ['%d mecanismos · cada uno con ejemplo, descomposición y mini-ejercicio' % len(MECH),
         'Edición actualizada · %s' % FECHA],
        '«No son teorías del humor: son herramientas.» Ejemplos originales de este '
        'curso. Generado a partir del repositorio chmick15/Monologo%s.' % (''))]
    body.append('<pdf:nextpage />')
    body.append(toc_page())
    body.append('<pdf:nextpage />')
    for me in MECH:
        n = me['n']
        body.append(kicker('MECANISMO %d' % n))
        body.append(h1(me['nombre']))
        if me.get('resumen'):
            body.append('<p class="sub">%s</p>' % tx(me['resumen']))
        if me.get('explicacion'):
            body.append('<p class="meta">Cómo funciona</p><p>%s</p>' % tx(me['explicacion']))
        if me.get('ejemplo'):
            body.append(callout('Ejemplo', '<p>%s</p>' % tx(me['ejemplo'])))
        if me.get('descomposicion'):
            body.append('<p class="meta">Descomposición</p><p>%s</p>' % tx(me['descomposicion']))
        if me.get('variaciones'):
            body.append('<p class="meta">Variaciones</p><p>%s</p>' % tx(me['variaciones']))
        if me.get('ejercicio'):
            body.append(callout('Mini-ejercicio', '<p>%s</p>' % tx(me['ejercicio'])))
        if me.get('error'):
            body.append(callout('Error frecuente', '<p>%s</p>' % tx(me['error'])))
    return '02-mecanismos-del-humor.pdf', ''.join(body), {'Mecanismos': len(MECH)}


def doc_ejercicios():
    total = sum(len(m.get('ejercicios', [])) for m in MODULOS)
    body = [cover(
        3, 6, 'Ejercicios del', 'curso',
        'Los %d ejercicios de los %d módulos, listos para hacer' % (total, len(MODULOS)),
        ['%d ejercicios · organizados módulo a módulo' % total,
         'Edición actualizada · %s' % FECHA],
        'Cada ejercicio se hace en el cuaderno de la aplicación (los campos indicados '
        'son los que encontrarás allí). Generado a partir del repositorio '
        'chmick15/Monologo%s.')]
    body.append('<pdf:nextpage />')
    body.append(toc_page())
    body.append('<pdf:nextpage />')
    for m in MODULOS:
        if not m.get('ejercicios'):
            continue
        num = str(m.get('num', '')).zfill(2)
        body.append(kicker('MÓDULO %s · %d EJERCICIOS' % (num, len(m['ejercicios']))))
        body.append(h1('%s · %s' % (num, m['titulo'])))
        for ej in m['ejercicios']:
            body.append(ej_block(ej))
    return '03-ejercicios-del-curso.pdf', ''.join(body), {'Ejercicios': total}


def doc_creatividad():
    cats = []
    for c in CREATIVIDAD:
        if c.get('cat') not in cats:
            cats.append(c['cat'])
    body = [cover(
        4, 6, 'Creatividad', 'diaria',
        '%d ejercicios cortos para entrenar la mirada cómica todos los días' % len(CREATIVIDAD),
        ['%d ejercicios · %d categorías' % (len(CREATIVIDAD), len(cats)),
         'Edición actualizada · %s' % FECHA],
        'Ejercicios originales del taller, con fuentes de inspiración citadas en el '
        'volumen 6. Generado a partir del repositorio chmick15/Monologo%s.' % (''))]
    body.append('<pdf:nextpage />')
    body.append(toc_page())
    body.append('<pdf:nextpage />')
    for cat in cats:
        items = [c for c in CREATIVIDAD if c.get('cat') == cat]
        body.append(kicker('%d EJERCICIOS' % len(items)))
        body.append(h1(cat))
        for c in items:
            body.append('<h2>%s</h2>' % escH(c['titulo']))
            meta = []
            if c.get('nivel'): meta.append(esc(c['nivel']))
            if c.get('duracion'): meta.append(esc(c['duracion']))
            if meta:
                body.append('<p class="meta">%s</p>' % ' · '.join(meta))
            if c.get('explicacion'):
                body.append('<p>%s</p>' % tx(c['explicacion']))
            if c.get('consigna'):
                body.append(callout('Consigna', '<p>%s</p>' % tx(c['consigna'])))
            if c.get('ejemplo'):
                body.append(callout('Ejemplo', '<p>%s</p>' % tx(c['ejemplo'])))
            if c.get('variantes'):
                lis = ''.join('<li>%s</li>' % tx(v) for v in c['variantes'])
                body.append('<p class="meta">Variantes:</p><ul>%s</ul>' % lis)
            if c.get('consejos'):
                lis = ''.join('<li>%s</li>' % tx(v) for v in c['consejos'])
                body.append('<p class="meta">Consejos:</p><ul>%s</ul>' % lis)
            if c.get('criterios'):
                lis = ''.join('<li>%s</li>' % tx(v) for v in c['criterios'])
                body.append('<p class="meta">Autoevaluación:</p><ul>%s</ul>' % lis)
    return '04-creatividad-diaria.pdf', ''.join(body), {'Ejercicios': len(CREATIVIDAD)}


def doc_sesiones():
    body = [cover(
        5, 6, 'Sesiones', 'guiadas',
        '%d sesiones para pasar de cero al primer texto en pie' % len(SESIONES),
        ['%d sesiones · cada una con teoría, ejercicios y autoevaluación' % len(SESIONES),
         'Edición actualizada · %s' % FECHA],
        'Las sesiones recorren los módulos en orden y se apoyan en los ejercicios de '
        'los volúmenes 3 y 4. Generado a partir del repositorio chmick15/Monologo%s.' % (''))]
    body.append('<pdf:nextpage />')
    body.append(toc_page())
    body.append('<pdf:nextpage />')
    for s in SESIONES:
        num = s['id'].replace('s', '').zfill(2)
        body.append(kicker('SESIÓN %s' % num))
        body.append(h1(s['titulo'].split('·', 1)[-1].strip() if '·' in s['titulo'] else s['titulo']))
        if s.get('duracion'):
            body.append('<p class="meta">%s</p>' % esc(s['duracion']))
        if s.get('objetivos'):
            lis = ''.join('<li>%s</li>' % tx(o) for o in s['objetivos'])
            body.append('<p class="meta">Objetivos:</p><ul>%s</ul>' % lis)
        for t in s.get('teoria', []):
            body.append('<h2>%s</h2>' % escH(t['t']))
            body.append(rich(t['h']))
        for ej in s.get('ejercicios', []):
            body.append(ej_block(ej))
        if s.get('resultado'):
            body.append(callout('Resultado esperado', '<p>%s</p>' % tx(s['resultado'])))
        if s.get('autoeval'):
            lis = ''.join('<li>□ %s</li>' % tx(a) for a in s['autoeval'])
            body.append('<p class="meta">Autoevaluación:</p><ul>%s</ul>' % lis)
        if s.get('siguiente'):
            body.append('<p class="meta">Y después</p><p>%s</p>' % tx(s['siguiente']))
    return '05-sesiones-guiadas.pdf', ''.join(body), {'Sesiones': len(SESIONES)}


def doc_glosario_fuentes():
    cats = []
    for g in GLOSARIO:
        if g['cat'] not in cats:
            cats.append(g['cat'])
    body = [cover(
        6, 6, 'Glosario y', 'fuentes',
        '%d términos técnicos y la bibliografía completa del taller' % len(GLOSARIO),
        ['%d términos · 12 libros · 5 fuentes de inspiración documentadas' % len(GLOSARIO),
         'Edición actualizada · %s' % FECHA],
        'Definiciones redactadas originalmente en español a partir de los libros '
        'citados. Este volumen documenta de qué está construido el taller. Generado '
        'a partir del repositorio chmick15/Monologo%s.' % (''))]
    body.append('<pdf:nextpage />')
    body.append(toc_page())
    body.append('<pdf:nextpage />')

    body.append(kicker('GLOSARIO TÉCNICO'))
    body.append(h1('Glosario'))
    for cat in cats:
        items = [g for g in GLOSARIO if g['cat'] == cat]
        body.append('<h2>%s</h2>' % escH(cat))
        rows = ''.join(
            '<tr><td style="width:26%%"><b>%s</b></td><td>%s</td></tr>' % (esc(g['t']), tx(g['def']))
            for g in items)
        body.append('<table>%s</table>' % rows)

    body.append('<pdf:nextpage />')
    body.append(kicker('BIBLIOGRAFÍA'))
    body.append(h1('Libros de referencia'))
    for l in BIBLIO['libros']:
        out = '<h2>%s — %s</h2>' % (esc(l['autor']), escH(l['titulo']))
        if l.get('aportacion'):
            out += '<p>%s</p>' % tx(l['aportacion'])
        if l.get('enlace'):
            et = l.get('etiquetaEnlace') or l['enlace']
            out += '<p class="meta"><a href="%s">%s</a></p>' % (esc(l['enlace']), esc(et))
            out += '<p class="href">%s</p>' % esc(l['enlace'])
        body.append(out)

    for key, titulo in (('standupFrance', 'Standup France (FR)'),
                        ('deviensMarrant', 'Deviens-marrant.fr (FR)')):
        b = BIBLIO[key]
        body.append('<h2>%s</h2><p>%s</p>' % (escH(titulo), tx(b['intro'])))
        body.append(url_list(b['fuentes'], with_inspira=(key == 'deviensMarrant')))
        if b.get('otros'):
            lis = ''.join('<li><b>%s</b> — %s</li>' % (tx(o['tema']), tx(o['nota']))
                          for o in b['otros'])
            body.append('<p class="meta">Correspondencias documentadas:</p><ul>%s</ul>' % lis)

    b = BIBLIO['lallamaSchool']
    body.append('<h2>La Llama School (ES)</h2><p>%s</p>' % tx(b['intro']))
    for c in b['cursos']:
        body.append('<p><b>%s</b><br/><span class="href">%s</span></p>' % (esc(c['t']), esc(c['url'])))
        lis = ''.join('<li>%s</li>' % tx(x) for x in c.get('lecciones', []))
        body.append('<ul>%s</ul>' % lis)
    if b.get('inspiraNota'):
        body.append('<div class="callout"><span class="exlabel">Dónde aterriza</span><br/><p>%s</p></div>' % tx(b['inspiraNota']))

    b = BIBLIO['fundacionSgae']
    body.append('<h2>Fundación SGAE — Pepe Macías</h2><p>%s</p>' % tx(b['intro']))
    body.append('<p class="href">%s</p>' % esc(b['pdf']))
    lis = ''.join('<li>%s</li>' % tx(x) for x in b['programa'])
    body.append('<ul>%s</ul>' % lis)
    if b.get('inspiraNota'):
        body.append('<div class="callout"><span class="exlabel">Dónde aterriza</span><br/><p>%s</p></div>' % tx(b['inspiraNota']))

    b = BIBLIO['comoEstaConstruido']
    body.append('<pdf:nextpage />')
    body.append(kicker('MÉTODO'))
    body.append(h1('Cómo está construido este taller'))
    body.append('<p>%s</p>' % tx(b['intro']))
    for c in b['capas']:
        body.append('<h2>%s</h2><p>%s</p>' % (esc(c['t']), tx(c['h'])))
    body.append('<div class="callout"><span class="exlabel">Aviso importante</span><br/><p>%s</p></div>' % tx(b['advertencia']))

    return '06-glosario-y-fuentes.pdf', ''.join(body), {'Glosario': len(GLOSARIO)}


# ------------------------------------------------------------ render pisa ---
def render_pisa(html_str, out_path):
    """Dos pasas: 1) paginar sin indice, 2) insertar indice con numeros."""
    assert '<!--TOC-->' in html_str
    full = '<html><head><style>%s</style></head><body>%s</body></html>' % (CSS, html_str)
    buf = io.BytesIO()
    r = pisa.CreatePDF(full, dest=buf, encoding='utf-8')
    if r.err:
        raise RuntimeError('pisa errors (pass 1) en %s' % out_path)
    d = pymupdf.open(stream=buf.getvalue(), filetype='pdf')
    toc = [(t, pg) for lvl, t, pg in d.get_toc() if lvl == 1]
    d.close()
    prev = None
    for _ in range(5):
        if toc == prev:
            break
        prev = toc
        with open(out_path, 'wb') as f:
            r2 = pisa.CreatePDF(full.replace('<!--TOC-->', toc_html(toc)),
                                dest=f, encoding='utf-8')
        if r2.err:
            raise RuntimeError('pisa errors (pass TOC) en %s' % out_path)
        d = pymupdf.open(out_path)
        toc = [(t, pg) for lvl, t, pg in d.get_toc() if lvl == 1]
        d.close()
    return len(prev)


# ---------------------------------------------------- estampado pymupdf -----
GOLD_RGB = (201 / 255, 146 / 255, 46 / 255)
FAINT_RGB = (138 / 255, 130 / 255, 114 / 255)
LINE_RGB = (0.894, 0.863, 0.788)

F_MED = os.path.join(FONTS, 'Roboto-Medium.ttf')
F_REG = os.path.join(FONTS, 'Roboto-Regular.ttf')

def stamp(src_path, header_left):
    doc = pymupdf.open(src_path)
    font_med = pymupdf.Font(fontfile=F_MED)
    font_reg = pymupdf.Font(fontfile=F_REG)
    L, R = 54, doc[0].rect.width - 54
    for pno in range(1, doc.page_count):
        page = doc[pno]
        y = 40
        x = L
        for ch in header_left:
            page.insert_text((x, y), ch, fontname='F0', fontfile=F_MED,
                             fontsize=6.3, color=FAINT_RGB)
            x += font_med.text_length(ch, fontsize=6.3) + 1.15
        rt = 'TALLER DE NANARD'
        w = font_med.text_length(rt, fontsize=6.3)
        page.insert_text((R - w, y), rt, fontname='F1', fontfile=F_MED,
                         fontsize=6.3, color=GOLD_RGB)
        page.draw_line(pymupdf.Point(L, y + 7), pymupdf.Point(R, y + 7),
                       color=LINE_RGB, width=0.7)
        page.draw_line(pymupdf.Point(L, y + 7), pymupdf.Point(L + 34, y + 7),
                       color=GOLD_RGB, width=1.4)
        fy = page.rect.height - 34
        label = '— %d —' % (pno + 1)
        w = font_reg.text_length(label, fontsize=8)
        page.insert_text(((page.rect.width - w) / 2, fy), label,
                         fontname='F2', fontfile=F_REG, fontsize=8, color=FAINT_RGB)
    tmp = src_path + '.tmp'
    doc.save(tmp, garbage=3, deflate=True)
    doc.close()
    os.replace(tmp, src_path)


# ------------------------------------------------------------------- main ---
def main():
    docs = [doc_teoria, doc_mecanismos, doc_ejercicios,
            doc_creatividad, doc_sesiones, doc_glosario_fuentes]
    heads = ['TEORÍA DEL CURSO', 'MECANISMOS DEL HUMOR', 'EJERCICIOS DEL CURSO',
             'CREATIVIDAD DIARIA', 'SESIONES GUIADAS', 'GLOSARIO Y FUENTES']
    for i, fn in enumerate(docs):
        name, html_str, stats = fn()
        path = os.path.join(OUT, name)
        render_pisa(html_str, path)
        stamp(path, heads[i])
        d = pymupdf.open(path)
        print('OK %-34s %3d páginas  %6.1f KB  %s' % (
            name, d.page_count, os.path.getsize(path) / 1024,
            ' · '.join('%s: %d' % kv for kv in stats.items())))
        d.close()


if __name__ == '__main__':
    main()
