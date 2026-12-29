// Inglés por defecto; español si el navegador está en español. Lo elegido a mano se recuerda en el estado.
import en from './textos/en.js';import es from './textos/es.js';
const L={en,es};
export const delNavegador=()=>/^es\b/i.test(navigator.language||'')?'es':'en';
export let T=en;
export const usa=k=>{T=L[k]||en;return T};
export const hora=m=>T.hora(Math.floor(m/60),m%60);
export const conTextos=(k,d)=>{const t=T.dia[k];return{...d,...t,man:{...d.man,...t.man}}};
