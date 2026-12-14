# Rapport d’audit

Projet : `cablab-maquette` · 14/12/2026 19:11:41 · 3 min · 2 page(s) · audit standard ciblé sur /,/consultations (étapes : fichiers, mesures, parcours)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261214-190845-standard-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **18**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens profonds (11), liens vers la page en cours (2), changements de hauteur (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-161546-rapide | rapide | toutes | toutes | 11 | 16 | 1 | échecs |
| 20261214-162116-rapide-cible | rapide | /consultations | toutes | 2 | 11 | 1 | échecs |
| 20261214-162439-rapide-cible | rapide | /a-propos | toutes | 2 | 8 | 1 | échecs |
| 20261214-162817-rapide-cible | rapide | /ressources | toutes | 0 | 9 | 1 | complet |
| 20261214-163112-rapide-cible | rapide | /infos-pratiques | toutes | 0 | 8 | 1 | complet |
| 20261214-163430-complet-partiel | complet | toutes | mesures, ecran | 3 | 33 | 0 | échecs |
| 20261214-185356-standard | standard | toutes | toutes | 3 | 33 | 1 | échecs |
| **20261214-190845-standard-cible-partiel** (celle-ci) | standard | /,/consultations | fichiers, mesures, parcours | 2 | 18 | 0 | échecs |

## Échecs

### positions non recalculées après un changement de hauteur (2)

- **positions non recalculées après un changement de hauteur** — `/consultations` — Faut-il un courrier de mon médecin trait — décalage de 10 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/consultations` — Combien de temps entre les deux première — décalage de 4 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `infos-pratiques.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (13)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--1:nth-of-type(1) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--2:nth-of-type(2) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--3:nth-of-type(3) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#approche > div.conteneur.approche-grille > figure.media.approche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#docteure > div.conteneur.docteure-grille > figure.media.docteure-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes.fx-fini > li.ress-carte:nth-of-type(1) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes.fx-fini > li.ress-carte:nth-of-type(2) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes.fx-fini > li.ress-carte:nth-of-type(3) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes > li.ress-carte:nth-of-type(1) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes > li.ress-carte:nth-of-type(2) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes > li.ress-carte:nth-of-type(3) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/consultations` — section#debut > figure.media.tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/consultations` — section#plan > div.conteneur.plan-grille > figure.media.plan-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### section sans visuel (4)

- **section sans visuel** — `/consultations` — section#pour-qui « POUR QUI Les motifs de consultation les plus fréqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/consultations` — section#bilans « LES BILANS DE BIOLOGIE FONCTIONNELLE Prescrits à l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/consultations` — section#questions « QUESTIONS PRATIQUES Faut-il un courrier de mon méd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/consultations` — section#fin « PRÊT POUR LA PREMIÈRE CONSULTATION ? 95 €, au cabi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 54 min de travail pour 90 min de budget, 138 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /consultations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/consultations --seulement=fichiers,parcours
```
