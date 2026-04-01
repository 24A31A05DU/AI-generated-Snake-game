import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { Trophy, RotateCcw, Play } from 'lucide-react';

const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    // Check if food spawned on snake
    if (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      return generateFood();
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(generateFood());
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black border-4 border-[#00ffff] shadow-[0_0_20px_#00ffff] relative overflow-hidden">
      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] z-50" />

      <div className="flex justify-between w-full px-4 font-mono">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-[#ff00ff]">SCORE</span>
          <span className="text-3xl font-bold text-[#00ffff] drop-shadow-[0_0_5px_#00ffff] animate-glitch">
            {score}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-[#ff00ff]">MAX_DATA</span>
          <div className="flex items-center gap-3">
            <Trophy className="w-5 h-5 text-[#ff00ff]" />
            <span className="text-3xl font-bold text-[#ff00ff] drop-shadow-[0_0_5px_#ff00ff]">
              {highScore}
            </span>
          </div>
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-[#00ffff]/50 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-20 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-[#00ffff]/30" />
          ))}
        </div>

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-150 ${
              i === 0 
                ? 'bg-[#00ffff] shadow-[0_0_10px_#00ffff] z-10' 
                : 'bg-[#ff00ff] shadow-[0_0_5px_#ff00ff]'
            }`}
            style={{
              width: '20px',
              height: '20px',
              left: `${segment.x * 20}px`,
              top: `${segment.y * 20}px`,
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute bg-[#ff00ff] shadow-[0_0_15px_#ff00ff] animate-pulse"
          style={{
            width: '16px',
            height: '16px',
            left: `${food.x * 20 + 2}px`,
            top: `${food.y * 20 + 2}px`,
          }}
        />

        {/* Overlays */}
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-none z-20 border-2 border-[#ff00ff]">
            {isGameOver ? (
              <>
                <h2 className="text-2xl font-bold text-[#ff00ff] mb-6 tracking-tighter animate-glitch">SYSTEM_CRASH</h2>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 px-6 py-3 bg-[#00ffff] text-black font-bold border-2 border-black hover:bg-[#ff00ff] hover:text-white transition-all uppercase text-xs"
                >
                  <RotateCcw className="w-4 h-4" />
                  REBOOT
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-[#00ffff] mb-6 tracking-tighter animate-pulse">HALTED</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="flex items-center gap-2 px-6 py-3 bg-[#ff00ff] text-black font-bold border-2 border-black hover:bg-[#00ffff] hover:text-white transition-all uppercase text-xs"
                >
                  <Play className="w-4 h-4 fill-current" />
                  RESUME
                </button>
                <p className="mt-4 text-[8px] text-[#00ffff]/60 font-mono uppercase tracking-widest">[SPACE] TO TOGGLE</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-4 text-[8px] font-mono text-[#00ffff]/40 uppercase tracking-widest">
        <span>&lt;ARROWS&gt; TO NAVIGATE</span>
        <span>|</span>
        <span>&lt;SPACE&gt; TO HALT</span>
      </div>
    </div>
  );
};

export default SnakeGame;
