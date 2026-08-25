import React from 'react';

export function assertSingleReactRuntime(){
  if(import.meta.env.DEV){
    const key='__XYNYSYS_REACT_RUNTIME__';
    const g=globalThis as typeof globalThis & Record<string,unknown>;
    const existing=g[key];
    if(existing && existing!==React){
      console.error('[Xynysys] Multiple React runtimes detected.');
    }else{
      g[key]=React;
    }
  }
}
