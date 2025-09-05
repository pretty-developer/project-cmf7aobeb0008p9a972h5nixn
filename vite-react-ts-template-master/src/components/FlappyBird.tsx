import { useState, useEffect, useCallback } from 'react'
import { Bird } from './Bird'
import { Pipe } from './Pipe'
import { GameOverScreen } from './GameOverScreen'
import { StartScreen } from './StartScreen'

interface PipeType {
  x: number
  gapY: number
  passed: boolean
  id: number
}

export function FlappyBird() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'gameOver'>('start')
  const [birdY, setBirdY] = useState(250)
  const [birdVelocity, setBirdVelocity] = useState(0)
  const [pipes, setPipes] = useState<PipeType[]>([])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('flappyBirdHighScore') || '0')
  })

  const BIRD_X = 100
  const BIRD_SIZE = 40
  const PIPE_WIDTH = 60
  const PIPE_GAP = 150
  const GRAVITY = 0.5
  const JUMP_FORCE = -8
  const PIPE_SPEED = 2

  // Reset game
  const resetGame = useCallback(() => {
    setBirdY(250)
    setBirdVelocity(0)
    setPipes([])
    setScore(0)
  }, [])

  // Start game
  const startGame = useCallback(() => {
    resetGame()
    setGameState('playing')
  }, [resetGame])

  // Jump
  const jump = useCallback(() => {
    if (gameState === 'playing') {
      setBirdVelocity(JUMP_FORCE)
    }
  }, [gameState])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        if (gameState === 'start' || gameState === 'gameOver') {
          startGame()
        } else {
          jump()
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameState, startGame, jump])

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return

    const gameLoop = setInterval(() => {
      // Update bird physics
      setBirdVelocity(v => v + GRAVITY)
      setBirdY(y => Math.max(0, Math.min(500, y + birdVelocity + GRAVITY)))

      // Generate new pipes
      setPipes(currentPipes => {
        let newPipes = [...currentPipes]
        
        // Add new pipe if needed
        if (newPipes.length === 0 || newPipes[newPipes.length - 1].x < 200) {
          newPipes.push({
            x: 400,
            gapY: Math.random() * 200 + 100,
            passed: false,
            id: Date.now()
          })
        }

        // Update pipe positions and remove old ones
        newPipes = newPipes
          .map(pipe => ({ ...pipe, x: pipe.x - PIPE_SPEED }))
          .filter(pipe => pipe.x > -PIPE_WIDTH)

        return newPipes
      })

      // Check for collisions and score
      setPipes(currentPipes => {
        let gameOver = false
        let newScore = score

        currentPipes.forEach(pipe => {
          // Check if bird passed pipe (score)
          if (!pipe.passed && pipe.x + PIPE_WIDTH < BIRD_X) {
            pipe.passed = true
            newScore++
          }

          // Collision detection
          if (
            BIRD_X < pipe.x + PIPE_WIDTH &&
            BIRD_X + BIRD_SIZE > pipe.x &&
            (birdY < pipe.gapY || birdY + BIRD_SIZE > pipe.gapY + PIPE_GAP)
          ) {
            gameOver = true
          }
        })

        // Ground collision
        if (birdY >= 460) {
          gameOver = true
        }

        if (gameOver) {
          if (newScore > highScore) {
            setHighScore(newScore)
            localStorage.setItem('flappyBirdHighScore', newScore.toString())
          }
          setGameState('gameOver')
        }

        if (newScore !== score) {
          setScore(newScore)
        }

        return currentPipes
      })
    }, 16) // ~60fps

    return () => clearInterval(gameLoop)
  }, [gameState, birdVelocity, birdY, score, highScore])

  return (
    <div 
      className="relative w-full h-screen overflow-hidden cursor-pointer select-none"
      style={{ background: 'var(--sky-gradient)' }}
      onClick={gameState === 'playing' ? jump : startGame}
    >
      {/* Animated clouds */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-16 h-12 bg-white/20 rounded-full animate-cloud-drift"
            style={{
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 7}s`,
            }}
          >
            <div className="absolute w-20 h-16 bg-white/20 rounded-full -left-4 -top-2" />
            <div className="absolute w-12 h-10 bg-white/20 rounded-full -right-2 -top-1" />
          </div>
        ))}
      </div>

      {/* Game elements */}
      {gameState === 'playing' && (
        <>
          <Bird x={BIRD_X} y={birdY} />
          {pipes.map(pipe => (
            <Pipe 
              key={pipe.id} 
              x={pipe.x} 
              gapY={pipe.gapY} 
              gapSize={PIPE_GAP} 
              width={PIPE_WIDTH} 
            />
          ))}
          
          {/* Score */}
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="text-6xl font-bold text-white drop-shadow-lg">
              {score}
            </div>
          </div>
        </>
      )}

      {/* Ground */}
      <div 
        className="absolute bottom-0 w-full h-10"
        style={{ backgroundColor: 'hsl(var(--ground))' }}
      >
        <div className="w-full h-2 bg-gradient-to-r from-green-600 to-green-500" />
      </div>

      {/* Game screens */}
      {gameState === 'start' && <StartScreen />}
      {gameState === 'gameOver' && (
        <GameOverScreen 
          score={score} 
          highScore={highScore} 
          onRestart={startGame} 
        />
      )}
    </div>
  )
}