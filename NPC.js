import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
const ROUTES=[[-7,-5],[-3,-8],[5,-6],[8,3],[0,6]];
export class NPC{
  constructor(scene,data,index){
    this.scene=scene;this.data=data;this.index=index;this.group=new THREE.Group();
    const mat=new THREE.MeshStandardMaterial({color:data.color,roughness:.7});
    const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.72,4,8),mat);torso.position.y=.78;torso.castShadow=true;this.group.add(torso);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.25,16,12),new THREE.MeshStandardMaterial({color:0xd8a789,roughness:.85}));head.position.y=1.48;head.castShadow=true;this.group.add(head);
    const hair=new THREE.Mesh(new THREE.SphereGeometry(.255,16,8,0,Math.PI*2,0,Math.PI*.55),new THREE.MeshStandardMaterial({color:[0x33251f,0x3a3028,0x251d27,0x4c3527,0x252525][index]}));hair.position.y=1.56;this.group.add(hair);
    const nameSprite=this.makeLabel(data.name);nameSprite.position.y=2.05;this.group.add(nameSprite);
    this.group.position.set(ROUTES[index][0],0,ROUTES[index][1]);
    this.home=this.group.position.clone();this.target=this.home.clone();this.timer=0;this.scene.add(this.group);
  }
  makeLabel(name){
    const c=document.createElement("canvas");c.width=256;c.height=64;const x=c.getContext("2d");
    x.fillStyle="rgba(8,13,20,.78)";x.beginPath();x.roundRect(8,8,240,48,14);x.fill();
    x.font="bold 22px Arial";x.textAlign="center";x.fillStyle="#f5f7fa";x.fillText(name,128,39);
    const tex=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));s.scale.set(2.1,.52,1);return s;
  }
  update(dt){
    this.timer-=dt;
    if(this.timer<=0){this.timer=2+Math.random()*3;const a=Math.random()*Math.PI*2,r=1+Math.random()*2;this.target.set(this.home.x+Math.cos(a)*r,0,this.home.z+Math.sin(a)*r);}
    const d=this.target.clone().sub(this.group.position);if(d.length()>.12){d.normalize();this.group.position.addScaledVector(d,dt*.65);this.group.rotation.y=Math.atan2(d.x,d.z);}
  }
  reset(){this.group.position.copy(this.home);this.target.copy(this.home);this.timer=0;}
}
