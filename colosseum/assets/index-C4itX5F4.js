(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const vu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Su=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(r=>{i.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=Su(r);i.appendChild(s)}),i},xf=(n,t={})=>{const i={...vu,...t};return Su(["svg",i,n])};const Mf=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),vf=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",Sf=n=>n.flatMap(vf).map(e=>e.trim()).filter(Boolean).filter((e,i,r)=>r.indexOf(e)===i).join(" "),yf=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),Bc=(n,{nameAttr:t,icons:e,attrs:i})=>{const r=n.getAttribute(t);if(r==null)return;const s=yf(r),o=e[s];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=Mf(n),h={...vu,"data-lucide":r,...i,...a},l=Sf(["lucide",`lucide-${r}`,a,i]);l&&Object.assign(h,{class:l});const u=xf(o,h);return n.parentNode?.replaceChild(u,n)};const zc=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const Ef=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];const bf=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];const Hc=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const Tf=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Af=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];const wf=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const Vc=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];const Rf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Cf=[["path",{d:"M5 12h14"}]];const Pf=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const Df=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Gc=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];const Lf=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const Uf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const If=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Wc=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Nf=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Ff=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const Of=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];const kf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const Xc=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const Bf=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];const zf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Hf=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const r=i.querySelectorAll(`[${t}]`);if(Array.from(r).forEach(s=>Bc(s,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const s=i.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(o=>Bc(o,{nameAttr:"icon-name",icons:n,attrs:e})))}},xe=(n,t,e,i,r,s,o)=>({id:n,name:t,mass:e,shoulder:i,front:r,family:s,trait:o}),_i={lion:xe("lion","非洲雄狮",200,110,1.15,"cat","飞扑压制"),tiger:xe("tiger","东北虎",220,105,1.23,"cat","伏击猛扑"),bear:xe("bear","棕熊",250,110,1.07,"bear","强力掌击"),boar:xe("boar","野猪",90,80,.93,"boar","獠牙冲撞"),wolf:xe("wolf","灰狼",45,80,.83,"canine","游走撕咬"),leopard:xe("leopard","花豹",60,70,.82,"cat","灵活突袭"),jaguar:xe("jaguar","美洲豹",95,76,.91,"cat","重咬压制"),cheetah:xe("cheetah","猎豹",52,83,.87,"cat","高速追击"),cougar:xe("cougar","美洲狮",72,75,.9,"cat","跃击反扑"),snow:xe("snow","雪豹",48,60,.76,"cat","轻跃扑击"),lynx:xe("lynx","欧亚猞猁",24,62,.61,"cat","灵巧闪避"),hyena:xe("hyena","斑鬣狗",62,82,.84,"canine","强颚撕咬"),jackal:xe("jackal","金豺",12,45,.51,"canine","迅捷试探"),blackbear:xe("blackbear","亚洲黑熊",130,89,.95,"bear","站立挥击"),polar:xe("polar","北极熊",450,140,1.34,"bear","重掌压制"),wolverine:xe("wolverine","狼獾",16,41,.55,"mustelid","近身缠斗"),croc:xe("croc","尼罗鳄",350,42,1.85,"reptile","伏地咬合"),muskox:xe("muskox","麝牛",320,135,1.32,"horn","低头冲锋"),ibex:xe("ibex","羱羊",95,90,.91,"horn","顶角冲撞"),elk:xe("elk","马鹿",280,143,1.43,"horn","鹿角突进"),ember:xe("ember","熔角兽",150,100,1.3,"fantasy","烈焰吐息")},ho={human:{name:"人类",trait:"徒手格斗",profile:{height:175,weight:70,reach:175,sprint:16,training:0}},flare:{name:"烈阳战士",trait:"能量爆发",profile:{height:185,weight:95,reach:192,sprint:10,training:3}},titan:{name:"苍岭巨人",trait:"高大敏捷",profile:{height:300,weight:230,reach:324,sprint:12,training:2}}},ie=n=>Object.hasOwn(ho,n),gn=n=>ie(n)?ho[n].name:_i[n].name,Yc=n=>ie(n)?ho[n].trait:_i[n].trait,$o=n=>n==="flare"||n==="titan"||n==="ember",Ge=["left","right"],ui=n=>n==="left"?"right":"left",to=n=>ie(n)?ho[n].profile.weight:_i[n].mass,Ui=(n,t)=>{const e=t?.weight??to(n);return{kind:n,mass:e,profile:{...t??ho[ie(n)?n:"human"].profile,weight:e}}};function _a(n,t){const e=_i[n];t=Number.isFinite(t)?Math.min(500,Math.max(5,t)):e.mass;const i=Math.cbrt(t/e.mass);return{...e,mass:t,shoulder:e.shoulder*i,front:e.front*i,scale:i,strength:i**2,speed:Math.sqrt(i)}}const wn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Es=n=>{const t=wn(n);return t*t*(3-2*t)},Bn=60,vr=60*Bn,Me=(n,t,e,i,r)=>({power:n,resilience:t,pace:e,agility:i,tempo:r}),Vf={lion:Me(25.5,1.32,5.7,.16,1.31),tiger:Me(26.5,1.33,5.8,.16,1.33),bear:Me(27.5,1.49,4.3,.08,1.13),boar:Me(22,1.19,4.8,.07,1.03),wolf:Me(20,1.02,5.6,.16,1.21),leopard:Me(23,1.1,5.8,.21,1.34),jaguar:Me(26,1.26,5.6,.15,1.25),cheetah:Me(18,.94,7.2,.23,1.4),cougar:Me(23,1.1,5.7,.19,1.27),snow:Me(22,1.09,5.4,.22,1.29),lynx:Me(19,.98,5.2,.25,1.28),hyena:Me(23,1.18,5.3,.12,1.15),jackal:Me(17,.92,4.8,.19,1.22),blackbear:Me(25,1.35,4.5,.1,1.15),polar:Me(28,1.51,4.4,.07,1.12),wolverine:Me(23,1.28,4.1,.13,1.14),croc:Me(29,1.43,3.3,.03,.88),muskox:Me(23,1.34,4.3,.05,.98),ibex:Me(19,1.08,4.9,.17,1.14),elk:Me(21,1.12,5.4,.1,1.07),ember:Me(27,1.24,5.1,.14,1.22)},yu={punch:{name:"直拳",time:.55,power:.88,cost:10},kick:{name:"踢击",time:.78,power:1.18,cost:16},bite:{name:"撕咬",time:.58,power:.92,cost:11},swipe:{name:"爪击",time:.74,power:1,cost:13},pounce:{name:"飞扑",time:.95,power:1.21,cost:22},charge:{name:"冲撞",time:.91,power:1.26,cost:21},fire:{name:"喷焰",time:1.12,power:1.09,cost:18}};function Gf(n,t,e){let i=(n|0)^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822507);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function qc(n){const t=Number.isFinite(n.mass)?wn(n.mass,ie(n.kind)?25:5,500):to(n.kind);return{kind:n.kind,mass:t,profile:{...n.profile,weight:t}}}function jc(n){const{kind:t,mass:e,profile:i}=n;if(!ie(t)){const v=_a(t,e),m=Vf[t];return{kind:t,mass:e,family:v.family,scale:v.scale,height:v.shoulder/100,front:v.front,width:v.shoulder*.0025,punch:0,kick:0,vitality:m.resilience*(e/70)**.68,power:m.power*(to(t)/70)**(2/3)*v.strength,speed:m.pace*v.speed,tempo:m.tempo/v.speed**.25,duration:wn(v.speed,.58,1.55),evasion:m.agility/v.speed**.25,guard:0,coverage:0,recovery:6}}const r=t==="flare",s=t==="titan",o=i.height/175,a=wn(16/i.sprint,.55,1.55),h=90*o**2*(1+.035*i.training),l=Math.max(0,e/h-1),u=1/(1+.53*l),d=Math.min(e,h)*(1+.1*Math.min(1,l)),c=(d/70)**(2/3),p=i.training,x=wn(i.reach/175,.65,1.6);return{kind:t,mass:e,family:"humanoid",height:i.height/100,scale:o,front:.17*o,width:.18*o,punch:i.reach*.005,kick:i.height*.0058,vitality:(d/70)**.59*(1+.012*p)*(s?1.57:r?1.28:1),power:14*c*a**.15*(1+.029*p)*Math.sqrt(u)*(r?2.2:s?1.82:1),speed:3.55*a*u*(r?1.36:s?1.18:1),tempo:(.89+.021*p)*a**.19*x**.21*u**.62*(r?1.33:s?1.2:1),duration:wn((r?.78:s?.92:1)/Math.sqrt(a*u),.65,1.65),evasion:(.115+p*.012+(r?.09:s?.045:0))*a**.45*u,guard:.15+p*.028,coverage:.5+p*.041,recovery:(5.2+p*.43)*u}}function Wf(n,t,e,i,r){switch(n.family){case"humanoid":return t.height<.42*n.height||r<.4?"kick":"punch";case"cat":return e>1.1||e>.5&&r<.24?"pounce":r<(n.kind==="jaguar"?.76:.46)?"bite":"swipe";case"canine":return e>1.05&&r<.6?"pounce":"bite";case"bear":return r<.76?"swipe":"bite";case"boar":return e>.55||r<.66?"charge":"bite";case"horn":return"charge";case"mustelid":return r<.66?"bite":"swipe";case"reptile":return"bite";case"fantasy":return i%3===0?"fire":r<.62?"charge":"swipe"}}function Xf(n,t,e){return e?{name:"烈阳突击",power:1.38}:t==="bite"&&["jaguar","hyena","croc"].includes(n.kind)?{name:"强颚咬合",power:1.22}:t==="swipe"&&n.family==="bear"?{name:"重掌",power:1.13}:t==="charge"&&n.family==="horn"?{name:"顶角冲锋",power:1.04}:t==="charge"&&n.family==="boar"?{name:"獠牙冲撞",power:1.05}:n.kind==="titan"?{name:t==="kick"?"裂地踢":"巨拳",power:1.1}:{name:yu[t].name,power:1}}function Yf(n,t){if(t==="punch")return n.punch;if(t==="kick")return n.kick;const e=t==="fire"?2.65:t==="pounce"||t==="swipe"?.3:.12;return n.front+e*n.scale}function $c(n){return{x:n,z:0,yaw:n<0?Math.PI/2:-Math.PI/2,hp:100,stamina:100,phase:0,action:"idle"}}function Zc(n,t){const e=t.x-n.x,i=t.z-n.z,r=Math.hypot(e,i);return{x:e/(r||1),z:i/(r||1),d:r}}function Mo(n,t,e,i,r=0){n.x=t.x+e.x*i-e.z*r,n.z=t.z+e.z*i+e.x*r}function xn(n,t,e){n.action=t,n.phase=wn(e)}function ba(n,t){const e=Math.atan2(t.x-n.x,t.z-n.z);n.yaw+=Math.atan2(Math.sin(e-n.yaw),Math.cos(e-n.yaw))}function Kc(n){const t=n.profile;return[n.kind,n.mass,...ie(n.kind)?[t.height,t.reach,t.sprint,t.training]:[]].join("/")}function Eu(n){const t={left:qc(n.left),right:qc(n.right),seed:n.seed},e={left:jc(t.left),right:jc(t.right)},i=Kc(t.left)<=Kc(t.right)?"left":"right",r=ui(i),s=[i,r],o=e.left.front+e.right.front,a=Math.max(3.35,o/2+.65),h={left:$c(-a),right:$c(a)},l=[],u=[],d={left:{hits:0,dodges:0,attacks:0},right:{hits:0,dodges:0,attacks:0}},c=g=>(t.left.kind===t.right.kind?g==="left"?"左侧":"右侧":"")+gn(t[g].kind);function p(g,E,w,L=0){u.push({t:l.length/Bn,kind:g,from:E,text:w,damage:L})}function x(){for(const g of s){const E=h[g],w=Math.hypot(E.x,E.z),L=9.55-e[g].front;if(w>L){const _=E.x*(L/w-1),y=E.z*(L/w-1);h.left.x+=_,h.left.z+=y,h.right.x+=_,h.right.z+=y}}l.push({left:{...h.left},right:{...h.right}})}function v(){for(const g of Ge){const E=h[g];E.stamina=wn(E.stamina+e[g].recovery/Bn,0,100)}x()}for(let g=0;g<=Bn;g++)xn(h.left,"idle",g/Bn),xn(h.right,"idle",g/Bn),x();let m,f=0,A="draw";t:for(let g=0;l.length<vr;g++){const E=Z=>Gf(t.seed,g,Z),w=Z=>e[Z].tempo*(.68+.32*h[Z].stamina/100)*(m===Z?.88**f*.66**Math.max(0,f-2):1),L=w(i),_=E(0)<L/(L+w(r))?i:r,y=ui(_);f=_===m?f+1:1,m=_;const R=h[_],F=h[y],V=e[_],N=e[y],I=Zc(R,F),j=d[_].attacks++,k=Wf(V,N,I.d-o,j,E(1)),H=yu[k],P=V.kind==="flare"&&j%3===0&&R.stamina>=20,O=Xf(V,k,P),U=k==="pounce"||k==="charge"||P,$=Yf(V,k)+N.front,Q=k==="fire"?Math.min($-.1,I.d):$-Math.min(.11,($-o)*.38),et=P?2.2:U?1.65*V.scale:k==="fire"?0:.31,nt=I.d-wn(I.d,Q,Q+et),B=V.speed+N.speed*.38,W=Math.max(.13+E(2)*.22,Math.abs(nt)/B),st=Math.ceil(W*Bn),lt={...R},ot={...F},vt=V.speed/B,Bt=(E(3)-.5)*Math.min(.8,.28+nt*.12);for(let Z=1;Z<=st;Z++){if(l.length>=vr)break t;const dt=Z/st;Mo(R,lt,I,nt*vt*dt,Bt*Es(dt)),Mo(F,ot,I,-nt*(1-vt)*dt,-Bt*Es(dt)),xn(R,nt>.75?"run":"walk",dt),xn(F,nt>3.25?"run":"walk",dt),ba(R,F),ba(F,R),v()}if(l.length>=vr)break;const D={...R},Vt={...F},Et=Zc(R,F),Rt=H.time*V.duration*(P?.86:1)*(1+.28*Math.max(0,1-R.stamina/35)),mt=Math.max(15,Math.round(Rt*Bn/5)*5),Wt=mt*3/5,St=wn(N.evasion+(Rt-.76)*.11,.02,.45)*(.35+.65*F.stamina/100),Ft=E(4),te=Ft<St,$t=!te&&k!=="fire"&&Ft<St+N.guard*F.stamina/100,C=(E(5)<.5?-1:1)*Math.min(N.speed*Rt*.55,1.15*N.scale),S=.7+.3*Math.min(1,R.stamina/34);R.stamina=Math.max(0,R.stamina-H.cost-(P?12:0)),(te||$t)&&(F.stamina=Math.max(0,F.stamina-(te?13:8)));let Y=!1,tt=0,rt=!1;for(let Z=1;Z<=mt;Z++){if(l.length>=vr)break t;const dt=Z/mt,ft=Es((dt-.09)/.51),At=te?Es((dt-.05)/.55):0,Ct=Es((dt-.6)/.4);if(Mo(R,D,Et,Math.max(0,Et.d-Q)*ft),Mo(F,Vt,Et,.18*At+tt*Ct,C*At),xn(R,k,dt),xn(F,te?"dodge":$t?"guard":"idle",dt),ba(F,R),k==="fire"&&Z===mt*2/5&&p("fire",_,c(_)+"喷出烈焰"),Z===Wt){const ct=F.x-R.x,xt=F.z-R.z,Ut=ct*Et.x+xt*Et.z,Pt=Math.abs(ct*Et.z-xt*Et.x),gt=N.width+(k==="fire"?.48:k==="swipe"?.37:.17);if(Y=Ut>=0&&Ut<=$+1e-6&&Pt<=gt,!Y)d[y].dodges++,p("dodge",y,c(y)+"避开"+O.name);else{const Ht=k==="bite"||k==="swipe"||V.family==="horn"||V.family==="boar",z=V.mass/N.mass,ht=$t?N.coverage*(Ht?.51:1)/Math.max(1,Math.sqrt(z)):0,pt=V.power*O.power*H.power*S*(.86+.28*E(6)),yt=Math.min(F.hp,Math.max(1,Math.round(pt*(1-ht)/N.vitality)));if(F.hp-=yt,$t?p("block",y,c(y)+"格挡了"+O.name,yt):(d[_].hits++,p("hit",_,c(_)+"的"+O.name+"命中",yt)),tt=.36*Math.sqrt(z),U){const at=Math.min(9,Wt),it=l[l.length-at],Tt=it[y].x-it[_].x,zt=it[y].z-it[_].z,re=Math.max(0,Tt*Et.x+zt*Et.z-Ut)*Bn/at;tt+=.32*re*V.mass/(V.mass+N.mass)}tt=wn(tt*(1-ht),.09,1.75),rt=F.hp===0||!$t&&yt>29&&E(7)<.24,rt&&p("fall",y,c(y)+(F.hp===0?"倒地":"失去平衡")),F.hp||(A=_)}}Y&&Z>=Wt&&(rt?xn(F,"fall",(Z-Wt)/32):$t||xn(F,"hit",(dt-.6)/.4)),v()}if(rt){const Z=mt-Wt;for(let dt=Z+1;dt<=(F.hp===0?32:58);dt++){if(l.length>=vr)break t;xn(R,"idle",dt/60),xn(F,"fall",dt<32?dt/32:(58-dt)/26),v()}}if(A!=="draw")break}p("finish",A==="draw"?i:A,A==="draw"?"双方战平":c(A)+"获胜");for(let g=0;g<=54&&l.length<=vr;g++){for(const E of[h.left,h.right])xn(E,E.hp===0?"down":"idle",E.hp===0?1:g/54);x()}const{hits:M,dodges:T}=d.left;return{config:t,frames:l,events:u,duration:(l.length-1)/Bn,winner:A,hits:M,dodges:T,rightHits:d.right.hits,rightDodges:d.right.dodges}}const qf={crowd:[1.9,4.55,1.45],roar:[6.7,2.65,.48],step:[11.64,.66,.11],impact:[11.02,.57,.52],bell:[13.38,2.57,2.5]};class jf{enabled=!0;ctx;buffer;loading;crowd;async unlock(){if(!(!this.enabled||!window.AudioContext))try{const t=this.ctx??=new AudioContext;await t.resume(),this.loading??=fetch("./arena.wav").then(e=>e.arrayBuffer()).then(e=>t.decodeAudioData(e)).then(e=>{this.buffer=e}),await this.loading}catch{this.loading=void 0}}toggle(t){this.enabled=t,t?this.unlock():(this.stop(),this.ctx?.suspend())}play(t,e=1,i=1,r=0){if(!this.enabled||!this.ctx||!this.buffer)return;const s=this.ctx,o=s.createBufferSource(),a=s.createGain(),h=s.createStereoPanner(),[l,u,d]=qf[t];o.buffer=this.buffer,o.playbackRate.value=e,a.gain.value=d*i,h.pan.value=Math.max(-1,Math.min(1,r)),o.connect(a).connect(h).connect(s.destination),t==="crowd"?(this.stop(),o.loop=!0,o.loopStart=l,o.loopEnd=l+u,this.crowd=o,o.start(0,l)):(a.gain.setValueAtTime(d*i,s.currentTime+u/e*.71),a.gain.linearRampToValueAtTime(0,s.currentTime+u/e),o.start(0,l,u))}stop(){this.crowd?.stop(),this.crowd=void 0}}const We=new jf;const fc="180",es={ROTATE:0,DOLLY:1,PAN:2},Zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$f=0,Jc=1,Zf=2,dc=1,Kf=2,oi=3,Bi=0,Je=1,fi=2,Ni=0,ns=1,ml=2,Qc=3,th=4,Jf=5,sr=100,Qf=101,td=102,ed=103,nd=104,id=200,rd=201,sd=202,od=203,gl=204,_l=205,ad=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,xl=0,Ml=1,vl=2,us=3,Sl=4,yl=5,El=6,bl=7,pc=0,gd=1,_d=2,Fi=0,xd=1,Md=2,vd=3,Sd=4,yd=5,Ed=6,bd=7,bu=300,fs=301,ds=302,Tl=303,Al=304,xa=306,wl=1e3,lr=1001,Rl=1002,Ye=1003,Td=1004,Hs=1005,Rn=1006,Ta=1007,cr=1008,$n=1009,Tu=1010,Au=1011,eo=1012,mc=1013,pr=1014,Xn=1015,uo=1016,gc=1017,_c=1018,no=1020,wu=35902,Ru=35899,Cu=1021,Pu=1022,Cn=1023,io=1026,ro=1027,xc=1028,Mc=1029,Du=1030,vc=1031,Sc=1033,Zo=33776,Ko=33777,Jo=33778,Qo=33779,Cl=35840,Pl=35841,Dl=35842,Ll=35843,Ul=36196,Il=37492,Nl=37496,Fl=37808,Ol=37809,kl=37810,Bl=37811,zl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,Yl=37818,ql=37819,jl=37820,$l=37821,Zl=36492,Kl=36494,Jl=36495,Ql=36283,tc=36284,ec=36285,nc=36286,Ad=3200,wd=3201,Lu=0,Rd=1,Di="",Ve="srgb",ps="srgb-linear",ia="linear",oe="srgb",Sr=7680,eh=519,Cd=512,Pd=513,Dd=514,Uu=515,Ld=516,Ud=517,Id=518,Nd=519,ic=35044,nh="300 es",Yn=2e3,ra=2001;class _r{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const Xs=Math.PI/180,so=180/Math.PI;function mi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function qt(n,t,e){return Math.max(t,Math.min(e,n))}function yc(n,t){return(n%t+t)%t}function Fd(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Od(n,t,e){return n!==t?(e-n)/(t-n):0}function Ys(n,t,e){return(1-e)*n+e*t}function kd(n,t,e,i){return Ys(n,t,1-Math.exp(-e*i))}function Bd(n,t=1){return t-Math.abs(yc(n,t*2)-t)}function zd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Hd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Vd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Gd(n,t){return n+Math.random()*(t-n)}function Wd(n){return n*(.5-Math.random())}function Xd(n){n!==void 0&&(ih=n);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yd(n){return n*Xs}function qd(n){return n*so}function jd(n){return(n&n-1)===0&&n!==0}function $d(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kd(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),h=o(e/2),l=s((t+i)/2),u=o((t+i)/2),d=s((t-i)/2),c=o((t-i)/2),p=s((i-t)/2),x=o((i-t)/2);switch(r){case"XYX":n.set(a*u,h*d,h*c,a*l);break;case"YZY":n.set(h*c,a*u,h*d,a*l);break;case"ZXZ":n.set(h*d,h*c,a*u,a*l);break;case"XZX":n.set(a*u,h*x,h*p,a*l);break;case"YXY":n.set(h*p,a*u,h*x,a*l);break;case"ZYZ":n.set(h*x,h*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Tn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ke={DEG2RAD:Xs,RAD2DEG:so,generateUUID:mi,clamp:qt,euclideanModulo:yc,mapLinear:Fd,inverseLerp:Od,lerp:Ys,damp:kd,pingpong:Bd,smoothstep:zd,smootherstep:Hd,randInt:Vd,randFloat:Gd,randFloatSpread:Wd,seededRandom:Xd,degToRad:Yd,radToDeg:qd,isPowerOfTwo:jd,ceilPowerOfTwo:$d,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:Kd,normalize:ne,denormalize:Tn};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let h=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3];const c=s[o+0],p=s[o+1],x=s[o+2],v=s[o+3];if(a===0){t[e+0]=h,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=c,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(d!==v||h!==c||l!==p||u!==x){let m=1-a;const f=h*c+l*p+u*x+d*v,A=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const g=Math.sqrt(M),E=Math.atan2(g,f*A);m=Math.sin(m*E)/g,a=Math.sin(a*E)/g}const T=a*A;if(h=h*m+c*T,l=l*m+p*T,u=u*m+x*T,d=d*m+v*T,m===1-a){const g=1/Math.sqrt(h*h+l*l+u*u+d*d);h*=g,l*=g,u*=g,d*=g}}t[e]=h,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],h=i[r+1],l=i[r+2],u=i[r+3],d=s[o],c=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+u*d+h*p-l*c,t[e+1]=h*x+u*c+l*d-a*p,t[e+2]=l*x+u*p+a*c-h*d,t[e+3]=u*x-a*d-h*c-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,h=Math.sin,l=a(i/2),u=a(r/2),d=a(s/2),c=h(i/2),p=h(r/2),x=h(s/2);switch(o){case"XYZ":this._x=c*u*d+l*p*x,this._y=l*p*d-c*u*x,this._z=l*u*x+c*p*d,this._w=l*u*d-c*p*x;break;case"YXZ":this._x=c*u*d+l*p*x,this._y=l*p*d-c*u*x,this._z=l*u*x-c*p*d,this._w=l*u*d+c*p*x;break;case"ZXY":this._x=c*u*d-l*p*x,this._y=l*p*d+c*u*x,this._z=l*u*x+c*p*d,this._w=l*u*d-c*p*x;break;case"ZYX":this._x=c*u*d-l*p*x,this._y=l*p*d+c*u*x,this._z=l*u*x-c*p*d,this._w=l*u*d+c*p*x;break;case"YZX":this._x=c*u*d+l*p*x,this._y=l*p*d+c*u*x,this._z=l*u*x-c*p*d,this._w=l*u*d-c*p*x;break;case"XZY":this._x=c*u*d-l*p*x,this._y=l*p*d-c*u*x,this._z=l*u*x+c*p*d,this._w=l*u*d+c*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],h=e[9],l=e[2],u=e[6],d=e[10],c=i+a+d;if(c>0){const p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(u-h)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-h)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(h+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(h+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,h=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+r*l-s*h,this._y=r*u+o*h+s*a-i*l,this._z=s*u+o*l+i*h-r*a,this._w=o*u-i*a-r*h-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const h=1-a*a;if(h<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const l=Math.sqrt(h),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,c=Math.sin(e*u)/l;return this._w=o*d+this._w*c,this._x=i*d+this._x*c,this._y=r*d+this._y*c,this._z=s*d+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,h=t.w,l=2*(o*r-a*i),u=2*(a*e-s*r),d=2*(s*i-o*e);return this.x=e+h*l+o*d-a*u,this.y=i+h*u+a*l-s*d,this.z=r+h*d+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,h=e.z;return this.x=r*h-s*a,this.y=s*o-i*h,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Aa.copy(this).projectOnVector(t),this.sub(Aa)}reflect(t){return this.sub(Aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new q,rh=new mr;class Gt{constructor(t,e,i,r,s,o,a,h,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,h,l)}set(t,e,i,r,s,o,a,h,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=h,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],h=i[6],l=i[1],u=i[4],d=i[7],c=i[2],p=i[5],x=i[8],v=r[0],m=r[3],f=r[6],A=r[1],M=r[4],T=r[7],g=r[2],E=r[5],w=r[8];return s[0]=o*v+a*A+h*g,s[3]=o*m+a*M+h*E,s[6]=o*f+a*T+h*w,s[1]=l*v+u*A+d*g,s[4]=l*m+u*M+d*E,s[7]=l*f+u*T+d*w,s[2]=c*v+p*A+x*g,s[5]=c*m+p*M+x*E,s[8]=c*f+p*T+x*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*s*u+i*a*h+r*s*l-r*o*h}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],d=u*o-a*l,c=a*h-u*s,p=l*s-o*h,x=e*d+i*c+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=d*v,t[1]=(r*l-u*i)*v,t[2]=(a*i-r*o)*v,t[3]=c*v,t[4]=(u*e-r*h)*v,t[5]=(r*s-a*e)*v,t[6]=p*v,t[7]=(i*h-l*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const h=Math.cos(s),l=Math.sin(s);return this.set(i*h,i*l,-i*(h*o+l*a)+o+t,-r*l,r*h,-r*(-l*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wa.makeScale(t,e)),this}rotate(t){return this.premultiply(wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new Gt;function Iu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){const n=sa("canvas");return n.style.display="block",n}const sh={};function oo(n){n in sh||(sh[n]=!0,console.warn(n))}function Qd(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const oh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){const n={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oe&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(r.r=is(r.r),r.g=is(r.g),r.b=is(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Di?ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ps]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}const Jt=tp();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let yr;class ep{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yr===void 0&&(yr=sa("canvas")),yr.width=t.width,yr.height=t.height;const r=yr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let np=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ra(r[o].image)):s.push(Ra(r[o]))}else s=Ra(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ep.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ip=0;const Ca=new q;class Le extends _r{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,i=lr,r=lr,s=Rn,o=cr,a=Cn,h=$n,l=Le.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=mi(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wl:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wl:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=bu;Le.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,r=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const h=t.elements,l=h[0],u=h[4],d=h[8],c=h[1],p=h[5],x=h[9],v=h[2],m=h[6],f=h[10];if(Math.abs(u-c)<.01&&Math.abs(d-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,T=(p+1)/2,g=(f+1)/2,E=(u+c)/4,w=(d+v)/4,L=(x+m)/4;return M>T&&M>g?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=w/i):T>g?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=E/r,s=L/r):g<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(g),i=w/s,r=L/s),this.set(i,r,s,e),this}let A=Math.sqrt((m-x)*(m-x)+(d-v)*(d-v)+(c-u)*(c-u));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(d-v)/A,this.z=(c-u)/A,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rp extends _r{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new Le(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ec(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gr extends rp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Nu extends Le{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sp extends Le{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(s,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),So.subVectors(this.max,bs),Er.subVectors(t.a,bs),br.subVectors(t.b,bs),Tr.subVectors(t.c,bs),xi.subVectors(br,Er),Mi.subVectors(Tr,br),Xi.subVectors(Er,Tr);let e=[0,-xi.z,xi.y,0,-Mi.z,Mi.y,0,-Xi.z,Xi.y,xi.z,0,-xi.x,Mi.z,0,-Mi.x,Xi.z,0,-Xi.x,-xi.y,xi.x,0,-Mi.y,Mi.x,0,-Xi.y,Xi.x,0];return!Pa(e,Er,br,Tr,So)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,Er,br,Tr,So))?!1:(yo.crossVectors(xi,Mi),e=[yo.x,yo.y,yo.z],Pa(e,Er,br,Tr,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new q,new q,new q,new q,new q,new q,new q,new q],Mn=new q,vo=new Vi,Er=new q,br=new q,Tr=new q,xi=new q,Mi=new q,Xi=new q,bs=new q,So=new q,yo=new q,Yi=new q;function Pa(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Yi.fromArray(n,s);const a=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),h=t.dot(Yi),l=e.dot(Yi),u=i.dot(Yi);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>a)return!1}return!0}const op=new Vi,Ts=new q,Da=new q;class fo{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):op.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ts,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Da)),this.expandByPoint(Ts.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new q,La=new q,Eo=new q,vi=new q,Ua=new q,bo=new q,Ia=new q;class Fu{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){La.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(La);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=vi.dot(this.direction),h=-vi.dot(Eo),l=vi.lengthSq(),u=Math.abs(1-o*o);let d,c,p,x;if(u>0)if(d=o*h-a,c=o*a-h,x=s*u,d>=0)if(c>=-x)if(c<=x){const v=1/u;d*=v,c*=v,p=d*(d+o*c+2*a)+c*(o*d+c+2*h)+l}else c=s,d=Math.max(0,-(o*c+a)),p=-d*d+c*(c+2*h)+l;else c=-s,d=Math.max(0,-(o*c+a)),p=-d*d+c*(c+2*h)+l;else c<=-x?(d=Math.max(0,-(-o*s+a)),c=d>0?-s:Math.min(Math.max(-s,-h),s),p=-d*d+c*(c+2*h)+l):c<=x?(d=0,c=Math.min(Math.max(-s,-h),s),p=c*(c+2*h)+l):(d=Math.max(0,-(o*s+a)),c=d>0?s:Math.min(Math.max(-s,-h),s),p=-d*d+c*(c+2*h)+l);else c=o>0?-s:s,d=Math.max(0,-(o*c+a)),p=-d*d+c*(c+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(La).addScaledVector(Eo,c),p}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const i=ei.dot(this.direction),r=ei.dot(ei)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,h;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return l>=0?(i=(t.min.x-c.x)*l,r=(t.max.x-c.x)*l):(i=(t.max.x-c.x)*l,r=(t.min.x-c.x)*l),u>=0?(s=(t.min.y-c.y)*u,o=(t.max.y-c.y)*u):(s=(t.max.y-c.y)*u,o=(t.min.y-c.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-c.z)*d,h=(t.max.z-c.z)*d):(a=(t.max.z-c.z)*d,h=(t.min.z-c.z)*d),i>h||a>r)||((a>i||i!==i)&&(i=a),(h<r||r!==r)&&(r=h),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,r,s){Ua.subVectors(e,t),bo.subVectors(i,t),Ia.crossVectors(Ua,bo);let o=this.direction.dot(Ia),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);const h=a*this.direction.dot(bo.crossVectors(vi,bo));if(h<0)return null;const l=a*this.direction.dot(Ua.cross(vi));if(l<0||h+l>o)return null;const u=-a*vi.dot(Ia);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,r,s,o,a,h,l,u,d,c,p,x,v,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,h,l,u,d,c,p,x,v,m)}set(t,e,i,r,s,o,a,h,l,u,d,c,p,x,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=h,f[2]=l,f[6]=u,f[10]=d,f[14]=c,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Ar.setFromMatrixColumn(t,0).length(),s=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const c=o*u,p=o*d,x=a*u,v=a*d;e[0]=h*u,e[4]=-h*d,e[8]=l,e[1]=p+x*l,e[5]=c-v*l,e[9]=-a*h,e[2]=v-c*l,e[6]=x+p*l,e[10]=o*h}else if(t.order==="YXZ"){const c=h*u,p=h*d,x=l*u,v=l*d;e[0]=c+v*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=v+c*a,e[10]=o*h}else if(t.order==="ZXY"){const c=h*u,p=h*d,x=l*u,v=l*d;e[0]=c-v*a,e[4]=-o*d,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=v-c*a,e[2]=-o*l,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){const c=o*u,p=o*d,x=a*u,v=a*d;e[0]=h*u,e[4]=x*l-p,e[8]=c*l+v,e[1]=h*d,e[5]=v*l+c,e[9]=p*l-x,e[2]=-l,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){const c=o*h,p=o*l,x=a*h,v=a*l;e[0]=h*u,e[4]=v-c*d,e[8]=x*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+x,e[10]=c-v*d}else if(t.order==="XZY"){const c=o*h,p=o*l,x=a*h,v=a*l;e[0]=h*u,e[4]=-d,e[8]=l*u,e[1]=c*d+v,e[5]=o*u,e[9]=p*d-x,e[2]=x*d-p,e[6]=a*u,e[10]=v*d+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,lp)}lookAt(t,e,i){const r=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Si.crossVectors(i,en),Si.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Si.crossVectors(i,en)),Si.normalize(),To.crossVectors(en,Si),r[0]=Si.x,r[4]=To.x,r[8]=en.x,r[1]=Si.y,r[5]=To.y,r[9]=en.y,r[2]=Si.z,r[6]=To.z,r[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],h=i[8],l=i[12],u=i[1],d=i[5],c=i[9],p=i[13],x=i[2],v=i[6],m=i[10],f=i[14],A=i[3],M=i[7],T=i[11],g=i[15],E=r[0],w=r[4],L=r[8],_=r[12],y=r[1],R=r[5],F=r[9],V=r[13],N=r[2],I=r[6],j=r[10],k=r[14],H=r[3],P=r[7],O=r[11],U=r[15];return s[0]=o*E+a*y+h*N+l*H,s[4]=o*w+a*R+h*I+l*P,s[8]=o*L+a*F+h*j+l*O,s[12]=o*_+a*V+h*k+l*U,s[1]=u*E+d*y+c*N+p*H,s[5]=u*w+d*R+c*I+p*P,s[9]=u*L+d*F+c*j+p*O,s[13]=u*_+d*V+c*k+p*U,s[2]=x*E+v*y+m*N+f*H,s[6]=x*w+v*R+m*I+f*P,s[10]=x*L+v*F+m*j+f*O,s[14]=x*_+v*V+m*k+f*U,s[3]=A*E+M*y+T*N+g*H,s[7]=A*w+M*R+T*I+g*P,s[11]=A*L+M*F+T*j+g*O,s[15]=A*_+M*V+T*k+g*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],h=t[9],l=t[13],u=t[2],d=t[6],c=t[10],p=t[14],x=t[3],v=t[7],m=t[11],f=t[15];return x*(+s*h*d-r*l*d-s*a*c+i*l*c+r*a*p-i*h*p)+v*(+e*h*p-e*l*c+s*o*c-r*o*p+r*l*u-s*h*u)+m*(+e*l*d-e*a*p-s*o*d+i*o*p+s*a*u-i*l*u)+f*(-r*a*u-e*h*d+e*a*c+r*o*d-i*o*c+i*h*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],d=t[9],c=t[10],p=t[11],x=t[12],v=t[13],m=t[14],f=t[15],A=d*m*l-v*c*l+v*h*p-a*m*p-d*h*f+a*c*f,M=x*c*l-u*m*l-x*h*p+o*m*p+u*h*f-o*c*f,T=u*v*l-x*d*l+x*a*p-o*v*p-u*a*f+o*d*f,g=x*d*h-u*v*h-x*a*c+o*v*c+u*a*m-o*d*m,E=e*A+i*M+r*T+s*g;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return t[0]=A*w,t[1]=(v*c*s-d*m*s-v*r*p+i*m*p+d*r*f-i*c*f)*w,t[2]=(a*m*s-v*h*s+v*r*l-i*m*l-a*r*f+i*h*f)*w,t[3]=(d*h*s-a*c*s-d*r*l+i*c*l+a*r*p-i*h*p)*w,t[4]=M*w,t[5]=(u*m*s-x*c*s+x*r*p-e*m*p-u*r*f+e*c*f)*w,t[6]=(x*h*s-o*m*s-x*r*l+e*m*l+o*r*f-e*h*f)*w,t[7]=(o*c*s-u*h*s+u*r*l-e*c*l-o*r*p+e*h*p)*w,t[8]=T*w,t[9]=(x*d*s-u*v*s-x*i*p+e*v*p+u*i*f-e*d*f)*w,t[10]=(o*v*s-x*a*s+x*i*l-e*v*l-o*i*f+e*a*f)*w,t[11]=(u*a*s-o*d*s-u*i*l+e*d*l+o*i*p-e*a*p)*w,t[12]=g*w,t[13]=(u*v*r-x*d*r+x*i*c-e*v*c-u*i*m+e*d*m)*w,t[14]=(x*a*r-o*v*r-x*i*h+e*v*h+o*i*m-e*a*m)*w,t[15]=(o*d*r-u*a*r+u*i*h-e*d*h-o*i*c+e*a*c)*w,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,h=t.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*h,l*h+r*a,0,l*a+r*h,u*a+i,u*h-r*o,0,l*h-r*a,u*h+r*o,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,h=e._w,l=s+s,u=o+o,d=a+a,c=s*l,p=s*u,x=s*d,v=o*u,m=o*d,f=a*d,A=h*l,M=h*u,T=h*d,g=i.x,E=i.y,w=i.z;return r[0]=(1-(v+f))*g,r[1]=(p+T)*g,r[2]=(x-M)*g,r[3]=0,r[4]=(p-T)*E,r[5]=(1-(c+f))*E,r[6]=(m+A)*E,r[7]=0,r[8]=(x+M)*w,r[9]=(m-A)*w,r[10]=(1-(c+v))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Ar.set(r[0],r[1],r[2]).length();const o=Ar.set(r[4],r[5],r[6]).length(),a=Ar.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],vn.copy(this);const l=1/s,u=1/o,d=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,e.setFromRotationMatrix(vn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Yn,h=!1){const l=this.elements,u=2*s/(e-t),d=2*s/(i-r),c=(e+t)/(e-t),p=(i+r)/(i-r);let x,v;if(h)x=s/(o-s),v=o*s/(o-s);else if(a===Yn)x=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ra)x=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Yn,h=!1){const l=this.elements,u=2/(e-t),d=2/(i-r),c=-(e+t)/(e-t),p=-(i+r)/(i-r);let x,v;if(h)x=1/(o-s),v=o/(o-s);else if(a===Yn)x=-2/(o-s),v=-(o+s)/(o-s);else if(a===ra)x=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ar=new q,vn=new fe,ap=new q(0,0,0),lp=new q(1,1,1),Si=new q,To=new q,en=new q,lh=new fe,ch=new mr;class Zn{constructor(t=0,e=0,i=0,r=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],h=r[1],l=r[5],u=r[9],d=r[2],c=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Ou{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cp=0;const hh=new q,wr=new mr,ni=new fe,Ao=new q,As=new q,hp=new q,up=new mr,uh=new q(1,0,0),fh=new q(0,1,0),dh=new q(0,0,1),ph={type:"added"},fp={type:"removed"},Rr={type:"childadded",child:null},Na={type:"childremoved",child:null};class Te extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new q,e=new Zn,i=new mr,r=new q(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new fe},normalMatrix:{value:new Gt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(As,Ao,this.up):ni.lookAt(Ao,As,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(ni),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){const d=h[l];s(t.shapes,d)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(s(t.materials,this.material[h]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];r.animations.push(s(t.animations,h))}}if(e){const a=o(t.geometries),h=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),c=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){const h=[];for(const l in a){const u=a[l];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Te.DEFAULT_UP=new q(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new q,ii=new q,Fa=new q,ri=new q,Cr=new q,Pr=new q,mh=new q,Oa=new q,ka=new q,Ba=new q,za=new _e,Ha=new _e,Va=new _e;class dn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Sn.subVectors(t,e),r.cross(Sn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Sn.subVectors(r,e),ii.subVectors(i,e),Fa.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(ii),h=Sn.dot(Fa),l=ii.dot(ii),u=ii.dot(Fa),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const c=1/d,p=(l*h-a*u)*c,x=(o*u-a*h)*c;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,r,s,o,a,h){return this.getBarycoord(t,e,i,r,ri)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ri.x),h.addScaledVector(o,ri.y),h.addScaledVector(a,ri.z),h)}static getInterpolatedAttribute(t,e,i,r,s,o){return za.setScalar(0),Ha.setScalar(0),Va.setScalar(0),za.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,i),Va.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(za,s.x),o.addScaledVector(Ha,s.y),o.addScaledVector(Va,s.z),o}static isFrontFacing(t,e,i,r){return Sn.subVectors(i,e),ii.subVectors(t,e),Sn.cross(ii).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Sn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return dn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Cr.subVectors(r,i),Pr.subVectors(s,i),Oa.subVectors(t,i);const h=Cr.dot(Oa),l=Pr.dot(Oa);if(h<=0&&l<=0)return e.copy(i);ka.subVectors(t,r);const u=Cr.dot(ka),d=Pr.dot(ka);if(u>=0&&d<=u)return e.copy(r);const c=h*d-u*l;if(c<=0&&h>=0&&u<=0)return o=h/(h-u),e.copy(i).addScaledVector(Cr,o);Ba.subVectors(t,s);const p=Cr.dot(Ba),x=Pr.dot(Ba);if(x>=0&&p<=x)return e.copy(s);const v=p*l-h*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Pr,a);const m=u*x-p*d;if(m<=0&&d-u>=0&&p-x>=0)return mh.subVectors(s,r),a=(d-u)/(d-u+(p-x)),e.copy(r).addScaledVector(mh,a);const f=1/(m+v+c);return o=v*f,a=c*f,e.copy(i).addScaledVector(Cr,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Ga(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Jt.workingColorSpace){if(t=yc(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ga(o,s,t+1/3),this.g=Ga(o,s,t),this.b=Ga(o,s,t-1/3)}return Jt.colorSpaceToWorking(this,r),this}setStyle(t,e=Ve){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=ku[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Jt.workingToColorSpace(Ie.copy(this),t),Math.round(qt(Ie.r*255,0,255))*65536+Math.round(qt(Ie.g*255,0,255))*256+Math.round(qt(Ie.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ie.copy(this),e);const i=Ie.r,r=Ie.g,s=Ie.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let h,l;const u=(a+o)/2;if(a===o)h=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:h=(r-s)/d+(r<s?6:0);break;case r:h=(s-i)/d+2;break;case s:h=(i-r)/d+4;break}h/=6}return t.h=h,t.s=l,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Ve){Jt.workingToColorSpace(Ie.copy(this),t);const e=Ie.r,i=Ie.g,r=Ie.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(wo);const i=Ys(yi.h,wo.h,e),r=Ys(yi.s,wo.s,e),s=Ys(yi.l,wo.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new jt;jt.NAMES=ku;let dp=0;class vs extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=ns,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=_l,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const h=s[a];delete h.metadata,o.push(h)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class po extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new q,Ro=new Nt;let pp=0;class _n{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}}class Bu extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zu extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class on extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}}let mp=0;const cn=new fe,Wa=new Te,Dr=new q,nn=new Vi,ws=new Vi,Ce=new q;class Jn extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?zu:Bu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Gt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new on(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(nn.min,ws.min),nn.expandByPoint(Ce),Ce.addVectors(nn.max,ws.max),nn.expandByPoint(Ce)):(nn.expandByPoint(ws.min),nn.expandByPoint(ws.max))}nn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ce.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ce));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],h=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ce.fromBufferAttribute(a,l),h&&(Dr.fromBufferAttribute(t,l),Ce.add(Dr)),r=Math.max(r,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let L=0;L<i.count;L++)a[L]=new q,h[L]=new q;const l=new q,u=new q,d=new q,c=new Nt,p=new Nt,x=new Nt,v=new q,m=new q;function f(L,_,y){l.fromBufferAttribute(i,L),u.fromBufferAttribute(i,_),d.fromBufferAttribute(i,y),c.fromBufferAttribute(s,L),p.fromBufferAttribute(s,_),x.fromBufferAttribute(s,y),u.sub(l),d.sub(l),p.sub(c),x.sub(c);const R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[L].add(v),a[_].add(v),a[y].add(v),h[L].add(m),h[_].add(m),h[y].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,_=A.length;L<_;++L){const y=A[L],R=y.start,F=y.count;for(let V=R,N=R+F;V<N;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const M=new q,T=new q,g=new q,E=new q;function w(L){g.fromBufferAttribute(r,L),E.copy(g);const _=a[L];M.copy(_),M.sub(g.multiplyScalar(g.dot(_))).normalize(),T.crossVectors(E,_);const R=T.dot(h[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,_=A.length;L<_;++L){const y=A[L],R=y.start,F=y.count;for(let V=R,N=R+F;V<N;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);const r=new q,s=new q,o=new q,a=new q,h=new q,l=new q,u=new q,d=new q;if(t)for(let c=0,p=t.count;c<p;c+=3){const x=t.getX(c+0),v=t.getX(c+1),m=t.getX(c+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,x),h.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),h.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,h.x,h.y,h.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let c=0,p=e.count;c<p;c+=3)r.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,h){const l=a.array,u=a.itemSize,d=a.normalized,c=new l.constructor(h.length*u);let p=0,x=0;for(let v=0,m=h.length;v<m;v++){a.isInterleavedBufferAttribute?p=h[v]*a.data.stride+a.offset:p=h[v]*u;for(let f=0;f<u;f++)c[x++]=l[p++]}return new _n(c,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Jn,i=this.index.array,r=this.attributes;for(const a in r){const h=r[a],l=t(h,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const h=[],l=s[a];for(let u=0,d=l.length;u<d;u++){const c=l[u],p=t(c,i);h.push(p)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const h in i){const l=i[h];t.data.attributes[h]=l.toJSON(t.data)}const r={};let s=!1;for(const h in this.morphAttributes){const l=this.morphAttributes[h],u=[];for(let d=0,c=l.length;d<c;d++){const p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(r[h]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],d=s[l];for(let c=0,p=d.length;c<p;c++)u.push(d[c].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new fe,qi=new Fu,Co=new fo,_h=new q,Po=new q,Do=new q,Lo=new q,Xa=new q,Uo=new q,xh=new q,Io=new q;class Xe extends Te{constructor(t=new Jn,e=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Uo.set(0,0,0);for(let h=0,l=s.length;h<l;h++){const u=a[h],d=s[h];u!==0&&(Xa.fromBufferAttribute(d,t),o?Uo.addScaledVector(Xa,u):Uo.addScaledVector(Xa.sub(e),u))}e.add(Uo)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),qi.copy(t.ray).recast(t.near),!(Co.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Co,_h)===null||qi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(gh.copy(s).invert(),qi.copy(t.ray).applyMatrix4(gh),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,c=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=c.length;x<v;x++){const m=c[x],f=o[m.materialIndex],A=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let T=A,g=M;T<g;T+=3){const E=a.getX(T),w=a.getX(T+1),L=a.getX(T+2);r=No(this,f,t,i,l,u,d,E,w,L),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){const A=a.getX(m),M=a.getX(m+1),T=a.getX(m+2);r=No(this,o,t,i,l,u,d,A,M,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let x=0,v=c.length;x<v;x++){const m=c[x],f=o[m.materialIndex],A=Math.max(m.start,p.start),M=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let T=A,g=M;T<g;T+=3){const E=T,w=T+1,L=T+2;r=No(this,f,t,i,l,u,d,E,w,L),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,p.start),v=Math.min(h.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){const A=m,M=m+1,T=m+2;r=No(this,o,t,i,l,u,d,A,M,T),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function gp(n,t,e,i,r,s,o,a){let h;if(t.side===Je?h=i.intersectTriangle(o,s,r,!0,a):h=i.intersectTriangle(r,s,o,t.side===Bi,a),h===null)return null;Io.copy(a),Io.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Io);return l<e.near||l>e.far?null:{distance:l,point:Io.clone(),object:n}}function No(n,t,e,i,r,s,o,a,h,l){n.getVertexPosition(a,Po),n.getVertexPosition(h,Do),n.getVertexPosition(l,Lo);const u=gp(n,t,e,i,Po,Do,Lo,xh);if(u){const d=new q;dn.getBarycoord(xh,Po,Do,Lo,d),r&&(u.uv=dn.getInterpolatedAttribute(r,a,h,l,d,new Nt)),s&&(u.uv1=dn.getInterpolatedAttribute(s,a,h,l,d,new Nt)),o&&(u.normal=dn.getInterpolatedAttribute(o,a,h,l,d,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const c={a,b:h,c:l,normal:new q,materialIndex:0};dn.getNormal(Po,Do,Lo,c.normal),u.face=c,u.barycoord=d}return u}class xr extends Jn{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const h=[],l=[],u=[],d=[];let c=0,p=0;x("z","y","x",-1,-1,i,e,t,o,s,0),x("z","y","x",1,-1,i,e,-t,o,s,1),x("x","z","y",1,1,t,i,e,r,o,2),x("x","z","y",1,-1,t,i,-e,r,o,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(h),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(d,2));function x(v,m,f,A,M,T,g,E,w,L,_){const y=T/w,R=g/L,F=T/2,V=g/2,N=E/2,I=w+1,j=L+1;let k=0,H=0;const P=new q;for(let O=0;O<j;O++){const U=O*R-V;for(let $=0;$<I;$++){const Q=$*y-F;P[v]=Q*A,P[m]=U*M,P[f]=N,l.push(P.x,P.y,P.z),P[v]=0,P[m]=0,P[f]=E>0?1:-1,u.push(P.x,P.y,P.z),d.push($/w),d.push(1-O/L),k+=1}}for(let O=0;O<L;O++)for(let U=0;U<w;U++){const $=c+U+I*O,Q=c+U+I*(O+1),et=c+(U+1)+I*(O+1),nt=c+(U+1)+I*O;h.push($,Q,nt),h.push(Q,et,nt),H+=6}a.addGroup(p,H,_),p+=H,c+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function ze(n){const t={};for(let e=0;e<n.length;e++){const i=ms(n[e]);for(const r in i)t[r]=i[r]}return t}function _p(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const xp={clone:ms,merge:ze};var Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Vu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new q,Mh=new Nt,vh=new Nt;class fn extends Vu{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,vh),e.subVectors(vh,Mh)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/h,e-=o.offsetY*i/l,r*=o.width/h,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Lr=-90,Ur=1;class Sp extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(Lr,Ur,t,e);r.layers=this.layers,this.add(r);const s=new fn(Lr,Ur,t,e);s.layers=this.layers,this.add(s);const o=new fn(Lr,Ur,t,e);o.layers=this.layers,this.add(o);const a=new fn(Lr,Ur,t,e);a.layers=this.layers,this.add(a);const h=new fn(Lr,Ur,t,e);h.layers=this.layers,this.add(h);const l=new fn(Lr,Ur,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,h]=e;for(const l of e)this.remove(l);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,h,l,u]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,h),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(d,c,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Gu extends Le{constructor(t=[],e=fs,i,r,s,o,a,h,l,u){super(t,e,i,r,s,o,a,h,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yp extends gr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Gu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xr(5,5,5),s=new zi({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Ni});s.uniforms.tEquirect.value=e;const o=new Xe(r,s),a=e.minFilter;return e.minFilter===cr&&(e.minFilter=Rn),new Sp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class qn extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ep={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],c=u.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&c>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&c<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return a!==null&&(a.visible=r!==null),h!==null&&(h.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class bc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new bc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bp extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new q;class oa{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),r=ne(r,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wu extends vs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ir;const Rs=new q,Nr=new q,Fr=new q,Or=new Nt,Cs=new Nt,Xu=new fe,Fo=new q,Ps=new q,Oo=new q,Sh=new Nt,qa=new Nt,yh=new Nt;class Ap extends Te{constructor(t=new Wu){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new Jn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tp(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new oa(i,3,0,!1)),Ir.setAttribute("uv",new oa(i,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new Nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Fr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ko(Fo.set(-.5,-.5,0),Fr,o,Nr,r,s),ko(Ps.set(.5,-.5,0),Fr,o,Nr,r,s),ko(Oo.set(.5,.5,0),Fr,o,Nr,r,s),Sh.set(0,0),qa.set(1,0),yh.set(1,1);let a=t.ray.intersectTriangle(Fo,Ps,Oo,!1,Rs);if(a===null&&(ko(Ps.set(-.5,.5,0),Fr,o,Nr,r,s),qa.set(0,1),a=t.ray.intersectTriangle(Fo,Oo,Ps,!1,Rs),a===null))return;const h=t.ray.origin.distanceTo(Rs);h<t.near||h>t.far||e.push({distance:h,point:Rs.clone(),uv:dn.getInterpolation(Rs,Fo,Ps,Oo,Sh,qa,yh,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ko(n,t,e,i,r,s){Or.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Cs.x=s*Or.x-r*Or.y,Cs.y=r*Or.x+s*Or.y):Cs.copy(Or),n.copy(t),n.x+=Cs.x,n.y+=Cs.y,n.applyMatrix4(Xu)}class Tc extends Le{constructor(t=null,e=1,i=1,r,s,o,a,h,l=Ye,u=Ye,d,c){super(null,o,a,h,l,u,r,s,d,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eh extends _n{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const kr=new fe,bh=new fe,Bo=[],Th=new Vi,wp=new fe,Ds=new Xe,Ls=new fo;class Yu extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,wp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),Th.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Th)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),Ls.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),t.ray.intersectsSphere(Ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,kr),bh.multiplyMatrices(i,kr),Ds.matrixWorld=bh,Ds.raycast(t,Bo);for(let o=0,a=Bo.length;o<a;o++){const h=Bo[o];h.instanceId=s,h.object=this,e.push(h)}Bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Eh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(r*this.count),r,this.count,xc,Xn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,h=r*t;s[h]=a,s.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ja=new q,Rp=new q,Cp=new Gt;class Pi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=ja.subVectors(i,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ja),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cp.getNormalMatrix(t),r=this.coplanarPoint(ja).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new fo,Pp=new Nt(.5,.5),zo=new q;class Ac{constructor(t=new Pi,e=new Pi,i=new Pi,r=new Pi,s=new Pi,o=new Pi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],h=s[2],l=s[3],u=s[4],d=s[5],c=s[6],p=s[7],x=s[8],v=s[9],m=s[10],f=s[11],A=s[12],M=s[13],T=s[14],g=s[15];if(r[0].setComponents(l-o,p-u,f-x,g-A).normalize(),r[1].setComponents(l+o,p+u,f+x,g+A).normalize(),r[2].setComponents(l+a,p+d,f+v,g+M).normalize(),r[3].setComponents(l-a,p-d,f-v,g-M).normalize(),i)r[4].setComponents(h,c,m,T).normalize(),r[5].setComponents(l-h,p-c,f-m,g-T).normalize();else if(r[4].setComponents(l-h,p-c,f-m,g-T).normalize(),e===Yn)r[5].setComponents(l+h,p+c,f+m,g+T).normalize();else if(e===ra)r[5].setComponents(h,c,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);const e=Pp.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(zo.x=r.normal.x>0?t.max.x:t.min.x,zo.y=r.normal.y>0?t.max.y:t.min.y,zo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dp extends Le{constructor(t,e,i,r,s,o,a,h,l){super(t,e,i,r,s,o,a,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qu extends Le{constructor(t,e,i=pr,r,s,o,a=Ye,h=Ye,l,u=io,d=1){if(u!==io&&u!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:t,height:e,depth:d};super(c,r,s,o,a,h,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ec(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ju extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class wc extends Jn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],h=[],l=new q,u=new Nt;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let d=0,c=3;d<=e;d++,c+=3){const p=i+d/e*r;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[c]/t+1)/2,u.y=(o[c+1]/t+1)/2,h.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new on(o,3)),this.setAttribute("normal",new on(a,3)),this.setAttribute("uv",new on(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mo extends Jn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),h=Math.floor(r),l=a+1,u=h+1,d=t/a,c=e/h,p=[],x=[],v=[],m=[];for(let f=0;f<u;f++){const A=f*c-o;for(let M=0;M<l;M++){const T=M*d-s;x.push(T,-A,0),v.push(0,0,1),m.push(M/a),m.push(1-f/h)}}for(let f=0;f<h;f++)for(let A=0;A<a;A++){const M=A+l*f,T=A+l*(f+1),g=A+1+l*(f+1),E=A+1+l*f;p.push(M,T,E),p.push(T,g,E)}this.setIndex(p),this.setAttribute("position",new on(x,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.width,t.height,t.widthSegments,t.heightSegments)}}class rc extends vs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lp extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Up extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $u extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ip extends $u{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $a=new fe,Ah=new q,wh=new q;class Np{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ac,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Zu extends Vu{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,h=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Fp extends Np{constructor(){super(new Zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rh extends $u{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Fp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Op extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Ch{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kp extends _r{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ph(n,t,e,i){const r=Bp(i);switch(e){case Cu:return n*t;case xc:return n*t/r.components*r.byteLength;case Mc:return n*t/r.components*r.byteLength;case Du:return n*t*2/r.components*r.byteLength;case vc:return n*t*2/r.components*r.byteLength;case Pu:return n*t*3/r.components*r.byteLength;case Cn:return n*t*4/r.components*r.byteLength;case Sc:return n*t*4/r.components*r.byteLength;case Zo:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(n,16)*Math.max(t,8)/4;case Cl:case Dl:return Math.max(n,8)*Math.max(t,8)/2;case Ul:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Kl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ec:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bp(n){switch(n){case $n:case Tu:return{byteLength:1,components:1};case eo:case Au:case uo:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case pr:case mc:case Xn:return{byteLength:4,components:1};case wu:case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);function Ku(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function zp(n){const t=new WeakMap;function e(a,h){const l=a.array,u=a.usage,d=l.byteLength,c=n.createBuffer();n.bindBuffer(h,c),n.bufferData(h,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:c,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,h,l){const u=h.array,d=h.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,x)=>p.start-x.start);let c=0;for(let p=1;p<d.length;p++){const x=d[c],v=d[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++c,d[c]=v)}d.length=c+1;for(let p=0,x=d.length;p<x;p++){const v=d[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,h),l.version=a.version}}return{get:r,remove:s,update:o}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,em=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Bm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Zm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,T0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,q0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,og=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ug=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:Hp,alphahash_pars_fragment:Vp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:Yp,aomap_fragment:qp,aomap_pars_fragment:jp,batching_pars_vertex:$p,batching_vertex:Zp,begin_vertex:Kp,beginnormal_vertex:Jp,bsdfs:Qp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:rm,clipping_planes_vertex:sm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:lm,color_vertex:cm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:Mm,envmap_common_pars_fragment:vm,envmap_pars_fragment:Sm,envmap_pars_vertex:ym,envmap_physical_pars_fragment:Um,envmap_vertex:Em,fog_vertex:bm,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:wm,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Lm,lights_toon_fragment:Im,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:km,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:Ym,map_fragment:qm,map_pars_fragment:jm,map_particle_fragment:$m,map_particle_pars_fragment:Zm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Qm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:r0,normal_fragment_maps:s0,normal_pars_fragment:o0,normal_pars_vertex:a0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:d0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:_0,dithering_fragment:x0,dithering_pars_fragment:M0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:E0,shadowmap_vertex:b0,shadowmask_pars_fragment:T0,skinbase_vertex:A0,skinning_pars_vertex:w0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:P0,specularmap_pars_fragment:D0,tonemapping_fragment:L0,tonemapping_pars_fragment:U0,transmission_fragment:I0,transmission_pars_fragment:N0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:k0,worldpos_vertex:B0,background_vert:z0,background_frag:H0,backgroundCube_vert:V0,backgroundCube_frag:G0,cube_vert:W0,cube_frag:X0,depth_vert:Y0,depth_frag:q0,distanceRGBA_vert:j0,distanceRGBA_frag:$0,equirect_vert:Z0,equirect_frag:K0,linedashed_vert:J0,linedashed_frag:Q0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:rg,meshmatcap_frag:sg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:_g,sprite_vert:xg,sprite_frag:Mg},_t={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Gn={basic:{uniforms:ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:ze([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:ze([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:ze([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:ze([_t.common,_t.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:ze([_t.lights,_t.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Gn.physical={uniforms:ze([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Ho={r:0,b:0,g:0},$i=new Zn,vg=new fe;function Sg(n,t,e,i,r,s,o){const a=new jt(0);let h=s===!0?0:1,l,u,d=null,c=0,p=null;function x(M){let T=M.isScene===!0?M.background:null;return T&&T.isTexture&&(T=(M.backgroundBlurriness>0?e:t).get(T)),T}function v(M){let T=!1;const g=x(M);g===null?f(a,h):g&&g.isColor&&(f(g,1),T=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,T){const g=x(T);g&&(g.isCubeTexture||g.mapping===xa)?(u===void 0&&(u=new Xe(new xr(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:ms(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),$i.copy(T.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler($i)),u.material.toneMapped=Jt.getTransfer(g.colorSpace)!==oe,(d!==g||c!==g.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=g,c=g.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Xe(new mo(2,2),new zi({name:"BackgroundMaterial",uniforms:ms(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(g.colorSpace)!==oe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||c!==g.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=g,c=g.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,T){M.getRGB(Ho,Hu(n)),i.buffers.color.setClear(Ho.r,Ho.g,Ho.b,T,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),h=T,f(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,f(a,h)},render:v,addToRenderList:m,dispose:A}}function yg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function a(y,R,F,V,N){let I=!1;const j=d(V,F,R);s!==j&&(s=j,l(s.object)),I=p(y,V,F,N),I&&x(y,V,F,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,T(y,R,F,V),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function h(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function d(y,R,F){const V=F.wireframe===!0;let N=i[y.id];N===void 0&&(N={},i[y.id]=N);let I=N[R.id];I===void 0&&(I={},N[R.id]=I);let j=I[V];return j===void 0&&(j=c(h()),I[V]=j),j}function c(y){const R=[],F=[],V=[];for(let N=0;N<e;N++)R[N]=0,F[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:V,object:y,attributes:{},index:null}}function p(y,R,F,V){const N=s.attributes,I=R.attributes;let j=0;const k=F.getAttributes();for(const H in k)if(k[H].location>=0){const O=N[H];let U=I[H];if(U===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),O===void 0||O.attribute!==U||U&&O.data!==U.data)return!0;j++}return s.attributesNum!==j||s.index!==V}function x(y,R,F,V){const N={},I=R.attributes;let j=0;const k=F.getAttributes();for(const H in k)if(k[H].location>=0){let O=I[H];O===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(O=y.instanceColor));const U={};U.attribute=O,O&&O.data&&(U.data=O.data),N[H]=U,j++}s.attributes=N,s.attributesNum=j,s.index=V}function v(){const y=s.newAttributes;for(let R=0,F=y.length;R<F;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){const F=s.newAttributes,V=s.enabledAttributes,N=s.attributeDivisors;F[y]=1,V[y]===0&&(n.enableVertexAttribArray(y),V[y]=1),N[y]!==R&&(n.vertexAttribDivisor(y,R),N[y]=R)}function A(){const y=s.newAttributes,R=s.enabledAttributes;for(let F=0,V=R.length;F<V;F++)R[F]!==y[F]&&(n.disableVertexAttribArray(F),R[F]=0)}function M(y,R,F,V,N,I,j){j===!0?n.vertexAttribIPointer(y,R,F,N,I):n.vertexAttribPointer(y,R,F,V,N,I)}function T(y,R,F,V){v();const N=V.attributes,I=F.getAttributes(),j=R.defaultAttributeValues;for(const k in I){const H=I[k];if(H.location>=0){let P=N[k];if(P===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(P=y.instanceColor)),P!==void 0){const O=P.normalized,U=P.itemSize,$=t.get(P);if($===void 0)continue;const Q=$.buffer,et=$.type,nt=$.bytesPerElement,B=et===n.INT||et===n.UNSIGNED_INT||P.gpuType===mc;if(P.isInterleavedBufferAttribute){const W=P.data,st=W.stride,lt=P.offset;if(W.isInstancedInterleavedBuffer){for(let ot=0;ot<H.locationSize;ot++)f(H.location+ot,W.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ot=0;ot<H.locationSize;ot++)M(H.location+ot,U/H.locationSize,et,O,st*nt,(lt+U/H.locationSize*ot)*nt,B)}else{if(P.isInstancedBufferAttribute){for(let W=0;W<H.locationSize;W++)f(H.location+W,P.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let W=0;W<H.locationSize;W++)m(H.location+W);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let W=0;W<H.locationSize;W++)M(H.location+W,U/H.locationSize,et,O,U*nt,U/H.locationSize*W*nt,B)}}else if(j!==void 0){const O=j[k];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(H.location,O);break;case 3:n.vertexAttrib3fv(H.location,O);break;case 4:n.vertexAttrib4fv(H.location,O);break;default:n.vertexAttrib1fv(H.location,O)}}}}A()}function g(){L();for(const y in i){const R=i[y];for(const F in R){const V=R[F];for(const N in V)u(V[N].object),delete V[N];delete R[F]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const F in R){const V=R[F];for(const N in V)u(V[N].object),delete V[N];delete R[F]}delete i[y.id]}function w(y){for(const R in i){const F=i[R];if(F[y.id]===void 0)continue;const V=F[y.id];for(const N in V)u(V[N].object),delete V[N];delete F[y.id]}}function L(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:g,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function Eg(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),e.update(u,i,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x];e.update(p,i,1)}function h(l,u,d,c){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],c[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,c,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v]*c[v];e.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function bg(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Cn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const L=w===uo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==$n&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Xn&&!L)}function h(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=h(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),g=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:g,maxSamples:E}}function Tg(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Pi,a=new Gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const p=d.length!==0||c||i!==0||r;return r=c,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,c){e=u(d,c,0)},this.setState=function(d,c,p){const x=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||x===null||x.length===0||s&&!m)s?u(null):l();else{const A=s?0:i,M=A*4;let T=f.clippingState||null;h.value=T,T=u(x,c,M,p);for(let g=0;g!==M;++g)T[g]=e[g];f.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,c,p,x){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=h.value,x!==!0||m===null){const f=p+v*4,A=c.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,T=p;M!==v;++M,T+=4)o.copy(d[M]).applyMatrix4(A,a),o.normal.toArray(m,T),m[T+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ag(n){let t=new WeakMap;function e(o,a){return a===Tl?o.mapping=fs:a===Al&&(o.mapping=ds),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tl||a===Al)if(t.has(o)){const h=t.get(o).texture;return e(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const l=new yp(h.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Kr=4,Dh=[.125,.215,.35,.446,.526,.582],or=20,Za=new Zu,Lh=new jt;let Ka=null,Ja=0,Qa=0,tl=!1;const ir=(1+Math.sqrt(5))/2,Br=1/ir,Uh=[new q(-ir,Br,0),new q(ir,Br,0),new q(-Br,0,ir),new q(Br,0,ir),new q(0,ir,-Br),new q(0,ir,Br),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],wg=new q;class Ih{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=wg}=s;Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,r,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,Ja,Qa),this._renderer.xr.enabled=tl,t.scissorTest=!1,Vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:uo,format:Cn,colorSpace:ps,depthBuffer:!1},r=Nh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(s)),this._blurMaterial=Cg(s,t,e)}return r}_compileMaterial(t){const e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,i,r,s){const h=new fn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,p=d.toneMapping;d.getClearColor(Lh),d.toneMapping=Fi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new po({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new Xe(new xr,v);let f=!1;const A=t.background;A?A.isColor&&(v.color.copy(A),t.background=null,f=!0):(v.color.copy(Lh),f=!0);for(let M=0;M<6;M++){const T=M%3;T===0?(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+u[M],s.y,s.z)):T===1?(h.up.set(0,0,l[M]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+u[M],s.z)):(h.up.set(0,l[M],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+u[M]));const g=this._cubeSize;Vo(r,T*g,M>2?g:0,g,g),d.setRenderTarget(r),f&&d.render(m,h),d.render(t,h)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=c,t.background=A}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===fs||t.mapping===ds;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const h=this._cubeSize;Vo(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,Za)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uh[(r-s-1)%Uh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Xe(this._lodPlanes[r],l),c=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*or-1),v=s/x,m=isFinite(s)?1+Math.floor(u*v):or;m>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);const f=[];let A=0;for(let w=0;w<or;++w){const L=w/v,_=Math.exp(-L*L/2);f.push(_),w===0?A+=_:w<m&&(A+=2*_)}for(let w=0;w<f.length;w++)f[w]=f[w]/A;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=f,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:M}=this;c.dTheta.value=x,c.mipInt.value=M-i;const T=this._sizeLods[r],g=3*T*(r>M-Kr?r-M+Kr:0),E=4*(this._cubeSize-T);Vo(e,g,E,3*T,2*T),h.setRenderTarget(e),h.render(d,Za)}}function Rg(n){const t=[],e=[],i=[];let r=n;const s=n-Kr+1+Dh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let h=1/a;o>n-Kr?h=Dh[o-n+Kr-1]:o===0&&(h=0),i.push(h);const l=1/(a-2),u=-l,d=1+l,c=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,x=6,v=3,m=2,f=1,A=new Float32Array(v*x*p),M=new Float32Array(m*x*p),T=new Float32Array(f*x*p);for(let E=0;E<p;E++){const w=E%3*2/3-1,L=E>2?0:-1,_=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];A.set(_,v*x*E),M.set(c,m*x*E);const y=[E,E,E,E,E,E];T.set(y,f*x*E)}const g=new Jn;g.setAttribute("position",new _n(A,v)),g.setAttribute("uv",new _n(M,m)),g.setAttribute("faceIndex",new _n(T,f)),t.push(g),r>Kr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Nh(n,t,e){const i=new gr(n,t,e);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vo(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Cg(n,t,e){const i=new Float32Array(or),r=new q(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Fh(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Oh(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Rc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const h=a.mapping,l=h===Tl||h===Al,u=h===fs||h===ds;if(l||u){let d=t.get(a);const c=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new Ih(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(e===null&&(e=new Ih(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let h=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&h++;return h===l}function s(a){const h=a.target;h.removeEventListener("dispose",s);const l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&oo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Lg(n,t,e,i){const r={},s=new WeakMap;function o(d){const c=d.target;c.index!==null&&t.remove(c.index);for(const x in c.attributes)t.remove(c.attributes[x]);c.removeEventListener("dispose",o),delete r[c.id];const p=s.get(c);p&&(t.remove(p),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(d,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,e.memory.geometries++),c}function h(d){const c=d.attributes;for(const p in c)t.update(c[p],n.ARRAY_BUFFER)}function l(d){const c=[],p=d.index,x=d.attributes.position;let v=0;if(p!==null){const A=p.array;v=p.version;for(let M=0,T=A.length;M<T;M+=3){const g=A[M+0],E=A[M+1],w=A[M+2];c.push(g,E,E,w,w,g)}}else if(x!==void 0){const A=x.array;v=x.version;for(let M=0,T=A.length/3-1;M<T;M+=3){const g=M+0,E=M+1,w=M+2;c.push(g,E,E,w,w,g)}}else return;const m=new(Iu(c)?zu:Bu)(c,1);m.version=v;const f=s.get(d);f&&t.remove(f),s.set(d,m)}function u(d){const c=s.get(d);if(c){const p=d.index;p!==null&&c.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:h,getWireframeAttribute:u}}function Ug(n,t,e){let i;function r(c){i=c}let s,o;function a(c){s=c.type,o=c.bytesPerElement}function h(c,p){n.drawElements(i,p,s,c*o),e.update(p,i,1)}function l(c,p,x){x!==0&&(n.drawElementsInstanced(i,p,s,c*o,x),e.update(p,i,x))}function u(c,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,c,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];e.update(m,i,1)}function d(c,p,x,v){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<c.length;f++)l(c[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,c,0,v,0,x);let f=0;for(let A=0;A<x;A++)f+=p[A]*v[A];e.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ig(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Ng(n,t,e){const i=new WeakMap,r=new _e;function s(o,a,h){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let c=i.get(a);if(c===void 0||c.count!==d){let y=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var p=y;c!==void 0&&c.texture.dispose();const x=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let T=0;x===!0&&(T=1),v===!0&&(T=2),m===!0&&(T=3);let g=a.attributes.position.count*T,E=1;g>t.maxTextureSize&&(E=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);const w=new Float32Array(g*E*4*d),L=new Nu(w,g,E,d);L.type=Xn,L.needsUpdate=!0;const _=T*4;for(let R=0;R<d;R++){const F=f[R],V=A[R],N=M[R],I=g*E*4*R;for(let j=0;j<F.count;j++){const k=j*_;x===!0&&(r.fromBufferAttribute(F,j),w[I+k+0]=r.x,w[I+k+1]=r.y,w[I+k+2]=r.z,w[I+k+3]=0),v===!0&&(r.fromBufferAttribute(V,j),w[I+k+4]=r.x,w[I+k+5]=r.y,w[I+k+6]=r.z,w[I+k+7]=0),m===!0&&(r.fromBufferAttribute(N,j),w[I+k+8]=r.x,w[I+k+9]=r.y,w[I+k+10]=r.z,w[I+k+11]=N.itemSize===4?r.w:1)}}c={count:d,texture:L,size:new Nt(g,E)},i.set(a,c),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const v=a.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",l)}h.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function Fg(n,t,e,i){let r=new WeakMap;function s(h){const l=i.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==l&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){const c=h.skeleton;r.get(c)!==l&&(c.update(),r.set(c,l))}return d}function o(){r=new WeakMap}function a(h){const l=h.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Ju=new Le,kh=new qu(1,1),Qu=new Nu,tf=new sp,ef=new Gu,Bh=[],zh=[],Hh=new Float32Array(16),Vh=new Float32Array(9),Gh=new Float32Array(4);function Ss(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Bh[r];if(s===void 0&&(s=new Float32Array(r),Bh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function we(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ma(n,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Og(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function Hg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(we(e,i))return;Gh.set(i),n.uniformMatrix2fv(this.addr,!1,Gh),Re(e,i)}}function Vg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(we(e,i))return;Vh.set(i),n.uniformMatrix3fv(this.addr,!1,Vh),Re(e,i)}}function Gg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(we(e,i))return;Hh.set(i),n.uniformMatrix4fv(this.addr,!1,Hh),Re(e,i)}}function Wg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function Yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function jg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function Zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function Jg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kh.compareFunction=Uu,s=kh):s=Ju,e.setTexture2D(t||s,r)}function Qg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||tf,r)}function t1(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||ef,r)}function e1(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Qu,r)}function n1(n){switch(n){case 5126:return Og;case 35664:return kg;case 35665:return Bg;case 35666:return zg;case 35674:return Hg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return Yg;case 35669:case 35673:return qg;case 5125:return jg;case 36294:return $g;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}function i1(n,t){n.uniform1fv(this.addr,t)}function r1(n,t){const e=Ss(t,this.size,2);n.uniform2fv(this.addr,e)}function s1(n,t){const e=Ss(t,this.size,3);n.uniform3fv(this.addr,e)}function o1(n,t){const e=Ss(t,this.size,4);n.uniform4fv(this.addr,e)}function a1(n,t){const e=Ss(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l1(n,t){const e=Ss(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c1(n,t){const e=Ss(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h1(n,t){n.uniform1iv(this.addr,t)}function u1(n,t){n.uniform2iv(this.addr,t)}function f1(n,t){n.uniform3iv(this.addr,t)}function d1(n,t){n.uniform4iv(this.addr,t)}function p1(n,t){n.uniform1uiv(this.addr,t)}function m1(n,t){n.uniform2uiv(this.addr,t)}function g1(n,t){n.uniform3uiv(this.addr,t)}function _1(n,t){n.uniform4uiv(this.addr,t)}function x1(n,t,e){const i=this.cache,r=t.length,s=Ma(e,r);we(i,s)||(n.uniform1iv(this.addr,s),Re(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ju,s[o])}function M1(n,t,e){const i=this.cache,r=t.length,s=Ma(e,r);we(i,s)||(n.uniform1iv(this.addr,s),Re(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||tf,s[o])}function v1(n,t,e){const i=this.cache,r=t.length,s=Ma(e,r);we(i,s)||(n.uniform1iv(this.addr,s),Re(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||ef,s[o])}function S1(n,t,e){const i=this.cache,r=t.length,s=Ma(e,r);we(i,s)||(n.uniform1iv(this.addr,s),Re(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Qu,s[o])}function y1(n){switch(n){case 5126:return i1;case 35664:return r1;case 35665:return s1;case 35666:return o1;case 35674:return a1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return S1}}class E1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n1(e.type)}}class b1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y1(e.type)}}class T1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const el=/(\w+)(\])?(\[|\.)?/g;function Wh(n,t){n.seq.push(t),n.map[t.id]=t}function A1(n,t,e){const i=n.name,r=i.length;for(el.lastIndex=0;;){const s=el.exec(i),o=el.lastIndex;let a=s[1];const h=s[2]==="]",l=s[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===r){Wh(e,l===void 0?new E1(a,n,t):new b1(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new T1(a),Wh(e,d)),e=d}}}class ta{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);A1(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function Xh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const w1=37297;let R1=0;function C1(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Yh=new Gt;function P1(n){Jt._getMatrix(Yh,Jt.workingColorSpace,n);const t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+C1(n.getShaderSource(t),a)}else return s}function D1(n,t){const e=P1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L1(n,t){let e;switch(t){case xd:e="Linear";break;case Md:e="Reinhard";break;case vd:e="Cineon";break;case Sd:e="ACESFilmic";break;case Ed:e="AgX";break;case bd:e="Neutral";break;case yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Go=new q;function U1(){Jt.getLuminanceCoefficients(Go);const n=Go.x.toFixed(4),t=Go.y.toFixed(4),e=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function N1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function F1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Vs(n){return n!==""}function jh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(n){return n.replace(O1,B1)}const k1=new Map;function B1(n,t){let e=Xt[t];if(e===void 0){const i=k1.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}const z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(n){return n.replace(z1,H1)}function H1(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function V1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function G1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function X1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case gd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function Y1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function q1(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const h=V1(e),l=G1(e),u=W1(e),d=X1(e),c=Y1(e),p=I1(e),x=N1(s),v=r.createProgram();let m,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Vs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Vs).join(`
`),f.length>0&&(f+=`
`)):(m=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),f=[Kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,D1("linearToOutputTexel",e.outputColorSpace),U1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),o=sc(o),o=jh(o,e),o=$h(o,e),a=sc(a),a=jh(a,e),a=$h(a,e),o=Zh(o),a=Zh(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=A+m+o,T=A+f+a,g=Xh(r,r.VERTEX_SHADER,M),E=Xh(r,r.FRAGMENT_SHADER,T);r.attachShader(v,g),r.attachShader(v,E),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(R){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(v)||"",V=r.getShaderInfoLog(g)||"",N=r.getShaderInfoLog(E)||"",I=F.trim(),j=V.trim(),k=N.trim();let H=!0,P=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,g,E);else{const O=qh(r,g,"vertex"),U=qh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+O+`
`+U)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(j===""||k==="")&&(P=!1);P&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:j,prefix:m},fragmentShader:{log:k,prefix:f}})}r.deleteShader(g),r.deleteShader(E),L=new ta(r,v),_=F1(r,v)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,w1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=g,this.fragmentShader=E,this}let j1=0;class $1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Z1(t),e.set(t,i)),i}}class Z1{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}}function K1(n,t,e,i,r,s,o){const a=new Ou,h=new $1,l=new Set,u=[],d=r.logarithmicDepthBuffer,c=r.vertexTextures;let p=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,R,F,V){const N=F.fog,I=V.geometry,j=_.isMeshStandardMaterial?F.environment:null,k=(_.isMeshStandardMaterial?e:t).get(_.envMap||j),H=k&&k.mapping===xa?k.image.height:null,P=x[_.type];_.precision!==null&&(p=r.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,U=O!==void 0?O.length:0;let $=0;I.morphAttributes.position!==void 0&&($=1),I.morphAttributes.normal!==void 0&&($=2),I.morphAttributes.color!==void 0&&($=3);let Q,et,nt,B;if(P){const ee=Gn[P];Q=ee.vertexShader,et=ee.fragmentShader}else Q=_.vertexShader,et=_.fragmentShader,h.update(_),nt=h.getVertexShaderID(_),B=h.getFragmentShaderID(_);const W=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),lt=V.isInstancedMesh===!0,ot=V.isBatchedMesh===!0,vt=!!_.map,Bt=!!_.matcap,D=!!k,Vt=!!_.aoMap,Et=!!_.lightMap,Rt=!!_.bumpMap,mt=!!_.normalMap,Wt=!!_.displacementMap,St=!!_.emissiveMap,Ft=!!_.metalnessMap,te=!!_.roughnessMap,$t=_.anisotropy>0,C=_.clearcoat>0,S=_.dispersion>0,Y=_.iridescence>0,tt=_.sheen>0,rt=_.transmission>0,Z=$t&&!!_.anisotropyMap,dt=C&&!!_.clearcoatMap,ft=C&&!!_.clearcoatNormalMap,At=C&&!!_.clearcoatRoughnessMap,Ct=Y&&!!_.iridescenceMap,ct=Y&&!!_.iridescenceThicknessMap,xt=tt&&!!_.sheenColorMap,Ut=tt&&!!_.sheenRoughnessMap,Pt=!!_.specularMap,gt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,z=rt&&!!_.transmissionMap,ht=rt&&!!_.thicknessMap,pt=!!_.gradientMap,yt=!!_.alphaMap,at=_.alphaTest>0,it=!!_.alphaHash,Tt=!!_.extensions;let zt=Fi;_.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(zt=n.toneMapping);const re={shaderID:P,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:et,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ot,batchingColor:ot&&V._colorsTexture!==null,instancing:lt,instancingColor:lt&&V.instanceColor!==null,instancingMorph:lt&&V.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ps,alphaToCoverage:!!_.alphaToCoverage,map:vt,matcap:Bt,envMap:D,envMapMode:D&&k.mapping,envMapCubeUVHeight:H,aoMap:Vt,lightMap:Et,bumpMap:Rt,normalMap:mt,displacementMap:c&&Wt,emissiveMap:St,normalMapObjectSpace:mt&&_.normalMapType===Rd,normalMapTangentSpace:mt&&_.normalMapType===Lu,metalnessMap:Ft,roughnessMap:te,anisotropy:$t,anisotropyMap:Z,clearcoat:C,clearcoatMap:dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:At,dispersion:S,iridescence:Y,iridescenceMap:Ct,iridescenceThicknessMap:ct,sheen:tt,sheenColorMap:xt,sheenRoughnessMap:Ut,specularMap:Pt,specularColorMap:gt,specularIntensityMap:Ht,transmission:rt,transmissionMap:z,thicknessMap:ht,gradientMap:pt,opaque:_.transparent===!1&&_.blending===ns&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:at,alphaHash:it,combine:_.combine,mapUv:vt&&v(_.map.channel),aoMapUv:Vt&&v(_.aoMap.channel),lightMapUv:Et&&v(_.lightMap.channel),bumpMapUv:Rt&&v(_.bumpMap.channel),normalMapUv:mt&&v(_.normalMap.channel),displacementMapUv:Wt&&v(_.displacementMap.channel),emissiveMapUv:St&&v(_.emissiveMap.channel),metalnessMapUv:Ft&&v(_.metalnessMap.channel),roughnessMapUv:te&&v(_.roughnessMap.channel),anisotropyMapUv:Z&&v(_.anisotropyMap.channel),clearcoatMapUv:dt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(_.sheenRoughnessMap.channel),specularMapUv:Pt&&v(_.specularMap.channel),specularColorMapUv:gt&&v(_.specularColorMap.channel),specularIntensityMapUv:Ht&&v(_.specularIntensityMap.channel),transmissionMapUv:z&&v(_.transmissionMap.channel),thicknessMapUv:ht&&v(_.thicknessMap.channel),alphaMapUv:yt&&v(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(mt||$t),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!I.attributes.uv&&(vt||yt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:st,skinning:V.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:$,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:vt&&_.map.isVideoTexture===!0&&Jt.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:St&&_.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fi,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Tt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&_.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function f(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(A(y,_),M(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function A(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function T(_){const y=x[_.type];let R;if(y){const F=Gn[y];R=xp.clone(F.uniforms)}else R=_.uniforms;return R}function g(_,y){let R;for(let F=0,V=u.length;F<V;F++){const N=u[F];if(N.cacheKey===y){R=N,++R.usedTimes;break}}return R===void 0&&(R=new q1(n,y,_,s),u.push(R)),R}function E(_){if(--_.usedTimes===0){const y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function w(_){h.remove(_)}function L(){h.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:T,acquireProgram:g,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:L}}function J1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,h){n.get(o)[a]=h}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Q1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Jh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qh(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(d,c,p,x,v,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:c,material:p,groupOrder:x,renderOrder:d.renderOrder,z:v,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=c,f.material=p,f.groupOrder=x,f.renderOrder=d.renderOrder,f.z=v,f.group=m),t++,f}function a(d,c,p,x,v,m){const f=o(d,c,p,x,v,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):e.push(f)}function h(d,c,p,x,v,m){const f=o(d,c,p,x,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):e.unshift(f)}function l(d,c){e.length>1&&e.sort(d||Q1),i.length>1&&i.sort(c||Jh),r.length>1&&r.sort(c||Jh)}function u(){for(let d=t,c=n.length;d<c;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:h,finish:u,sort:l}}function t_(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Qh,n.set(i,[o])):r>=s.length?(o=new Qh,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function e_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new jt};break;case"SpotLight":e={position:new q,direction:new q,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function n_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let i_=0;function r_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function s_(n){const t=new e_,e=n_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);const r=new q,s=new fe,o=new fe;function a(l){let u=0,d=0,c=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,x=0,v=0,m=0,f=0,A=0,M=0,T=0,g=0,E=0,w=0;l.sort(r_);for(let _=0,y=l.length;_<y;_++){const R=l[_],F=R.color,V=R.intensity,N=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=F.r*V,d+=F.g*V,c+=F.b*V;else if(R.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(R.sh.coefficients[j],V);w++}else if(R.isDirectionalLight){const j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,H=e.get(R);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=R.shadow.matrix,A++}i.directional[p]=j,p++}else if(R.isSpotLight){const j=t.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(F).multiplyScalar(V),j.distance=N,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,i.spot[v]=j;const k=R.shadow;if(R.map&&(i.spotLightMap[g]=R.map,g++,k.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[v]=k.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=I,T++}v++}else if(R.isRectAreaLight){const j=t.get(R);j.color.copy(F).multiplyScalar(V),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=j,m++}else if(R.isPointLight){const j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),j.distance=R.distance,j.decay=R.decay,R.castShadow){const k=R.shadow,H=e.get(R);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=I,i.pointShadowMatrix[x]=R.shadow.matrix,M++}i.point[x]=j,x++}else if(R.isHemisphereLight){const j=t.get(R);j.skyColor.copy(R.color).multiplyScalar(V),j.groundColor.copy(R.groundColor).multiplyScalar(V),i.hemi[f]=j,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=c;const L=i.hash;(L.directionalLength!==p||L.pointLength!==x||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==A||L.numPointShadows!==M||L.numSpotShadows!==T||L.numSpotMaps!==g||L.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=T+g-E,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,L.directionalLength=p,L.pointLength=x,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=A,L.numPointShadows=M,L.numSpotShadows=T,L.numSpotMaps=g,L.numLightProbes=w,i.version=i_++)}function h(l,u){let d=0,c=0,p=0,x=0,v=0;const m=u.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){const M=l[f];if(M.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(M.isSpotLight){const T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const T=i.point[c];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),c++}else if(M.isHemisphereLight){const T=i.hemi[v];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),v++}}}return{setup:a,setupView:h,state:i}}function tu(n){const t=new s_(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function h(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:h,pushLight:s,pushShadow:o}}function o_(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new tu(n),t.set(r,[a])):s>=o.length?(a=new tu(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function c_(n,t,e){let i=new Ac;const r=new Nt,s=new Nt,o=new _e,a=new Lp({depthPacking:wd}),h=new Up,l={},u=e.maxTextureSize,d={[Bi]:Je,[Je]:Bi,[fi]:fi},c=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const x=new Jn;x.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xe(x,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let f=this.type;this.render=function(E,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const _=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ni),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=f!==oi&&this.type===oi,N=f===oi&&this.type!==oi;for(let I=0,j=E.length;I<j;I++){const k=E[I],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const P=H.getFrameExtents();if(r.multiply(P),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/P.x),r.x=s.x*P.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/P.y),r.y=s.y*P.y,H.mapSize.y=s.y)),H.map===null||V===!0||N===!0){const U=this.type!==oi?{minFilter:Ye,magFilter:Ye}:{};H.map!==null&&H.map.dispose(),H.map=new gr(r.x,r.y,U),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const O=H.getViewportCount();for(let U=0;U<O;U++){const $=H.getViewport(U);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),F.viewport(o),H.updateMatrices(k,U),i=H.getFrustum(),T(w,L,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===oi&&A(H,L),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,R)};function A(E,w){const L=t.update(v);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gr(r.x,r.y)),c.uniforms.shadow_pass.value=E.map.texture,c.uniforms.resolution.value=E.mapSize,c.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,L,c,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,L,p,v,null)}function M(E,w,L,_){let y=null;const R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=L.isPointLight===!0?h:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const F=y.uuid,V=w.uuid;let N=l[F];N===void 0&&(N={},l[F]=N);let I=N[V];I===void 0&&(I=y.clone(),N[V]=I,w.addEventListener("dispose",g)),y=I}if(y.visible=w.visible,y.wireframe=w.wireframe,_===oi?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:d[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=n.properties.get(y);F.light=L}return y}function T(E,w,L,_,y){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===oi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const V=t.update(E),N=E.material;if(Array.isArray(N)){const I=V.groups;for(let j=0,k=I.length;j<k;j++){const H=I[j],P=N[H.materialIndex];if(P&&P.visible){const O=M(E,P,_,y);E.onBeforeShadow(n,E,w,L,V,O,H),n.renderBufferDirect(L,null,V,O,E,H),E.onAfterShadow(n,E,w,L,V,O,H)}}}else if(N.visible){const I=M(E,N,_,y);E.onBeforeShadow(n,E,w,L,V,I,null),n.renderBufferDirect(L,null,V,I,E,null),E.onAfterShadow(n,E,w,L,V,I,null)}}const F=E.children;for(let V=0,N=F.length;V<N;V++)T(F[V],w,L,_,y)}function g(E){E.target.removeEventListener("dispose",g);for(const L in l){const _=l[L],y=E.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const h_={[xl]:Ml,[vl]:El,[Sl]:bl,[us]:yl,[Ml]:xl,[El]:vl,[bl]:Sl,[yl]:us};function u_(n,t){function e(){let z=!1;const ht=new _e;let pt=null;const yt=new _e(0,0,0,0);return{setMask:function(at){pt!==at&&!z&&(n.colorMask(at,at,at,at),pt=at)},setLocked:function(at){z=at},setClear:function(at,it,Tt,zt,re){re===!0&&(at*=zt,it*=zt,Tt*=zt),ht.set(at,it,Tt,zt),yt.equals(ht)===!1&&(n.clearColor(at,it,Tt,zt),yt.copy(ht))},reset:function(){z=!1,pt=null,yt.set(-1,0,0,0)}}}function i(){let z=!1,ht=!1,pt=null,yt=null,at=null;return{setReversed:function(it){if(ht!==it){const Tt=t.get("EXT_clip_control");it?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ht=it;const zt=at;at=null,this.setClear(zt)}},getReversed:function(){return ht},setTest:function(it){it?W(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(it){pt!==it&&!z&&(n.depthMask(it),pt=it)},setFunc:function(it){if(ht&&(it=h_[it]),yt!==it){switch(it){case xl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case Sl:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case El:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=it}},setLocked:function(it){z=it},setClear:function(it){at!==it&&(ht&&(it=1-it),n.clearDepth(it),at=it)},reset:function(){z=!1,pt=null,yt=null,at=null,ht=!1}}}function r(){let z=!1,ht=null,pt=null,yt=null,at=null,it=null,Tt=null,zt=null,re=null;return{setTest:function(ee){z||(ee?W(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(ee){ht!==ee&&!z&&(n.stencilMask(ee),ht=ee)},setFunc:function(ee,Qn,Ln){(pt!==ee||yt!==Qn||at!==Ln)&&(n.stencilFunc(ee,Qn,Ln),pt=ee,yt=Qn,at=Ln)},setOp:function(ee,Qn,Ln){(it!==ee||Tt!==Qn||zt!==Ln)&&(n.stencilOp(ee,Qn,Ln),it=ee,Tt=Qn,zt=Ln)},setLocked:function(ee){z=ee},setClear:function(ee){re!==ee&&(n.clearStencil(ee),re=ee)},reset:function(){z=!1,ht=null,pt=null,yt=null,at=null,it=null,Tt=null,zt=null,re=null}}}const s=new e,o=new i,a=new r,h=new WeakMap,l=new WeakMap;let u={},d={},c=new WeakMap,p=[],x=null,v=!1,m=null,f=null,A=null,M=null,T=null,g=null,E=null,w=new jt(0,0,0),L=0,_=!1,y=null,R=null,F=null,V=null,N=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,k=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),j=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),j=k>=2);let P=null,O={};const U=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),Q=new _e().fromArray(U),et=new _e().fromArray($);function nt(z,ht,pt,yt){const at=new Uint8Array(4),it=n.createTexture();n.bindTexture(z,it),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<pt;Tt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ht+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return it}const B={};B[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(us),Rt(!1),mt(Jc),W(n.CULL_FACE),Vt(Ni);function W(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function st(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function lt(z,ht){return d[z]!==ht?(n.bindFramebuffer(z,ht),d[z]=ht,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ht),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function ot(z,ht){let pt=p,yt=!1;if(z){pt=c.get(ht),pt===void 0&&(pt=[],c.set(ht,pt));const at=z.textures;if(pt.length!==at.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let it=0,Tt=at.length;it<Tt;it++)pt[it]=n.COLOR_ATTACHMENT0+it;pt.length=at.length,yt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(pt)}function vt(z){return x!==z?(n.useProgram(z),x=z,!0):!1}const Bt={[sr]:n.FUNC_ADD,[Qf]:n.FUNC_SUBTRACT,[td]:n.FUNC_REVERSE_SUBTRACT};Bt[ed]=n.MIN,Bt[nd]=n.MAX;const D={[id]:n.ZERO,[rd]:n.ONE,[sd]:n.SRC_COLOR,[gl]:n.SRC_ALPHA,[ud]:n.SRC_ALPHA_SATURATE,[cd]:n.DST_COLOR,[ad]:n.DST_ALPHA,[od]:n.ONE_MINUS_SRC_COLOR,[_l]:n.ONE_MINUS_SRC_ALPHA,[hd]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[fd]:n.CONSTANT_COLOR,[dd]:n.ONE_MINUS_CONSTANT_COLOR,[pd]:n.CONSTANT_ALPHA,[md]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(z,ht,pt,yt,at,it,Tt,zt,re,ee){if(z===Ni){v===!0&&(st(n.BLEND),v=!1);return}if(v===!1&&(W(n.BLEND),v=!0),z!==Jf){if(z!==m||ee!==_){if((f!==sr||T!==sr)&&(n.blendEquation(n.FUNC_ADD),f=sr,T=sr),ee)switch(z){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ml:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,M=null,g=null,E=null,w.set(0,0,0),L=0,m=z,_=ee}return}at=at||ht,it=it||pt,Tt=Tt||yt,(ht!==f||at!==T)&&(n.blendEquationSeparate(Bt[ht],Bt[at]),f=ht,T=at),(pt!==A||yt!==M||it!==g||Tt!==E)&&(n.blendFuncSeparate(D[pt],D[yt],D[it],D[Tt]),A=pt,M=yt,g=it,E=Tt),(zt.equals(w)===!1||re!==L)&&(n.blendColor(zt.r,zt.g,zt.b,re),w.copy(zt),L=re),m=z,_=!1}function Et(z,ht){z.side===fi?st(n.CULL_FACE):W(n.CULL_FACE);let pt=z.side===Je;ht&&(pt=!pt),Rt(pt),z.blending===ns&&z.transparent===!1?Vt(Ni):Vt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const yt=z.stencilWrite;a.setTest(yt),yt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),St(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function mt(z){z!==$f?(W(n.CULL_FACE),z!==R&&(z===Jc?n.cullFace(n.BACK):z===Zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),R=z}function Wt(z){z!==F&&(j&&n.lineWidth(z),F=z)}function St(z,ht,pt){z?(W(n.POLYGON_OFFSET_FILL),(V!==ht||N!==pt)&&(n.polygonOffset(ht,pt),V=ht,N=pt)):st(n.POLYGON_OFFSET_FILL)}function Ft(z){z?W(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function te(z){z===void 0&&(z=n.TEXTURE0+I-1),P!==z&&(n.activeTexture(z),P=z)}function $t(z,ht,pt){pt===void 0&&(P===null?pt=n.TEXTURE0+I-1:pt=P);let yt=O[pt];yt===void 0&&(yt={type:void 0,texture:void 0},O[pt]=yt),(yt.type!==z||yt.texture!==ht)&&(P!==pt&&(n.activeTexture(pt),P=pt),n.bindTexture(z,ht||B[z]),yt.type=z,yt.texture=ht)}function C(){const z=O[P];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(z){Q.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Q.copy(z))}function Ut(z){et.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),et.copy(z))}function Pt(z,ht){let pt=l.get(ht);pt===void 0&&(pt=new WeakMap,l.set(ht,pt));let yt=pt.get(z);yt===void 0&&(yt=n.getUniformBlockIndex(ht,z.name),pt.set(z,yt))}function gt(z,ht){const yt=l.get(ht).get(z);h.get(ht)!==yt&&(n.uniformBlockBinding(ht,yt,z.__bindingPointIndex),h.set(ht,yt))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},P=null,O={},d={},c=new WeakMap,p=[],x=null,v=!1,m=null,f=null,A=null,M=null,T=null,g=null,E=null,w=new jt(0,0,0),L=0,_=!1,y=null,R=null,F=null,V=null,N=null,Q.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:st,bindFramebuffer:lt,drawBuffers:ot,useProgram:vt,setBlending:Vt,setMaterial:Et,setFlipSided:Rt,setCullFace:mt,setLineWidth:Wt,setPolygonOffset:St,setScissorTest:Ft,activeTexture:te,bindTexture:$t,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:Y,texImage2D:Ct,texImage3D:ct,updateUBOMapping:Pt,uniformBlockBinding:gt,texStorage2D:ft,texStorage3D:At,texSubImage2D:tt,texSubImage3D:rt,compressedTexSubImage2D:Z,compressedTexSubImage3D:dt,scissor:xt,viewport:Ut,reset:Ht}}function f_(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,u=new WeakMap;let d;const c=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return p?new OffscreenCanvas(C,S):sa("canvas")}function v(C,S,Y){let tt=1;const rt=$t(C);if((rt.width>Y||rt.height>Y)&&(tt=Y/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(tt*rt.width),dt=Math.floor(tt*rt.height);d===void 0&&(d=x(Z,dt));const ft=S?x(Z,dt):d;return ft.width=Z,ft.height=dt,ft.getContext("2d").drawImage(C,0,0,Z,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Z+"x"+dt+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,S,Y,tt,rt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=S;if(S===n.RED&&(Y===n.FLOAT&&(Z=n.R32F),Y===n.HALF_FLOAT&&(Z=n.R16F),Y===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.R8UI),Y===n.UNSIGNED_SHORT&&(Z=n.R16UI),Y===n.UNSIGNED_INT&&(Z=n.R32UI),Y===n.BYTE&&(Z=n.R8I),Y===n.SHORT&&(Z=n.R16I),Y===n.INT&&(Z=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(Z=n.RG32F),Y===n.HALF_FLOAT&&(Z=n.RG16F),Y===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.RG8UI),Y===n.UNSIGNED_SHORT&&(Z=n.RG16UI),Y===n.UNSIGNED_INT&&(Z=n.RG32UI),Y===n.BYTE&&(Z=n.RG8I),Y===n.SHORT&&(Z=n.RG16I),Y===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),Y===n.UNSIGNED_INT&&(Z=n.RGB32UI),Y===n.BYTE&&(Z=n.RGB8I),Y===n.SHORT&&(Z=n.RGB16I),Y===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),Y===n.UNSIGNED_INT&&(Z=n.RGBA32UI),Y===n.BYTE&&(Z=n.RGBA8I),Y===n.SHORT&&(Z=n.RGBA16I),Y===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){const dt=rt?ia:Jt.getTransfer(tt);Y===n.FLOAT&&(Z=n.RGBA32F),Y===n.HALF_FLOAT&&(Z=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(Z=dt===oe?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function T(C,S){let Y;return C?S===null||S===pr||S===no?Y=n.DEPTH24_STENCIL8:S===Xn?Y=n.DEPTH32F_STENCIL8:S===eo&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===pr||S===no?Y=n.DEPTH_COMPONENT24:S===Xn?Y=n.DEPTH_COMPONENT32F:S===eo&&(Y=n.DEPTH_COMPONENT16),Y}function g(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ye&&C.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),L(S),S.isVideoTexture&&u.delete(S)}function w(C){const S=C.target;S.removeEventListener("dispose",w),y(S)}function L(C){const S=i.get(C);if(S.__webglInit===void 0)return;const Y=C.source,tt=c.get(Y);if(tt){const rt=tt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&_(C),Object.keys(tt).length===0&&c.delete(Y)}i.remove(C)}function _(C){const S=i.get(C);n.deleteTexture(S.__webglTexture);const Y=C.source,tt=c.get(Y);delete tt[S.__cacheKey],o.memory.textures--}function y(C){const S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let rt=0;rt<S.__webglFramebuffer[tt].length;rt++)n.deleteFramebuffer(S.__webglFramebuffer[tt][rt]);else n.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[tt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=C.textures;for(let tt=0,rt=Y.length;tt<rt;tt++){const Z=i.get(Y[tt]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(Y[tt])}i.remove(C)}let R=0;function F(){R=0}function V(){const C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function N(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function I(C,S){const Y=i.get(C);if(C.isVideoTexture&&Ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){const tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Y,C,S);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function j(C,S){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){B(Y,C,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function k(C,S){const Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){B(Y,C,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function H(C,S){const Y=i.get(C);if(C.version>0&&Y.__version!==C.version){W(Y,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}const P={[wl]:n.REPEAT,[lr]:n.CLAMP_TO_EDGE,[Rl]:n.MIRRORED_REPEAT},O={[Ye]:n.NEAREST,[Td]:n.NEAREST_MIPMAP_NEAREST,[Hs]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Ta]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},U={[Cd]:n.NEVER,[Nd]:n.ALWAYS,[Pd]:n.LESS,[Uu]:n.LEQUAL,[Dd]:n.EQUAL,[Id]:n.GEQUAL,[Ld]:n.GREATER,[Ud]:n.NOTEQUAL};function $(C,S){if(S.type===Xn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Rn||S.magFilter===Ta||S.magFilter===Hs||S.magFilter===cr||S.minFilter===Rn||S.minFilter===Ta||S.minFilter===Hs||S.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,P[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,P[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,P[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,O[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,O[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,U[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==Hs&&S.minFilter!==cr||S.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Q(C,S){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const tt=S.source;let rt=c.get(tt);rt===void 0&&(rt={},c.set(tt,rt));const Z=N(S);if(Z!==C.__cacheKey){rt[Z]===void 0&&(rt[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[Z].usedTimes++;const dt=rt[C.__cacheKey];dt!==void 0&&(rt[C.__cacheKey].usedTimes--,dt.usedTimes===0&&_(S)),C.__cacheKey=Z,C.__webglTexture=rt[Z].texture}return Y}function et(C,S,Y){return Math.floor(Math.floor(C/Y)/S)}function nt(C,S,Y,tt){const Z=C.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,tt,S.data);else{Z.sort((ct,xt)=>ct.start-xt.start);let dt=0;for(let ct=1;ct<Z.length;ct++){const xt=Z[dt],Ut=Z[ct],Pt=xt.start+xt.count,gt=et(Ut.start,S.width,4),Ht=et(xt.start,S.width,4);Ut.start<=Pt+1&&gt===Ht&&et(Ut.start+Ut.count-1,S.width,4)===gt?xt.count=Math.max(xt.count,Ut.start+Ut.count-xt.start):(++dt,Z[dt]=Ut)}Z.length=dt+1;const ft=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ct=0,xt=Z.length;ct<xt;ct++){const Ut=Z[ct],Pt=Math.floor(Ut.start/4),gt=Math.ceil(Ut.count/4),Ht=Pt%S.width,z=Math.floor(Pt/S.width),ht=gt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,Ht,z,ht,pt,Y,tt,S.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function B(C,S,Y){let tt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=n.TEXTURE_3D);const rt=Q(C,S),Z=S.source;e.bindTexture(tt,C.__webglTexture,n.TEXTURE0+Y);const dt=i.get(Z);if(Z.version!==dt.__version||rt===!0){e.activeTexture(n.TEXTURE0+Y);const ft=Jt.getPrimaries(Jt.workingColorSpace),At=S.colorSpace===Di?null:Jt.getPrimaries(S.colorSpace),Ct=S.colorSpace===Di||ft===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ct=v(S.image,!1,r.maxTextureSize);ct=te(S,ct);const xt=s.convert(S.format,S.colorSpace),Ut=s.convert(S.type);let Pt=M(S.internalFormat,xt,Ut,S.colorSpace,S.isVideoTexture);$(tt,S);let gt;const Ht=S.mipmaps,z=S.isVideoTexture!==!0,ht=dt.__version===void 0||rt===!0,pt=Z.dataReady,yt=g(S,ct);if(S.isDepthTexture)Pt=T(S.format===ro,S.type),ht&&(z?e.texStorage2D(n.TEXTURE_2D,1,Pt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Pt,ct.width,ct.height,0,xt,Ut,null));else if(S.isDataTexture)if(Ht.length>0){z&&ht&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,Ht[0].width,Ht[0].height);for(let at=0,it=Ht.length;at<it;at++)gt=Ht[at],z?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,gt.width,gt.height,xt,Ut,gt.data):e.texImage2D(n.TEXTURE_2D,at,Pt,gt.width,gt.height,0,xt,Ut,gt.data);S.generateMipmaps=!1}else z?(ht&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,ct.width,ct.height),pt&&nt(S,ct,xt,Ut)):e.texImage2D(n.TEXTURE_2D,0,Pt,ct.width,ct.height,0,xt,Ut,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,Ht[0].width,Ht[0].height,ct.depth);for(let at=0,it=Ht.length;at<it;at++)if(gt=Ht[at],S.format!==Cn)if(xt!==null)if(z){if(pt)if(S.layerUpdates.size>0){const Tt=Ph(gt.width,gt.height,S.format,S.type);for(const zt of S.layerUpdates){const re=gt.data.subarray(zt*Tt/gt.data.BYTES_PER_ELEMENT,(zt+1)*Tt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,zt,gt.width,gt.height,1,xt,re)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,ct.depth,xt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Pt,gt.width,gt.height,ct.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,ct.depth,xt,Ut,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Pt,gt.width,gt.height,ct.depth,0,xt,Ut,gt.data)}else{z&&ht&&e.texStorage2D(n.TEXTURE_2D,yt,Pt,Ht[0].width,Ht[0].height);for(let at=0,it=Ht.length;at<it;at++)gt=Ht[at],S.format!==Cn?xt!==null?z?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,gt.width,gt.height,xt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,gt.width,gt.height,xt,Ut,gt.data):e.texImage2D(n.TEXTURE_2D,at,Pt,gt.width,gt.height,0,xt,Ut,gt.data)}else if(S.isDataArrayTexture)if(z){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Pt,ct.width,ct.height,ct.depth),pt)if(S.layerUpdates.size>0){const at=Ph(ct.width,ct.height,S.format,S.type);for(const it of S.layerUpdates){const Tt=ct.data.subarray(it*at/ct.data.BYTES_PER_ELEMENT,(it+1)*at/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,xt,Ut,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,xt,Ut,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,ct.width,ct.height,ct.depth,0,xt,Ut,ct.data);else if(S.isData3DTexture)z?(ht&&e.texStorage3D(n.TEXTURE_3D,yt,Pt,ct.width,ct.height,ct.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,xt,Ut,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,ct.width,ct.height,ct.depth,0,xt,Ut,ct.data);else if(S.isFramebufferTexture){if(ht)if(z)e.texStorage2D(n.TEXTURE_2D,yt,Pt,ct.width,ct.height);else{let at=ct.width,it=ct.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Pt,at,it,0,xt,Ut,null),at>>=1,it>>=1}}else if(Ht.length>0){if(z&&ht){const at=$t(Ht[0]);e.texStorage2D(n.TEXTURE_2D,yt,Pt,at.width,at.height)}for(let at=0,it=Ht.length;at<it;at++)gt=Ht[at],z?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,xt,Ut,gt):e.texImage2D(n.TEXTURE_2D,at,Pt,xt,Ut,gt);S.generateMipmaps=!1}else if(z){if(ht){const at=$t(ct);e.texStorage2D(n.TEXTURE_2D,yt,Pt,at.width,at.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ut,ct)}else e.texImage2D(n.TEXTURE_2D,0,Pt,xt,Ut,ct);m(S)&&f(tt),dt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function W(C,S,Y){if(S.image.length!==6)return;const tt=Q(C,S),rt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);const Z=i.get(rt);if(rt.version!==Z.__version||tt===!0){e.activeTexture(n.TEXTURE0+Y);const dt=Jt.getPrimaries(Jt.workingColorSpace),ft=S.colorSpace===Di?null:Jt.getPrimaries(S.colorSpace),At=S.colorSpace===Di||dt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ct=S.isCompressedTexture||S.image[0].isCompressedTexture,ct=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let it=0;it<6;it++)!Ct&&!ct?xt[it]=v(S.image[it],!0,r.maxCubemapSize):xt[it]=ct?S.image[it].image:S.image[it],xt[it]=te(S,xt[it]);const Ut=xt[0],Pt=s.convert(S.format,S.colorSpace),gt=s.convert(S.type),Ht=M(S.internalFormat,Pt,gt,S.colorSpace),z=S.isVideoTexture!==!0,ht=Z.__version===void 0||tt===!0,pt=rt.dataReady;let yt=g(S,Ut);$(n.TEXTURE_CUBE_MAP,S);let at;if(Ct){z&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Ht,Ut.width,Ut.height);for(let it=0;it<6;it++){at=xt[it].mipmaps;for(let Tt=0;Tt<at.length;Tt++){const zt=at[Tt];S.format!==Cn?Pt!==null?z?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,zt.width,zt.height,Pt,zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Ht,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,0,0,zt.width,zt.height,Pt,gt,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt,Ht,zt.width,zt.height,0,Pt,gt,zt.data)}}}else{if(at=S.mipmaps,z&&ht){at.length>0&&yt++;const it=$t(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Ht,it.width,it.height)}for(let it=0;it<6;it++)if(ct){z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,xt[it].width,xt[it].height,Pt,gt,xt[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ht,xt[it].width,xt[it].height,0,Pt,gt,xt[it].data);for(let Tt=0;Tt<at.length;Tt++){const re=at[Tt].image[it].image;z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,re.width,re.height,Pt,gt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Ht,re.width,re.height,0,Pt,gt,re.data)}}else{z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Pt,gt,xt[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ht,Pt,gt,xt[it]);for(let Tt=0;Tt<at.length;Tt++){const zt=at[Tt];z?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,0,0,Pt,gt,zt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt+1,Ht,Pt,gt,zt.image[it])}}}m(S)&&f(n.TEXTURE_CUBE_MAP),Z.__version=rt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function st(C,S,Y,tt,rt,Z){const dt=s.convert(Y.format,Y.colorSpace),ft=s.convert(Y.type),At=M(Y.internalFormat,dt,ft,Y.colorSpace),Ct=i.get(S),ct=i.get(Y);if(ct.__renderTarget=S,!Ct.__hasExternalTextures){const xt=Math.max(1,S.width>>Z),Ut=Math.max(1,S.height>>Z);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Z,At,xt,Ut,S.depth,0,dt,ft,null):e.texImage2D(rt,Z,At,xt,Ut,0,dt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),St(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,rt,ct.__webglTexture,0,Wt(S)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,rt,ct.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(C,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){const tt=S.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,Z=T(S.stencilBuffer,rt),dt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Wt(S);St(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Z,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,C)}else{const tt=S.textures;for(let rt=0;rt<tt.length;rt++){const Z=tt[rt],dt=s.convert(Z.format,Z.colorSpace),ft=s.convert(Z.type),At=M(Z.internalFormat,dt,ft,Z.colorSpace),Ct=Wt(S);Y&&St(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,At,S.width,S.height):St(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,At,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,At,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(S.depthTexture);tt.__renderTarget=S,(!tt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);const rt=tt.__webglTexture,Z=Wt(S);if(S.depthTexture.format===io)St(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(S.depthTexture.format===ro)St(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function vt(C){const S=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const tt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=tt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const tt=C.texture.mipmaps;tt&&tt.length>0?ot(S.__webglFramebuffer[0],C):ot(S.__webglFramebuffer,C)}else if(Y){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=n.createRenderbuffer(),lt(S.__webglDepthbuffer[tt],C,!1);else{const rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Z)}}else{const tt=C.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),lt(S.__webglDepthbuffer,C,!1);else{const rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(C,S,Y){const tt=i.get(C);S!==void 0&&st(tt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&vt(C)}function D(C){const S=C.texture,Y=i.get(C),tt=i.get(S);C.addEventListener("dispose",w);const rt=C.textures,Z=C.isWebGLCubeRenderTarget===!0,dt=rt.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=S.version,o.memory.textures++),Z){Y.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[ft]=[];for(let At=0;At<S.mipmaps.length;At++)Y.__webglFramebuffer[ft][At]=n.createFramebuffer()}else Y.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)Y.__webglFramebuffer[ft]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(dt)for(let ft=0,At=rt.length;ft<At;ft++){const Ct=i.get(rt[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&St(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ft=0;ft<rt.length;ft++){const At=rt[ft];Y.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ft]);const Ct=s.convert(At.format,At.colorSpace),ct=s.convert(At.type),xt=M(At.internalFormat,Ct,ct,At.colorSpace,C.isXRRenderTarget===!0),Ut=Wt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,xt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),$(n.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)st(Y.__webglFramebuffer[ft][At],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At);else st(Y.__webglFramebuffer[ft],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(S)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let ft=0,At=rt.length;ft<At;ft++){const Ct=rt[ft],ct=i.get(Ct);let xt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ct.__webglTexture),$(xt,Ct),st(Y.__webglFramebuffer,C,Ct,n.COLOR_ATTACHMENT0+ft,xt,0),m(Ct)&&f(xt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,tt.__webglTexture),$(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)st(Y.__webglFramebuffer[At],C,S,n.COLOR_ATTACHMENT0,ft,At);else st(Y.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,ft,0);m(S)&&f(ft),e.unbindTexture()}C.depthBuffer&&vt(C)}function Vt(C){const S=C.textures;for(let Y=0,tt=S.length;Y<tt;Y++){const rt=S[Y];if(m(rt)){const Z=A(C),dt=i.get(rt).__webglTexture;e.bindTexture(Z,dt),f(Z),e.unbindTexture()}}}const Et=[],Rt=[];function mt(C){if(C.samples>0){if(St(C)===!1){const S=C.textures,Y=C.width,tt=C.height;let rt=n.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(C),ft=S.length>1;if(ft)for(let Ct=0;Ct<S.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);const At=C.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Ct=0;Ct<S.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[Ct]);const ct=i.get(S[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,rt,n.NEAREST),h===!0&&(Et.length=0,Rt.length=0,Et.push(n.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Et.push(Z),Rt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<S.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,dt.__webglColorRenderbuffer[Ct]);const ct=i.get(S[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&h){const S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Wt(C){return Math.min(r.maxSamples,C.samples)}function St(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ft(C){const S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function te(C,S){const Y=C.colorSpace,tt=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==ps&&Y!==Di&&(Jt.getTransfer(Y)===oe?(tt!==Cn||rt!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function $t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=I,this.setTexture2DArray=j,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=Bt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=St}function d_(n,t){function e(i,r=Di){let s;const o=Jt.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tu)return n.BYTE;if(i===Au)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===pr)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===uo)return n.HALF_FLOAT;if(i===Cu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===Cn)return n.RGBA;if(i===io)return n.DEPTH_COMPONENT;if(i===ro)return n.DEPTH_STENCIL;if(i===xc)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===Du)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===Zo||i===Ko||i===Jo||i===Qo)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Pl||i===Dl||i===Ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Il||i===Nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ul||i===Il)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fl||i===Ol||i===kl||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===Yl||i===ql||i===jl||i===$l)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Kl||i===Jl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Zl)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ql||i===tc||i===ec||i===nc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ql)return s.COMPRESSED_RED_RGTC1_EXT;if(i===tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class g_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ju(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new zi({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new mo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class __ extends _r{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",h=1,l=null,u=null,d=null,c=null,p=null,x=null;const v=typeof XRWebGLBinding<"u",m=new g_,f={},A=e.getContextAttributes();let M=null,T=null;const g=[],E=[],w=new Nt;let L=null;const _=new fn;_.viewport=new _e;const y=new fn;y.viewport=new _e;const R=[_,y],F=new Op;let V=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=g[B];return W===void 0&&(W=new Ya,g[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=g[B];return W===void 0&&(W=new Ya,g[B]=W),W.getGripSpace()},this.getHand=function(B){let W=g[B];return W===void 0&&(W=new Ya,g[B]=W),W.getHandSpace()};function I(B){const W=E.indexOf(B.inputSource);if(W===-1)return;const st=g[W];st!==void 0&&(st.update(B.inputSource,B.frame,l||o),st.dispatchEvent({type:B.type,data:B.inputSource}))}function j(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",k);for(let B=0;B<g.length;B++){const W=E[B];W!==null&&(E[B]=null,g[B].disconnect(W))}V=null,N=null,m.reset();for(const B in f)delete f[B];t.setRenderTarget(M),p=null,c=null,d=null,r=null,T=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",j),r.addEventListener("inputsourceschange",k),A.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,lt=null,ot=null;A.depth&&(ot=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=A.stencil?ro:io,lt=A.stencil?no:pr);const vt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};d=this.getBinding(),c=d.createProjectionLayer(vt),r.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),T=new gr(c.textureWidth,c.textureHeight,{format:Cn,type:$n,depthTexture:new qu(c.textureWidth,c.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const st={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,st),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new gr(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await r.requestReferenceSpace(a),nt.setContext(r),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(B){for(let W=0;W<B.removed.length;W++){const st=B.removed[W],lt=E.indexOf(st);lt>=0&&(E[lt]=null,g[lt].disconnect(st))}for(let W=0;W<B.added.length;W++){const st=B.added[W];let lt=E.indexOf(st);if(lt===-1){for(let vt=0;vt<g.length;vt++)if(vt>=E.length){E.push(st),lt=vt;break}else if(E[vt]===null){E[vt]=st,lt=vt;break}if(lt===-1)break}const ot=g[lt];ot&&ot.connect(st)}}const H=new q,P=new q;function O(B,W,st){H.setFromMatrixPosition(W.matrixWorld),P.setFromMatrixPosition(st.matrixWorld);const lt=H.distanceTo(P),ot=W.projectionMatrix.elements,vt=st.projectionMatrix.elements,Bt=ot[14]/(ot[10]-1),D=ot[14]/(ot[10]+1),Vt=(ot[9]+1)/ot[5],Et=(ot[9]-1)/ot[5],Rt=(ot[8]-1)/ot[0],mt=(vt[8]+1)/vt[0],Wt=Bt*Rt,St=Bt*mt,Ft=lt/(-Rt+mt),te=Ft*-Rt;if(W.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(te),B.translateZ(Ft),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ot[10]===-1)B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const $t=Bt+Ft,C=D+Ft,S=Wt-te,Y=St+(lt-te),tt=Vt*D/C*$t,rt=Et*D/C*$t;B.projectionMatrix.makePerspective(S,Y,tt,rt,$t,C),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function U(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let W=B.near,st=B.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(st=m.depthFar)),F.near=y.near=_.near=W,F.far=y.far=_.far=st,(V!==F.near||N!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,N=F.far),F.layers.mask=B.layers.mask|6,_.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;const lt=B.parent,ot=F.cameras;U(F,lt);for(let vt=0;vt<ot.length;vt++)U(ot[vt],lt);ot.length===2?O(F,_,y):F.projectionMatrix.copy(_.projectionMatrix),$(B,F,lt)};function $(B,W,st){st===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(st.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=so*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(c===null&&p===null))return h},this.setFoveation=function(B){h=B,c!==null&&(c.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(B){return f[B]};let Q=null;function et(B,W){if(u=W.getViewerPose(l||o),x=W,u!==null){const st=u.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let lt=!1;st.length!==F.cameras.length&&(F.cameras.length=0,lt=!0);for(let D=0;D<st.length;D++){const Vt=st[D];let Et=null;if(p!==null)Et=p.getViewport(Vt);else{const mt=d.getViewSubImage(c,Vt);Et=mt.viewport,D===0&&(t.setRenderTargetTextures(T,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(T))}let Rt=R[D];Rt===void 0&&(Rt=new fn,Rt.layers.enable(D),Rt.viewport=new _e,R[D]=Rt),Rt.matrix.fromArray(Vt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Vt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Et.x,Et.y,Et.width,Et.height),D===0&&(F.matrix.copy(Rt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),lt===!0&&F.cameras.push(Rt)}const ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const D=d.getDepthInformation(st[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let D=0;D<st.length;D++){const Vt=st[D].camera;if(Vt){let Et=f[Vt];Et||(Et=new ju,f[Vt]=Et);const Rt=d.getCameraImage(Vt);Et.sourceTexture=Rt}}}}for(let st=0;st<g.length;st++){const lt=E[st],ot=g[st];lt!==null&&ot!==void 0&&ot.update(lt,W,l||o)}Q&&Q(B,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),x=null}const nt=new Ku;nt.setAnimationLoop(et),this.setAnimationLoop=function(B){Q=B},this.dispose=function(){}}}const Zi=new Zn,x_=new fe;function M_(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Hu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,A,M,T){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),c(m,f),f.isMeshPhysicalMaterial&&p(m,f,T)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?h(m,f,A,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Je&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Je&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const A=t.get(f),M=A.envMap,T=A.envMapRotation;M&&(m.envMap.value=M,Zi.copy(T),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Zi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function h(m,f,A,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function c(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Je&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const A=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function v_(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(A,M){const T=M.program;i.uniformBlockBinding(A,T)}function l(A,M){let T=r[A.id];T===void 0&&(x(A),T=u(A),r[A.id]=T,A.addEventListener("dispose",m));const g=M.program;i.updateUBOMapping(A,g);const E=t.render.frame;s[A.id]!==E&&(c(A),s[A.id]=E)}function u(A){const M=d();A.__bindingPointIndex=M;const T=n.createBuffer(),g=A.__size,E=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,g,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,T),T}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(A){const M=r[A.id],T=A.uniforms,g=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,w=T.length;E<w;E++){const L=Array.isArray(T[E])?T[E]:[T[E]];for(let _=0,y=L.length;_<y;_++){const R=L[_];if(p(R,E,_,g)===!0){const F=R.__offset,V=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let I=0;I<V.length;I++){const j=V[I],k=v(j);typeof j=="number"||typeof j=="boolean"?(R.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,F+N,R.__data)):j.isMatrix3?(R.__data[0]=j.elements[0],R.__data[1]=j.elements[1],R.__data[2]=j.elements[2],R.__data[3]=0,R.__data[4]=j.elements[3],R.__data[5]=j.elements[4],R.__data[6]=j.elements[5],R.__data[7]=0,R.__data[8]=j.elements[6],R.__data[9]=j.elements[7],R.__data[10]=j.elements[8],R.__data[11]=0):(j.toArray(R.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,M,T,g){const E=A.value,w=M+"_"+T;if(g[w]===void 0)return typeof E=="number"||typeof E=="boolean"?g[w]=E:g[w]=E.clone(),!0;{const L=g[w];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return g[w]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function x(A){const M=A.uniforms;let T=0;const g=16;for(let w=0,L=M.length;w<L;w++){const _=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,R=_.length;y<R;y++){const F=_[y],V=Array.isArray(F.value)?F.value:[F.value];for(let N=0,I=V.length;N<I;N++){const j=V[N],k=v(j),H=T%g,P=H%k.boundary,O=H+P;T+=P,O!==0&&g-O<k.storage&&(T+=g-O),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=T,T+=k.storage}}}const E=T%g;return E>0&&(T+=g-E),A.__size=T,A.__cache={},this}function v(A){const M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function m(A){const M=A.target;M.removeEventListener("dispose",m);const T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:h,update:l,dispose:f}}class S_{constructor(t={}){const{canvas:e=Jd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const x=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const A=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let g=!1;this._outputColorSpace=Ve;let E=0,w=0,L=null,_=-1,y=null;const R=new _e,F=new _e;let V=null;const N=new jt(0);let I=0,j=e.width,k=e.height,H=1,P=null,O=null;const U=new _e(0,0,j,k),$=new _e(0,0,j,k);let Q=!1;const et=new Ac;let nt=!1,B=!1;const W=new fe,st=new q,lt=new _e,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function Bt(){return L===null?H:1}let D=i;function Vt(b,G){return e.getContext(b,G)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){const G="webgl2";if(D=Vt(G,b),D===null)throw Vt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Et,Rt,mt,Wt,St,Ft,te,$t,C,S,Y,tt,rt,Z,dt,ft,At,Ct,ct,xt,Ut,Pt,gt,Ht;function z(){Et=new Dg(D),Et.init(),Pt=new d_(D,Et),Rt=new bg(D,Et,t,Pt),mt=new u_(D,Et),Rt.reversedDepthBuffer&&c&&mt.buffers.depth.setReversed(!0),Wt=new Ig(D),St=new J1,Ft=new f_(D,Et,mt,St,Rt,Pt,Wt),te=new Ag(T),$t=new Pg(T),C=new zp(D),gt=new yg(D,C),S=new Lg(D,C,Wt,gt),Y=new Fg(D,S,C,Wt),ct=new Ng(D,Rt,Ft),ft=new Tg(St),tt=new K1(T,te,$t,Et,Rt,gt,ft),rt=new M_(T,St),Z=new t_,dt=new o_(Et),Ct=new Sg(T,te,$t,mt,Y,p,h),At=new c_(T,Y,Rt),Ht=new v_(D,Wt,Rt,mt),xt=new Eg(D,Et,Wt),Ut=new Ug(D,Et,Wt),Wt.programs=tt.programs,T.capabilities=Rt,T.extensions=Et,T.properties=St,T.renderLists=Z,T.shadowMap=At,T.state=mt,T.info=Wt}z();const ht=new __(T,D);this.xr=ht,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(j,k,!1))},this.getSize=function(b){return b.set(j,k)},this.setSize=function(b,G,K=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=b,k=G,e.width=Math.floor(b*H),e.height=Math.floor(G*H),K===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(j*H,k*H).floor()},this.setDrawingBufferSize=function(b,G,K){j=b,k=G,H=K,e.width=Math.floor(b*K),e.height=Math.floor(G*K),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(U)},this.setViewport=function(b,G,K,J){b.isVector4?U.set(b.x,b.y,b.z,b.w):U.set(b,G,K,J),mt.viewport(R.copy(U).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy($)},this.setScissor=function(b,G,K,J){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,G,K,J),mt.scissor(F.copy($).multiplyScalar(H).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(b){mt.setScissorTest(Q=b)},this.setOpaqueSort=function(b){P=b},this.setTransparentSort=function(b){O=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,K=!0){let J=0;if(b){let X=!1;if(L!==null){const ut=L.texture.format;X=ut===Sc||ut===vc||ut===Mc}if(X){const ut=L.texture.type,Mt=ut===$n||ut===pr||ut===eo||ut===no||ut===gc||ut===_c,wt=Ct.getClearColor(),bt=Ct.getClearAlpha(),Ot=wt.r,kt=wt.g,Dt=wt.b;Mt?(x[0]=Ot,x[1]=kt,x[2]=Dt,x[3]=bt,D.clearBufferuiv(D.COLOR,0,x)):(v[0]=Ot,v[1]=kt,v[2]=Dt,v[3]=bt,D.clearBufferiv(D.COLOR,0,v))}else J|=D.COLOR_BUFFER_BIT}G&&(J|=D.DEPTH_BUFFER_BIT),K&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Ct.dispose(),Z.dispose(),dt.dispose(),St.dispose(),te.dispose(),$t.dispose(),Y.dispose(),gt.dispose(),Ht.dispose(),tt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ln),ht.removeEventListener("sessionend",Uc),Gi.stop()};function pt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const b=Wt.autoReset,G=At.enabled,K=At.autoUpdate,J=At.needsUpdate,X=At.type;z(),Wt.autoReset=b,At.enabled=G,At.autoUpdate=K,At.needsUpdate=J,At.type=X}function at(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function it(b){const G=b.target;G.removeEventListener("dispose",it),Tt(G)}function Tt(b){zt(b),St.remove(b)}function zt(b){const G=St.get(b).programs;G!==void 0&&(G.forEach(function(K){tt.releaseProgram(K)}),b.isShaderMaterial&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,K,J,X,ut){G===null&&(G=ot);const Mt=X.isMesh&&X.matrixWorld.determinant()<0,wt=ff(b,G,K,J,X);mt.setMaterial(J,Mt);let bt=K.index,Ot=1;if(J.wireframe===!0){if(bt=S.getWireframeAttribute(K),bt===void 0)return;Ot=2}const kt=K.drawRange,Dt=K.attributes.position;let Zt=kt.start*Ot,se=(kt.start+kt.count)*Ot;ut!==null&&(Zt=Math.max(Zt,ut.start*Ot),se=Math.min(se,(ut.start+ut.count)*Ot)),bt!==null?(Zt=Math.max(Zt,0),se=Math.min(se,bt.count)):Dt!=null&&(Zt=Math.max(Zt,0),se=Math.min(se,Dt.count));const me=se-Zt;if(me<0||me===1/0)return;gt.setup(X,J,wt,K,bt);let ue,le=xt;if(bt!==null&&(ue=C.get(bt),le=Ut,le.setIndex(ue)),X.isMesh)J.wireframe===!0?(mt.setLineWidth(J.wireframeLinewidth*Bt()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(X.isLine){let It=J.linewidth;It===void 0&&(It=1),mt.setLineWidth(It*Bt()),X.isLineSegments?le.setMode(D.LINES):X.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else X.isPoints?le.setMode(D.POINTS):X.isSprite&&le.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const It=X._multiDrawStarts,de=X._multiDrawCounts,Kt=X._multiDrawCount,Qe=bt?C.get(bt).bytesPerElement:1,Mr=St.get(J).currentProgram.getUniforms();for(let tn=0;tn<Kt;tn++)Mr.setValue(D,"_gl_DrawID",tn),le.render(It[tn]/Qe,de[tn])}else if(X.isInstancedMesh)le.renderInstances(Zt,me,X.count);else if(K.isInstancedBufferGeometry){const It=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,de=Math.min(K.instanceCount,It);le.renderInstances(Zt,me,de)}else le.render(Zt,me)};function re(b,G,K){b.transparent===!0&&b.side===fi&&b.forceSinglePass===!1?(b.side=Je,b.needsUpdate=!0,xo(b,G,K),b.side=Bi,b.needsUpdate=!0,xo(b,G,K),b.side=fi):xo(b,G,K)}this.compile=function(b,G,K=null){K===null&&(K=b),f=dt.get(K),f.init(G),M.push(f),K.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),b!==K&&b.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();const J=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ut=X.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){const wt=ut[Mt];re(wt,K,X),J.add(wt)}else re(ut,K,X),J.add(ut)}),f=M.pop(),J},this.compileAsync=function(b,G,K=null){const J=this.compile(b,G,K);return new Promise(X=>{function ut(){if(J.forEach(function(Mt){St.get(Mt).currentProgram.isReady()&&J.delete(Mt)}),J.size===0){X(b);return}setTimeout(ut,10)}Et.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ee=null;function Qn(b){ee&&ee(b)}function Ln(){Gi.stop()}function Uc(){Gi.start()}const Gi=new Ku;Gi.setAnimationLoop(Qn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(b){ee=b,ht.setAnimationLoop(b),b===null?Gi.stop():Gi.start()},ht.addEventListener("sessionstart",Ln),ht.addEventListener("sessionend",Uc),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(G),G=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,G,L),f=dt.get(b,M.length),f.init(G),M.push(f),W.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),et.setFromProjectionMatrix(W,Yn,G.reversedDepth),B=this.localClippingEnabled,nt=ft.init(this.clippingPlanes,B),m=Z.get(b,A.length),m.init(),A.push(m),ht.enabled===!0&&ht.isPresenting===!0){const ut=T.xr.getDepthSensingMesh();ut!==null&&ya(ut,G,-1/0,T.sortObjects)}ya(b,G,0,T.sortObjects),m.finish(),T.sortObjects===!0&&m.sort(P,O),vt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,vt&&Ct.addToRenderList(m,b),this.info.render.frame++,nt===!0&&ft.beginShadows();const K=f.state.shadowsArray;At.render(K,b,G),nt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,X=m.transmissive;if(f.setupLights(),G.isArrayCamera){const ut=G.cameras;if(X.length>0)for(let Mt=0,wt=ut.length;Mt<wt;Mt++){const bt=ut[Mt];Nc(J,X,b,bt)}vt&&Ct.render(b);for(let Mt=0,wt=ut.length;Mt<wt;Mt++){const bt=ut[Mt];Ic(m,b,bt,bt.viewport)}}else X.length>0&&Nc(J,X,b,G),vt&&Ct.render(b),Ic(m,b,G);L!==null&&w===0&&(Ft.updateMultisampleRenderTarget(L),Ft.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(T,b,G),gt.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],nt===!0&&ft.setGlobalState(T.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ya(b,G,K,J){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||et.intersectsSprite(b)){J&&lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(W);const Mt=Y.update(b),wt=b.material;wt.visible&&m.push(b,Mt,wt,K,lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||et.intersectsObject(b))){const Mt=Y.update(b),wt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),lt.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),lt.copy(Mt.boundingSphere.center)),lt.applyMatrix4(b.matrixWorld).applyMatrix4(W)),Array.isArray(wt)){const bt=Mt.groups;for(let Ot=0,kt=bt.length;Ot<kt;Ot++){const Dt=bt[Ot],Zt=wt[Dt.materialIndex];Zt&&Zt.visible&&m.push(b,Mt,Zt,K,lt.z,Dt)}}else wt.visible&&m.push(b,Mt,wt,K,lt.z,null)}}const ut=b.children;for(let Mt=0,wt=ut.length;Mt<wt;Mt++)ya(ut[Mt],G,K,J)}function Ic(b,G,K,J){const X=b.opaque,ut=b.transmissive,Mt=b.transparent;f.setupLightsView(K),nt===!0&&ft.setGlobalState(T.clippingPlanes,K),J&&mt.viewport(R.copy(J)),X.length>0&&_o(X,G,K),ut.length>0&&_o(ut,G,K),Mt.length>0&&_o(Mt,G,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Nc(b,G,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new gr(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?uo:$n,minFilter:cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ut=f.state.transmissionRenderTarget[J.id],Mt=J.viewport||R;ut.setSize(Mt.z*T.transmissionResolutionScale,Mt.w*T.transmissionResolutionScale);const wt=T.getRenderTarget(),bt=T.getActiveCubeFace(),Ot=T.getActiveMipmapLevel();T.setRenderTarget(ut),T.getClearColor(N),I=T.getClearAlpha(),I<1&&T.setClearColor(16777215,.5),T.clear(),vt&&Ct.render(K);const kt=T.toneMapping;T.toneMapping=Fi;const Dt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),nt===!0&&ft.setGlobalState(T.clippingPlanes,J),_o(b,K,J),Ft.updateMultisampleRenderTarget(ut),Ft.updateRenderTargetMipmap(ut),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let se=0,me=G.length;se<me;se++){const ue=G[se],le=ue.object,It=ue.geometry,de=ue.material,Kt=ue.group;if(de.side===fi&&le.layers.test(J.layers)){const Qe=de.side;de.side=Je,de.needsUpdate=!0,Fc(le,K,J,It,de,Kt),de.side=Qe,de.needsUpdate=!0,Zt=!0}}Zt===!0&&(Ft.updateMultisampleRenderTarget(ut),Ft.updateRenderTargetMipmap(ut))}T.setRenderTarget(wt,bt,Ot),T.setClearColor(N,I),Dt!==void 0&&(J.viewport=Dt),T.toneMapping=kt}function _o(b,G,K){const J=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ut=b.length;X<ut;X++){const Mt=b[X],wt=Mt.object,bt=Mt.geometry,Ot=Mt.group;let kt=Mt.material;kt.allowOverride===!0&&J!==null&&(kt=J),wt.layers.test(K.layers)&&Fc(wt,G,K,bt,kt,Ot)}}function Fc(b,G,K,J,X,ut){b.onBeforeRender(T,G,K,J,X,ut),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(T,G,K,J,b,ut),X.transparent===!0&&X.side===fi&&X.forceSinglePass===!1?(X.side=Je,X.needsUpdate=!0,T.renderBufferDirect(K,G,J,X,b,ut),X.side=Bi,X.needsUpdate=!0,T.renderBufferDirect(K,G,J,X,b,ut),X.side=fi):T.renderBufferDirect(K,G,J,X,b,ut),b.onAfterRender(T,G,K,J,X,ut)}function xo(b,G,K){G.isScene!==!0&&(G=ot);const J=St.get(b),X=f.state.lights,ut=f.state.shadowsArray,Mt=X.state.version,wt=tt.getParameters(b,X.state,ut,G,K),bt=tt.getProgramCacheKey(wt);let Ot=J.programs;J.environment=b.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(b.isMeshStandardMaterial?$t:te).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",it),Ot=new Map,J.programs=Ot);let kt=Ot.get(bt);if(kt!==void 0){if(J.currentProgram===kt&&J.lightsStateVersion===Mt)return kc(b,wt),kt}else wt.uniforms=tt.getUniforms(b),b.onBeforeCompile(wt,T),kt=tt.acquireProgram(wt,bt),Ot.set(bt,kt),J.uniforms=wt.uniforms;const Dt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=ft.uniform),kc(b,wt),J.needsLights=pf(b),J.lightsStateVersion=Mt,J.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.directionalShadowMap.value=X.state.directionalShadowMap,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotShadowMap.value=X.state.spotShadowMap,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMap.value=X.state.pointShadowMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=kt,J.uniformsList=null,kt}function Oc(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=ta.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function kc(b,G){const K=St.get(b);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function ff(b,G,K,J,X){G.isScene!==!0&&(G=ot),Ft.resetTextureUnits();const ut=G.fog,Mt=J.isMeshStandardMaterial?G.environment:null,wt=L===null?T.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ps,bt=(J.isMeshStandardMaterial?$t:te).get(J.envMap||Mt),Ot=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,kt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!K.morphAttributes.position,Zt=!!K.morphAttributes.normal,se=!!K.morphAttributes.color;let me=Fi;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(me=T.toneMapping);const ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,le=ue!==void 0?ue.length:0,It=St.get(J),de=f.state.lights;if(nt===!0&&(B===!0||b!==y)){const Fe=b===y&&J.id===_;ft.setState(J,b,Fe)}let Kt=!1;J.version===It.__version?(It.needsLights&&It.lightsStateVersion!==de.state.version||It.outputColorSpace!==wt||X.isBatchedMesh&&It.batching===!1||!X.isBatchedMesh&&It.batching===!0||X.isBatchedMesh&&It.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&It.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&It.instancing===!1||!X.isInstancedMesh&&It.instancing===!0||X.isSkinnedMesh&&It.skinning===!1||!X.isSkinnedMesh&&It.skinning===!0||X.isInstancedMesh&&It.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&It.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&It.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&It.instancingMorph===!1&&X.morphTexture!==null||It.envMap!==bt||J.fog===!0&&It.fog!==ut||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ft.numPlanes||It.numIntersection!==ft.numIntersection)||It.vertexAlphas!==Ot||It.vertexTangents!==kt||It.morphTargets!==Dt||It.morphNormals!==Zt||It.morphColors!==se||It.toneMapping!==me||It.morphTargetsCount!==le)&&(Kt=!0):(Kt=!0,It.__version=J.version);let Qe=It.currentProgram;Kt===!0&&(Qe=xo(J,G,X));let Mr=!1,tn=!1,ys=!1;const pe=Qe.getUniforms(),an=It.uniforms;if(mt.useProgram(Qe.program)&&(Mr=!0,tn=!0,ys=!0),J.id!==_&&(_=J.id,tn=!0),Mr||y!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(D,"projectionMatrix",b.projectionMatrix),pe.setValue(D,"viewMatrix",b.matrixWorldInverse);const qe=pe.map.cameraPosition;qe!==void 0&&qe.setValue(D,st.setFromMatrixPosition(b.matrixWorld)),Rt.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&pe.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,tn=!0,ys=!0)}if(X.isSkinnedMesh){pe.setOptional(D,X,"bindMatrix"),pe.setOptional(D,X,"bindMatrixInverse");const Fe=X.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),pe.setValue(D,"boneTexture",Fe.boneTexture,Ft))}X.isBatchedMesh&&(pe.setOptional(D,X,"batchingTexture"),pe.setValue(D,"batchingTexture",X._matricesTexture,Ft),pe.setOptional(D,X,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",X._indirectTexture,Ft),pe.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",X._colorsTexture,Ft));const ln=K.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ct.update(X,K,Qe),(tn||It.receiveShadow!==X.receiveShadow)&&(It.receiveShadow=X.receiveShadow,pe.setValue(D,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(an.envMap.value=bt,an.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),tn&&(pe.setValue(D,"toneMappingExposure",T.toneMappingExposure),It.needsLights&&df(an,ys),ut&&J.fog===!0&&rt.refreshFogUniforms(an,ut),rt.refreshMaterialUniforms(an,J,H,k,f.state.transmissionRenderTarget[b.id]),ta.upload(D,Oc(It),an,Ft)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ta.upload(D,Oc(It),an,Ft),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&pe.setValue(D,"center",X.center),pe.setValue(D,"modelViewMatrix",X.modelViewMatrix),pe.setValue(D,"normalMatrix",X.normalMatrix),pe.setValue(D,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Fe=J.uniformsGroups;for(let qe=0,Ea=Fe.length;qe<Ea;qe++){const Wi=Fe[qe];Ht.update(Wi,Qe),Ht.bind(Wi,Qe)}}return Qe}function df(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function pf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,G,K){const J=St.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),St.get(b.texture).__webglTexture=G,St.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const K=St.get(b);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};const mf=D.createFramebuffer();this.setRenderTarget=function(b,G=0,K=0){L=b,E=G,w=K;let J=!0,X=null,ut=!1,Mt=!1;if(b){const bt=St.get(b);if(bt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(bt.__webglFramebuffer===void 0)Ft.setupRenderTarget(b);else if(bt.__hasExternalTextures)Ft.rebindTextures(b,St.get(b.texture).__webglTexture,St.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Dt=b.depthTexture;if(bt.__boundDepthTexture!==Dt){if(Dt!==null&&St.has(Dt)&&(b.width!==Dt.image.width||b.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(b)}}const Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Mt=!0);const kt=St.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[G])?X=kt[G][K]:X=kt[G],ut=!0):b.samples>0&&Ft.useMultisampledRTT(b)===!1?X=St.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?X=kt[K]:X=kt,R.copy(b.viewport),F.copy(b.scissor),V=b.scissorTest}else R.copy(U).multiplyScalar(H).floor(),F.copy($).multiplyScalar(H).floor(),V=Q;if(K!==0&&(X=mf),mt.bindFramebuffer(D.FRAMEBUFFER,X)&&J&&mt.drawBuffers(b,X),mt.viewport(R),mt.scissor(F),mt.setScissorTest(V),ut){const bt=St.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,bt.__webglTexture,K)}else if(Mt){const bt=G;for(let Ot=0;Ot<b.textures.length;Ot++){const kt=St.get(b.textures[Ot]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ot,kt.__webglTexture,K,bt)}}else if(b!==null&&K!==0){const bt=St.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(b,G,K,J,X,ut,Mt,wt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt]),bt){mt.bindFramebuffer(D.FRAMEBUFFER,bt);try{const Ot=b.textures[wt],kt=Ot.format,Dt=Ot.type;if(!Rt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-J&&K>=0&&K<=b.height-X&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(G,K,J,X,Pt.convert(kt),Pt.convert(Dt),ut))}finally{const Ot=L!==null?St.get(L).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,G,K,J,X,ut,Mt,wt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt]),bt)if(G>=0&&G<=b.width-J&&K>=0&&K<=b.height-X){mt.bindFramebuffer(D.FRAMEBUFFER,bt);const Ot=b.textures[wt],kt=Ot.format,Dt=Ot.type;if(!Rt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+wt),D.readPixels(G,K,J,X,Pt.convert(kt),Pt.convert(Dt),0);const se=L!==null?St.get(L).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,se);const me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Qd(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.deleteBuffer(Zt),D.deleteSync(me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,K=0){const J=Math.pow(2,-K),X=Math.floor(b.image.width*J),ut=Math.floor(b.image.height*J),Mt=G!==null?G.x:0,wt=G!==null?G.y:0;Ft.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Mt,wt,X,ut),mt.unbindTexture()};const gf=D.createFramebuffer(),_f=D.createFramebuffer();this.copyTextureToTexture=function(b,G,K=null,J=null,X=0,ut=null){ut===null&&(X!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=X,X=0):ut=0);let Mt,wt,bt,Ot,kt,Dt,Zt,se,me;const ue=b.isCompressedTexture?b.mipmaps[ut]:b.image;if(K!==null)Mt=K.max.x-K.min.x,wt=K.max.y-K.min.y,bt=K.isBox3?K.max.z-K.min.z:1,Ot=K.min.x,kt=K.min.y,Dt=K.isBox3?K.min.z:0;else{const ln=Math.pow(2,-X);Mt=Math.floor(ue.width*ln),wt=Math.floor(ue.height*ln),b.isDataArrayTexture?bt=ue.depth:b.isData3DTexture?bt=Math.floor(ue.depth*ln):bt=1,Ot=0,kt=0,Dt=0}J!==null?(Zt=J.x,se=J.y,me=J.z):(Zt=0,se=0,me=0);const le=Pt.convert(G.format),It=Pt.convert(G.type);let de;G.isData3DTexture?(Ft.setTexture3D(G,0),de=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ft.setTexture2DArray(G,0),de=D.TEXTURE_2D_ARRAY):(Ft.setTexture2D(G,0),de=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const Kt=D.getParameter(D.UNPACK_ROW_LENGTH),Qe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Mr=D.getParameter(D.UNPACK_SKIP_PIXELS),tn=D.getParameter(D.UNPACK_SKIP_ROWS),ys=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dt);const pe=b.isDataArrayTexture||b.isData3DTexture,an=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const ln=St.get(b),Fe=St.get(G),qe=St.get(ln.__renderTarget),Ea=St.get(Fe.__renderTarget);mt.bindFramebuffer(D.READ_FRAMEBUFFER,qe.__webglFramebuffer),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ea.__webglFramebuffer);for(let Wi=0;Wi<bt;Wi++)pe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(b).__webglTexture,X,Dt+Wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(G).__webglTexture,ut,me+Wi)),D.blitFramebuffer(Ot,kt,Mt,wt,Zt,se,Mt,wt,D.DEPTH_BUFFER_BIT,D.NEAREST);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||St.has(b)){const ln=St.get(b),Fe=St.get(G);mt.bindFramebuffer(D.READ_FRAMEBUFFER,gf),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,_f);for(let qe=0;qe<bt;qe++)pe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ln.__webglTexture,X,Dt+qe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ln.__webglTexture,X),an?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.__webglTexture,ut,me+qe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fe.__webglTexture,ut),X!==0?D.blitFramebuffer(Ot,kt,Mt,wt,Zt,se,Mt,wt,D.COLOR_BUFFER_BIT,D.NEAREST):an?D.copyTexSubImage3D(de,ut,Zt,se,me+qe,Ot,kt,Mt,wt):D.copyTexSubImage2D(de,ut,Zt,se,Ot,kt,Mt,wt);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else an?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(de,ut,Zt,se,me,Mt,wt,bt,le,It,ue.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(de,ut,Zt,se,me,Mt,wt,bt,le,ue.data):D.texSubImage3D(de,ut,Zt,se,me,Mt,wt,bt,le,It,ue):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,Zt,se,Mt,wt,le,It,ue.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,Zt,se,ue.width,ue.height,le,ue.data):D.texSubImage2D(D.TEXTURE_2D,ut,Zt,se,Mt,wt,le,It,ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,Kt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Mr),D.pixelStorei(D.UNPACK_SKIP_ROWS,tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ys),ut===0&&G.generateMipmaps&&D.generateMipmap(de),mt.unbindTexture()},this.initRenderTarget=function(b){St.get(b).__webglFramebuffer===void 0&&Ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ft.setTextureCube(b,0):b.isData3DTexture?Ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ft.setTexture2DArray(b,0):Ft.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){E=0,w=0,L=null,mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const eu={type:"change"},Cc={type:"start"},nf={type:"end"},Wo=new Fu,nu=new Pi,y_=Math.cos(70*Ke.DEG2RAD),Ae=new q,je=2*Math.PI,ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nl=1e-6;class E_ extends kp{constructor(t,e=null){super(t,e),this.state=ae.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:Zr.ROTATE,TWO:Zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new mr,this._lastTargetPosition=new q,this._quat=new mr().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ch,this._sphericalDelta=new Ch,this._scale=1,this._panOffset=new q,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new q,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T_.bind(this),this._onPointerDown=b_.bind(this),this._onPointerUp=A_.bind(this),this._onContextMenu=U_.bind(this),this._onMouseWheel=C_.bind(this),this._onKeyDown=P_.bind(this),this._onTouchStart=D_.bind(this),this._onTouchMove=L_.bind(this),this._onMouseDown=w_.bind(this),this._onMouseMove=R_.bind(this),this._interceptControlDown=I_.bind(this),this._interceptControlUp=N_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(eu),this.update(),this.state=ae.NONE}update(t=null){const e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=je:i>Math.PI&&(i-=je),r<-Math.PI?r+=je:r>Math.PI&&(r-=je),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ae.length();o=this._clampDistance(a*this._scale);const h=a-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),s=!!h}else if(this.object.isOrthographicCamera){const a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=h!==this.object.zoom;const l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wo.origin.copy(this.object.position),Wo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wo.direction))<y_?this.object.lookAt(this.target):(nu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wo.intersectPlane(nu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>nl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nl||this._lastTargetPosition.distanceToSquared(this.target)>nl?(this.dispatchEvent(eu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?je/60*this.autoRotateSpeed*t:je/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Ae.copy(r).sub(this.target);let s=Ae.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=t-i.left,s=e-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function b_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function T_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function A_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nf),this.state=ae.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function w_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ae.DOLLY;break;case es.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ae.ROTATE}break;case es.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ae.PAN}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Cc)}function R_(n){switch(this.state){case ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function C_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ae.NONE||(n.preventDefault(),this.dispatchEvent(Cc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(nf))}function P_(n){this.enabled!==!1&&this._handleKeyDown(n)}function D_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ae.TOUCH_ROTATE;break;case Zr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ae.TOUCH_PAN;break;default:this.state=ae.NONE}break;case 2:switch(this.touches.TWO){case Zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ae.TOUCH_DOLLY_PAN;break;case Zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ae.TOUCH_DOLLY_ROTATE;break;default:this.state=ae.NONE}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Cc)}function L_(n){switch(this._trackPointer(n),this.state){case ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ae.NONE}}function U_(n){this.enabled!==!1&&n.preventDefault()}function I_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function N_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Lt=[-1,1],{hypot:F_,atan2:O_,acos:iu,max:ar,min:qs,abs:zr}=Math,gs=n=>n|16777216,ea=n=>qs(1,ar(0,n));function _s(n){return n=ea(n),n*n*(3-2*n)}function Ee(n,t,e,i){return _s((n-t)/(e-t))*_s((i-n)/(i-e))}function Yt(n,t=0,e=0,i=0){const r=new qn;return r.position.set(t,e,i),n.add(r),r}const ru=(n,t,e)=>(n+128<<16)+(t+128<<8)+e+128,il=[65536,256,1],su=new Map,k_=new rc({vertexColors:!0});class B_{cells=new Map;box(t,e,i,r,s=e,o=i,a=r){for(let h=Math.round(qs(e,s));h<=Math.round(ar(e,s));h++)for(let l=Math.round(qs(i,o));l<=Math.round(ar(i,o));l++)for(let u=Math.round(qs(r,a));u<=Math.round(ar(r,a));u++)this.cells.set(ru(h,l,u),t)}oval(t,e,i,r,s,o,a,h=2.35){for(let l=Math.ceil(e-s);l<=e+s;l++){const u=(zr(l-e)/s)**h;for(let d=Math.ceil(i-o);d<=i+o;d++){const c=u+(zr(d-i)/o)**h;if(!(c>1.001))for(let p=Math.ceil(r-a);p<=r+a;p++)c+(zr(p-r)/a)**h<=1.001&&this.cells.set(ru(l,d,p),t)}}}stroke(t,e,i,r=0,s=r){const o=i[0]-e[0],a=i[1]-e[1],h=i[2]-e[2],l=ar(1,Math.ceil(ar(zr(o),zr(a),zr(h))*1.35));for(let u=0;u<=l;u++){const d=u/l,c=r+d*(s-r),p=Math.round(e[0]+d*o),x=Math.round(e[1]+d*a),v=Math.round(e[2]+d*h);c<1?this.box(t,p,x,v):this.oval(t,p,x,v,c,c,c)}}repaint(t){for(const[e,i]of this.cells){const r=t((e>>16)-128,(e>>8&255)-128,(e&255)-128,i);r!==void 0&&this.cells.set(e,r)}}finish(t){const e=[],i=[],r=[],s=[];for(const[h,l]of this.cells){const u=(h>>16)-128,d=(h>>8&255)-128,c=(h&255)-128;let p=su.get(l);p||(p=new jt(l&16777215),su.set(l,p));const x=Math.imul(u*991+d*30103+c*107,1597334677)>>>27,v=l>16777215?2.5:x<2?.86:x>29?1.11:1;for(let m=0;m<3;m++){const f=(m+1)%3,A=(m+2)%3;for(const M of Lt){const T=h+il[m]*M;if(this.cells.has(T))continue;const g=e.length/3;for(let E=0;E<4;E++){const w=E===1||E===2?1:-1,L=E>1?1:-1,_=il[f]*w,y=il[A]*L,R=+this.cells.has(T+_)+ +this.cells.has(T+y)+ +this.cells.has(T+_+y),F=v*(1-.105*R),V=.5*w,N=.5*L,I=.5*M;m===0&&e.push(u+I,d+V,c+N),m===1&&e.push(u+N,d+I,c+V),m===2&&e.push(u+V,d+N,c+I),i.push(m===0?M:0,m===1?M:0,m===2?M:0),r.push(p.r*F,p.g*F,p.b*F)}M===1?s.push(g,g+1,g+2,g,g+2,g+3):s.push(g,g+2,g+1,g,g+3,g+2)}}}const o=new Jn;o.setAttribute("position",new on(e,3)),o.setAttribute("normal",new on(i,3)),o.setAttribute("color",new on(r,3)),o.setIndex(s);const a=new Xe(o,k_);return a.castShadow=a.receiveShadow=!0,t.add(a),a}}function Qt(n,t){const e=new B_;return t(e),e.finish(n)}function Pc(n,t,e,i,r,s,o,a,h=0){const l=qs(s+o-.001,ar(.1,F_(i,r))),u=O_(i,r),d=iu(Ke.clamp((s*s+l*l-o*o)/(2*s*l),-1,1)),c=iu(Ke.clamp((o*o+l*l-s*s)/(2*o*l),-1,1));n.rotation.z=u+a*d,t.rotation.z=-a*(d+c),e.rotation.z=h-n.rotation.z-t.rotation.z}const{sin:Pe,cos:hr,PI:aa,max:rf,abs:oc,sqrt:sf}=Math,Li=2301221,Gs=3482922,rs=16772029,ac=15385737,Dc=12486212,bi=5399862,Ki=7833674,Hr=3097394,Us=3558966,rl=11250266,Is=12167778;function Ti(n,t,e,i,r){for(let s=1;s<e.length;s++){const o=(r-i)/(e.length-1);n.stroke(t,e[s-1],e[s],i+(s-1)*o,i+s*o)}}function z_(n,t){const e=new qn,i=Yt(e),r=Yt(i);i.rotation.y=-aa/2;const s=_i.croc.front*n/41;i.scale.set(s,t*n/14.5,s),Qt(r,c=>{c.oval(Is,0,-1.3,0,19.5,4.6,7.6),c.oval(bi,0,0,0,19.8,5,8.1),c.oval(Ki,-1,1.5,0,17.8,4.3,7.2),c.oval(bi,13,.5,0,7.8,4.4,6.3);for(let p=-16;p<=14;p+=3){const x=1-(p/21)**2,v=Math.round(4.7*x+.6),m=Math.round(2+x*3.3);for(const f of Lt)c.box(Hr,p,m-1,f,p+1,m+1,f*2),c.box(Ki,p+1,m+1,f,p+1,m+1,f*2),c.box(Us,p,m-2,f*v,p+1,m,f*(v-1)),c.box(rl,p+1,m,f*v,p+1,m,f*(v-1)),c.stroke(p%2?Hr:bi,[p,m-3,f*(v+1)],[p+1,-2,f*(v+2)]),c.box(Is,p,-3,f*(v+1),p+1,-3,f*(v+1))}});const o=Yt(r,15,.35),a=Yt(o,2,-1.22);Qt(o,c=>{c.oval(bi,3,1,0,8.2,3.8,6.4),c.oval(Ki,9,1,0,7.5,2.7,4.5),c.oval(bi,15,.65,0,6.1,2.2,3.55,3.6),c.oval(Ki,19,1,0,3.1,2.6,3.3),c.oval(6565673,10,-1,0,11.6,1,3.6,3.4);for(const p of Lt){c.oval(Hr,5,3.25,p*4.2,3.1,2.1,2.2),c.oval(Ki,5,4.05,p*4.2,3.4,1.5,2.3),c.box(Li,5,2,p*6,7,4,p*6),c.box(15644218,5,3,p*6,7,3,p*6),c.box(Li,6,3,p*6),c.box(16770422,7,4,p*6),c.stroke(rl,[4,5,p*6],[8,4,p*5],1,0),c.stroke(Us,[7,2,p*5],[14,1,p*3],1,.5),c.stroke(rl,[10,3,p*2],[17,2,p*2]),c.box(Hr,19,3,2*p,20,3,2*p),c.box(Li,20,3,2*p),c.stroke(Is,[5,0,p*6],[13,0,p*4]),c.box(Is,14,0,p*3,21,0,p*3);for(let x=7;x<=21;x+=2){const v=x<10?5:x<13?4:3;c.box(rs,x,-1,p*v,x,x===11||x===19?-3:-2,p*v)}}}),Qt(a,c=>{c.oval(Is,8,-1.5,0,11,1.6,4,3.2),c.oval(7418158,8,-.5,0,10.8,1,3.8,3.2),c.oval(13457989,8,0,0,8.4,.65,2.5);for(const p of Lt){c.stroke(ac,[4,-2,p*4],[17,-2,p*3],1,1);for(let x=6;x<19;x+=2)c.box(rs,x,-1,p*3,x,x===14?1:0,p*3)}});const h=[];let l=r;for(let c=0;c<3;c++){const p=Yt(l,c?-13:-15,c?-.42:0,0),x=[5.2,3.7,2.3,.45];Qt(p,v=>{v.stroke(bi,[0,0,0],[-14,-.5,0],x[c],x[c+1]);for(let m=0;m<=12;m+=3){const f=Math.round(x[c]+m*(x[c+1]-x[c])/13);for(const A of Lt){const M=Math.floor(f*.51)*A;v.box(Hr,-m,f-2,M,-m-1,f,M),v.box(Ki,-m,f,M),v.box(Us,-m,-1,f*A,-m-1,0,f*A)}}}),l=p,h.push(p)}const u=Lt.flatMap(c=>Lt.map(p=>{const x=Yt(r,10.5*p,-.1,5*c),v=Yt(x,-2.5*p,-2.4,5*c),m=Yt(v,1.5,-2.57,c);return Qt(x,f=>{f.stroke(bi,[0,0,0],[-2.5*p,-2.4,c*5],3.2,2.35),f.stroke(Ki,[0,1,c],[-2.5*p,-1,c*6],1,.6),f.box(Hr,-2*p,-2,6*c,-2*p,-1,7*c)}),Qt(v,f=>f.stroke(Us,[0,0,0],[1.5,-2.6,c],2.24,1.55)),Qt(m,f=>{f.oval(bi,1,-.46,0,2.5,1,2.1);for(let A=-1;A<=1;A++)f.stroke(Us,[1,-1,0],[4-oc(A),-1,A*2],1,.7),f.box(Dc,5-oc(A),-1,A*2)}),{s:c,end:p,arm:x,wrist:v,foot:m}})),d=(c,p,x)=>{const v=1/sf(n*e.scale.y),m=x*11.5*v,f=c==="walk"?.55:c==="run"||c==="charge"?1:0,A=c==="bite"||c==="charge"||c==="pounce",M=A?Ee(p,.2,.6,.96):0,T=A?Ee(p,.015,.38,.61):0,g=c==="swipe"?Ee(p,.05,.56,.92):0,E=c==="hit"?Ee(p,0,.28,1):0,w=c==="down"?1:c==="fall"?_s(p):0,L=Pe(x*2.4)*(1-w);r.position.set(4+4*M-1.7*E,7.57+.1*L+f*(.72+.22*Pe(m*2))+1.5*M+.91*w+6.85*Pe(aa*w),0),r.rotation.set(w*2.93+.05*f*Pe(m),f*.105*Pe(m)+g*.52,.06*M+.08*E),o.rotation.set(-.14*g,.155*(1-w)-.15*f*Pe(m)+.26*g,.097+.019*L+.35*T-.064*M+.12*E),a.rotation.z=-.165-.028*L-.51*T+.16*M-.12*E;for(let _=0;_<3;_++){const y=h[_];y.rotation.y=(.13+Pe(x*1.85-_*.65)*.12+.24*f*Pe(m-_*.69)+.34*g)*(1-w),y.rotation.z=(_===0?.105:_===1?.012:-.062)*(1-w)-.044*M}for(const{arm:_,wrist:y,foot:R,s:F,end:V}of u){const N=F*V*f*Pe(m),I=rf(0,F*V*hr(m))*f;_.rotation.y=.58*F*N,_.rotation.x=F*(.28*I-.6*w)-r.rotation.x*(1-w)**7,y.rotation.z=.35*N+.42*I+.41*w,R.rotation.z=-.38*N-.23*I}};return d("idle",0,0),{root:e,pose:d}}const H_={muskox:[5256755,2891814,8410428,13080156],ibex:[11630918,5911851,13539679,15586720],elk:[12544309,5910566,14651714,16767893]};function V_(n,t){for(const e of Lt)if(t==="muskox")n.oval(ac,2,5,3*e,4.6,2.6,3.6,3),n.stroke(rs,[4,6,e],[3,6,6*e],1.7,1.5),Ti(n,ac,[[2,5,5*e],[0,4,8*e],[-1,0,9*e],[1,-4,10*e]],2.6,1.6),Ti(n,rs,[[1,-4,10*e],[4,-5,11*e],[7,-3,12*e],[8,1,12*e]],1.85,.65),n.stroke(Gs,[8,0,12*e],[8,2,12*e]);else if(t==="ibex"){let i=[0,4,e*2.5];for(let r=1;r<=22;r++){const s=r*1.95/22,o=[-.24-15*(1-hr(s)),4+15*Pe(s),e*(2.5+.38*r)],a=2.44-.075*r;n.stroke(r<4?6899762:9265725,i,o,a+.08,a),r%2===0&&r<18&&n.oval(12817499,o[0]+hr(s)*a*.74,o[1]+Pe(s)*a*.74,o[2],1.01,1.14,a+.11),i=o}n.stroke(5585456,i,[-22,16,11*e])}else Ti(n,7817521,[[0,4,2*e],[1,7,4*e],[-1,10,6*e],[-5,13,8*e],[-11,16,10*e]],1.95,1.45),Ti(n,11301437,[[-11,16,10*e],[-16,19,11*e],[-18,22,11*e]],1.45,.61),Ti(n,11102780,[[1,7,4*e],[6,8,5*e],[8,11,6*e]],1.55,.69),Ti(n,12288073,[[-3,11,7*e],[-1,15,8*e],[-1,18,8*e]],1.54,.69),Ti(n,11301437,[[-8,14,9*e],[-6,19,11*e],[-7,22,11*e]],1.66,.69),Ti(n,12944452,[[-13,17,10*e],[-12,20,10*e],[-13,23,10*e]],1.5,.62),n.stroke(rs,[-16,19,11*e],[-20,19,13*e],1.05,.49),n.stroke(Dc,[1,5,3*e],[-1,9,5*e],1.26,1.06)}function G_(n,t,e){const i=n==="muskox",r=n==="elk",[s,o,a,h]=H_[n],l=new qn,u=Yt(l),d=Yt(u);u.rotation.y=-aa/2;const c=i?20.5:r?26:22.5,p=i?34:r?34.5:31;u.scale.setScalar(e*t/p);const x=Yt(d,i?11:10,i?2:3),v=Yt(x,i?10:r?11:8,i?1:r?10.2:7.75),m=Yt(d,i?-19:-16,3);Qt(d,g=>{if(i){g.oval(o,-1,-1,0,20.8,11.3,9.9,2.66),g.oval(s,6,1,0,14.5,12,10.6,2.52),g.oval(a,-4,5,0,14.9,5.6,9.2),g.oval(h,-6,7.3,0,10.1,3.7,6.7);for(const E of Lt)for(let w=0;w<18;w++){const L=-18+w*2,_=E*(10.35-3.2*(oc(L)/19)**4),y=4.8+2.7*Pe(w*.62)+.17*L,R=-13+1.95*hr(w*2.7);g.stroke(w%3?s:o,[L,y,_-1*E],[L-.35,R,_],2.38,.61),g.stroke(w%4===0?4730668:6833462,[L,y,_],[L-1,y-5-w%4,_+1*E],1.53,.56),w<13&&g.stroke(a,[L,6,_-E*3],[L-1,2+2.1*hr(w*1.5),_],1.51,.7)}}else{g.oval(s,-1,0,0,17.2,7.3,6.6,2.45),g.oval(a,-4,2,0,14.1,5.8,6.4),g.oval(h,-1,-4.6,0,12.4,3.5,5.6),g.oval(s,-10,0,0,8.7,7.6,6.55),g.oval(h,-15,1.2,0,4.2,5.3,5.55),g.oval(s,9,0,0,8,8.45,6.5),g.stroke(r?o:7684135,[9,7,0],[-13,7.5,0],1.2,.58);for(const E of Lt)g.stroke(a,[-12,5,E*4],[-2,5,E*5],1.21,.59),g.stroke(9327151,[8,-5,E*5],[-5,-5,E*5],1,.8),g.stroke(h,[-10,-3,E*5],[-12,2,6*E],1.21,.6)}}),Qt(x,g=>{const E=v.position.x,w=v.position.y;g.stroke(r||i?o:s,[0,0,0],[E,w,0],i?9:6.4,i?6:3.6),g.stroke(i?s:r?7815211:a,[2,1,0],[E,w+1,0],i?7:5,i?5:3);for(const L of Lt)for(let _=0;_<5;_++){const y=_/5,R=i?11:r?6.8:4.9,F=L*((i?8:5)-y*2);g.stroke(_%2?r?7618088:s:o,[E*y,w*y+1,F],[E*y-2,w*y-R,F],i?2.95:1.96,.51)}}),Qt(v,g=>{const E=i?6:4,w=i?3810600:r?8995621:s;g.oval(w,1,0,0,i?7:5.4,E+1,E),g.stroke(i?s:12023617,[3,-.5,0],[8,-3,0],i?5.4:3.25,i?3.8:2.35),g.oval(i?9593668:h,8,-3,0,3.65,i?3.55:2.46,i?4.5:2.85),g.oval(Li,10,-2.3,0,1.95,i?2.3:1.4,i?3.5:2.18,2.8),g.box(Gs,9,-4,i?-3:-2,11,-4,i?3:2),n==="ibex"&&(g.stroke(o,[5,-4,0],[4,-10,0],2.3,.61),g.stroke(Gs,[6,-5,1],[4,-9,1],1.21,.64));for(const L of Lt)g.stroke(i?s:o,[-2,2,L*(E-1)],[-5,i?2:5,L*(E+4)],2.65,1),g.stroke(i?a:h,[-2,3,L*E],[-4,i?3:5,L*(E+3)],1.34,.49),g.stroke(i?a:h,[3,3,L*(E-1)],[7,0,L*(E-2)],1,.69),g.stroke(i?10251592:h,[3,-1,L*E],[7,-3,L*(E-2)]),g.box(Li,2,0,L*E,4,1,L*E),g.box(16491316,3,0,L*E),g.box(16768923,2,1,L*E),i&&(g.box(Li,3,0,6*L,5,2,6*L),g.box(Dc,4,1,6*L),g.box(rs,5,1,6*L)),g.box(1381147,11,-2,L*(i?3:1));V_(g,n)}),Qt(m,g=>{g.stroke(i?o:h,[0,0,0],[-4,i?-7:r?-3:2,0],2.5,1.16),g.stroke(i?Li:o,[-1,1,0],[-5,i?-9:r?-2:3,0],1.38,.63)});const f=(c-1.95)*.49,A=(c-1.95)*.51,M=Lt.flatMap(g=>Lt.map(E=>{const w=E===1,L=(w?1:-1)*(i?11.5:10),_=Yt(d,L,0,g*(i?6.2:4.1)),y=Yt(_,0,-f),R=Yt(y,0,-A),F=i?4.45:w?2.96:3.75;return Qt(_,V=>{V.oval(s,0,-1,0,F+1,f*.77,F),V.stroke(i?o:s,[0,-1,0],[0,-f,0],F,F*.5),V.stroke(i?s:a,[-.3,2,F*g*.65],[.3,-f*.65,F*.67*g],F*.53,.45),V.oval(o,0,-f,0,F*.57,2.2,F*.56)}),Qt(y,V=>{const N=i?2.3:1.6;V.stroke(i?h:o,[0,0,0],[0,-A,0],N+.24,N-.3),V.stroke(i?a:s,[.5,-1,g],[.5,-A*.57,g],N*.67,.65),V.oval(Gs,0,-A+1,0,N+.1,1.64,N)}),Qt(R,V=>{for(const N of Lt)V.oval(Li,.76,-.9,N*.84,i?2.57:2.16,1.31,i?1.3:1.04,3.3);V.box(5718074,0,0,-1,2,0,1),V.box(Gs,2,-1,0)}),{s:g,end:E,x:L,thigh:_,shin:y,foot:R}})),T=(g,E,w)=>{const L=w*(i?10:13.7)/sf(t*l.scale.y),_=g==="walk"?.53:g==="run"||g==="charge"?1:0,y=g==="charge"||g==="bite",R=y?Ee(E,.085,.61,.98):0,F=y?Ee(E,0,.28,.58):0,V=g==="swipe"||g==="kick"?Ee(E,.07,.6,.98):0,N=g==="hit"?Ee(E,0,.22,1):0,I=g==="down"?1:g==="fall"?_s(E):0,j=Pe(w*2.4)*(1-I),k=.028*_*Pe(2*L)-.067*R+.14*N+.25*V,H=c+.18*j-_*(.96+.97*hr(2*L))-1.52*F-1.1*R;d.position.set(1.72*R+2.3*V-1.7*N,H*(1-I)+(i?14.42:7.9)*I+(i?13:19)*I*(1-I),0),d.rotation.set(1.53*I,.065*N,k),x.rotation.z=.021*j-.035*_-(i?.16:.48)*R-.12*F+.14*N+.105*V-.19*I,v.rotation.z=.02*j-(i?.22:r?.37:.43)*R-.16*F+.09*V-.17*I,v.rotation.y=(i?.34:r?.13:.2)*(1-I)*(1-R)*(1-_)+.039*Pe(w*1.4)*(1-I)+.12*N,v.rotation.x=I*(i?-.5:-.73),m.rotation.y=.21*Pe(3*w)*(1-I),m.rotation.z=-.17*_-.06*j+.12*I;for(const{s:P,end:O,x:U,thigh:$,shin:Q,foot:et}of M){const nt=L+(O===1?0:aa)+(P>0?1.39:0),B=rf(0,hr(nt))*_,W=O*1.55+P*(O>0?1.8:2.3)+_*Pe(nt)*(i?5.5:7),st=H-2.5+U*Pe(k)-B*(i?3.9:6);if(Pc($,Q,et,W,st,f,A,-O,-B*.45),$.rotation.z-=k,O===1){const lt=V*(P<0?1:.52);$.rotation.z+=(1.39-$.rotation.z)*lt,Q.rotation.z+=(-.08-Q.rotation.z)*lt,et.rotation.z+=(-1.13-et.rotation.z)*lt}$.rotation.z+=I*(O*.47+.16*P-$.rotation.z),Q.rotation.z+=I*(O*.39-Q.rotation.z),et.rotation.z+=I*(-O*.53-et.rotation.z)}};return T("idle",0,0),{root:l,pose:T}}function W_(n,t){const e=_i[n].shoulder/100;return n==="croc"?z_(t,e):G_(n,t,e)}const Un=2431268,ke=4797242,yn=8463653,$e=12468263,Xo=15029799,ve=14584102,Ns=16763217,Yo=gs(16759861),Ai=gs(16730891),Ji=1519426,In=3624291,Vr=6124676,ou=10399674,wi=7845571,Fs=11196630,Nn=4685457,qr=15793407,ai=12836587,li=1275264,rr=1756354,jr=gs(5439474),sl=5389363;function ol(n,t,e,i,r,s,o){n.stroke(li,[t,e,i],[t+r,e+s,i+o],2.2,.4),n.stroke(rr,[t+1,e+1,i],[t+r,e+s,i+o],1.35,.4),n.stroke(jr,[t+1,e+2,i],[t+r,e+s,i+o])}const X_={head(n){n.oval(Un,0,0,0,4.7,5.3,4.3,3.5),n.oval(yn,-1,1,0,4.7,4.9,4.5,3.1),n.oval($e,0,3,0,4.7,3.3,4.1,3.6),n.oval(Un,3,0,0,2.3,2.7,4,3.3),n.stroke(ke,[4,3,0],[-6,5,0],2,.9),n.stroke(Xo,[3,5,0],[-5,6,0],1,.4);for(const t of Lt)n.stroke(ve,[5,1,t],[1,3,4*t],1,1),n.stroke(Ns,[5,2,t],[2,3,4*t]),n.stroke(gs(16772488),[5,0,t],[5,0,t*3]),n.box(Ai,4,0,4*t,3,0,4*t),n.stroke($e,[1,0,4*t],[4,-4,2*t],1.6,1),n.stroke(Ns,[2,-1,4*t],[4,-4,t]),n.stroke(ke,[0,1,4*t],[-4,4,5*t],1.3,.6),n.stroke(ve,[0,1,5*t],[-6,4,5*t],1,.5),n.box(Ai,0,1,5*t);n.oval(ke,4,-3,0,1.6,1.6,2.3),n.box(ve,5,-4,-1,5,-3,1),n.box(Un,5,-3,0),n.box(Ns,5,1,0,5,4,0)},ribbon(n){n.stroke(yn,[1,0,0],[-4,2,0],2,1.6),n.stroke($e,[-3,2,0],[-9,1,0],1.7,.5),n.stroke(Xo,[-2,3,0],[-7,3,0],1,.5),n.stroke(ve,[-2,0,0],[-7,-1,0])},chest(n){n.oval(ke,0,16,0,3.3,4.7,3.6),n.oval(Un,0,9,0,4.2,9.1,6,3),n.oval(yn,-.7,12,0,4.2,5,7.5,3);for(const t of Lt){n.oval($e,2.8,13,3.5*t,2.6,3.4,3.5,3.4),n.stroke(Xo,[5,13,2*t],[4,15,6*t],1.1,.4),n.stroke(ve,[5,11,t],[4,13,6*t],1,.7),n.stroke(Ns,[5,10,t],[4,12,6*t]),n.stroke(Ai,[5,12,2*t],[5,14,5*t]),n.stroke(Yo,[5,13,2*t],[4,15,4*t]);for(let e=0;e<3;e++){const i=4+e*2;n.stroke(e===2?$e:yn,[4,i,t],[3,i+1,5*t],1,1),n.stroke(ve,[4,i,2*t],[3,i+1,5*t]),n.stroke(ke,[-4,i,0],[-3,i+1,t*5],1,1)}n.stroke($e,[-4,15,2*t],[-5,9,5*t],1.2,.8),n.stroke(ve,[-4,15,2*t],[-5,10,5*t])}n.stroke(Un,[5,9,0],[5,15,0],1.5,1),n.stroke(Ai,[6,10,0],[6,14,1],1,.7),n.stroke(Yo,[6,10,0],[6,12,0]),n.oval(ke,0,17,0,4.2,1.4,5.9,3),n.box(ve,3,17,-3,4,17,3)},belt(n){n.oval(Un,0,-1,0,4.5,4.2,5.6,3);for(const t of Lt)n.box(yn,-3,-5,4*t,3,0,5*t),n.box($e,-2,-3,5*t,2,-1,6*t),n.box(ve,-2,-4,5*t,2,-4,6*t),n.stroke(ke,[-3,0,t*3],[-5,-7,4*t],1.9,1.1);n.box(ke,4,-5,-2,5,1,2),n.box(ve,5,-5,-2,5,-5,2),n.oval(ke,0,1,0,5.5,1.7,6.4,4),n.box(ve,5,0,-2,5,2,2),n.box(yn,6,1,-1,6,1,1),n.box(Yo,6,1,0)},scarf(n){n.stroke(yn,[0,0,0],[-6,-6,1],1.7,1.1),n.stroke($e,[-5,-6,1],[-10,-8,1],1,.5),n.stroke(ve,[-3,-3,2],[-8,-7,2])},arm(n,t){n.oval(Un,0,-5,0,2.6,5.4,2.5),n.oval(ke,0,-1,0,3.8,4.4,3.4,3),n.oval(ve,0,-1,0,4.1,3.1,3.7,3),n.oval(yn,0,.4,0,4.2,3,3.9,3),n.oval($e,0,1,t,3.8,2.6,3.3,3),n.stroke(Xo,[2,2,3*t],[-2,2,3*t],1,.4),n.stroke(ve,[2,-1,4*t],[-3,1,4*t]),n.stroke(Ai,[2,0,4*t],[-2,2,4*t]),n.oval(yn,0,-5,0,2.8,1.6,2.6,3.5),n.box(ve,-1,-6,2*t,1,-6,2*t)},fist(n,t){n.oval(ke,0,-3,0,3.1,5,3,3.5),n.oval(yn,0,-4,0,3.3,3.4,3.2,3),n.oval($e,0,-3,0,3.2,2.2,3.3,3),n.oval(ve,0,-6,0,3.3,1.2,3.2,4),n.stroke(Ai,[-1,-5,3*t],[1,-3,3*t],1,.5),n.stroke(Yo,[0,-4,4*t],[-1,-2,3*t]),n.oval(Un,0,-9,0,2.9,2.8,2.8,4),n.box($e,-2,-10,-2,2,-8,2),n.box(ke,2,-9,-2*t,3,-8,-t);for(let e=-2;e<=2;e+=2)n.box(ve,-2,-11,e,1,-10,e),n.box(Ns,1,-11,e);n.box(Ai,-1,-8,2*t,1,-8,2*t)},thigh(n,t){n.oval(Un,0,-6,0,3,6.7,2.8,3.1),n.oval(ke,.5,-6,1*t,2.8,4.5,2.3,3),n.stroke($e,[1,-4,3*t],[2,-8,2*t],1,.6),n.box(ve,2,-8,2*t)},shin(n,t){n.oval(ke,0,-6,0,2.5,6.4,2.5,3.5),n.oval(yn,.5,-5,0,2.6,4.3,2.8,3.5),n.oval($e,1,-.3,0,2.5,2.8,2.8,3),n.stroke(ve,[3,-1,0],[2,-8,0],1.2,.6),n.stroke(Ai,[1,-2,2*t],[1,-7,2*t]),n.oval(ve,0,-9,0,2.6,1.2,2.4,3.4)},foot(n){n.oval(ke,1,-.4,0,4.7,2.1,2.5,3.8),n.box(Un,-2,-2,-2,5,-2,2),n.box($e,3,-1,-2,5,0,2),n.box(ve,5,-1,-2,5,-1,2)}},Y_={head(n){n.oval(Nn,0,0,0,4.9,5.1,4.7,3.2),n.oval(wi,2,0,0,3,4.3,4.4,3.6),n.oval(Fs,3,-2,0,2.2,2.6,3.1,3),n.box(Nn,5,-3,-2,5,-3,2),n.box(Fs,5,-1,-1,6,0,1);for(const t of Lt){n.box(Ji,4,0,t,5,1,3*t),n.box(jr,5,0,2*t,5,0,3*t),n.stroke(ai,[5,1,t],[3,2,4*t],1.2,.6),n.box(Nn,0,-1,4*t,1,1,5*t),n.stroke(qr,[1,1,4*t],[2,-3,4*t],1.4,1.2),n.stroke(ai,[2,-3,4*t],[4,-6,2*t],1.7,.7),n.stroke(qr,[4,-4,2*t],[4,-6,0],1.6,.6),n.stroke(ai,[-2,3,4*t],[-4,-1,4*t],1.6,1.2),n.box(li,-4,-2,4*t,-3,-2,5*t);for(let e=0;e<4;e++)n.oval(al(e),4+e%2,-3-e*2,3*t,1.35,1.65,1.35);n.box(li,4,-8,2*t,5,-8,4*t),n.box(rr,5,-8,4*t)}n.oval(ai,-2,2,0,4.3,4,4.7,3);for(let t=-2;t<=2;t++)n.stroke(al(t),[2,4,t*2],[-5,5-Math.abs(t),t*2],1.6,1);n.oval(qr,-2,5,0,4,1.7,2.3),n.stroke(qr,[1,4,2],[4,2,3],1.4,.6)},ribbon(n){for(const t of Lt){for(let e=0;e<8;e++){const i=-1-Math.round(e*1.1),r=1-2*e,s=t*(2+e%2)+1;n.oval(al(e),i,r,s,1.8,1.7,1.7),(e===1||e===4||e===6)&&n.oval(li,i,r-.8,s,1.9,.9,1.6,3)}n.stroke(qr,[-9,-13,3*t+1],[-10,-16,4*t+1],1.7,.6)}},chest(n){n.oval(Nn,0,16,0,3.8,4.6,3.8),n.oval(Nn,0,9,0,4.8,8.1,6.5),n.oval(wi,0,12,0,4.9,5.7,8.4),n.oval(wi,1,5,0,3.2,5.8,4.9);for(const t of Lt){n.oval(Fs,3,12,3.6*t,2.7,3.3,3.7,3),n.stroke(ai,[5,14,t],[3,15,t*6]),n.oval(wi,-2,10,5*t,2.7,5,2.9);for(let e=4;e<=8;e+=2)n.oval(wi,4,e,1.5*t,1.3,1.1,1.6);n.stroke(In,[-4,8,3*t],[-4,15,6*t],2,2.5),ol(n,-4,14,5*t,-1,5,2*t)}for(let t=3;t<17;t++){const e=Math.round(-5+(t-3)*.81),i=t<10?5:t<15?6:4;n.box(Ji,i-1,t,e-2,i,t,e+1),n.box(In,i,t,e-1,i,t,e),n.box(Vr,i,t,e+1)}n.oval(In,5,13,4,2,3,3,3),n.oval(li,7,13,4,1.1,2,2),n.box(jr,8,12,4,8,14,4),n.box(rr,8,13,3,8,13,5)},belt(n){n.oval(Ji,0,-1,0,4.9,4.3,6.4,3),n.oval(sl,0,1,0,5.1,2.6,6.6,3.8),n.box(li,4,-6,-3,5,1,3);for(const t of Lt)n.stroke(Vr,[3,0,5*t],[2,-5,6*t],2,1.6),n.stroke(In,[0,0,6*t],[-1,-4,6*t],1.6,1.4),n.stroke(rr,[5,-4,3*t],[5,-7,t]),n.box(ai,-2,1,6*t,2,1,6*t);n.oval(In,5,1,0,1.8,2.1,2.6,3),n.box(rr,7,0,0,7,2,0),n.box(jr,7,1,0)},scarf(n){n.stroke(li,[0,0,0],[-3,-8,0],1.9,.7),n.stroke(Nn,[-1,0,-2],[-6,-7,-2],1.5,.5),n.stroke(ai,[-3,-5,1],[-4,-8,0])},arm(n,t){n.oval(wi,0,-4,0,3.6,5.9,3.2),n.oval(Fs,1,-5,t,2.5,3.7,2.2),n.oval(Ji,0,-.8,0,4.7,4.1,4.6,3),n.oval(In,0,.6,0,4.8,4.1,4.3,3.1),n.oval(Vr,-1,2,t,3.6,2.4,3.4,3),n.stroke(ou,[3,1,3*t],[0,3,4*t],1,.5),n.stroke(rr,[2,0,4*t],[-2,-2,4*t]),ol(n,-1,2,t*2,-3,t>0?6:4,2*t),ol(n,1,2,3*t,0,4,2*t),n.oval(sl,0,-7,0,3.1,1.3,2.8,3)},fist(n,t){n.oval(Nn,0,-.5,0,2.8,3.4,2.8),n.oval(Ji,0,-4,0,3.5,3.7,3.6,3),n.oval(In,0,-4,0,3.7,2.6,3.6,3.5),n.oval(Vr,0,-4,3*t,2,2.4,1.3,3),n.stroke(rr,[0,-6,t*4],[1,-4,t*4]),n.stroke(jr,[1,-4,t*4],[0,-2,t*4]),n.oval(wi,.3,-9,0,3.1,2.7,2.9,3.5),n.box(Fs,-2,-11,-2,1,-10,2);for(const e of[-1,1])n.box(Nn,1,-11,e,1,-10,e);n.box(Nn,2,-9,-2*t,3,-8,-t),n.box(ai,-1,-11,0,1,-11,1)},thigh(n,t){n.oval(In,0,-4,0,3.5,5.3,3.5),n.oval(Nn,0,-8,0,3.1,4.7,2.9),n.stroke(wi,[2,-5,t*2],[2,-10,t],1.4,.6)},shin(n,t){n.oval(Ji,0,-6,0,3.1,6,3,3.5),n.oval(In,0,-5,0,3.1,4.4,3.3,3.4),n.oval(Vr,1,0,0,3.2,2.7,3.1,3),n.stroke(ou,[3,1,0],[3,-7,0],1,.6),n.stroke(li,[1,-2,t*3],[0,-6,t*3],1,.5),n.box(jr,1,-4,3*t),n.oval(sl,0,-9,0,2.8,1.6,2.9,3.5)},foot(n){n.oval(In,1,-.5,0,5,2.2,2.9,3.4),n.box(Ji,-3,-2,-2,5,-2,2),n.box(Vr,3,-1,-2,5,0,2),n.box(li,2,0,-2,2,0,2)}};function al(n){return n%2?qr:ai}const{abs:ll,sin:Fn,cos:au,floor:q_,round:Os}=Math,En=2169375,cl=2497310,hl=16774093,j_={tiger:[16024101,12801305,16755782,16772550,2365724],leopard:[14587699,11232803,16105311,16771764,3416092],jaguar:[12679715,8798749,15376445,16044946,2431256],cheetah:[15381075,11367213,16700535,16772547,3547680],cougar:[12814930,9917236,15314021,16768686,4533028],snow:[13093327,9673902,15198175,16775916,4409432],lynx:[12420182,8999484,14855536,16770760,3810594],wolf:[8421250,5065556,10855843,15655108,3551805],hyena:[11896654,7620913,13409374,15319685,4993061],jackal:[13859380,9717025,15247182,16768929,4798777],blackbear:[3025718,1710113,4735820,16770999,1512474],polar:[15657433,12699598,16775393,14739439,2500142],wolverine:[5519404,3417642,7753784,13802339,2563619]},$_={tiger:[20,30.5,19,4.5,1.1,7.6,3.8],leopard:[20,29.5,19,4,.95,6.3,3.1],jaguar:[18,28.5,17,4,1.12,7.7,3.9],cheetah:[24,32.5,20,4,.8,5.1,2.5],cougar:[21,30.5,19,4,.96,6.3,3.25],snow:[18,28.5,18,4,1.02,7.4,3.65],lynx:[22,31.5,17,5,.97,6.2,3.1],wolf:[22,32.5,18,5,.96,6.6,3.15],hyena:[21,32.5,17,2,1.01,7.2,3.55],jackal:[22,31.5,18,5,.91,5.7,2.65],blackbear:[19,30.5,17,3,1.04,9.3,4.35],polar:[19,30.5,21,3,.98,9.7,4.65],wolverine:[14,23.5,17,2,.93,7.3,3.35]};class Z_{constructor(t){this.id=t;const e=_i[t];this.height=e.shoulder/100,this.colors=j_[t],this.dimensions=$_[t],this.headScale=this.dimensions[4],this.width=this.dimensions[5],this.radius=this.dimensions[6],this.cat=e.family==="cat",this.hound=e.family==="canine",this.ursine=e.family==="bear",this.narrow=t==="jackal"||t==="cheetah",this.deepFur=t==="snow"||t==="lynx"||t==="wolf",this.longJaw=this.hound||t==="polar",this.rump=t==="hyena"?-3.5:t==="cougar"||t==="cheetah"?1.5:0,this.snout=this.cat?13.5:this.longJaw?16.5:14.5,this.forward=e.front/(this.dimensions[2]+this.headScale*(this.snout+(this.cat?.33:-.08)))}id;colors;height;dimensions;cat;hound;ursine;narrow;deepFur;longJaw;headScale;width;radius;rump;forward;snout;markings(t,e=0,i=!1){const{id:r}=this,[,s,,o,a]=this.colors;r==="cougar"||r==="wolf"||r==="jackal"||this.ursine||r==="wolverine"||t.repaint((h,l,u,d)=>{const c=u>0?1:-1;if(d===o||!i&&l<-5||i&&l<-9)return;if(r==="tiger"){const w=h+e+.33*c,L=w+.42*Fn(w*.47+l*.67)+.26*l*Fn(w*.27),_=(L+72)%5.65,y=-4+2.5*Fn(q_((L+72)/5.65)*2.7);return i?ll(h)<2.7&&ll(u)>1&&(l+15+.5*h+c*.4)%4.5<1.5?a:void 0:l>=y&&(_<.85+(l-y)*.13||_>3.8&&_<4.85&&l>3.1+Fn(w*1.5))?a:void 0}const p=r==="leopard"||r==="jaguar"||r==="snow",x=(r==="jaguar"?6.2:r==="snow"?5.6:p?5:r==="lynx"?5.2:3.9)*(i?.85:1),v=h+e+.24*l+.4*Fn(l*1.4+u*.4),m=l+(i?.1:-.42)*ll(u)+.35*au(h*.8),f=Os(m/(x*.86)),A=Os((v+f%2*x*.5)/x),M=f*17+A*31+c*5,T=v-(A-f%2*.5)*x+Fn(M)*x*.1,g=m-f*x*.86+au(M*7)*x*.09,E=(T*T+g*g*1.16)/(x*x);if(!(r==="lynx"&&Fn(M)<.25)&&!(r==="hyena"&&l>5)){if(!p||i&&l<-4)return E<(r==="lynx"?.032:.064)?a:void 0;if(!(E>.154+.023*Fn(M+g))){if(r==="jaguar"&&E<.013)return a;if(E<(r==="jaguar"?.06:.039))return r==="snow"?s:this.colors[0];if(!(r!=="jaguar"&&Fn(M)>.45&&T>0&&g<0))return a}}})}body(t){const{id:e,width:i,rump:r,narrow:s,ursine:o}=this,[a,h,l,u,d]=this.colors,c=this.dimensions[1]-this.dimensions[0]-.5,x=o||e==="jaguar"||e==="wolverine"?10:s?5.5:7.5;t.oval(h,-2,r*.5,0,18.5,x,i*.89),t.oval(a,-5,1.9+r*.5,0,15.5,c-2.6,i*.92),t.oval(a,-13,r,0,8.5,7.5+i*.12,i),t.oval(l,-12,3+r,0,7.5,5,i*.82),t.oval(a,7,.1,0,12,c,i*1.05),t.oval(l,7,4,0,11,c-4,i*.96),t.oval(a,10,-2,0,8.5,x-.3,i),(this.cat||this.hound)&&(t.oval(u,6,-x+.6,0,10.4,2.5,i*.69),t.oval(u,14,-2,0,5.3,6,i*.75),t.oval(a,14,2,0,7.4,6.9,i));const v=this.dimensions[2],m=this.dimensions[3];if(t.stroke(a,[10,1,0],[v,m,0],i+.3,i*.91),e==="cheetah"&&(t.oval(a,8,-3,0,7.7,6.4,5.6),t.oval(u,10,-7,0,5,2.6,4.5)),e==="wolf"||e==="jackal"||e==="hyena"){const f=e==="hyena",A=e==="jackal";t.oval(d,-3,4+r*.5,0,15.5,4,i*.82);for(let M=-15;M<=11;M+=2){const T=Os(5+(M+14)*.13+(f?M*.15:.1));t.stroke(f?h:d,[M,T,0],[M-3,T+(f?4:1.5)+Fn(M),0],2,.5);for(const g of Lt){const E=T-(A?3:2.4),w=Os(i*.72)*g;t.stroke(M%4===1?h:d,[M,E+1,w],[M-3,E-2,w+g],1.7,.35)}}if(!f)for(const M of Lt)t.stroke(u,[15,2,4*M],[12,-8,3*M],3,.8),t.stroke(l,[12,5,5*M],[6,0,7*M],2.5,.5),t.stroke(a,[10,1,5*M],[7,-3,6*M],2,.4)}if(this.deepFur||e==="tiger")for(const f of Lt)t.stroke(a,[16,4,5*f],[11,-3,7*f],3,.5),t.stroke(l,[14,6,5*f],[10,3,7*f],2,.5),t.stroke(u,[17,-2,4*f],[14,-7,5*f],2,.7);if(o)if(t.oval(a,-7,0,0,16,10,i),t.oval(h,0,-4,0,17,7.5,i*.9),t.oval(a,8,1,0,11,10.3,i*1.04),t.oval(l,-4,5,0,16,5.2,i*.82),e==="blackbear"){t.oval(a,12,1,0,7,9.3,8);for(const f of Lt)t.stroke(u,[17,3,6*f],[19,-3,0],1.5,1.1),t.stroke(l,[11,7,f*6],[7,4,9*f],1.6,.6)}else t.stroke(a,[9,1,0],[22,3,0],9,6.5),t.stroke(l,[9,7,0],[22,7,0],3.7,2.9),t.stroke(h,[13,-5,0],[21,-2,0],3,2.5);if(e==="wolverine"){t.oval(a,0,-1,0,19,8.7,7.5);for(const f of Lt)t.stroke(u,[14,4,5*f],[-3,1,7*f],1.4,2),t.stroke(u,[-3,1,7*f],[-17,5,5*f],2,1.6),t.stroke(h,[12,-2,6*f],[-11,-3,6*f],2.3,2.7)}this.markings(t)}face(t){const{id:e,cat:i,hound:r,ursine:s}=this,[o,a,h,l,u]=this.colors,d=e==="lynx",c=e==="hyena",p=e==="polar",x=e==="wolverine",v=e==="jaguar"||e==="tiger"||e==="snow"||c,m=v?7:6;if(t.oval(o,2,1,0,8,7.3,m+.35,2.55),t.oval(h,4,2,0,6.6,5.6,m,2.5),(r||p)&&t.oval(o,-1,1,0,6.2,6.7,6.6),i){t.oval(o,6,1,0,5.4,5.7,m-.2,2.7),t.oval(h,8,1,0,3.8,5,4.4);for(const M of Lt){if(t.oval(l,7,-.9,M*(m-2),3.8,2.8,2.6),(d||e==="snow"||e==="tiger")&&(t.stroke(l,[6,0,M*5],[1,-4,M*(d?10:8)],2.8,.4),t.stroke(l,[5,-1,5*M],[3,-6,7*M],2.3,.6),t.stroke(h,[5,2,6*M],[1,1,8*M],1.6,.4)),d?(t.stroke(u,[1,5,5*M],[0,12,6*M],3,.5),t.stroke(En,[0,11,M*6],[-2,16,7*M],1,.4),t.stroke(l,[3,5,5*M],[1,10,6*M],1.5,.5)):(t.oval(u,1,7,5*M,2.3,2.9,2.6),t.oval(e==="snow"?l:h,2.5,7,5*M,1.5,2.3,2),t.oval(a,3.5,7,5*M,1.2,1.7,1.4),t.box(l,-1,7,5*M,-1,8,5*M)),e==="tiger")t.stroke(u,[6,5,5*M],[1,3,7*M],1.3,.4),t.stroke(u,[7,2,6*M],[2,0,8*M],1,.4),t.stroke(u,[7,0,6*M],[3,-2,8*M]),t.stroke(u,[5,7,2*M],[8,5,M],1,.4),t.stroke(u,[1,6,3*M],[3,7,M]);else if(e!=="cougar"){for(let E=0;E<4;E++)t.box(u,3+E,4+E%2,M*(m-1)),t.box(u,2+E,6+E%2,3*M);t.box(u,5,1,m*M,6,1,m*M)}t.stroke(l,[10,4,M*2],[7,5,5*M],1,.5);const T=v?6:5,g=gs(e==="snow"?8121082:e==="jaguar"?13362491:16761642);t.stroke(En,[11,3,2*M],[8,4,T*M],1,.65),t.box(En,9,1,(T-1)*M,10,3,T*M),t.box(En,11,2,2*M,11,3,(T-1)*M),t.box(g,10,2,T*M),t.box(g,11,2,(T-1)*M),t.box(l,9,0,M*T,10,0,M*T),t.box(u,8,3,M*T),e==="tiger"&&(t.stroke(u,[4,8,M*2],[9,6,M],1,.45),t.stroke(u,[4,7,M*5],[9,5,M*2]),t.stroke(u,[6,4,M*7],[3,5,M*7]),t.stroke(l,[8,4,M*6],[10,4,M*3])),e==="cheetah"?t.stroke(En,[10,2,4*M],[11,-2,4*M],1,.6):t.stroke(a,[11,1,3*M],[11,-1,4*M])}t.oval(En,10,-3,0,3.5,1.5,4,3);for(const M of Lt)t.oval(l,10.5,-1.5,2*M,2.7,2.2,2.4,2.6),t.box(a,10,-1,4*M),t.box(a,11,-2,4*M),e==="cougar"&&t.stroke(u,[12,0,2*M],[12,-2,4*M]),t.box(hl,12,-3,3*M,12,-5,3*M);t.oval(cl,12.5,0,0,1.25,1.05,2.3,3),t.box(cl,13,-2,0),(e==="tiger"||e==="snow")&&t.box(11364704,13,1,-1,13,1,1);return}const f=this.longJaw?16:14,A=x?9461824:c?u:e==="blackbear"?12027224:l;for(const M of Lt){if(r&&!c){const T=e==="jackal"?14:12;t.stroke(u,[1,5,4*M],[0,T,6*M],3.5,.5),t.stroke(h,[2,5,4*M],[1,T-2,6*M],2,.5),t.stroke(a,[3,6,4*M],[2,T-3,6*M],1.4,.4),t.stroke(l,[6,1,5*M],[0,-2,8*M],2.6,.6),t.stroke(l,[4,-1,5*M],[1,-6,6*M],2.4,.5),t.stroke(u,[4,6,4*M],[8,2,4*M],1.7,.7)}else{const T=c||e==="blackbear"?3.1:2.35;t.oval(u,0,7,5*M,2.2,T+1,T),t.oval(o,1,7,5*M,2,T,T),t.oval(a,2,7,5*M,1.2,T-.6,T-.8),c&&t.oval(u,3,8,5*M,1,2,1.9)}x&&t.stroke(l,[0,4,5*M],[7,4,4*M],1,1.6),c&&t.stroke(u,[5,0,6*M],[9,-1,4*M],1.5,1.7),t.stroke(En,[7,3,5*M],[10,2,3*M],1.2,.6),t.box(En,8,1,5*M,9,2,5*M),t.box(gs(s?16759108:16768357),9,2,5*M),t.box(En,9,2,4*M),t.stroke(h,[6,4,M*5],[9,3,M*4])}t.oval(A,9,-1.3,0,f-9,3.3,4.1,2.9),t.stroke(c?u:o,[7,1,0],[f-2,.1,0],3.2,2.45),t.oval(cl,f-1,0,0,1.9,1.7,2.8,3),t.box(5324872,f,1,-1,f,1,1),t.box(En,10,-3,-3,f-2,-3,3);for(const M of Lt)t.box(hl,f-3,-3,3*M,f-3,-5,3*M)}jaw(t){const[e,,,i]=this.colors,r=this.snout-6;t.oval(this.cat||this.longJaw?i:e,r*.47,-1.2,0,r*.51,2,3.45,2.8),t.oval(En,r*.5,0,0,r*.53,1.1,3.3,3),t.oval(12342089,r*.58,.5,0,r*.39,.9,2.3);for(const s of Lt)t.box(hl,r-3,0,2*s,r-3,1,2*s)}tail(t,e){const{id:i,cat:r,ursine:s}=this,[o,a,h,l,u]=this.colors;if(s||i==="lynx"){if(e)return;s?t.oval(o,-4,-2,0,3,3.4,2.6):(t.stroke(o,[0,0,0],[-7,-3,0],2.4,1.8),t.stroke(u,[-7,-3,0],[-9,-4,0],2.1,1.5));return}if(!r){if(e)return;const m=i==="wolf",f=i==="hyena",A=i==="wolverine",M=f?[-12,-13,0]:A?[-18,-10,0]:[-20,-15,0];t.stroke(o,[0,0,0],[-9,-5,0],3.2,m?4.2:3.1),t.stroke(h,[-6,-6,0],[-12,-11,0],3.3,2.6),t.stroke(f||A?a:o,[-8,-5,0],M,m||A?4.7:3.8,.7),t.stroke(u,[M[0]+4,M[1]+3,0],M,2.8,1),t.stroke(m?l:a,[-7,-9,0],[M[0]+1,M[1]-1,0],2,.5);return}const d=i==="snow",c=i==="jaguar",p=d?3.3:i==="tiger"?2:1.65;if(!e){t.stroke(o,[0,0,0],[-5,-2,0],p+.6,p),t.stroke(o,[-5,-2,0],[-8,-4,0],p),i==="tiger"&&t.stroke(u,[-5,-2,0],[-6,-2,0],p+.15);return}const x=d?[[0,0,0],[-7,-6,0],[-15,-7,1],[-21,-4,2],[-24,2,3],[-22,6,2]]:c?[[0,0,0],[-6,-5,0],[-12,-5,1],[-15,-2,1]]:i==="cheetah"?[[0,0,0],[-10,-4,0],[-21,-6,2],[-27,-2,2],[-28,3,2]]:[[0,0,0],[-6,-7,0],[-12,-10,1],[-19,-9,2],[-22,-4,2],[-21,0,2]];for(let m=1;m<x.length;m++)t.stroke(o,x[m-1],x[m],p,p);const v=x[x.length-1];t.repaint((m,f)=>{const A=Math.hypot(m-v[0],f-v[1]);if(i==="cougar")return A<5?u:f<-9?l:void 0;if(A<2.5&&(d||i==="cheetah"||i==="leopard"))return l;const M=Os((m>-16?-m:16+f+8)*.43);if((i!=="cheetah"||m<-16)&&M%2===1)return u;if(f<-9||i==="cheetah"&&m<-16)return l})}}const{sin:ce,cos:ss,PI:la,acos:K_,max:js,abs:ao}=Math,Se=2431008,Qi=5516323,qo=9785389,tr=7419167,hn=14981946,Jr=16766571,Hi=16772543,er=7344930,si=12394021,Gr=15746087,rn=13202243,bn=15309406,On=14189644,lu=10373419,ul=16760184,Ri=2693660,Wr=4663585,An=13140528,dr=14918210,Oi=16039256,Ii=16767629,Vn=5448987,Hn=7811093,zn=10962198,nr=13197342,cu=14778920;function J_(n,t){const e=t==="flare"?X_:t==="titan"?Y_:void 0,i=new qn,r=Yt(i);r.rotation.y=-la/2;const s=n.height/100,o=n.weight/(23.5*s*s),a=o<1?.47+.53*o**.7:1+.59*Math.log(o),h=a**.82,l=a**1.08,u=ea((a-1)*.95),d=Ke.clamp((n.reach/n.height*52-13*h)/39,.68,1.37);r.scale.setScalar(s/(t==="flare"?51.45:51));const c=Yt(r),p=Yt(c),x=Yt(p);x.scale.set(l,1,h);const v=Yt(p,t==="titan"?1.5:.5,21,0);Qt(v,g=>{if(e)return e.head(g);g.oval(rn,0,0,0,4.2,5,4.1,3.5),g.oval(On,1,0,0,3.7,4.4,3.6,3.8),g.box(bn,3,-2,-3,4,2,3),g.box(rn,3,-3,-2,4,-2,2),g.box(Ri,4,-3,-2,4,-3,2),g.box(Wr,4,-4,-1,4,-4,1),g.box(ul,5,-1,0,5,0,0),g.box(rn,5,-1,0);for(const E of Lt)g.box(Se,4,0,E,4,1,3*E),g.box(Hi,4,0,3*E),g.box(Se,4,0,2*E),g.box(Hi,3,0,3*E),g.box(Ri,4,1,E,4,1,2*E),g.box(Wr,3,1,3*E,4,2,3*E),g.box(bn,0,-1,4*E,1,0,4*E),g.box(rn,1,-1,4*E),g.stroke(Wr,[2,-1,E*3],[4,-3,2*E]),g.box(Ri,1,1,4*E,2,2,4*E);g.oval(Ri,-1,3,0,4.8,3.3,4.4,3),g.oval(Ri,-2.5,.5,0,2.5,3.2,3.8),g.box(Ri,-3,3,-3,3,5,3),g.box(Wr,1,5,-2,3,6,2),g.box(Ri,3,4,-3,4,5,0),g.box(Wr,-4,4,3,-1,5,3),g.box(Wr,-4,4,-3,-2,5,-3),g.box(si,-4,2,-4,3,2,4),g.box(Gr,4,2,-2,4,2,2),g.box(er,-5,2,-3,-5,2,3);for(const E of Lt)g.box(hn,3,2,4*E),g.box(bn,2,-1,3*E,3,-1,3*E),g.box(Ri,3,1,3*E,4,1,3*E)});const m=Yt(v,t==="titan"?-4:-5,2,-1);Qt(m,g=>{if(e)return e.ribbon(g);g.box(er,-1,-1,-1,0,0,1),g.stroke(si,[-1,0,0],[-4,-2,0],1.1,1),g.stroke(Gr,[-4,-2,0],[-7,-2,1]),g.stroke(er,[-1,-1,-1],[-5,-5,-2],1.3,.8)}),Qt(x,g=>{if(e)return e.chest(g);g.oval(lu,0,16,0,2.7,4.4,3.1),g.oval(rn,-.3,9,0,3.9,7.8,5.7),g.oval(On,0,12,0,4,5.3,7.1),g.oval(rn,0,5,0,3.3,6.1,4.6);for(const E of Lt){g.oval(bn,2.6,12.5,3*E,2,2.9,3,2.9),g.box(On,4,10,E,4,10,4*E),g.stroke(ul,[4,15,2*E],[3,15,5*E]),g.oval(On,-2,11,4*E,2.2,4,2);for(let w=0;w<3;w++)g.oval(w===2?bn:On,2.75,4+w*2,E*1.5,1.35,1.1,1.45,3)}u>.1&&(g.oval(rn,.25,7,0,3.7+u,5.7,4.9+1.2*u),g.oval(On,1.5,6.5,0,2.5+1.1*u,4.5,4.4+u));for(let E=0;E<14;E++){const w=Math.round(-4+E*.72),L=E+3,_=E>11?3:E>5?4:3+Math.round(1.6*u);g.box(er,_,L,w-1,_+1,L,w+1),g.box(E%4===0?si:13969948,_+1,L,w,_+1,L,w+1);const y=E>11?3:4;g.box(si,-y,L,w-1,1-y,L,w+1)}g.box(si,-3,16,3,3,17,6),g.box(Gr,0,17,4,3,17,5),g.oval(hn,5,13,3,1.1,1.6,1.6),g.box(Jr,6,14,3),g.box(tr,6,13,3)});const f=Yt(c);f.scale.set(a,1,a**.95),Qt(f,g=>{if(e)return e.belt(g);g.oval(Se,0,-1,0,4.3,3.8,5.5,3);for(const E of Lt){for(let w=-2;w<=2;w++){const L=w*2,_=-6+ao(w)%2,y=(4-Math.floor(ao(w)*.5))*E;g.box(w%2?qo:tr,y,_,L-1,y-E,-1,L),g.box(Qi,y+E,_+1,L-1,y+E,-2,L-1),g.box(hn,y+E,_+1,L-1)}g.box(tr,-2,-4,E*5,2,-1,E*5),g.box(hn,1,-3,E*5)}g.box(er,4,-7,-1,5,0,1),g.box(si,5,-6,0,5,-1,1),g.box(hn,5,-6,-1,5,-6,1),g.oval(Qi,0,.6,0,4.8,2.2,5.8,4),g.box(tr,4,0,-4,4,2,4),g.box(hn,5,0,-1,5,2,1),g.box(Jr,5,2,-1,5,2,1),g.box(Qi,5,1,0),g.box(si,-4,2,-5,3,3,5),g.box(Gr,3,3,1,4,3,4)});const A=Yt(c,-3*a,2,4*h);Qt(A,g=>{if(e)return e.scarf(g);g.box(er,-2,-2,0,0,0,1),g.stroke(si,[-1,-1,0],[-5,-5,1],1.4,1.1),g.stroke(Gr,[-3,-3,2],[-6,-7,1]),g.stroke(er,[-1,-1,0],[-3,-7,0],1.2,.5)});const M=Lt.map(g=>{const E=Yt(p,0,14,g*6.8*h),w=Yt(E,0,-8.4,0),L=Qt(E,k=>{if(e)return e.arm(k,g);k.oval(On,0,0,0,3,3.1,2.7),k.oval(bn,.6,-.5,.3*g,2.4,2.7,2.4),k.oval(rn,-.5,-4.8,0,2.2,4.3,2.2),k.oval(bn,.7,-4,0,2,3,2.1),k.oval(g===1?si:Qi,0,-2,0,2.9,1.2,2.6,4),k.box(g===1?Gr:hn,-1,-2,2*g,1,-2,2*g)});E.scale.setScalar(d);const _=Qt(w,k=>{if(e)return e.fist(k,g);k.oval(rn,0,-.8,0,2.1,2.9,2.1),k.oval(Qi,0,-4,0,2.2,3.4,2.2,3.5),k.box(tr,-1,-6,-2,1,-2,2);for(const H of Lt)k.box(hn,-1,-2,H*2,1,-2,H*2),k.stroke(qo,[-1,-3,H*2],[1,-5,H*2]);k.box(hn,-2,-6,-1,2,-6,1),k.box(Jr,-1,-6,-2,1,-6,2),k.oval(On,.2,-8.5,0,2.2,2.1,2,3.6),k.box(bn,-1,-10,-1,1,-9,1),k.box(rn,1,-9,-2*g,2,-8,-g),k.box(ul,-1,-10,0,0,-10,1)}),y=a**.86/d;L.scale.set(y,1,y),_.scale.copy(L.scale);const R=Yt(c,0,0,3.1*g*h),F=Yt(R,0,-11.4,0),V=Yt(F,0,-11.6,0);return Qt(R,k=>{if(e)return e.thigh(k,g);k.oval(lu,0,-3,0,2.9,5,2.9),k.oval(On,.4,-6,0,2.8,5.4,2.5),k.oval(bn,1,-7,0,2,4,2),k.oval(rn,0,-10,0,2.2,2.6,2)}).scale.set(a**.93,1,h),Qt(F,k=>{if(e)return e.shin(k,g);k.oval(On,0,0,0,2,2.2,2.1),k.oval(bn,1,0,0,1.5,1.6,1.6),k.oval(rn,-.5,-5.6,0,2.1,5.9,1.9),k.oval(tr,-.3,-6,0,2.15,4.6,2.1,3),k.oval(hn,0,-3,0,2.2,1.1,2.1,4),k.oval(Qi,0,-9,0,2.1,1.2,2,4),k.stroke(qo,[-1,-4,2*g],[1,-8,2*g]),k.stroke(qo,[1,-4,2*g],[-1,-8,2*g]),k.box(hn,2,-8,-1,2,-4,1),k.box(Jr,2,-7,0,2,-4,0)}).scale.set(a**.71,1,a**.71),Qt(V,k=>{if(e)return e.foot(k);k.oval(rn,1,-1,0,3.8,1.5,2,3.5),k.box(Se,-2,-2,-2,4,-2,2),k.box(Qi,-1,-1,-2,0,0,2),k.box(bn,3,-1,-1,5,-1,1),k.box(tr,3,-1,-2,3,0,2),k.box(hn,3,0,0)}).scale.set(a**.31,1,a**.57),{s:g,arm:E,elbow:w,leg:R,knee:F,foot:V}}),T=(g,E,w,L=s*.62)=>{const _=g==="down"?1:g==="fall"?_s(E):0,y=ce(w*2.8)*(1-_),R=g==="run"?1:g==="walk"?.52:0,F=w*(g==="run"?14:9),V=g==="punch"?Ee(E,.18,.6,.98):0,N=g==="kick"?Ee(E,.1,.6,.95):0,I=g==="punch"||g==="kick"?Ee(E,0,.2,.51):0,j=g==="dodge"?Ee(E,0,.44,1):0,k=g==="guard"?Ee(E,0,.42,1.25):0,H=g==="hit"?Ee(E,0,.23,1):0,P=L/r.scale.y,O=Ke.clamp(P*.73-.8,3.8,34),U=ea((21-O)/16),$=ea((O-25)/9),Q=Ke.clamp(35.5-P*.85,-4,24)*V,et=V*(e?.42:1.5)+N*(4.2+3.8*U+2.4*$),nt=23.3+.26*y-R*(2+1.4*ss(2*F))-4.6*j-k-I-1.4*H-6.5*U*N-js(0,Q)*.44;c.position.set(et-2*j-_*6,nt*(1-_)+(e?6.65:5.3)*_+22.6*_*(1-_),0),c.rotation.z=_*(la/2-.025),p.rotation.z=-.1+y*.014-.23*R-.21*V-.015*Q+.32*N+.2*I+.28*H-.32*j+.12*_,p.rotation.y=(-.33+.2*R*ce(F)+.8*V-I*.22+.06*ce(w*1.6))*(1-_),v.rotation.z=.02+.02*ce(w*2.4)*(1-_)+.13*R-.14*N-k*.18+H*.29,v.rotation.y=-p.rotation.y*.51+.045*ce(w*1.5)*(1-_)-.21*_,m.rotation.z=-.1+.18*ce(w*4)*(1-_)-.28*R+_*(t==="flare"?-2.32:1.62),A.rotation.z=-.2+.14*ce(5*w)*(1-_)-.55*R-.45*N+1.09*_;for(const{s:B,arm:W,elbow:st,leg:lt,knee:ot,foot:vt}of M){const Bt=B*ce(F),D=js(0,B*ss(F)),Vt=B===1?V:0;W.position.x=u*2.6*(1-Vt);const Et=-B*(5.5*(1-R)+9.5*R*ce(F))-(B===1?V*1.5:et);if(Pc(lt,ot,vt,Et*(1-_),nt-2.5-D*R*6,11.4,11.6,1,-.42*R*D),B===1&&g==="kick"){const Rt=K_(Ke.clamp((nt-O)/22.9,-1,1)),mt=2.5*N*(1-N)+I*.69;lt.rotation.z+=N*(Rt+.09-lt.rotation.z)+mt,ot.rotation.z+=N*(-.18-ot.rotation.z)-mt*1.14,vt.rotation.z+=N*(1.44-Rt-vt.rotation.z)}lt.rotation.z+=_*(.26+B*.15-lt.rotation.z),ot.rotation.z+=_*(-.7-B*.3-ot.rotation.z),vt.rotation.z+=_*(.24-vt.rotation.z),W.rotation.z=(B===1?.54:.87)+.05*ce(w*3+B)+.67*R*Bt+Vt*(1.16-.009*Q)-I*B*.45+k*.28-.42*N-H*.55,t==="titan"&&(W.rotation.z-=.13*(1-Vt)*(1-k)),W.rotation.z+=_*(.06-W.rotation.z),W.rotation.x=-B*(.17+.23*N+.35*H+.57*_),st.rotation.z=(B===1?2.22:1.62)-Vt*2.02-.65*R-.24*k,st.rotation.z+=_*(.08-st.rotation.z),st.rotation.x=B*(.06+k*.23)}};return T("idle",0,0),{root:i,pose:T}}const os=4598309,as=7159848,ls=8999988,cs=12026194,pi=3089701,xs=5322294,ca=7424318,hu=10840151,$s=2432813,ha=4404554,ua=6836324,sn=16733207,ur=16758826;function Q_(n){n.oval(Vn,-3,-1,0,9,11.8,10.5),n.oval(Hn,0,1,0,8,11,10),n.oval(zn,1,4,0,7.6,8,9.6),n.stroke(Vn,[1,-4,0],[-1,-15,0],6,1);for(const t of Lt){for(let e=0;e<7;e++){const i=-9+e*2.4,r=5.7+3.5*ce(e*.55),s=(6+1.3*ce(e*.6))*t;n.stroke([Hn,zn,Hn,nr][e%4],[i,r-3,s],[i-3,-5+ce(e*2.4)*3,s+2*t],3,.7),n.stroke(e%2?zn:nr,[i,r-1,s],[i-3,r-3,s+2*t],1.6,.7)}n.stroke(Vn,[4,-1,t*6],[2,-12,t*5],3,.5),n.stroke(Hn,[5,0,t*5],[4,-9,t*6],3.3,.8),n.stroke(zn,[6,2,t*6],[6,-6,t*7],2.5,.8),n.stroke(nr,[6,5,t*5],[5,-1,t*8],2.2,.7),n.stroke(cu,[5,7,t*5],[2,3,t*9],1.8,.6),n.stroke(Vn,[-7,4,7*t],[-14,-2,8*t],2.5,.6),n.stroke(Hn,[-6,5,8*t],[-11,-5,9*t],2.4,.7),n.stroke(zn,[-3,5,9*t],[-7,-3,11*t],2.1,.6),n.stroke(Hn,[0,3,9*t],[-3,-6,10*t],2.4,.7),n.stroke(nr,[2,4,9*t],[1,-1,11*t],1.5,.4),n.stroke(zn,[-2,-3,9*t],[-5,-9,8*t],2,.5),n.stroke(Hn,[1,-5,8*t],[-2,-13,6*t],2.2,.5),n.stroke(zn,[4,-5,6*t],[2,-10,6*t],1.5,.5),n.stroke(nr,[5,3,7*t],[4,-3,9*t],1.6,.5),n.oval(Vn,2,8,t*8,2.7,3.7,3),n.oval(dr,3.6,8,t*8,1.8,3.1,2.5),n.oval(Vn,5,8,t*8,1.1,2,1.6),n.box(zn,5,7,8*t)}for(let t=-3;t<=3;t++){const e=11-ao(t)*.6;n.stroke(t%2===0?cu:nr,[3,e-1,t*2],[-4,e+t%2,t*2],1.8,1),n.stroke(t%2===0?nr:zn,[4,e-2,t*2],[6,6,t*2],1.6,.6)}n.oval(An,5,2,0,5.7,6.8,6.2,2.75),n.oval(dr,6.5,2,0,4.6,5.6,5.8,2.7),n.oval(Oi,8.5,2,0,3.4,4.7,4.2);for(const t of Lt)n.oval(Oi,8,-.3,t*4,3.6,2.9,2.1),n.stroke(Ii,[8,.5,t*5],[6,-2,t*7],1.5,.4),n.stroke(An,[9,3.5,t*4],[6,5,t*6],1.2,.5),n.stroke(Vn,[11,3,t*2],[9,4,t*5],1,1),n.box(Se,10,2,t*2,11,3,t*4),n.box(Se,9,2,t*5,10,3,t*5),n.box(Se,10,1,t*4,11,1,t*4),n.box(Ii,9,1,t*5,10,1,t*5),n.stroke(Hn,[11,1,t*3],[12,-1,t*3]),n.stroke(Oi,[11,4,t*2],[8,5,t*5]),n.box(Se,9,1,t*5,11,3,t*5),n.box(16768317,10,2,t*5),n.box(16775351,9,2,t*5),n.box(16763416,11,2,t*4),n.box(Se,11,2,t*3),n.box(Ii,9,0,t*5,10,0,t*5);n.oval(dr,11,.5,0,2.5,3.6,2.1),n.oval(Se,10,-3.5,0,4.1,1.6,4.1,3);for(const t of Lt)n.oval(Ii,12,-1.5,t*2,2.8,2.1,2.4),n.oval(Hi,13,-2,t*2,2,1.6,2),n.box(An,12,-1,t*4),n.box(An,13,-2,t*4),n.box(An,11,-2,t*4),n.stroke(Hi,[13,-3,t*3],[13,-5,t*3],1,.4);n.oval(Se,14,0,0,1.4,1.7,2.5,3.5),n.box(6502186,15,1,-1,15,1,1),n.box(Se,15,-2,0)}function tx(n,t){if(t==="lion")return Q_(n);if(t==="boar"){n.oval(xs,0,1,0,8.4,8.4,7.2),n.oval(ca,3,-.5,0,7.4,6.2,6.6),n.stroke(xs,[5,1,0],[12,-3,0],5.5,3),n.oval(ca,9,-1,0,5,3.3,3.8),n.oval(hu,13,-2.5,0,2.1,3.6,4,3),n.oval(12945264,14.5,-2.4,0,1.1,2.7,3.5);for(const e of Lt)n.box(pi,15,-3,e,15,-2,e*2),n.stroke(pi,[-1,4,5*e],[0,10,9*e],3,.5),n.stroke(hu,[1,5,6*e],[1,8,8*e],1,.5),n.stroke(pi,[4,3,6*e],[8,1,5*e],1.4,1),n.box(Se,6,1,6*e,7,2,6*e),n.box(16755508,7,1,e*6),n.stroke(cs,[4,-.5,e*6],[7,-1,e*5]),n.stroke(Ii,[7,-5,e*4],[11,-4,e*6],1.7,1.5),n.stroke(Hi,[11,-4,e*6],[13,-1,e*7],1.5,1),n.stroke(Hi,[13,-1,e*7],[12,2,e*8]);return}if(t==="bear"){n.oval(as,0,0,0,8.7,8,8.1),n.oval(ls,3,1,0,6.6,6.6,7.1),n.oval(cs,8,-1,0,6.3,4.4,4.3),n.oval(13935474,10,-.4,0,4.3,2.6,3.7);for(const e of Lt)n.oval(os,-.4,8,6*e,2.8,3.8,3.2),n.oval(ls,1,8,6*e,1.8,3,2.4),n.oval(os,2,8,6*e,1.1,2.2,1.6),n.stroke(os,[6,4,6*e],[9,2,3*e],1.4,1),n.box(Se,7,2,5*e,8,3,5*e),n.box(Jr,8,2,e*5),n.box(Se,7,2,6*e,8,3,6*e),n.box(16764791,7,2,6*e),n.stroke(cs,[3,3,7*e],[5,4,6*e]),n.stroke(as,[4,-1,6*e],[1,-5,7*e],2,.6);n.oval(Se,13,.4,0,2.3,2,3,3.4),n.box(5587786,14,2,-1,14,2,1),n.box(Se,12,-3,-3,13,-3,3);return}n.oval($s,0,0,0,8,7,7.5,3),n.oval(ha,5,1,0,6,5.4,6,3),n.oval($s,10,-.5,0,5.4,3.8,4.5,3);for(const e of Lt){const i=6*e;n.stroke(ua,[3,4,i],[0,8,i+e],2.8,2),n.stroke(sn,[0,8,i+e],[-3,12,i+2*e],2.5,1.5),n.stroke(ur,[-3,12,i+2*e],[-7,15,i+e],1.5,.7),n.stroke($s,[7,2,i],[3,4,i+e],1.6,2),n.stroke(sn,[9,1,4*e],[5,2,i+e],1,1),n.box(16774574,8,1,6*e,7,2,6*e),n.stroke(sn,[0,-1,i+e],[3,-3,i]),n.stroke(sn,[3,-3,i],[7,-2,5*e]),n.box(sn,14,0,e*2,15,1,e*2),n.stroke(Jr,[10,-2,4*e],[11,-5,4*e],1.2,.5)}n.stroke(ua,[10,2,0],[14,5,0],3,2),n.stroke(sn,[14,5,0],[17,9,0],2,1.2),n.stroke(ur,[17,9,0],[19,12,0])}function ex(n,t){if(t==="lion"){n.oval(An,-4,-.5,0,17,7.5,6.4),n.oval(dr,-3,1,0,18,7,6.3),n.oval(Oi,-5,4,0,15,4.2,5),n.oval(Ii,3,-4,0,13,4.6,5),n.oval(dr,-13,1,0,8.4,8,7),n.oval(An,8,-.6,0,10,9.5,7.4),n.oval(dr,9,2,0,9,8,7.6),n.oval(Hn,13,4,0,10,10,8.5);for(const e of Lt)n.stroke(Oi,[-17,6,4*e],[-9,7,3*e],1,.5),n.stroke(An,[-10,-1,6*e],[-6,-5,5*e]),n.stroke(zn,[9,9,4*e],[3,5,6*e],2.6,.7),n.stroke(Vn,[12,3,6*e],[7,-6,7*e],3,.5)}else if(t==="boar"){n.oval(xs,-2,-1,0,19,9.7,8.1,2.5),n.oval(ca,5,1,0,14.5,9.5,8.9),n.oval(pi,2,5,0,15,5.9,6.5);for(let e=-13;e<15;e+=2){const i=9+e*.2+2*ss(e*.2);n.stroke(pi,[e,6,0],[e-4,i+e%3,0],3,.6);for(const r of Lt)n.stroke(xs,[e,6,5*r],[e-3,3+ce(e)*2,7*r],2,.5)}}else if(t==="bear"){n.oval(os,-2,-2,0,20,11,9.5),n.oval(as,-5,0,0,17.6,10,9.8),n.oval(ls,6,2,0,14,10,10.2),n.oval(as,11,-1,0,9.6,10.4,9.2),n.oval(ls,4,6,0,10,7,8);for(const e of Lt){for(let i=0;i<6;i++)n.stroke(i%2?as:ls,[i*4-12,4,8*e],[i*4-15,-3,9*e],2,.7);n.stroke(cs,[10,8,6*e],[5,9,6*e],1.3,.5)}}else{n.oval($s,-1,0,0,19,8.5,7.7,2.7);for(let e=-4;e<=3;e++){const i=e*4;n.stroke(e%2?sn:ur,[i,5,0],[i-3,11+e*.9,0],2.4,.4);for(const r of Lt)n.stroke(ha,[i,5,4*r],[i-2,1,7*r],3,1),n.stroke(sn,[i,4,7*r],[i-3,0,8*r],1,.5)}n.oval(ha,10,2,0,9.6,8.2,8);for(const e of Lt)n.stroke(ua,[10,6,6*e],[3,13,8*e],2.4,.3),n.stroke(sn,[9,5,7*e],[7,0,8*e],1.4,.8)}}function nx(n,t){const e=n==="lion"||n==="boar"||n==="bear"||n==="ember",i=e?null:new Z_(n),r=n==="lion",s=n==="boar",o=n==="bear",a=n==="ember",[h,l,u,d,c]=e?{lion:[1.1,30.5,20,16.5,5.5],boar:[.8,27,16,16,-.5],bear:[1.1,33.5,20,17,2],ember:[1,28.5,18,15,3]}[n]:[i.height,i.dimensions[1],i.dimensions[0],i.dimensions[2],i.dimensions[3]],[p,x,v]=e?{lion:[dr,An,Oi],boar:[xs,pi,ca],bear:[as,os,ls],ember:[ha,$s,ua]}[n]:i.colors,m=new qn,f=Yt(m);f.rotation.y=-la/2,f.scale.setScalar(h*t/l),i&&(f.scale.x=i.forward*t);const A=Yt(f),M=Yt(A,d,c,0);i&&M.scale.setScalar(i.headScale),Qt(A,_=>i?i.body(_):ex(_,n)),Qt(M,_=>i?i.face(_):tx(_,n));const T=Yt(M,6,s?-4.65:-3.5,0);Qt(T,_=>{if(i)return i.jaw(_);if(_.oval(r?Ii:o?cs:p,3,-1.5,0,4.8,2.1,3.8),_.oval(Se,4,0,0,4.5,1.3,3.6),_.oval(a?sn:11353144,5,.3,0,3.2,1,2.5),!s){_.box(r?Hi:v,6,-2,-2,8,-1,2);for(const y of Lt)_.box(Hi,5,0,3*y,5,1,3*y)}});const g=Yt(A,-18,3+(i?.rump??0),0),E=Yt(g,-8,-4,0);Qt(g,_=>{if(i)return i.tail(_,!1);o?_.oval(os,-3,-1,0,2.7,3,2):s?(_.stroke(xs,[0,0,0],[-6,-2,0],1.3,.6),_.stroke(pi,[-6,-2,0],[-6,-8,0],.6,1.1),_.stroke(pi,[-6,-8,0],[-8,-10,0],1.6,.5)):(_.stroke(p,[0,0,0],[-6,-2,0],a?3.4:1.8,1.4),_.stroke(p,[-6,-2,0],[-8,-4,0],1.4))}),(r||a||i?.cat&&n!=="lynx")&&Qt(E,_=>{if(i)return i.tail(_,!0);_.stroke(p,[0,0,0],[-5,-7,0],1.2,1.1),_.stroke(p,[-5,-7,0],[-9,-9,1],1.1),_.stroke(p,[-9,-9,1],[-13,-8,2],1.1),_.stroke(a?sn:Vn,[-13,-8,2],[-16,-5,2],1.6,2.4),_.stroke(a?ur:Hn,[-16,-5,2],[-17,-2,1],1.8,.6),_.stroke(a?ur:Vn,[-17,-5,2],[-19,-3,2],1.3,.6)});const w=Lt.flatMap(_=>Lt.map(y=>{const R=y===1,F=R?r?9.5:10.5:-12.5,V=_*(i?i.width*.72:o?6.7:s?5.3:R&&r?4:4.8),N=R?0:i?.rump??0,I=(u+N)*.45,j=(u+N)*.48,k=Yt(A,F,N,V),H=Yt(k,0,-I,0),P=Yt(H,0,-j,0),O=i?.radius??(o?4.6:s?3:a?3.8:3.35);return Qt(k,U=>{const $=O+(R?.7:1.4);U.oval(p,0,-.8,0,$+.8,I*.86,$),U.oval(p,.1,-I*.56,0,$*.82,I*.75,$*.76),U.oval(v,.3,.5,_*1.7,$-.2,I*.6,$-1.5),U.oval(x,-.6,-I+.5,0,O*.85,O*1.1,O*.8),i&&(n==="wolverine"&&!R&&U.stroke(i.colors[3],[-4,2,3*_],[3,0,4*_],1.45,1.3),(n==="wolf"||n==="jackal")&&U.oval(i.colors[3],.2,-I*.8,0,O*.85,I*.48,O*.84),i.markings(U,F,!0)),r&&(U.stroke(An,[-2,-2,_*3],[-1,-6,_*2],1,.5),R&&U.oval(An,.5,1,_*1.8,3.8,4.2,2.8)),a&&(U.stroke(sn,[-3,2,_*4],[0,-2,_*5],1,.5),U.stroke(ur,[0,-2,_*5],[2,-2,_*4]))}),Qt(H,U=>{const $=O*(s?.61:.75);U.stroke(s?x:p,[0,0,0],[R?0:-1,-j*.52,0],$+.35,$),U.stroke(o||s?x:p,[R?0:-1,-j*.52,0],[0,-j+1,0],$,$*.69),i&&((n==="wolf"||n==="jackal"||n==="cheetah")&&U.stroke(i.colors[3],[0,-j*.33,0],[0,-j+1,0],$+.35,$*.73),(n==="lynx"||n==="snow")&&U.stroke(i.colors[3],[0,-j*.62,0],[0,-j,0],$+.4,$*.75),(n==="hyena"||n==="wolverine"||n==="blackbear")&&U.stroke(x,[0,-1,0],[0,-j+1,0],$+.2,$*.77),(n==="tiger"||n==="leopard"||n==="snow")&&i.markings(U,F+4,!0)),r&&U.stroke(Oi,[1,-3,_],[1,-j+1,_],1.25,1.2),a&&U.stroke(sn,[-1,-4,_*2],[1,-6,_*2])}),Qt(P,U=>{if(i){const $=i.ursine||n==="wolverine",Q=n==="wolverine"||n==="blackbear"||n==="hyena"?x:i.deepFur||i.narrow?i.colors[3]:v,et=i.ursine||i.deepFur?3.65:i.narrow?2.25:3;U.oval(Q,.75,-.35,0,et+1.4,2.15,et,3.3);for(let nt=-1;nt<=1;nt++){const B=($?5:4)-ao(nt);U.oval(Q,B,-.8,nt*1.8,1.6,1.6,1.2),U.box($?Se:x,B+1,-2,nt*2),$&&U.box(n==="polar"?Se:12098161,B+2,-1,nt*2)}}else if(s){U.oval(pi,.5,0,0,2.5,1.9,1.9);for(const $ of Lt)U.oval(Se,1.5,-1,$,2.4,1.6,1.1,3)}else{const $=o?3.5:2.8;U.oval(o?x:p,.8,-.2,0,$+1.4,2.3,$,3);for(let Q=-1;Q<=1;Q++){const et=(o?5:4)-ao(Q);U.oval(r?Oi:x,et,-.7,Q*2,1.8,1.6,1.2),r?(U.box(Ii,et+1,-1,Q*2),U.box(10510635,et,-2,Q*2,et+1,-2,Q*2)):U.box(a?ur:cs,et+2,-1,Q*2)}}}),{s:_,end:y,front:R,x:F,y:N,a:I,b:j,thigh:k,shin:H,foot:P}})),L=(_,y,R)=>{const F=t*m.scale.y,V=ce(R*(o?2.35:3)),N=R*(o||i?.ursine?11:i?.narrow?17:14)/Math.sqrt(F),I=_==="run"||_==="charge"?1:_==="walk"?.55:0,j=Ee(y,.15,.6,.97),k=Ee(y,0,.21,.51),H=_==="pounce"?Ee(y,.17,.49,.84):0,P=_==="bite"?j:0,O=_==="swipe"?j:0,U=_==="charge"?j:0,$=_==="fire"?Ee(y,.1,.46,.9):0,Q=["bite","swipe","pounce","charge","fire"].includes(_)?k:0,et=_==="hit"?Ee(y,0,.24,1):0,nt=_==="fall"?_s(y):_==="down"?1:0,B=(9+6*js(0,1/F-1))*H,W=ce(N*2)*.04*I-.04*Q+.18*H+.22*O-(s?.04:.09)*U+.06*$+.1*et,st=u+.25*V-(s?1.6:3)*Q-I*(1.1+.9*ss(N*2))-.6*P,lt=(i?u:o?24:s?16.5:20)*nt*(1-nt);A.position.set(3.35*(P+U)+3.8*O+3.9*H-1.4*et,(st+B)*(1-nt)+(i?i.width+2.45:o?12.4:r?11:s?9.45:10)*nt+lt,0),A.rotation.z=W-nt*.04,A.rotation.x=nt*1.52,M.position.y=c+.32*V-(s?.55:1.6)*Q+.75*ss(N*2)*I-(s?.8:2)*U,M.rotation.z=-.055+.029*ce(R*2)-(s?.01:.08)*I-(s?.07:.19)*Q-.09*H+.17*et+.09*P+.12*$-.1*nt,M.rotation.y=(.345+ce(R*1.7)*.041)*(1-js(I,j,H,$,nt))-.13*O+.24*et,T.rotation.z=-.09-.043*V-.13*I-.59*H-.62*$-.18*et-(_==="bite"?.63*Ee(y,.02,.37,.63):0),g.rotation.y=(i?.21:.33)*ce(R*2.2)+.15*I*ce(N),g.rotation.z=.09*ce(R*2)-.51*I-.21*Q-.33*H-.32*O,E.rotation.z=.19*ce(R*2.7+.4)-.09*I-.23*H,E.rotation.y=.43*ce(R*2.2+1),g.rotation.y=g.rotation.y*(1-nt)+(i?.09:.21)*nt,E.rotation.y*=1-nt,E.rotation.z*=1-nt;for(const{s:ot,end:vt,front:Bt,x:D,y:Vt,a:Et,b:Rt,thigh:mt,shin:Wt,foot:St}of w){const Ft=N+(Bt?0:la)+(ot===1?1.2:0),te=ce(Ft)*I,$t=js(0,ss(Ft))*I,C=(Bt?1.5+ot*2.15:-2.3+ot*3.1)+te*7,S=st+Vt+D*ce(W)-2.5-$t*5;if(Pc(mt,Wt,St,C,S,Et,Rt,-vt,-.48*$t),mt.rotation.z-=W,mt.rotation.x=0,Bt){const Y=H+(ot===-1?O:0);mt.rotation.z+=(1.64-mt.rotation.z)*Y,Wt.rotation.z+=(-.1-Wt.rotation.z)*Y,St.rotation.z+=(-1.22-St.rotation.z)*Y,St.rotation.z+=1.1*Y*(1-Y),mt.rotation.x=-ot*(H*.1+O*.35)}else mt.rotation.z-=H*1.1,Wt.rotation.z+=H*.35;mt.rotation.z+=nt*(Bt?.52:-.35),Wt.rotation.z-=nt*vt*.6}};return L("idle",0,0),{root:m,pose:L}}function ix(n,t,e){const i=ie(n),r=i?J_(t,n):n==="ibex"||n==="croc"||n==="muskox"||n==="elk"?W_(n,e):nx(n,e),s=r.pose;let o=!1;return r.pose=(...a)=>{!o&&r.root.rotation.y!==0&&(ce(r.root.rotation.y)<0===i&&(r.root.children[0].scale.z*=-1),o=!0),s(...a)},r}const Ze=Math.PI*2,{cos:Xr,sin:Be,sqrt:fr,abs:Wn,max:di,floor:ci}=Math;function of(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function rx(){const t=.029947916666666668,e=of(73453),i=new Uint8Array(768*768*4),r=Float32Array.from({length:16384},()=>e()-.5),s=(h,l)=>r[(h&127)+((l&127)<<7)];function o(h,l){const u=ci(h),d=ci(l),c=h-u,p=l-d;return(s(u,d)*(1-c)+s(u+1,d)*c)*(1-p)+(s(u,d+1)*(1-c)+s(u+1,d+1)*c)*p}for(let h=0,l=0;h<768;++h){const u=(h-384)*t;for(let d=0;d<768;++d,l+=4){const c=(d-384)*t,p=fr(c*c+u*u),x=s(d,h),v=o(d/23,h/14),m=v*24+o(d/6,h/3)*10+o(d/59,h/64)*16,f=ci(m*.16)*6+x*11,A=p+v*.026+x*.038,M=A>9.12&&A<9.39,T=Wn(A-9.02)<.036||Wn(A-9.5)<.05,g=Wn(A-3.27)<.047||Wn(A-3.43)<.021;let E=0;(M||T||g||A>3.46&&A<3.7&&Wn(Be(Math.atan2(c,u)*16))<.11)&&x+v*.4>-.39&&(E=M?-.85:g?.71:.87);const w=u*.781-c*.625,L=c*.781+u*.625+fr(di(0,15.23**2-w*w)),_=Math.atan2(c-L*.781,L*.625-u),y=L<7?28:32,R=Wn(_*y/Ze-Math.round(_*y/Ze)),F=(y===28?4.38:7.83)+fr(di(0,1.5-R**2*11)),V=R<.35&&L<F&&L>(y===28?3.7:6.98),N=di(0,p-8.7)*.19+di(0,p-10.1)*.32,I=Math.min(.68,N+(V?.025:.17)*Ke.clamp((10.54-L)*3,0,1));i[l]=Math.min(255,(201+f+E*51)*(1-I)),i[l+1]=(143+f+E*73)*(1-I),i[l+2]=di(0,(88+f*.8+E*78)*(1-I*.32)),i[l+3]=255}}for(let h=0;h<6600;h++){const l=ci(e()*768),u=ci(e()*768),d=1+ci(e()**2*7),c=1+ci(e()*1.6),p=(e()<.49?1:-1)*(7+e()*22);for(let x=0;x<d;x++)for(let v=0;v<c;v++){if(e()<.2||l+x>=768||u+v>=768)continue;const m=(l+x+(u+v)*768)*4;for(let f=0;f<3;f++)i[m+f]=Ke.clamp(i[m+f]+p,0,255)}}const a=new Tc(i,768,768);return a.colorSpace=Ve,a.magFilter=Ye,a.minFilter=Hs,a.generateMipmaps=!0,a.needsUpdate=!0,a}const Ci=()=>({matrices:[],colors:[]});function sx(){const n=new qn;n.name="Flavian amphitheatre";const t=of(726273),e=P=>P[ci(t()*P.length)],i=Ci(),r=[Ci(),Ci(),Ci(),Ci()],s=[Ci(),Ci(),Ci()],o=[12682331,13207901,13867113,14329461,14722675,12419158],a=[9592136,11695440,12157279,10051144,11036490,10184522],h=[15383427,14722673,15644803,15779983,14855292],l=3745323,u=16038993,d=new Te;function c(P,O,U,$,Q,et,nt,B,W=0,st=i){d.position.set(O*Be(P)+U*Xr(P),$,-O*Xr(P)+U*Be(P)),d.rotation.set(0,-P,W,"YXZ"),d.scale.set(Q,et,nt),d.updateMatrix(),st.matrices.push(d.matrix.clone()),st.colors.push(new jt(B))}function p(P,O,U,$,Q,et=48,nt=!1){const B=2*(P+$*.5)*Math.tan(Math.PI/et);for(let W=0;W<et;W++)nt&&Math.min(W%(et/4),et/4-W%(et/4))*B<1.7||c(W*Ze/et,P,0,O,B+.01,U,$,Q)}const x=new Xe(new mo(23,23),new rc({map:rx()}));x.rotation.x=-Math.PI/2,x.receiveShadow=!0,n.add(x);for(let P=0;P<580;P++){const O=t()*Ze,U=2.85+fr(t())*7.45,$=(.018+t()**3*.115)*(U<5?.55:1);c(O,U,0,.13*$,$,.39*$,.75*$,e([10709822,12352589,14920564,15776637]),t()*.31)}p(10.9,.8,1.6,.44,6503989,48,!0);for(let P=0;P<80;P++){if(Math.min(P%20,20-P%20)<2)continue;const O=P*Ze/80;for(let U=0;U<4;++U){const $=t()*.018;c(O,10.735+$,0,.29+U*.351,.845,.338,.38,e(U<2?a:o))}}p(10.66,.103,.206,.43,7553071,48,!0),p(10.63,.244,.082,.38,11298888,48,!0),p(10.69,1.42,.091,.42,8145465,48,!0),p(10.65,1.54,.16,.59,14919794,48,!0),p(10.78,1.664,.09,.59,16763528,48,!0);for(let P=0;P<24;P++){if(P%6===0)continue;const O=P*Ze/24;c(O,10.43,0,.84,.405,1.38,.39,10181443),c(O,10.38,0,.19,.58,.38,.58,8934207),c(O,10.36,0,1.44,.53,.16,.53,13930336),c(O,10.36,0,1.59,.66,.16,.59,15579508)}function v(P){c(P,10.75+.43,0,1.37,3.76,2.74,.28,l);for(let Q of[-1,1]){c(P,10.75+.13,Q*1.56,1.12,.86,2.24,.83,8737082);for(let et=0;et<5;et++)c(P,10.75-.17,Q*1.435,.18+et*.35,.564,.343,.49,e(o));c(P,10.75-.2,Q*1.45,.16,.71,.32,.72,10380101),c(P,10.75-.16,Q*1.46,1.48,.76,.16,.78,15777153)}for(let Q=-8;Q<=8;Q++){const et=Q*.14,nt=1.48+fr(di(0,1.18*1.18-et*et));c(P,10.75+.018,et,nt*.5,.137,nt,.23,e([6305831,7158821,5189671,5713950])),Q%2===0&&c(P,10.75-.168,et,nt*.5,.058,nt,.13,3154986)}for(const Q of[.24,.95,1.72,2.25]){const et=Q>1.48?fr(1.3923999999999999-(Q-1.48)**2):1.18;c(P,10.75-.24,0,Q,2*et,.093,.09,3548971);for(let nt=-3;nt<=3;nt++)c(P,10.75-.295,nt*et/3.3,Q,.038,.038,.042,12944711)}for(let Q=0;Q<15;Q++){const et=(Q+.5)*Math.PI/15,nt=Q===7;c(P,10.75-.17,Xr(et)*1.451,1.48+Be(et)*1.451,nt?.72:.55,.342,nt?.83:.59,nt?16040832:e(h),et),c(P,10.75-.127,Xr(et)*1.765,1.48+Be(et)*1.765,.092,.383,.39,11036231,et)}c(P,10.75-.63,0,2.92,.16,.16,.06,10115890,Math.PI/4),c(P,10.75-.67,0,2.92,.085,.085,.04,u,Math.PI/4)}for(let P=0;P<4;P++)v(P*Ze/4);const m=[8531764,12804409,13867353,13206867,10127196,10306112,6051157,6505299,3433577,7956054,5781058,5522768,12951672,13476719],f=[8930609,11623734,13400400,15114604,15903344,9916727],A=[2498086,4925733,3745330,3416370,7426114,5518384];for(let P=0;P<4;P++){const O=11.43+P*.805,U=1.435+P*.416;p(O,U*.5,U,.88,P%2?7160380:7883064),p(O,U,.08,.93,12810833);const $=124+P*10;for(let Q=0;Q<$;Q++){const et=(Q+P*.29+t()*.14)*Ze/$;if(Wn(Be(et*2))<.14||t()<.115)continue;const nt=r[ci(t()*r.length)],B=.41+t()*.19,W=e(f),st=e(m),lt=t()<.19;if(c(et,O,0,U+B*.49,.353,B,.25,st,0,nt),c(et,O,0,U+B+.105,.212,.23,.229,W,0,nt),c(et,O+.016,0,U+B+.217,.23,.112,.25,e(A),0,nt),lt){const ot=t()<.5?-1:1;c(et,O-.02,.224*ot,U+B+.026,.086,.335,.11,W,-ot*.43,nt),c(et,O-.02,.298*ot,U+B+.188,.109,.111,.116,W,0,nt)}else t()<.32&&c(et,O-.135,0,U+B*.57,.105,B*.85,.041,14727048,.44,nt)}for(let Q=0;Q<4;Q++){const et=Q*Ze/4;c(et,O-.24,0,U+.106,1.36,.2,.46,e(o)),c(et,O+.16,0,U+.304,1.36,.2,.46,e(o))}}function M(P,O,U,$,Q){const et=Math.tan(Math.PI/O)*2*P,nt=et*.368,B=.94;U<4&&p(P,U*.5,U,B,7554363,O);for(let W=0;W<O;W++){const st=W*Ze/O,lt=st+Math.PI/O,ot=($+U)*.5;c(lt,P,0,ot,et*.285,$-U,B,e(o)),c(lt,P-.5,0,ot,et*.146,$-U,.39,e(h)),c(lt,P-.515,0,U+.15,et*.24,.29,.56,14062940),c(lt,P-.54,0,U+.323,et*.18,.131,.44,15775355),c(lt,P-.53,0,$-.12,et*.206,.195,.54,14261356),c(lt,P-.52,0,$+.025,et*.266,.14,.61,15778186);for(let vt=0;vt<11;vt++){const Bt=(vt+.5)*Math.PI/11,D=nt+.154,Vt=Xr(Bt)*D,Et=$+Be(Bt)*D;c(st,P-.045,Vt,Et,.415,D*.305,B+.12,e(o),Bt),c(st,P-.585,Vt,Et,vt===5?.478:.3,D*.296,.136,e(h),Bt)}for(let vt=0;vt<14;vt++){const Bt=(vt-6.5)*et/14,D=$+fr(di(0,(nt+.16)**2-Bt*Bt));c(st,P,Bt,(D+Q)*.5,et/13.47,Q-D,B,e(a))}c(lt,P-.54,0,($+Q)/2,et*.129,Q-$,.31,13669220),c(lt,P-.61,0,Q-.22,et*.217,.27,.5,15248500)}p(P,Q-.1,.19,1.22,8669495,O),p(P,Q+.026,.17,1.46,14852720,O),p(P,Q+.19,.2,1.19,10378818,O),p(P,Q+.34,.145,1.47,15840887,O)}M(15.23,28,3,4.385,6.275),M(16.58,32,6.585,7.83,9.63),p(16.58,10.18,.287,1.12,11825485,32),p(16.58,10.36,.124,1.36,15905649,32);const T=["......x......",".....xxx.....","......x......",".x....x....x.","x.x...x...x.x",".xx...x...xx.","x.x...x...x.x",".xx.xxxxx.xx.","..xx..x..xx..","...xx.x.xx...",".....xxx....."];function g(P,O,U,$){const Q=[8528690,9772331,12988720,12527153,11344940,9378601,11280944,13446705,12263981,9771301,12199207,13120050,11280425,9708336,8526120],et=$*.078,nt=U-1.1*$;c(P,O+.212,0,nt,.088,2.9*$,.09,5844776),c(P,O,0,U,1.59*$,.073,.09,9917478);for(const B of[-1,1])c(P,O,B*.76*$,U,.088,.135,.142,u),c(P,O,B*.822*$,U,.09,.09,.09,u,Math.PI/4);for(let B=-7;B<=7;B++){const W=2.6*$-Wn(B)*.086*$,st=O+.029*(1+Be(B*1.36));c(P,st,B*et,U-W/2-.045,et+.002,W,.041,Q[B+7]),c(P,st-.033,B*et,U-W+.035,et+.002,.045,.04,16033844),Wn(B)===7&&c(P,st-.034,B*et,U-W/2-.072,et*.38,W-.042,.039,14980137)}c(P,O-.049,0,U-.19*$,1.08*$,.035,.029,u),c(P,O-.049,0,U-1.94*$,1.08*$,.035,.029,u);for(let B=0;B<T.length;B++)for(let W=0;W<T[B].length;W++)T[B][W]==="x"&&c(P,O-.049,(W-6)*et,U-(.66+.081*B)*$,et+.002,et+.003,.041,(W+B)%5===1?14979883:16764507)}for(let P=0;P<4;P++){for(const O of[-1,1]){const U=P*Ze/4+O*Math.PI/7;g(U,10.07,3.944,1.12)}g(P*Ze/4+Math.PI/4,14.28,6.318,1.27)}const E=[];function w(P,O,U){const $=1.71*U;c(P,O,0,.148*U,.494*U,.298*U,.488*U,6898490),c(P,O,0,.34*U,.384*U,.133*U,.38*U,10774081),c(P,O,0,.91*U,.153*U,1.089*U,.165*U,4795434);for(const Q of[.47,1.24,1.35])c(P,O,0,Q*U,.19*U,.064*U,.19*U,14192702);c(P,O,0,1.424*U,.319*U,.166*U,.325*U,5977904),c(P,O,0,1.54*U,.473*U,.157*U,.467*U,3941929),c(P,O,0,1.636*U,.561*U,.076*U,.55*U,14910510);for(let Q=-2;Q<=2;Q++){const et=[.09,.23,.32,.19,.124][Q+2]*U,nt=s[(Q+2+E.length)%3];c(P,O,Q*.093*U,$+et/2-.05,.124*U,et+.08,.216*U,16737816,-.08,nt),c(P,O-.06,Q*.087*U,$+et*.36-.08,.093*U,et+.05,.18*U,16764198,-.09,nt),Wn(Q)<2&&c(P,O-.128,Q*.073*U,$+et*.32-.089,.084*U,et*.67,.106*U,16774050,-.125,nt)}E.push(new q(Be(P)*O,$+.12,-Xr(P)*O))}for(let P=0;P<4;P++){for(const O of[-1,1])w(P*Ze/4+O*.227,9.941,1.03);w(P*Ze/4+Math.PI/4,10.03,.92)}const L=new xr(1,1,1),_=new rc,y=new po({toneMapped:!1});function R(P,O){const U=new Yu(L,O,P.matrices.length);return P.matrices.forEach(($,Q)=>{U.setMatrixAt(Q,$),U.setColorAt(Q,P.colors[Q])}),U.computeBoundingSphere(),n.add(U),U}R(i,_);const F=r.map(P=>R(P,_)),V=s.map(P=>R(P,y)),N=32,I=new Uint8Array(N*N*4);for(let P=0;P<N;P++)for(let O=0;O<N;O++){const U=Math.sqrt((O-15.5)**2+(P-15.5)**2)/16,$=(O+P*N)*4;I[$]=255,I[$+1]=134,I[$+2]=28,I[$+3]=230*di(0,1-U)**2}const j=new Tc(I,N,N);j.colorSpace=Ve,j.magFilter=Rn,j.needsUpdate=!0;const k=new Wu({map:j,blending:ml,depthWrite:!1,transparent:!0}),H=E.map(P=>{const O=new Ap(k);return O.position.copy(P).multiplyScalar(.981),O.position.y=P.y,n.add(O),O});return{root:n,update(P){F.forEach((O,U)=>{O.position.y=.025*Be(3.6*P+4*U)+.068*di(0,Be(1.62*P+U*1.14))**8}),V.forEach((O,U)=>{O.position.y=.048*Be(17.5*P+2.23*U)+.018*Be(29.1*P+1.37*U)}),H.forEach((O,U)=>O.scale.setScalar(2.2+.27*Be(P*11.6+U*3.8)+.18*Be(P*7.48+U*2.4)))}}}function ox(n){const t=document.createElement("canvas");t.width=640,t.height=360;const e=t.getContext("2d");let i=34791;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,s=e.createLinearGradient(0,0,0,155);for(const[c,p]of["#8c4761","#d96261","#f18256","#ffaf59","#ffe895","#ffe7a2"].entries())s.addColorStop(c/5,p);e.fillStyle=s,e.fillRect(0,0,640,360);const o=213,a=n<1?53:68,h=n<1?15:26,l=640/(n*360);e.save(),e.translate(o,a),e.scale(l,1),e.translate(-o,-a);const u=e.createRadialGradient(o,a,15,o,a,165);u.addColorStop(0,"#ffef99"),u.addColorStop(.32,"#ffb532a8"),u.addColorStop(1,"#ff9f2700"),e.fillStyle=u,e.fillRect(-180,0,1024,360);for(let c=-h;c<h;c++){const p=Math.round(Math.sqrt(h*h-c*c));e.fillStyle="#fffbd0",e.fillRect(o-p,a+c,2*p,1)}e.restore();for(let c=0;c<57;c++){const p=Math.round(r()*660-50),x=Math.round(r()*116),v=r()*13+4;if(!(Math.abs(p-o)<h*l+28&&Math.abs(x-a)<h)){for(let m=0;m<v;m++){const f=Math.round(p+m*4),A=Math.round(Math.sin(m/v*Math.PI)*r()*9);e.fillStyle=x<40?"#f89c69":"#ffcf7c",e.fillRect(f,x-A-1,7,2+A),e.fillStyle=x<40?"#bb5358":"#f58452",e.fillRect(f,x-A-1,7,Math.max(1,A-1))}e.fillStyle="#ffd590",e.fillRect(p+6,x+4,Math.round(30*r()),1)}}const d=new Dp(t);return d.magFilter=d.minFilter=Ye,d.colorSpace=Ve,d}const uu=Ke.lerp,ax=Ge,Yr=n=>document.getElementById(n),ks=Ke.clamp,Bs=new Te,un=n=>{const t=Math.sin(n*1201+723)*58551;return t-Math.floor(t)},fu=n=>ie(n.kind)?[n.kind,n.profile.height,n.mass,n.profile.reach].join():n.kind;function fl(n,t){const e=ix(n.kind,n.profile,1);e.root.rotation.y=(t==="left"?1:-1)*Math.PI*(ie(n.kind)?.415:.432),e.pose("idle",0,0);const i=new Vi().setFromObject(e.root,!0),r=t==="left"?i.max.x:-i.min.x,s=t==="left"?-i.min.x:i.max.x;return{...e,front:r,back:s,height:i.max.y,width:i.max.z-i.min.z}}function dl(n){return ie(n.kind)?1:_a(n.kind,n.mass).scale}function pl(n){return ie(n.kind)?n.profile.height*.007:_a(n.kind,n.mass).shoulder/100}function lx(n){n.traverse(t=>{t instanceof Xe&&t.geometry.dispose()}),n.removeFromParent()}function du(){const n=new wc(1,40),t=new Xe(n,new po({color:4396839,transparent:!0,opacity:.35,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t}function cx(n){const t=Yr("world"),e=new S_({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),i=new bp,r=new fn(41,1,.045,60),s=new E_(r,t);s.enabled=!1,s.minDistance=2.25,s.maxDistance=8.9,s.minPolarAngle=.22,s.maxPolarAngle=Math.PI/2-.045,s.enablePan=!1;const o=sx();i.add(o.root);let a=0;i.fog=new bc(16622185,.029);const h=new Rh(16768931,2.35);h.position.set(-5,7,-4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22}),h.shadow.camera.updateProjectionMatrix(),h.shadow.normalBias=.012,h.shadow.bias=-3e-4;const l=new Rh(16767932,1.35);l.position.set(3,4,5),i.add(new Ip(16774375,11559538,1.61),h,l),e.shadowMap.enabled=!0,e.shadowMap.type=dc;const u={left:fl(n.left,"left"),right:fl(n.right,"right")};let d=structuredClone(n);const c={left:dl(d.left),right:dl(d.right)},p={left:du(),right:du()};for(const N of Ge)u[N].root.scale.setScalar(c[N]),i.add(u[N].root,p[N]);const x=new Yu(new xr(1,1,1),new po({transparent:!0,opacity:.83,depthWrite:!1}),260);x.frustumCulled=!1,i.add(x);const v=new jt;let m=0,f=1.45,A=1,M=1;const T=(N,I,j,k,H,P=1)=>{m>=260||k<=0||(Bs.position.set(N,I,j),Bs.scale.set(k,k*P,k),Bs.rotation.z=10*I+j*7,Bs.updateMatrix(),x.setMatrixAt(m,Bs.matrix),x.setColorAt(m++,v.setHex(H)))};function g(N){for(const I of Ge)fu(N[I])!==fu(d[I])&&(lx(u[I].root),u[I]=fl(N[I],I),i.add(u[I].root)),c[I]=dl(N[I]),u[I].root.scale.setScalar(c[I]);d=structuredClone(N),L()}function E(N=f){f=N,A=t.clientWidth,M=t.clientHeight;const I=Math.max(f,A/1260);e.setSize(Math.round(A/I),Math.round(M/I),!1),r.aspect=A/M,Math.abs(a-r.aspect)>.01&&(i.background instanceof Le&&i.background.dispose(),a=r.aspect,i.background=ox(a)),r.updateProjectionMatrix(),s.enabled||L()}function w(N,I,j=0){const k=new q(N,I,j).project(r);return[(k.x+1)*A*.5,(1-k.y)*M*.5]}function L(){const N=A/M,I=A<=760&&M>A,j=Yr("dock").getBoundingClientRect(),k=j.top>0?Math.min(.747,(j.top-Math.max(19,M*.038))/M):.68,H=I?120:M<500?100:145,P=Math.max(.225,(H+20)/M),O=Z=>({h:u[Z].height*c[Z],nose:u[Z].front*c[Z],tail:u[Z].back*c[Z]}),U=O("left"),$=O("right"),Q=U.nose+U.tail,et=$.nose+$.tail,nt=(Q+et)*(I?1.22:1.39),B=Math.max(U.h,$.h),W=Math.max(B*1.035/Math.max(.2,k-P),Math.max(nt,I?5.34:6.1)/N,3.9),st=Math.min(7.5,W/(2*Math.tan(Ke.degToRad(41)/2))),lt=W*(k-.5);r.fov=Ke.radToDeg(2*Math.atan(W/(2*st))),r.updateProjectionMatrix(),r.position.set(0,lt+.51,st),r.lookAt(0,lt,0),r.updateMatrixWorld();const ot=W*N,vt=ot*(I?.048:.065),Bt=Math.max(-ot*(I?.29:.255),-ot/2+vt+U.tail),D=Math.min(ot*(I?.194:.223),ot/2-vt-$.tail),Vt=Math.max(0,(I?.115:.19)*ot-(D-$.nose-Bt-U.nose)),Et=Math.max(-ot/2+vt+U.tail,Bt-Vt/2),Rt=Math.min(ot/2-vt-$.tail,D+(Vt-(Bt-Et)));u.left.root.position.set(Et,0,0),u.right.root.position.set(Rt,0,0);for(const Z of Ge)u[Z].root.rotation.y=(Z==="left"?1:-1)*Math.PI*(ie(d[Z].kind)?.415:.432);const[mt,Wt]=w(Et,0),[St]=w(Rt,0),Ft=w(0,B)[1],te=Math.max(H,Ft-Math.max(18,M*.032)),$t=(Z,dt,ft)=>{Z.style.left=dt+"px",Z.style.top=ft+"px"};$t(Yr("myself"),I?A*.24:ks(mt,A*.215,A*.31),te),$t(Yr("opponent"),I?A*.745:ks(St,A*.69,A*.785),te);const C=w((Et+U.nose+Rt-$.nose)*.5,0)[0];$t(Yr("versus"),I?A*.49:C,I?te-27:Ft*.44+Wt*.56);const S=Yr("ruler"),Y=Wt-w(Et,1)[1],tt=Math.min(4,Math.max(1,Math.round(B))),rt=Y*tt;$t(S,I?A*.083:Math.max(46,mt-Y*(U.tail+.34)),Wt-rt),S.style.height=rt+"px",S.hidden=!ie(d.left.kind)||rt<58,S.dataset.size!==String(tt)&&(S.dataset.size=String(tt),S.innerHTML=Array.from({length:tt*10+1},(Z,dt)=>'<div class="'+(dt%10===0?"big":dt%5===0?"mid":"")+'">'+(dt%10===0?"<span>"+(tt*10-dt)*10+"</span>":"")+"</div>").join(""))}function _(N){const{root:I,front:j,back:k}=u[N],H=p[N],P=ie(d[N].kind),O=P?d[N].profile.height/175:c[N];H.position.set(I.position.x,.009,I.position.z),H.scale.set((P?.34:Math.min(.65,(j+k)*.21))*O,(P?.52:(j+k)*.39)*O,1),H.rotation.set(-Math.PI/2,I.rotation.y,0,"YXZ")}function y(N,I,j,k){let H=0;for(let P=N.events.length-1;P>=0;P--){const O=N.events[P],U=I-O.t;if(U<0)continue;if(U>.65)break;const $=N.frames[Math.min(N.frames.length-1,Math.round(O.t*60))],Q=O.kind==="block"?ui(O.from):O.from,et=c[Q],nt=$[ui(Q)],B=$[Q];if(O.kind==="hit"||O.kind==="block"){const W=O.kind==="hit"?1:.52;k&&U<.19&&(H+=W*(1-U/.19)*Math.min(1,O.damage/34));const st=Math.min(pl(d[Q]),pl(d[ui(Q)]))*.92;for(let lt=0;lt<15;lt++){const ot=lt*2.4+P,vt=(.55+un(lt+P)*1.8)*U,Bt=ks(u[ui(Q)].front*c[ui(Q)]/Math.max(.01,Math.hypot(nt.x-B.x,nt.z-B.z)),.12,.8),D=uu(nt.x,B.x,Bt),Vt=uu(nt.z,B.z,Bt);T(D+Math.sin(ot)*vt,st+Math.cos(ot)*vt-2*U**2,Vt+.25+Math.sin(3*lt)*vt,.063*(1-U/.37)*W,[16765517,16775853,16742194][lt%3],2)}}if(O.kind==="fire")for(let W=0;W<66;W++){const st=ks(U*3.1-un(W)*.84,0,1),lt=un(W+331),ot=(.9+st*2.08)*et;T(B.x+Math.sin(B.yaw)*ot+(lt-.5)*st,1.07*et+(un(W+71)-.41)*(.3+st*.9),B.z+Math.cos(B.yaw)*ot+(un(5*W)-.5)*st,(1-U/.65)*(.09+.14*lt),[16733201,16761640,16775072][W%3])}}for(const P of ax){const O=j[P];if(["run","dodge","charge","pounce","fall","walk"].includes(O.action))for(let U=0;U<18;U++){const $=(I*2.43+un(U))%1,Q=N.frames[Math.max(0,Math.floor((I-$*.32)*60))][P];T(Q.x+(un(U+3)-.5)*.82,$*.31,Q.z+(un(U+51)-.5)*.55,.084*(1-$),U%2?16368759:16767886)}}return H}function R(N,I,j){m=0,o.update(N);let k;if(I){k=I.frames[Math.min(Math.floor(N*60+1e-4),I.frames.length-1)];for(const nt of Ge){const B=u[nt],W=k[nt];B.root.position.set(W.x,0,W.z),B.root.rotation.y=W.yaw,B.pose(W.action,W.phase,N,pl(d[ui(nt)]));const st=d[nt].kind;if((st==="flare"||st==="titan")&&["punch","kick","run"].includes(W.action)){const lt=d[nt].profile.height/175;for(let ot=0;ot<12;ot++){const vt=(N*2.25+un(ot))%1;T(W.x+(.45*Math.cos(ot*3)+.27*Math.sin(W.yaw))*lt,(.22+vt*1.4)*lt,W.z+.33*Math.sin(ot*3)*lt,.042*(1-vt)*lt,st==="flare"?ot%2?16748850:16772198:8256493,2)}}}const H=y(I,N,k,j),{left:P,right:O}=k,U=(P.x+O.x)*.5,$=(P.z+O.z)*.5,Q=Math.max(u.left.height*c.left,u.right.height*c.right),et=Math.max(.34,.48*Q);if(s.enabled){const nt=new q(U,et,$).sub(s.target);r.position.add(nt),s.target.add(nt),s.maxDistance=Math.max(2.6,9.4-Math.hypot(U,$)),s.update()}else{const nt=Math.hypot(P.x-O.x,P.z-O.z),B=Math.atan2(P.z-O.z,O.x-P.x)+.26*Math.sin(N*.82),W=u.left.back*c.left,st=u.right.back*c.right,lt=ks(.42*(st-W)/Math.max(.01,nt),-.45,.45),ot=U+(O.x-P.x)*lt,vt=$+(O.z-P.z)*lt,Bt=Math.max(1.8,Q*2.07,(nt+W+st+Math.max(.75,.44*Q))/r.aspect),D=Math.max(2.6,Math.min(7.7-Math.hypot(U,$)*.5,Bt*1.36));r.fov=Ke.radToDeg(2*Math.atan(Bt/(2*D))),r.updateProjectionMatrix(),r.position.set(ot+Math.sin(B)*D+.048*H*Math.sin(111*N),et+.24*D+.24*Math.cos(N*1.6)+.04*H*Math.sin(169*N),vt+Math.cos(B)*D),r.lookAt(ot,et,vt)}}else{for(const H of Ge)u[H].pose("idle",0,N/Math.sqrt(c[H]));for(let H=0;H<52;H++){const P=(N*.096+un(H*3))%1;T((un(H+612)-.5)*10+P*1.2,P*3.5,un(H+21)*7-4,.018*Math.sin(Math.PI*P),16767617)}}return _("left"),_("right"),x.count=m,x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),e.render(i,r),k}function F(N){s.enabled=N,N&&(r.fov=Math.min(80,r.fov),r.updateProjectionMatrix(),s.target.set((u.left.root.position.x+u.right.root.position.x)/2,.83,(u.left.root.position.z+u.right.root.position.z)/2))}E();function V(N,I){const j=N.getContext("2d"),[k,H]=w(u[I].root.position.x,0),P=H-w(u[I].root.position.x,Math.max(2.04,d[I].profile.height/100+.14))[1],O=P*N.width/N.height,U=t.width/A,$=t.height/M;j.imageSmoothingEnabled=!1,j.drawImage(t,(k-O*(I==="left"?.47:.53))*U,(H-.94*P)*$,O*U,P*$,0,0,N.width,N.height)}return{resize:E,render:R,update:g,orbit:F,arrange:L,preview:V,get free(){return s.enabled}}}const Qr=n=>n==="left"?"左方":"右方",na=n=>String(Math.round(n*10)/10),fa=n=>"./faces/"+n+".png",hi=n=>document.getElementById(n),jo=n=>hi(n),kn=n=>hi(n),Pn=n=>'<i data-icon="'+n+'"></i>';function va(n){n.style.setProperty("--amount",100*(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))+"%")}const Kn={get(n,t){try{return JSON.parse(sessionStorage.getItem("arena.v2."+n)||"null")??t}catch{return t}},put(n,t){try{sessionStorage.setItem("arena.v2."+n,JSON.stringify(t))}catch{}}},hs=Kn.get("profiles",{left:{},right:{}}),af=Object.keys(_i).filter(n=>n!=="ember"),hx=["human","flare","titan","ember",...af],$r=n=>ie(n.kind)?25:5,ux=n=>ie(n.kind)?n.profile.height+" cm":"肩高 "+na(_a(n.kind,n.mass).shoulder)+" cm",fx=(n,t)=>n.kind==="human"&&t==="left"?"我的分身":gn(n.kind);function Ws(n,t){n.mass=Math.max($r(n),Math.min(500,Math.round(t*10)/10)),n.profile.weight=n.mass}function lf(n,t,e){hs[n][t]={...e},Kn.put("profiles",hs)}function dx(){const n={left:Ui("human"),right:Ui("lion"),seed:42};try{const t=JSON.parse(sessionStorage.getItem("arena.v1.match")??"null");t&&Object.hasOwn(_i,t.species)&&Number.isFinite(t.human?.weight)&&(n.left=Ui("human",t.human),n.right=Ui(t.species),Ws(n.right,t.mass),n.seed=t.seed,hs.left.human||lf("left","human",n.left.profile))}catch{}return Kn.get("match",n)}function px(n,{render:t,edit:e,show:i,icons:r,flash:s}){function o(l,u){n[l].kind!==u&&(n[l]=Ui(u,ie(u)?hs[l][u]:void 0)),h()}function a(l){const u=n[l],d=m=>`<button type="button" class="candidate" data-kind="${m}" data-category="${$o(m)?"fantasy":ie(m)?"people":"animals"}" aria-pressed="${u.kind===m}" aria-label="${gn(m)}，${Yc(m)}，${to(m)} 公斤">
      <img src="${fa(m)}" alt=""><strong>${gn(m)}</strong><small>${Yc(m)}</small>
    </button>`,c=(m,f)=>`<section class="rosterGroup"><h3>${m}</h3><div class="rosterGrid">${f.map(d).join("")}</div></section>`;i("选择"+Qr(l)+"角色",`<div class="catalog">
      <div class="filters">${["全部 24","猛兽 20","人形 3","幻想 3"].map((m,f)=>'<button data-filter="'+f+'" aria-pressed="'+(f===0)+'">'+m+"</button>").join("")}</div>
      <div class="scrollList">
        ${c("人类与原创幻想角色",["human","flare","titan","ember"])}
        ${c("现实猛兽",af)}
      </div></div>`);const p=hi("dialog"),x=[()=>!0,m=>!ie(m)&&!$o(m),ie,$o],v=[...p.querySelectorAll(".candidate")];for(const m of v)m.onclick=()=>{const f=m.dataset.kind;p.close(),o(l,f),ie(f)&&s("点击场上姓名牌，编辑身体数据")};for(const m of p.querySelectorAll("[data-filter]"))m.onclick=()=>{const f=Number(m.dataset.filter);p.querySelectorAll("[data-filter]").forEach(A=>A.setAttribute("aria-pressed",String(A===m))),v.forEach(A=>A.hidden=!x[f](A.dataset.kind)),p.querySelectorAll(".rosterGroup").forEach(A=>{A.hidden=!A.querySelector(".candidate:not([hidden])");const M=A.querySelector("h3");A===p.querySelector(".rosterGroup")&&(M.textContent=["人类与原创幻想角色","","人形角色","原创幻想角色"][f])}),p.querySelector(".scrollList").scrollTop=0}}function h(l){let u=!1;for(const d of Ge){const c=n[d],p=d==="left",x=fx(c,d),v=jo("mass-"+d),m=jo("scale-"+d),f=ux(c)+" · "+na(c.mass)+" kg";hi(p?"mySize":"theirSize").textContent=f;const A=kn(p?"myself":"opponent");A.title=ie(c.kind)?"编辑身体数据":"更换角色",A.setAttribute("aria-label",Qr(d)+x+"，"+f+"，"+A.title),hi("card-name-"+d).textContent=gn(c.kind);const M=hi("face-"+d);M.dataset.kind!==c.kind&&(hi(p?"me":"name").innerHTML=x+Pn(ie(c.kind)?"pencil":"layout-grid"),M.src=fa(c.kind),M.dataset.kind=c.kind,u=!0),hi("pick-"+d).setAttribute("aria-label",Qr(d)+"更换角色，当前为"+x),l!==d&&(v.value=na(c.mass)),v.classList.toggle("decimal",v.value.length>3),v.min=m.min=String($r(c)),m.value=String(c.mass),va(m),m.setAttribute("aria-valuetext",c.mass+" 千克"),kn("minus-"+d).disabled=c.mass<=$r(c),kn("plus-"+d).disabled=c.mass>=500}u&&r(),t(),Kn.put("match",n)}for(const l of Ge){const u=Qr(l);hi(l+"-panel").innerHTML=`<button id="pick-${l}" class="change">
      <img id="face-${l}" alt=""><span><strong id="card-name-${l}"></strong><small>${Pn("layout-grid")}换角色</small></span>
    </button>
    <div class="weightControl">
      <div class="stepper"><button id="minus-${l}" aria-label="${u}减少一公斤">${Pn("minus")}</button><label class="readout"><input id="mass-${l}" aria-label="${u}体重（公斤）" type="number" inputmode="decimal" min="5" max="500" step=".1"><span>kg</span></label><button id="plus-${l}" aria-label="${u}增加一公斤">${Pn("plus")}</button></div>
      <input type="range" class="massRange" id="scale-${l}" min="5" max="500" step="1" aria-label="滑动调整${u}体重">
    </div>`,kn("pick-"+l).onclick=()=>a(l),kn(l==="left"?"myself":"opponent").onclick=()=>ie(n[l].kind)?e(l):a(l);const d=jo("mass-"+l),c=jo("scale-"+l),p=(x,v=!1)=>{Ws(n[l],x),h(v?l:void 0)};c.oninput=()=>p(c.valueAsNumber),d.oninput=()=>{const x=d.valueAsNumber;x>=$r(n[l])&&x<=500&&p(x,!0)},d.onblur=d.onchange=()=>p(Number.isFinite(d.valueAsNumber)?d.valueAsNumber:n[l].mass),d.onfocus=()=>d.select(),d.onkeydown=x=>{x.key==="Enter"&&d.blur()};for(const[x,v]of[["minus",-1],["plus",1]]){const m=kn(x+"-"+l);let f=0,A=!1;const M=()=>clearTimeout(f);m.onpointerdown=T=>{if(T.button!==0)return;A=!1,m.setPointerCapture(T.pointerId);const g=()=>{m.disabled||(A=!0,p(n[l].mass+v),f=window.setTimeout(g,90))};f=window.setTimeout(g,410)},m.onpointerup=m.onpointercancel=m.onlostpointercapture=M,m.onclick=T=>{(!A||T.detail===0)&&p(n[l].mass+v),A=!1},m.oncontextmenu=T=>T.preventDefault()}}return kn("equal").onclick=()=>{const l=Math.max(n.left.mass,$r(n.right));for(const u of Ge)Ws(n[u],l);h(),s("双方均为 "+na(l)+" kg")},kn("reset").onclick=()=>{for(const l of Ge){const u=n[l].kind;Ws(n[l],ie(u)&&hs[l][u]?.weight||to(u))}h()},kn("random").onclick=()=>{for(const l of Ge){const u=$r(n[l]);Ws(n[l],u+Math.floor(Math.random()*(501-u)))}h()},kn("shuffle").onclick=()=>{const l=hx.slice();for(const u of Ge){const[d]=l.splice(Math.floor(Math.random()*l.length),1);n[u]=Ui(d,ie(d)?hs[u][d]:void 0)}h()},h}const he=n=>document.getElementById(n),lc=n=>he(n),He=(n,t)=>he(n).onclick=t,pn=(n,t)=>he(n).textContent=t,Ms=()=>Hf({icons:{Pawprint:Gc,Rotateccw:Wc,Volumex:Xc,Logout:Vc,Eyeoff:Hc,Circleplay:zc,History:Af,Volume2:kf,VolumeX:Xc,Settings:Nf,Maximize:Rf,Pencil:Lf,PawPrint:Gc,Weight:Bf,Plus:If,Minus:Cf,Equal:bf,RotateCcw:Wc,Dices:Ef,Swords:Of,Play:Uf,Pause:Df,LogOut:Vc,Orbit:Pf,EyeOff:Hc,Eye:Tf,X:zf,LayoutGrid:wf,Shuffle:Ff,CirclePlay:zc},nameAttr:"data-icon"}),Sa=(n,t)=>{he(n).innerHTML=t},jn=dx();let da,cf="left";const pu=n=>gn(n.kind)+" · "+n.mass+" kg";function hf(n){return n.winner==="draw"?"战成平局":(n.config.left.kind===n.config.right.kind?Qr(n.winner):"")+gn(n.config[n.winner].kind)+"获胜"}const Ne=Kn.get("prefs",{sound:!0,shake:!matchMedia("(prefers-reduced-motion: reduce)").matches,slow:!0,low:innerWidth<760}),be=he("dialog"),ts=Kn.get("scores",[]),ki=lc("seek"),mu=[...document.querySelectorAll("meter")],gu=[...document.querySelectorAll("progress")];let mn,De=null,ge=0,Zs=1,Dn=!0,lo=!1,co=!1,pa=0,_u=0,zs=0,cc=!1;const hc=n=>{pn("toast",n),clearTimeout(_u),_u=window.setTimeout(()=>pn("toast",""),2300)};function go(n,t,e){Sa("content",'<div class="dialogTitle"><h2>'+n+'</h2><button id="close" class="square" aria-label="关闭">'+Pn("X")+"</button></div>"+t),He("close",()=>be.close()),be.onclose=()=>{be.onclose=null,e?.()},Ms(),be.open||be.showModal(),be.scrollTop=0}be.addEventListener("click",n=>{if(n.target!==be)return;const t=be.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&be.close()});function mx(n){cf=n;const{kind:t,profile:e}=jn[n];if(!ie(t))return;const i=t==="titan";go(Qr(n)+" · "+gn(t),`<form id="form">
    <div class="profileTop"><canvas id="avatarPreview" width="128" height="154" aria-label="分身体型预览"></canvas>
    <div class="row">
      <label>身高 · cm<input name="height" min="100" max="${i?360:250}" step=".1" value="${e.height}" inputmode="decimal" required type="number"></label>
      <label>体重 · kg<input name="weight" min="25" max="500" step=".1" value="${e.weight}" inputmode="decimal" required type="number"></label>
    </div></div>
    <p>选填体测数据</p>
    <div class="row">
      <label>臂展 · cm<input name="reach" min="80" max="${i?410:300}" step=".1" value="${e.height===e.reach?"":e.reach}" placeholder="同身高" inputmode="decimal" type="number"></label>
      <label>百米成绩 · 秒<input name="sprint" min="8" max="60" step=".1" value="${e.sprint===16?"":e.sprint}" placeholder="16" inputmode="decimal" type="number"></label>
    </div>
    <div class="row"><label>格斗经验<select name="training">${["无训练经验","入门训练","长期训练","专业选手"].map((o,a)=>'<option value="'+a+'" '+(a===e.training?"selected":"")+">"+o+"</option>").join("")}</select></label></div>
    <p class="notes">${$o(t)?"原创幻想角色，能力超出真实人类范围。":"体重范围 25–500 kg。额外体重有助于抵抗冲撞，也会影响移动与耐力。训练主要改善反应和防御。"}</p>
    <button class="primary" type="submit">保存分身</button>
    <p class="notes">数据仅保存在当前浏览器会话中。</p></form>`);const r=he("form"),s=()=>{const o=new FormData(r),a=Number(o.get("height"));return{height:a,weight:Number(o.get("weight")),reach:Number(o.get("reach"))||a,sprint:Number(o.get("sprint"))||16,training:Number(o.get("training"))}};r.oninput=()=>{clearTimeout(zs),r.checkValidity()&&(zs=window.setTimeout(()=>{zs=0,be.open&&mn.update({...jn,[n]:Ui(t,s())})},140))},r.onsubmit=o=>{o.preventDefault();const a=s();lf(n,t,a),jn[n]=Ui(t,a),da(),be.close()},be.onclose=()=>{clearTimeout(zs),zs=0,mn.update(jn)}}function uc(){We.toggle(Ne.sound),Sa("audio",Pn(Ne.sound?"Volume2":"VolumeX")),Ms(),he("audio").title=Ne.sound?"关闭声音":"开启声音",he("audio").setAttribute("aria-label",he("audio").title)}function gx(){const n=["sound","slow","shake","low"];go("设置",n.map((t,e)=>'<label class="choice">'+["现场音效","关键命中慢放","撞击震屏","省电画质"][e]+'<input id="pref-'+t+'" type="checkbox" '+(Ne[t]?"checked":"")+"></label>").join("")+'<p>点击左右头像可更换角色，点击人形角色的姓名牌可编辑体测数据。双方同重以左方体重为准，人形最低 25 kg。</p><p class="notes">动物按体重比的立方根缩放。模拟考虑爪牙、体型、惯性与训练，幻想角色另有特殊能力。60 秒内未分胜负则为平局。游戏仅供娱乐，不能预测真实对抗。</p>'),n.forEach(t=>lc("pref-"+t).onchange=()=>{Ne[t]=lc("pref-"+t).checked,Kn.put("prefs",Ne),t==="sound"&&uc(),t==="low"&&Qs()})}function _x(){const n=ts.map((t,e)=>{const i=t.config;return`<button class="historyEntry" data-id="${e}">
      <img src="${fa(i.left.kind)}" alt=""><b>${gn(i.left.kind)} vs ${gn(i.right.kind)}
      <small>${i.left.mass} kg / ${i.right.mass} kg · ${t.duration.toFixed(1)} 秒</small>
      <span>${hf(t)}</span></b><img src="${fa(i.right.kind)}" alt="">${Pn("circle-play")}</button>`}).join("");go("对战记录",n?n+'<p class="notes">本次会话最近 50 场，点击任一场回看。</p>':"<p>还没有对战记录。完成第一场对决后，就能在这里比较不同体重下的结果。</p>"),document.querySelectorAll(".historyEntry").forEach(t=>t.onclick=()=>{const e=ts[Number(t.dataset.id)];be.close(),ga(!0,Eu(structuredClone(e.config)))})}function xx(){const n=[1,1.5,2,.25,.5];Zs=n[(n.indexOf(Zs)+1)%n.length],pn("rate",Zs+"×")}function Lc(n){mn.orbit(n),he("orbit").classList.toggle("on",n),he("orbit").setAttribute("aria-pressed",String(n)),he("orbit").title=n?"切回跟拍":"自由视角",Sa("orbit",Pn("Orbit")+"<span>"+(n?"切回跟拍":"自由视角")+"</span>"),Ms(),n&&hc("拖动环视，双指或滚轮缩放")}function Ks(n){he("show").hidden=n,he("playback").hidden=!n}function ma(){be.onclose=null,be.close(),document.body.dataset.mode="setup",De=null,Dn=!0,he("header").hidden=he("setup").hidden=!1,he("show").hidden=he("playback").hidden=!0,Lc(!1),We.stop(),da(),Qs(),pn("toast","")}function Js(n){De&&(Dn=n,n?We.stop():(ge>=De.duration&&(ge=0,co=!1,lo=!0),We.play("crowd")),Sa("pause",Pn(Dn?"Play":"Pause")),Ms(),he("pause").title=Dn?"播放":"暂停")}function ga(n=!1,t){be.onclose=null,be.close(),document.body.dataset.mode=n?"replay":"battle",De=t??Eu(structuredClone(jn)),lo=n,ge=0,Zs=1,co=!1,pn("rate","1×"),pn("comment",""),he("header").hidden=he("setup").hidden=!0,mn.update(De.config),Ks(!0),Lc(!1),Js(!1),ki.max=String(De.duration),ki.value="0",va(ki),pn("ally",pu(De.config.left)),pn("foe",pu(De.config.right));const e=De;We.unlock().then(()=>{if(De!==e||Dn)return;We.play("crowd"),We.play("bell",1,2);const i=Ge.find(r=>["lion","bear","tiger","ember","polar","blackbear"].includes(e.config[r].kind));if(i){const r=e.config[i].kind;We.play("roar",r==="lion"?1:r==="ember"?1.34:r==="tiger"?.91:.74,.66,i==="left"?-.35:.35)}}),pa=-1}function Mx(){if(!De||co)return;const n=De;if(co=!0,Js(!0),Ks(!0),lo)return;ts.unshift({config:n.config,duration:n.duration,winner:n.winner}),ts.length>50&&ts.pop(),Kn.put("scores",ts),We.play("bell",.9,2.3);const t=n.events.filter(e=>["hit","block","dodge"].includes(e.kind)).slice(-3);go(hf(n),`<div class="versusLine"><span>${gn(n.config.left.kind)}<small>${n.config.left.mass} kg</small></span>对阵<span>${gn(n.config.right.kind)}<small>${n.config.right.mass} kg</small></span></div>
    <div class="results"><div><b>${n.duration.toFixed(1)}s</b>对战时长</div><div><b>${n.hits} / ${n.rightHits}</b>命中 左/右</div><div><b>${n.dodges} / ${n.rightDodges}</b>闪避 左/右</div></div>
    ${t.map(e=>'<p class="event"><time>'+e.t.toFixed(1)+"s</time>"+e.text+"</p>").join("")}
    <div class="split"><button class="ghost" id="replay">${Pn("CirclePlay")}观看回放</button><button class="ghost" id="retry">${Pn("RotateCcw")}重新挑战</button></div>
    <button class="primary" id="again">调整体重再战</button>
    <p class="notes">调重再战会保留初始站位与随机种子，方便比较。重新挑战会开始一场全新的遭遇。</p>`,ma),He("again",ma),He("replay",()=>ga(!0,n)),He("retry",()=>{jn.seed=crypto.getRandomValues(new Uint32Array(1))[0],Kn.put("match",jn),ga()})}function Qs(){mn.resize(Ne.low?innerWidth<600?1.22:2.15:innerWidth<600?.94:1.42)}function uf(n){const t=Math.min(.2,(n-xu)/1e3);if(xu=n,De){const e=De;if(!Dn){const s=!lo&&Ne.slow&&e.events.some(a=>a.damage>=22&&ge>a.t-.11&&ge<a.t+.2),o=ge;ge=Math.min(e.duration,ge+t*Zs*(s?.39:1));for(const a of e.events)if(a.t>o&&a.t<=ge){if(a.kind==="hit"||a.kind==="block"){const h=a.kind==="block"?ui(a.from):a.from,l=e.config[h];We.play("impact",ie(l.kind)?1.13:Math.max(.67,1.2-Math.sqrt(l.mass)/47),a.kind==="block"?.52:1,h==="left"?.25:-.25)}a.kind==="fire"&&We.play("roar",1.52,.55)}}const i=mn.render(ge,e,Ne.shake&&!Dn);if(!Dn&&ge-pa>.295){const s=Ge.find(o=>["walk","run","charge"].includes(i[o].action));if(s){const o=Math.sqrt(e.config[s].mass);We.play("step",Math.max(.71,1.25-o/44),.55+o/12,i[s].x*.1)}pa=ge}mu[0].value=i.left.hp,mu[1].value=i.right.hp,gu[0].value=i.left.stamina,gu[1].value=i.right.stamina,ki.value=String(ge),va(ki),pn("clock",String(Math.max(0,Math.ceil(60-ge))).padStart(2,"0")),pn("time",ge.toFixed(1)+" / "+e.duration.toFixed(1)+"s");const r=e.events.filter(s=>s.t<=ge&&ge-s.t<1.18).at(-1);pn("comment",r?.text??(lo&&ge<1?"对战回放":"")),ge>=e.duration&&Mx()}else if(n-Mu>(Ne.low?48:31)){cc&&(mn.update(jn),cc=!1),Mu=n,mn.render(n/1e3,null,!1);const e=he("avatarPreview");be.open&&e&&mn.preview(e,cf)}requestAnimationFrame(uf)}let xu=performance.now(),Mu=-1e3;function vx(){Ms();try{mn=cx(jn)}catch(n){console.error(n),pn("wait","无法启动 3D 场地，请开启浏览器硬件加速后刷新。");return}We.enabled=Ne.sound,Ne.sound||uc(),da=px(jn,{render:()=>{cc=!0},edit:mx,show:go,icons:Ms,flash:hc}),He("gear",gx),He("history",_x),He("audio",()=>{Ne.sound=!Ne.sound,Kn.put("prefs",Ne),uc(),Ne.sound&&We.unlock().then(()=>We.play("bell",1.3,1.45))}),document.fullscreenEnabled||(he("full").hidden=!0),he("history").setAttribute("aria-label","对战记录"),He("full",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>hc("浏览器暂不支持全屏"))}),He("begin",()=>ga()),He("exit",ma),He("rate",xx),He("pause",()=>Js(!Dn)),He("orbit",()=>Lc(!mn.free)),He("hide",()=>Ks(!1)),He("show",()=>Ks(!0)),ki.oninput=()=>{ge=Number(ki.value),pa=ge-.3,De&&ge<De.duration&&(co=!1),va(ki)},window.addEventListener("resize",Qs),document.addEventListener("visibilitychange",()=>{document.hidden&&De&&!Dn&&Js(!0)}),document.addEventListener("keydown",n=>{!De||be.open||n.target instanceof HTMLInputElement||(n.code==="Space"&&(n.preventDefault(),Js(!Dn)),n.code==="Escape"&&(he("playback").hidden?Ks(!0):ma()))}),da(),Qs(),document.fonts.ready.then(Qs),mn.render(0,null,!1),he("wait").hidden=!0,requestAnimationFrame(uf)}vx();
