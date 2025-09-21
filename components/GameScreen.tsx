
import React from 'react';
import { GAME_WIDTH, GAME_HEIGHT } from '../constants';

interface GameScreenProps {
  children: React.ReactNode;
}

export const GameScreen: React.FC<GameScreenProps> = ({ children }) => {
  return (
    <div
      className="relative bg-blue-400 overflow-hidden border-4 border-gray-700 shadow-2xl rounded-lg"
      style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
    >
      {children}
    </div>
  );
};
