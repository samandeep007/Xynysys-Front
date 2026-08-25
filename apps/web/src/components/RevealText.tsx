import { motion } from 'framer-motion';
export function RevealText({children,className=''}:{children:string,className?:string}){
 const words=children.split(' ');
 return <span className={className}>{words.map((w,i)=><span className="word-mask" key={i}><motion.span initial={{y:'110%'}} whileInView={{y:0}} viewport={{once:true}} transition={{duration:.72,delay:i*.035,ease:[.22,1,.36,1]}}>{w}&nbsp;</motion.span></span>)}</span>
}
