# Rapport d’audit

Projet : `cablab-maquette` · 14/12/2026 19:33:14 · 1 min · 1 page(s) · audit standard ciblé sur / (étapes : films, bords)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261214-193214-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **0**
- Non lancé : **0**
- Contrôles passés : films d’ouverture (2), films de transition (2), bords de l’écran (2)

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
| 20261214-190845-standard-cible-partiel | standard | /,/consultations | fichiers, mesures, parcours | 2 | 18 | 0 | échecs |
| 20261214-191141-complet-cible-partiel | complet | /,/404 | fichiers, mesures | 0 | 13 | 0 | complet |
| 20261214-191405-standard | standard | toutes | toutes | 5 | 33 | 1 | échecs |
| 20261214-192923-standard-cible-partiel | standard | /,/a-propos,/consultations,/infos-pratiques | fichiers, mesures, mouvement | 0 | 27 | 0 | complet |
| **20261214-193214-standard-cible-partiel** (celle-ci) | standard | / | films, bords | 0 | 0 | 0 | complet |

## Échecs

Aucun.

## À regarder

Rien.

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2640 ms depuis le premier octet
- Ouverture / (390×844) : 2643 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 138 images d’intro, 8 de voile et 42 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
