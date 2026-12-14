# Rapport d’audit

Projet : `cablab-maquette` · 14/12/2026 16:34:12 · 3 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /infos-pratiques

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261214-163112-rapide-cible` · version ?v=1
- Échecs : **0**
- À regarder : **8**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (8), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-161546-rapide | rapide | toutes | toutes | 11 | 16 | 1 | échecs |
| 20261214-162116-rapide-cible | rapide | /consultations | toutes | 2 | 11 | 1 | échecs |
| 20261214-162439-rapide-cible | rapide | /a-propos | toutes | 2 | 8 | 1 | échecs |
| 20261214-162817-rapide-cible | rapide | /ressources | toutes | 0 | 9 | 1 | complet |
| **20261214-163112-rapide-cible** (celle-ci) | rapide | /infos-pratiques | toutes | 0 | 8 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `infos-pratiques.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 12 image(s) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture… (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 12 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture…

### section sans visuel (3)

- **section sans visuel** — `/infos-pratiques` — section#honoraires « HONORAIRES Depuis le 15 avril 2026. DANS LE PARCOU » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#rendez-vous « PRENDRE RENDEZ-VOUS Les rendez-vous se prennent su » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#question « UNE QUESTION PRATIQUE ? Avant de prendre rendez-vo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/infos-pratiques` — à 84 ms (différence 55 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/infos-pratiques` — à 81 ms (différence 51 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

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
- Audit rapide : étapes lourdes sur /infos-pratiques.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /infos-pratiques (1366×768) : 2463 ms depuis le premier octet
- Ouverture /infos-pratiques (390×844) : 2433 ms depuis le premier octet
- Bords de l’écran : 100 images d’intro, 7 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /infos-pratiques : aucune section épinglée ou plein écran.
- Fluidité /infos-pratiques 1366×768 (molette) : 0 % d'images lentes sur 225, tâche la plus longue 0 ms
- Fluidité /infos-pratiques 390×844 (doigt) : 0 % d'images lentes sur 1356, tâche la plus longue 0 ms
- mouvement /infos-pratiques 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /infos-pratiques 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse /infos-pratiques : 0.42 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
