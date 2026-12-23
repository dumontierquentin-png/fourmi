# La fourmi du net

Appli web pour préparer les vidéos d'une chaîne YouTube : projets, calendrier, Shorts, miniatures, tutos et réglages.

- Aucune installation : ouvrir `index.html` depuis un hébergeur de pages statiques, comme GitHub Pages.
- Les projets sont enregistrés dans le navigateur de l'appareil utilisé. Rien n'est stocké ailleurs.
- Réglages, Sauvegarde : crée un fichier avec toutes les données et le recharge, sur le même appareil ou un autre.
- À chaque mise en ligne, changer le numéro de version dans `index.html` : les `?v=` des fichiers et « Version » en bas des Réglages.
- `js/` contient un fichier par partie de l'appli, `style.css` toute l'apparence.
- Réglages, Autre appareil : relie deux appareils avec un code, puis envoie les données de l'un à l'autre en direct (WebRTC). Le serveur public de PeerJS sert à la mise en relation, sans rien stocker, et le contenu est chiffré avec le code. `js/peerjs.min.js` est PeerJS 1.5.5, licence MIT.
