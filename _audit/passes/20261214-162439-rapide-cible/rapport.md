# Rapport d’audit

Projet : `cablab-maquette` · 14/12/2026 16:27:37 · 3 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /a-propos

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261214-162439-rapide-cible` · version ?v=1
- Échecs : **2**
- À regarder : **8**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (8), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-161546-rapide | rapide | toutes | toutes | 11 | 16 | 1 | échecs |
| 20261214-162116-rapide-cible | rapide | /consultations | toutes | 2 | 11 | 1 | échecs |
| **20261214-162439-rapide-cible** (celle-ci) | rapide | /a-propos | toutes | 2 | 8 | 1 | échecs |

## Échecs

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/a-propos` — section#debut > div.tete-texte:nth-of-type(1) > h1.tete-titre.tete-titre--grand « MÉDECIN, PHARMACIENNE, FORMATRICE » — haut 281 px, bas 392 px, zone 65–490 px _(320×568 sansJs)_

### texte coupé (1)

- **texte coupé** — `/a-propos` — section#debut > div.tete-texte:nth-of-type(1) > h1.tete-titre.tete-titre--grand « MÉDECIN, PHARMACIENNE, FORMATRICE » — coupé par section#debut « À PROPOS MÉDECIN, PHARMACIENNE, FORMATRICE Prendre » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `infos-pratiques.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 12 image(s) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture… (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 12 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture…

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — section#biologie > div.conteneur.labo-grille > figure.media.labo-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (3)

- **section sans visuel** — `/a-propos` — section#diplomes « DE LA BIOLOGIE À LA MÉDECINE Les diplômes, de 1991 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/a-propos` — section#travaux « TRAVAUX ET PUBLICATIONS 2021 Cours DPC en e-learni » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/a-propos` — section#fin « LA RENCONTRER Au cabinet de Labastide-Beauvoir ou  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/a-propos` — section#debut > div.tete-texte:nth-of-type(1) > p.ouv-info:nth-of-type(4) « Docteure en médecine · docteure en pharmacie » _(320×568 sansJs)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 33 min de travail pour 60 min de budget, 6 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /a-propos.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /a-propos (1366×768) : 2434 ms depuis le premier octet
- Ouverture /a-propos (390×844) : 2411 ms depuis le premier octet
- film de l'ouverture /a-propos 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 75 images d’intro, 5 de voile et 24 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Fluidité /a-propos 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 0 ms
- Fluidité /a-propos 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- mouvement /a-propos 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /a-propos 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse /a-propos : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/a-propos --seulement=fichiers,mesures
```
