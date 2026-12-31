let audio: AudioContext | undefined;

/** A short synthesised meow, so no sound file is needed. */
export function meow(pitch = 1) {
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const now = audio.currentTime;
    const voice = audio.createOscillator();
    const mouth = audio.createBiquadFilter();
    const volume = audio.createGain();

    voice.type = "sawtooth";
    voice.frequency.setValueAtTime(520 * pitch, now);
    voice.frequency.linearRampToValueAtTime(780 * pitch, now + 0.12);
    voice.frequency.exponentialRampToValueAtTime(430 * pitch, now + 0.42);
    mouth.type = "bandpass";
    mouth.Q.value = 5;
    mouth.frequency.setValueAtTime(900, now);
    mouth.frequency.linearRampToValueAtTime(2100, now + 0.14);
    mouth.frequency.linearRampToValueAtTime(800, now + 0.42);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.16, now + 0.05);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    voice.connect(mouth).connect(volume).connect(audio.destination);
    voice.start(now);
    voice.stop(now + 0.46);
  } catch {
    // Audio is a bonus; ignore browsers that block it.
  }
}
