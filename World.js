import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
export class World{
  constructor(scene){
    this._scene=scene;
    scene.add(new THREE.HemisphereLight(0xdceeff,0x66715c,2.1));
    const sun=new THREE.DirectionalLight(0xffe1c2,2.5);sun.position.set(-8,15,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-25;sun.shadow.camera.right=25;sun.shadow.camera.top=25;sun.shadow.camera.bottom=-25;scene.add(sun);
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({color:0x758b7b,roughness:1}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
    const plaza=new THREE.Mesh(new THREE.CircleGeometry(8,48),new THREE.MeshStandardMaterial({color:0xb9b6a8,roughness:.95}));plaza.rotation.x=-Math.PI/2;plaza.position.y=.015;plaza.receiveShadow=true;scene.add(plaza);
    this.addPath(scene);this.addFountain(scene);this.addClockTower(scene);this.addTrees(scene);this.addBenches(scene);
  }
  addPath(scene){const m=new THREE.MeshStandardMaterial({color:0xc6c0ae,roughness:1});for(const [x,z,w,d] of [[0,0,4,34],[0,0,34,4]]){const p=new THREE.Mesh(new THREE.BoxGeometry(w,.06,d),m);p.position.set(x,.03,z);p.receiveShadow=true;scene.add(p);}}
  addFountain(scene){
    const stone=new THREE.MeshStandardMaterial({color:0x7c8e91,roughness:.55});
    const base=new THREE.Mesh(new THREE.CylinderGeometry(2,2.2,.45,32),stone);base.position.set(0,.23,0);base.castShadow=true;base.receiveShadow=true;scene.add(base);
    const water=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.75,.12,32),new THREE.MeshStandardMaterial({color:0x5ba5b2,metalness:.25,roughness:.2}));water.position.set(0,.5,0);scene.add(water);
    const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,1.1,16),stone);pillar.position.set(0,1.05,0);scene.add(pillar);
    const orb=new THREE.Mesh(new THREE.SphereGeometry(.35,16,12),new THREE.MeshStandardMaterial({color:0x8bcbd0,metalness:.4,roughness:.15}));orb.position.set(0,1.7,0);scene.add(orb);
  }
  addClockTower(scene){
    const g=new THREE.Group();const stone=new THREE.MeshStandardMaterial({color:0xd2c6ac,roughness:.9});
    const base=new THREE.Mesh(new THREE.BoxGeometry(2.1,4.8,2.1),stone);base.position.y=2.4;g.add(base);
    const roof=new THREE.Mesh(new THREE.ConeGeometry(1.65,1.8,4),new THREE.MeshStandardMaterial({color:0x8d5145}));roof.position.y=5.7;roof.rotation.y=Math.PI/4;g.add(roof);
    const face=new THREE.Mesh(new THREE.CircleGeometry(.62,32),new THREE.MeshStandardMaterial({color:0xf0e7d3}));face.position.set(0,4.2,1.06);g.add(face);
    const hand=new THREE.Mesh(new THREE.BoxGeometry(.045,.45,.035),new THREE.MeshStandardMaterial({color:0x30343a}));hand.position.set(0,4.35,1.1);g.add(hand);
    g.position.set(-11,0,-10);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});this.clockTower=g;g.scale.setScalar(.78);g.position.y=0;this._sceneAdd(g);
  }
  _sceneAdd(g){this._scene.add(g);}
  addTrees(scene){
    const positions=[[-15,-13],[-15,13],[15,-13],[15,13],[-18,0],[18,0],[0,-18],[0,18]];
    positions.forEach(([x,z])=>{const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,2,8),new THREE.MeshStandardMaterial({color:0x654b37}));trunk.position.set(x,1,z);trunk.castShadow=true;scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(1.45,12,10),new THREE.MeshStandardMaterial({color:0x527b5c,roughness:1}));crown.position.set(x,2.8,z);crown.castShadow=true;scene.add(crown);});
  }
  addBenches(scene){
    const mat=new THREE.MeshStandardMaterial({color:0x76543b});for(const [x,z] of [[-5,5],[5,5],[-5,-5],[5,-5]]){const seat=new THREE.Mesh(new THREE.BoxGeometry(2,.15,.55),mat);seat.position.set(x,.65,z);seat.castShadow=true;scene.add(seat);const back=new THREE.Mesh(new THREE.BoxGeometry(2,.75,.12),mat);back.position.set(x,1,z-.22);scene.add(back);}
  }
}
