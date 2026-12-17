let audio,
  muted = false;
function startAudio() {
  if (!audio) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    const ac = new A(),
      main = ac.createGain(),
      lp = ac.createBiquadFilter();
    main.gain.value = 0;
    lp.type = "lowpass";
    lp.connect(main).connect(ac.destination);
    const buf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate),
      samples = buf.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    function layer(noise) {
      const src = noise ? ac.createBufferSource() : ac.createOscillator(),
        filter = ac.createBiquadFilter(),
        gain = ac.createGain();
      if (noise) {
        src.buffer = buf;
        src.loop = true;
        filter.type = "bandpass";
        filter.Q.value = 0.62;
      } else {
        src.type = "sine";
        filter.frequency.value = 4500;
      }
      gain.gain.value = 0;
      src.connect(filter).connect(gain).connect(lp);
      src.start();
      return [noise ? filter.frequency : src.frequency, gain.gain];
    }
    audio = {
      ac,
      main,
      lp,
      layers: [layer(true), layer(true), layer(false), layer(false)],
    };
  }
  if (audio.ac.state === "suspended") audio.ac.resume().catch(() => {});
}
for (const evt of ["pointerdown", "keydown"])
  addEventListener(evt, startAudio, { passive: true });
let nextSound = 0;
function soundFrame() {
  if (!audio) return;
  const { ac, main, lp, layers } = audio,
    t = ac.currentTime;
  if (t < nextSound && run && !muted) return;
  nextSound = t + 0.05;
  const speed = clamp(spd / 105, 0, 1.5),
    rush = speed * speed * (1 + 0.6 * Math.exp(-Math.max(0, flightPosition.altitude - ground) / 22));
  main.gain.setTargetAtTime(run && !photo && !muted ? 0.37 : 0, t, 0.07);
  if (!run || photo || muted) return;
  const tune = (i, f, g) => {
    layers[i][0].setTargetAtTime(f, t, 0.09);
    layers[i][1].setTargetAtTime(g, t, 0.085);
  };
  lp.frequency.setTargetAtTime(fpv ? 1450 : 6900, t, 0.13);
  tune(0, 115 + motor * 235, 0.09 + motor * 0.64);
  tune(1, 560 + speed * 1600, 0.26 * rush + 0.06 * Math.abs(rollRate));
  tune(2, 112 + motor * 475, motor * 0.054);
  tune(3, 430 + motor * 1000, motor * 0.022);
}
addEventListener("keydown", (e) => {
  if (e.repeat || !$("finder").hidden) return;
  if (e.code === "KeyM") {
    muted = !muted;
    msg(muted ? "Ton aus" : "Ton an");
    setTimeout(() => msg(""), 1300);
  }
  if (e.code === "KeyH" && run) document.body.classList.toggle("clear");
  if (e.code === "KeyV") lookX = lookY = 0;
});
