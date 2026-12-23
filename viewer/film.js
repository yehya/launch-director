// An example film. Replace it with yours and keep the same shape.
// The film is one function, draw(seconds): it draws that moment and remembers nothing between frames.
const FIRST_BEAT_S = 0.5; // measured from the track
const BEAT_S = 60 / 120;
const SCENES = [
  [0, 'Hello'],
  [8, 'One idea'],
  [16, 'The end'],
];

window.FILM = {
  title: 'Example film',
  width: 1920,
  height: 1080,
  seconds: 12.5,
  firstBeat: FIRST_BEAT_S,
  beat: BEAT_S,
  scenes: SCENES,
  // The changes being judged now, one line each: what to call it, and the beats to replay.
  // Empty when nothing is on trial.
  tries: [{ id: 'cut', name: 'A hard cut into "One idea."', from: 5, to: 12 }],
  music: makeDrums, // or 'music.mp3'
  ready(stage) {
    const canvas = Object.assign(document.createElement('canvas'), { width: 1920, height: 1080 });
    stage.append(canvas);
    return document.fonts.ready;
  },
  draw(seconds, stage) {
    const g = stage.firstChild.getContext('2d'),
      beat = Math.max(0, (seconds - FIRST_BEAT_S) / BEAT_S),
      [startsOn, words] = SCENES.findLast(([on]) => beat >= on),
      since = (beat - startsOn) * BEAT_S,
      isDark = startsOn === 8;
    // Before: the dark slides up over half a second. After, on trial: it cuts on the beat.
    const covered = isDark && !window.isTrying('cut') ? 1 - (1 - Math.min(1, since / 0.5)) ** 3 : 1,
      settled = 1 + 0.06 * (1 - Math.min(1, since / 0.25)) ** 3;
    g.fillStyle = '#fbf7f0';
    g.fillRect(0, 0, 1920, 1080);
    if (isDark) {
      g.fillStyle = '#1d1a2b';
      g.fillRect(0, 1080 * (1 - covered), 1920, 1080);
    }
    g.save();
    g.translate(960, 540 + 1080 * (1 - covered));
    g.scale(settled, settled);
    g.fillStyle = isDark ? '#fbf7f0' : '#1d1a2b';
    g.font = '600 180px Georgia, serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(`${words}.`, 0, 0);
    g.restore();
  },
};

// A drum on every beat, so the example needs no music file.
function makeDrums() {
  const sound = new OfflineAudioContext(2, 48000 * 12.5, 48000);
  for (let beat = 0; beat < 24; beat++) {
    const start = FIRST_BEAT_S + beat * BEAT_S,
      drum = sound.createOscillator(),
      loudness = sound.createGain();
    drum.frequency.setValueAtTime(beat % 8 ? 110 : 160, start);
    drum.frequency.exponentialRampToValueAtTime(45, start + 0.12);
    loudness.gain.setValueAtTime(beat % 8 ? 0.4 : 0.9, start);
    loudness.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
    drum.connect(loudness).connect(sound.destination);
    drum.start(start);
    drum.stop(start + 0.3);
  }
  return sound.startRendering();
}
