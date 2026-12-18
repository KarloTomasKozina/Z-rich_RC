async function start() {
  if (location.protocol === "file:")
    throw Error(
      "ZIP vollständig entpacken. Unter Windows Start.exe öffnen, auf dem Mac Start.command. Alternativ im Ordner python -m http.server 8080 --bind 127.0.0.1 starten und http://127.0.0.1:8080 aufrufen.",
    );
  const ui = await fetch("ui.html");
  if (!ui.ok) throw Error("UI unavailable");
  document.body.innerHTML = await ui.text();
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
    "js/forest","js/scenery",
    "js/pacing",
    "js/apron", "js/flight",
    "js/controls",
    "js/meter", "js/hangar", "js/menu", "js/instruments",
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
  requestAnimationFrame(present);
}
start().catch(e=>{
  const retry=document.createElement("button");
  retry.textContent="Retry";
  retry.onclick=()=>location.reload();
  document.body.replaceChildren(document.createTextNode(e.message+" "),retry);
});
