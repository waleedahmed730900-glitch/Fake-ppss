import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
export class Player{
  constructor(scene,camera){
    this.scene=scene;this.camera=camera;this.position=new THREE.Vector3(0,0,9);this.velocity=new THREE.Vector3();this.yaw=0;this.pitch=-.12;
    this.group=new THREE.Group();
    const body=new THREE.Mesh(new THREE.CapsuleGeometry(.35,.75,4,8),new THREE.MeshStandardMaterial({color:0x27384a,roughness:.8}));
    body.position.y=.85;body.castShadow=true;this.group.add(body);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.27,16,12),new THREE.MeshStandardMaterial({color:0xd7a17e}));head.position.y=1.55;head.castShadow=true;this.group.add(head);
    this.group.position.copy(this.position);scene.add(this.group);
    this.camera.position.set(0,2.1,0);this.camera.rotation.order="YXZ";
    this.pointerLocked=false;
    document.addEventListener("pointerlockchange",()=>this.pointerLocked=document.pointerLockElement===document.querySelector("#game-canvas"));
    document.querySelector("#game-canvas").addEventListener("click",()=>{if(!document.pointerLockElement)document.querySelector("#game-canvas").requestPointerLock?.();});
    document.addEventListener("mousemove",e=>{if(!this.pointerLocked)return;this.yaw-=e.movementX*.002;this.pitch-=e.movementY*.0015;this.pitch=Math.max(-.65,Math.min(.45,this.pitch));});
  }
  update(dt,keys){
    const forward=new THREE.Vector3(-Math.sin(this.yaw),0,-Math.cos(this.yaw));
    const right=new THREE.Vector3(Math.cos(this.yaw),0,-Math.sin(this.yaw));
    const move=new THREE.Vector3();
    if(keys.KeyW||keys.ArrowUp)move.add(forward);if(keys.KeyS||keys.ArrowDown)move.sub(forward);
    if(keys.KeyD||keys.ArrowRight)move.add(right);if(keys.KeyA||keys.ArrowLeft)move.sub(right);
    if(move.lengthSq()>0){move.normalize();this.position.addScaledVector(move,dt*(keys.ShiftLeft?8:4.6));}
    this.position.x=THREE.MathUtils.clamp(this.position.x,-17,17);this.position.z=THREE.MathUtils.clamp(this.position.z,-17,17);
    this.group.position.copy(this.position);if(move.lengthSq()>0)this.group.rotation.y=Math.atan2(move.x,move.z);
    this.camera.position.set(this.position.x,this.position.y+2.1,this.position.z);
    this.camera.rotation.set(this.pitch,this.yaw,0);
  }
}
