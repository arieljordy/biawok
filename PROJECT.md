
# PROJET : SIGN LANGUAGE RECOGNITION – MVP

## 1. CONTEXTE DU PROJET

Je développe une application web de communication et de traduction de langue des signes.

L'application possède déjà une architecture frontend/backend basée sur :

- React.js pour le frontend.
- Socket.IO pour la communication temps réel.
- mediasoup pour la distribution des flux vidéo via WebRTC.

Je souhaite maintenant intégrer une première couche d'intelligence artificielle permettant de reconnaître des gestes simples réalisés devant une webcam et de les convertir en mots affichés sous 
forme de sous-titres pendant une visioconférence.

L'objectif est d'obtenir un prototype fonctionnel rapidement, idéalement en moins de 24 heures.

IMPORTANT : Il ne s'agit pas encore de développer un véritable traducteur complet de langue des signes, mais une première preuve de concept (POC).

## 2. OBJECTIF PRINCIPAL

Développer un moteur de reconnaissance gestuelle capable de :

1. Accéder au flux vidéo de la webcam de l'utilisateur.
2. Analyser les mouvements et positions des mains.
3. Détecter les gestes prédéfinis grâce à MediaPipe.
4. Associer chaque geste reconnu à un mot français.
5. Transmettre les résultats via Socket.IO.
6. Afficher automatiquement les mots reconnus sous forme de sous-titres dans l'interface vidéo.

La reconnaissance doit fonctionner en temps réel, avec une latence aussi faible que possible.

## 3. TECHNOLOGIES À UTILISER

### Frontend
- React.js
- JavaScript ou TypeScript selon les conventions existantes
- @mediapipe/tasks-vision
- Socket.IO Client
- CSS ou le framework de styles déjà présent dans le projet

### Backend
- Node.js
- Socket.IO
- mediasoup existant

### Intelligence artificielle
- MediaPipe Gesture Recognizer
- Modèle préentraîné officiel MediaPipe
- Classification des gestes prédéfinis

Ne pas ajouter de framework inutile.

Ne pas introduire Python ou PyTorch dans cette première version, sauf si une nécessité technique réelle est identifiée.

## 4. PHASE 1 : ANALYSE DU PROJET EXISTANT

Avant toute modification :

1. Examiner la structure complète du projet.
2. Identifier les composants React responsables de la webcam.
3. Identifier la manière dont les flux vidéo WebRTC sont récupérés et affichés.
4. Identifier les connexions Socket.IO existantes.
5. Identifier la gestion des rooms mediasoup.
6. Identifier les conventions de développement et les dépendances installées.

Ne pas remplacer les fonctionnalités existantes.

Ne pas réécrire l'architecture actuelle.

Proposer une architecture d'intégration minimale et compatible avec le code existant.

Présenter les fichiers qui devront être créés ou modifiés avant de commencer l'implémentation.

## 5. PHASE 2 : INTÉGRATION DE MEDIAPIPE

Installer et configurer :

@mediapipe/tasks-vision

Utiliser MediaPipe Gesture Recognizer avec son modèle préentraîné.

Fonctionnalités attendues :

- Initialisation unique du modèle.
- Chargement du modèle de reconnaissance.
- Accès au flux vidéo local.
- Analyse des images en mode VIDEO.
- Détection des gestes prédéfinis.
- Récupération du nom du geste.
- Récupération du score de confiance.
- Gestion des erreurs d'initialisation.
- Gestion des autorisations webcam.

Le modèle doit être initialisé une seule fois et réutilisé pendant toute la session.

Éviter de lancer une analyse sur chaque frame si cela surcharge le navigateur.

Prévoir une fréquence d'analyse configurable.

Prévoir un mécanisme de nettoyage des ressources lorsque le composant React est démonté.

## 6. PHASE 3 : DICTIONNAIRE DE GESTES

Créer un dictionnaire configurable associant les gestes MediaPipe à des mots français.

Dictionnaire initial de démonstration :

| Geste MediaPipe | Mot français |
|-----------------|--------------|
| Open_Palm | BONJOUR |
| Thumb_Up | OUI |
| Thumb_Down | NON |
| Victory | MERCI |
| Closed_Fist | STOP |
| Pointing_Up | ATTENTION |
| ILoveYou | JE T'AIME |

IMPORTANT :

Ces correspondances sont des associations expérimentales pour le prototype.

Ne pas présenter ces gestes comme des traductions linguistiques officiellement validées.

Centraliser le dictionnaire dans un fichier indépendant afin de pouvoir ajouter, supprimer ou modifier les associations facilement.

## 7. PHASE 4 : STABILISATION DES PRÉDICTIONS

Éviter les faux positifs et les répétitions de mots.

Implémenter :

- Un seuil minimal de confiance configurable, initialement à 0.80.
- Une confirmation du geste sur plusieurs prédictions successives.
- Un délai configurable entre deux détections identiques.
- Une gestion des changements de gestes.
- Une détection de l'absence de geste.
- Une gestion des gestes inconnus.

Ne pas afficher un mot tant que la reconnaissance n'est pas suffisamment stable.

Prévoir une possibilité de réinitialiser le résultat courant.

## 8. PHASE 5 : INTÉGRATION SOCKET.IO

Ajouter une communication temps réel pour transmettre les résultats de reconnaissance.

IMPORTANT :

Ne jamais transmettre les images vidéo ou les frames par Socket.IO.

La reconnaissance doit être réalisée directement dans le navigateur.

Seuls les résultats structurés doivent être transmis au serveur.

Exemple de payload :

{
  "gesture": "Open_Palm",
  "word": "BONJOUR",
  "confidence": 0.94,
  "timestamp": 1733000000000
}

Créer un événement :

subtitle:update

Le serveur doit pouvoir diffuser les sous-titres aux autres participants de la room vidéo concernée.

Respecter la gestion des rooms Socket.IO existantes.

Ne pas diffuser les sous-titres à des utilisateurs qui ne participent pas à la même visioconférence.

Valider les données reçues côté serveur avant leur diffusion.

## 9. PHASE 6 : INTERFACE DES SOUS-TITRES

Créer un composant React indépendant :

LiveSubtitles.jsx

Ce composant doit :

- Écouter les événements subtitle:update.
- Recevoir les mots reconnus.
- Afficher les sous-titres dans la zone vidéo.
- Afficher le dernier mot reconnu.
- Prévoir une animation discrète.
- Masquer les sous-titres après un délai configurable.
- Gérer l'absence de sous-titres.

Design souhaité :

- Sous-titres blancs.
- Fond noir semi-transparent.
- Positionnement en bas de la vidéo.
- Texte suffisamment grand et lisible.
- Interface responsive.

Prévoir également un petit indicateur de reconnaissance :

- IA inactive.
- Initialisation.
- Reconnaissance active.
- Erreur de reconnaissance.

## 10. PHASE 7 : INTÉGRATION À MEDIASOUP

L'intégration doit respecter le fonctionnement actuel de mediasoup.

Le flux vidéo WebRTC existant doit continuer à fonctionner normalement.

La reconnaissance doit analyser le flux vidéo local de l'utilisateur.

Les résultats peuvent ensuite être envoyés via Socket.IO.

Les sous-titres doivent être visibles par les autres participants de la room.

Ne pas modifier inutilement les transports mediasoup, les producers ou les consumers.

Ne pas créer un second système de transmission vidéo.

## 11. PHASE 8 : ORGANISATION DU CODE

Privilégier une organisation modulaire.

Exemple indicatif :

src/
  components/
    LiveSubtitles.jsx
    GestureStatus.jsx

  services/
    GestureRecognitionService.js
    subtitleSocketService.js

  config/
    gestureDictionary.js

  hooks/
    useGestureRecognition.js

  utils/
    gestureStabilizer.js

Adapter cette organisation à la structure existante.

Ne pas créer des fichiers inutiles.

## 12. PHASE 9 : TESTS

Effectuer les tests suivants :

### Test 1 : Initialisation
- La webcam fonctionne.
- MediaPipe se charge correctement.
- Le modèle est initialisé une seule fois.

### Test 2 : Reconnaissance
- Présenter les différents gestes devant la caméra.
- Vérifier que les gestes sont détectés.
- Vérifier que les mots correspondants sont corrects.

### Test 3 : Stabilisation
- Vérifier que les gestes ne génèrent pas des dizaines de sous-titres identiques.
- Vérifier que les faux positifs sont filtrés.

### Test 4 : Socket.IO
- Vérifier que les résultats sont transmis au serveur.
- Vérifier que les participants reçoivent les sous-titres.

### Test 5 : Visioconférence
- Ouvrir deux sessions avec deux utilisateurs.
- Vérifier que la vidéo continue de fonctionner.
- Vérifier que le deuxième utilisateur voit les sous-titres du premier.

### Test 6 : Performance
- Mesurer approximativement la fréquence d'analyse.
- Vérifier la consommation CPU.
- Vérifier que la reconnaissance ne bloque pas l'interface React.
- Tester avec et sans accélération GPU disponible.

## 13. CONTRAINTES IMPORTANTES

- Préserver intégralement l'architecture existante.
- Ne pas casser mediasoup.
- Ne pas transmettre les vidéos avec Socket.IO.
- Ne pas réinitialiser MediaPipe à chaque frame.
- Ne pas inventer des fonctionnalités non disponibles dans MediaPipe.
- Ne pas afficher des résultats non confirmés.
- Ne pas introduire des dépendances inutiles.
- Prévoir une gestion correcte des erreurs.
- Respecter les bonnes pratiques React.
- Éviter les fuites mémoire.
- Prévoir un code facilement extensible.

Si une fonctionnalité est impossible à réaliser avec le modèle préentraîné, l'indiquer clairement au lieu de simuler une reconnaissance.

## 14. LIVRABLES ATTENDUS

À la fin de l'implémentation, fournir :

1. Le moteur de reconnaissance MediaPipe fonctionnel.
2. Le dictionnaire des gestes.
3. Le mécanisme de stabilisation des prédictions.
4. Le service Socket.IO pour les sous-titres.
5. Le composant React LiveSubtitles.
6. L'intégration dans la visioconférence existante.
7. Les instructions d'installation.
8. Les instructions de lancement.
9. Une liste des fichiers créés et modifiés.
10. Une procédure de test avec deux utilisateurs.

## 15. MÉTHODE DE TRAVAIL

Travailler par petites étapes.

Ne pas essayer de tout modifier simultanément.

Commencer par analyser le projet et proposer un plan d'intégration.

Après validation du plan, implémenter chaque fonctionnalité progressivement.

Tester après chaque étape.

Ne pas déclarer une fonctionnalité terminée sans avoir vérifié son fonctionnement.

## OBJECTIF FINAL

Obtenir une démonstration fonctionnelle dans laquelle :

1. Un utilisateur rejoint une visioconférence.
2. Il réalise un geste devant sa webcam.
3. MediaPipe détecte le geste.
4. Le système associe ce geste à un mot français.
5. Le résultat est envoyé via Socket.IO.
6. Les autres participants voient automatiquement le mot sous forme de sous-titre sur la vidéo.

L'objectif est de disposer d'une première preuve de concept exploitable et extensible vers un véritable système de traduction automatique de langue des signes.

