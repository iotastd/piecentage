let audioContext: AudioContext | null = null;
let lastPlayed = 0;
let enabled = true;

export function setSoundEnabled(value: boolean) {
  enabled = value;
}

// Browsers only allow sound after the person has touched the page
function context() {
  if (
    !enabled ||
    typeof AudioContext === "undefined" ||
    navigator.userActivation?.hasBeenActive === false
  ) {
    return null;
  }

  audioContext ??= new AudioContext();

  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }

  return audioContext;
}

export function playSliderTick() {
  const audio = context();

  if (!audio) return;

  const now = audio.currentTime;

  // Prevent excessive retriggering.
  if (now - lastPlayed < 0.03) return;
  lastPlayed = now;

  // Sharp noise transient.
  const buffer = audio.createBuffer(1, audio.sampleRate * 0.025, audio.sampleRate);

  const data = buffer.getChannelData(0);

  for (let i = 0; i < data.length; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const noiseGain = audio.createGain();

  noise.buffer = buffer;

  filter.type = "highpass";
  filter.frequency.value = 2500;

  noiseGain.gain.setValueAtTime(0.16, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(audio.destination);

  // Subtle low-frequency body.
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(140, now);
  oscillator.frequency.exponentialRampToValueAtTime(65, now + 0.035);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

  oscillator.connect(gain);
  gain.connect(audio.destination);

  noise.start(now);
  oscillator.start(now);

  noise.stop(now + 0.025);
  oscillator.stop(now + 0.04);
}

// Soft notes one after another
function playNotes(frequencies: number[], length = 0.09) {
  const audio = context();

  if (!audio) return;

  frequencies.forEach((frequency, index) => {
    const start = audio.currentTime + index * length;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.1, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + length);
  });
}

export const playSuccess = () => playNotes([523, 784]);
export const playError = () => playNotes([220, 165], 0.12);
export const playNotice = () => playNotes([660]);
export const playWarning = () => playNotes([880], 0.05);
export const playTimeUp = () => playNotes([440, 330, 220], 0.12);
// Higher and longer the better the round went
export const playScore = (score: number) =>
  playNotes([392, 494, 587, 784].slice(0, 1 + Math.floor(Math.max(0, score) / 300)));
