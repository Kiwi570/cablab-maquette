# Rapport d’audit

Projet : `cablab-maquette` · 14/12/2026 16:24:38 · 3 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /consultations

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261214-162116-rapide-cible` · version ?v=1
- Échecs : **2**
- À regarder : **11**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (2), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (8), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-161546-rapide | rapide | toutes | toutes | 11 | 16 | 1 | échecs |
| **20261214-162116-rapide-cible** (celle-ci) | rapide | /consultations | toutes | 2 | 11 | 1 | échecs |

## Échecs

### positions non recalculées après un changement de hauteur (2)

- **positions non recalculées après un changement de hauteur** — `/consultations` — Faut-il un courrier de mon médecin trait — décalage de 10 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/consultations` — Combien de temps entre les deux première — décalage de 4 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `infos-pratiques.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 12 image(s) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture… (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 12 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture…

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/consultations` — section#debut > figure.media.tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/consultations` — section#plan > div.conteneur.plan-grille > figure.media.plan-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (5)

- **section sans visuel** — `/consultations` — section#deroule « COMMENT ÇA SE PASSE Le même chemin pour chacun, à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/consultations` — section#bilans « LES BILANS DE BIOLOGIE FONCTIONNELLE Prescrits à l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/consultations` — section#questions « QUESTIONS PRATIQUES Faut-il un courrier de mon méd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/consultations` — section#fin « PRÊT POUR LA PREMIÈRE CONSULTATION ? 95 €, au cabi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/consultations` — section#pour-qui « POUR QUI Les motifs de consultation les plus fréqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 320×568 sansJs)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/consultations` — svg — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Audit rapide : étapes lourdes sur /consultations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /consultations (1366×768) : 2473 ms depuis le premier octet
- Ouverture /consultations (390×844) : 2482 ms depuis le premier octet
- Bords de l’écran : 67 images d’intro, 3 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /consultations : aucune section épinglée ou plein écran.
- Fluidité /consultations 1366×768 (molette) : 0 % d'images lentes sur 286, tâche la plus longue 0 ms
- Fluidité /consultations 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- mouvement /consultations 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /consultations 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse /consultations : 0.38 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/consultations --seulement=fichiers,parcours
```
