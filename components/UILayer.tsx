
import React from 'react';

interface UILayerProps {
  score: number;
  gameOver: boolean;
  gameWon: boolean;
  onRestart: () => void;
}

export const UILayer: React.FC<UILayerProps> = ({ score, gameOver, gameWon, onRestart }) => {
  const showOverlay = gameOver || gameWon;
  const message = gameOver ? 'Game Over' : 'You Win!';
  const messageColor = gameOver ? 'text-red-500' : 'text-green-400';

  return (
    <>
      <div className="absolute top-2 left-2 text-white text-2xl font-bold p-2 bg-black/30 rounded-md">
        Score: {score}
      </div>

      {showOverlay && (
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center backdrop-blur-sm">
          <h2 className={`text-6xl font-extrabold mb-4 ${messageColor}`}>{message}</h2>
          <p className="text-white text-xl mb-8">Final Score: {score}</p>
          <button
            onClick={onRestart}
            className="px-8 py-4 bg-yellow-500 text-gray-900 font-bold text-2xl rounded-lg hover:bg-yellow-400 transition-colors duration-200 transform hover:scale-105 shadow-lg"
          >
            Restart
          </button>
        </div>
      )}
    </>
  );
};
