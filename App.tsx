
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameScreen } from './components/GameScreen';
import { Player } from './components/Player';
import { Platform } from './components/Platform';
import { Coin } from './components/Coin';
import { UILayer } from './components/UILayer';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_SPEED,
  JUMP_STRENGTH,
  GRAVITY,
  TERMINAL_VELOCITY,
  LEVEL_PLATFORMS,
  LEVEL_COINS,
} from './constants';
import type { PlayerState, GameObject, KeysPressed } from './types';

const App: React.FC = () => {
  const getInitialPlayerState = (): PlayerState => ({
    position: { x: 100, y: GAME_HEIGHT - PLAYER_HEIGHT - 50 },
    velocity: { x: 0, y: 0 },
    isGrounded: false,
    isFacingRight: true,
  });

  const getInitialCoins = (): GameObject[] => LEVEL_COINS;

  const [player, setPlayer] = useState<PlayerState>(getInitialPlayerState);
  const [platforms] = useState<GameObject[]>(LEVEL_PLATFORMS);
  const [coins, setCoins] = useState<GameObject[]>(getInitialCoins);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const keysPressed = useRef<KeysPressed>({});
  const gameLoopRef = useRef<number>();

  const resetGame = useCallback(() => {
    setPlayer(getInitialPlayerState());
    setCoins(getInitialCoins());
    setScore(0);
    setGameOver(false);
    setGameWon(false);
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keysPressed.current[e.code] = true;
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keysPressed.current[e.code] = false;
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const gameLoop = useCallback(() => {
    if (gameOver || gameWon) {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
      return;
    }

    setPlayer((prevPlayer) => {
      // FIX: Replaced the problematic destructuring to resolve an error and prevent direct state mutation.
      // This creates safe, mutable copies of the necessary state properties for physics calculations.
      let { position } = prevPlayer;
      let velocity = { ...prevPlayer.velocity };
      let { isGrounded, isFacingRight } = prevPlayer;

      // Horizontal movement
      if (keysPressed.current['ArrowLeft'] || keysPressed.current['KeyA']) {
        velocity.x = -PLAYER_SPEED;
        isFacingRight = false;
      } else if (keysPressed.current['ArrowRight'] || keysPressed.current['KeyD']) {
        velocity.x = PLAYER_SPEED;
        isFacingRight = true;
      } else {
        velocity.x = 0;
      }

      // Jumping
      if ((keysPressed.current['Space'] || keysPressed.current['ArrowUp'] || keysPressed.current['KeyW']) && isGrounded) {
        velocity.y = -JUMP_STRENGTH;
        isGrounded = false;
      }

      // Apply gravity
      velocity.y += GRAVITY;
      if (velocity.y > TERMINAL_VELOCITY) {
        velocity.y = TERMINAL_VELOCITY;
      }

      // Calculate next position
      let nextPosition = {
        x: position.x + velocity.x,
        y: position.y + velocity.y,
      };

      // Collision detection with platforms
      let onGround = false;
      for (const platform of platforms) {
        const playerBottom = nextPosition.y + PLAYER_HEIGHT;
        const playerRight = nextPosition.x + PLAYER_WIDTH;
        const platformTop = platform.position.y;
        const platformRight = platform.position.x + platform.size.width;

        // Check for vertical collision (landing on a platform)
        if (
          playerBottom > platformTop &&
          position.y + PLAYER_HEIGHT <= platformTop &&
          playerRight > platform.position.x &&
          nextPosition.x < platformRight
        ) {
          velocity.y = 0;
          nextPosition.y = platformTop - PLAYER_HEIGHT;
          onGround = true;
        }
      }
      isGrounded = onGround;
      
      // Boundary checks
      if (nextPosition.x < 0) nextPosition.x = 0;
      if (nextPosition.x + PLAYER_WIDTH > GAME_WIDTH) nextPosition.x = GAME_WIDTH - PLAYER_WIDTH;
      
      // Check for falling out of bounds (game over)
      if (nextPosition.y > GAME_HEIGHT) {
        setGameOver(true);
      }
      
      return { position: nextPosition, velocity, isGrounded, isFacingRight };
    });

    // Coin collection
    setCoins(prevCoins => {
        const remainingCoins = prevCoins.filter(coin => {
            const playerCenterX = player.position.x + PLAYER_WIDTH / 2;
            const playerCenterY = player.position.y + PLAYER_HEIGHT / 2;
            const coinCenterX = coin.position.x + coin.size.width / 2;
            const coinCenterY = coin.position.y + coin.size.height / 2;

            const distance = Math.sqrt(
                Math.pow(playerCenterX - coinCenterX, 2) +
                Math.pow(playerCenterY - coinCenterY, 2)
            );

            if (distance < (PLAYER_WIDTH / 2 + coin.size.width / 2)) {
                setScore(prevScore => prevScore + 100);
                return false;
            }
            return true;
        });
        if (remainingCoins.length === 0) {
            setGameWon(true);
        }
        return remainingCoins;
    });

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [platforms, gameOver, gameWon, player.position.x, player.position.y]);

  useEffect(() => {
    if (!gameOver && !gameWon) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameLoop, gameOver, gameWon]);
  
  return (
    <div className="flex justify-center items-center h-screen bg-gray-800 font-mono">
      <GameScreen>
        {platforms.map((platform) => (
          <Platform key={platform.id} platform={platform} />
        ))}
        {coins.map((coin) => (
          <Coin key={coin.id} coin={coin} />
        ))}
        <Player player={player} />
        <UILayer score={score} gameOver={gameOver} gameWon={gameWon} onRestart={resetGame} />
      </GameScreen>
    </div>
  );
};

export default App;
