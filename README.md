# SYMBIOSIS — La mémoire du vivant

<p align="center"><img src="studio-niko-project-cover.svg" width="1200" alt="SYMBIOSIS — illustration de l'identité graphique Studio Niko" /></p>

**Artistes, résidences et lieux culturels** · Installation audiovisuelle interactive et générative sur un écosystème fictif.

[Intention](#intention) · [Sobriété](#sobriété-mesurable) · [Tests du modèle](tests/model.cjs) · [Contrôles GitHub](https://github.com/Nikoju1977/Symbiosis/actions)

| Repères | État |
| --- | --- |
| Preuves | [Contrôle antérieur vérifié](https://github.com/Nikoju1977/Symbiosis/actions/runs/46796053379) — consulter la révision associée. |
| Limites | Prototype artistique ; aucune validation biologique, sélection ou installation publique acquise. |

*La bannière est une illustration graphique, non une capture de l'application. Les droits et attributions restent ceux du dépôt.*


## Démarrage rapide et état vérifié — 2 décembre 2026

- **Prototype artistique**, pas un modèle biologique validé ni une installation dont la diffusion est acquise.
- Démarrage local : `python -m http.server 8000`, puis ouvrir `http://localhost:8000/`. Le son est activé volontairement.
- Contrôles : `node tests/model.cjs` ; pour le navigateur, installer Playwright et Chromium selon [le workflow](.github/workflows/verify.yml), puis `node tests/browser.cjs`.
- Dernier contrôle antérieur à cette révision : [Prototype verification](https://github.com/Nikoju1977/Symbiosis/actions/runs/46773841463) — modèle réussi, test navigateur en échec lors du changement de chapitre en projection. Le correctif de synchronisation du test doit repasser la CI; aucune réussite anticipée.
- [AutoCoder Studio Niko](https://github.com/Nikoju1977/AutoCoder-Studio-Niko) centralise l'audit public; l'inscription ne signifie pas une réparation automatique ni une validation artistique.


Création artistique expérimentale · Nicolas Julienne / Studio Niko Design.

## Intention
Une installation audiovisuelle interactive dans laquelle le public agit sur un écosystème fictif. Les quatre actes (naissance, interdépendance, rupture, renaissance) interrogent la relation entre le vivant, la technique et la sobriété numérique.

## Version 1.2 — Lumière et profondeur
Ouvrir index.html dans un navigateur moderne, ou servir le dossier avec `python -m http.server 8000`. Aucun build ni clé API nécessaire. Interaction tactile/souris/clavier, synthèse sonore facultative, deux budgets de rendu, export PNG et journal JSON, plein écran. Météo de Nantes optionnelle via Open-Meteo (humidité modélisée, non mesurée sur place). Le modèle n'est pas une simulation scientifique.

## Origines
Inspiré de [Neural Art](https://github.com/Nikoju1977/Neural-Art-mars-2026), [Oracle du Jardinier](https://github.com/Nikoju1977/oracle-du-jardinier), [Thelovestronautes](https://github.com/Nikoju1977/the-lovestronautes-machine), [Galerie Studio Niko](https://github.com/Nikoju1977/galerie-studio-niko). Cette version est une implémentation indépendante, pas une fusion de leurs sources. Les droits des projets tiers restent inchangés.

## Vérification
Syntaxe JavaScript et modèle de vitalité contrôlés; essais de rendu, audio, météo réelle, exports et appareils physiques restent nécessaires. Pas de mesure électrique certifiée. La version 0.1 ne contient pas de suivi gestuel par caméra.

## Résidence
Projet de candidature Stereolux Arts Technologies Écologies 2027, sous réserve d'éligibilité et de sélection. Aucun partenariat ni financement acquis.

## Publication
Dans Settings → Pages, sélectionner Deploy from a branch, main, / (root), puis Save. La publication doit être vérifiée après activation.

## Sobriété mesurable
- Canvas 2D natif, sans moteur 3D ni IA distante, sans dépendance de rendu.
- Graphe des 180 points calculé une seule fois : 16 110 comparaisons au démarrage, aucune recherche de voisin au rendu. Travail de parcours par image linéaire en nombre de points.
- Mode sobre : cible 12 images/s, au plus environ 400 000 pixels, résolution <= 0,75 fois la taille CSS. Mode détaillé : cible 24 images/s, environ 1,2 million de pixels maximum. Préférence mouvement réduit : cible 6 images/s.
- Temporisation et contexte audio suspendus quand la page est masquée, la scène hors champ ou la pause activée. La météo est demandée uniquement sur action volontaire.
- Les compteurs de pixels, images/s et images rendues ne sont pas des watts. Protocole proposé : même appareil, luminosité et scène; mesurer au wattmètre la puissance moyenne sur 5 minutes pour repos, mode sobre et détaillé, répéter trois fois et comparer les Wh. Aucun gain électrique n'est revendiqué sans mesure.
- Syntaxe, graphe et modèle de vitalité contrôlés; résultat Chromium Actions et appareils physiques à vérifier.

## Politique de gratuité et de réemploi
Aucun service payant obligatoire, aucune clé API, aucune facturation de calcul distante. Exécution locale sans réseau hors météo facultative (désactivable, conditions du fournisseur à vérifier selon l'usage). GitHub Pages et Actions publics selon conditions et quotas du fournisseur, sans garantie de gratuité future. L'électricité et le matériel existant ont un coût réel.

## Composants libres intégrés
- Alea 1.0.1 ([source](https://github.com/coverslide/node-alea)), MIT, copie locale `vendor/alea.js` et licence conservée `vendor/alea.LICENSE`. Blob amont b5a6e2de1599f324f7a8a03d78bb09eac8cd4cef. Génération déterministe testée sur 1 000 valeurs; pas de benchmark énergétique comparatif.
- Ramifications récursives originales précalculées (155 segments), réseau de 180 points. Aucun moteur lourd ajouté.
- Le choix d'une bibliothèque doit être justifié par des fonctions réellement utiles, sa licence et un test de charge; la petite taille seule ne démontre pas une meilleure efficacité électrique.

## Direction artistique — un minimalisme grandiose
Trois compositions sélectionnables : Arbre (202 segments précalculés, branches et racines, visibilité modulée par la vitalité), Sphère (un cercle et des particules), Réseau (écosystème initial). Noir profond, lumière ivoire et or, respiration lente, projection contemplative sans panneaux, sortie par Échap ou bouton. Aucun asset externe ajouté. Les compteurs de nœuds concernent le modèle, non le nombre de traits affichés. Syntaxe et géométrie vérifiées ; rendu, ergonomie et consommation électrique restent à mesurer sur appareil réel.

## The Living Universe — v0.5
- Six compositions : Arbre, Sphère, Réseau, Genesis (phyllotaxie), Morphogenèse (motif Gray-Scott discret pré-calculé, grille 36×36, 96 itérations par graine à la première utilisation), Infinity (9 horizons).
- Cinéma autonome : six chapitres de 5 minutes, temps de simulation actif (pause, onglet masqué et mode statique interrompent le déroulement). Le chapitre suivant permet un passage manuel. La sélection manuelle d'une composition quitte le cinéma. La pression fictive change à chaque chapitre.
- Cadences cibles 1/6/12/24 images par seconde, plafonnées à 12 en mode sobre et 6 avec préférence de mouvement réduit. Statique : pas de boucle périodique ni audio, rendu sur action/visibilité/redimensionnement. Aucun service supplémentaire.
- Module original `living.js`, aucune nouvelle bibliothèque. Tests mathématiques reproductibles; essais navigateur et mesure réelle de la puissance électrique non confirmés.

## Le souffle du vivant — v0.6
- Partition originale à quatre oscillateurs, six modes harmoniques, silences, panoramique stéréo si disponible, volume réglable (35 % par défaut), son facultatif. Paramètres actualisés au plus deux fois par seconde en régime normal. Aucun échantillon ni dépendance audio. Le contexte est suspendu en mode statique, pause ou hors champ.
- Projection contemplative sur fond sombre uni, poésie masquable, contrôles hors scène rendus inertes pendant la projection.
- Service worker avec cache versionné des ressources locales, HTTPS/localhost requis; météo facultative non mise en cache. Première installation en ligne nécessaire pour la version web; les fichiers téléchargés restent utilisables via un serveur local ou index.html sans service worker.
- 834 états musicaux contrôlés; tests logiques exécutés, tests Chromium enrichis mais résultat CI et rendu sonore physique non confirmés. Aucune mesure énergétique en watts.

## Mémoire du vivant — v0.7
Les interventions du public sont cumulées en deux compteurs (plafond de 1 million chacun) et une grille de 12×12 zones signées bornées de -255 à 255. Les traces apparaissent comme de petits anneaux or ou cuivre. Pas d'identité, de coordonnées fines, ni d'horodatage dans la mémoire persistante. Sauvegarde locale groupée après 1,5 s ou en quittant la page; export et restauration JSON (16 Ko maximum), import validé et remplacement/effacement avec confirmation. Le bouton Recommencer réinitialise la simulation mais conserve la mémoire. Pas de synchronisation entre appareils ni de gestion des écritures simultanées par plusieurs onglets. Le navigateur peut supprimer le stockage : conserver des exports. Le journal de session exportable est distinct de la mémoire agrégée. Cache v0.7 versionné. Tests logiques réussis; tests de persistance et rendu Chromium en conditions réelles à confirmer.

## Évolution — v0.8
La mémoire agrégée existante produit un profil artistique calculé uniquement lors d'une modification ou restauration : maturité logarithmique saturée à 1000 interactions, équilibre signé pondéré, diversité et centre spatial des traces. Ce profil module la cible de vitalité (±0,16), l'échelle, le cadrage, les ramifications, les couleurs de l'arbre, les intervalles harmoniques et la pression fictive des prochains chapitres. Le schéma de sauvegarde v1 est inchangé. Aucun oscillateur supplémentaire, aucun nouveau service ni bibliothèque. Ces coefficients relèvent de la dramaturgie artistique, pas de modèles biologiques validés. Tests logiques réussis; essais navigateur, écoute et mesures énergétiques réelles à confirmer.

## L’œuvre infinie — v0.9
Six chapitres par cycle de 30 minutes actives. Une graine dérivée du numéro de cycle renouvelle les géométries; chaque chapitre dispose de paramètres déterministes bornés (rotation, échelle, tempo, teinte de l’arbre, pression, transposition). Les données de la mémoire collective restent conservées. Les tableaux de géométrie sont remplacés, le journal reste borné à 500 événements. Aucun nouveau service, fichier média ou oscillateur. 4096 graines de cycles distinctes et leurs variations ont été testées en logique; il ne s’agit pas d’une exécution continue de 85 jours ni d’une garantie de non-répétition perceptuelle. La durée dépend du temps de simulation actif. Les essais navigateur et la consommation réelle restent à confirmer.

## La sublime simplicité — v1.0
Transitions au noir de 8 secondes de part et d'autre des limites de chapitres, sans second canvas et désactivées si le mouvement réduit est demandé. Cadence adaptative optionnelle : mesure du temps JavaScript de soumission des commandes de rendu sur fenêtres de 12 images, réduction après 3 fenêtres coûteuses et remontée après 12 fenêtres peu coûteuses, dans les limites de cadence et de qualité choisies. Export JSON des compteurs de rendu (images, pixels soumis, durée JS cumulée/moyenne/maximale), réinitialisation manuelle. Ces indicateurs ne sont ni des mesures CPU/GPU exhaustives ni des watts. Cache v1.0. Tests logiques réussis, projection et endurance réelles non vérifiées.

### Protocole d'exposition et de mesure
Utiliser le matériel existant, la même luminosité d'écran/projecteur, le même écosystème et la même composition. Comparer repos, statique, 1, 6, 12 et 24 images/s (désactiver l'adaptation pour comparaison), audio désactivé puis activé; attendre la stabilisation, mesurer au moins 5 minutes par condition, trois répétitions, exporter les compteurs. Si un wattmètre est disponible, relever séparément la puissance du poste et du projecteur ou la puissance totale, calculer Wh = W moyen × heures. À défaut ne rapporter que les métriques logicielles. Pour l'endurance, tester 2 h puis une journée de projection, sauvegarder la mémoire, vérifier absence d'erreur, audio, commandes, cache hors ligne et restauration. Aucun achat requis pour les essais logiciels.

## Installation — v1.1
Le bouton Lancer l’exposition active le cinéma autonome, la projection sans panneaux, le mode sobre à 6 images/s maximum et masque la poésie. Le son reste facultatif via la case dédiée. Espace : soin, P : pause/reprise, N : chapitre suivant, Échap : quitter la projection. Le mode statique ou en pause ignore le fondu au noir pour éviter une image immobilisée dans l'obscurité.

### Mise en place gratuite
1. Télécharger le ZIP du dépôt, décompresser, ouvrir `index.html` dans un navigateur moderne (les ressources sont locales). Pour une origine stable et le cache hors ligne, utiliser `python -m http.server 8000 --bind 127.0.0.1` si Python est déjà installé, puis `http://127.0.0.1:8000/`.
2. Brancher l’écran ou le vidéoprojecteur disponible et sélectionner Lancer l’exposition. Autoriser le son seulement si nécessaire. Régler la luminosité au niveau adapté à la salle.
3. Exporter la mémoire à la fin de chaque journée, conserver le JSON sur une clé USB existante ou sur le disque. Ne pas compter exclusivement sur le stockage du navigateur.
4. Effectuer un essai d’endurance de deux heures, puis une journée, vérifier les exports, la température et l’absence de panne. Si disponible, utiliser un wattmètre emprunté pour la mesure réelle.

Tests logiques et initialisation avec DOM simulé réussis. Le scénario Chromium via HTTP local couvre six scènes, cache hors ligne, restauration, raccourcis et exports; son exécution CI n'a pas été confirmée. Site GitHub Pages et consommation réelle non confirmés. Aucun coût logiciel obligatoire ajouté.

## Lumière et profondeur — v1.2
La sphère est désormais une projection orthographique de 180 points de Fibonacci distribués sur une surface sphérique, avec rotation lente et trois classes de profondeur lumineuse. L’arbre pousse par interpolation de ses segments au lieu d’apparitions abruptes par niveaux. Le fond radial sombre précalculé est conservé en projection. Les marques mémorielles sont calculées uniquement lors des changements de mémoire; les cellules actives de morphogenèse sont mises en cache pour la graine en cours. Aucun shader, moteur 3D, asset distant, ou nouvelle bibliothèque. Tests logiques (29 964 assertions) et simulation Canvas/DOM : six scènes à cinq niveaux de vitalité, commandes numériques finies, géométrie sphérique et caches vérifiés. La qualité perceptuelle, les performances navigateur réelles et la consommation électrique restent à mesurer.

## Du microcosme au cosmos — v1.3
Septième composition, voyage visuel de 240 secondes actives aller-retour : cellule, tissu, végétal, constellation, galaxie. Cinq tableaux de 180 positions 2D précalculées (7 200 octets de données Float32), interpolation cubique continue, zoom métaphorique et rotation lente. Le curseur suspend l’avancement automatique; la case permet de reprendre. En exposition, N passe à l’échelle suivante, P suspend et Espace ajoute un soin. Ce sont des analogies artistiques, pas des modèles scientifiques ou un zoom spatial réel. Aucune nouvelle bibliothèque. 2 400 échantillons temporels et huit jonctions testés; simulation DOM/Canvas du voyage et des commandes, mais rendu navigateur, esthétique, watts et publication publique restent à confirmer.

## Résonances — v1.4
Huit motifs nodaux idéalisés inspirés des figures de Chladni : contours de cos(mπx)cos(nπy) − cos(nπx)cos(mπy), extraits sur une grille 24×24 (sobre) ou 40×40 (détaillé). Deux motifs au maximum en cache, tracé groupé, aucune nouvelle voix ou analyse audio. Le mode automatique associe la fréquence cible de la quatrième voix de la partition à un indice de motif; la correspondance est artistique, pas une mesure de la fréquence propre d'une plaque. Le choix manuel ne modifie pas la partition. Fonctionne sans son activé. N passe au motif suivant en projection libre. 16 ensembles de contours vérifiés, 481 fréquences testées, contrôles DOM/Canvas simulés réussis. Rendu et synchronisation audible dans Chromium, consommation réelle et publication publique restent non confirmés.
