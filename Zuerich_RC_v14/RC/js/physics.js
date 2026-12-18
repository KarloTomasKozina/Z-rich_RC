const stallAxis = new V();
var throttle = 0.25,
  motor = 0.25,
  velocity = new V(),
  stalled = false,
  impact = false,
  vertical = 0,
  rolling = false,
  cobra = 0,
  drift = 0,
  slipCam = 0;
function launch() {
  accumulator=0;
  throttle = motor = 0.25;
  if(impact)msg("");
  damage.fill(0);impactSpeed=0;crashPhase="Flug";crashAge=0;
  stalled = impact = false;
  rolling = spot===apronSpot;
  gearTarget=gear=rolling?1:0;
  spd = rolling?0:46;
  if(rolling){
    throttle=motor=.04;
    flightPosition.altitude=ground+.34;
    gearTarget=gear=1;
  }
  cobra = drift = slipCam = vertical = 0;
  velocity = V.multiplyByScalar(axes()[1], spd, new V());
  $("go").textContent = "Fliegen →";
}
function trick() {
  if (run && !rolling && !cobra && spd > 18) {
    cobra = 0.001;
    liftRate = 0;
  }
}
function pilot(dt, K) {
  const smooth = 1 - Math.exp(-11 * dt);
  const roll = clamp(
    K("ArrowRight") - K("ArrowLeft") + K("rollR") - K("rollL"),
    -1,
    1,
  );
  const steer = clamp(x + K("KeyD") - K("KeyA"), -1, 1);
  const lift = clamp(y + K("ArrowUp") - K("ArrowDown"), -1, 1);
  const control = clamp(spd / 23, 0.07, 1)*cfg.gain*.01;
  drift +=
    (clamp(K("KeyE") - K("KeyQ") + K("rightSlip") - K("leftSlip"), -1, 1) -
      drift) *
    smooth;
  rollRate += (roll * 3.6 * control - rollRate) * smooth;
  liftRate += ((cobra ? 0 : lift * (cfg.pitchInvert?-1.44:1.44) * control) - liftRate) * smooth;
  yawRate += ((steer * (rolling ? 0.85 : 0.91) + drift * 0.48) * control - yawRate) * smooth;
  bank += ((rolling ? 0 : -steer * 0.49) - bank) * smooth;
  if (!rolling) {
    rotate(Y, rollRate * dt);
    if (cobra) {
      const next = Math.min(2.15, cobra + dt),
        angle = (t) => 1.92 * Math.sin((Math.PI * t) / 2.15) ** 2;
      rotate(X, angle(next) - angle(cobra));
      cobra = next >= 2.15 ? 0 : next;
    } else rotate(X, liftRate * dt);
  }
  const turn = rolling || cobra ? 0 : -axes()[0].z * 9.81 / Math.max(22, spd);
  rotate(Z, -(yawRate + turn) * dt, true);
  const [r, f, u] = axes();
  heading = (Math.atan2(f.x, f.y) / rad + 360) % 360;
  throttle = clamp(
    throttle + dt * 0.95 * (K("KeyW") + K("plus") - K("KeyS") - K("minus")),
    0,
    1,
  );
  if (K("KeyX")) throttle = 0;
  motor += (throttle - motor) * (1 - Math.exp(-3 * dt));
  if (rolling) {
    spd = Math.max(
      0,
      spd + dt * (motor * 31 - 1.7 - 0.0019 * spd * spd - 12 * K("KeyB")),
    );
    V.multiplyByScalar(f, spd, velocity);
    vertical = 0;
    if (spd > 21 && lift > 0.2) {
      rolling = false;
      velocity.z = 3;
      flightPosition.altitude += 0.25;
      rotate(X, 0.12);
    }
  } else {
    const air = V.dot(f, velocity),
      side = V.dot(r, velocity),
      cross = V.dot(u, velocity);
    const aoa = Math.atan2(-cross, Math.max(0.01, air)),
      alpha = Math.abs(aoa);
    const flow =
      clamp((air - 4) / 14, 0, 1) * clamp((0.87 - alpha) / 0.53, 0, 1);
    stalled = flow < 0.48;
    const drag =
      0.0014 * spd +
      0.029 +
      0.11 * Math.abs(drift) +
      0.08 * Math.abs(yawRate) +
      (cobra ? 0.48 : stalled ? 0.17 : 0) +
      0.65 * K("KeyB");
    const thrust = (27 + 16 * motor * motor) * motor * (cobra ? 0.25 : 1);
    const liftForce =
      flow *
      clamp(
        9.81 * Math.min(1, (spd / 35) ** 2) -
          cross * 4.6 +
          liftRate * air * 0.55,
        -62,
        80,
      );
    const slip =
      -side * (0.45 + flow * 7.5);
    const verticalForce = liftForce + (!cobra && stalled ? -cross * 0.35 : 0);
    velocity.x +=
      dt *
      (f.x * thrust + u.x * verticalForce + r.x * slip - velocity.x * drag);
    velocity.y +=
      dt *
      (f.y * thrust + u.y * verticalForce + r.y * slip - velocity.y * drag);
    velocity.z +=
      dt *
      (f.z * thrust +
        u.z * verticalForce +
        r.z * slip -
        velocity.z * drag -
        9.81);
    if (stalled && !cobra) {
      const t = V.cross(f, velocity, stallAxis);
      if (V.magnitudeSquared(t) > 0.001)
        rotate(V.normalize(t, t), dt * (1 - flow) * 1.45, true);
    }
    spd = V.magnitude(velocity);
    vertical = velocity.z;
  }
  lon += (velocity.x * dt) / (111320 * Math.cos(lat * rad));
  lat += (velocity.y * dt) / 111150;
  flightPosition.altitude += vertical * dt;
}
function contact(z, dt) {
  const change = z - ground;
  ground = z;
  if (!run) return;
  if (rolling && change < -Math.max(0.6, spd * dt * 0.3)) rolling = false;
  if (rolling || flightPosition.altitude <= z + .14 + .2*gear) {
    if (
      (rolling && change < Math.max(0.4, spd * dt * 0.26)) ||
      (!rolling &&
        change < 1 &&
        Math.abs(vertical) < 4.6 &&
        spd < 43 &&
        axes()[2].z > 0.82 &&
        !cobra)
    ) {
      if (!rolling) {
        resetPose();
        bank = 0;
        stalled = false;
        rolling = true;
        vertical = 0;
      }
      flightPosition.altitude = z + .14 + .2*gear;
    } else {
      crash("Rumpf","Bodenkontakt");
    }
  }
}
const damage=new Uint8Array(5);
let crashPhase='Flug',crashAge=0;
function crash(part,kind){
 if(impact)return;
 impact=true;crashPhase='Aufprall';impactSpeed=spd;crashAge=0;
 const index=Math.max(0,probes.findIndex(p=>p[3]===part));
 damage[index]=Math.min(100,Math.round(20+spd*1.8));
 damage[0]=Math.max(damage[0],Math.min(100,Math.round(spd*.85)));
 V.multiplyByScalar(velocity,-.08,velocity);spd=V.magnitude(velocity);
 motor=throttle=0;rolling=stalled=false;cobra=0;
 play(false);soundFrame();
 $('place').textContent=kind+' · '+Math.round(impactSpeed*3.6)+' km/h';
 $('go').textContent='Neu starten →';
 $('notice').textContent=part+' · '+damage[index]+' % Schaden'
}
function settle(dt){
 if(crashPhase!=='Aufprall')return;
 crashAge+=dt;
 const f=Math.exp(-crashAge*7);
 const travel=(1-Math.exp(-dt*9))/9;
 lon+=velocity.x*travel/(111320*Math.cos(lat*rad));lat+=velocity.y*travel/111150;
 flightPosition.altitude+=Math.max(0,velocity.z)*travel;
 rotate(Y,(damage[2]-damage[3])*.013*f*dt);
 rotate(X,(damage[4]-damage[1]-damage[0]*.25)*.012*f*dt);
 V.multiplyByScalar(velocity,Math.exp(-dt*9),velocity);spd=V.magnitude(velocity);vertical=velocity.z;
 if(crashAge>.7){crashPhase='Stillstand';vertical=spd=0;V.clone(V.ZERO,velocity)}
}
