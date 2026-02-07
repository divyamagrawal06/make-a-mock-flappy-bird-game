
export default function FlappyBird() {
  const [score, setScore] = React.useState(0);
  const [gameOver, setGameOver] = React.useState(false);
  const [birdY, setBirdY] = React.useState(100);
  const [pipes = [], setPipes] = React.useState([{
    x: 500,
    y: 200,
    gap: 150
  }, {
    x: 700,
    y: 350,
    gap: 120
  }]);

  const birdStyle = {
    position: 'absolute',
    left: 50,
    top: birdY,
    width: 30,
    height: 30,
    borderRadius: '50%',
    backgroundColor: 'yellow',
  };

  const pipeStyle = {
    position: 'absolute',
    width: 50,
    height: 300,
    backgroundColor: 'green',
  };

  const gapStyle = {
    position: 'absolute',
    width: 50,
    height: birdY + 50,
    backgroundColor: 'blue',
  };

  const updateBirdY = (dy = 5) => {
    setBirdY((prevY) => prevY + dy);
    if (birdY < 0 || birdY > 400) {
      setGameOver(true);
    }
  };

  const updatePipes = () => {
    setPipes((prevPipes) => prevPipes.map((pipe, index) => ({
      ...pipe,
      x: pipe.x - 2,
    })));
    if (pipes[0].x < -50) {
      setPipes((prevPipes) => prevPipes.slice(1));
    }
  };

  const checkCollision = () => {
    const bird = { x: 50, y: birdY };
    return pipes.some((pipe) => {
      const gap = pipe.gap;
      const pipeY = Math.min(pipe.y, pipe.y + gap);
      return (bird.y < pipeY + 300 && bird.y + 30 > pipeY && (bird.x < pipe.x + 50 || bird.x + 30 > pipe.x + 50));
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === ' ') {
      updateBirdY(-20);
    }
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    const interval = setInterval(updatePipes, 16);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      clearInterval(interval);
    };
  });

  return (
    <div style={{ position: 'relative', width: 800, height: 400, backgroundColor: 'lightgray' }}>
      <div style={birdStyle} />
      <div style={pipeStyle} x={pipes[0].x} y={pipes[0].y} />
      <div style={gapStyle} x={pipes[0].x} y={pipes[0].y + pipes[0].gap} />
      <div style={pipeStyle} x={pipes[1].x} y={pipes[1].y} />
      <div style={gapStyle} x={pipes[1].x} y={pipes[1].y + pipes[1].gap} />
      {gameOver && <div style={{ position: 'absolute', left: 350, top: 200, fontSize: 24, fontWeight: 'bold' }}>Game Over! Score: {score}</div>}
      <div style={{ position: 'absolute', left: 10, top: 10, fontSize: 18, fontWeight: 'bold' }}>Score: {score}</div>
      <div style={{ position: 'absolute', left: 10, top: 40, fontSize: 18, fontWeight: 'bold' }}>
        {new Date().getHours() + ':' + (new Date().getMinutes() < 10 ? '0' : '') + new Date().getMinutes()}
      </div>
    </div>
  );
}
