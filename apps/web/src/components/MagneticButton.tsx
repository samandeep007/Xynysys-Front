import type { MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
export function MagneticButton({href,children,light=false}:{href:string,children:ReactNode,light?:boolean}){
 const ref=useRef<HTMLAnchorElement>(null); const x=useMotionValue(0),y=useMotionValue(0); const sx=useSpring(x,{stiffness:180,damping:16}),sy=useSpring(y,{stiffness:180,damping:16});
 return <motion.a ref={ref} style={{x:sx,y:sy} as any} className={`magnetic ${light?'light':''}`} href={href}
 onMouseMove={(e:MouseEvent<HTMLAnchorElement>)=>{const r=ref.current!.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.18);y.set((e.clientY-r.top-r.height/2)*.18)}} onMouseLeave={()=>{x.set(0);y.set(0)}}>{children}<span>↗</span></motion.a>
}
