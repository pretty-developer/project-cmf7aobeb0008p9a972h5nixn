export function StartScreen() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black/20">
      <div className="text-center animate-bounce-in">
        <h1 className="text-8xl font-bold text-white drop-shadow-lg mb-8">
          Flappy Bird
        </h1>
        <div className="text-2xl text-white/90 mb-12 space-y-2">
          <p>Click or press SPACE to flap</p>
          <p>Avoid the pipes!</p>
        </div>
        <div className="text-xl text-white/80 animate-pulse">
          Click to Start
        </div>
      </div>
      
      {/* Animated demo bird */}
      <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2">
        <div
          className="w-12 h-12 rounded-full animate-bounce shadow-lg"
          style={{
            backgroundColor: 'hsl(var(--bird))',
            boxShadow: '0 0 20px hsl(var(--bird-glow))',
            animationDuration: '2s',
          }}
        >
          <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full">
            <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-black rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}