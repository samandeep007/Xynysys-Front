declare module 'framer-motion' {
  export const motion: any;
  export const AnimatePresence: any;
  export function useMotionValue<T = number>(initial: T): any;
  export function useSpring(value: any, config?: any): any;
}
