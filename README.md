# CabLab · Dr Estelle Zuily · maquette v2

Maquette du futur site de CabLab, cabinet de médecine fonctionnelle et nutritionnelle du Dr Estelle Zuily à Labastide-Beauvoir (près de Toulouse). Site actuel : www.cablab.fr (Wix). Maquette : https://cablab-maquette.vercel.app

## Ce que contient la maquette

- **Accueil** : trois cercles (le corps, le mode de vie, l'environnement), motifs de consultation, l'approche, **le moment « L'année qui vient »** (le suivi daté à partir du jour de la visite, sur des collines du Lauragais dessinées dont la saison change, étapes cliquables, particules de saison), les cinq familles de bilans, les honoraires avec leur sélecteur (avec courrier, sans courrier, suivi avant avril), la docteure, les ressources et le film, la carte du cabinet.
- **Consultations** : pour qui, le déroulé en cinq temps, les bilans de biologie fonctionnelle avec tous leurs marqueurs, le plan personnalisé, des questions pratiques.
- **À propos** : l'arbre du logo, les diplômes de 1991 à 2025, la biologie, les formations, les travaux, le film.
- **Ressources** : les deux articles (résumés), le podcast, le film.
- **Infos pratiques** : adresse et carte, cabinet ou visio, honoraires détaillés, Doctolib, question pratique (formulaire simulé).
- **Page 404**.

Direction « L'année qui vient » : vert d'eau, sauge, encre pétrole, terre cuite ; titres en Tenor Sans (capitales), texte en Plus Jakarta Sans. Polices, scripts et images hébergés avec le site.

## Règles de communication des médecins (à faire valider par la Dre Zuily)

Le code de déontologie (art. R.4127-19-1 du code de la santé publique, décret du 22 décembre 2020) et les recommandations du Conseil national de l'Ordre s'appliquent au site :
- aucun témoignage, avis, note ni « avant-après » de patients : la maquette n'en contient aucun ;
- aucune promesse de résultat : la phrase du site actuel « 3 ou 4 consultations suffisent en général à une amélioration notable » a été retirée (à la demande validée) ;
- titres : seuls les diplômes et titres reconnus par le Conseil national de l'Ordre peuvent être affichés. « Médecine fonctionnelle » n'est pas une spécialité reconnue ; le mot « nutritionniste » (balise title du site actuel, Doctolib) fait l'objet d'une demande de protection par l'Ordre (rapport 2026). La maquette reprend « médecine fonctionnelle et nutritionnelle » comme le site actuel et n'affiche pas « nutritionniste » : à valider ;
- honoraires : le détail (35 € pris en charge + 60 € d'acte complémentaire de nutrition hors nomenclature) est repris tel quel du site actuel ; la facturation d'une part hors nomenclature est à confirmer auprès de l'Ordre ou de la CPAM ;
- l'information sur les honoraires doit aussi indiquer les **moyens de paiement acceptés** : absents du site actuel, à fournir.

## Informations à fournir par le client (à compléter)

- Mentions légales : éditeur (nom, adresse professionnelle, numéro RPPS), directeur de publication : à compléter
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier au moment de la mise en ligne)
- Politique de confidentialité (RGPD), y compris pour le formulaire de question : à compléter
- Moyens de paiement acceptés : à compléter
- Téléphone ou adresse e-mail du cabinet (le site actuel n'en donne aucun ; la maquette renvoie vers Doctolib) : à compléter
- Horaires d'ouverture ou de consultation : non affichés faute d'information
- Durée des consultations : non affichée faute d'information
- **Un portrait de la Dre Zuily** : le site actuel n'en a pas d'exploitable (le seul fait 139 px). Il prendrait place sur l'accueil (« La docteure ») et sur la page À propos.
- Photos du cabinet (intérieur, salle de consultation) : seule la façade existe aujourd'hui. Aucune image générée ne montre le cabinet.
- Textes complets des deux articles (la maquette en donne les résumés) et texte exact de la citation de Nietzsche si elle doit revenir.
- Crédits des illustrations générées (mention « Illustration générée » à garder sur le site final).

## Images

- Photos du client reprises : logo (vectorisé, version claire et foncée), façade du cabinet, affiche du film « Le jeûne à la croisée des chemins ».
- Photos du site actuel écartées : images de banque d'images (assiettes, pipette, roches blanches, cascade, vitrail), même lorsqu'elles portaient le nom de la Dre Zuily.
- Illustrations générées (Grok) : ambiances (eau, assiette, feuille, herbes, carnet, microscope, tisane, casque, linge), jamais le cabinet ni un lieu nommé. Chacune porte la mention « Illustration générée ».
- Le paysage du moment et les cartes (Toulouse, Labastide-Beauvoir) sont dessinés en code.

## À la mise en ligne définitive

À retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), formulaire simulé (le brancher ou le retirer), mentions « à compléter » du pied de page (remplacées par les vraies pages), phrase « Maquette de travail » du pied de page.
À garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; contenus (motifs, étapes, bilans, diplômes, honoraires, ressources) : `donnees/cabinet.json`.
- Pages : `source/pages/*.mjs` ; dessins (pictogrammes, paysage, carte) : `source/gabarits/dessins.mjs` ; style : `assets/css/site.css` ; animations : `assets/js/site.js`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les .html à la main).
- Audit : `node _audit/audit.mjs` (voir `_audit/README.md`).
