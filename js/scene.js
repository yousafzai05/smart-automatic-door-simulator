import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createDoor,updateDoor} from './door.js';

export function createScene(container){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xd4cabb);scene.fog=new THREE.Fog(0xd4cabb,12,26);
  const camera=new THREE.PerspectiveCamera(42,container.clientWidth/container.clientHeight,.1,100);camera.position.set(7.2,5.1,9.2);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(container.clientWidth,container.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;container.appendChild(renderer.domElement);
  const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.3,0);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=5;controls.maxDistance=16;controls.maxPolarAngle=Math.PI*.48;
  scene.add(new THREE.HemisphereLight(0xf5eee1,0x827666,2.1));const key=new THREE.DirectionalLight(0xffe6c5,3.2);key.position.set(-4,8,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);const fill=new THREE.DirectionalLight(0xc5d0c3,1.2);fill.position.set(5,4,-5);scene.add(fill);
  const mat=(color,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,24),mat(0xb8aa96));floor.rotation.x=-Math.PI/2;floor.position.y=-.03;floor.receiveShadow=true;scene.add(floor);
  const backWall=new THREE.Mesh(new THREE.BoxGeometry(9,5,.3),mat(0xe3dbce));backWall.position.set(0,2.45,-2.4);backWall.receiveShadow=true;scene.add(backWall);
  const sideL=new THREE.Mesh(new THREE.BoxGeometry(.3,5,5),mat(0xd1c5b3));sideL.position.set(-4.5,2.45,0);scene.add(sideL);const sideR=sideL.clone();sideR.position.x=4.5;scene.add(sideR);
  const portalTrim=new THREE.Mesh(new THREE.BoxGeometry(4.2,.16,.38),mat(0x756e62,.35,.5));portalTrim.position.set(0,3.48,-.03);scene.add(portalTrim);
  for(let i=-3;i<=3;i++){const line=new THREE.Mesh(new THREE.BoxGeometry(.012,.005,7),mat(0x9c8d78));line.position.set(i*.55,.005,1.7);scene.add(line)}
  const door=createDoor(scene,THREE);door.group.position.z=-.15;
  // A simple articulated mannequin, deliberately geometric and easy to recognize.
  const person=new THREE.Group();scene.add(person);person.position.set(3.4,0,2.1);
  const skin=mat(0xb98b6b),cloth=mat(0xb96f4e),pants=mat(0x4d5149),shoe=mat(0x3c3932);
  const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.27,.68,5,10),cloth);torso.position.y=1.25;torso.castShadow=true;person.add(torso);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.19,18,14),skin);head.position.y=1.94;head.castShadow=true;person.add(head);
  const legGeo=new THREE.CapsuleGeometry(.105,.58,4,8);const legs=[];for(const x of [-.13,.13]){const leg=new THREE.Mesh(legGeo,pants);leg.position.set(x,.48,0);leg.castShadow=true;person.add(leg);legs.push(leg);const foot=new THREE.Mesh(new THREE.BoxGeometry(.18,.1,.32),shoe);foot.position.set(x,.12,.08);person.add(foot)}
  for(const x of [-.34,.34]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.55,4,8),skin);arm.position.set(x,1.28,0);arm.rotation.z=x<0?-.12:.12;person.add(arm)}
  // Sensor field is a translucent floor zone and a subtle set of beam markers.
  const field=new THREE.Mesh(new THREE.PlaneGeometry(3.7,3.8),new THREE.MeshBasicMaterial({color:0x68745b,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));field.rotation.x=-Math.PI/2;field.position.set(0,.015,1.45);scene.add(field);
  const beamMat=new THREE.MeshBasicMaterial({color:0x68745b,transparent:true,opacity:.42});for(const x of [-.95,0,.95]){const beam=new THREE.Mesh(new THREE.CylinderGeometry(.018,.035,2.7,12,1,true),beamMat);beam.position.set(x,1.75,.9);scene.add(beam)}
  const base=new THREE.Mesh(new THREE.BoxGeometry(4.4,.12,.42),mat(0x777064,.4,.45));base.position.set(0,.04,-.12);scene.add(base);
  const resize=()=>{const w=container.clientWidth,h=container.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};const observer=new ResizeObserver(resize);observer.observe(container);
  const defaultCamera={position:new THREE.Vector3(7.2,5.1,9.2),target:new THREE.Vector3(0,1.3,0)};
  function resetCamera(){camera.position.copy(defaultCamera.position);controls.target.copy(defaultCamera.target);controls.update()}
  function setPersonDistance(distance){person.position.x=THREE.MathUtils.mapLinear(distance,.4,6,1.05,4.8);person.position.z=2.1;person.rotation.y=-.2}
  function animatePerson(time,distance){const near=distance<=2;const stride=near?Math.sin(time*7)*.035:0;legs[0].rotation.x=stride;legs[1].rotation.x=-stride;}
  function render(delta,time,distance){updateDoor(door,delta);setPersonDistance(distance);animatePerson(time,distance);controls.update();renderer.render(scene,camera);}
  function dispose(){observer.disconnect();controls.dispose();renderer.dispose()}
  return {scene,camera,renderer,controls,door,person,render,resetCamera,dispose};
}
