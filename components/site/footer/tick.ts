let audio: AudioContext | undefined;

/** A short synthesised tick used when the cat pile is dropped again. */
export function tick() {
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const now = audio.currentTime;
    const voice = audio.createOscillator();
    const gain = audio.createGain();

    voice.type = "sine";
    voice.frequency.setValueAtTime(880, now);
    voice.frequency.exponentialRampToValueAtTime(420, now + 0.07);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    voice.connect(gain).connect(audio.destination);
    voice.start(now);
    voice.stop(now + 0.1);
  } catch {
    // Audio is optional; ignore browsers that block it.
  }
}
