# WebSocket Demo - Chat en temps réel

Ce projet est une démonstration simple de l'utilisation des **WebSockets** avec **Express.js** et la bibliothèque `ws`.

## 🚀 Concept des WebSockets

Le **WebSocket** est un protocole de communication qui permet d'ouvrir un canal **bidirectionnel** (full-duplex) sur une seule connexion TCP.

### Pourquoi l'utiliser ?
Contrairement au HTTP classique (où le client doit toujours demander pour recevoir), le WebSocket permet au serveur d'envoyer des données au client de manière proactive (Push).
*   **HTTP** : Requête -> Réponse -> Fermeture.
*   **WebSocket** : Poignée de main -> Connexion ouverte -> Échanges illimités -> Fermeture.

**Cas d'usage types** : Chats, notifications, jeux en ligne, tableaux de bord financiers.

---

## 🛠 Implémentation dans ce projet

### Serveur (Express + WS)
Le serveur (`server.js`) utilise **Express** pour le service HTTP et la bibliothèque **`ws`** pour gérer les sockets. 
Il écoute sur le port `3002`. Lorsqu'un message est reçu, il est renvoyé à tous les clients connectés (*broadcast*).

### Client (API native)
Le client (`index.html`) utilise l'API `WebSocket` native du navigateur sans aucune bibliothèque externe.

---

## 📚 Méthodes et Événements Clés

### Côté Client (Navigateur)
*   `new WebSocket(url)` : Ouvre la connexion.
*   `.send(data)` : Envoie un message au serveur.
*   `.onopen` : Événement déclenché à la connexion.
*   `.onmessage` : Événement déclenché à la réception d'un message.
*   `.onclose` : Événement déclenché à la déconnexion.

### Côté Serveur (Library `ws`)
*   `wss.on('connection', ...)` : Gère l'arrivée d'un client.
*   `ws.on('message', ...)` : Reçoit un message d'un client.
*   `ws.send(data)` : Envoie un message à un client spécifique.
*   `wss.clients` : Liste de tous les clients connectés.

---

## ⚙️ Installation et Lancement

1.  Installez les dépendances :
    ```bash
    npm install
    ```

2.  Lancez le serveur :
    ```bash
    npm start
    ```

3.  Ouvrez `index.html` dans plusieurs onglets de votre navigateur pour tester le chat en temps réel.
