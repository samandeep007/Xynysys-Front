import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

function Terrain(){
 const mesh=useRef<THREE.Mesh>(null);
 const pointer=useRef(new THREE.Vector2());
 const smooth=useRef(new THREE.Vector2());
 const geometry=useMemo(()=>{
   const g=new THREE.PlaneGeometry(34,11.5,150,58);
   const colors=new Float32Array(g.attributes.position.count*3);
   g.setAttribute('color',new THREE.BufferAttribute(colors,3));
   return g;
 },[]);
 const original=useMemo(()=>Float32Array.from((geometry.attributes.position as THREE.BufferAttribute).array as ArrayLike<number>),[geometry]);
 useEffect(()=>{
   const move=(e:PointerEvent)=>{pointer.current.set((e.clientX/innerWidth)*2-1,-(e.clientY/innerHeight)*2+1)};
   addEventListener('pointermove',move,{passive:true});
   return()=>removeEventListener('pointermove',move);
 },[]);
 useFrame((state)=>{
   if(!mesh.current)return;
   smooth.current.lerp(pointer.current,.06);
   const pos=geometry.attributes.position as THREE.BufferAttribute;
   const col=geometry.attributes.color as THREE.BufferAttribute;
   const p=pos.array as Float32Array,c=col.array as Float32Array,t=state.clock.elapsedTime;
   const cx=smooth.current.x*14.5, cy=smooth.current.y*2.5-.2;
   const base=new THREE.Color('#56676a'), hi=new THREE.Color('#42efe8'), cool=new THREE.Color('#006a70');
   for(let i=0;i<pos.count;i++){
     const k=i*3, ox=original[k], oy=original[k+1];
     const dx=ox-cx,dy=oy-cy,dist=dx*dx+dy*dy*2.0;
     const longWave=Math.sin(ox*.25+t*.15)*.28+Math.cos((ox*.12)-(oy*.48)+t*.11)*.22;
     const ridge1=Math.exp(-Math.pow((ox+8.5)/6.3,2))*.58;
     const ridge2=Math.exp(-Math.pow((ox-1.0)/7.0,2))*.76;
     const ridge3=Math.exp(-Math.pow((ox-11)/5.0,2))*.42;
     const depth=Math.cos(oy*.72+ox*.12)*.14;
     const cursor=Math.exp(-dist*.095)*1.05;
     p[k]=ox;p[k+1]=oy;p[k+2]=longWave+ridge1+ridge2+ridge3+depth+cursor;
     const influence=Math.exp(-dist*.085);
     const coolInfluence=Math.exp(-((ox+8)*(ox+8)+oy*oy)*.035)*.12;
     const color=base.clone().lerp(hi,Math.min(.82,influence*.82)).lerp(cool,coolInfluence);
     c[k]=color.r;c[k+1]=color.g;c[k+2]=color.b;
   }
   pos.needsUpdate=true;col.needsUpdate=true;
   mesh.current.rotation.z=smooth.current.x*.006;
 });
 return <mesh ref={mesh} geometry={geometry} position={[0,-2.25,.2]} rotation={[-Math.PI*.49,0,0]}>
   <meshBasicMaterial vertexColors wireframe transparent opacity={.48} depthWrite={false}/>
 </mesh>
}

export function HeroReactiveMesh(){return <div className="hero-reactive-mesh" aria-hidden="true">
 <Canvas dpr={[1,1.35]} camera={{position:[0,1.55,6.4],fov:51}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}}>
   <Terrain/>
 </Canvas>
 </div>}
