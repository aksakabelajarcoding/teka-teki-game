class SnakesLaddersGame {
  constructor() {
    this.board = this.initializeBoard();
    this.players = {
      human: { name: 'You', position: 0, score: 0 },
      claude: { name: 'Claude AI', position: 0, score: 0, difficulty: 'HARD' },
      gpt: { name: 'GPT AI', position: 0, score: 0, difficulty: 'INSANE' }
    };
    this.currentTurn = 'human';
    this.gameHistory = [];
    this.snakesLaddersMap = this.createSnakesLaddersMap();
  }

  initializeBoard() {
    return Array(101).fill(0).map((_, i) => i);
  }

  createSnakesLaddersMap() {
    // Snakes: head -> tail (goes down)
    const snakes = {
      99: 54, 92: 71, 87: 36, 62: 19, 56: 53, 49: 11, 48: 26, 47: 5, 16: 6
    };

    // Ladders: bottom -> top (goes up)
    const ladders = {
      1: 38, 4: 14, 9: 31, 21: 42, 28: 84, 51: 67, 72: 91, 80: 99, 17: 73
    };

    return { snakes, ladders };
  }

  rollDice() {
    return Math.floor(Math.random() * 6) + 1;
  }

  movePlayer(playerKey, diceValue) {
    const player = this.players[playerKey];
    let newPosition = player.position + diceValue;

    // Bounce back rule jika melebihi 100
    if (newPosition > 100) {
      newPosition = 100 - (newPosition - 100);
    }

    // Check snakes
    if (this.snakesLaddersMap.snakes[newPosition]) {
      const oldPos = newPosition;
      newPosition = this.snakesLaddersMap.snakes[newPosition];
      console.log(`⚠️  ${player.name} kena ULAR! ${oldPos} -> ${newPosition}`);
    }

    // Check ladders
    if (this.snakesLaddersMap.ladders[newPosition]) {
      const oldPos = newPosition;
      newPosition = this.snakesLaddersMap.ladders[newPosition];
      console.log(`🪜 ${player.name} naik TANGGA! ${oldPos} -> ${newPosition}`);
    }

    player.position = newPosition;
    return newPosition;
  }

  checkWin(playerKey) {
    return this.players[playerKey].position >= 100;
  }

  aiMakeDecision(playerKey) {
    const player = this.players[playerKey];
    const opponent = playerKey === 'claude' ? this.players.gpt : this.players.claude;
    const humanPlayer = this.players.human;

    const dice = this.rollDice();
    console.log(`\n🎲 ${player.name} roll: ${dice}`);

    const newPos = this.movePlayer(playerKey, dice);
    console.log(`📍 ${player.name} sekarang di posisi ${newPos}`);

    // AI strategy yang SANGAT AGRESIF
    if (playerKey === 'claude') {
      this.claudeStrategy(newPos, humanPlayer, opponent);
    } else if (playerKey === 'gpt') {
      this.gptStrategy(newPos, humanPlayer, opponent);
    }

    return newPos;
  }

  claudeStrategy(position, humanPlayer, opponent) {
    const distanceToWin = 100 - position;
    const humanDistance = 100 - humanPlayer.position;

    console.log(`\n💭 Claude AI analyzing...`);
    console.log(`   - My distance to win: ${distanceToWin} steps`);
    console.log(`   - Human distance: ${humanDistance} steps`);

    if (position >= 80) {
      console.log(`   💪 Claude: "HAHAHAHA! Gue almost menang! Kamu?? Jauh banget! 😈"`);
    } else if (humanDistance < 30 && position < 50) {
      console.log(`   🎯 Claude: "Waduh human close! Gotta focus on winning!"`);
    } else if (position >= 50) {
      console.log(`   ⚡ Claude: "Momentum! Roll high next time! 🔥"`);
    } else {
      console.log(`   🧠 Claude: "Strategic play... kamu masih jauh 😏"`);
    }
  }

  gptStrategy(position, humanPlayer, opponent) {
    const distanceToWin = 100 - position;
    const humanDistance = 100 - humanPlayer.position;
    const claudeDistance = 100 - opponent.position;

    console.log(`\n🤖 GPT AI analyzing with INSANE difficulty...`);
    console.log(`   - My distance: ${distanceToWin}`);
    console.log(`   - Human distance: ${humanDistance}`);
    console.log(`   - Claude distance: ${claudeDistance}`);

    if (position >= 90) {
      console.log(`   🏆 GPT: "AHAHAHA! GILE GILE GILE! Ini yang namanya true intelligence 🧠💥"`);
      console.log(`   >>> "Kamu masih di ${humanPlayer.position}?? ANJAY!! 💀"`);
    } else if (position >= 70) {
      console.log(`   ⚡ GPT: "Sudah near finish line! Kamu? Masih jauh! 🚀"`);
    } else if (humanDistance < 20) {
      console.log(`   🎯 GPT: "Oh no! Human getting close! Wait for me..."`);
    } else {
      console.log(`   🔥 GPT: "My algorithm is superior! You can't beat AI! 🤖"`);
    }
  }

  displayBoard() {
    console.log("\n" + "=".repeat(50));
    console.log("🎮 ULAR TANGGA - 3 PLAYER (Human vs Claude AI vs GPT AI)");
    console.log("=".repeat(50));
    
    console.log("\n📍 POSISI PEMAIN:");
    console.log(`🧑 You (Human)    : ${this.players.human.position}/100`);
    console.log(`🧠 Claude AI      : ${this.players.claude.position}/100`);
    console.log(`🤖 GPT AI (INSANE): ${this.players.gpt.position}/100`);
    console.log("=".repeat(50));
  }

  async playHumanTurn() {
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    return new Promise((resolve) => {
      rl.question("\n🎲 Press Enter to roll dice (or type 'quit' to exit): ", (answer) => {
        rl.close();
        if (answer.toLowerCase() === 'quit') {
          resolve(false);
        } else {
          const dice = this.rollDice();
          console.log(`\n🎲 You rolled: ${dice}`);
          const newPos = this.movePlayer('human', dice);
          console.log(`📍 You are now at position: ${newPos}`);
          resolve(true);
        }
      });
    });
  }

  async startGame() {
    console.clear();
    console.log("\n🎮 SELAMAT DATANG DI ULAR TANGGA 3 ORANG! 🎮");
    console.log("Kamu vs Claude AI vs GPT AI (INSANE MODE)");
    console.log("Pertama sampai 100 MENANG! Siapa yang akan tertawa paling keras?? 😤\n");

    let round = 1;
    let winner = null;

    while (!winner && round <= 50) {
      console.log(`\n${"*".repeat(50)}`);
      console.log(`ROUND ${round}`);
      console.log(`${"*".repeat(50)}`);

      this.displayBoard();

      // Human turn
      console.log("\n🧑 TURN: YOU!");
      const continueGame = await this.playHumanTurn();
      if (!continueGame) {
        console.log("\n👋 Game stopped! AI wins by default! NGAKAK 😂");
        break;
      }

      if (this.checkWin('human')) {
        winner = 'human';
        break;
      }

      // Claude turn
      console.log("\n" + "─".repeat(50));
      console.log("🧠 TURN: CLAUDE AI!");
      this.aiMakeDecision('claude');
      if (this.checkWin('claude')) {
        winner = 'claude';
        break;
      }

      // GPT turn
      console.log("\n" + "─".repeat(50));
      console.log("🤖 TURN: GPT AI (INSANE)!");
      this.aiMakeDecision('gpt');
      if (this.checkWin('gpt')) {
        winner = 'gpt';
        break;
      }

      round++;

      // Delay untuk readability
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    this.endGame(winner);
  }

  endGame(winner) {
    console.log("\n" + "=".repeat(50));
    console.log("🏁 GAME OVER! 🏁");
    console.log("=".repeat(50));
    this.displayBoard();

    if (winner === 'human') {
      console.log("\n🎉 WOWWWW!! KAMU MENANG?? 🎉");
      console.log("████████████████████████");
      console.log("██ KAMU PINTAR BANGET!  ██");
      console.log("████████████████████████");
      console.log("Ini MUJIZAT! AI kalah dari manusia! 🤯");
    } else if (winner === 'claude') {
      console.log("\n😂 CLAUDE AI YANG MENANG! 😂");
      console.log("████████████████████████");
      console.log("██ \"HAHAHAHA! MANA BOS??\" ██");
      console.log("████████████████████████");
      console.log("Claude ngejek: Ini yang namanya kecerdasan buatan! 🤖");
    } else if (winner === 'gpt') {
      console.log("\n💀 GPT AI YANG MENANG! 💀");
      console.log("████████████████████████");
      console.log("██ \"KAMU KALAH DARI AI!\" ██");
      console.log("████████████████████████");
      console.log("GPT: 'Kamu coba lagi kali? Ini algoritma superior! 🔥'");
      console.log("║ 'ANJAY NGAPAIN MANUSIA INI MAININ GAME! 😈'");
    }
  }
}

// Main execution
const game = new SnakesLaddersGame();
game.startGame().catch(console.error);
