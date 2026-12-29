// Estado en localStorage; fotos y videos en IndexedDB. Nada sale del dispositivo.
import {useSyncExternalStore} from 'react';
const K='daywear',base={onb:false,user:{n:'',foto:null,aviso:'19:00'},grupo:null,idioma:null,dia:'pulpo',hora:0,modo:'auto',posts:{},voto:{},likes:{},ocultas:[],reto:{},empujon:{},comodin:2,tapado:{},propuesta:'',sonido:true};
let st=base;try{st={...base,...JSON.parse(localStorage.getItem(K)||'{}')}}catch{}
const subs=new Set();
export const pon=c=>{st={...st,...(typeof c=='function'?c(st):c)};try{localStorage.setItem(K,JSON.stringify(st))}catch{}subs.forEach(f=>f())};
export const useEstado=()=>useSyncExternalStore(f=>(subs.add(f),()=>subs.delete(f)),()=>st);
const db=()=>new Promise((r,x)=>{const o=indexedDB.open('daywear',1);o.onupgradeneeded=()=>o.result.createObjectStore('m');o.onsuccess=()=>r(o.result);o.onerror=()=>x(o.error)});
const tx=async(m,f)=>{const d=await db();return new Promise((r,x)=>{const q=f(d.transaction('m',m).objectStore('m'));q.onsuccess=()=>r(q.result);q.onerror=()=>x(q.error)})};
export const guarda=(k,b)=>tx('readwrite',s=>s.put(b,k)),lee=k=>tx('readonly',s=>s.get(k));
export async function borraTodo(){try{await tx('readwrite',s=>s.clear())}catch{}localStorage.removeItem(K);st={...base,idioma:st.idioma};subs.forEach(f=>f())}
