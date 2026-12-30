const OPEN_DISTANCE = 1.55;
const PANEL_TRAVEL = 1.75;

export function createDoor(scene, THREE) {
  const group = new THREE.Group();
  scene.add(group);
  const glassMaterial = new THREE.MeshPhysicalMaterial({color:0x9aafa9,metalness:.18,roughness:.16,transmission:.12,transparent:true,opacity:.58,side:THREE.DoubleSide});
  const edgeMaterial = new THREE.MeshStandardMaterial({color:0x77766e,metalness:.72,roughness:.28});
  const left = new THREE.Group(); const right = new THREE.Group();
  const panelGeo = new THREE.BoxGeometry(1.5,2.75,.075);
  for (const [panel, x] of [[left,-.75],[right,.75]]) {
    const glass = new THREE.Mesh(panelGeo,glassMaterial); glass.position.set(x,1.55,0); panel.add(glass);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.52,.055,.095),edgeMaterial); trim.position.set(x,.18,0); panel.add(trim);
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(1.52,.045,.09),edgeMaterial); topTrim.position.set(x,2.92,0); panel.add(topTrim);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(.035,.55,.08),new THREE.MeshStandardMaterial({color:0xb08a52,metalness:.7,roughness:.25})); handle.position.set(x+(panel===left?.61:-.61),1.48,.07); panel.add(handle);
  }
  group.add(left,right);
  const frameMat = new THREE.MeshStandardMaterial({color:0x756e62,metalness:.55,roughness:.38});
  const beamGeo = new THREE.BoxGeometry(3.2,.16,.22);
  const beam = new THREE.Mesh(beamGeo,frameMat); beam.position.set(0,3.12,0); group.add(beam);
  for(const x of [-1.56,1.56]){const post=new THREE.Mesh(new THREE.BoxGeometry(.14,3.2,.22),frameMat);post.position.set(x,1.55,0);group.add(post)}
  const header = new THREE.Mesh(new THREE.BoxGeometry(3.05,.25,.25),new THREE.MeshStandardMaterial({color:0x3c3932,roughness:.55}));header.position.set(0,3.32,0);group.add(header);
  const sensorMat = new THREE.MeshStandardMaterial({color:0x68745b,emissive:0x28351f,emissiveIntensity:.6});
  for(const x of [-.95,0,.95]){const sensor=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.08,16),sensorMat);sensor.rotation.x=Math.PI/2;sensor.position.set(x,3.31,.15);group.add(sensor)}
  left.position.x = 0; right.position.x = 0;
  return {group,left,right,openAmount:0,target:0,openDistance:OPEN_DISTANCE,panelTravel:PANEL_TRAVEL};
}

export function setDoorTarget(door, open) { door.target = open ? 1 : 0; }
export function updateDoor(door, delta) {
  const speed = 1.55;
  const step = speed * Math.min(delta, .05);
  if (door.openAmount < door.target) door.openAmount = Math.min(door.target, door.openAmount + step);
  else if (door.openAmount > door.target) door.openAmount = Math.max(door.target, door.openAmount - step);
  const offset = door.openAmount * door.panelTravel;
  door.left.position.x = -offset;
  door.right.position.x = offset;
  return door.openAmount;
}
