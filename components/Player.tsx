
import React from 'react';
import type { PlayerState } from '../types';
import { PLAYER_WIDTH, PLAYER_HEIGHT } from '../constants';

interface PlayerProps {
  player: PlayerState;
}

export const Player: React.FC<PlayerProps> = ({ player }) => {
  const { position, isFacingRight } = player;

  const playerStyle: React.CSSProperties = {
    left: position.x,
    top: position.y,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    transform: `scaleX(${isFacingRight ? 1 : -1})`,
  };

  return (
    <div
      className="absolute bg-red-600 border-2 border-red-800 rounded-t-md transition-transform duration-100"
      style={playerStyle}
    >
      {/* Hat */}
      <div className="absolute w-full h-1/2 bg-red-500 top-0 rounded-t-md"></div>
       {/* Eyes */}
      <div 
        className="absolute top-1/4 w-3 h-3 bg-white rounded-full"
        style={{ left: '25%', transform: 'translateX(-50%)' }}
      >
        <div className="w-1.5 h-1.5 bg-black rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      </div>
      {/* Overalls */}
      <div className="absolute w-full h-1/2 bg-blue-600 bottom-0"></div>
    </div>
  );
};
