import {createScene} from './scene.js';
import {DoorController,STATES} from './controller.js';
import {readSensors,isPersonDetected} from './sensors.js';
import {buildSensorMatrix,calculateDetection,formatMatrix} from './linear-algebra.js';

const $=id=>document.getElementById(id);
const container=$('scene-container');
let distance=3.2,delay=2.5,readings=readSensors(distance),lastTime=0,elapsed=0;
const scene=createScene(container);$('scene-loading').remove();
const controller=new DoorController({delay,onState:updateState,onTarget:open=>{scene.door.target=open?1:0;},onEvent:addEvent,onCycle:value=>$('cycle-count').textContent=String(value).padStart(2,'0')});

function timeStamp(){const d=new Date();return [d.getHours(),d.getMinutes(),d.getSeconds()].map(v=>String(v).padStart(2,'0')).join(':')}
function addEvent(message){const log=$('event-log');const entry=document.createElement('div');entry.className='log-entry';const time=document.createElement('time');time.textContent=timeStamp();const dot=document.createElement('span');dot.className='log-dot';const p=document.createElement('p');p.textContent=message;entry.append(time,dot,p);log.prepend(entry);while(log.children.length>8)log.lastElementChild.remove();}
function updateState(state){$('door-state').textContent=state;$('state-pill').textContent=state===STATES.CLOSED?'STANDBY':state===STATES.EMERGENCY?'OVERRIDE':state==='OPEN'?'ACCESS CLEAR':state==='CLOSING'?'CLOSING':'ACTIVE';$('status-led').style.background=state===STATES.EMERGENCY?'var(--terra)':state===STATES.CLOSED?'var(--olive)':'var(--brass)';$('movement-status').textContent=state===STATES.OPENING?'OPENING':state===STATES.CLOSING?'CLOSING':state===STATES.OPEN||state===STATES.EMERGENCY?'HELD OPEN':'IDLE';$('emergencyBtn').classList.toggle('active',state===STATES.EMERGENCY);$('emergencyBtn').innerHTML=state===STATES.EMERGENCY?'<span>◇</span> Deactivate emergency mode':'<span>◇</span> Activate emergency mode';}
function updateReadings(){readings=readSensors(distance);const detected=isPersonDetected(readings);controller.setDetection(detected);$('distance-value').textContent=distance.toFixed(1);$('detection-status').textContent=detected?'PERSON DETECTED':'CLEAR';$('detection-status').style.color=detected?'var(--terra)':'var(--olive)';const matrix=buildSensorMatrix(readings);const formatted=formatMatrix(matrix);const result=calculateDetection(readings,2.0);$('matrix-column').innerHTML=formatted.map((r,i)=>`<span class="matrix-value value-${i+1}">${r[0]}</span>`).join('');$('calc-values').textContent=readings.map((v,i)=>`S${i+1} = ${v.toFixed(2)} m`).join(' · ');$('calc-comparisons').textContent=readings.map((v,i)=>`${v.toFixed(2)} ≤ 2.00? ${result.comparisons[i]?'Yes':'No'}`).join(' · ');$('calc-minimum').textContent=`Minimum = ${result.nearest.toFixed(2)} m`;$('calc-condition').textContent=`${result.nearest.toFixed(2)} ≤ 2.00 → ${result.detected?'TRUE':'FALSE'}`;$('calc-decision').textContent=result.detected?'PERSON DETECTED':'NO DETECTION';$('calc-decision').classList.toggle('detected',result.detected);document.querySelectorAll('.sensor-reading').forEach((el,i)=>el.textContent=`${readings[i].toFixed(2)} m`);document.querySelectorAll('.sensor-indicator').forEach((el,i)=>el.classList.toggle('detected',readings[i]<=2));}
function setDistance(value){distance=Math.max(.4,Math.min(6,Number(value)));$('distance-slider').value=distance;updateReadings();}
$('distance-slider').addEventListener('input',e=>setDistance(e.target.value));
$('approachBtn').addEventListener('click',()=>setDistance(Math.max(.4,distance-1.1)));
$('leaveBtn').addEventListener('click',()=>setDistance(Math.min(6,distance+1.1)));
$('delay-slider').addEventListener('input',e=>{delay=Number(e.target.value);controller.setDelay(delay);$('delay-value').textContent=delay.toFixed(1)});
$('manualOpen').addEventListener('click',()=>{if(controller.emergency)return;controller.manualOpen();});
$('manualClose').addEventListener('click',()=>{if(controller.emergency)return;controller.commandClose();});
$('emergencyBtn').addEventListener('click',()=>controller.setEmergency(!controller.emergency));
$('resetBtn').addEventListener('click',()=>{setDistance(3.2);delay=2.5;$('delay-slider').value=delay;$('delay-value').textContent=delay.toFixed(1);controller.setDelay(delay);controller.reset();scene.door.openAmount=0;scene.door.target=0;$('cycle-count').textContent='00';addEvent('All simulation values restored to defaults.');});
$('resetCamera').addEventListener('click',()=>scene.resetCamera());

function animate(now){requestAnimationFrame(animate);const delta=lastTime?Math.min((now-lastTime)/1000,.05):0;lastTime=now;elapsed+=delta;scene.render(delta,elapsed,distance);controller.update(delta,scene.door.openAmount);}
updateReadings();requestAnimationFrame(animate);
setInterval(()=>$('clock').textContent=timeStamp(),1000);$('clock').textContent=timeStamp();
window.addEventListener('beforeunload',()=>scene.dispose());
