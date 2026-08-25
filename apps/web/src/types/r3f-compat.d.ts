import 'react';
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      meshBasicMaterial: any;
    }
  }
}
