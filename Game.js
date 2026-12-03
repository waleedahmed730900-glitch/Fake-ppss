import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { World } from "./World.js";
import { Player } from "./Player.js?v=ipad-touch-fix-3";
import { NPC } from "./NPC.js";
import { UI } from "./UI.js";

const PEOPLE = [
  {id:"maya",name:"Maya Chen",role:"Cafe owner",color:0xd88b68,truth:"I opened the cafe at seven. The delivery driver can confirm it.",fake:false,clue:"Maya's cafe receipt is timestamped 07:04 — her story checks out.",topic:"opening"},
  {id:"leo",name:"Leo Brooks",role:"Street musician",color:0x668fbe,fake:false,truth:"I have been playing by the fountain all morning. Ask anyone.",clue:"Leo's song has been heard from the fountain all morning.",topic:"music"},
  {id:"iris",name:"Iris Vale",role:"Florist",color:0x9d79b8,fake:false,truth:"I delivered flowers to the hotel. My hands still smell like roses.",clue:"Fresh rose petals lead from the flower stall to the hotel.",topic:"flowers"},
  {id:"noah",name:"Noah Price",role:"Courier",color:0x7cae91,fake:false,truth:"I dropped a package at the station. It was heavy, too.",clue:"The station log confirms Noah's delivery at 09:12.",topic:"delivery"},
  {id:"silas",name:"Silas Grey",role:"Visitor",color:0xc0a36b,fake:true,truth:"I've lived here for years. The old clock tower has always chimed at noon.",clue:"The clock tower was built last month. A local would know that.",topic:"clock"}
];

export class Game {
  constructor(canvas){
    this.canvas=canvas;
    this.scene=new THREE.Scene();
    this.scene.background=new THREE.Color(0x9bb4c1);
    this.scene.fog=new THREE.Fog(0x9bb4c1,24,65);
    this.camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,100);
    this.renderer=new THREE.WebGLRenderer({canvas,antialias:true});
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    this.renderer.shadowMap.enabled=true;
    this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure=1.15;
    this.world=new World(this.scene);
    this.player=new Player(this.scene,this.camera);
    this.npcs=PEOPLE.map((data,i)=>new NPC(this.scene,data,i));
    this.ui=new UI();
    this.clock=new THREE.Clock();
    this.running=false;this.started=false;this.ended=false;this.time=120;
    this.talked=new Set();this.clues=new Set();this.nearby=null;this.dialogueNPC=null;
    this.keys={};
    this.bindEvents();
  }
  bindEvents(){
    addEventListener("resize",()=>this.resize());
    addEventListener("keydown",e=>{this.keys[e.code]=true;if(e.code==="KeyE")this.interact();if(e.code==="Escape")this.ui.togglePause(this.started&&!this.ended);});
    addEventListener("keyup",e=>this.keys[e.code]=false);
    this.ui.onStart=()=>{if(this.ended)this.reset();this.started=true;this.running=true;this.ui.showGame();};
    this.ui.onCloseDialogue=()=>this.closeDialogue();
    this.ui.onAccuse=id=>this.accuse(id);
    document.querySelector("#talk-button")?.addEventListener("click",()=>this.interact());
  }
  start(){this.resize();this.animate();}
  resize(){this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);}
  animate(){
    requestAnimationFrame(()=>this.animate());
    const dt=Math.min(this.clock.getDelta(),.04);
    if(this.running&&!this.ended){this.time-=dt;if(this.time<=0){this.time=0;this.finish(false);}this.player.update(dt,this.keys);this.npcs.forEach(n=>n.update(dt));this.updateNearby();this.ui.updateTimer(this.time);this.ui.updateCounts(this.clues.size,this.talked.size);}
    this.renderer.render(this.scene,this.camera);
  }
  updateNearby(){
    const p=this.player.position;let closest=null,dist=2.8;
    for(const npc of this.npcs){const d=p.distanceTo(npc.group.position);if(d<dist){dist=d;closest=npc;}}
    this.nearby=closest;this.ui.showHint(!!closest&&!this.dialogueNPC);
  }
  interact(){if(!this.running||this.dialogueNPC||!this.nearby)return;this.openDialogue(this.nearby);}
  openDialogue(npc){
    this.dialogueNPC=npc;this.talked.add(npc.data.id);
    this.ui.openDialogue(npc.data,()=>this.askQuestion(npc));
  }
  askQuestion(npc){
    const isFake=npc.data.fake;
    let line=isFake?"The clock tower? Of course. It has always stood right there.":"I already told you what I know. Is there anything else?";
    this.ui.setDialogueText(line);
    const clue=isFake?"The clock tower is brand new. Silas claims it has always been here.":npc.data.clue;
    this.clues.add(npc.data.id);
    this.ui.addClue(npc.data.name,clue);
    this.ui.setDialogueActions([{label:"Ask about their alibi",action:()=>this.askAlibi(npc)},{label:"Make an accusation",action:()=>this.ui.showAccusation(this.npcs.map(n=>({id:n.data.id,name:n.data.name})))},{label:"Leave",action:()=>this.closeDialogue()}]);
    this.ui.updateCounts(this.clues.size,this.talked.size);
  }
  askAlibi(npc){
    const text=npc.data.fake?"I... don't see why that matters. I was around. Somewhere near the square.":"My alibi is simple: "+npc.data.truth;
    this.ui.setDialogueText(text);
    this.ui.setDialogueActions([{label:"Make an accusation",action:()=>this.ui.showAccusation(this.npcs.map(n=>({id:n.data.id,name:n.data.name})))},{label:"Back",action:()=>this.askQuestion(npc)},{label:"Leave",action:()=>this.closeDialogue()}]);
  }
  closeDialogue(){this.dialogueNPC=null;this.ui.closeDialogue();}
  accuse(id){
    this.closeDialogue();
    this.finish(this.npcs.find(n=>n.data.id===id)?.data.fake===true,id);
  }
  finish(won,accused){
    this.running=false;this.ended=true;
    const fake=this.npcs.find(n=>n.data.fake);
    this.ui.showResult(won,fake.data.name,accused?this.npcs.find(n=>n.data.id===accused)?.data.name:null,this.clues.size);
  }
  reset(){
    this.time=120;this.talked.clear();this.clues.clear();this.ended=false;this.running=false;this.started=false;
    this.npcs.forEach(n=>n.reset());
    this.ui.reset();
  }
}
