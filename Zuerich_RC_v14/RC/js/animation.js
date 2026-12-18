var neckX=0, neckY=0;
var lookX = 0,
  lookY = 0,
  pan = 0,
  tilt = 0;
var elapsed = 0,
  camBlend = 0,
  pose,
  rollRate = 0,
  liftRate = 0,
  yawRate = 0;
const X = V.UNIT_X,
  Y = V.UNIT_Y,
  Z = V.UNIT_Z,
  Q = C.Quaternion;
function resetPose() {
  followReady = false;
  pose = Q.fromAxisAngle(Z, -heading * rad);
  rollRate = liftRate = yawRate = 0;
}
// Smooth the viewing direction in the local tangent frame. Aircraft attitude stays independent.
const trail = new V(),
  worldUp = new V(),
  horizon = new V(),
  camRight = new V(),
  aimAxis = new V(),
  trailTarget = new V();
var followReady = false,
  framePitch = 0,
  frameYaw = 0,
  boom = 4;
function follow(cam, center, enu, r, f, u, k, dt) {
  const nz = V.normalize(center, worldUp);
  const side = clamp(-yawRate * 0.075, -0.36, 0.36);
  V.multiplyByScalar(r, side, trailTarget);
  V.add(f, trailTarget, trailTarget);
  V.normalize(trailTarget, trailTarget);
  if (!followReady || !Number.isFinite(trail.x+horizon.x)) {
    V.clone(trailTarget, trail);
    V.clone(u, horizon);
    frameYaw = framePitch = 0;
    boom = 4;
    followReady = true;
  }
  const damping = 1 - Math.exp(-dt * (rolling ? 11 : 4.45));
  V.lerp(trail, trailTarget, damping, trail);
  if (V.dot(trail, f) < 0.52) V.lerp(trail, f, 0.6, trail);
  V.normalize(trail, trail);
  // Parallel transport preserves a continuous horizon through vertical manoeuvres.
  V.cross(trail, horizon, camRight);
  if (V.magnitudeSquared(camRight) < 0.00001) V.clone(r, camRight);
  V.normalize(camRight, camRight);
  V.cross(camRight, trail, horizon);
  const level = V.dot(nz, horizon),
    tiltError = V.dot(nz, camRight);
  const rollTarget = clamp(bank * 0.38 - rollRate * 0.055, -0.29, 0.29);
  const theta =
    (Math.atan2(tiltError, level) - rollTarget) *
    (1 - Math.exp(-dt * 3.6)) *
    clamp((0.97 - Math.abs(V.dot(trail, nz))) * 3, 0, 1);
  V.multiplyByScalar(horizon, Math.cos(theta), horizon);
  V.multiplyByScalar(camRight, Math.sin(theta), aimAxis);
  V.add(horizon, aimAxis, horizon);
  V.cross(trail, horizon, camRight);
  const ease = 1 - Math.exp(-dt * 6);
  frameYaw +=
    (clamp(V.dot(f, camRight) * 0.31 + drift * 0.047, -0.135, 0.135) -
      frameYaw) *
    ease;
  framePitch +=
    (clamp(V.dot(f, horizon) * 0.25, -0.11, 0.11) - framePitch) * ease;
  boom +=
    ((3.72 + 0.46 * k + 0.17 * Math.abs(drift))*cfg.follow*.01 - boom) *
    (1 - Math.exp(-dt * 3.3));
  V.multiplyByScalar(trail, -boom, cam.position);
  V.multiplyByScalar(horizon, boom * (rolling ? 0.215 : 0.259), aimAxis);
  V.add(cam.position, aimAxis, cam.position);
  V.add(cam.position, center, cam.position);
  V.multiplyByScalar(
    horizon,
    (rolling ? -0.157 : -0.171) + framePitch,
    cam.direction,
  );
  V.multiplyByScalar(camRight, frameYaw, aimAxis);
  V.add(cam.direction, aimAxis, cam.direction);
  V.add(cam.direction, trail, cam.direction);
  V.normalize(cam.direction, cam.direction);
  V.cross(cam.direction, horizon, cam.right);
  V.normalize(cam.right, cam.right);
  V.cross(cam.right, cam.direction, cam.up);
}

resetPose();
const rotation = new C.Matrix3(),
  basis = [new V(), new V(), new V()],
  deltaQ = new Q();
function axes() {
  C.Matrix3.fromQuaternion(pose, rotation);
  for (let i = 0; i < 3; i++) C.Matrix3.getColumn(rotation, i, basis[i]);
  return basis;
}
function rotate(axis, angle, global = false) {
  let q = Q.fromAxisAngle(axis, angle, deltaQ);
  Q.normalize(
    global ? Q.multiply(q, pose, pose) : Q.multiply(pose, q, pose),
    pose,
  );
}
const pool = Array.from({ length: 72 }, () => new V()),
  enuScratch = new M(),
  modelScratch = new M(),
  matScratch = new C.Matrix3();
const seatEye = new V(-0.361 * jetSize, 0, 0.111 * jetSize);
var used = 0;
function vec() {
  return pool[used++];
}
function animate(dt) {
  used = 0;
  elapsed += dt;
  if(run&&!inspect&&activeView!==cfg.view)setViewMode(cfg.view);
  const k = clamp((spd - 22) / 136, 0, 1);
  const fov = (fpv ? cfg.fov+8*k : 67 + 21 * k) * rad;
  s.camera.frustum.fov +=
    (fov - s.camera.frustum.fov) * (1 - Math.exp(-4 * dt));
  camBlend += ((fpv ? 1 : 0) - camBlend) * (1 - Math.exp(-(13-cfg.damping)*dt));
  const center = V.fromDegrees(
      lon,
      lat,
      flightPosition.altitude + 0.004 * Math.sin(elapsed * 2.1),
      undefined,
      vec(),
    ),
    enu = C.Transforms.eastNorthUpToFixedFrame(center, undefined, enuScratch);
  axes();
  const r = M.multiplyByPointAsVector(enu, basis[0], vec()),
    f = M.multiplyByPointAsVector(enu, basis[1], vec()),
    u = M.multiplyByPointAsVector(enu, basis[2], vec());
  const mix = (a, b, t) =>
    V.add(
      V.multiplyByScalar(a, Math.cos(t), vec()),
      V.multiplyByScalar(b, Math.sin(t), vec()),
      vec(),
    );
  if (plane) {
    plane.show = true;
    const mat = matScratch;
    [V.negate(f, vec()), mix(r, u, bank), mix(u, r, -bank)].forEach((a, i) =>
      C.Matrix3.setColumn(mat, i, a, mat),
    );
    M.fromRotationTranslation(mat, center, modelScratch);
    plane.modelMatrix = airframePose(modelScratch);
  }
  const cam = s.camera;
  sceneryFrame(center);
  follow(cam, center, enu, r, f, u, k, dt);
  const chasePosition=V.clone(cam.position,vec()),chaseUp=V.clone(cam.up,vec()),chaseDirection=V.clone(cam.direction,vec());
  cam.frustum.near = fpv ? 0.002 : 0.08;
  wingMix+=((activeView===3?1:0)-wingMix)*(1-Math.exp(-dt*(13-cfg.damping)));
  if(wingMix>.001&&plane){
    const anchor=V.fromElements(.31,.81*hullScale,.14,vec());
    M.multiplyByPoint(modelScratch,anchor,anchor);
    V.lerp(cam.position,anchor,wingMix,cam.position);
    const wingAim=mix(f,r,-.57);
    V.normalize(V.lerp(cam.direction,wingAim,wingMix,cam.direction),cam.direction);
    V.normalize(V.cross(cam.direction,cam.up,cam.right),cam.right);
    V.cross(cam.right,cam.direction,cam.up);
  }
  if (camBlend>.001 && plane) {
    pan += (lookX - pan) * (1 - Math.exp(-14 * dt));
    tilt += (lookY - tilt) * (1 - Math.exp(-14 * dt));
    const top = mix(u, r, -bank),
      side = mix(r, u, bank);
    const seat=V.clone(seatEye,vec());seat.x+=cfg.eyeX*.01;seat.z+=cfg.eyeZ*.01;
    M.multiplyByPoint(modelScratch, seat, cam.position);
    const force=cfg.comfort?0:cfg.motion*.01, ease=1-Math.exp(-dt*6);
    neckX+=(clamp(-yawRate*.043-rollRate*.009-drift*.021,-.07,.07)-neckX)*ease;
    neckY+=(clamp(-liftRate*.03,-.05,.05)-neckY)*ease;
    const shake=force*k*(.0008+.0012*Math.exp(-Math.max(0,flightPosition.altitude-ground)/25))*(Math.sin(elapsed*53)+.43*Math.sin(elapsed*89));
    V.add(cam.position,V.multiplyByScalar(side,force*neckX*.21,vec()),cam.position);
    V.add(cam.position,V.multiplyByScalar(top,force*neckY*.18+shake*.22,vec()),cam.position);
    const aim = mix(f, side, pan+force*neckX), nod=tilt+force*neckY+shake;
    V.clone(mix(aim, top, nod - 0.086), cam.direction);
    V.clone(mix(top, aim, 0.086 - nod), cam.up);
    const blend=camBlend*camBlend*(3-2*camBlend);
    V.lerp(chasePosition,cam.position,blend,cam.position);
    V.normalize(V.lerp(chaseDirection,cam.direction,blend,cam.direction),cam.direction);
    V.lerp(chaseUp,cam.up,blend,cam.up);
    V.cross(cam.direction,cam.up,cam.right);
    if(V.magnitudeSquared(cam.right)<1e-6)V.clone(r,cam.right);
    V.normalize(cam.right,cam.right);
    V.cross(cam.right,cam.direction,cam.up);
  }
  apronFrame(dt,cam,center,r,f,u);
  waterStep(dt, center);
  roofsFrame();
  updateBlocks(center, dt);
  burner();
  updateSky(dt);
  lightFrame();
}
