(() => {
  const notes = { E: 41.203, A: 55, D: 73.416, G: 97.999 };
  const strings = Array.from(document.querySelectorAll("[data-note]"));
  const heard = new Set();
  let audio;
  function pluck(button) {
    audio ??= new AudioContext();
    audio.resume();
    const start = audio.currentTime;
    const frequency = notes[button.dataset.note];
    const envelope = audio.createGain();
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(.15, start + .009);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + 1.4);
    envelope.connect(audio.destination);
    for (const ratio of [1, 2, 3]) {
      const tone = audio.createOscillator();
      const level = audio.createGain();
      tone.frequency.value = frequency * ratio;
      level.gain.value = 1 / ratio;
      tone.connect(level).connect(envelope);
      tone.start(start);
      tone.stop(start + 1.45);
    }
    heard.add(button.dataset.note);
    if (heard.size === strings.length) document.getElementById("encore").hidden = false;
    button.classList.add("plucked");
    setTimeout(() => button.classList.remove("plucked"), 260);
  }
  strings.forEach(button => button.addEventListener("click", () => pluck(button)));
  document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || event.isComposing) return;
    const button = strings.find(item => item.dataset.note === event.key.toUpperCase());
    if (button) pluck(button);
  });
  window.addEventListener("pagehide", () => audio?.suspend());
})();
