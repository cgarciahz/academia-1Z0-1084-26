import confetti from 'canvas-confetti';

export function fireMiniConfetti() {
  confetti({
    particleCount: 45,
    spread: 65,
    origin: { y: 0.72 },
    colors: ['#0ea5e9', '#6366f1', '#f59e0b', '#ec4899', '#10b981'],
    disableForReducedMotion: true
  });
}

export function fireBigCelebration() {
  const defaults = {
    colors: ['#0ea5e9', '#6366f1', '#f59e0b', '#ec4899', '#10b981', '#fbbf24'],
    disableForReducedMotion: true
  };

  confetti({ ...defaults, particleCount: 70, angle: 60, spread: 60, origin: { x: 0.1, y: 0.7 } });
  confetti({ ...defaults, particleCount: 70, angle: 120, spread: 60, origin: { x: 0.9, y: 0.7 } });
}
