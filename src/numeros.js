// Números disfrazados: papel cortado, cinco colores planos por día. Lienzo 390 x 400.
const hoja=(x,y,r,k=1,c='#07563A')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M0 0C30-46 96-52 150 0 96 52 30 46 0 0Z" fill="${c}"/><path d="M8 0H138M40 0 62-24M40 0 62 24M72 0 96-22M72 0 96 22" stroke="#0B6B45" stroke-width="4" fill="none"/></g>`;
const cer=(x,y,r=15)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E3263A"/><path d="M${x-r*.5} ${y-r*.35}a${r*.6} ${r*.6} 0 0 1 ${r*.6}-${r*.35}" stroke="#FF8C93" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const N={
cafe:`${hoja(268,92,-24,1.1)}${hoja(300,226,20,.9)}${hoja(128,62,206,.85)}${hoja(84,236,196,.75)}${cer(330,176)}${cer(354,196)}${cer(326,206)}
<path d="M58 172V300H72V172Z" fill="#3A160B"/>
<path d="M272 104h22c17 0 23 12 21 28l-7 52c-2 13-11 18-22 17l-3-17c6 0 8-3 9-8l5-38c1-8-2-12-9-12h-18z" fill="#3A160B"/>
<path d="M166 52 48 138a14 14 0 0 0-2 20l12 15c5 6 12 7 19 3L170 130Z" fill="#F3AECA"/><path d="M166 52 48 138a14 14 0 0 0-5 12L170 74Z" fill="#FCE3EC"/>
<path d="M160 50H276L268 212H170Z" fill="#F3AECA"/><path d="M160 50H192L196 212H170Z" fill="#FCE3EC"/><path d="M246 50H276L268 212H242Z" fill="#DE82A8"/>
<path d="M168 226H270L278 352H160Z" fill="#F3AECA"/><path d="M168 226H196L192 352H160Z" fill="#FCE3EC"/><path d="M242 226H270L278 352H246Z" fill="#DE82A8"/>
<path d="M164 208H274V230H164Z" fill="#3A160B"/>
<circle cx="219" cy="292" r="11" fill="#3A160B"/><circle cx="219" cy="292" r="4" fill="#F3AECA"/>
<path d="M154 52 168 30H268L282 52Z" fill="#F3AECA"/><path d="M154 52 168 30H198L194 52Z" fill="#FCE3EC"/><path d="M246 52 242 30H268L282 52Z" fill="#DE82A8"/><path d="M203 30 208 8H228L233 30Z" fill="#3A160B"/>
<path d="M22 296H112V322c0 24-16 32-45 32S22 346 22 322Z" fill="#FFF7FA"/><path d="M112 304c24-4 24 32-8 30" stroke="#FFF7FA" stroke-width="9" fill="none"/><ellipse cx="67" cy="297" rx="45" ry="8" fill="#3A160B"/><path d="M22 320H112v9H21Z" fill="#E3263A"/>
<path d="M32 352H355a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10V362a10 10 0 0 1 10-10Z" fill="#E3263A"/>`,
nave:`<circle cx="118" cy="112" r="86" fill="#FFC44D"/><circle cx="92" cy="80" r="15" fill="#FF9E2C"/><circle cx="70" cy="132" r="9" fill="#FF9E2C"/>
<g transform="translate(338 92)"><circle r="25" fill="#17A694"/><ellipse rx="45" ry="10" transform="rotate(-22)" fill="none" stroke="#14195E" stroke-width="7"/><path d="M-25 0A25 25 0 0 1 25 0Z" fill="#17A694" transform="rotate(-22)"/></g>
${[[34,246,1],[366,196,1],[352,330,1.3],[26,356,.8],[196,30,1]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-13 3-3 13 0 3 3 0 13-3 3-13 0-3-3Z" fill="#fff"/>`).join('')}
<path d="M218 336h72l-12 34-8-14-16 44-16-44-10 16Z" fill="#FFC44D"/><path d="M234 336h40l-20 40Z" fill="#fff"/>
<path fill-rule="evenodd" d="M214 66 38 262a10 10 0 0 0-2 8V296a10 10 0 0 0 10 10H214ZM214 150V250H124Z" fill="#fff"/><path d="M36 280H214V306H46a10 10 0 0 1-10-10Z" fill="#14195E"/>
<path d="M214 158V242H140Z" fill="#17A694"/><path d="M214 158V186L166 212Z" fill="#8FE6D8"/>
<path d="M294 236 346 262a10 10 0 0 1 6 9V296a10 10 0 0 1-10 10H294Z" fill="#fff"/><path d="M294 280H352V296a10 10 0 0 1-10 10H294Z" fill="#14195E"/>
<path d="M254 6C284 34 298 70 298 110V338H210V110C210 70 224 34 254 6Z" fill="#fff"/><path d="M254 6C284 34 298 70 298 110V338H270V110C270 66 264 34 254 6Z" fill="#CFD6F5"/>
<path d="M254 6C270 21 281 38 288 57H220C227 38 238 21 254 6Z" fill="#14195E"/><circle cx="254" cy="118" r="25" fill="#14195E"/><circle cx="254" cy="118" r="16" fill="#17A694"/><path d="M243 114a13 13 0 0 1 11-9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M210 196H298V210H210ZM210 312H298V338H210Z" fill="#14195E"/>`,
pulpo:`<g fill="#fff"><circle cx="52" cy="60" r="13"/><circle cx="30" cy="104" r="7"/><circle cx="346" cy="38" r="9"/><circle cx="362" cy="150" r="14"/><circle cx="338" cy="186" r="6"/></g>
<g fill="none" stroke-linecap="round" stroke-width="27"><path stroke="#3A22A3" d="M112 262C62 238 26 256 22 214c-2-24 30-28 34-6M278 262c50-24 86-6 90-48 2-24-30-28-34-6"/><path stroke="#4B2FC9" d="M104 300C54 296 24 316 24 352c0 26 36 28 38 4M286 300c50-4 80 16 80 52 0 26-36 28-38 4M132 346c-10 26-38 26-34 44M258 346c10 26 38 26 34 44"/></g>
<circle cx="195" cy="272" r="79" fill="none" stroke="#4B2FC9" stroke-width="58"/><circle cx="195" cy="108" r="69" fill="none" stroke="#4B2FC9" stroke-width="62"/>
<path d="M112 66A98 98 0 0 1 176 11" stroke="#8A73F0" stroke-width="10" stroke-linecap="round" fill="none"/>
<g fill="#FFD166">${[...Array(11)].map((_,i)=>{const a=(20+i*32.5)*Math.PI/180;return a>4.1&&a<5.4?'':`<circle cx="${(195+79*Math.cos(a)).toFixed(1)}" cy="${(272+79*Math.sin(a)).toFixed(1)}" r="${i%2?8:11}"/>`}).join('')}</g>
<circle cx="138" cy="84" r="22" fill="#fff"/><circle cx="252" cy="84" r="22" fill="#fff"/><circle cx="143" cy="90" r="11" fill="#1D1147"/><circle cx="247" cy="90" r="11" fill="#1D1147"/><circle cx="118" cy="124" r="11" fill="#FF6F9A"/><circle cx="272" cy="124" r="11" fill="#FF6F9A"/><path d="M178 172q17 15 34 0" stroke="#1D1147" stroke-width="8" stroke-linecap="round" fill="none"/>`,
paloma:`<path d="M118 128C118 34 282 24 282 134 282 214 136 246 116 336H330" fill="none" stroke="#fff" stroke-width="70" stroke-linejoin="round"/>
<path d="M330 301l42-16-12 32 24 18-28 14 8 30-34-8-60 0V301Z" fill="#D5EAF8"/><path d="M83 128a35 35 0 0 1 70 0l-4 24H87Z" fill="#fff"/>
<path d="M88 120 34 140 90 156Z" fill="#FF7A1F"/><circle cx="118" cy="122" r="9" fill="#14195E"/>
<path d="M252 176c44 0 96-34 120-84 4 66-18 122-72 148-34 16-72 14-96 2Z" fill="#fff"/><path d="M300 222c34-20 56-54 64-96M276 208c30-10 60-36 76-68" stroke="#8FBEDF" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M46 138C30 170 34 206 52 232" stroke="#0B6B45" stroke-width="8" fill="none" stroke-linecap="round"/><g fill="#0B6B45"><path d="M36 168C10 160 2 178 2 190c20 4 32-4 34-22ZM38 170c24-10 34 6 36 18-18 6-32 0-36-18ZM42 206c-26-4-32 14-30 26 20 2 30-8 30-26ZM46 206c22-12 34 2 38 14-18 8-32 4-38-14Z"/></g>
<path d="M150 322H300M170 344H306" stroke="#BFDDF1" stroke-width="7" stroke-linecap="round"/>`,
correo:`<path d="M268 150C276 250 246 326 122 364" fill="none" stroke="#fff" stroke-width="74"/><path d="M268 150C276 250 246 326 122 364" fill="none" stroke="#D8232F" stroke-width="74" stroke-dasharray="22 66" stroke-dashoffset="-14"/><path d="M268 150C276 250 246 326 122 364" fill="none" stroke="#2A4FC4" stroke-width="74" stroke-dasharray="22 66" stroke-dashoffset="-58"/>
<circle cx="190" cy="132" r="122" fill="#fff" stroke="#fff" stroke-width="16" stroke-dasharray="0 19.4" stroke-linecap="round"/><circle cx="190" cy="132" r="104" fill="#D8232F"/><circle cx="190" cy="132" r="68" fill="#FFD166"/>
<g transform="translate(190 134) rotate(-9)"><path d="M-52-32H52V34H-52Z" fill="#fff"/><path d="M-52-32 0 8 52-32" fill="none" stroke="#14195E" stroke-width="7" stroke-linejoin="round"/><path d="M-52 34-14 0M52 34 14 0" stroke="#14195E" stroke-width="5"/><circle cy="6" r="11" fill="#D8232F"/></g>
<g fill="none" stroke="#14195E" stroke-width="7" stroke-linecap="round"><path d="M22 268q14-14 28 0t28 0 28 0M14 292q14-14 28 0t28 0 28 0M22 316q14-14 28 0t28 0"/></g>`,
burbuja:`<path d="M284 44H138L124 184" fill="none" stroke="#fff" stroke-width="66" stroke-linejoin="miter"/><path d="M250 11h34v66h-34z" fill="#FFD166"/>
<path d="M90.500 186L94 160C132 128 190 120 236 134 300 152 338 200 334 262 330 334 264 380 186 376 160 375 138 370 118 360L52 396 66 322 118 296C140 320 168 326 196 324 240 322 268 296 268 256 268 216 238 188 194 188 166 188 146 196 128 212Z" fill="#fff"/>
<text x="196" y="280" font-size="74" font-weight="900" text-anchor="middle" fill="#FFD166" style="font-stretch:85%">olá</text>
<path d="M348 70l22-18M356 100l28-2M330 50l8-26" stroke="#FFD166" stroke-width="10" stroke-linecap="round"/>`,
luna:`<g fill="#fff">${[[24,40,1],[366,30,1.2],[190,24,.8],[14,214,.7],[378,372,.9],[186,386,.8]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-15 4-4 15 0 4 4 0 15-4 4-15 0-4-4Z"/>`).join('')}</g>
<path d="M50 136C50 44 156 44 156 138 156 214 62 244 52 324H176" fill="none" stroke="#FF7D5C" stroke-width="52"/><path d="M24 136C24 20 182 12 182 138" fill="none" stroke="#FFB49E" stroke-width="7"/>
<path d="M124 298h52v52h-52z" fill="#C94F33"/>
<ellipse cx="286" cy="196" rx="92" ry="156" fill="#FFE3A3"/><path d="M286 40c51 0 92 70 92 156s-41 156-92 156c-14 0-27-5-39-15 52-20 77-76 77-141S299 75 247 55c12-10 25-15 39-15Z" fill="#E9BE6A"/>
<g fill="#D9A850"><ellipse cx="254" cy="120" rx="21" ry="24"/><ellipse cx="300" cy="188" rx="13" ry="15"/><ellipse cx="248" cy="246" rx="27" ry="30"/><ellipse cx="310" cy="290" rx="16" ry="19"/><ellipse cx="232" cy="178" rx="9" ry="10"/></g><g fill="#FFF3D2"><path d="M234 128a21 24 0 0 0 38 6 24 27 0 0 1-38-6ZM222 256a27 30 0 0 0 51 6 30 33 0 0 1-51-6Z"/></g>
<path d="M286 42V-6" stroke="#fff" stroke-width="6"/><path d="M289-6h48l-12 14 12 14h-48Z" fill="#FF7D5C"/>`};
export default N;
