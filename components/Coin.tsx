
import React from 'react';
import type { GameObject } from '../types';

interface CoinProps {
  coin: GameObject;
}

export const Coin: React.FC<CoinProps> = ({ coin }) => {
  const { position, size } = coin;

  const coinStyle: React.CSSProperties = {
    left: position.x,
    top: position.y,
    width: size.width,
    height: size.height,
  };

  return (
    <div
      className="absolute rounded-full bg-yellow-400 border-2 border-yellow-600 shadow-md flex items-center justify-center animate-bounce"
      style={coinStyle}
    >
        <div className="text-yellow-700 font-bold text-sm select-none">$</div>
    </div>
  );
};
