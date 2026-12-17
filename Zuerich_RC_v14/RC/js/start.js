async function start() {
  if (location.protocol === "file:")
    throw Error(
      "ZIP vollständig entpacken. Unter Windows Start.exe öffnen, auf dem Mac Start.command. Alternativ im Ordner python -m http.server 8080 --bind 127.0.0.1 starten und http://127.0.0.1:8080 aufrufen.",
    );
  document.body.innerHTML = await (await fetch("ui.html")).text();
  window.CESIUM_BASE_URL = "vendor/Cesium/";
  const files = [
    "vendor/Cesium/Cesium",
    "js/core",
    "js/aircraft",
    "js/ground",
    "js/water",
    "js/roofs",
    "js/maps",
    "js/sky",
    "js/blocks",
    "js/animation",
    "js/physics",
    "js/effects",
    "js/setup",
    "js/weather",
    "js/scenery",
    "js/pacing",
    "js/flight",
    "js/controls",
    "js/meter", "js/hangar",
  ];
  await Promise.all(
    files.map((file) => {
      return new Promise((ok, fail) => {
        let el = document.createElement("script");
        el.async = false;
        el.src = file + ".js";
        el.onload = ok;
        el.onerror = () => fail(Error(file + " fehlt"));
        document.body.append(el);
      });
    }),
  );
}
start().catch((e) => (document.body.innerText = e.message));
