let audioContext: AudioContext | null = null;
let lastPlayed = 0;

export function playSliderTick() {
  audioContext ??= new AudioContext();

  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }

  const now = audioContext.currentTime;

  // Prevent excessive retriggering.
  if (now - lastPlayed < 0.03) return;
  lastPlayed = now;

  // Sharp noise transient.
  const buffer = audioContext.createBuffer(
    1,
    audioContext.sampleRate * 0.025,
    audioContext.sampleRate,
  );

  const data = buffer.getChannelData(0);

  for (let i = 0; i < data.length; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const noiseGain = audioContext.createGain();

  noise.buffer = buffer;

  filter.type = "highpass";
  filter.frequency.value = 2500;

  noiseGain.gain.setValueAtTime(0.16, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(audioContext.destination);

  // Subtle low-frequency body.
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(140, now);
  oscillator.frequency.exponentialRampToValueAtTime(65, now + 0.035);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  noise.start(now);
  oscillator.start(now);

  noise.stop(now + 0.025);
  oscillator.stop(now + 0.04);
}
