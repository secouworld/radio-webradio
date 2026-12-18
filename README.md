# radio-webradio

🟦 **Catégorie :** Logiciel  
📁 **Secteur :** Nouvelles catégories — Radio  
🔗 **Lien :** https://github.com/secouworld/radio-webradio

## Description
Projet logiciel pour organiser une webradio et ses programmes.

## Outil de conducteur hors ligne

`examples/conducteur-emission/` contient un petit planificateur gratuit de séquences : ajoutez des titres et durées, fixez l’heure de départ, voyez les horaires cumulés et exportez le conducteur en CSV. Il fonctionne dans un navigateur sans connexion, sans audio fourni et sans conservation des données après fermeture ou actualisation.

Ouvrir `examples/conducteur-emission/index.html` directement ou lancer `python src/main.py` depuis la racine du dépôt. Le serveur de prévisualisation se lie uniquement à `127.0.0.1`; `python src/main.py --port 8080` permet de choisir un autre port. Il est uniquement destiné à l’aperçu local, pas à l’hébergement sur Internet.

Voir le [guide du conducteur et des droits de diffusion](docs/CONDUCTEUR-ET-DROITS.md). Les outils de diffusion libres comme AzuraCast et Icecast sont décrits dans [`RESSOURCES.md`](RESSOURCES.md); leurs coûts d’hébergement, de bande passante et les droits des contenus restent séparés.

Le conducteur ne diffuse aucun flux, ne télécharge aucun média et ne détermine pas les droits de diffusion.

## Classement et suivi

- **Catégorie :** Logiciel
- **Secteur :** Nouvelles catégories — Radio
- **Lien :** https://github.com/secouworld/radio-webradio
- **Description :** Projet logiciel pour organiser une webradio et ses programmes.

## Fonctionnalités prévues

- Programmation et catalogue audio

## Structure

- `docs/` : documentation du projet
- `src/` : squelette logiciel prévu, le cas échéant
- `scripts/` : squelette utilitaire prévu, le cas échéant
- `assets/` : emplacement de ressources à ajouter, le cas échéant

## Statut

Squelette de démarrage uniquement; les fonctionnalités listées sont prévues et ne sont pas déclarées comme implémentées.
Suivi central : https://github.com/secouworld/github-sync/blob/main/GITHUB_PROJECTS_SYNC.md
