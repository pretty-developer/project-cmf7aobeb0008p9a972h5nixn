interface BirdProps {
  x: number
  y: number
}

export function Bird({ x, y }: BirdProps) {
  return (
    <div
      className="absolute z-10 transition-transform duration-75"
      style={{
        left: x,
        top: y,
        width: 40,
        height: 40,
      }}
    >
      <div
        className="w-full h-full rounded-full animate-bird-flap shadow-lg"
        style={{
          backgroundColor: 'hsl(var(--bird))',
          boxShadow: '0 0 15px hsl(var(--bird-glow))',
        }}
      >
        {/* Bird eye */}
        <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full">
          <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-black rounded-full" />
        </div>
        
        {/* Bird beak */}
        <div 
          className="absolute top-4 -right-2 w-0 h-0"
          style={{
            borderTop: '4px solid transparent',
            borderBottom: '4px solid transparent',
            borderLeft: '8px solid hsl(var(--accent))',
          }}
        />

        {/* Wing */}
        <div
          className="absolute top-3 left-1 w-6 h-4 rounded-full opacity-80"
          style={{ backgroundColor: 'hsl(var(--bird))' }}
        />
      </div>
    </div>
  )
}