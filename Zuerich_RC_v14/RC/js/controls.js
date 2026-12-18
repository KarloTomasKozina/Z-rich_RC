$("go").onclick = () => {if(!run)play(true)};
$("pause").onclick = () => {
  if ($("finder").hidden) play(!run);
};
let activeView=1,wingMix=0,orbitTilt=0,orbitPitch=0
const viewLabels=['Cockpit','Chase','Orbit','Wing']
function setViewMode(id,persist=false){
 activeView=id
 fpv=id===0
 targetGlance=id===2?1.16:0
 orbitTilt=lookX=lookY=0
 $("cam").textContent=viewLabels[id]
 document.body.classList.toggle('cabin',fpv)
 if(persist){cfg.view=id;save()}
}
$("cam").onclick=()=>setViewMode((activeView+1)%4,true);
onkeydown = (e) => {
  if (!$("finder").hidden) {
    if (e.code === "Escape") $("close").click();
    return;
  }
  if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
  keys[e.code] = 1;
  if (e.repeat) return;
  if (e.code === "KeyF") trick();
  if (e.code === "KeyL") {
    bank = 0;
    resetPose();
  }
  if (e.code === "KeyP") $("pause").click();
  if (e.code === "KeyN") warp(spot);
  if (e.code === "KeyC") setViewMode(fpv?1:0,true);
  if(/^Digit[1-4]$/.test(e.code))setViewMode(+e.code.slice(-1)-1,true);
};
onkeyup = (e) => (keys[e.code] = 0);
onblur = () => {if(run)play(false);keys={};x=y=0};
document.addEventListener("visibilitychange",()=>{if(document.hidden&&run)play(false)});
let stick = $("stick");
stick.onpointerdown = (e) => {
  stick.setPointerCapture(e.pointerId);
  move(e);
};
function move(e) {
  if (!stick.hasPointerCapture(e.pointerId)) return;
  let r = stick.getBoundingClientRect();
  x = clamp((e.clientX - r.left - 62) / 42, -1, 1);
  y = clamp((r.top + 62 - e.clientY) / 42, -1, 1);
  $("dot").style.transform = "translate(" + x * 40 + "px," + -y * 40 + "px)";
}
stick.onpointermove = move;
stick.onlostpointercapture = () => {
  x = y = 0;
  $("dot").style.transform = "";
};
for (let i of ["plus", "minus", "rollR", "rollL", "leftSlip", "rightSlip"]) {
  $(i).onpointerdown = (e) => {
    $(i).setPointerCapture(e.pointerId);
    keys[i] = 1;
  };
  $(i).onlostpointercapture = () => (keys[i] = 0);
}
function list(L) {
  $("list").replaceChildren();
  for (let o of L) {
    let b = document.createElement("button");
    b.textContent = o[0]+(o===apronSpot?" · Ground start":" · Air start");
    b.onclick = () => warp(o);
    $("list").append(b);
  }
}
$("search").onclick = () => {
  play(false);
  $("card").hidden = true;
  $("finder").hidden = false;
  list(spots);
  $("q").focus();
};
$("close").onclick = () => {
  $("finder").hidden = true;
  play(false);
};
$("form").onsubmit = async (e) => {
  e.preventDefault();
  $("list").textContent = "Suche …";
  try {
    let a = await (
      await fetch(
        "https://api3.geo.admin.ch/rest/services/api/SearchServer?type=locations&limit=30&searchText=" +
          encodeURIComponent($("q").value),
      )
    ).json();
    let L = a.results
      .map(({ attrs: r }) => [r.label.replace(/<[^>]+>/g, ""), +r.lon, +r.lat])
      .filter(
        ([, x, y]) => x >= 8.33 && x <= 9.02 && y >= 47.14 && y <= 47.715,
      );
    list(L);
    if (!L.length) $("list").textContent = "Kein Treffer im Fluggebiet";
  } catch {
    $("list").textContent = "Suche nicht erreichbar";
  }
};
$("cobra").onclick = trick;
addEventListener("pointermove", (e) => {
  if (!drawer.hidden || !fpv || !run || e.pointerType !== "mouse") return;
  if(document.pointerLockElement===s.canvas){
    lookX=clamp(lookX+e.movementX*.00004*cfg.mouse,-2.45,2.45)
    lookY=clamp(lookY-e.movementY*.00004*cfg.mouse*(cfg.invert?-1:1),-.95,1)
    return
  }
  lookX = clamp((e.clientX / innerWidth - 0.5) * .038 * cfg.mouse, -1.8, 1.8);
  lookY = clamp((0.5 - e.clientY / innerHeight) * .016 * cfg.mouse * (cfg.invert?-1:1), -0.75, 0.8);
});

function setPhoto(on) {
  if (photo === on) return;
  photo = on;
  if (photo) prevScale = v.resolutionScale;
  v.resolutionScale = photo ? nativeScale() : prevScale;
  document.body.classList.toggle("photo", photo);
  dirty = true;
  wake();
}

