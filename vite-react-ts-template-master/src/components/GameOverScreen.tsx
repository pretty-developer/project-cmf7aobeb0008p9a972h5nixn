interface GameOverScreenProps {
  score: number
  highScore: number
  onRestart: () => void
}

export function GameOverScreen({ score, highScore, onRestart }: GameOverScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/40">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 text-center shadow-2xl animate-bounce-in max-w-md mx-4">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">Game Over!</h2>
        
        <div className="space-y-4 mb-8">
          <div className="text-6xl font-bold" style={{ color: 'hsl(var(--bird))' }}>
            {score}
          </div>
          <div className="text-gray-600 text-lg">Final Score</div>
          
          {score === highScore && score > 0 && (
            <div className="text-2xl font-semibold text-yellow-600 animate-pulse">
              🏆 New High Score! 🏆
            </div>
          )}
          
          <div className="text-gray-500">
            Best: {highScore}
          </div>
        </div>
        
        <button
          onClick={onRestart}
          className="px-8 py-4 text-xl font-semibold text-white rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ 
            backgroundColor: 'hsl(var(--bird))',
            boxShadow: '0 8px 25px hsl(var(--bird-glow) / 0.4)',
          }}
        >
          Play Again
        </button>
        
        <div className="mt-6 text-gray-500 text-sm">
          Press SPACE or click to play
        </div>
      </div>
    </div>
  )
}