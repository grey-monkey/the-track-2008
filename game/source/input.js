import {clamp} from './world.js';
export class Gestures{
 constructor(actions){this.actions=actions;this.state={steer:0,crouch:false,push:false,brake:false,manual:false};this.pointer=null;this.secondary=null;this.pushUntil=0;}
 down(id,x,y,t){if(this.pointer){if(this.secondary==null){this.secondary=id;if(this.pointer.stroke){this.pointer.x=this.pointer.lastX;this.pointer.y=this.pointer.lastY;this.pointer.stroke=false;}this.pointer.suppressPop=true;this.state.crouch=false;this.state.manual=true;}return;}this.pointer={id,x,y,lastX:x,lastY:y,lastMove:t,t,moved:0,suppressPop:false,stroke:false,trail:[{x,y,t}]};}
 move(id,x,y,t){const p=this.pointer;if(!p||id!==p.id)return;const dx=x-p.x,dy=y-p.y,elapsed=Math.max(1,t-p.t);p.moved=Math.max(p.moved,Math.hypot(dx,dy));
  // Free skating (Build 187): a flick counts from any moment of a drag, so one
  // thumb can steer at a ledge, or rest, and pop. Letting go of the rope still needs a fresh flick.
  p.trail.push({x,y,t});while(p.trail.length>2&&t-p.trail[1].t>=140)p.trail.shift();
  const q=p.trail[0],qx=x-q.x,qy=y-q.y,fresh=dy<-42&&-dy/elapsed>.30&&Math.abs(dy)>Math.abs(dx)*.65;
  const quick=!fresh&&!this.actions.isHolding()&&dy<-20&&qy<-42&&-qy/Math.max(1,Math.min(140,t-q.t))>.30&&Math.abs(qy)>Math.abs(qx)*.65,across=quick?qx:dx;
  if(this.secondary==null&&!p.stroke&&(fresh||quick)){
   p.stroke=true;p.suppressPop=true;p.lastX=x;p.lastY=y;
   if(this.actions.isHolding())this.actions.release();else if(Math.abs(across)>36)this.actions.trick(across>0?'kickflip':'shoveit');else this.actions.ollie();
   this.state.steer=0;this.state.crouch=false;return;
  }
  if(p.stroke){p.lastX=x;p.lastY=y;return;}
  if(Math.hypot(x-p.lastX,y-p.lastY)>2)p.lastMove=t;p.lastX=x;p.lastY=y;
  this.state.brake=dy>38&&dy>Math.abs(dx)*1.2;this.state.steer=this.state.brake?0:clamp(dx/95,-1,1);if(this.state.brake){p.suppressPop=true;this.state.crouch=false;}
 }
 tick(t){const p=this.pointer;this.state.push=t<this.pushUntil;if(p)this.state.crouch=!p.suppressPop&&this.secondary==null&&!this.state.brake&&t-p.t>180&&t-p.lastMove>130;}
 // On a rail: the finger already down becomes the balance, from where it is.
 regrip(t){const p=this.pointer;if(!p)return;p.x=p.lastX;p.y=p.lastY;p.t=t;p.trail=[{x:p.x,y:p.y,t}];p.stroke=false;p.suppressPop=true;this.state.steer=0;this.state.crouch=false;this.state.brake=false;}
 up(id,t){if(id===this.secondary){this.secondary=null;this.state.manual=false;return;}const p=this.pointer;if(!p||p.id!==id)return;
  if(this.state.crouch&&!p.suppressPop&&!this.actions.isGrinding?.())this.actions.ollie();else if(!p.suppressPop&&p.moved<14&&t-p.t<230&&!this.actions.isHolding())this.pushUntil=t+180;
  this.pointer=null;this.secondary=null;this.state.steer=0;this.state.crouch=false;this.state.brake=false;this.state.manual=false;
 }
 cancel(id){if(this.pointer?.id===id||this.secondary===id)this.reset();}
 reset(){this.pointer=null;this.secondary=null;this.pushUntil=0;for(const key of Object.keys(this.state))this.state[key]=key==='steer'?0:false;}
}
