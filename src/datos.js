// Los textos están en src/textos. Todo lo que sale aquí es de muestra. Los días temáticos sí son reales; la fuente está en DISENO.md.
const min=(h,m=0)=>h*60+m;
export const HORAS=[min(15,20),min(20,10),min(21,0)];
export const GENTE={vale:{n:'Vale',piel:'#C98A5E',pelo:'#2A1510',ropa:'#E3263A',corte:'largo'},tomas:{n:'Tomás',piel:'#F0C3A0',pelo:'#B5562B',ropa:'#19B5A5',corte:'corto'},sami:{n:'Sami',piel:'#7A4A2E',pelo:'#17100E',ropa:'#FFC44D',corte:'afro'},nico:{n:'Nico',piel:'#E2A97C',pelo:'#3A2418',ropa:'#4B2FC9',corte:'copete'},dani:{n:'Dani',piel:'#D99A6C',pelo:'#14195E',ropa:'#FF7A1F',corte:'mono'}};
const parche=(l)=>['vale','tomas','sami','dani','nico'].map((q,i)=>({q,img:l[i],m:[min(9,12),min(11,40),min(14,5),min(17,48),min(20,41)][i],votos:[2,0,1,1,0][i]}));
const MUNDO=['Lucía','Mateo','Isa','Juli','Caro','Andrés','Pipe','Mora'],CIUDAD=['Pasto','Quito','Lima','Cali','Bogotá','Mérida','Medellín','Rosario'];
const muro=l=>l.map((img,i)=>({id:img,img,n:MUNDO[i],c:CIUDAD[i],like:[41,38,27,22,19,12,9,4][i]}));
export const DIAS={
 pulpo:{n:'8',num:8,mesI:9,parche:parche(['p3','p1','p5','p7','p4']),muro:muro(['p2b','p6','p8b','p4b','p7b','p5b','p1b','p6b']),tuya:'p8',
  man:{id:'correo',n:'9',f:'#FFD166',t:'#14195E'},
  c:{f:'#FF8FA3',t:'#1D1147',a:'#4B2FC9',at:'#fff',s:'#FFE3E7',k:'#1D1147',b:'#4B2FC9',bt:'#fff',o:'#D9627C'},noche:{f:'#7D2A55',t:'#FFD9DF',s:'#2B0D24',k:'#FFDCE2',b:'#1C0718',a:'#FF8FA3',at:'#1D1147',o:'#B25C84'}},
 cafe:{n:'1',num:1,mesI:9,parche:parche(['c1b','c2','c3b','c7','c5']),muro:muro(['c4','c2b','c6b','c8','c5b','c1','c3','c7b']),tuya:'c6',
  man:{id:'paloma',n:'2',f:'#8FD3FF',t:'#14195E'},
  c:{f:'#0B6B45',t:'#FCE3EC',a:'#D51E32',at:'#fff',s:'#FBE4EC',k:'#062F1F',b:'#D51E32',bt:'#fff',o:'#3F8F6B'},noche:{f:'#07402A',t:'#F9C6D8',s:'#04271A',k:'#FBDCE7',b:'#021B11',a:'#F3AECA',at:'#3A160B',o:'#2D7354'}},
 nave:{n:'4',num:4,mesI:4,parche:parche(['n2','n1','n6','n4','n5']),muro:muro(['n3','n1b','n2b','n6b','n4b','n3b','n5b','n1']).slice(0,7),tuya:'n3',
  man:{id:'burbuja',n:'5',f:'#0FA36B',t:'#04261A'},
  c:{f:'#FF6A33',t:'#14195E',a:'#14195E',at:'#fff',s:'#FFE4D8',k:'#14195E',b:'#14195E',bt:'#fff',o:'#FFA27D'},noche:{f:'#6B2411',t:'#FFD9C6',s:'#1B0D2E',k:'#FFE4D8',b:'#0C0E3A',a:'#FFC44D',at:'#14195E',o:'#A3513A'}},
 luna:{n:'20',num:20,mesI:6,parche:parche(['l4','l1','l5','l2b','l6']),muro:muro(['l3b','l2','l5b','l6b','l4b','l1b','l3']),tuya:'l3',
  man:{id:null,n:'21',f:'#FF7D5C',t:'#0C1444'},
  c:{f:'#1C2E8C',t:'#FFE9BD',a:'#FF7D5C',at:'#0C1444',s:'#E4E9FF',k:'#0C1444',b:'#0C1444',bt:'#FFE9BD',o:'#4C5DB8',r:'#1C2E8C'},noche:{f:'#101C5E',t:'#FFE3A3',s:'#0A1140',k:'#E4E9FF',b:'#050926',a:'#FF7D5C',at:'#0C1444',o:'#33439A',r:'#FF7D5C'}}};
export const ORDEN=['pulpo','cafe','nave','luna'];
// Calendario de octubre comprobado; los días sin tema son días libres.
export const MES={9:{1:['cafe','#0B6B45'],2:['paloma','#8FD3FF'],4:[null,'#FF6A33'],5:[null,'#D51E32'],7:[null,'#19B5A5'],8:['pulpo','#FF8FA3'],9:['correo','#FFD166']},4:{4:['nave','#FF6A33'],5:['burbuja','#0FA36B']},6:{20:['luna','#1C2E8C']}};
export const ANIO=2026;
