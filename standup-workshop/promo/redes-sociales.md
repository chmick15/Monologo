# Contenu promotionnel — Taller de Nanard (réseaux sociaux)

Textes prêts à publier. **Tout ce qui est cité existe réellement dans l'application** (vérifié par `verify-t77.js`). Les chiffres (22 módulos, 8 sesiones, 102 ejercicios de curso, 73 de creatividad) sont ceux du code.

## Faits vérifiés utilisables (claims)

| Affirmation | Vrai parce que |
|---|---|
| 100 % local : sans comptes, sans serveurs, fonctionne hors ligne | app statique, `localStorage`/IndexedDB |
| Tes données sont chiffrées avec ton mot de passe (AES-256-GCM) | Turno 68-69, `js/store.js` |
| 22 módulos, 8 sesiones guiadas, 102 ejercicios + 73 de creatividad | `js/data/` |
| Carnet hiérarchique : idées → chistes → bits → textes | routes `#/ideas`… |
| Comedy Buddy : échange un paquet `.nrd` avec un collègue, commentaires + corrections, diff caractère par caractère | `js/buddy.js` |
| Entraîne-toi : téléprompteur avec vitesse réglable + enregistrement, mémorisation en masquant les mots, comparaison A/B de prises | `js/ensayo.js`, `js/idb.js` |
| Analyse ton texte : structure (planteamiento/remate/acting), métriques, diagnostic | `js/analysis.js` |
| Joke Web : la toile d'associations de Sally Holloway | `js/jokeweb.js` |
| Suivi : chaîne de pratique, évolution graphique, XP, niveaux, logros, diploma | `js/carrera.js`, `js/estadisticas.js` |
| Export PDF de chaque page (maquette éditoriale) | `js/exporter.js` |
| Recherche globale Ctrl/Cmd + K | `js/app.js` |
| Voile de confidentialité quand tu changes de fenêtre | Turno 68 |
| Gratuit, téléchargeable sur GitHub | repo public `chmick15/Monologo` |

---

## X / Twitter

### Post 1 (lancement)
> Escribir stand-up en serio necesita un taller. He aquí el mío, gratuito y 100 % local:
>
> 🎓 22 módulos + 8 sesiones guiadas
> 📓 Cuaderno: ideas → chistes → bits → textos
> 🤝 Comedy Buddy: le mandas tu material a un colega y te lo devuelve comentado
> 🎤 Teleprompter con grabación
>
> Sin cuentas. Sin nube. Tus chistes son tuyos.

### Post 2 (privacidad, ángulo fuerte)
> Tu cuaderno de stand-up no va en la nube.
>
> El Taller de Nanard funciona entero en tu navegador: con contraseña, tus datos quedan cifrados (AES-256-GCM) y sin ella no se pueden leer. Exportas tu perfil como archivo .nrd y lo llevas donde quieras.
>
> Material privado de verdad.

### Post 3 (ensayo)
> Memorizar un monólogo es un inferno. Por eso le puse tres herramientas a la sala de ensayo:
>
> ▶ Teleprompter a velocidad regulable, grabando tu toma
> 🫥 Oculta palabras poco a poco (los remates, al final) hasta decirlo de memoria
> 🎧 Compara dos tomas lado a lado
>
> Todo dentro de la misma app donde escribes.

### Post 4 (Comedy Buddy)
> El mejor consejo de comedia: dale tu texto a alguien de confianza.
>
> Comedy Buddy lo simula en la app: le envías un paquete con tu material, te devuelve comentarios y correcciones, y tú decides con un diff carácter a carácter qué aceptas en tu cuaderno.

### Post 5 (corto, gancho)
> 175 ejercicios, 22 módulos, un cuaderno que se convierte en set, y ni un solo dato tuyo en la nube.
>
> El Taller de Nanard: escribe stand-up en tu navegador, gratis.

*Hashtags sugeridos:* `#standup #comedia #monologos #humor #escritura #openweb`

---

## LinkedIn

### Post 1 (narrativa de construcción)
> Llevaba tiempo buscando una herramienta para escribir comedia que no me obligara a subir mis textos a ningún servidor. No la encontré, así que la construí.
>
> El Taller de Nanard es un laboratorio personal de escritura de stand-up que funciona 100 % en el navegador:
>
> — Un curso estructurado: 22 módulos, 8 sesiones guiadas y 175 ejercicios, construido sobre fuentes reales (Llama School, Standup France, Fundación SGAE) y citadas dentro de la app.
> — Un cuaderno con jerarquía (ideas → chistes → bits → textos) y versiones guardadas de cada texto.
> — Comedy Buddy: intercambio de paquetes .nrd con un colega, con comentarios y un diff carácter a carácter para revisar sus cambios.
> — Sala de ensayo: teleprompter con grabación, memorización por ocultación progresiva y comparación A/B de tomas.
> — Cifrado local AES-256-GCM: con contraseña, los datos no se pueden leer sin ella.
>
> Sin cuentas, sin rastreadores, sin suscripción. El proyecto está en GitHub.
>
> #comedia #standup #escritura #proyectoPersonal

### Post 2 (lección aprendida — ángulo "privacidad primero")
> Regla de diseño que me sirvió para este proyecto: si los datos son personales, el modelo por defecto no debería ser "una base de datos en la nube".
>
> El Taller de Nanard (laboratorio de escritura de stand-up) guarda todo en tu navegador y cifra con tu contraseña local (AES-256-GCM + PBKDF2). El único "backup" es un archivo .nrd que tú exportas cuando quieres y que viaja cifrado.
>
> Sacrificio: sincronización entre dispositivos automática. Ganancia: tu material de comedia —cosas bastante íntimas, al fin y al cabo— nunca sale de tu equipo sin tu decisión.

---

## Instagram

### Leyenda 1 (carrusel sugerido)
> 🎤 Cómo pasé de apuntes sueltos a sets de 5 minutos (sin subir nada a la nube)
>
> 1️⃣ Ideas → 2️⃣ Chistes → 3️⃣ Bits → 4️⃣ Textos: mi cuaderno digital hace la jerarquía por mí.
> 5️⃣ Ensayo: teleprompter + grabación + ocultar palabras hasta decírmelo de memoria.
> 6️⃣ Un colega lo comenta desde su navegador y me manda un .nrd con sugerencias.
>
> Todo en una app gratuita que vive en mi navegador. Link en bio 👆
>
> #standup #comediante #monologos #escritura #humorista #openmic #apuntesdecomedia

### Leyenda 2 (reel: demo del teleprompter)
> POV: ensayas tu monólogo con la velocidad del teleprompter subida x2 porque el micro es mañana 😅
>
> El Taller de Nanard: teleprompter, grabación de tomas y modo memorización en la misma app donde escribes. Gratis, local, sin cuentas. Link en bio.

### Stories (secuencia de 3)
> 1. «¿Dónde guardas tus chistes?» → captura del cuaderno (ideas → chistes → bits → textos)
> 2. «¿Y cómo los memorizas?» → vídeo corto del teleprompter ocultando palabras
> 3. «App gratuita, 100 % en tu navegador, sin cuentas» → link + sticker de encuesta «¿lo pruebas?»

---

## Reddit

### r/StandUp / r/Standupcomedy (post tipo "resource", en inglés)
> I built a free, 100%-local writing workshop for stand-up (no accounts, no cloud)
>
> It's a single-folder web app called Taller de Nanard (Spanish interface). What's inside:
>
> - A structured course: 22 modules + 8 guided sessions, 175 exercises, built from real sources (Llama School courses, Standup France, Fundación SGAE program) — all cited in-app.
> - A notebook with hierarchy: ideas → jokes → bits → texts, with version history per text.
> - "Comedy Buddy": export your material as an encrypted .nrd file, a friend comments/corrects it in their copy and sends it back; you review changes with a character-level diff and decide what to accept.
> - A rehearsal room: fullscreen teleprompter with adjustable speed + audio recording, progressive word-hiding for memorization, and A/B comparison of takes.
> - Everything stays in your browser (AES-256-GCM encrypted if you set a local password). PDF export for any page.
>
> It's free and on GitHub. Honest limits: it's local-only (no sync between devices unless you pass the .nrd file around) and the course is in Spanish.

### r/esStandup (post en español, tono cercano)
> Hice una app gratis para escribir stand-up que funciona solo en tu navegador (nada de nube, nada de cuentas)
>
> Tiene curso (22 módulos, 175 ejercicios), cuaderno con jerarquía ideas → chistes → bits → textos, un modo "Comedy Buddy" para intercambiar material comentado con un colega, y una sala de ensayo con teleprompter y grabación.
>
> Lo hago público por si a alguien le sirve. Está en GitHub, descargas la carpeta y abre el HTML. Críticas bienvenidas.

---

## Conseils d'utilisation

- **Ordre de publication conseillé** : LinkedIn Post 1 (fondateur) → X Post 1 + Post 3 (démos) → Reddit r/esStandup → Instagram (carrusel + reel démo) → Reddit r/StandUp (anglais).
- **Visuels à capturer** : cuaderno con pastillas de colores, diff caractère par caractère de Comedy Buddy, teleprompter ocultando palabras, gráfica de evolución, diploma. (Pense au velo de privacidad pour les captures : il masque l'app si la fenêtre perd le focus.)
- **Ne jamais promettre** : synchronisation multi-appareils automatique, app mobile native, traduction — ça n'existe pas dans l'app.
- **Répondre aux critiques honnêtement** : la limite principale est le 100 % local (pas de sync) ; c'est un choix de design assumé (privacité), pas un oubli.
