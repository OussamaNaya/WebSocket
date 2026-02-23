# WebSocket Demo - Chat Style WhatsApp

Ce projet est une démonstration interactive de l'utilisation des **WebSockets** avec **Express.js** et la bibliothèque `ws`. Il simule une interface de chat moderne type WhatsApp.

## 🚀 Concept des WebSockets

Le **WebSocket** est un protocole de communication qui permet d'ouvrir un canal **bidirectionnel** (full-duplex).

### Points clés :
- **Persistence** : La connexion reste ouverte après la poignée de main initiale.
- **Push Serveur** : Le serveur peut envoyer des données sans que le client ne les demande.
- **Légèreté** : Moins de surpoids (overhead) que les requêtes HTTP répétées.

---

## 🛠 Fonctionnalités Implémentées

### 1. Gestion des Utilisateurs
- Au chargement, l'utilisateur saisit son nom via un `prompt`.
- Les messages sont signés avec le nom de l'expéditeur.

### 2. État d'Écriture (Typing Indicator)
- Un message informatif s'affiche lorsque qu'un autre utilisateur tape sur son clavier.
- L'indicateur disparaît automatiquement après 2 secondes d'inactivité.

### 3. Design WhatsApp Style
- Bulles de messages différenciées (Moi à droite en vert, les autres à gauche en blanc).
- Interface responsive et épurée.

---

## 📡 Protocole de Communication (JSON)

Plutôt que d'envoyer du texte brut, ce projet utilise des objets JSON pour structurer les échanges :

```json
// Message de chat
{
  "type": "chat",
  "user": "Alice",
  "text": "Salut !"
}

// Notification d'écriture
{
  "type": "typing",
  "user": "Alice"
}
```

---

## 📚 Installation et Lancement

1.  **Installation** :
    ```bash
    npm install
    ```

2.  **Lancement du serveur** :
    ```bash
    npm start
    ```

3.  **Test** :
    Ouvrez `index.html` dans plusieurs onglets ou fenêtres pour simuler une conversation.
