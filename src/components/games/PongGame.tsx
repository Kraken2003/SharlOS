import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from "@/components/ui/button";

interface PongGameProps {
  onClose: () => void;
}

export default function PongGame({ onClose }: PongGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState({
    playerY: 150,
    aiY: 150,
    ballX: 300,
    ballY: 200,
    ballVelX: 5,
    ballVelY: 3,
    playerScore: 0,
    aiScore: 0,
    gameRunning: false,
    playerVelocity: 0,
    keysPressed: { up: false, down: false }
  });

  const CANVAS_WIDTH = 600;
  const CANVAS_HEIGHT = 400;
  const PADDLE_HEIGHT = 80;
  const PADDLE_WIDTH = 10;
  const BALL_SIZE = 10;

  const updateGame = useCallback(() => {
    if (!gameState.gameRunning) return;

    setGameState(prev => {
      let newState = { ...prev };

      // Handle player movement with smooth acceleration
      const acceleration = 0.8;
      const friction = 0.6;
      const maxSpeed = 8;

      if (newState.keysPressed.up) {
        newState.playerVelocity -= acceleration;
      } else if (newState.keysPressed.down) {
        newState.playerVelocity += acceleration;
      } else {
        // Apply friction
        if (newState.playerVelocity > 0) {
          newState.playerVelocity = Math.max(0, newState.playerVelocity - friction);
        } else if (newState.playerVelocity < 0) {
          newState.playerVelocity = Math.min(0, newState.playerVelocity + friction);
        }
      }

      // Limit max speed
      newState.playerVelocity = Math.max(-maxSpeed, Math.min(maxSpeed, newState.playerVelocity));

      // Update player position
      newState.playerY += newState.playerVelocity;

      // Keep player paddle in bounds
      newState.playerY = Math.max(0, Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, newState.playerY));

      // Move ball
      newState.ballX += newState.ballVelX;
      newState.ballY += newState.ballVelY;

      // Ball collision with top/bottom walls
      if (newState.ballY <= 0 || newState.ballY >= CANVAS_HEIGHT - BALL_SIZE) {
        newState.ballVelY = -newState.ballVelY;
      }

      // Ball collision with paddles
      // Player paddle
      if (newState.ballX <= PADDLE_WIDTH && 
          newState.ballY >= newState.playerY && 
          newState.ballY <= newState.playerY + PADDLE_HEIGHT) {
        newState.ballVelX = -newState.ballVelX;
        newState.ballVelY += (Math.random() - 0.5) * 2; // Add some randomness
      }

      // AI paddle
      if (newState.ballX >= CANVAS_WIDTH - PADDLE_WIDTH - BALL_SIZE && 
          newState.ballY >= newState.aiY && 
          newState.ballY <= newState.aiY + PADDLE_HEIGHT) {
        newState.ballVelX = -newState.ballVelX;
        newState.ballVelY += (Math.random() - 0.5) * 2;
      }

      // Ball out of bounds
      if (newState.ballX < 0) {
        newState.aiScore++;
        newState.ballX = CANVAS_WIDTH / 2;
        newState.ballY = CANVAS_HEIGHT / 2;
        newState.ballVelX = 5;
        newState.ballVelY = 3;
      }

      if (newState.ballX > CANVAS_WIDTH) {
        newState.playerScore++;
        newState.ballX = CANVAS_WIDTH / 2;
        newState.ballY = CANVAS_HEIGHT / 2;
        newState.ballVelX = -5;
        newState.ballVelY = 3;
      }

      // AI movement (simple)
      const aiSpeed = 4;
      if (newState.aiY + PADDLE_HEIGHT / 2 < newState.ballY) {
        newState.aiY += aiSpeed;
      } else {
        newState.aiY -= aiSpeed;
      }

      // Keep AI paddle in bounds
      newState.aiY = Math.max(0, Math.min(CANVAS_HEIGHT - PADDLE_HEIGHT, newState.aiY));

      return newState;
    });
  }, [gameState.gameRunning]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!gameState.gameRunning) return;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        e.preventDefault();
        setGameState(prev => ({
          ...prev,
          keysPressed: { ...prev.keysPressed, up: true }
        }));
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        e.preventDefault();
        setGameState(prev => ({
          ...prev,
          keysPressed: { ...prev.keysPressed, down: true }
        }));
        break;
    }
  }, [gameState.gameRunning]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    if (!gameState.gameRunning) return;

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        e.preventDefault();
        setGameState(prev => ({
          ...prev,
          keysPressed: { ...prev.keysPressed, up: false }
        }));
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        e.preventDefault();
        setGameState(prev => ({
          ...prev,
          keysPressed: { ...prev.keysPressed, down: false }
        }));
        break;
    }
  }, [gameState.gameRunning]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  useEffect(() => {
    if (!gameState.gameRunning) return;

    const interval = setInterval(updateGame, 16); // ~60 FPS
    return () => clearInterval(interval);
  }, [updateGame, gameState.gameRunning]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a'; // Dark background
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw center line
    ctx.strokeStyle = '#3b82f6'; // Blue-500
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(CANVAS_WIDTH / 2, 0);
    ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw paddles
    ctx.fillStyle = '#60a5fa'; // Blue-400
    ctx.shadowColor = '#60a5fa';
    ctx.shadowBlur = 10;
    ctx.fillRect(0, gameState.playerY, PADDLE_WIDTH, PADDLE_HEIGHT);
    ctx.fillRect(CANVAS_WIDTH - PADDLE_WIDTH, gameState.aiY, PADDLE_WIDTH, PADDLE_HEIGHT);

    // Draw ball
    ctx.fillStyle = '#ffffff'; // White
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 15;
    ctx.fillRect(gameState.ballX, gameState.ballY, BALL_SIZE, BALL_SIZE);

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [gameState]);

  const startGame = () => {
    setGameState(prev => ({ ...prev, gameRunning: true }));
  };

  const resetGame = () => {
    setGameState({
      playerY: 150,
      aiY: 150,
      ballX: 300,
      ballY: 200,
      ballVelX: 5,
      ballVelY: 3,
      playerScore: 0,
      aiScore: 0,
      gameRunning: false,
      playerVelocity: 0,
      keysPressed: { up: false, down: false }
    });
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-card border border-primary p-6 rounded-lg shadow-2xl shadow-primary/20">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-primary text-xl font-bold tracking-widest">PONG_PROTOCOL</h2>
          <button 
            onClick={onClose}
            className="text-destructive hover:text-red-400 text-xl"
          >
            ×
          </button>
        </div>
        
        <div className="flex items-center gap-4 mb-4 font-mono">
          <div className="text-primary/80">
            PLAYER: <span className="text-primary text-xl">{gameState.playerScore}</span>
          </div>
          <div className="text-primary/80">
            AI: <span className="text-primary text-xl">{gameState.aiScore}</span>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="border border-primary/30 rounded bg-black"
        />

        <div className="mt-4 flex gap-4">
          {!gameState.gameRunning ? (
            <Button 
              onClick={startGame}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/20"
            >
              START SEQUENCE
            </Button>
          ) : (
             <Button
              onClick={() => setGameState(prev => ({ ...prev, gameRunning: false }))}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/20"
            >
              PAUSE
            </Button>
          )}
          <Button
            onClick={resetGame}
            variant="ghost"
            className="text-primary/70 hover:text-primary"
          >
            RESET
          </Button>
        </div>

        <div className="mt-4 text-xs text-primary/60 font-mono">
          <div>W/↑ : Move Up</div>
          <div>S/↓ : Move Down</div>
        </div>
      </div>
    </div>
  );
}
