SITE WEB — TERRANOVA
====================

OUVRIR LE SITE
Décompressez le dossier puis double-cliquez sur index.html (Chrome, Edge ou Firefox).

STRUCTURE
- index.html       : page d'accueil
- benevoles.html   : inscription des bénévoles + mur des messages
- css/styles.css   : design (les ajouts TerraNova sont à la fin du fichier)
- js/main.js       : menu mobile, formulaire de contact, animations
- js/quiz.js       : quiz de 5 questions (modifiable dans le tableau en haut)
- js/volunteers.js : logique de la page bénévoles
- assets/images/   : photos du site
- assets/team/     : membre-1.jpg ... membre-6.jpg (photos factices à remplacer)
- assets/video/    : mettez votre vidéo ici sous le nom spot.mp4

REMPLACER LES PHOTOS DE L'ÉQUIPE
Copiez la vraie photo dans assets/team/ avec le même nom (membre-1.jpg, etc.)
ou changez le lien src de l'image dans index.html (section "team-grid").
Photos carrées conseillées.

BÉNÉVOLES
Le prénom + l'initiale du nom (ex. "Amel B.") et le message sont affichés.
L'e-mail est demandé mais jamais enregistré ni affiché.
Les inscriptions sont stockées dans le navigateur (localStorage) : elles ne sont visibles
que sur l'ordinateur utilisé. Pour un mur partagé entre visiteurs, il faudrait un serveur.

À PERSONNALISER
- E-mail de contact : terra.nova.newfuture@gmail.com (section Contact de index.html).
- Ville : « Votre ville, Tunisie » dans index.html.
- Instagram / Facebook : remplacez href="#" dans index.html et benevoles.html.

ENVOI DES MESSAGES PAR E-MAIL
Le formulaire de contact fait deux choses : il ajoute le prénom + message au mur des bénévoles,
et il envoie le message complet à terra.nova.newfuture@gmail.com via FormSubmit.co (gratuit).
PREMIÈRE FOIS : après la mise en ligne du site, envoyez un message test. FormSubmit envoie
un e-mail d'activation à terra.nova.newfuture@gmail.com : cliquez sur le lien de confirmation
(regardez aussi les spams). Ensuite tous les messages arrivent dans la boîte Gmail.
Si l'envoi échoue (pas d'internet...), le site ouvre la messagerie du visiteur en plan B.
