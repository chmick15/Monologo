# Kit de communication — Taller de Nanard

Contenu de vente généré. Ajouté temporairement au dépôt à la demande de l'auteur (à retirer plus tard) : le dossier reste listé dans .gitignore, les fichiers ont été ajoutés avec `git add -f`.

## Contenu

| Livrable | Fichier | Langue | Image |
|----------|---------|--------|-------|
| **Page de vente** | `landing/index.html` | Espagnol | 4 images |
| **Brochure imprimable** (3 pages A4) | `brochure/brochure.html` | Espagnol | 2 photos + 2 illustrations |
| **Post 1 — Lancement** | `posts/post-1-lancement.md` | Français | `img/post-carrado-escenario.jpg` |
| **Post 2 — Instagram/Facebook** | `posts/post-2-instagram.md` | Français | `img/hero-nanard-escenario.jpg` |
| **Post 3 — Salle de répétition** | `posts/post-3-ensayo.md` | Français | `img/illu-ensayo.jpg` |
| **Post 4 — Privacité** | `posts/post-4-privacidad.md` | Français | `img/post-carrado-privado.jpg` |

## Comment utiliser

- **Landing** : ouvrir `landing/index.html` dans le navigateur. Le bouton « Abrir el taller » pointe vers `../../taller-standup-unsoloarchivo.html` (l'app locale). Pour publier en ligne : héberger le dossier `landing/` + `img/` et ajuster le lien du CTA vers l'endroit où l'app est téléchargeable.
- **Brochure → PDF** : ouvrir `brochure/brochure.html` et imprimer (Cmd/Ctrl+P) → « Enregistrer au format PDF », format A4, marges « Aucune ». 3 pages : portada, contenido, privacidad/precio.
- **Posts** : textes prêts à copier-coller ; remplacer `(ton lien)` par l'URL réelle ; joindre l'image indiquée en tête de chaque fichier.

## Chiffres et arguments utilisés (sources : l'app)

- 22 módulos · 73 ejercicios · 8 estados · Caminos con hitos · glosario
- 100% local, sin cuentas, AES-256-GCM (PBKDF2), velo de privacidad, export .nrd
- Precio: 0 € (l'app est gratuite)

## Notes

- Images générées par IA (mélange : illustrations style Nanard + photos d'ambiance) dans `img/`.
- Palette reprise de l'app : papier `#faf6ef`, encre `#2e2b26`, accent pourpre `#663399`, olive `#6b7a4f`.
- Aucune image ne contient de texte incrusté : les titres sont posés par les pages HTML.
