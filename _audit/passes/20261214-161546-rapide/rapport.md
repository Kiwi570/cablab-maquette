# Rapport d’audit

Projet : `cablab-maquette` · 14/12/2026 16:20:32 · 5 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **11 échec(s)**
- Passe : `20261214-161546-rapide` · version ?v=1
- Échecs : **11**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (11), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (8), souris immobile (1), vitesse (1), captures (1)

## Échecs

### texte sous 12 px (7)

- **texte sous 12 px** — `/` — div.conteneur.approche-grille > div.approche-texte > div.venn > b.venn-n.venn-n1:nth-of-type(1) « LE CORPS » — 11.8 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/` — div.conteneur.approche-grille > div.approche-texte > div.venn > b.venn-n.venn-n2:nth-of-type(2) « LE MODE DE VIE » — 11.8 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/` — div.conteneur.approche-grille > div.approche-texte > div.venn > b.venn-n.venn-n3:nth-of-type(3) « L'ENVIRONNEMENT » — 11.8 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte sous 12 px** — `/` — section#debut > div.cercles:nth-of-type(2) > div.cercle.cercle--1:nth-of-type(1) > span.cercle-nom « CORPS » — 11.5 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — section#debut > div.cercles:nth-of-type(2) > div.cercle.cercle--2:nth-of-type(2) > span.cercle-nom « MODE DE VIE » — 11.5 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — section#debut > div.cercles:nth-of-type(2) > div.cercle.cercle--3:nth-of-type(3) > span.cercle-nom « ENVIRONNEMENT » — 11.5 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — section#annee > div.annee-cadre > p.annee-instrument > span.instr-l:nth-of-type(2) « SEMAINE » — 11.5 px _(390×844 normal, 390×844 sansWebgl)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--1:nth-of-type(1) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.cercles:nth-of-type(2) > div.cercle.cercle--3:nth-of-type(3) > span.cercle-nom « ENVIRONNEMENT » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--2:nth-of-type(2) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.cercles:nth-of-type(2) > div.cercle.cercle--3:nth-of-type(3) > span.cercle-nom « ENVIRONNEMENT » _(320×568 sansJs)_

### accessibilité (axe) : color-contrast (2)

- **accessibilité (axe) : color-contrast** — `/` — li:nth-child(3) > b ; li:nth-child(4) > b ; li:nth-child(5) > b — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/` — li[data-effet="frise-annees"] > b ; li[data-effet="frise-annees"] > span ; li:nth-child(2) > b — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `infos-pratiques.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 12 image(s) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture… (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 12 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cercle-eau, grok/cercle-assiette, grok/cercle-feuille, grok/approche, grok/consultations-ouverture, grok/plan-soin, grok/microscope, grok/ressources-ouverture…

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--1:nth-of-type(1) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--2:nth-of-type(2) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.cercles:nth-of-type(2) > div.cercle.cercle--3:nth-of-type(3) > figure.media.cercle-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#approche > div.conteneur.approche-grille > figure.media.approche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#docteure > div.conteneur.docteure-grille > figure.media.docteure-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes.fx-fini > li.ress-carte:nth-of-type(1) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes.fx-fini > li.ress-carte:nth-of-type(2) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ress-cartes.fx-fini > li.ress-carte:nth-of-type(3) > figure.media.ress-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.ress-defile:nth-of-type(2) > ul.ress-cartes.fx-fini > li.ress-carte.ress-film:nth-of-type(4) > p.etiquette:nth-of-type(1) « LE FILM · 2018 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (3)

- **section sans visuel** — `/` — section#bilans « LA BIOLOGIE FONCTIONNELLE CE QUE REGARDENT LES BIL » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/` — section#honoraires « HONORAIRES 95 €, ET CE QUI EST REMBOURSÉ Depuis le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/` — section#motifs « POURQUOI CONSULTER CE QUI AMÈNE AU CABINET Des sym » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — svg — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2546 ms depuis le premier octet
- Ouverture / (390×844) : 2589 ms depuis le premier octet
- Bords de l’écran : 81 images d’intro, 5 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 491, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1409, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- Vitesse / : 0.63 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mesures
```
