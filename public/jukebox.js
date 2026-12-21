(() => {
  // Three original loops. Each group of eight steps is one bar of eighth notes.
  const tracks = [
    {
      title: "Dial-Up", bpm: 104, bass: [38, 43, 36, 41, 38, 43, 36, 33],
      melody: [
        [69, 0, 72, 76, 0, 72, 69, 67], [71, 0, 0, 69, 67, 0, 64, 62],
        [64, 67, 0, 71, 0, 72, 0, 67], [69, 0, 67, 0, 64, 0, 0, 0],
        [69, 72, 76, 0, 79, 76, 74, 72], [71, 0, 67, 0, 69, 0, 0, 67],
        [64, 0, 62, 64, 0, 67, 69, 71], [72, 0, 0, 69, 0, 64, 0, 0]
      ]
    },
    {
      title: "Bass.exe", bpm: 119, bass: [40, 40, 45, 43],
      melody: [
        [0, 64, 0, 67, 0, 69, 0, 71], [0, 0, 76, 0, 74, 71, 67, 0],
        [0, 64, 69, 0, 72, 0, 76, 0], [79, 0, 74, 71, 0, 67, 0, 0]
      ]
    },
    {
      title: "Night Bus", bpm: 81, bass: [35, 40, 33, 38],
      melody: [
        [66, 0, 0, 62, 0, 66, 69, 0], [68, 0, 71, 0, 0, 64, 0, 0],
        [64, 0, 0, 61, 0, 64, 68, 0], [69, 0, 66, 0, 62, 0, 64, 0]
      ]
    }
  ];
  const $ = id => document.getElementById(id);
  const play = $("play");
  const player = $("player");
  let context, volume, source, timer;
  let position = 0;
  let started = 0;
  let current = 0;

  // Render on demand. No audio files, streaming or sound on page load.
  function render(track) {
    const rate = 22050;
    const step = 30 / track.bpm;
    const buffer = context.createBuffer(1, Math.round(rate * step * track.bass.length * 8), rate);
    const samples = buffer.getChannelData(0);
    function note(tick, pitch, voice) {
      const frequency = 440 * 2 ** ((pitch - 69) / 12);
      const start = Math.round(rate * tick * step);
      const duration = step * (voice === "lead" ? 1.9 : 1.25);
      for (let i = 0; i < duration * rate; i++) {
        const t = i / rate;
        const phase = 2 * Math.PI * frequency * t;
        const envelope = Math.min(1, t * 200) * (1 - t / duration) ** 2;
        let wave;
        if (voice === "bass") wave = .43 * Math.sin(phase) + .13 * Math.sin(phase * 2);
        if (voice === "lead") wave = .14 * (Math.sin(phase) + .28 * Math.sin(phase * 3) + .08 * Math.sin(phase * 5));
        if (voice === "kick") wave = .24 * Math.exp(-18 * t) * Math.sin(phase + 8 * (1 - Math.exp(-44 * t)));
        if (voice === "hat") wave = .085 * Math.exp(-49 * t) * (Math.random() * 2 - 1);
        samples[(start + i) % samples.length] += envelope * wave;
      }
    }
    track.bass.forEach((root, bar) => {
      const bass = [0, null, 12, 7, null, 0, 10, null];
      track.melody[bar].forEach((pitch, i) => {
        const tick = bar * 8 + i;
        if (pitch) note(tick, pitch, "lead");
        if (bass[i] !== null) note(tick, root + bass[i], "bass");
        if (!(i % 4)) note(tick, 35, "kick");
        if (i % 2) note(tick, 0, "hat");
      });
    });
    return buffer;
  }

  function offset() {
    return source ? (context.currentTime - started) % source.buffer.duration : position;
  }
  function update() {
    $("elapsed").textContent = "00:" + String(Math.floor(offset())).padStart(2, "0");
    const label = "0" + (current + 1) + ". " + tracks[current].title;
    if ($("track").textContent !== label) $("track").textContent = label;
    player.classList.toggle("playing", !!source);
    play.title = source ? "Pause" : "Play";
    play.setAttribute("aria-label", play.title);
  }
  function start() {
    if (!context) {
      context = new AudioContext();
      volume = context.createGain();
      volume.gain.value = $("volume").value / 100;
      volume.connect(context.destination);
    }
    context.resume();
    source = context.createBufferSource();
    source.buffer = render(tracks[current]);
    source.loop = true;
    source.connect(volume);
    started = context.currentTime - position;
    source.start(0, position);
    update();
    timer = setInterval(update, 250);
  }
  function stop(pause = false) {
    position = pause ? offset() : 0;
    source?.stop();
    source?.disconnect();
    source = null;
    clearInterval(timer);
    update();
  }
  function skip(delta) {
    const playing = !!source;
    current = (current + delta + tracks.length) % tracks.length;
    stop();
    if (playing) start();
  }
  play.addEventListener("click", () => source ? stop(true) : start());
  $("stop").addEventListener("click", () => stop());
  $("previous").addEventListener("click", () => skip(-1));
  $("next").addEventListener("click", () => skip(1));
  $("volume").addEventListener("input", event => {
    if (volume) volume.gain.setTargetAtTime(event.target.value / 100, context.currentTime, .015);
  });
  for (const height of [5, 9, 14, 8, 17, 11, 6, 9, 12, 14, 8, 11, 6, 9, 6]) {
    const bar = document.createElement("i");
    bar.style.height = height + "px";
    bar.style.animationDelay = -Math.random() + "s";
    document.querySelector(".equalizer").append(bar);
  }
  document.querySelectorAll("[data-song]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => {
      stop();
      current = Number(button.dataset.song);
      start();
    });
  });
  window.addEventListener("pagehide", () => stop());
})();
