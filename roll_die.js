

// Generate and display a random maze in the console
function generateMaze(width = 21, height = 21) {
  const maze = Array(height).fill().map(() => Array(width).fill('▓'));
  
  function carve(x, y) {
    maze[y][x] = ' ';
    const dirs = [[0,-2],[0,2],[-2,0],[2,0]];
    for (let [dx, dy] of dirs.sort(() => Math.random() - 0.5)) {
      const nx = x + dx, ny = y + dy;
      if (nx > 0 && nx < width && ny > 0 && ny < height && maze[ny][nx] === '▓') {
        maze[y + dy/2][x + dx/2] = ' ';
        carve(nx, ny);
      }
    }
  }
  carve(1, 1);
  maze[1][0] = ' '; // entrance
  maze[height-2][width-1] = ' '; // exit
  return maze.map(row => row.join('')).join('\n');
}

console.log(generateMaze(31, 31));

/*
function rollDice(times) {
    let results = [];

    for (var i=0; i < times; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        results[roll] = (results[roll] || 0) + 1;
    }

    console.log(`Rolled ${times} times...`)
    
    for (var i = 1; i <= 6; i++) {
        const count = results[i] || 0;
        const bar = '█'.repeat(Math.round(count / times * 50));
        console.log(`${i}: ${count} / ${bar}           [${Math.round(count/times*50)}]`)
    }
}

rollDice(20)
*/