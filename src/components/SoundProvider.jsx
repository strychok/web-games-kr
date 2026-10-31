const sounds = {
  click: new Audio("/click.mp3"),
  blocked: new Audio("/blocked.wav"),
  positive: new Audio("/positive.wav"),
  next: new Audio("/next.wav"),
  error: new Audio("/error.wav"),
  surepositive: new Audio("/surepositive.wav"),
  negative: new Audio("/negative.wav"),
};

export function playSound(name) {
  const sound = sounds[name];
  if (!sound) return;

  try {
    sound.currentTime = 0;
    const playPromise = sound.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        // Suppress browser autoplay / interruption errors
      });
    }
  } catch (err) {
    // Suppress synchronous audio errors
  }
}