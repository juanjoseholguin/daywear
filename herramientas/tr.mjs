// Las pruebas nombran los botones en español; aquí se pasan al idioma que se prueba (IDIOMA=en|es)
import en from'../src/textos/en.js';import es from'../src/textos/es.js';
export const LANG=process.env.IDIOMA||'en';const P=[];
const rec=(a,b,r='')=>{const x=Object.keys(a).sort().join(),y=Object.keys(b).sort().join();if(x!=y)throw Error('claves distintas en '+(r||'raíz'));for(const k in a){if(typeof a[k]!=typeof b[k])throw Error('tipo '+r+k);if(typeof a[k]=='object')rec(a[k],b[k],r+k+'.');else if(typeof a[k]=='string'){if(!a[k]||!b[k])throw Error('vacío '+r+k);P.push([a[k],b[k]])}}};rec(es,en);
export const tr=t=>LANG=='es'?t:(P.find(p=>p[0]==t)||P.find(p=>p[0].startsWith(t))||P.find(p=>p[0].includes(t))||[0,t])[1];
