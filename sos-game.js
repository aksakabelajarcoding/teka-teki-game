class SOSGame {
  constructor(boardSize = 5) {
    this.size = boardSize;
    this.board = Array(boardSize).fill(null).map(() => Array(boardSize).fill('-'));
    this.players = {
      human: { name: 'You', symbol: 'X', score: 0 },
      ai: { name: 'AI Claude', symbol: 'O', score: 0, difficulty: 'HARD' }
    };
    this.currentPlayer = 'human';
    this.gameActive = true;
  }

  displayBoard() {
    console.clear();
    console.log("\n🎮 SOS GAME - Human vs Claude AI 🎮");
    console.log("=".repeat(40));
    
    // Column numbers
    console.log("   ", Array.from({length: this.size}, (_, i) => i).join("  "));
    
    // Board
    this.board.forEach((row, idx) => {
      console.log(`${idx}  ${row.join("  ")}`);
    });
    
    console.log("=".repeat(40));
    console.log(`🧑 You (X)      : ${this.players.human.score} points`);
    console.log(`🤖 Claude (O)   : ${this.players.ai.score} points`);
    console.log("=".repeat(40));
  }

  isValidMove(row, col) {
    return row >= 0 && row < this.size && 
           col >= 0 && col < this.size && 
           this.board[row][col] === '-';
  }

  makeMove(row, col, playerKey) {
    if (!this.isValidMove(row, col)) {
      return false;
    }

    const symbol = this.players[playerKey].symbol;
    this.board[row][col] = symbol;
    this.checkSOS(row, col, playerKey);
    return true;
  }

  checkSOS(row, col, playerKey) {
    const symbol = this.players[playerKey].symbol;
    const directions = [
      [[-1, 0], [0, 0], [1, 0]], // Vertical
      [[0, -1], [0, 0], [0, 1]], // Horizontal
      [[-1, -1], [0, 0], [1, 1]], // Diagonal \
      [[-1, 1], [0, 0], [1, -1]]  // Diagonal /
    ];

    let sosFound = false;

    directions.forEach(direction => {
      let word = '';
      direction.forEach(([dr, dc]) => {
        const nr = row + dr;
        const nc = col + dc;
        if (nr >= 0 && nr < this.size && nc >= 0 && nc < this.size) {
          word += this.board[nr][nc];
        }
      });

      if (word === symbol + symbol + symbol) {
        console.log(`🎯 ${this.players[playerKey].name} membuat SOS! +1 point!`);
        this.players[playerKey].score++;
        sosFound = true;
      }
    });
  }

  aiMakeMove() {
    console.log("\n🤖 Claude AI is thinking...");

    // Strategy 1: Try to make SOS
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        if (this.isValidMove(row, col)) {
          this.makeMove(row, col, 'ai');
          console.log(`Claude plays at (${row}, ${col})`);
          return;
        }
      }
    }
  }

  async playHumanMove() {
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    return new Promise((resolve) => {
      rl.question("\n📍 Enter position (row col) or 'quit': ", (answer) => {
        rl.close();
        
        if (answer.toLowerCase() === 'quit') {
          resolve(false);
        }
        
        const [row, col] = answer.split(' ').map(Number);
        
        if (this.isValidMove(row, col)) {
          this.makeMove(row, col, 'human');
          resolve(true);
        } else {
          console.log("❌ Invalid move!");
          resolve(true);
        }
      });
    });
  }

  async playGame() {
    console.log("\n🎮 SELAMAT DATANG DI SOS GAME! 🎮");
    console.log("Buat barisan SOS vertikal, horizontal, atau diagonal!");
    console.log("Setiap SOS = +1 point\n");

    let moveCount = 0;
    const maxMoves = this.size * this.size;

    while (this.gameActive && moveCount < maxMoves) {
      this.displayBoard();

      // Human turn
      console.log("\n🧑 YOUR TURN!");
      const continueGame = await this.playHumanMove();
      if (!continueGame) break;
      moveCount++;

      // Check if board full
      if (moveCount >= maxMoves) break;

      this.displayBoard();

      // AI turn
      console.log("\n🤖 CLAUDE AI TURN!");
      this.aiMakeMove();
      moveCount++;

      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    this.endGame();
  }

  endGame() {
    this.displayBoard();
    console.log("\n🏁 GAME OVER! 🏁\n");

    const humanScore = this.players.human.score;
    const aiScore = this.players.ai.score;

    if (humanScore > aiScore) {
      console.log("🎉 YOU WIN!! 🎉");
      console.log("████████████████████████");
      console.log("██ BERHASIL NGALAHKAN AI! ██");
      console.log("████████████████████████");
    } else if (aiScore > humanScore) {
      console.log("😂 CLAUDE AI MENANG! 😂");
      console.log("████████████████████████");
      console.log("██ 'KAMU KALAH DARI AI!' ██");
      console.log("████████████████████████");
    } else {
      console.log("🤝 DRAW! 🤝");
      console.log("Sama-sama pintar!");
    }
  }
}

// Main execution
const game = new SOSGame(5);
game.playGame().catch(console.error);
