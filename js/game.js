class Game {
  constructor() {}

  getState() {
    var gameStateRef = database.ref("gameState");
    gameStateRef.on("value", function (data) {
      gameState = data.val();
    });
  }

  update(state) {
    database.ref("/").update({
      gameState: state,
    });
  }

  async start() {
    if (gameState === 0) {
      player = new Player();
      var playerCountRef = await database.ref("playerCount").once("value");
      if (playerCountRef.exists()) {
        playerCount = playerCountRef.val();
        player.getCount();
      }
      form = new Form();
      form.display();
    }

    if (!player1) {
      player1 = createSprite(200, 500);
      player1.addImage("player1", player_img);
    }

    if (!player2) {
      player2 = createSprite(800, 500);
      player2.addImage("player2", player_img);
    }

    players = [player1, player2];
  }

  play() {
    form.hide();
    Player.getPlayerInfo();

    // Draw background first, then sprites, then text on top
    image(back_img, 0, 0, 1000, 800);

    var x = 100;
    var y = 500;
    var index = 0;

    if (allPlayers) {
      for (var plr in allPlayers) {
        index = index + 1;
        x = 500 - allPlayers[plr].distance;
        y = 500;

        if (players[index - 1]) {
          players[index - 1].x = x;
          players[index - 1].y = y;
        }

        if (player && index === player.index) {
          stroke("black");
          fill("red");
          textSize(20);
          text(allPlayers[plr].name || "", x - 25, y + 25);
        }
      }
    }

    drawSprites();

    if (allPlayers) {
      stroke("black");
      fill("red");
      textSize(20);
      if (allPlayers.player1) {
        text("Player1: " + allPlayers.player1.score, 50, 50);
      }
      if (allPlayers.player2) {
        text("Player2: " + allPlayers.player2.score, 50, 100);
      }
    }

    if (player && player.index !== null) {
      if (keyIsDown(RIGHT_ARROW)) {
        player.distance -= 10;
        player.update();
      }
      if (keyIsDown(LEFT_ARROW)) {
        player.distance += 10;
        player.update();
      }
    }

    if (frameCount % 20 === 0) {
      fruits = createSprite(random(100, 900), 0, 100, 100);
      fruits.velocityY = 6;
      var rand = Math.round(random(1, 5));
      switch (rand) {
        case 1:
          fruits.addImage("fruit1", fruit1_img);
          break;
        case 2:
          fruits.addImage("fruit1", fruit2_img);
          break;
        case 3:
          fruits.addImage("fruit1", fruit3_img);
          break;
        case 4:
          fruits.addImage("fruit1", fruit4_img);
          break;
        case 5:
          fruits.addImage("fruit1", fruit5_img);
          break;
      }
      fruitGroup.add(fruits);
    }

    if (player && player.index !== null) {
      for (var i = 0; i < fruitGroup.length; i++) {
        var currentFruit = fruitGroup.get(i);
        if (
          currentFruit &&
          (currentFruit.isTouching(player1) || currentFruit.isTouching(player2))
        ) {
          currentFruit.destroy();
          player.score = player.score + 1;
          player.update();
        }
      }
    }
  }

  end() {
    console.log("Game Ended");
  }
}
