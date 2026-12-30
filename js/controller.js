export const STATES = Object.freeze({CLOSED:'CLOSED',DETECTED:'PERSON DETECTED',OPENING:'OPENING',OPEN:'OPEN',CLOSING:'CLOSING',EMERGENCY:'EMERGENCY MODE'});

export class DoorController {
  constructor({onState,onTarget,onEvent,onCycle,delay=2.5}) {
    this.state=STATES.CLOSED; this.detected=false; this.emergency=false; this.manual=false;
    this.delay=delay; this.closeTimer=0; this.openingCycles=0; this.onState=onState; this.onTarget=onTarget; this.onEvent=onEvent; this.onCycle=onCycle;
    this.setState(STATES.CLOSED,'Controller ready. Door is closed.');
  }
  setState(state,message) { if(this.state!==state){this.state=state;this.onState?.(state)} if(message)this.onEvent?.(message); }
  setDelay(value){this.delay=value;}
  setDetection(detected){
    this.detected=detected;
    if(this.emergency)return;
    if(detected){
      this.closeTimer=0;
      if(this.state===STATES.CLOSING||this.state===STATES.CLOSED){this.setState(STATES.DETECTED,'Person detected inside the sensor zone.');this.commandOpen();}
      else if(this.state===STATES.OPEN){this.setState(STATES.OPEN,'Person remains in detection zone.');}
    } else if(!this.manual && this.state===STATES.OPEN){this.closeTimer=this.delay;this.setState(STATES.OPEN,`Person left. Closing delay started (${this.delay.toFixed(1)} s).`);}
  }
  commandOpen(manual=false){if(this.emergency)return;this.manual=manual;this.closeTimer=0;this.onTarget?.(true);if(this.state!==STATES.OPENING&&this.state!==STATES.OPEN){this.setState(STATES.OPENING,'Door opening.');}}
  commandClose(){if(this.emergency)return;this.manual=true;this.closeTimer=0;if(this.detected){this.manual=false;this.commandOpen();return;}this.onTarget?.(false);if(this.state!==STATES.CLOSED&&this.state!==STATES.CLOSING)this.setState(STATES.CLOSING,'Manual close command received.');}
  manualOpen(){if(this.emergency)return;this.commandOpen(true);}
  setEmergency(active){this.emergency=active;this.manual=false;this.closeTimer=0;if(active){this.detected=false;this.onTarget?.(true);this.setState(STATES.EMERGENCY,'Emergency mode activated. Door held open.');}else{this.manual=false;this.setState(STATES.OPENING,'Emergency mode deactivated. Door remains open.');if(this.detected)this.commandOpen();else this.closeTimer=this.delay;}}
  update(delta,openAmount){
    if(this.emergency)return;
    if(this.detected&&this.state===STATES.CLOSING){this.commandOpen();return;}
    if(this.state===STATES.OPENING&&openAmount>=.999){this.setState(STATES.OPEN,'Door fully open.');this.openingCycles++;this.onCycle?.(this.openingCycles);if(!this.detected&&!this.manual)this.closeTimer=this.delay;}
    if(this.state===STATES.OPEN&&!this.detected&&!this.manual){this.closeTimer-=delta;if(this.closeTimer<=0){this.onTarget?.(false);this.setState(STATES.CLOSING,'Closing delay elapsed. Door closing.');}}
    if(this.state===STATES.CLOSING&&openAmount<=.001){this.manual=false;this.setState(STATES.CLOSED,'Door fully closed.');}
    if(this.state===STATES.CLOSING&&this.detected)this.commandOpen();
  }
  reset(){this.emergency=false;this.detected=false;this.manual=false;this.closeTimer=0;this.openingCycles=0;this.onTarget?.(false);this.setState(STATES.CLOSED,'Simulation reset. Door closed.');this.onCycle?.(0);}
}
