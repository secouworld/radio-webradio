# Préparer un conducteur de webradio

Le conducteur fourni est un outil de préparation local : il aligne des séquences par heure de début et durée. Il n’enregistre pas les données et n’inclut aucun média, flux, service d’hébergement ou compte.

## Utiliser le planificateur

1. Ouvrir [`examples/conducteur-emission/index.html`](../examples/conducteur-emission/index.html) directement dans un navigateur ou depuis la racine du dépôt lancer `python src/main.py`, puis ouvrir `http://127.0.0.1:8000/`.
2. Entrer l’heure de début de l’émission.
3. Ajouter chaque séquence avec un titre et une durée entière en minutes.
4. Vérifier les heures calculées, notamment si l’émission passe minuit.
5. Télécharger le CSV si un conducteur doit être partagé; vérifier le fichier dans son tableur avant usage.

Les horaires sont des estimations arithmétiques. Ils ne tiennent pas compte des retards, annonces improvisées, silences, durées réelles de média, contraintes de publicité ni programmation de diffusion.

Le petit serveur Python se lie à `127.0.0.1` et sert uniquement le dossier de l’exemple. Il n’est pas destiné à une mise en ligne ou à un usage de production.

## Droits et coûts à vérifier

- Une licence logicielle libre ne donne pas les droits d’utiliser les chansons, extraits, voix, textes, jingles ou enregistrements.
- Avant toute diffusion, établir les autorisations applicables pour la juridiction, le territoire desservi, le type d’audience, la musique et la plateforme; s’adresser aux organismes de gestion collective ou aux titulaires de droits concernés.
- Les œuvres du domaine public, les licences Creative Commons et les licences directes doivent être vérifiées individuellement, y compris les conditions de diffusion, d’attribution et d’usage commercial.
- AzuraCast et Icecast sont des logiciels libres référencés dans [`RESSOURCES.md`](../RESSOURCES.md); cela ne rend pas gratuits l’hébergement, l’électricité, les données mobiles, la bande passante ou le nom de domaine.

Le planificateur ne diffuse pas d’audio, ne vérifie pas les licences de média et ne fournit pas de conseil juridique.
