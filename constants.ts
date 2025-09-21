
import type { GameObject } from './types';

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

export const PLAYER_WIDTH = 32;
export const PLAYER_HEIGHT = 48;
export const PLAYER_SPEED = 4;
export const JUMP_STRENGTH = 11;
export const GRAVITY = 0.5;
export const TERMINAL_VELOCITY = 10;
export const COIN_SIZE = 24;

export const LEVEL_PLATFORMS: GameObject[] = [
  // Ground
  { id: 1, position: { x: 0, y: GAME_HEIGHT - 20 }, size: { width: GAME_WIDTH, height: 20 } },

  // Floating platforms
  { id: 2, position: { x: 150, y: 500 }, size: { width: 120, height: 20 } },
  { id: 3, position: { x: 350, y: 420 }, size: { width: 120, height: 20 } },
  { id: 4, position: { x: 550, y: 340 }, size: { width: 120, height: 20 } },
  { id: 5, position: { x: 350, y: 260 }, size: { width: 120, height: 20 } },
  { id: 6, position: { x: 150, y: 180 }, size: { width: 120, height: 20 } },
  { id: 7, position: { x: 450, y: 120 }, size: { width: 200, height: 20 } },
];

export const LEVEL_COINS: GameObject[] = [
  { id: 101, position: { x: 180, y: 460 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 102, position: { x: 210, y: 460 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 103, position: { x: 380, y: 380 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 104, position: { x: 410, y: 380 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 105, position: { x: 580, y: 300 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 106, position: { x: 610, y: 300 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 107, position: { x: 380, y: 220 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 108, position: { x: 180, y: 140 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 109, position: { x: 500, y: 80 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
  { id: 110, position: { x: 550, y: 80 }, size: { width: COIN_SIZE, height: COIN_SIZE } },
];
