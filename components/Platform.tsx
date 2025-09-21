
import React from 'react';
import type { GameObject } from '../types';

interface PlatformProps {
  platform: GameObject;
}

export const Platform: React.FC<PlatformProps> = ({ platform }) => {
  const { position, size } = platform;

  const platformStyle: React.CSSProperties = {
    left: position.x,
    top: position.y,
    width: size.width,
    height: size.height,
  };

  return (
    <div
      className="absolute bg-green-600 border-t-4 border-green-400"
      style={platformStyle}
    >
        <div className="w-full h-1/2 bg-yellow-900/50"></div>
    </div>
  );
};
