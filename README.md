# 🍎 Fruit Catcher (Multiplayer)

A two-player browser arcade game built with JavaScript, **p5.js**, **p5.play**, and **Firebase Realtime Database**. Move your basket across the jungle to catch falling fruits and track scores between two players.

🔗 **[Play the Live Demo](https://anushreya-satish.github.io/Fruit-Collector-Debug2/)**

## 🎮 Gameplay & Controls
* **Join & Play:** Enter your name and click **Play** to register as a player.
* **Left / Right Arrow Keys:** Move your basket horizontally to catch falling fruits (`apple`, `banana`, `melon`, `orange`, `pineapple`).
* **Reset Button:** Resets `gameState`, `playerCount`, and player records in Firebase.

## 💡 What I Practiced
* Structuring a game with `Form`, `Player`, and `Game` classes and game states (`0`, `1`, `2`).
* Spawning random fruits into a `p5.play` sprite `Group` using a `switch` statement.
* Connecting a p5.js game to Firebase Realtime Database for player counts, distances, and scores.
