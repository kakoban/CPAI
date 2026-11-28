import confetti from 'canvas-confetti';

// Use a direct DOM-based instance (useWorker: false) to prevent crashes in browsers
// where OffscreenCanvas inside Web Workers does not support getBoundingClientRect.
const safeConfetti = typeof window !== 'undefined' && confetti?.create
  ? confetti.create(undefined, { resize: true, useWorker: false })
  : (...args: any[]) => {
      try {
        return confetti(...args);
      } catch (err) {
        console.warn('Confetti execution skipped:', err);
      }
    };

export function fireGoalCelebrationConfetti() {
  try {
    safeConfetti({
      particleCount: 80,
      angle: 60,
      spread: 70,
      origin: { x: 0.1, y: 0.95 },
      colors: ['#e0533c', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#eab308'],
      zIndex: 9999,
    });

    safeConfetti({
      particleCount: 80,
      angle: 120,
      spread: 70,
      origin: { x: 0.9, y: 0.95 },
      colors: ['#e0533c', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#eab308'],
      zIndex: 9999,
    });

    setTimeout(() => {
      try {
        safeConfetti({
          particleCount: 100,
          spread: 100,
          origin: { x: 0.5, y: 0.8 },
          colors: ['#fbbf24', '#34d399', '#60a5fa', '#f472b6', '#a78bfa'],
          shapes: ['star', 'circle'],
          scalar: 1.2,
          zIndex: 9999,
        });
      } catch (e) {
        console.warn('Confetti timeout error suppressed:', e);
      }
    }, 250);
  } catch (err) {
    console.warn('Confetti error suppressed:', err);
  }
}

export function triggerCelebration() {
  fireGoalCelebrationConfetti();
}

export function fireInteractiveSparkleConfetti(x = 0.5, y = 0.95) {
  try {
    safeConfetti({
      particleCount: 45,
      spread: 60,
      origin: { x, y },
      colors: ['#10b981', '#e0533c', '#ec4899', '#6366f1'],
      zIndex: 9999,
    });
  } catch (err) {
    console.warn('Confetti error suppressed:', err);
  }
}

