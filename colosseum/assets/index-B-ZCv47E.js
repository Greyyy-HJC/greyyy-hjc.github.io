(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Te=(n,t,e,i,s,r,o)=>({id:n,name:t,mass:e,shoulder:i,front:s,family:r,trait:o}),pi={lion:Te("lion","非洲雄狮",200,110,1.15,"cat","飞扑压制"),tiger:Te("tiger","东北虎",220,105,1.23,"cat","伏击猛扑"),bear:Te("bear","棕熊",250,110,1.07,"bear","强力掌击"),boar:Te("boar","野猪",90,80,.93,"boar","獠牙冲撞"),wolf:Te("wolf","灰狼",45,80,.83,"canine","游走撕咬"),leopard:Te("leopard","花豹",60,70,.82,"cat","灵活突袭"),jaguar:Te("jaguar","美洲豹",95,76,.91,"cat","重咬压制"),cheetah:Te("cheetah","猎豹",52,83,.87,"cat","高速追击"),cougar:Te("cougar","美洲狮",72,75,.9,"cat","跃击反扑"),snow:Te("snow","雪豹",48,60,.76,"cat","轻跃扑击"),lynx:Te("lynx","欧亚猞猁",24,62,.61,"cat","灵巧闪避"),hyena:Te("hyena","斑鬣狗",62,82,.84,"canine","强颚撕咬"),jackal:Te("jackal","金豺",12,45,.51,"canine","迅捷试探"),blackbear:Te("blackbear","亚洲黑熊",130,89,.95,"bear","站立挥击"),polar:Te("polar","北极熊",450,140,1.34,"bear","重掌压制"),wolverine:Te("wolverine","狼獾",16,41,.55,"mustelid","近身缠斗"),croc:Te("croc","尼罗鳄",350,42,1.85,"reptile","伏地咬合"),muskox:Te("muskox","麝牛",320,135,1.32,"horn","低头冲锋"),ibex:Te("ibex","羱羊",95,90,.91,"horn","顶角冲撞"),elk:Te("elk","马鹿",280,143,1.43,"horn","鹿角突进"),ember:Te("ember","熔角兽",150,100,1.3,"fantasy","烈焰吐息")},Ho={human:{name:"人类",trait:"徒手格斗",profile:{height:175,weight:70,reach:175,sprint:16,training:0}},flare:{name:"烈阳战士",trait:"能量爆发",profile:{height:185,weight:95,reach:192,sprint:10,training:3}},titan:{name:"苍岭巨人",trait:"高大敏捷",profile:{height:300,weight:230,reach:324,sprint:12,training:2}}},re=n=>Object.hasOwn(Ho,n),Ze=n=>re(n)?Ho[n].name:pi[n].name,yh=n=>re(n)?Ho[n].trait:pi[n].trait,Aa=n=>n==="flare"||n==="titan"||n==="ember",Ne=["left","right"],on=n=>n==="left"?"right":"left",Po=n=>re(n)?Ho[n].profile.weight:pi[n].mass,ci=(n,t)=>{const e=t?.weight??Po(n);return{kind:n,mass:e,profile:{...t??Ho[re(n)?n:"human"].profile,weight:e}}};function $a(n,t){const e=pi[n];t=Number.isFinite(t)?Math.min(500,Math.max(5,t)):e.mass;const i=Math.cbrt(t/e.mass);return{...e,mass:t,shoulder:e.shoulder*i,front:e.front*i,scale:i,strength:i**2,speed:Math.sqrt(i)}}const Es=n=>n==="left"?"左方":"右方",Ra=n=>String(Math.round(n*10)/10),Yi=n=>"./faces/"+n+".png",Ti=n=>document.getElementById(n),$o=n=>Ti(n),Zn=n=>Ti(n),Ge=n=>'<i data-icon="'+n+'"></i>';function ja(n){n.style.setProperty("--amount",100*(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))+"%")}const bn={get(n,t){try{return JSON.parse(sessionStorage.getItem("arena.v2."+n)||"null")??t}catch{return t}},put(n,t){try{sessionStorage.setItem("arena.v2."+n,JSON.stringify(t))}catch{}}},yr=bn.get("profiles",{left:{},right:{}}),gf=Object.keys(pi).filter(n=>n!=="ember"),nd=["human","flare","titan","ember",...gf],pr=n=>re(n.kind)?25:5,id=n=>re(n.kind)?n.profile.height+" cm":"肩高 "+Ra($a(n.kind,n.mass).shoulder)+" cm",sd=(n,t)=>n.kind==="human"&&t==="left"?"我的分身":Ze(n.kind);function po(n,t){n.mass=Math.max(pr(n),Math.min(500,Math.round(t*10)/10)),n.profile.weight=n.mass}function _f(n,t,e){yr[n][t]={...e},bn.put("profiles",yr)}function rd(){const n={left:ci("human"),right:ci("lion"),seed:42};try{const t=JSON.parse(sessionStorage.getItem("arena.v1.match")??"null");t&&Object.hasOwn(pi,t.species)&&Number.isFinite(t.human?.weight)&&(n.left=ci("human",t.human),n.right=ci(t.species),po(n.right,t.mass),n.seed=t.seed,yr.left.human||_f("left","human",n.left.profile))}catch{}return bn.get("match",n)}function od(n,{render:t,edit:e,show:i,icons:s,flash:r}){function o(c,f){n[c].kind!==f&&(n[c]=ci(f,re(f)?yr[c][f]:void 0)),l()}function a(c){const f=n[c],m=p=>`<button type="button" class="candidate" data-kind="${p}" data-category="${Aa(p)?"fantasy":re(p)?"people":"animals"}" aria-pressed="${f.kind===p}" aria-label="${Ze(p)}，${yh(p)}，${Po(p)} 公斤">
      <img src="${Yi(p)}" alt=""><strong>${Ze(p)}</strong><small>${yh(p)}</small>
    </button>`,h=(p,u)=>`<section class="rosterGroup"><h3>${p}</h3><div class="rosterGrid">${u.map(m).join("")}</div></section>`;i("选择"+Es(c)+"角色",`<div class="catalog">
      <div class="filters">${["全部 24","猛兽 20","人形 3","幻想 3"].map((p,u)=>'<button data-filter="'+u+'" aria-pressed="'+(u===0)+'">'+p+"</button>").join("")}</div>
      <div class="scrollList">
        ${h("人类与原创幻想角色",["human","flare","titan","ember"])}
        ${h("现实猛兽",gf)}
      </div></div>`);const d=Ti("dialog"),g=[()=>!0,p=>!re(p)&&!Aa(p),re,Aa],v=[...d.querySelectorAll(".candidate")];for(const p of v)p.onclick=()=>{const u=p.dataset.kind;d.close(),o(c,u),re(u)&&r("点击场上姓名牌，编辑身体数据")};for(const p of d.querySelectorAll("[data-filter]"))p.onclick=()=>{const u=Number(p.dataset.filter);d.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===p))),v.forEach(b=>b.hidden=!g[u](b.dataset.kind)),d.querySelectorAll(".rosterGroup").forEach(b=>{b.hidden=!b.querySelector(".candidate:not([hidden])");const M=b.querySelector("h3");b===d.querySelector(".rosterGroup")&&(M.textContent=["人类与原创幻想角色","","人形角色","原创幻想角色"][u])}),d.querySelector(".scrollList").scrollTop=0}}function l(c){let f=!1;for(const m of Ne){const h=n[m],d=m==="left",g=sd(h,m),v=$o("mass-"+m),p=$o("scale-"+m),u=id(h)+" · "+Ra(h.mass)+" kg";Ti(d?"mySize":"theirSize").textContent=u;const b=Zn(d?"myself":"opponent");b.title=re(h.kind)?"编辑身体数据":"更换角色",b.setAttribute("aria-label",Es(m)+g+"，"+u+"，"+b.title),Ti("card-name-"+m).textContent=Ze(h.kind);const M=Ti("face-"+m);M.dataset.kind!==h.kind&&(Ti(d?"me":"name").innerHTML=g+Ge(re(h.kind)?"pencil":"layout-grid"),M.src=Yi(h.kind),M.dataset.kind=h.kind,f=!0),Ti("pick-"+m).setAttribute("aria-label",Es(m)+"更换角色，当前为"+g),c!==m&&(v.value=Ra(h.mass)),v.classList.toggle("decimal",v.value.length>3),v.min=p.min=String(pr(h)),p.value=String(h.mass),ja(p),p.setAttribute("aria-valuetext",h.mass+" 千克"),Zn("minus-"+m).disabled=h.mass<=pr(h),Zn("plus-"+m).disabled=h.mass>=500}f&&s(),t(),bn.put("match",n)}for(const c of Ne){const f=Es(c);Ti(c+"-panel").innerHTML=`<button id="pick-${c}" class="change">
      <img id="face-${c}" alt=""><span><strong id="card-name-${c}"></strong><small>${Ge("layout-grid")}换角色</small></span>
    </button>
    <div class="weightControl">
      <div class="stepper"><button id="minus-${c}" aria-label="${f}减少一公斤">${Ge("minus")}</button><label class="readout"><input id="mass-${c}" aria-label="${f}体重（公斤）" type="number" inputmode="decimal" min="5" max="500" step=".1"><span>kg</span></label><button id="plus-${c}" aria-label="${f}增加一公斤">${Ge("plus")}</button></div>
      <input type="range" class="massRange" id="scale-${c}" min="5" max="500" step="1" aria-label="滑动调整${f}体重">
    </div>`,Zn("pick-"+c).onclick=()=>a(c),Zn(c==="left"?"myself":"opponent").onclick=()=>re(n[c].kind)?e(c):a(c);const m=$o("mass-"+c),h=$o("scale-"+c),d=(g,v=!1)=>{po(n[c],g),l(v?c:void 0)};h.oninput=()=>d(h.valueAsNumber),m.oninput=()=>{const g=m.valueAsNumber;g>=pr(n[c])&&g<=500&&d(g,!0)},m.onblur=m.onchange=()=>d(Number.isFinite(m.valueAsNumber)?m.valueAsNumber:n[c].mass),m.onfocus=()=>m.select(),m.onkeydown=g=>{g.key==="Enter"&&m.blur()};for(const[g,v]of[["minus",-1],["plus",1]]){const p=Zn(g+"-"+c);let u=0,b=!1;const M=()=>clearTimeout(u);p.onpointerdown=x=>{if(x.button!==0)return;b=!1,p.setPointerCapture(x.pointerId);const _=()=>{p.disabled||(b=!0,d(n[c].mass+v),u=window.setTimeout(_,90))};u=window.setTimeout(_,410)},p.onpointerup=p.onpointercancel=p.onlostpointercapture=M,p.onclick=x=>{(!b||x.detail===0)&&d(n[c].mass+v),b=!1},p.oncontextmenu=x=>x.preventDefault()}}return Zn("equal").onclick=()=>{const c=Math.max(n.left.mass,pr(n.right));for(const f of Ne)po(n[f],c);l(),r("双方均为 "+Ra(c)+" kg")},Zn("reset").onclick=()=>{for(const c of Ne){const f=n[c].kind;po(n[c],re(f)&&yr[c][f]?.weight||Po(f))}l()},Zn("random").onclick=()=>{for(const c of Ne){const f=pr(n[c]);po(n[c],f+Math.floor(Math.random()*(501-f)))}l()},Zn("shuffle").onclick=()=>{const c=nd.slice();for(const f of Ne){const[m]=c.splice(Math.floor(Math.random()*c.length),1);n[f]=ci(m,re(m)?yr[f][m]:void 0)}l()},l}const Mn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),jr=n=>{const t=Mn(n);return t*t*(3-2*t)},Cn=60,Gs=60*Cn,ad=Math.round(.95*Cn),we=(n,t,e,i,s)=>({power:n,resilience:t,pace:e,agility:i,tempo:s}),cd={lion:we(25.5,1.32,5.7,.16,1.31),tiger:we(26.5,1.33,5.8,.16,1.33),bear:we(27.5,1.49,4.3,.08,1.13),boar:we(22,1.19,4.8,.07,1.03),wolf:we(20,1.02,5.6,.16,1.21),leopard:we(23,1.1,5.8,.21,1.34),jaguar:we(26,1.26,5.6,.15,1.25),cheetah:we(18,.94,7.2,.23,1.4),cougar:we(23,1.1,5.7,.19,1.27),snow:we(22,1.09,5.4,.22,1.29),lynx:we(19,.98,5.2,.25,1.28),hyena:we(23,1.18,5.3,.12,1.15),jackal:we(17,.92,4.8,.19,1.22),blackbear:we(25,1.35,4.5,.1,1.15),polar:we(28,1.51,4.4,.07,1.12),wolverine:we(23,1.28,4.1,.13,1.14),croc:we(29,1.43,3.3,.03,.88),muskox:we(23,1.34,4.3,.05,.98),ibex:we(19,1.08,4.9,.17,1.14),elk:we(21,1.12,5.4,.1,1.07),ember:we(27,1.24,5.1,.14,1.22)},Ca={punch:{name:"直拳",time:.55,power:.88,cost:10},kick:{name:"踢击",time:.78,power:1.18,cost:16},bite:{name:"撕咬",time:.58,power:.92,cost:11},swipe:{name:"爪击",time:.74,power:1,cost:13},pounce:{name:"飞扑",time:.95,power:1.21,cost:20},charge:{name:"冲撞",time:.91,power:1.26,cost:21},fire:{name:"喷焰",time:1.12,power:1.09,cost:18}};function ld(n,t,e){let i=(n|0)^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822507);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function bh(n){const t=Number.isFinite(n.mass)?Mn(n.mass,re(n.kind)?25:5,500):Po(n.kind);return{kind:n.kind,mass:t,profile:{...n.profile,weight:t}}}function Eh(n){const{kind:t,mass:e,profile:i}=n;if(!re(t)){const v=$a(t,e),p=cd[t];return{kind:t,mass:e,family:v.family,scale:v.scale,height:v.shoulder/100,front:v.front,width:v.shoulder*.0025,punch:0,kick:0,vitality:p.resilience*(e/70)**.68,power:p.power*(Po(t)/70)**(2/3)*v.strength,speed:p.pace*v.speed,tempo:p.tempo/v.speed**.25,duration:Mn(v.speed,.58,1.55),evasion:p.agility/v.speed**.25,guard:0,coverage:0,recovery:6}}const s=t==="flare",r=t==="titan",o=i.height/175,a=Mn(16/i.sprint,.55,1.55),l=90*o**2*(1+.035*i.training),c=Math.max(0,e/l-1),f=1/(1+.53*c),m=Math.min(e,l)*(1+.1*Math.min(1,c)),h=(m/70)**(2/3),d=i.training,g=Mn(i.reach/175,.65,1.6);return{kind:t,mass:e,family:"humanoid",height:i.height/100,scale:o,front:.17*o,width:.18*o,punch:i.reach*.005,kick:i.height*.0058,vitality:(m/70)**.59*(1+.012*d)*(r?1.57:s?1.28:1),power:14*h*a**.15*(1+.029*d)*Math.sqrt(f)*(s?2.2:r?1.82:1),speed:3.55*a*f*(s?1.36:r?1.18:1),tempo:(.89+.021*d)*a**.19*g**.21*f**.62*(s?1.33:r?1.2:1),duration:Mn((s?.78:r?.92:1)/Math.sqrt(a*f),.65,1.65),evasion:(.115+d*.012+(s?.09:r?.045:0))*a**.45*f,guard:.15+d*.028,coverage:.5+d*.041,recovery:(5.2+d*.43)*f}}function Th(n,t,e,i,s){switch(n.family){case"humanoid":return t.height<.42*n.height||s<.4?"kick":"punch";case"cat":return e>1.1||e>.5&&s<.24?"pounce":s<(n.kind==="jaguar"?.76:.46)?"bite":"swipe";case"canine":return e>1.05&&s<.6?"pounce":"bite";case"bear":return s<.76?"swipe":"bite";case"boar":return e>.55||s<.66?"charge":"bite";case"horn":return"charge";case"mustelid":return s<.66?"bite":"swipe";case"reptile":return"bite";case"fantasy":return i%3===0?"fire":s<.62?"charge":"swipe"}}function hd(n,t,e){return e?{name:"烈阳突击",power:1.38}:t==="bite"&&["jaguar","hyena","croc"].includes(n.kind)?{name:"强颚咬合",power:1.22}:t==="swipe"&&n.family==="bear"?{name:"重掌",power:1.13}:t==="charge"&&n.family==="horn"?{name:"顶角冲锋",power:1.04}:t==="charge"&&n.family==="boar"?{name:"獠牙冲撞",power:1.05}:n.kind==="titan"?{name:t==="kick"?"裂地踢":"巨拳",power:1.1}:{name:Ca[t].name,power:1}}function ic(n,t){if(t==="punch")return n.punch;if(t==="kick")return n.kick;const e=t==="fire"?2.65:t==="pounce"||t==="swipe"?.3:.12;return n.front+e*n.scale}function wh(n){return{x:n,z:0,yaw:n<0?Math.PI/2:-Math.PI/2,hp:100,stamina:100,phase:0,action:"idle"}}function sc(n,t){const e=t.x-n.x,i=t.z-n.z,s=Math.hypot(e,i);return{x:e/(s||1),z:i/(s||1),d:s}}function jo(n,t,e,i,s=0){n.x=t.x+e.x*i-e.z*s,n.z=t.z+e.z*i+e.x*s}function Qe(n,t,e){n.action=t,n.phase=Mn(e)}function rc(n,t){const e=Math.atan2(t.x-n.x,t.z-n.z);n.yaw+=Math.atan2(Math.sin(e-n.yaw),Math.cos(e-n.yaw))}function Ah(n){const t=n.profile;return[n.kind,n.mass,...re(n.kind)?[t.height,t.reach,t.sprint,t.training]:[]].join("/")}function Vo(n){const t={left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"},e={...n,left:bh(n.left),right:bh(n.right),tactics:t},i={left:Eh(e.left),right:Eh(e.right)},s=Ah(e.left)+t.left<=Ah(e.right)+t.right?"left":"right",r=on(s),o=[s,r],a=i.left.front+i.right.front,l=Math.max(3.35,a/2+.65),c={left:wh(-l),right:wh(l)},f=[],m=[],h={left:{hits:0,dodges:0,attacks:0},right:{hits:0,dodges:0,attacks:0}},d=w=>(e.left.kind===e.right.kind?w==="left"?"左侧":"右侧":"")+Ze(e[w].kind);function g(w,C,E,T=0,P=!1){m.push({t:f.length/Cn,kind:w,from:C,text:E,damage:T,...P?{counter:!0}:{}})}function v(){for(const w of o){const C=c[w],E=Math.hypot(C.x,C.z),T=9.55-i[w].front;if(E>T){const P=C.x*(T/E-1),N=C.z*(T/E-1);c.left.x+=P,c.left.z+=N,c.right.x+=P,c.right.z+=N}}f.push({left:{...c.left},right:{...c.right}})}function p(){for(const w of Ne){const C=c[w],E=C.action==="idle"?1.65:C.action==="walk"?1.28:C.action==="run"||C.action==="guard"?.35:C.action==="hit"?.6:C.phase>.75?.3:0;C.stamina=Math.min(100,C.stamina+i[w].recovery*E/Cn)}v()}for(let w=0;w<=Cn;w++)Qe(c.left,"idle",w/Cn),Qe(c.right,"idle",w/Cn),v();let u,b=0,M,x="draw";t:for(let w=0;f.length<Gs;w++){const C=qt=>ld(e.seed,w,qt),E=qt=>{const ne=c[qt].stamina,ge=t[qt],Ke=ge==="pressure"?1.27:ge==="counter"?.87:1,Un=ne<10?.16:.48+.52*Math.min(1,ne/55);return i[qt].tempo*Un*Ke*(u===qt?.88**b*.66**Math.max(0,b-2):1)},T=E(s),P=M?.side??(C(0)<T/(T+E(r))?s:r),N=on(P),z=sc(c.left,c.right).d-a,U=(qt,ne)=>Th(i[qt],i[on(qt)],z,h[qt].attacks,C(ne)),W=M?.move??U(P,1),K=U(N,10),B=(qt,ne)=>{const ge=i[qt],Ke=ne==="pounce"||ne==="charge"?1.65*ge.scale:.31,Un=Math.max(0,z-(ic(ge,ne)-ge.front)-Ke);return .6*Ca[ne].time*ge.duration+Un/ge.speed},q=!M&&c[N].stamina>18&&z<1.65&&C(9)<(t[N]==="pressure"?.38:t[N]==="counter"?.07:.19),ot=q&&B(N,K)+.095<B(P,W),Q=ot?N:P,O=on(Q),rt=ot?W:K;b=Q===u?b+1:1,u=Q;const ut=c[Q],ct=c[O],dt=i[Q],F=i[O],H=sc(ut,ct),it=h[Q].attacks++,mt=!M&&t[Q]==="pressure"&&ut.stamina>15,ht=ot?K:W,Lt=Ca[ht],Ft=!M&&dt.kind==="flare"&&it%3===0&&ut.stamina>=20,D=hd(dt,ht,Ft),Nt=ht==="pounce"||ht==="charge"||Ft,L=ic(dt,ht)+F.front,V=ht==="fire"?Math.min(L-.1,H.d):L-Math.min(.11,(L-a)*.38),I=Ft?2.2:Nt?1.65*dt.scale:ht==="fire"?0:.31,Z=H.d-Mn(H.d,V,V+I),G=t[O]==="counter"&&ct.stamina>12,$=dt.speed+F.speed*(G?.13:.38),vt=!M&&ut.stamina<(t[Q]==="pressure"?10:18)?.52+C(2)*.32:M?.045:mt?.09+C(2)*.11:.14+C(2)*.25,R=Math.max(vt,Math.abs(Z)/$),S=Math.ceil(R*Cn),X={...ut},et={...ct},at=dt.speed/$,tt=dt.family==="cat"||dt.family==="canine",Tt=Mn((tt?.54:.28)+(G?.17:0)+Z*.08,.12,.94),gt=(C(3)<.5?-1:1)*(.48+.52*C(8))*Math.min(Tt,R*Math.min(dt.speed,F.speed)*.54)*(mt||M||ht==="charge"?.34:1);for(let qt=1;qt<=S;qt++){if(f.length>=Gs)break t;const ne=qt/S;jo(ut,X,H,Z*at*ne,gt*jr(ne)),jo(ct,et,H,-Z*(1-at)*ne,-gt*jr(ne)),M?Qe(ut,ht,M.windupPhase):Qe(ut,Z>.75?"run":"walk",ne),Qe(ct,Z>3.25?"run":"walk",ne),rc(ut,ct),rc(ct,ut),p()}if(f.length>=Gs)break;const wt={...ut},Dt={...ct},ft=sc(ut,ct),Et=Mn(1-ut.stamina/36),Ct=Lt.time*dt.duration*(Ft?.86:1)*(1+.42*Et),bt=Math.max(15,Math.round(Ct*Cn/5)*5),Mt=bt*3/5,zt=Math.min(Math.round((M?.windupPhase??0)*bt),Mt-6),k=!!M&&f.length+Mt-zt-1<=M.deadline;M=void 0;const _t=(k?.44:q?.38:G?1.22:1)*Mn(ct.stamina/32,.12,1),yt=Mn(F.evasion+(Ct-.76)*.11,.02,.45)*_t,Pt=C(4),pt=ct.stamina>=9&&Pt<yt,lt=!pt&&F.guard>0&&ct.stamina>=5&&ht!=="fire"&&Pt<yt+F.guard*_t,It=(C(5)<.5?-1:1)*Math.min(F.speed*Ct*.55,1.15*F.scale),Wt=1-.39*Et;ut.stamina=Math.max(0,ut.stamina-Lt.cost-(Ft?12:mt?1:0)),ct.stamina=Math.max(0,ct.stamina-(pt?12:lt?7:q?2:0));let ee=!1,jt=0,qe=!1;for(let qt=zt+1;qt<=bt;qt++){if(f.length>=Gs)break t;const ne=qt/bt,ge=(qt-zt)/(Mt-zt),Ke=jr((ge-.15)/.85),Un=pt?jr((ge-.08)/.92):0,Xo=jr((ne-.6)/.4);if(jo(ut,wt,ft,Math.max(0,ft.d-V)*Ke),jo(ct,Dt,ft,.18*Un+jt*Xo,It*Un),Qe(ut,ht,ne),pt||lt?Qe(ct,pt?"dodge":"guard",ne):q&&qt<Mt?Qe(ct,rt,.32*ge):Qe(ct,"idle",ne),rc(ct,ut),ht==="fire"&&qt===bt*2/5&&g("fire",Q,d(Q)+"喷出烈焰"),qt===Mt){const Pi=ct.x-ut.x,ks=ct.z-ut.z,Di=Pi*ft.x+ks*ft.z,qr=Math.abs(Pi*ft.z-ks*ft.x),qo=F.width+(ht==="fire"?.48:ht==="swipe"?.37:.17);if(ee=Di>=0&&Math.hypot(Di,qr)<=L+1e-6&&qr<=qo,!ee)h[O].dodges++,g("dodge",O,d(O)+"避开"+D.name);else{const ss=ht==="bite"||ht==="swipe"||dt.family==="horn"||dt.family==="boar",Bs=dt.mass/F.mass,zs=lt?F.coverage*(ss?.51:1)/Math.max(1,Math.sqrt(Bs)):0,Yr=dt.power*D.power*Lt.power*Wt*(.86+.28*C(6)),Hs=Math.min(ct.hp,Math.max(1,Math.round(Yr*(1-zs)/F.vitality)));if(ct.hp-=Hs,lt?g("block",O,d(O)+"格挡了"+D.name,Hs):(h[Q].hits++,g("hit",Q,d(Q)+(k?"反击，":"的")+D.name+"命中",Hs,k)),jt=.36*Math.sqrt(Bs),Nt){const Yo=Math.min(9,Mt-zt),A=f[f.length-Yo],Y=A[O].x-A[Q].x,nt=A[O].z-A[Q].z,st=Math.max(0,Y*ft.x+nt*ft.z-Di)*Cn/Yo;jt+=.32*st*dt.mass/(dt.mass+F.mass)}jt=Mn(jt*(1-zs),.09,1.75),qe=ct.hp===0||!lt&&Hs>29&&C(7)<.24,qe&&g("fall",O,d(O)+(ct.hp===0?"倒地":"失去平衡")),ct.hp||(x=Q)}if((!ee||lt)&&!qe&&ct.stamina>18&&!k){const ss=Th(F,dt,0,h[O].attacks,C(11)),Bs=ic(F,ss)+dt.front,zs=Math.hypot(Pi,ks)+jt<=Bs+.62*F.speed,Yr=(G?.78:t[O]==="pressure"?.34:.47)+(Nt?.12:0);zs&&C(12)<Yr&&ss!=="fire"&&(M={side:O,move:ss,deadline:f.length+ad,windupPhase:0})}}ee&&qt>=Mt&&(qe?Qe(ct,"fall",(qt-Mt)/32):lt||Qe(ct,"hit",(ne-.6)/.4)),M&&qt>Mt+5&&(M.windupPhase=Math.min(.23,(qt-Mt-5)/(Cn*Ca[M.move].time*F.duration)),Qe(ct,M.move,M.windupPhase)),p()}if(qe){const qt=bt-Mt;for(let ne=qt+1;ne<=(ct.hp===0?32:58);ne++){if(f.length>=Gs)break t;Qe(ut,"idle",ne/60),Qe(ct,"fall",ne<32?ne/32:(58-ne)/26),p()}}if(x!=="draw")break}g("finish",x==="draw"?s:x,x==="draw"?"双方战平":d(x)+"获胜");for(let w=0;w<=54&&f.length<=Gs;w++){for(const C of[c.left,c.right])Qe(C,C.hp===0?"down":"idle",C.hp===0?1:w/54);v()}const{hits:_,dodges:y}=h.left;return{config:e,frames:f,events:m,duration:(f.length-1)/Cn,winner:x,hits:_,dodges:y,rightHits:h.right.hits,rightDodges:h.right.dodges}}const In={adaptive:{name:"应变",icon:"compass",tip:"随距离和体力调整出手节奏。"},pressure:{name:"猛攻",icon:"flame",tip:"更主动地抢攻，连打会加快体力消耗。"},counter:{name:"反击",icon:"shield",tip:"等待破绽，闪开攻击后更容易反击。"}},$i={sunset:{name:"落日沙场",icon:"sunset"},moon:{name:"月夜星城",icon:"moon"},snow:{name:"雪山古堡",icon:"snowflake"}},Pa=Object.keys($i),ud=Object.keys(In),li=(n,t)=>n.tactics?.[t]??"adaptive",Kc=[{name:"徒手试炼",hero:"human",stages:[["wolf",40,"pressure"],["boar",41,"adaptive"],["lion",34,"counter"]]},{name:"猛兽之王",hero:"tiger",stages:[["hyena",185,"pressure"],["lion",220,"counter"],["bear",220,"adaptive"]]},{name:"传说之战",hero:"flare",stages:[["polar",130,"counter"],["ember",173,"pressure"],["titan",110,"adaptive"]]}];function Rh({league:n,stage:t,tactic:e},i){const s=Kc[n],[r,o,a]=s.stages[t],l=ci(s.hero),c=ci(r);return c.mass=c.profile.weight=o,{left:l,right:c,seed:i,tactics:{left:e,right:a},venue:Pa[t]}}const Jc=()=>crypto.getRandomValues(new Uint32Array(1))[0];function fd(n){return n.events.filter(t=>t.kind==="hit"||t.kind==="block"||t.kind==="dodge").slice(-3)}async function dd(n,t,e){if(re(n.right.kind))return;const i=structuredClone(n);let s=performance.now();async function r(m,h,d){i.right.mass=i.right.profile.weight=m;let g=0,v=0;for(let p=0;p<h;p++){if(!t())return;i.seed=d+p;const u=Vo(i);u.winner==="left"&&g++,u.winner==="draw"&&v++,performance.now()-s>11&&(await new Promise(b=>requestAnimationFrame(()=>b())),s=performance.now())}return{wins:g,draws:v,rate:(g+v/2)/h}}let o=5,a=500,l=o,c=1/0;for(let m=0;m<10&&o<=a;m++){const h=Math.round((o+a)/2),d=await r(h,48,5177);if(!d)return;const g=Math.abs(d.rate-.5);(g<c||g===c&&(d.rate>.5?h>l:h<l))&&(c=g,l=h),d.rate>.5?o=h+1:a=h-1,e((m+1)*9)}const f=await r(l,120,8643);if(f&&t())return{kg:l,...f}}const xn=n=>document.getElementById(n),mi=n=>xn(n),mo=()=>xn("dialog"),Ch=(n,t)=>`<div class="planSet" data-side="${n}">${ud.map(e=>`<button data-plan="${e}" aria-pressed="${e===t}">${Ge(In[e].icon)}${In[e].name}</button>`).join("")}</div><p class="tip" id="tip-${n}">${In[t].tip}</p>`;function Ph(n){mo().querySelectorAll("[data-plan]").forEach(t=>t.onclick=()=>{const e=t.parentElement,i=e.dataset.side,s=t.dataset.plan;e.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",String(t===r))),xn("tip-"+i).textContent=In[s].tip,n(i,s)})}function pd(n,t,e,i,s){const r=bn.get("wins",[0,0,0]);let o;function a(){const d=n.venue??"sunset";xn("venue").innerHTML=Ge($i[d].icon)+$i[d].name+Ge("chevron-right"),xn("venue").setAttribute("aria-label",$i[d].name+"，切换场地"),xn("planDot").hidden=Ne.every(g=>li(n,g)==="adaptive"),i()}function l(){n.venue=Pa[(Pa.indexOf(n.venue??"sunset")+1)%Pa.length],a(),e()}function c(){const d=structuredClone(n),g=d.tactics={left:li(n,"left"),right:li(n,"right")},v=b=>`<h3 class="planTitle"><img src="${Yi(n[b].kind)}" alt="">${Es(b)} · ${Ze(n[b].kind)}<small>${n[b].mass} kg</small></h3>${Ch(b,g[b])}`;t("对战战术",Ne.map(v).join("")+(re(n.right.kind)?'<p class="notes">把右方换成猛兽，即可试算双方实力接近时的体重。</p>':`<button id="balance" class="ghost">${Ge("scale")}寻找均势体重</button><p id="estimate" class="notes">固定左方体重和双方战术，通过多场模拟试算右方体重。</p>`)+'<button class="primary" id="savePlan">应用战术</button>');let p=0;const u=()=>{p++,d.right.mass=n.right.mass,xn("balance")&&(mi("balance").disabled=!1,xn("estimate").textContent="战术已调整，可重新试算。",xn("savePlan").textContent="应用战术")};Ph((b,M)=>{g[b]=M,u()}),xn("balance")&&(mi("balance").onclick=async()=>{const b=++p,M=xn("estimate"),x=()=>p===b&&mo().open&&M===xn("estimate");mi("balance").disabled=!0,M.textContent="正在模拟对决…";const _=await dd(d,x,T=>{x()&&(M.textContent="正在模拟对决… "+T+"%")});if(!_||!x())return;const{kg:y,wins:w,draws:C,rate:E}=_;d.right.mass=y,M.textContent=`右方 ${y} kg，另测 120 场，左胜 ${w}、右胜 ${120-w-C}、平局 ${C}。${Math.abs(E-.5)>.15?"在可选范围内仍有明显差距。":"仅供游戏内比较。"}`,xn("savePlan").textContent="应用战术和体重"}),mi("savePlan").onclick=()=>{n.tactics=g,n.right.mass=n.right.profile.weight=d.right.mass,mo().close(),a(),e()}}function f(){t("三关挑战赛",'<p class="notes">选择一条路线，用固定阵容连续闯三关。战胜对手即可解锁下一关，失利后可换战术重试。</p>'+Kc.map((d,g)=>`<button class="series" data-league="${g}"><img src="${Yi(d.hero)}" alt=""><span><strong>${d.name}</strong><small>${Ze(d.hero)}出战 · ${r[g]===3?"已通关":r[g]+" / 3"}</small></span><span class="rivals">${d.stages.map(([v],p)=>`<img class="${p<r[g]?"won":""}" src="${Yi(v)}" alt="${Ze(v)}">`).join("")}</span>${Ge("chevron-right")}</button>`).join("")+'<p class="notes">闯关进度保留在本次会话中，自由对决的配置会保留。</p>'),mo().querySelectorAll(".series").forEach(d=>d.onclick=()=>{const g=Number(d.dataset.league);m({league:g,stage:Math.min(r[g],2),tactic:li(n,"left")})})}function m(d){const{league:g,stage:v,tactic:p}=d,u=Kc[g],b=Rh(d,Jc()),M=x=>`<span><img src="${Yi(b[x].kind)}" alt=""><b>${Ze(b[x].kind)}</b><small>${b[x].mass} kg</small></span>`;t(u.name,`<div class="planSet stages">${u.stages.map((x,_)=>`<button data-stage="${_}" aria-pressed="${_===v}" ${_>r[g]?"disabled":""}>${_<r[g]?"✓ ":""}第 ${_+1} 关</button>`).join("")}</div>
      <div class="duelCard">${M("left")}<b>VS</b>${M("right")}</div>
      <p class="arenaName">${$i[b.venue].name} · 对手战术「${In[b.tactics.right].name}」</p>
      <h3 class="planTitle">你的战术</h3>${Ch("left",p)}
      <button class="primary" id="trialStart">开始挑战</button><button id="backSeries">返回挑战列表</button>`),Ph((x,_)=>d.tactic=_),mo().querySelectorAll("[data-stage]").forEach(x=>x.onclick=()=>m({...d,stage:Number(x.dataset.stage)})),mi("backSeries").onclick=f,mi("trialStart").onclick=()=>{o={...d},s(Rh(d,b.seed))}}function h(d){if(!o)return;const{league:g,stage:v}=o,p=d.winner==="left";return p&&(r[g]=Math.max(r[g],v+1),bn.put("wins",r)),{title:p?v===2?"挑战赛通关":"第 "+(v+1)+" 关获胜":d.winner==="draw"?"本关战平":"挑战未通过",next:p?v===2?"返回挑战列表":"挑战下一关":"调整战术再战",action:()=>{p&&v===2?f():m({...o,stage:p?v+1:v})}}}return mi("venue").onclick=l,mi("challenge").onclick=f,mi("strategy").onclick=c,a(),{finished:h,clear:()=>{o=void 0},get entry(){return o}}}const md={crowd:[1.9,4.55,1.19],roar:[6.7,2.65,.48],step:[11.64,.66,.11],impact:[11.02,.57,.52],bell:[13.38,2.57,2.25],swish:[.115,.62,2.38],punch:[1.436,.54,1.36],slam:[3.165,.79,1.46],guard:[5.065,.52,1.05],cheer:[5.785,2.83,.55]};class gd{enabled=!0;ctx;buffers=[];loading;crowd;playing=new Set;async unlock(){if(!(!this.enabled||!window.AudioContext))try{const t=this.ctx??=new AudioContext;await t.resume(),this.loading??=Promise.all(["arena","impacts"].map(async(e,i)=>{if(this.buffers[i])return;const s=await fetch("./"+e+".wav");this.buffers[i]=await t.decodeAudioData(await s.arrayBuffer())})).then(()=>{}),await this.loading}catch{this.loading=void 0}}toggle(t){this.enabled=t,t?this.unlock():(this.stop(),this.ctx?.suspend())}play(t,e=1,i=1,s=0){const r=this.buffers[["swish","punch","slam","guard","cheer"].includes(t)?1:0];if(!this.enabled||!this.ctx||!r)return;const o=this.ctx,a=o.createBufferSource(),l=o.createGain(),c=o.createStereoPanner(),[f,m,h]=md[t];a.buffer=r,a.playbackRate.value=e;const d=h*i;l.gain.value=d,c.pan.value=Math.max(-1,Math.min(1,s)),a.connect(l).connect(c).connect(o.destination),this.playing.add(a),a.onended=()=>this.playing.delete(a),t==="crowd"?(this.crowd?.stop(),a.loop=!0,a.loopStart=f,a.loopEnd=f+m,this.crowd=a,a.start(0,f)):(l.gain.setValueAtTime(0,o.currentTime),l.gain.linearRampToValueAtTime(d,o.currentTime+.004),l.gain.setValueAtTime(d,o.currentTime+m/e*.71),l.gain.linearRampToValueAtTime(0,o.currentTime+m/e),a.start(0,f,m))}stop(){for(const t of this.playing)t.stop();this.playing.clear(),this.crowd=void 0}}const Pe=new gd,oc=n=>document.getElementById(n),Dh=(n,t,e)=>Math.max(t,Math.min(e,n));function _d(n,t){const e=oc("bout"),i=oc("comment"),s=h=>oc("impact-"+h),r=n.events.filter(h=>h.kind==="hit"||h.kind==="block"||h.kind==="dodge").reverse(),o=Array.from(document.querySelectorAll("#bars>div")),a=t?"挑战赛 · 第 "+(t.stage+1)+" 关":$i[n.config.venue??"sunset"].name;e.textContent=a;for(const h of Ne)s(h).hidden=!0;const l=n.events.find(h=>h.kind==="finish"),c=n.events.flatMap(h=>{const d=h.kind==="hit"?h.from:on(h.from),g=n.frames[Math.min(n.frames.length-1,Math.round(h.t*60))][d],v=["kick","punch","pounce","swipe","charge"].includes(g.action);return(h.kind==="hit"||h.kind==="block"||h.kind==="dodge")&&v?[{t:h.t-.24,side:d}]:[]});function f(h,d){for(const g of c)g.t>h&&g.t<=d&&Pe.play("swish",1.22-Math.min(.47,n.config[g.side].mass/540),.65,g.side==="left"?-.26:.26);for(const g of n.events)if(g.t>h&&g.t<=d){if(g.kind==="hit"||g.kind==="block"){const v=g.kind==="block"?on(g.from):g.from,p=n.config[v],u=re(p.kind)?1.11:Math.max(.71,1.22-Math.sqrt(p.mass)/44),b=g.kind==="block"?"guard":g.damage>29?"slam":"punch";Pe.play(b,u,g.kind==="block"?.6:Math.min(1.12,.57+g.damage/57),v==="left"?.28:-.28),(g.counter||g.damage>31)&&Pe.play("impact",u*.8,.47)}g.kind==="fire"&&Pe.play("roar",1.52,.55),g.kind==="fall"&&Pe.play("cheer",1,.82),g.kind==="dodge"&&Pe.play("swish",1.44,.85)}for(const g of n.events)g.kind==="fall"&&g.t+.4>h&&g.t+.4<=d&&Pe.play("slam",.74,.79)}function m(h,d,g,v){const p=h>l.t-.04&&n.winner!=="draw",u=h<1.16;e.hidden=!(u||p),e.hidden||(e.dataset.ending=String(p),e.textContent=p?"决胜一击":g?"对战回放":a);const b=n.events.filter(x=>x.t<=h&&h-x.t<1.15).at(-1),M=u?In[li(n.config,"left")].name+"  VS  "+In[li(n.config,"right")].name:b?.text??"";i.textContent!==M&&(i.textContent=M);for(let x=0;x<2;x++){const _=Ne[x],y=s(_),w=r.find(z=>z.t<=h&&h-z.t<.71&&(z.kind==="hit"?on(z.from):z.from)===_);if(o[x].classList.toggle("tired",d[_].stamina<22),o[x].classList.toggle("hurt",!!w&&w.damage>0&&h-w.t<.24),y.hidden=!w,!w)continue;const[C,E]=v(_),T=(h-w.t)/.71,P=w.kind==="dodge"?"evade":w.kind==="block"?"block":w.counter?"counter":w.damage>26?"critical":"hit";y.dataset.type=P;const N=P==="evade"?"闪避":(P==="block"?"格挡 ":P==="counter"?"反击 ":P==="critical"?"重击 ":"")+"−"+w.damage;y.textContent!==N&&(y.textContent=N),y.style.left=Dh(C,56,innerWidth-56)+"px",y.style.top=Dh(E-8-30*T,innerHeight<490?81:113,innerHeight*.7)+"px",y.style.opacity=String(Math.min(1,3.6*(1-T))),y.style.transform="translate(-50%,-100%) scale("+(1+.21*Math.sin(Math.min(1,T*3)*Math.PI))+")"}}return{draw:m,play:f}}const xf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Mf=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Mf(s);i.appendChild(r)}),i},xd=(n,t={})=>{const i={...xf,...t};return Mf(["svg",i,n])};const Md=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),vd=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",Sd=n=>n.flatMap(vd).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),yd=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),Lh=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=yd(s),o=e[r];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=Md(n),l={...xf,"data-lucide":s,...i,...a},c=Sd(["lucide",`lucide-${s}`,a,i]);c&&Object.assign(l,{class:c});const f=xd(o,l);return n.parentNode?.replaceChild(f,n)};const bd=[["path",{d:"m9 18 6-6-6-6"}]];const Ih=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const Ed=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const Td=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];const wd=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];const Uh=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const Ad=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Rd=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Cd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];const Pd=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const Nh=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];const Dd=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Ld=[["path",{d:"M5 12h14"}]];const Id=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Ud=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const Nd=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Fh=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];const Fd=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const Od=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const kd=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Oh=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Bd=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]];const zd=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Hd=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const Vd=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const Gd=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Wd=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Xd=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];const qd=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];const Yd=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];const $d=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const kh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const jd=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];const Zd=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Kd=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(r=>Lh(r,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const r=i.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(o=>Lh(o,{nameAttr:"icon-name",icons:n,attrs:e})))}};const eh="180",br={ROTATE:0,DOLLY:1,PAN:2},xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jd=0,Bh=1,Qd=2,nh=1,tp=2,yi=3,ts=0,un=1,ai=2,Zi=0,Cs=1,Do=2,zh=3,Hh=4,ep=5,Ss=100,np=101,ip=102,sp=103,rp=104,op=200,ap=201,cp=202,lp=203,Qc=204,tl=205,hp=206,up=207,fp=208,dp=209,pp=210,mp=211,gp=212,_p=213,xp=214,el=0,nl=1,il=2,Ir=3,sl=4,rl=5,ol=6,al=7,ih=0,Mp=1,vp=2,Ki=0,Sp=1,yp=2,bp=3,Ep=4,Tp=5,wp=6,Ap=7,vf=300,Ur=301,Nr=302,cl=303,ll=304,Za=306,hl=1e3,Ts=1001,ul=1002,an=1003,Rp=1004,go=1005,Xn=1006,ac=1007,ws=1008,fi=1009,Sf=1010,yf=1011,Lo=1012,sh=1013,Ls=1014,hi=1015,Go=1016,rh=1017,oh=1018,Io=1020,bf=35902,Ef=35899,Tf=1021,wf=1022,qn=1023,Uo=1026,No=1027,ah=1028,ch=1029,Af=1030,lh=1031,hh=1033,Da=33776,La=33777,Ia=33778,Ua=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,Ml=37808,vl=37809,Sl=37810,yl=37811,bl=37812,El=37813,Tl=37814,wl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Dl=37820,Ll=37821,Il=36492,Ul=36494,Nl=36495,Fl=36283,Ol=36284,kl=36285,Bl=36286,Cp=3200,Pp=3201,Rf=0,Dp=1,Wi="",rn="srgb",Fr="srgb-linear",Oa="linear",he="srgb",Ws=7680,Vh=519,Lp=512,Ip=513,Up=514,Cf=515,Np=516,Fp=517,Op=518,kp=519,zl=35044,Gh=35048,Wh="300 es",ui=2e3,ka=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xh=1234567;const Mo=Math.PI/180,Fo=180/Math.PI;function Ri(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function uh(n,t){return(n%t+t)%t}function Bp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function zp(n,t,e){return n!==t?(e-n)/(t-n):0}function vo(n,t,e){return(1-e)*n+e*t}function Hp(n,t,e,i){return vo(n,t,1-Math.exp(-e*i))}function Vp(n,t=1){return t-Math.abs(uh(n,t*2)-t)}function Gp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qp(n,t){return n+Math.random()*(t-n)}function Yp(n){return n*(.5-Math.random())}function $p(n){n!==void 0&&(Xh=n);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jp(n){return n*Mo}function Zp(n){return n*Fo}function Kp(n){return(n&n-1)===0&&n!==0}function Jp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function t0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),f=o((t+i)/2),m=r((t-i)/2),h=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*f,l*m,l*h,a*c);break;case"YZY":n.set(l*h,a*f,l*m,a*c);break;case"ZXZ":n.set(l*m,l*h,a*f,a*c);break;case"XZX":n.set(a*f,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Se={DEG2RAD:Mo,RAD2DEG:Fo,generateUUID:Ri,clamp:Qt,euclideanModulo:uh,mapLinear:Bp,inverseLerp:zp,lerp:vo,damp:Hp,pingpong:Vp,smoothstep:Gp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:$p,degToRad:jp,radToDeg:Zp,isPowerOfTwo:Kp,ceilPowerOfTwo:Jp,floorPowerOfTwo:Qp,setQuaternionFromProperEuler:t0,normalize:ae,denormalize:Gn};class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Is{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],m=i[s+3];const h=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(m!==v||l!==h||c!==d||f!==g){let p=1-a;const u=l*h+c*d+f*g+m*v,b=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const _=Math.sqrt(M),y=Math.atan2(_,u*b);p=Math.sin(p*y)/_,a=Math.sin(a*y)/_}const x=a*b;if(l=l*p+h*x,c=c*p+d*x,f=f*p+g*x,m=m*p+v*x,p===1-a){const _=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=_,c*=_,f*=_,m*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],m=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*m+l*d-c*h,t[e+1]=l*g+f*h+c*m-a*d,t[e+2]=c*g+f*d+a*h-l*m,t[e+3]=f*g-a*m-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),m=a(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*f*m+c*d*g,this._y=c*d*m-h*f*g,this._z=c*f*g+h*d*m,this._w=c*f*m-h*d*g;break;case"YXZ":this._x=h*f*m+c*d*g,this._y=c*d*m-h*f*g,this._z=c*f*g-h*d*m,this._w=c*f*m+h*d*g;break;case"ZXY":this._x=h*f*m-c*d*g,this._y=c*d*m+h*f*g,this._z=c*f*g+h*d*m,this._w=c*f*m-h*d*g;break;case"ZYX":this._x=h*f*m-c*d*g,this._y=c*d*m+h*f*g,this._z=c*f*g-h*d*m,this._w=c*f*m+h*d*g;break;case"YZX":this._x=h*f*m+c*d*g,this._y=c*d*m+h*f*g,this._z=c*f*g-h*d*m,this._w=c*f*m-h*d*g;break;case"XZY":this._x=h*f*m-c*d*g,this._y=c*d*m-h*f*g,this._z=c*f*g+h*d*m,this._w=c*f*m+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],m=e[10],h=i+a+m;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>m){const d=2*Math.sqrt(1+i-a-m);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>m){const d=2*Math.sqrt(1+a-i-m);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+m-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),m=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=o*m+this._w*h,this._x=i*m+this._x*h,this._y=s*m+this._y*h,this._z=r*m+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,e=0,i=0){J.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),m=2*(r*i-o*e);return this.x=e+l*c+o*m-a*f,this.y=i+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cc=new J,qh=new Is;class Yt{constructor(t,e,i,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],m=i[7],h=i[2],d=i[5],g=i[8],v=s[0],p=s[3],u=s[6],b=s[1],M=s[4],x=s[7],_=s[2],y=s[5],w=s[8];return r[0]=o*v+a*b+l*_,r[3]=o*p+a*M+l*y,r[6]=o*u+a*x+l*w,r[1]=c*v+f*b+m*_,r[4]=c*p+f*M+m*y,r[7]=c*u+f*x+m*w,r[2]=h*v+d*b+g*_,r[5]=h*p+d*M+g*y,r[8]=h*u+d*x+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=f*o-a*c,h=a*l-f*r,d=c*r-o*l,g=e*m+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=m*v,t[1]=(s*c-f*i)*v,t[2]=(a*i-s*o)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lc.makeScale(t,e)),this}rotate(t){return this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lc=new Yt;function Pf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e0(){const n=Ba("canvas");return n.style.display="block",n}const Yh={};function Oo(n){n in Yh||(Yh[n]=!0,console.warn(n))}function n0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const $h=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){const n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:he,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}const se=i0();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xs;class s0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=Ba("canvas")),Xs.width=t.width,Xs.height=t.height;const s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let r0=0;class fh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hc(s[o].image)):r.push(hc(s[o]))}else r=hc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function hc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?s0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let o0=0;const uc=new J;class ke extends Ns{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,i=Ts,s=Ts,r=Xn,o=ws,a=qn,l=fi,c=ke.DEFAULT_ANISOTROPY,f=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ri(),this.name="",this.source=new fh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hl:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hl:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=vf;ke.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,i=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],f=l[4],m=l[8],h=l[1],d=l[5],g=l[9],v=l[2],p=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(m-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(d+1)/2,_=(u+1)/2,y=(f+h)/4,w=(m+v)/4,C=(g+p)/4;return M>x&&M>_?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=w/i):x>_?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=y/s,r=C/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=w/r,s=C/r),this.set(i,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(m-v)*(m-v)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(m-v)/b,this.z=(h-f)/b,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a0 extends Ns{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new ke(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new fh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends a0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Df extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class c0 extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Ko.subVectors(this.max,Zr),qs.subVectors(t.a,Zr),Ys.subVectors(t.b,Zr),$s.subVectors(t.c,Zr),Li.subVectors(Ys,qs),Ii.subVectors($s,Ys),os.subVectors(qs,$s);let e=[0,-Li.z,Li.y,0,-Ii.z,Ii.y,0,-os.z,os.y,Li.z,0,-Li.x,Ii.z,0,-Ii.x,os.z,0,-os.x,-Li.y,Li.x,0,-Ii.y,Ii.x,0,-os.y,os.x,0];return!fc(e,qs,Ys,$s,Ko)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,qs,Ys,$s,Ko))?!1:(Jo.crossVectors(Li,Ii),e=[Jo.x,Jo.y,Jo.z],fc(e,qs,Ys,$s,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new J,new J,new J,new J,new J,new J,new J,new J],Nn=new J,Zo=new is,qs=new J,Ys=new J,$s=new J,Li=new J,Ii=new J,os=new J,Zr=new J,Ko=new J,Jo=new J,as=new J;function fc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){as.fromArray(n,r);const a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),f=i.dot(as);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const l0=new is,Kr=new J,dc=new J;class Gr{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):l0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);const e=Kr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(dc)),this.expandByPoint(Kr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const _i=new J,pc=new J,Qo=new J,Ui=new J,mc=new J,ta=new J,gc=new J;class dh{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pc.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(pc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=Ui.dot(this.direction),l=-Ui.dot(Qo),c=Ui.lengthSq(),f=Math.abs(1-o*o);let m,h,d,g;if(f>0)if(m=o*l-a,h=o*a-l,g=r*f,m>=0)if(h>=-g)if(h<=g){const v=1/f;m*=v,h*=v,d=m*(m+o*h+2*a)+h*(o*m+h+2*l)+c}else h=r,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*l)+c;else h<=-g?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+h*(h+2*l)+c):h<=g?(m=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+h*(h+2*l)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(pc).addScaledVector(Qo,h),d}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const i=_i.dot(this.direction),s=_i.dot(_i)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-h.z)*m,l=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,l=(t.min.z-h.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,s,r){mc.subVectors(e,t),ta.subVectors(i,t),gc.crossVectors(mc,ta);let o=this.direction.dot(gc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);const l=a*this.direction.dot(ta.crossVectors(Ui,ta));if(l<0)return null;const c=a*this.direction.dot(mc.cross(Ui));if(c<0||l+c>o)return null;const f=-a*Ui.dot(gc);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,l,c,f,m,h,d,g,v,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,m,h,d,g,v,p)}set(t,e,i,s,r,o,a,l,c,f,m,h,d,g,v,p){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=m,u[14]=h,u[3]=d,u[7]=g,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){const h=o*f,d=o*m,g=a*f,v=a*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=d+g*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*f,d=l*m,g=c*f,v=c*m;e[0]=h+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*f,d=l*m,g=c*f,v=c*m;e[0]=h-v*a,e[4]=-o*m,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*f,d=o*m,g=a*f,v=a*m;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+v,e[1]=l*m,e[5]=v*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*f,e[4]=v-h*m,e[8]=g*m+d,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*m+g,e[10]=h-v*m}else if(t.order==="XZY"){const h=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=h*m+v,e[5]=o*f,e[9]=d*m-g,e[2]=g*m-d,e[6]=a*f,e[10]=v*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h0,t,u0)}lookAt(t,e,i){const s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ni.crossVectors(i,mn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ni.crossVectors(i,mn)),Ni.normalize(),ea.crossVectors(mn,Ni),s[0]=Ni.x,s[4]=ea.x,s[8]=mn.x,s[1]=Ni.y,s[5]=ea.y,s[9]=mn.y,s[2]=Ni.z,s[6]=ea.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],m=i[5],h=i[9],d=i[13],g=i[2],v=i[6],p=i[10],u=i[14],b=i[3],M=i[7],x=i[11],_=i[15],y=s[0],w=s[4],C=s[8],E=s[12],T=s[1],P=s[5],N=s[9],z=s[13],U=s[2],W=s[6],K=s[10],B=s[14],q=s[3],ot=s[7],Q=s[11],O=s[15];return r[0]=o*y+a*T+l*U+c*q,r[4]=o*w+a*P+l*W+c*ot,r[8]=o*C+a*N+l*K+c*Q,r[12]=o*E+a*z+l*B+c*O,r[1]=f*y+m*T+h*U+d*q,r[5]=f*w+m*P+h*W+d*ot,r[9]=f*C+m*N+h*K+d*Q,r[13]=f*E+m*z+h*B+d*O,r[2]=g*y+v*T+p*U+u*q,r[6]=g*w+v*P+p*W+u*ot,r[10]=g*C+v*N+p*K+u*Q,r[14]=g*E+v*z+p*B+u*O,r[3]=b*y+M*T+x*U+_*q,r[7]=b*w+M*P+x*W+_*ot,r[11]=b*C+M*N+x*K+_*Q,r[15]=b*E+M*z+x*B+_*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],m=t[6],h=t[10],d=t[14],g=t[3],v=t[7],p=t[11],u=t[15];return g*(+r*l*m-s*c*m-r*a*h+i*c*h+s*a*d-i*l*d)+v*(+e*l*d-e*c*h+r*o*h-s*o*d+s*c*f-r*l*f)+p*(+e*c*m-e*a*d-r*o*m+i*o*d+r*a*f-i*c*f)+u*(-s*a*f-e*l*m+e*a*h+s*o*m-i*o*h+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=t[9],h=t[10],d=t[11],g=t[12],v=t[13],p=t[14],u=t[15],b=m*p*c-v*h*c+v*l*d-a*p*d-m*l*u+a*h*u,M=g*h*c-f*p*c-g*l*d+o*p*d+f*l*u-o*h*u,x=f*v*c-g*m*c+g*a*d-o*v*d-f*a*u+o*m*u,_=g*m*l-f*v*l-g*a*h+o*v*h+f*a*p-o*m*p,y=e*b+i*M+s*x+r*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return t[0]=b*w,t[1]=(v*h*r-m*p*r-v*s*d+i*p*d+m*s*u-i*h*u)*w,t[2]=(a*p*r-v*l*r+v*s*c-i*p*c-a*s*u+i*l*u)*w,t[3]=(m*l*r-a*h*r-m*s*c+i*h*c+a*s*d-i*l*d)*w,t[4]=M*w,t[5]=(f*p*r-g*h*r+g*s*d-e*p*d-f*s*u+e*h*u)*w,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*u-e*l*u)*w,t[7]=(o*h*r-f*l*r+f*s*c-e*h*c-o*s*d+e*l*d)*w,t[8]=x*w,t[9]=(g*m*r-f*v*r-g*i*d+e*v*d+f*i*u-e*m*u)*w,t[10]=(o*v*r-g*a*r+g*i*c-e*v*c-o*i*u+e*a*u)*w,t[11]=(f*a*r-o*m*r-f*i*c+e*m*c+o*i*d-e*a*d)*w,t[12]=_*w,t[13]=(f*v*s-g*m*s+g*i*h-e*v*h-f*i*p+e*m*p)*w,t[14]=(g*a*s-o*v*s-g*i*l+e*v*l+o*i*p-e*a*p)*w,t[15]=(o*m*s-f*a*s+f*i*l-e*m*l-o*i*h+e*a*h)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,m=a+a,h=r*c,d=r*f,g=r*m,v=o*f,p=o*m,u=a*m,b=l*c,M=l*f,x=l*m,_=i.x,y=i.y,w=i.z;return s[0]=(1-(v+u))*_,s[1]=(d+x)*_,s[2]=(g-M)*_,s[3]=0,s[4]=(d-x)*y,s[5]=(1-(h+u))*y,s[6]=(p+b)*y,s[7]=0,s[8]=(g+M)*w,s[9]=(p-b)*w,s[10]=(1-(h+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=js.set(s[0],s[1],s[2]).length();const o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);const c=1/r,f=1/o,m=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=f,Fn.elements[5]*=f,Fn.elements[6]*=f,Fn.elements[8]*=m,Fn.elements[9]*=m,Fn.elements[10]*=m,e.setFromRotationMatrix(Fn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ui,l=!1){const c=this.elements,f=2*r/(e-t),m=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===ui)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ka)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ui,l=!1){const c=this.elements,f=2/(e-t),m=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===ui)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ka)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const js=new J,Fn=new me,h0=new J(0,0,0),u0=new J(1,1,1),Ni=new J,ea=new J,mn=new J,Zh=new me,Kh=new Is;class di{constructor(t=0,e=0,i=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Lf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let f0=0;const Jh=new J,Zs=new Is,xi=new me,na=new J,Jr=new J,d0=new J,p0=new Is,Qh=new J(1,0,0),tu=new J(0,1,0),eu=new J(0,0,1),nu={type:"added"},m0={type:"removed"},Ks={type:"childadded",child:null},_c={type:"childremoved",child:null};class Ee extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new J,e=new di,i=new Is,s=new J(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Yt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?na.copy(t):na.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Jr,na,this.up):xi.lookAt(na,Jr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(xi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m0),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,p0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),m=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new J(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new J,Mi=new J,xc=new J,vi=new J,Js=new J,Qs=new J,iu=new J,Mc=new J,vc=new J,Sc=new J,yc=new be,bc=new be,Ec=new be;class Dn{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),On.subVectors(t,e),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){On.subVectors(s,e),Mi.subVectors(i,e),xc.subVectors(t,e);const o=On.dot(On),a=On.dot(Mi),l=On.dot(xc),c=Mi.dot(Mi),f=Mi.dot(xc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;const h=1/m,d=(c*l-a*f)*h,g=(o*f-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return yc.setScalar(0),bc.setScalar(0),Ec.setScalar(0),yc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,i),Ec.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Ec,r.z),o}static isFrontFacing(t,e,i,s){return On.subVectors(i,e),Mi.subVectors(t,e),On.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),On.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Dn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,i),Qs.subVectors(r,i),Mc.subVectors(t,i);const l=Js.dot(Mc),c=Qs.dot(Mc);if(l<=0&&c<=0)return e.copy(i);vc.subVectors(t,s);const f=Js.dot(vc),m=Qs.dot(vc);if(f>=0&&m<=f)return e.copy(s);const h=l*m-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(Js,o);Sc.subVectors(t,r);const d=Js.dot(Sc),g=Qs.dot(Sc);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Qs,a);const p=f*g-d*m;if(p<=0&&m-f>=0&&d-g>=0)return iu.subVectors(r,s),a=(m-f)/(m-f+(d-g)),e.copy(s).addScaledVector(iu,a);const u=1/(p+v+h);return o=v*u,a=h*u,e.copy(i).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function Tc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=uh(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Tc(o,r,t+1/3),this.g=Tc(o,r,t),this.b=Tc(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=If[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return se.workingToColorSpace($e.copy(this),t),Math.round(Qt($e.r*255,0,255))*65536+Math.round(Qt($e.g*255,0,255))*256+Math.round(Qt($e.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace($e.copy(this),e);const i=$e.r,s=$e.g,r=$e.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=rn){se.workingToColorSpace($e.copy(this),t);const e=$e.r,i=$e.g,s=$e.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(ia);const i=vo(Fi.h,ia.h,e),s=vo(Fi.s,ia.s,e),r=vo(Fi.l,ia.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Kt;Kt.NAMES=If;let g0=0;class Fs extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Cs,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=tl,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qc&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Wr extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new J,sa=new Vt;let _0=0;class yn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zl,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zl&&(t.usage=this.usage),t}}class Uf extends yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Nf extends yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xe extends yn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let x0=0;const wn=new me,wc=new Ee,tr=new J,gn=new is,Qr=new is,He=new J;class fn extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pf(t)?Nf:Uf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(gn.min,Qr.min),gn.expandByPoint(He),He.addVectors(gn.max,Qr.max),gn.expandByPoint(He)):(gn.expandByPoint(Qr.min),gn.expandByPoint(Qr.max))}gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)He.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(t,c),He.add(tr)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new J,l[C]=new J;const c=new J,f=new J,m=new J,h=new Vt,d=new Vt,g=new Vt,v=new J,p=new J;function u(C,E,T){c.fromBufferAttribute(i,C),f.fromBufferAttribute(i,E),m.fromBufferAttribute(i,T),h.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,T),f.sub(c),m.sub(c),d.sub(h),g.sub(h);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(m,-d.y).multiplyScalar(P),p.copy(m).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(P),a[C].add(v),a[E].add(v),a[T].add(v),l[C].add(p),l[E].add(p),l[T].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,E=b.length;C<E;++C){const T=b[C],P=T.start,N=T.count;for(let z=P,U=P+N;z<U;z+=3)u(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new J,x=new J,_=new J,y=new J;function w(C){_.fromBufferAttribute(s,C),y.copy(_);const E=a[C];M.copy(E),M.sub(_.multiplyScalar(_.dot(E))).normalize(),x.crossVectors(y,E);const P=x.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,E=b.length;C<E;++C){const T=b[C],P=T.start,N=T.count;for(let z=P,U=P+N;z<U;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,f=new J,m=new J;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,m=a.normalized,h=new c.constructor(l.length*f);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let u=0;u<f;u++)h[g++]=c[d++]}return new yn(h,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){const h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let m=0,h=c.length;m<h;m++){const d=c[m];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],m=r[c];for(let h=0,d=m.length;h<d;h++)f.push(m[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const su=new me,cs=new dh,ra=new Gr,ru=new J,oa=new J,aa=new J,ca=new J,Ac=new J,la=new J,ou=new J,ha=new J;class Oe extends Ee{constructor(t=new fn,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],m=r[l];f!==0&&(Ac.fromBufferAttribute(m,t),o?la.addScaledVector(Ac,f):la.addScaledVector(Ac.sub(e),f))}e.add(la)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(ra.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ra,ru)===null||cs.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),cs.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const p=h[g],u=o[p.materialIndex],b=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=b,_=M;x<_;x+=3){const y=a.getX(x),w=a.getX(x+1),C=a.getX(x+2);s=ua(this,u,t,i,c,f,m,y,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,u=v;p<u;p+=3){const b=a.getX(p),M=a.getX(p+1),x=a.getX(p+2);s=ua(this,o,t,i,c,f,m,b,M,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const p=h[g],u=o[p.materialIndex],b=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=b,_=M;x<_;x+=3){const y=x,w=x+1,C=x+2;s=ua(this,u,t,i,c,f,m,y,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,u=v;p<u;p+=3){const b=p,M=p+1,x=p+2;s=ua(this,o,t,i,c,f,m,b,M,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function M0(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;ha.copy(a),ha.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:n}}function ua(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,oa),n.getVertexPosition(l,aa),n.getVertexPosition(c,ca);const f=M0(n,t,e,i,oa,aa,ca,ou);if(f){const m=new J;Dn.getBarycoord(ou,oa,aa,ca,m),s&&(f.uv=Dn.getInterpolatedAttribute(s,a,l,c,m,new Vt)),r&&(f.uv1=Dn.getInterpolatedAttribute(r,a,l,c,m,new Vt)),o&&(f.normal=Dn.getInterpolatedAttribute(o,a,l,c,m,new J),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new J,materialIndex:0};Dn.getNormal(oa,aa,ca,h.normal),f.face=h,f.barycoord=m}return f}class Os extends fn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],m=[];let h=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(m,2));function g(v,p,u,b,M,x,_,y,w,C,E){const T=x/w,P=_/C,N=x/2,z=_/2,U=y/2,W=w+1,K=C+1;let B=0,q=0;const ot=new J;for(let Q=0;Q<K;Q++){const O=Q*P-z;for(let rt=0;rt<W;rt++){const ut=rt*T-N;ot[v]=ut*b,ot[p]=O*M,ot[u]=U,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[p]=0,ot[u]=y>0?1:-1,f.push(ot.x,ot.y,ot.z),m.push(rt/w),m.push(1-Q/C),B+=1}}for(let Q=0;Q<C;Q++)for(let O=0;O<w;O++){const rt=h+O+W*Q,ut=h+O+W*(Q+1),ct=h+(O+1)+W*(Q+1),dt=h+(O+1)+W*Q;l.push(rt,ut,dt),l.push(ut,ct,dt),q+=6}a.addGroup(d,q,E),d+=q,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Or(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function nn(n){const t={};for(let e=0;e<n.length;e++){const i=Or(n[e]);for(const s in i)t[s]=i[s]}return t}function v0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ff(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const S0={clone:Or,merge:nn};var y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class es extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=v0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Of extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new J,au=new Vt,cu=new Vt;class Pn extends Of{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,au,cu),e.subVectors(cu,au)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const er=-90,nr=1;class E0 extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(er,nr,t,e);s.layers=this.layers,this.add(s);const r=new Pn(er,nr,t,e);r.layers=this.layers,this.add(r);const o=new Pn(er,nr,t,e);o.layers=this.layers,this.add(o);const a=new Pn(er,nr,t,e);a.layers=this.layers,this.add(a);const l=new Pn(er,nr,t,e);l.layers=this.layers,this.add(l);const c=new Pn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(m,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class kf extends ke{constructor(t=[],e=Ur,i,s,r,o,a,l,c,f){super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class T0 extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new kf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Os(5,5,5),r=new es({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Zi});r.uniforms.tEquirect.value=e;const o=new Oe(s,r),a=e.minFilter;return e.minFilter===ws&&(e.minFilter=Xn),new E0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Yn extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w0={type:"move"};class Rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,i),u=this._getHandJoint(c,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=f.position.distanceTo(m.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class za{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new za(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class A0 extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class R0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new J;class Ha{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ha(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bf extends Fs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ir;const to=new J,sr=new J,rr=new J,or=new Vt,eo=new Vt,zf=new me,fa=new J,no=new J,da=new J,lu=new Vt,Cc=new Vt,hu=new Vt;class Hl extends Ee{constructor(t=new Bf){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new fn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new R0(e,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new Ha(i,3,0,!1)),ir.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=ir,this.material=t,this.center=new Vt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;pa(fa.set(-.5,-.5,0),rr,o,sr,s,r),pa(no.set(.5,-.5,0),rr,o,sr,s,r),pa(da.set(.5,.5,0),rr,o,sr,s,r),lu.set(0,0),Cc.set(1,0),hu.set(1,1);let a=t.ray.intersectTriangle(fa,no,da,!1,to);if(a===null&&(pa(no.set(-.5,.5,0),rr,o,sr,s,r),Cc.set(0,1),a=t.ray.intersectTriangle(fa,da,no,!1,to),a===null))return;const l=t.ray.origin.distanceTo(to);l<t.near||l>t.far||e.push({distance:l,point:to.clone(),uv:Dn.getInterpolation(to,fa,no,da,lu,Cc,hu,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pa(n,t,e,i,s,r){or.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(eo.x=r*or.x-s*or.y,eo.y=s*or.x+r*or.y):eo.copy(or),n.copy(t),n.x+=eo.x,n.y+=eo.y,n.applyMatrix4(zf)}class ph extends ke{constructor(t=null,e=1,i=1,s,r,o,a,l,c=an,f=an,m,h){super(null,o,a,l,c,f,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uu extends yn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ar=new me,fu=new me,ma=[],du=new is,C0=new me,io=new Oe,so=new Gr;class Va extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),du.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(du)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),so.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),fu.multiplyMatrices(i,ar),io.matrixWorld=fu,io.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){const l=ma[o];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ph(new Float32Array(s*this.count),s,this.count,ah,hi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pc=new J,P0=new J,D0=new Yt;class Gi{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Pc.subVectors(i,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Pc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||D0.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ls=new Gr,L0=new Vt(.5,.5),ga=new J;class mh{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],m=r[5],h=r[6],d=r[7],g=r[8],v=r[9],p=r[10],u=r[11],b=r[12],M=r[13],x=r[14],_=r[15];if(s[0].setComponents(c-o,d-f,u-g,_-b).normalize(),s[1].setComponents(c+o,d+f,u+g,_+b).normalize(),s[2].setComponents(c+a,d+m,u+v,_+M).normalize(),s[3].setComponents(c-a,d-m,u-v,_-M).normalize(),i)s[4].setComponents(l,h,p,x).normalize(),s[5].setComponents(c-l,d-h,u-p,_-x).normalize();else if(s[4].setComponents(c-l,d-h,u-p,_-x).normalize(),e===ui)s[5].setComponents(c+l,d+h,u+p,_+x).normalize();else if(e===ka)s[5].setComponents(l,h,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);const e=L0.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hf extends Fs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pu=new me,Vl=new dh,_a=new Gr,xa=new J;class Vf extends Ee{constructor(t=new fn,e=new Hf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;pu.copy(s).invert(),Vl.copy(t.ray).applyMatrix4(pu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=h,v=d;g<v;g++){const p=c.getX(g);xa.fromBufferAttribute(m,p),mu(xa,p,l,s,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let g=h,v=d;g<v;g++)xa.fromBufferAttribute(m,g),mu(xa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mu(n,t,e,i,s,r,o){const a=Vl.distanceSqToPoint(n);if(a<e){const l=new J;Vl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class I0 extends ke{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gf extends ke{constructor(t,e,i=Ls,s,r,o,a=an,l=an,c,f=Uo,m=1){if(f!==Uo&&f!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:m};super(h,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Wf extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ka extends fn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new J,f=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,h=3;m<=e;m++,h+=3){const d=i+m/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wo extends fn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,m=t/a,h=e/l,d=[],g=[],v=[],p=[];for(let u=0;u<f;u++){const b=u*h-o;for(let M=0;M<c;M++){const x=M*m-r;g.push(x,-b,0),v.push(0,0,1),p.push(M/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){const M=b+c*u,x=b+c*(u+1),_=b+1+c*(u+1),y=b+1+c*u;d.push(M,x,y),d.push(x,_,y)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.width,t.height,t.widthSegments,t.heightSegments)}}class gh extends fn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let m=t;const h=(e-t)/s,d=new J,g=new Vt;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){const u=r+p/i*o;d.x=m*Math.cos(u),d.y=m*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}m+=h}for(let v=0;v<s;v++){const p=v*(i+1);for(let u=0;u<i;u++){const b=u+p,M=b,x=b+i+1,_=b+i+2,y=b+1;a.push(M,x,y),a.push(x,_,y)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gl extends Fs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rf,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class U0 extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class N0 extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xf extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class F0 extends Xf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dc=new me,gu=new J,_u=new J;class O0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mh,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qf extends Of{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class k0 extends O0{constructor(){super(new qf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xu extends Xf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new k0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class B0 extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Mu{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class z0 extends Ns{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function vu(n,t,e,i){const s=H0(i);switch(e){case Tf:return n*t;case ah:return n*t/s.components*s.byteLength;case ch:return n*t/s.components*s.byteLength;case Af:return n*t*2/s.components*s.byteLength;case lh:return n*t*2/s.components*s.byteLength;case wf:return n*t*3/s.components*s.byteLength;case qn:return n*t*4/s.components*s.byteLength;case hh:return n*t*4/s.components*s.byteLength;case Da:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(n,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(n,8)*Math.max(t,8)/2;case gl:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ul:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fl:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*8;case kl:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H0(n){switch(n){case fi:case Sf:return{byteLength:1,components:1};case Lo:case yf:case Go:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case Ls:case sh:case hi:return{byteLength:4,components:1};case bf:case Ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);function Yf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function V0(n){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,m=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){const f=l.array,m=l.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,f);else{m.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<m.length;d++){const g=m[h],v=m[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,m[h]=v)}m.length=h+1;for(let d=0,g=m.length;d<g;d++){const v=m[d];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fm=`#define PI 3.141592653589793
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
} // validated`,dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Hm=`struct PhysicalMaterial {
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
}`,Vm=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`#ifdef USE_MORPHTARGETS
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
#endif`,r1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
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
#endif`,f1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A1=`float getShadowMask() {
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
}`,R1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Z1=`#define DISTANCE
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
}`,K1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,Mg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:G0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:j0,aomap_pars_fragment:Z0,batching_pars_vertex:K0,batching_vertex:J0,begin_vertex:Q0,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:om,clipping_planes_vertex:am,color_fragment:cm,color_pars_fragment:lm,color_pars_vertex:hm,color_vertex:um,common:fm,cube_uv_reflection_fragment:dm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:_m,emissivemap_pars_fragment:xm,colorspace_fragment:Mm,colorspace_pars_fragment:vm,envmap_fragment:Sm,envmap_common_pars_fragment:ym,envmap_pars_fragment:bm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Nm,envmap_vertex:Tm,fog_vertex:wm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Im,lights_pars_begin:Um,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:km,lights_phong_pars_fragment:Bm,lights_physical_fragment:zm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:Gm,lights_fragment_end:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:$m,map_fragment:jm,map_pars_fragment:Zm,map_particle_fragment:Km,map_particle_pars_fragment:Jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:t1,morphinstance_vertex:e1,morphcolor_vertex:n1,morphnormal_vertex:i1,morphtarget_pars_vertex:s1,morphtarget_vertex:r1,normal_fragment_begin:o1,normal_fragment_maps:a1,normal_pars_fragment:c1,normal_pars_vertex:l1,normal_vertex:h1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:f1,clearcoat_normal_fragment_maps:d1,clearcoat_pars_fragment:p1,iridescence_pars_fragment:m1,opaque_fragment:g1,packing:_1,premultiplied_alpha_fragment:x1,project_vertex:M1,dithering_fragment:v1,dithering_pars_fragment:S1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:T1,shadowmap_vertex:w1,shadowmask_pars_fragment:A1,skinbase_vertex:R1,skinning_pars_vertex:C1,skinning_vertex:P1,skinnormal_vertex:D1,specularmap_fragment:L1,specularmap_pars_fragment:I1,tonemapping_fragment:U1,tonemapping_pars_fragment:N1,transmission_fragment:F1,transmission_pars_fragment:O1,uv_pars_fragment:k1,uv_pars_vertex:B1,uv_vertex:z1,worldpos_vertex:H1,background_vert:V1,background_frag:G1,backgroundCube_vert:W1,backgroundCube_frag:X1,cube_vert:q1,cube_frag:Y1,depth_vert:$1,depth_frag:j1,distanceRGBA_vert:Z1,distanceRGBA_frag:K1,equirect_vert:J1,equirect_frag:Q1,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:og,meshmatcap_frag:ag,meshnormal_vert:cg,meshnormal_frag:lg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:fg,meshphysical_frag:dg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:_g,shadow_vert:xg,shadow_frag:Mg,sprite_vert:vg,sprite_frag:Sg},At={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},oi={basic:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Kt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:nn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:nn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Kt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:nn([At.points,At.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:nn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:nn([At.common,At.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:nn([At.sprite,At.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:nn([At.common,At.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:nn([At.lights,At.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};oi.physical={uniforms:nn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Ma={r:0,b:0,g:0},hs=new di,yg=new me;function bg(n,t,e,i,s,r,o){const a=new Kt(0);let l=r===!0?0:1,c,f,m=null,h=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const _=g(M);_===null?u(a,l):_&&_.isColor&&(u(_,1),x=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===Za)?(f===void 0&&(f=new Oe(new Os(1,1,1),new es({name:"BackgroundCubeMaterial",uniforms:Or(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),hs.copy(x.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(hs)),f.material.toneMapped=se.getTransfer(_.colorSpace)!==he,(m!==_||h!==_.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,m=_,h=_.version,d=n.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Oe(new Wo(2,2),new es({name:"BackgroundMaterial",uniforms:Or(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(m!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,m=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,x){M.getRGB(Ma,Ff(n)),i.buffers.color.setClear(Ma.r,Ma.g,Ma.b,x,o)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(a,l)},render:v,addToRenderList:p,dispose:b}}function Eg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(T,P,N,z,U){let W=!1;const K=m(z,N,P);r!==K&&(r=K,c(r.object)),W=d(T,z,N,U),W&&g(T,z,N,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(T,P,N,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function f(T){return n.deleteVertexArray(T)}function m(T,P,N){const z=N.wireframe===!0;let U=i[T.id];U===void 0&&(U={},i[T.id]=U);let W=U[P.id];W===void 0&&(W={},U[P.id]=W);let K=W[z];return K===void 0&&(K=h(l()),W[z]=K),K}function h(T){const P=[],N=[],z=[];for(let U=0;U<e;U++)P[U]=0,N[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:T,attributes:{},index:null}}function d(T,P,N,z){const U=r.attributes,W=P.attributes;let K=0;const B=N.getAttributes();for(const q in B)if(B[q].location>=0){const Q=U[q];let O=W[q];if(O===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),Q===void 0||Q.attribute!==O||O&&Q.data!==O.data)return!0;K++}return r.attributesNum!==K||r.index!==z}function g(T,P,N,z){const U={},W=P.attributes;let K=0;const B=N.getAttributes();for(const q in B)if(B[q].location>=0){let Q=W[q];Q===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor));const O={};O.attribute=Q,Q&&Q.data&&(O.data=Q.data),U[q]=O,K++}r.attributes=U,r.attributesNum=K,r.index=z}function v(){const T=r.newAttributes;for(let P=0,N=T.length;P<N;P++)T[P]=0}function p(T){u(T,0)}function u(T,P){const N=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;N[T]=1,z[T]===0&&(n.enableVertexAttribArray(T),z[T]=1),U[T]!==P&&(n.vertexAttribDivisor(T,P),U[T]=P)}function b(){const T=r.newAttributes,P=r.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==T[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function M(T,P,N,z,U,W,K){K===!0?n.vertexAttribIPointer(T,P,N,U,W):n.vertexAttribPointer(T,P,N,z,U,W)}function x(T,P,N,z){v();const U=z.attributes,W=N.getAttributes(),K=P.defaultAttributeValues;for(const B in W){const q=W[B];if(q.location>=0){let ot=U[B];if(ot===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),ot!==void 0){const Q=ot.normalized,O=ot.itemSize,rt=t.get(ot);if(rt===void 0)continue;const ut=rt.buffer,ct=rt.type,dt=rt.bytesPerElement,F=ct===n.INT||ct===n.UNSIGNED_INT||ot.gpuType===sh;if(ot.isInterleavedBufferAttribute){const H=ot.data,it=H.stride,mt=ot.offset;if(H.isInstancedInterleavedBuffer){for(let ht=0;ht<q.locationSize;ht++)u(q.location+ht,H.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ht=0;ht<q.locationSize;ht++)p(q.location+ht);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let ht=0;ht<q.locationSize;ht++)M(q.location+ht,O/q.locationSize,ct,Q,it*dt,(mt+O/q.locationSize*ht)*dt,F)}else{if(ot.isInstancedBufferAttribute){for(let H=0;H<q.locationSize;H++)u(q.location+H,ot.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let H=0;H<q.locationSize;H++)p(q.location+H);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let H=0;H<q.locationSize;H++)M(q.location+H,O/q.locationSize,ct,Q,O*dt,O/q.locationSize*H*dt,F)}}else if(K!==void 0){const Q=K[B];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(q.location,Q);break;case 3:n.vertexAttrib3fv(q.location,Q);break;case 4:n.vertexAttrib4fv(q.location,Q);break;default:n.vertexAttrib1fv(q.location,Q)}}}}b()}function _(){C();for(const T in i){const P=i[T];for(const N in P){const z=P[N];for(const U in z)f(z[U].object),delete z[U];delete P[N]}delete i[T]}}function y(T){if(i[T.id]===void 0)return;const P=i[T.id];for(const N in P){const z=P[N];for(const U in z)f(z[U].object),delete z[U];delete P[N]}delete i[T.id]}function w(T){for(const P in i){const N=i[P];if(N[T.id]===void 0)continue;const z=N[T.id];for(const U in z)f(z[U].object),delete z[U];delete N[T.id]}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function Tg(n,t,e){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function o(c,f,m){m!==0&&(n.drawArraysInstanced(i,c,f,m),e.update(f,i,m))}function a(c,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,m);let d=0;for(let g=0;g<m;g++)d+=f[g];e.update(d,i,1)}function l(c,f,m,h){if(m===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],f[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,m);let g=0;for(let v=0;v<m;v++)g+=f[v]*h[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==qn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===Go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==fi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==hi&&!C)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const m=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:_,maxSamples:y}}function Ag(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Gi,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){const d=m.length!==0||h||i!==0||s;return s=h,i=m.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=f(m,h,0)},this.setState=function(m,h,d){const g=m.clippingPlanes,v=m.clipIntersection,p=m.clipShadows,u=n.get(m);if(!s||g===null||g.length===0||r&&!p)r?f(null):c();else{const b=r?0:i,M=b*4;let x=u.clippingState||null;l.value=x,x=f(g,h,M,d);for(let _=0;_!==M;++_)x[_]=e[_];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(m,h,d,g){const v=m!==null?m.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const u=d+v*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<u)&&(p=new Float32Array(u));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(m[M]).applyMatrix4(b,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Rg(n){let t=new WeakMap;function e(o,a){return a===cl?o.mapping=Ur:a===ll&&(o.mapping=Nr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===cl||a===ll)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new T0(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Mr=4,Su=[.125,.215,.35,.446,.526,.582],ys=20,Lc=new qf,yu=new Kt;let Ic=null,Uc=0,Nc=0,Fc=!1;const Ms=(1+Math.sqrt(5))/2,cr=1/Ms,bu=[new J(-Ms,cr,0),new J(Ms,cr,0),new J(-cr,0,Ms),new J(cr,0,Ms),new J(0,Ms,-cr),new J(0,Ms,cr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Cg=new J;class Eu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Cg}=r;Ic=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ic,Uc,Nc),this._renderer.xr.enabled=Fc,t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ic=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Go,format:qn,colorSpace:Fr,depthBuffer:!1},s=Tu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(r)),this._blurMaterial=Dg(r,t,e)}return s}_compileMaterial(t){const e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,Lc)}_sceneToCubeUV(t,e,i,s,r){const l=new Pn(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,h=m.autoClear,d=m.toneMapping;m.getClearColor(yu),m.toneMapping=Ki,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));const v=new Wr({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),p=new Oe(new Os,v);let u=!1;const b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,u=!0):(v.color.copy(yu),u=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[M],r.y,r.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[M]));const _=this._cubeSize;va(s,x*_,M>2?_:0,_,_),m.setRenderTarget(s),u&&m.render(p,l),m.render(t,l)}p.geometry.dispose(),p.material.dispose(),m.toneMapping=d,m.autoClear=h,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ur||t.mapping===Nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;va(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Lc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(s-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,m=new Oe(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),v=r/g,p=isFinite(r)?1+Math.floor(f*v):ys;p>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ys}`);const u=[];let b=0;for(let w=0;w<ys;++w){const C=w/v,E=Math.exp(-C*C/2);u.push(E),w===0?b+=E:w<p&&(b+=2*E)}for(let w=0;w<u.length;w++)u[w]=u[w]/b;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=u,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;const x=this._sizeLods[s],_=3*x*(s>M-Mr?s-M+Mr:0),y=4*(this._cubeSize-x);va(e,_,y,3*x,2*x),l.setRenderTarget(e),l.render(m,Lc)}}function Pg(n){const t=[],e=[],i=[];let s=n;const r=n-Mr+1+Su.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Mr?l=Su[o-n+Mr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,m=1+c,h=[f,f,m,f,m,m,f,f,m,m,f,m],d=6,g=6,v=3,p=2,u=1,b=new Float32Array(v*g*d),M=new Float32Array(p*g*d),x=new Float32Array(u*g*d);for(let y=0;y<d;y++){const w=y%3*2/3-1,C=y>2?0:-1,E=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];b.set(E,v*g*y),M.set(h,p*g*y);const T=[y,y,y,y,y,y];x.set(T,u*g*y)}const _=new fn;_.setAttribute("position",new yn(b,v)),_.setAttribute("uv",new yn(M,p)),_.setAttribute("faceIndex",new yn(x,u)),t.push(_),s>Mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Tu(n,t,e){const i=new Us(n,t,e);return i.texture.mapping=Za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function va(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dg(n,t,e){const i=new Float32Array(ys),s=new J(0,1,0);return new es({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function wu(){return new es({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Au(){return new es({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function Lg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===cl||l===ll,f=l===Ur||l===Nr;if(c||f){let m=t.get(a);const h=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Eu(n)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Eu(n)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ig(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Oo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ug(n,t,e,i){const s={},r=new WeakMap;function o(m){const h=m.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(m,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(m){const h=m.attributes;for(const d in h)t.update(h[d],n.ARRAY_BUFFER)}function c(m){const h=[],d=m.index,g=m.attributes.position;let v=0;if(d!==null){const b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){const _=b[M+0],y=b[M+1],w=b[M+2];h.push(_,y,y,w,w,_)}}else if(g!==void 0){const b=g.array;v=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){const _=M+0,y=M+1,w=M+2;h.push(_,y,y,w,w,_)}}else return;const p=new(Pf(h)?Nf:Uf)(h,1);p.version=v;const u=r.get(m);u&&t.remove(u),r.set(m,p)}function f(m){const h=r.get(m);if(h){const d=m.index;d!==null&&h.version<d.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function Ng(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,h*o,g),e.update(d,i,g))}function f(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,g);let p=0;for(let u=0;u<g;u++)p+=d[u];e.update(p,i,1)}function m(h,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h.length;u++)c(h[u]/o,d[u],v[u]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,v,0,g);let u=0;for(let b=0;b<g;b++)u+=d[b]*v[b];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function Fg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Og(n,t,e){const i=new WeakMap,s=new be;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==m){let T=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var d=T;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*y*4*m),C=new Df(w,_,y,m);C.type=hi,C.needsUpdate=!0;const E=x*4;for(let P=0;P<m;P++){const N=u[P],z=b[P],U=M[P],W=_*y*4*P;for(let K=0;K<N.count;K++){const B=K*E;g===!0&&(s.fromBufferAttribute(N,K),w[W+B+0]=s.x,w[W+B+1]=s.y,w[W+B+2]=s.z,w[W+B+3]=0),v===!0&&(s.fromBufferAttribute(z,K),w[W+B+4]=s.x,w[W+B+5]=s.y,w[W+B+6]=s.z,w[W+B+7]=0),p===!0&&(s.fromBufferAttribute(U,K),w[W+B+8]=s.x,w[W+B+9]=s.y,w[W+B+10]=s.z,w[W+B+11]=U.itemSize===4?s.w:1)}}h={count:m,texture:C,size:new Vt(_,y)},i.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function kg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,m=t.get(l,f);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return m}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const $f=new ke,Ru=new Gf(1,1),jf=new Df,Zf=new c0,Kf=new kf,Cu=[],Pu=[],Du=new Float32Array(16),Lu=new Float32Array(9),Iu=new Float32Array(4);function Xr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ja(n,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function Gg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),ze(e,i)}}function Wg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Lu.set(i),n.uniformMatrix3fv(this.addr,!1,Lu),ze(e,i)}}function Xg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),ze(e,i)}}function qg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function $g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function Zg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function t_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ru.compareFunction=Cf,r=Ru):r=$f,e.setTexture2D(t||r,s)}function e_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zf,s)}function n_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Kf,s)}function i_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jf,s)}function s_(n){switch(n){case 5126:return Bg;case 35664:return zg;case 35665:return Hg;case 35666:return Vg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return $g;case 35669:case 35673:return jg;case 5125:return Zg;case 36294:return Kg;case 36295:return Jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(n,t){n.uniform1fv(this.addr,t)}function o_(n,t){const e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function a_(n,t){const e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function c_(n,t){const e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function l_(n,t){const e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function h_(n,t){const e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function u_(n,t){const e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function f_(n,t){n.uniform1iv(this.addr,t)}function d_(n,t){n.uniform2iv(this.addr,t)}function p_(n,t){n.uniform3iv(this.addr,t)}function m_(n,t){n.uniform4iv(this.addr,t)}function g_(n,t){n.uniform1uiv(this.addr,t)}function __(n,t){n.uniform2uiv(this.addr,t)}function x_(n,t){n.uniform3uiv(this.addr,t)}function M_(n,t){n.uniform4uiv(this.addr,t)}function v_(n,t,e){const i=this.cache,s=t.length,r=Ja(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$f,r[o])}function S_(n,t,e){const i=this.cache,s=t.length,r=Ja(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zf,r[o])}function y_(n,t,e){const i=this.cache,s=t.length,r=Ja(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kf,r[o])}function b_(n,t,e){const i=this.cache,s=t.length,r=Ja(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jf,r[o])}function E_(n){switch(n){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return __;case 36295:return x_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}class T_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}}class w_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}}class A_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Oc=/(\w+)(\])?(\[|\.)?/g;function Uu(n,t){n.seq.push(t),n.map[t.id]=t}function R_(n,t,e){const i=n.name,s=i.length;for(Oc.lastIndex=0;;){const r=Oc.exec(i),o=Oc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uu(e,c===void 0?new T_(a,n,t):new w_(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new A_(a),Uu(e,m)),e=m}}}class Na{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);R_(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Nu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const C_=37297;let P_=0;function D_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Fu=new Yt;function L_(n){se._getMatrix(Fu,se.workingColorSpace,n);const t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Oa:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ou(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+D_(n.getShaderSource(t),a)}else return r}function I_(n,t){const e=L_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U_(n,t){let e;switch(t){case Sp:e="Linear";break;case yp:e="Reinhard";break;case bp:e="Cineon";break;case Ep:e="ACESFilmic";break;case wp:e="AgX";break;case Ap:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sa=new J;function N_(){se.getLuminanceCoefficients(Sa);const n=Sa.x.toFixed(4),t=Sa.y.toFixed(4),e=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function O_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _o(n){return n!==""}function ku(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(n){return n.replace(B_,H_)}const z_=new Map;function H_(n,t){let e=$t[t];if(e===void 0){const i=z_.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}const V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(n){return n.replace(V_,G_)}function G_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function W_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===tp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function X_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ur:case Nr:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Nr&&(t="ENVMAP_MODE_REFRACTION"),t}function Y_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ih:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case vp:t="ENVMAP_BLENDING_ADD";break}return t}function $_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function j_(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=W_(e),c=X_(e),f=q_(e),m=Y_(e),h=$_(e),d=F_(e),g=O_(r),v=s.createProgram();let p,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_o).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_o).join(`
`),u.length>0&&(u+=`
`)):(p=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),u=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ki?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,I_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),o=Wl(o),o=ku(o,e),o=Bu(o,e),a=Wl(a),a=ku(a,e),a=Bu(a,e),o=zu(o),a=zu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=b+p+o,x=b+u+a,_=Nu(s,s.VERTEX_SHADER,M),y=Nu(s,s.FRAGMENT_SHADER,x);s.attachShader(v,_),s.attachShader(v,y),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(y)||"",W=N.trim(),K=z.trim(),B=U.trim();let q=!0,ot=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,_,y);else{const Q=Ou(s,_,"vertex"),O=Ou(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+Q+`
`+O)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(K===""||B==="")&&(ot=!1);ot&&(P.diagnostics={runnable:q,programLog:W,vertexShader:{log:K,prefix:p},fragmentShader:{log:B,prefix:u}})}s.deleteShader(_),s.deleteShader(y),C=new Na(s,v),E=k_(s,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,C_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=y,this}let Z_=0;class K_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new J_(t),e.set(t,i)),i}}class J_{constructor(t){this.id=Z_++,this.code=t,this.usedTimes=0}}function Q_(n,t,e,i,s,r,o){const a=new Lf,l=new K_,c=new Set,f=[],m=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,T,P,N,z){const U=N.fog,W=z.geometry,K=E.isMeshStandardMaterial?N.environment:null,B=(E.isMeshStandardMaterial?e:t).get(E.envMap||K),q=B&&B.mapping===Za?B.image.height:null,ot=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const Q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,O=Q!==void 0?Q.length:0;let rt=0;W.morphAttributes.position!==void 0&&(rt=1),W.morphAttributes.normal!==void 0&&(rt=2),W.morphAttributes.color!==void 0&&(rt=3);let ut,ct,dt,F;if(ot){const jt=oi[ot];ut=jt.vertexShader,ct=jt.fragmentShader}else ut=E.vertexShader,ct=E.fragmentShader,l.update(E),dt=l.getVertexShaderID(E),F=l.getFragmentShaderID(E);const H=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),mt=z.isInstancedMesh===!0,ht=z.isBatchedMesh===!0,Lt=!!E.map,Ft=!!E.matcap,D=!!B,Nt=!!E.aoMap,L=!!E.lightMap,V=!!E.bumpMap,I=!!E.normalMap,Z=!!E.displacementMap,G=!!E.emissiveMap,$=!!E.metalnessMap,xt=!!E.roughnessMap,vt=E.anisotropy>0,R=E.clearcoat>0,S=E.dispersion>0,X=E.iridescence>0,et=E.sheen>0,at=E.transmission>0,tt=vt&&!!E.anisotropyMap,Tt=R&&!!E.clearcoatMap,gt=R&&!!E.clearcoatNormalMap,wt=R&&!!E.clearcoatRoughnessMap,Dt=X&&!!E.iridescenceMap,ft=X&&!!E.iridescenceThicknessMap,Et=et&&!!E.sheenColorMap,Ct=et&&!!E.sheenRoughnessMap,bt=!!E.specularMap,Mt=!!E.specularColorMap,zt=!!E.specularIntensityMap,k=at&&!!E.transmissionMap,_t=at&&!!E.thicknessMap,yt=!!E.gradientMap,Pt=!!E.alphaMap,pt=E.alphaTest>0,lt=!!E.alphaHash,It=!!E.extensions;let Wt=Ki;E.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Wt=n.toneMapping);const ee={shaderID:ot,shaderType:E.type,shaderName:E.name,vertexShader:ut,fragmentShader:ct,defines:E.defines,customVertexShaderID:dt,customFragmentShaderID:F,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ht,batchingColor:ht&&z._colorsTexture!==null,instancing:mt,instancingColor:mt&&z.instanceColor!==null,instancingMorph:mt&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Fr,alphaToCoverage:!!E.alphaToCoverage,map:Lt,matcap:Ft,envMap:D,envMapMode:D&&B.mapping,envMapCubeUVHeight:q,aoMap:Nt,lightMap:L,bumpMap:V,normalMap:I,displacementMap:h&&Z,emissiveMap:G,normalMapObjectSpace:I&&E.normalMapType===Dp,normalMapTangentSpace:I&&E.normalMapType===Rf,metalnessMap:$,roughnessMap:xt,anisotropy:vt,anisotropyMap:tt,clearcoat:R,clearcoatMap:Tt,clearcoatNormalMap:gt,clearcoatRoughnessMap:wt,dispersion:S,iridescence:X,iridescenceMap:Dt,iridescenceThicknessMap:ft,sheen:et,sheenColorMap:Et,sheenRoughnessMap:Ct,specularMap:bt,specularColorMap:Mt,specularIntensityMap:zt,transmission:at,transmissionMap:k,thicknessMap:_t,gradientMap:yt,opaque:E.transparent===!1&&E.blending===Cs&&E.alphaToCoverage===!1,alphaMap:Pt,alphaTest:pt,alphaHash:lt,combine:E.combine,mapUv:Lt&&v(E.map.channel),aoMapUv:Nt&&v(E.aoMap.channel),lightMapUv:L&&v(E.lightMap.channel),bumpMapUv:V&&v(E.bumpMap.channel),normalMapUv:I&&v(E.normalMap.channel),displacementMapUv:Z&&v(E.displacementMap.channel),emissiveMapUv:G&&v(E.emissiveMap.channel),metalnessMapUv:$&&v(E.metalnessMap.channel),roughnessMapUv:xt&&v(E.roughnessMap.channel),anisotropyMapUv:tt&&v(E.anisotropyMap.channel),clearcoatMapUv:Tt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(E.sheenRoughnessMap.channel),specularMapUv:bt&&v(E.specularMap.channel),specularColorMapUv:Mt&&v(E.specularColorMap.channel),specularIntensityMapUv:zt&&v(E.specularIntensityMap.channel),transmissionMapUv:k&&v(E.transmissionMap.channel),thicknessMapUv:_t&&v(E.thicknessMap.channel),alphaMapUv:Pt&&v(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(I||vt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(Lt||Pt),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:it,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:rt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Lt&&E.map.isVideoTexture===!0&&se.getTransfer(E.map.colorSpace)===he,decodeVideoTextureEmissive:G&&E.emissiveMap.isVideoTexture===!0&&se.getTransfer(E.emissiveMap.colorSpace)===he,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ai,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:It&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&E.extensions.multiDraw===!0||ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function u(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)T.push(P),T.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(b(T,E),M(T,E),T.push(n.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function b(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function M(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const T=g[E.type];let P;if(T){const N=oi[T];P=S0.clone(N.uniforms)}else P=E.uniforms;return P}function _(E,T){let P;for(let N=0,z=f.length;N<z;N++){const U=f[N];if(U.cacheKey===T){P=U,++P.usedTimes;break}}return P===void 0&&(P=new j_(n,T,E,r),f.push(P)),P}function y(E){if(--E.usedTimes===0){const T=f.indexOf(E);f[T]=f[f.length-1],f.pop(),E.destroy()}}function w(E){l.remove(E)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:f,dispose:C}}function tx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Vu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m,h,d,g,v,p){let u=n[t];return u===void 0?(u={id:m.id,object:m,geometry:h,material:d,groupOrder:g,renderOrder:m.renderOrder,z:v,group:p},n[t]=u):(u.id=m.id,u.object=m,u.geometry=h,u.material=d,u.groupOrder=g,u.renderOrder=m.renderOrder,u.z=v,u.group=p),t++,u}function a(m,h,d,g,v,p){const u=o(m,h,d,g,v,p);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(m,h,d,g,v,p){const u=o(m,h,d,g,v,p);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function c(m,h){e.length>1&&e.sort(m||ex),i.length>1&&i.sort(h||Vu),s.length>1&&s.sort(h||Vu)}function f(){for(let m=t,h=n.length;m<h;m++){const d=n[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function nx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Gu,n.set(i,[o])):s>=r.length?(o=new Gu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ix(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new Kt};break;case"SpotLight":e={position:new J,direction:new J,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function sx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let rx=0;function ox(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ax(n){const t=new ix,e=sx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);const s=new J,r=new me,o=new me;function a(c){let f=0,m=0,h=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,v=0,p=0,u=0,b=0,M=0,x=0,_=0,y=0,w=0;c.sort(ox);for(let E=0,T=c.length;E<T;E++){const P=c[E],N=P.color,z=P.intensity,U=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=N.r*z,m+=N.g*z,h+=N.b*z;else if(P.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(P.sh.coefficients[K],z);w++}else if(P.isDirectionalLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const B=P.shadow,q=e.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=P.shadow.matrix,b++}i.directional[d]=K,d++}else if(P.isSpotLight){const K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(N).multiplyScalar(z),K.distance=U,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[v]=K;const B=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,B.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[v]=B.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=W,x++}v++}else if(P.isRectAreaLight){const K=t.get(P);K.color.copy(N).multiplyScalar(z),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=K,p++}else if(P.isPointLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){const B=P.shadow,q=e.get(P);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=K,g++}else if(P.isHemisphereLight){const K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(z),K.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[u]=K,u++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=h;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==u||C.numDirectionalShadows!==b||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==_||C.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=u,C.numDirectionalShadows=b,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=_,C.numLightProbes=w,i.version=rx++)}function l(c,f){let m=0,h=0,d=0,g=0,v=0;const p=f.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){const M=c[u];if(M.isDirectionalLight){const x=i.directional[m];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(M.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=i.point[h];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function Wu(n){const t=new ax(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function cx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Wu(n),t.set(s,[a])):r>=o.length?(a=new Wu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`;function ux(n,t,e){let i=new mh;const s=new Vt,r=new Vt,o=new be,a=new U0({depthPacking:Pp}),l=new N0,c={},f=e.maxTextureSize,m={[ts]:un,[un]:ts,[ai]:ai},h=new es({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:lx,fragmentShader:hx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Oe(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let u=this.type;this.render=function(y,w,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;const E=n.getRenderTarget(),T=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Zi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=u!==yi&&this.type===yi,U=u===yi&&this.type!==yi;for(let W=0,K=y.length;W<K;W++){const B=y[W],q=B.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const ot=q.getFrameExtents();if(s.multiply(ot),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ot.x),s.x=r.x*ot.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ot.y),s.y=r.y*ot.y,q.mapSize.y=r.y)),q.map===null||z===!0||U===!0){const O=this.type!==yi?{minFilter:an,magFilter:an}:{};q.map!==null&&q.map.dispose(),q.map=new Us(s.x,s.y,O),q.map.texture.name=B.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();const Q=q.getViewportCount();for(let O=0;O<Q;O++){const rt=q.getViewport(O);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),N.viewport(o),q.updateMatrices(B,O),i=q.getFrustum(),x(w,C,q.camera,B,this.type)}q.isPointLightShadow!==!0&&this.type===yi&&b(q,C),q.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(E,T,P)};function b(y,w){const C=t.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Us(s.x,s.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(w,null,C,h,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(w,null,C,d,v,null)}function M(y,w,C,E){let T=null;const P=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)T=P;else if(T=C.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const N=T.uuid,z=w.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let W=U[z];W===void 0&&(W=T.clone(),U[z]=W,w.addEventListener("dispose",_)),T=W}if(T.visible=w.visible,T.wireframe=w.wireframe,E===yi?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:m[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=n.properties.get(T);N.light=C}return T}function x(y,w,C,E,T){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&T===yi)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const z=t.update(y),U=y.material;if(Array.isArray(U)){const W=z.groups;for(let K=0,B=W.length;K<B;K++){const q=W[K],ot=U[q.materialIndex];if(ot&&ot.visible){const Q=M(y,ot,E,T);y.onBeforeShadow(n,y,w,C,z,Q,q),n.renderBufferDirect(C,null,z,Q,y,q),y.onAfterShadow(n,y,w,C,z,Q,q)}}}else if(U.visible){const W=M(y,U,E,T);y.onBeforeShadow(n,y,w,C,z,W,null),n.renderBufferDirect(C,null,z,W,y,null),y.onAfterShadow(n,y,w,C,z,W,null)}}const N=y.children;for(let z=0,U=N.length;z<U;z++)x(N[z],w,C,E,T)}function _(y){y.target.removeEventListener("dispose",_);for(const C in c){const E=c[C],T=y.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const fx={[el]:nl,[il]:ol,[sl]:al,[Ir]:rl,[nl]:el,[ol]:il,[al]:sl,[rl]:Ir};function dx(n,t){function e(){let k=!1;const _t=new be;let yt=null;const Pt=new be(0,0,0,0);return{setMask:function(pt){yt!==pt&&!k&&(n.colorMask(pt,pt,pt,pt),yt=pt)},setLocked:function(pt){k=pt},setClear:function(pt,lt,It,Wt,ee){ee===!0&&(pt*=Wt,lt*=Wt,It*=Wt),_t.set(pt,lt,It,Wt),Pt.equals(_t)===!1&&(n.clearColor(pt,lt,It,Wt),Pt.copy(_t))},reset:function(){k=!1,yt=null,Pt.set(-1,0,0,0)}}}function i(){let k=!1,_t=!1,yt=null,Pt=null,pt=null;return{setReversed:function(lt){if(_t!==lt){const It=t.get("EXT_clip_control");lt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),_t=lt;const Wt=pt;pt=null,this.setClear(Wt)}},getReversed:function(){return _t},setTest:function(lt){lt?H(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(lt){yt!==lt&&!k&&(n.depthMask(lt),yt=lt)},setFunc:function(lt){if(_t&&(lt=fx[lt]),Pt!==lt){switch(lt){case el:n.depthFunc(n.NEVER);break;case nl:n.depthFunc(n.ALWAYS);break;case il:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case rl:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=lt}},setLocked:function(lt){k=lt},setClear:function(lt){pt!==lt&&(_t&&(lt=1-lt),n.clearDepth(lt),pt=lt)},reset:function(){k=!1,yt=null,Pt=null,pt=null,_t=!1}}}function s(){let k=!1,_t=null,yt=null,Pt=null,pt=null,lt=null,It=null,Wt=null,ee=null;return{setTest:function(jt){k||(jt?H(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(jt){_t!==jt&&!k&&(n.stencilMask(jt),_t=jt)},setFunc:function(jt,qe,qt){(yt!==jt||Pt!==qe||pt!==qt)&&(n.stencilFunc(jt,qe,qt),yt=jt,Pt=qe,pt=qt)},setOp:function(jt,qe,qt){(lt!==jt||It!==qe||Wt!==qt)&&(n.stencilOp(jt,qe,qt),lt=jt,It=qe,Wt=qt)},setLocked:function(jt){k=jt},setClear:function(jt){ee!==jt&&(n.clearStencil(jt),ee=jt)},reset:function(){k=!1,_t=null,yt=null,Pt=null,pt=null,lt=null,It=null,Wt=null,ee=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let f={},m={},h=new WeakMap,d=[],g=null,v=!1,p=null,u=null,b=null,M=null,x=null,_=null,y=null,w=new Kt(0,0,0),C=0,E=!1,T=null,P=null,N=null,z=null,U=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,B=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),K=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),K=B>=2);let ot=null,Q={};const O=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),ut=new be().fromArray(O),ct=new be().fromArray(rt);function dt(k,_t,yt,Pt){const pt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(k,lt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<yt;It++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(_t+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return lt}const F={};F[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(Ir),V(!1),I(Bh),H(n.CULL_FACE),Nt(Zi);function H(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function it(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function mt(k,_t){return m[k]!==_t?(n.bindFramebuffer(k,_t),m[k]=_t,k===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=_t),k===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function ht(k,_t){let yt=d,Pt=!1;if(k){yt=h.get(_t),yt===void 0&&(yt=[],h.set(_t,yt));const pt=k.textures;if(yt.length!==pt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,It=pt.length;lt<It;lt++)yt[lt]=n.COLOR_ATTACHMENT0+lt;yt.length=pt.length,Pt=!0}}else yt[0]!==n.BACK&&(yt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(yt)}function Lt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const Ft={[Ss]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};Ft[sp]=n.MIN,Ft[rp]=n.MAX;const D={[op]:n.ZERO,[ap]:n.ONE,[cp]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[hp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[up]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[_p]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function Nt(k,_t,yt,Pt,pt,lt,It,Wt,ee,jt){if(k===Zi){v===!0&&(it(n.BLEND),v=!1);return}if(v===!1&&(H(n.BLEND),v=!0),k!==ep){if(k!==p||jt!==E){if((u!==Ss||x!==Ss)&&(n.blendEquation(n.FUNC_ADD),u=Ss,x=Ss),jt)switch(k){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Do:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Do:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,M=null,_=null,y=null,w.set(0,0,0),C=0,p=k,E=jt}return}pt=pt||_t,lt=lt||yt,It=It||Pt,(_t!==u||pt!==x)&&(n.blendEquationSeparate(Ft[_t],Ft[pt]),u=_t,x=pt),(yt!==b||Pt!==M||lt!==_||It!==y)&&(n.blendFuncSeparate(D[yt],D[Pt],D[lt],D[It]),b=yt,M=Pt,_=lt,y=It),(Wt.equals(w)===!1||ee!==C)&&(n.blendColor(Wt.r,Wt.g,Wt.b,ee),w.copy(Wt),C=ee),p=k,E=!1}function L(k,_t){k.side===ai?it(n.CULL_FACE):H(n.CULL_FACE);let yt=k.side===un;_t&&(yt=!yt),V(yt),k.blending===Cs&&k.transparent===!1?Nt(Zi):Nt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Pt=k.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),G(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function V(k){T!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),T=k)}function I(k){k!==Jd?(H(n.CULL_FACE),k!==P&&(k===Bh?n.cullFace(n.BACK):k===Qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),P=k}function Z(k){k!==N&&(K&&n.lineWidth(k),N=k)}function G(k,_t,yt){k?(H(n.POLYGON_OFFSET_FILL),(z!==_t||U!==yt)&&(n.polygonOffset(_t,yt),z=_t,U=yt)):it(n.POLYGON_OFFSET_FILL)}function $(k){k?H(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function xt(k){k===void 0&&(k=n.TEXTURE0+W-1),ot!==k&&(n.activeTexture(k),ot=k)}function vt(k,_t,yt){yt===void 0&&(ot===null?yt=n.TEXTURE0+W-1:yt=ot);let Pt=Q[yt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Q[yt]=Pt),(Pt.type!==k||Pt.texture!==_t)&&(ot!==yt&&(n.activeTexture(yt),ot=yt),n.bindTexture(k,_t||F[k]),Pt.type=k,Pt.texture=_t)}function R(){const k=Q[ot];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(k){ut.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ut.copy(k))}function Ct(k){ct.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ct.copy(k))}function bt(k,_t){let yt=c.get(_t);yt===void 0&&(yt=new WeakMap,c.set(_t,yt));let Pt=yt.get(k);Pt===void 0&&(Pt=n.getUniformBlockIndex(_t,k.name),yt.set(k,Pt))}function Mt(k,_t){const Pt=c.get(_t).get(k);l.get(_t)!==Pt&&(n.uniformBlockBinding(_t,Pt,k.__bindingPointIndex),l.set(_t,Pt))}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ot=null,Q={},m={},h=new WeakMap,d=[],g=null,v=!1,p=null,u=null,b=null,M=null,x=null,_=null,y=null,w=new Kt(0,0,0),C=0,E=!1,T=null,P=null,N=null,z=null,U=null,ut.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:it,bindFramebuffer:mt,drawBuffers:ht,useProgram:Lt,setBlending:Nt,setMaterial:L,setFlipSided:V,setCullFace:I,setLineWidth:Z,setPolygonOffset:G,setScissorTest:$,activeTexture:xt,bindTexture:vt,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:X,texImage2D:Dt,texImage3D:ft,updateUBOMapping:bt,uniformBlockBinding:Mt,texStorage2D:gt,texStorage3D:wt,texSubImage2D:et,texSubImage3D:at,compressedTexSubImage2D:tt,compressedTexSubImage3D:Tt,scissor:Et,viewport:Ct,reset:zt}}function px(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,f=new WeakMap;let m;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Ba("canvas")}function v(R,S,X){let et=1;const at=vt(R);if((at.width>X||at.height>X)&&(et=X/Math.max(at.width,at.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const tt=Math.floor(et*at.width),Tt=Math.floor(et*at.height);m===void 0&&(m=g(tt,Tt));const gt=S?g(tt,Tt):m;return gt.width=tt,gt.height=Tt,gt.getContext("2d").drawImage(R,0,0,tt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+Tt+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function p(R){return R.generateMipmaps}function u(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,S,X,et,at=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=S;if(S===n.RED&&(X===n.FLOAT&&(tt=n.R32F),X===n.HALF_FLOAT&&(tt=n.R16F),X===n.UNSIGNED_BYTE&&(tt=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.R8UI),X===n.UNSIGNED_SHORT&&(tt=n.R16UI),X===n.UNSIGNED_INT&&(tt=n.R32UI),X===n.BYTE&&(tt=n.R8I),X===n.SHORT&&(tt=n.R16I),X===n.INT&&(tt=n.R32I)),S===n.RG&&(X===n.FLOAT&&(tt=n.RG32F),X===n.HALF_FLOAT&&(tt=n.RG16F),X===n.UNSIGNED_BYTE&&(tt=n.RG8)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RG8UI),X===n.UNSIGNED_SHORT&&(tt=n.RG16UI),X===n.UNSIGNED_INT&&(tt=n.RG32UI),X===n.BYTE&&(tt=n.RG8I),X===n.SHORT&&(tt=n.RG16I),X===n.INT&&(tt=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),X===n.UNSIGNED_INT&&(tt=n.RGB32UI),X===n.BYTE&&(tt=n.RGB8I),X===n.SHORT&&(tt=n.RGB16I),X===n.INT&&(tt=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),X===n.UNSIGNED_INT&&(tt=n.RGBA32UI),X===n.BYTE&&(tt=n.RGBA8I),X===n.SHORT&&(tt=n.RGBA16I),X===n.INT&&(tt=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),S===n.RGBA){const Tt=at?Oa:se.getTransfer(et);X===n.FLOAT&&(tt=n.RGBA32F),X===n.HALF_FLOAT&&(tt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(tt=Tt===he?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,S){let X;return R?S===null||S===Ls||S===Io?X=n.DEPTH24_STENCIL8:S===hi?X=n.DEPTH32F_STENCIL8:S===Lo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ls||S===Io?X=n.DEPTH_COMPONENT24:S===hi?X=n.DEPTH_COMPONENT32F:S===Lo&&(X=n.DEPTH_COMPONENT16),X}function _(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==Xn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function y(R){const S=R.target;S.removeEventListener("dispose",y),C(S),S.isVideoTexture&&f.delete(S)}function w(R){const S=R.target;S.removeEventListener("dispose",w),T(S)}function C(R){const S=i.get(R);if(S.__webglInit===void 0)return;const X=R.source,et=h.get(X);if(et){const at=et[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(R),Object.keys(et).length===0&&h.delete(X)}i.remove(R)}function E(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const X=R.source,et=h.get(X);delete et[S.__cacheKey],o.memory.textures--}function T(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let at=0;at<S.__webglFramebuffer[et].length;at++)n.deleteFramebuffer(S.__webglFramebuffer[et][at]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=R.textures;for(let et=0,at=X.length;et<at;et++){const tt=i.get(X[et]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(X[et])}i.remove(R)}let P=0;function N(){P=0}function z(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function U(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function W(R,S){const X=i.get(R);if(R.isVideoTexture&&$(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const et=R.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(X,R,S);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function K(R,S){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){F(X,R,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function B(R,S){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){F(X,R,S);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function q(R,S){const X=i.get(R);if(R.version>0&&X.__version!==R.version){H(X,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}const ot={[hl]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},Q={[an]:n.NEAREST,[Rp]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[ac]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},O={[Lp]:n.NEVER,[kp]:n.ALWAYS,[Ip]:n.LESS,[Cf]:n.LEQUAL,[Up]:n.EQUAL,[Op]:n.GEQUAL,[Np]:n.GREATER,[Fp]:n.NOTEQUAL};function rt(R,S){if(S.type===hi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Xn||S.magFilter===ac||S.magFilter===go||S.magFilter===ws||S.minFilter===Xn||S.minFilter===ac||S.minFilter===go||S.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ot[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ot[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ot[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Q[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Q[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,O[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==go&&S.minFilter!==ws||S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ut(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",y));const et=S.source;let at=h.get(et);at===void 0&&(at={},h.set(et,at));const tt=U(S);if(tt!==R.__cacheKey){at[tt]===void 0&&(at[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),at[tt].usedTimes++;const Tt=at[R.__cacheKey];Tt!==void 0&&(at[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&E(S)),R.__cacheKey=tt,R.__webglTexture=at[tt].texture}return X}function ct(R,S,X){return Math.floor(Math.floor(R/X)/S)}function dt(R,S,X,et){const tt=R.updateRanges;if(tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,et,S.data);else{tt.sort((ft,Et)=>ft.start-Et.start);let Tt=0;for(let ft=1;ft<tt.length;ft++){const Et=tt[Tt],Ct=tt[ft],bt=Et.start+Et.count,Mt=ct(Ct.start,S.width,4),zt=ct(Et.start,S.width,4);Ct.start<=bt+1&&Mt===zt&&ct(Ct.start+Ct.count-1,S.width,4)===Mt?Et.count=Math.max(Et.count,Ct.start+Ct.count-Et.start):(++Tt,tt[Tt]=Ct)}tt.length=Tt+1;const gt=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ft=0,Et=tt.length;ft<Et;ft++){const Ct=tt[ft],bt=Math.floor(Ct.start/4),Mt=Math.ceil(Ct.count/4),zt=bt%S.width,k=Math.floor(bt/S.width),_t=Mt,yt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,zt,k,_t,yt,X,et,S.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function F(R,S,X){let et=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=n.TEXTURE_3D);const at=ut(R,S),tt=S.source;e.bindTexture(et,R.__webglTexture,n.TEXTURE0+X);const Tt=i.get(tt);if(tt.version!==Tt.__version||at===!0){e.activeTexture(n.TEXTURE0+X);const gt=se.getPrimaries(se.workingColorSpace),wt=S.colorSpace===Wi?null:se.getPrimaries(S.colorSpace),Dt=S.colorSpace===Wi||gt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ft=v(S.image,!1,s.maxTextureSize);ft=xt(S,ft);const Et=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type);let bt=M(S.internalFormat,Et,Ct,S.colorSpace,S.isVideoTexture);rt(et,S);let Mt;const zt=S.mipmaps,k=S.isVideoTexture!==!0,_t=Tt.__version===void 0||at===!0,yt=tt.dataReady,Pt=_(S,ft);if(S.isDepthTexture)bt=x(S.format===No,S.type),_t&&(k?e.texStorage2D(n.TEXTURE_2D,1,bt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,bt,ft.width,ft.height,0,Et,Ct,null));else if(S.isDataTexture)if(zt.length>0){k&&_t&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,zt[0].width,zt[0].height);for(let pt=0,lt=zt.length;pt<lt;pt++)Mt=zt[pt],k?yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Mt.width,Mt.height,Et,Ct,Mt.data):e.texImage2D(n.TEXTURE_2D,pt,bt,Mt.width,Mt.height,0,Et,Ct,Mt.data);S.generateMipmaps=!1}else k?(_t&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,ft.width,ft.height),yt&&dt(S,ft,Et,Ct)):e.texImage2D(n.TEXTURE_2D,0,bt,ft.width,ft.height,0,Et,Ct,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){k&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,bt,zt[0].width,zt[0].height,ft.depth);for(let pt=0,lt=zt.length;pt<lt;pt++)if(Mt=zt[pt],S.format!==qn)if(Et!==null)if(k){if(yt)if(S.layerUpdates.size>0){const It=vu(Mt.width,Mt.height,S.format,S.type);for(const Wt of S.layerUpdates){const ee=Mt.data.subarray(Wt*It/Mt.data.BYTES_PER_ELEMENT,(Wt+1)*It/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Wt,Mt.width,Mt.height,1,Et,ee)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Mt.width,Mt.height,ft.depth,Et,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,bt,Mt.width,Mt.height,ft.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Mt.width,Mt.height,ft.depth,Et,Ct,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,bt,Mt.width,Mt.height,ft.depth,0,Et,Ct,Mt.data)}else{k&&_t&&e.texStorage2D(n.TEXTURE_2D,Pt,bt,zt[0].width,zt[0].height);for(let pt=0,lt=zt.length;pt<lt;pt++)Mt=zt[pt],S.format!==qn?Et!==null?k?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Mt.width,Mt.height,Et,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,bt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Mt.width,Mt.height,Et,Ct,Mt.data):e.texImage2D(n.TEXTURE_2D,pt,bt,Mt.width,Mt.height,0,Et,Ct,Mt.data)}else if(S.isDataArrayTexture)if(k){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,bt,ft.width,ft.height,ft.depth),yt)if(S.layerUpdates.size>0){const pt=vu(ft.width,ft.height,S.format,S.type);for(const lt of S.layerUpdates){const It=ft.data.subarray(lt*pt/ft.data.BYTES_PER_ELEMENT,(lt+1)*pt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,ft.width,ft.height,1,Et,Ct,It)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Et,Ct,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,ft.width,ft.height,ft.depth,0,Et,Ct,ft.data);else if(S.isData3DTexture)k?(_t&&e.texStorage3D(n.TEXTURE_3D,Pt,bt,ft.width,ft.height,ft.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Et,Ct,ft.data)):e.texImage3D(n.TEXTURE_3D,0,bt,ft.width,ft.height,ft.depth,0,Et,Ct,ft.data);else if(S.isFramebufferTexture){if(_t)if(k)e.texStorage2D(n.TEXTURE_2D,Pt,bt,ft.width,ft.height);else{let pt=ft.width,lt=ft.height;for(let It=0;It<Pt;It++)e.texImage2D(n.TEXTURE_2D,It,bt,pt,lt,0,Et,Ct,null),pt>>=1,lt>>=1}}else if(zt.length>0){if(k&&_t){const pt=vt(zt[0]);e.texStorage2D(n.TEXTURE_2D,Pt,bt,pt.width,pt.height)}for(let pt=0,lt=zt.length;pt<lt;pt++)Mt=zt[pt],k?yt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Et,Ct,Mt):e.texImage2D(n.TEXTURE_2D,pt,bt,Et,Ct,Mt);S.generateMipmaps=!1}else if(k){if(_t){const pt=vt(ft);e.texStorage2D(n.TEXTURE_2D,Pt,bt,pt.width,pt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Ct,ft)}else e.texImage2D(n.TEXTURE_2D,0,bt,Et,Ct,ft);p(S)&&u(et),Tt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function H(R,S,X){if(S.image.length!==6)return;const et=ut(R,S),at=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);const tt=i.get(at);if(at.version!==tt.__version||et===!0){e.activeTexture(n.TEXTURE0+X);const Tt=se.getPrimaries(se.workingColorSpace),gt=S.colorSpace===Wi?null:se.getPrimaries(S.colorSpace),wt=S.colorSpace===Wi||Tt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,ft=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let lt=0;lt<6;lt++)!Dt&&!ft?Et[lt]=v(S.image[lt],!0,s.maxCubemapSize):Et[lt]=ft?S.image[lt].image:S.image[lt],Et[lt]=xt(S,Et[lt]);const Ct=Et[0],bt=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),zt=M(S.internalFormat,bt,Mt,S.colorSpace),k=S.isVideoTexture!==!0,_t=tt.__version===void 0||et===!0,yt=at.dataReady;let Pt=_(S,Ct);rt(n.TEXTURE_CUBE_MAP,S);let pt;if(Dt){k&&_t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,zt,Ct.width,Ct.height);for(let lt=0;lt<6;lt++){pt=Et[lt].mipmaps;for(let It=0;It<pt.length;It++){const Wt=pt[It];S.format!==qn?bt!==null?k?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,0,0,Wt.width,Wt.height,bt,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,zt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,0,0,Wt.width,Wt.height,bt,Mt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,zt,Wt.width,Wt.height,0,bt,Mt,Wt.data)}}}else{if(pt=S.mipmaps,k&&_t){pt.length>0&&Pt++;const lt=vt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,zt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ft){k?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Et[lt].width,Et[lt].height,bt,Mt,Et[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,zt,Et[lt].width,Et[lt].height,0,bt,Mt,Et[lt].data);for(let It=0;It<pt.length;It++){const ee=pt[It].image[lt].image;k?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,0,0,ee.width,ee.height,bt,Mt,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,zt,ee.width,ee.height,0,bt,Mt,ee.data)}}else{k?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,bt,Mt,Et[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,zt,bt,Mt,Et[lt]);for(let It=0;It<pt.length;It++){const Wt=pt[It];k?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,0,0,bt,Mt,Wt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,zt,bt,Mt,Wt.image[lt])}}}p(S)&&u(n.TEXTURE_CUBE_MAP),tt.__version=at.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function it(R,S,X,et,at,tt){const Tt=r.convert(X.format,X.colorSpace),gt=r.convert(X.type),wt=M(X.internalFormat,Tt,gt,X.colorSpace),Dt=i.get(S),ft=i.get(X);if(ft.__renderTarget=S,!Dt.__hasExternalTextures){const Et=Math.max(1,S.width>>tt),Ct=Math.max(1,S.height>>tt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,wt,Et,Ct,S.depth,0,Tt,gt,null):e.texImage2D(at,tt,wt,Et,Ct,0,Tt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),G(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,at,ft.__webglTexture,0,Z(S)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,at,ft.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(R,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const et=S.depthTexture,at=et&&et.isDepthTexture?et.type:null,tt=x(S.stencilBuffer,at),Tt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=Z(S);G(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,tt,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,tt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,R)}else{const et=S.textures;for(let at=0;at<et.length;at++){const tt=et[at],Tt=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),wt=M(tt.internalFormat,Tt,gt,tt.colorSpace),Dt=Z(S);X&&G(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,wt,S.width,S.height):G(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,wt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,wt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(S.depthTexture);et.__renderTarget=S,(!et.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const at=et.__webglTexture,tt=Z(S);if(S.depthTexture.format===Uo)G(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(S.depthTexture.format===No)G(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Lt(R){const S=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const et=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){const at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",at)};et.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=et}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const et=R.texture.mipmaps;et&&et.length>0?ht(S.__webglFramebuffer[0],R):ht(S.__webglFramebuffer,R)}else if(X){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=n.createRenderbuffer(),mt(S.__webglDepthbuffer[et],R,!1);else{const at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,tt)}}else{const et=R.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),mt(S.__webglDepthbuffer,R,!1);else{const at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(R,S,X){const et=i.get(R);S!==void 0&&it(et.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Lt(R)}function D(R){const S=R.texture,X=i.get(R),et=i.get(S);R.addEventListener("dispose",w);const at=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=S.version,o.memory.textures++),tt){X.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[gt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)X.__webglFramebuffer[gt][wt]=n.createFramebuffer()}else X.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)X.__webglFramebuffer[gt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let gt=0,wt=at.length;gt<wt;gt++){const Dt=i.get(at[gt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&G(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){const wt=at[gt];X.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[gt]);const Dt=r.convert(wt.format,wt.colorSpace),ft=r.convert(wt.type),Et=M(wt.internalFormat,Dt,ft,wt.colorSpace,R.isXRRenderTarget===!0),Ct=Z(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,Et,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,X.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),rt(n.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)it(X.__webglFramebuffer[gt][wt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else it(X.__webglFramebuffer[gt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(S)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let gt=0,wt=at.length;gt<wt;gt++){const Dt=at[gt],ft=i.get(Dt);let Et=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Et=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ft.__webglTexture),rt(Et,Dt),it(X.__webglFramebuffer,R,Dt,n.COLOR_ATTACHMENT0+gt,Et,0),p(Dt)&&u(Et)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,et.__webglTexture),rt(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)it(X.__webglFramebuffer[wt],R,S,n.COLOR_ATTACHMENT0,gt,wt);else it(X.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,gt,0);p(S)&&u(gt),e.unbindTexture()}R.depthBuffer&&Lt(R)}function Nt(R){const S=R.textures;for(let X=0,et=S.length;X<et;X++){const at=S[X];if(p(at)){const tt=b(R),Tt=i.get(at).__webglTexture;e.bindTexture(tt,Tt),u(tt),e.unbindTexture()}}}const L=[],V=[];function I(R){if(R.samples>0){if(G(R)===!1){const S=R.textures,X=R.width,et=R.height;let at=n.COLOR_BUFFER_BIT;const tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(R),gt=S.length>1;if(gt)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const wt=R.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Dt]);const ft=i.get(S[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,X,et,0,0,X,et,at,n.NEAREST),l===!0&&(L.length=0,V.length=0,L.push(n.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(L.push(tt),V.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,L))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Dt]);const ft=i.get(S[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Z(R){return Math.min(s.maxSamples,R.samples)}function G(R){const S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $(R){const S=o.render.frame;f.get(R)!==S&&(f.set(R,S),R.update())}function xt(R,S){const X=R.colorSpace,et=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Fr&&X!==Wi&&(se.getTransfer(X)===he?(et!==qn||at!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=K,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=Ft,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=G}function mx(n,t){function e(i,s=Wi){let r;const o=se.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===rh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sf)return n.BYTE;if(i===yf)return n.SHORT;if(i===Lo)return n.UNSIGNED_SHORT;if(i===sh)return n.INT;if(i===Ls)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Go)return n.HALF_FLOAT;if(i===Tf)return n.ALPHA;if(i===wf)return n.RGB;if(i===qn)return n.RGBA;if(i===Uo)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===ah)return n.RED;if(i===ch)return n.RED_INTEGER;if(i===Af)return n.RG;if(i===lh)return n.RG_INTEGER;if(i===hh)return n.RGBA_INTEGER;if(i===Da||i===La||i===Ia||i===Ua)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===_l||i===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gl||i===_l)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ml||i===vl||i===Sl||i===yl||i===bl||i===El||i===Tl||i===wl||i===Al||i===Rl||i===Cl||i===Pl||i===Dl||i===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ml)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Il||i===Ul||i===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Il)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===Ol||i===kl||i===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`;class xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Wf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new es({vertexShader:gx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Wo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mx extends Ns{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,h=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",p=new xx,u={},b=e.getContextAttributes();let M=null,x=null;const _=[],y=[],w=new Vt;let C=null;const E=new Pn;E.viewport=new be;const T=new Pn;T.viewport=new be;const P=[E,T],N=new B0;let z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let H=_[F];return H===void 0&&(H=new Rc,_[F]=H),H.getTargetRaySpace()},this.getControllerGrip=function(F){let H=_[F];return H===void 0&&(H=new Rc,_[F]=H),H.getGripSpace()},this.getHand=function(F){let H=_[F];return H===void 0&&(H=new Rc,_[F]=H),H.getHandSpace()};function W(F){const H=y.indexOf(F.inputSource);if(H===-1)return;const it=_[H];it!==void 0&&(it.update(F.inputSource,F.frame,c||o),it.dispatchEvent({type:F.type,data:F.inputSource}))}function K(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",B);for(let F=0;F<_.length;F++){const H=y[F];H!==null&&(y[F]=null,_[F].disconnect(H))}z=null,U=null,p.reset();for(const F in u)delete u[F];t.setRenderTarget(M),d=null,h=null,m=null,s=null,x=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",K),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,mt=null,ht=null;b.depth&&(ht=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=b.stencil?No:Uo,mt=b.stencil?Io:Ls);const Lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Lt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Us(h.textureWidth,h.textureHeight,{format:qn,type:fi,depthTexture:new Gf(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const it={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Us(d.framebufferWidth,d.framebufferHeight,{format:qn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(F){for(let H=0;H<F.removed.length;H++){const it=F.removed[H],mt=y.indexOf(it);mt>=0&&(y[mt]=null,_[mt].disconnect(it))}for(let H=0;H<F.added.length;H++){const it=F.added[H];let mt=y.indexOf(it);if(mt===-1){for(let Lt=0;Lt<_.length;Lt++)if(Lt>=y.length){y.push(it),mt=Lt;break}else if(y[Lt]===null){y[Lt]=it,mt=Lt;break}if(mt===-1)break}const ht=_[mt];ht&&ht.connect(it)}}const q=new J,ot=new J;function Q(F,H,it){q.setFromMatrixPosition(H.matrixWorld),ot.setFromMatrixPosition(it.matrixWorld);const mt=q.distanceTo(ot),ht=H.projectionMatrix.elements,Lt=it.projectionMatrix.elements,Ft=ht[14]/(ht[10]-1),D=ht[14]/(ht[10]+1),Nt=(ht[9]+1)/ht[5],L=(ht[9]-1)/ht[5],V=(ht[8]-1)/ht[0],I=(Lt[8]+1)/Lt[0],Z=Ft*V,G=Ft*I,$=mt/(-V+I),xt=$*-V;if(H.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(xt),F.translateZ($),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ht[10]===-1)F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const vt=Ft+$,R=D+$,S=Z-xt,X=G+(mt-xt),et=Nt*D/R*vt,at=L*D/R*vt;F.projectionMatrix.makePerspective(S,X,et,at,vt,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function O(F,H){H===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(H.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let H=F.near,it=F.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(it=p.depthFar)),N.near=T.near=E.near=H,N.far=T.far=E.far=it,(z!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,U=N.far),N.layers.mask=F.layers.mask|6,E.layers.mask=N.layers.mask&3,T.layers.mask=N.layers.mask&5;const mt=F.parent,ht=N.cameras;O(N,mt);for(let Lt=0;Lt<ht.length;Lt++)O(ht[Lt],mt);ht.length===2?Q(N,E,T):N.projectionMatrix.copy(E.projectionMatrix),rt(F,N,mt)};function rt(F,H,it){it===null?F.matrix.copy(H.matrixWorld):(F.matrix.copy(it.matrixWorld),F.matrix.invert(),F.matrix.multiply(H.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Fo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(F){l=F,h!==null&&(h.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(F){return u[F]};let ut=null;function ct(F,H){if(f=H.getViewerPose(c||o),g=H,f!==null){const it=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let mt=!1;it.length!==N.cameras.length&&(N.cameras.length=0,mt=!0);for(let D=0;D<it.length;D++){const Nt=it[D];let L=null;if(d!==null)L=d.getViewport(Nt);else{const I=m.getViewSubImage(h,Nt);L=I.viewport,D===0&&(t.setRenderTargetTextures(x,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(x))}let V=P[D];V===void 0&&(V=new Pn,V.layers.enable(D),V.viewport=new be,P[D]=V),V.matrix.fromArray(Nt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Nt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(L.x,L.y,L.width,L.height),D===0&&(N.matrix.copy(V.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),mt===!0&&N.cameras.push(V)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=i.getBinding();const D=m.getDepthInformation(it[0]);D&&D.isValid&&D.texture&&p.init(D,s.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),m=i.getBinding();for(let D=0;D<it.length;D++){const Nt=it[D].camera;if(Nt){let L=u[Nt];L||(L=new Wf,u[Nt]=L);const V=m.getCameraImage(Nt);L.sourceTexture=V}}}}for(let it=0;it<_.length;it++){const mt=y[it],ht=_[it];mt!==null&&ht!==void 0&&ht.update(mt,H,c||o)}ut&&ut(F,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}const dt=new Yf;dt.setAnimationLoop(ct),this.setAnimationLoop=function(F){ut=F},this.dispose=function(){}}}const us=new di,vx=new me;function Sx(n,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Ff(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,b,M,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),m(p,u)):u.isMeshPhongMaterial?(r(p,u),f(p,u)):u.isMeshStandardMaterial?(r(p,u),h(p,u),u.isMeshPhysicalMaterial&&d(p,u,x)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),v(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,b,M):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===un&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===un&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const b=t.get(u),M=b.envMap,x=b.envMapRotation;M&&(p.envMap.value=M,us.copy(x),us.x*=-1,us.y*=-1,us.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),p.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(us)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,b,M){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*b,p.scale.value=M*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function f(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function m(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function h(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function d(p,u,b){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===un&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){const b=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yx(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const x=M.program;i.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(g(b),x=f(b),s[b.id]=x,b.addEventListener("dispose",p));const _=M.program;i.updateUBOMapping(b,_);const y=t.render.frame;r[b.id]!==y&&(h(b),r[b.id]=y)}function f(b){const M=m();b.__bindingPointIndex=M;const x=n.createBuffer(),_=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function m(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const M=s[b.id],x=b.uniforms,_=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,w=x.length;y<w;y++){const C=Array.isArray(x[y])?x[y]:[x[y]];for(let E=0,T=C.length;E<T;E++){const P=C[E];if(d(P,y,E,_)===!0){const N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let W=0;W<z.length;W++){const K=z[W],B=v(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,N+U,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,x,_){const y=b.value,w=M+"_"+x;if(_[w]===void 0)return typeof y=="number"||typeof y=="boolean"?_[w]=y:_[w]=y.clone(),!0;{const C=_[w];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return _[w]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function g(b){const M=b.uniforms;let x=0;const _=16;for(let w=0,C=M.length;w<C;w++){const E=Array.isArray(M[w])?M[w]:[M[w]];for(let T=0,P=E.length;T<P;T++){const N=E[T],z=Array.isArray(N.value)?N.value:[N.value];for(let U=0,W=z.length;U<W;U++){const K=z[U],B=v(K),q=x%_,ot=q%B.boundary,Q=q+ot;x+=ot,Q!==0&&_-Q<B.storage&&(x+=_-Q),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=B.storage}}}const y=x%_;return y>0&&(x+=_-y),b.__size=x,b.__cache={},this}function v(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){const M=b.target;M.removeEventListener("dispose",p);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}class bx{constructor(t={}){const{canvas:e=e0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,u=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let _=!1;this._outputColorSpace=rn;let y=0,w=0,C=null,E=-1,T=null;const P=new be,N=new be;let z=null;const U=new Kt(0);let W=0,K=e.width,B=e.height,q=1,ot=null,Q=null;const O=new be(0,0,K,B),rt=new be(0,0,K,B);let ut=!1;const ct=new mh;let dt=!1,F=!1;const H=new me,it=new J,mt=new be,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function Ft(){return C===null?q:1}let D=i;function Nt(A,Y){return e.getContext(A,Y)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${eh}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),D===null){const Y="webgl2";if(D=Nt(Y,A),D===null)throw Nt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let L,V,I,Z,G,$,xt,vt,R,S,X,et,at,tt,Tt,gt,wt,Dt,ft,Et,Ct,bt,Mt,zt;function k(){L=new Ig(D),L.init(),bt=new mx(D,L),V=new wg(D,L,t,bt),I=new dx(D,L),V.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),Z=new Fg(D),G=new tx,$=new px(D,L,I,G,V,bt,Z),xt=new Rg(x),vt=new Lg(x),R=new V0(D),Mt=new Eg(D,R),S=new Ug(D,R,Z,Mt),X=new kg(D,S,R,Z),ft=new Og(D,V,$),gt=new Ag(G),et=new Q_(x,xt,vt,L,V,Mt,gt),at=new Sx(x,G),tt=new nx,Tt=new cx(L),Dt=new bg(x,xt,vt,I,X,d,l),wt=new ux(x,X,V),zt=new yx(D,Z,V,I),Et=new Tg(D,L,Z),Ct=new Ng(D,L,Z),Z.programs=et.programs,x.capabilities=V,x.extensions=L,x.properties=G,x.renderLists=tt,x.shadowMap=wt,x.state=I,x.info=Z}k();const _t=new Mx(x,D);this.xr=_t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=L.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=L.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(K,B,!1))},this.getSize=function(A){return A.set(K,B)},this.setSize=function(A,Y,nt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,B=Y,e.width=Math.floor(A*q),e.height=Math.floor(Y*q),nt===!0&&(e.style.width=A+"px",e.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(K*q,B*q).floor()},this.setDrawingBufferSize=function(A,Y,nt){K=A,B=Y,q=nt,e.width=Math.floor(A*nt),e.height=Math.floor(Y*nt),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(O)},this.setViewport=function(A,Y,nt,st){A.isVector4?O.set(A.x,A.y,A.z,A.w):O.set(A,Y,nt,st),I.viewport(P.copy(O).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,Y,nt,st){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,Y,nt,st),I.scissor(N.copy(rt).multiplyScalar(q).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(A){I.setScissorTest(ut=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,nt=!0){let st=0;if(A){let j=!1;if(C!==null){const St=C.texture.format;j=St===hh||St===lh||St===ch}if(j){const St=C.texture.type,Rt=St===fi||St===Ls||St===Lo||St===Io||St===rh||St===oh,Ot=Dt.getClearColor(),Ut=Dt.getClearAlpha(),Gt=Ot.r,Xt=Ot.g,kt=Ot.b;Rt?(g[0]=Gt,g[1]=Xt,g[2]=kt,g[3]=Ut,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Gt,v[1]=Xt,v[2]=kt,v[3]=Ut,D.clearBufferiv(D.COLOR,0,v))}else st|=D.COLOR_BUFFER_BIT}Y&&(st|=D.DEPTH_BUFFER_BIT),nt&&(st|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Dt.dispose(),tt.dispose(),Tt.dispose(),G.dispose(),xt.dispose(),vt.dispose(),X.dispose(),Mt.dispose(),zt.dispose(),et.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",qt),_t.removeEventListener("sessionend",ne),ge.stop()};function yt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const A=Z.autoReset,Y=wt.enabled,nt=wt.autoUpdate,st=wt.needsUpdate,j=wt.type;k(),Z.autoReset=A,wt.enabled=Y,wt.autoUpdate=nt,wt.needsUpdate=st,wt.type=j}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){const Y=A.target;Y.removeEventListener("dispose",lt),It(Y)}function It(A){Wt(A),G.remove(A)}function Wt(A){const Y=G.get(A).programs;Y!==void 0&&(Y.forEach(function(nt){et.releaseProgram(nt)}),A.isShaderMaterial&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,nt,st,j,St){Y===null&&(Y=ht);const Rt=j.isMesh&&j.matrixWorld.determinant()<0,Ot=ss(A,Y,nt,st,j);I.setMaterial(st,Rt);let Ut=nt.index,Gt=1;if(st.wireframe===!0){if(Ut=S.getWireframeAttribute(nt),Ut===void 0)return;Gt=2}const Xt=nt.drawRange,kt=nt.attributes.position;let te=Xt.start*Gt,ce=(Xt.start+Xt.count)*Gt;St!==null&&(te=Math.max(te,St.start*Gt),ce=Math.min(ce,(St.start+St.count)*Gt)),Ut!==null?(te=Math.max(te,0),ce=Math.min(ce,Ut.count)):kt!=null&&(te=Math.max(te,0),ce=Math.min(ce,kt.count));const ye=ce-te;if(ye<0||ye===1/0)return;Mt.setup(j,st,Ot,nt,Ut);let _e,de=Et;if(Ut!==null&&(_e=R.get(Ut),de=Ct,de.setIndex(_e)),j.isMesh)st.wireframe===!0?(I.setLineWidth(st.wireframeLinewidth*Ft()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(j.isLine){let Ht=st.linewidth;Ht===void 0&&(Ht=1),I.setLineWidth(Ht*Ft()),j.isLineSegments?de.setMode(D.LINES):j.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else j.isPoints?de.setMode(D.POINTS):j.isSprite&&de.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))de.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ht=j._multiDrawStarts,xe=j._multiDrawCounts,ie=j._multiDrawCount,dn=Ut?R.get(Ut).bytesPerElement:1,Vs=G.get(st).currentProgram.getUniforms();for(let pn=0;pn<ie;pn++)Vs.setValue(D,"_gl_DrawID",pn),de.render(Ht[pn]/dn,xe[pn])}else if(j.isInstancedMesh)de.renderInstances(te,ye,j.count);else if(nt.isInstancedBufferGeometry){const Ht=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,xe=Math.min(nt.instanceCount,Ht);de.renderInstances(te,ye,xe)}else de.render(te,ye)};function ee(A,Y,nt){A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=un,A.needsUpdate=!0,Di(A,Y,nt),A.side=ts,A.needsUpdate=!0,Di(A,Y,nt),A.side=ai):Di(A,Y,nt)}this.compile=function(A,Y,nt=null){nt===null&&(nt=A),u=Tt.get(nt),u.init(Y),M.push(u),nt.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),A!==nt&&A.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),u.setupLights();const st=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const St=j.material;if(St)if(Array.isArray(St))for(let Rt=0;Rt<St.length;Rt++){const Ot=St[Rt];ee(Ot,nt,j),st.add(Ot)}else ee(St,nt,j),st.add(St)}),u=M.pop(),st},this.compileAsync=function(A,Y,nt=null){const st=this.compile(A,Y,nt);return new Promise(j=>{function St(){if(st.forEach(function(Rt){G.get(Rt).currentProgram.isReady()&&st.delete(Rt)}),st.size===0){j(A);return}setTimeout(St,10)}L.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let jt=null;function qe(A){jt&&jt(A)}function qt(){ge.stop()}function ne(){ge.start()}const ge=new Yf;ge.setAnimationLoop(qe),typeof self<"u"&&ge.setContext(self),this.setAnimationLoop=function(A){jt=A,_t.setAnimationLoop(A),A===null?ge.stop():ge.start()},_t.addEventListener("sessionstart",qt),_t.addEventListener("sessionend",ne),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(Y),Y=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,Y,C),u=Tt.get(A,M.length),u.init(Y),M.push(u),H.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ct.setFromProjectionMatrix(H,ui,Y.reversedDepth),F=this.localClippingEnabled,dt=gt.init(this.clippingPlanes,F),p=tt.get(A,b.length),p.init(),b.push(p),_t.enabled===!0&&_t.isPresenting===!0){const St=x.xr.getDepthSensingMesh();St!==null&&Ke(St,Y,-1/0,x.sortObjects)}Ke(A,Y,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ot,Q),Lt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Lt&&Dt.addToRenderList(p,A),this.info.render.frame++,dt===!0&&gt.beginShadows();const nt=u.state.shadowsArray;wt.render(nt,A,Y),dt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=p.opaque,j=p.transmissive;if(u.setupLights(),Y.isArrayCamera){const St=Y.cameras;if(j.length>0)for(let Rt=0,Ot=St.length;Rt<Ot;Rt++){const Ut=St[Rt];Xo(st,j,A,Ut)}Lt&&Dt.render(A);for(let Rt=0,Ot=St.length;Rt<Ot;Rt++){const Ut=St[Rt];Un(p,A,Ut,Ut.viewport)}}else j.length>0&&Xo(st,j,A,Y),Lt&&Dt.render(A),Un(p,A,Y);C!==null&&w===0&&($.updateMultisampleRenderTarget(C),$.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,Y),Mt.resetDefaultState(),E=-1,T=null,M.pop(),M.length>0?(u=M[M.length-1],dt===!0&&gt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function Ke(A,Y,nt,st){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ct.intersectsSprite(A)){st&&mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(H);const Rt=X.update(A),Ot=A.material;Ot.visible&&p.push(A,Rt,Ot,nt,mt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ct.intersectsObject(A))){const Rt=X.update(A),Ot=A.material;if(st&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),mt.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),mt.copy(Rt.boundingSphere.center)),mt.applyMatrix4(A.matrixWorld).applyMatrix4(H)),Array.isArray(Ot)){const Ut=Rt.groups;for(let Gt=0,Xt=Ut.length;Gt<Xt;Gt++){const kt=Ut[Gt],te=Ot[kt.materialIndex];te&&te.visible&&p.push(A,Rt,te,nt,mt.z,kt)}}else Ot.visible&&p.push(A,Rt,Ot,nt,mt.z,null)}}const St=A.children;for(let Rt=0,Ot=St.length;Rt<Ot;Rt++)Ke(St[Rt],Y,nt,st)}function Un(A,Y,nt,st){const j=A.opaque,St=A.transmissive,Rt=A.transparent;u.setupLightsView(nt),dt===!0&&gt.setGlobalState(x.clippingPlanes,nt),st&&I.viewport(P.copy(st)),j.length>0&&Pi(j,Y,nt),St.length>0&&Pi(St,Y,nt),Rt.length>0&&Pi(Rt,Y,nt),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Xo(A,Y,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[st.id]===void 0&&(u.state.transmissionRenderTarget[st.id]=new Us(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?Go:fi,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const St=u.state.transmissionRenderTarget[st.id],Rt=st.viewport||P;St.setSize(Rt.z*x.transmissionResolutionScale,Rt.w*x.transmissionResolutionScale);const Ot=x.getRenderTarget(),Ut=x.getActiveCubeFace(),Gt=x.getActiveMipmapLevel();x.setRenderTarget(St),x.getClearColor(U),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Lt&&Dt.render(nt);const Xt=x.toneMapping;x.toneMapping=Ki;const kt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),u.setupLightsView(st),dt===!0&&gt.setGlobalState(x.clippingPlanes,st),Pi(A,nt,st),$.updateMultisampleRenderTarget(St),$.updateRenderTargetMipmap(St),L.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ce=0,ye=Y.length;ce<ye;ce++){const _e=Y[ce],de=_e.object,Ht=_e.geometry,xe=_e.material,ie=_e.group;if(xe.side===ai&&de.layers.test(st.layers)){const dn=xe.side;xe.side=un,xe.needsUpdate=!0,ks(de,nt,st,Ht,xe,ie),xe.side=dn,xe.needsUpdate=!0,te=!0}}te===!0&&($.updateMultisampleRenderTarget(St),$.updateRenderTargetMipmap(St))}x.setRenderTarget(Ot,Ut,Gt),x.setClearColor(U,W),kt!==void 0&&(st.viewport=kt),x.toneMapping=Xt}function Pi(A,Y,nt){const st=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,St=A.length;j<St;j++){const Rt=A[j],Ot=Rt.object,Ut=Rt.geometry,Gt=Rt.group;let Xt=Rt.material;Xt.allowOverride===!0&&st!==null&&(Xt=st),Ot.layers.test(nt.layers)&&ks(Ot,Y,nt,Ut,Xt,Gt)}}function ks(A,Y,nt,st,j,St){A.onBeforeRender(x,Y,nt,st,j,St),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(x,Y,nt,st,A,St),j.transparent===!0&&j.side===ai&&j.forceSinglePass===!1?(j.side=un,j.needsUpdate=!0,x.renderBufferDirect(nt,Y,st,j,A,St),j.side=ts,j.needsUpdate=!0,x.renderBufferDirect(nt,Y,st,j,A,St),j.side=ai):x.renderBufferDirect(nt,Y,st,j,A,St),A.onAfterRender(x,Y,nt,st,j,St)}function Di(A,Y,nt){Y.isScene!==!0&&(Y=ht);const st=G.get(A),j=u.state.lights,St=u.state.shadowsArray,Rt=j.state.version,Ot=et.getParameters(A,j.state,St,Y,nt),Ut=et.getProgramCacheKey(Ot);let Gt=st.programs;st.environment=A.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(A.isMeshStandardMaterial?vt:xt).get(A.envMap||st.environment),st.envMapRotation=st.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",lt),Gt=new Map,st.programs=Gt);let Xt=Gt.get(Ut);if(Xt!==void 0){if(st.currentProgram===Xt&&st.lightsStateVersion===Rt)return qo(A,Ot),Xt}else Ot.uniforms=et.getUniforms(A),A.onBeforeCompile(Ot,x),Xt=et.acquireProgram(Ot,Ut),Gt.set(Ut,Xt),st.uniforms=Ot.uniforms;const kt=st.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=gt.uniform),qo(A,Ot),st.needsLights=zs(A),st.lightsStateVersion=Rt,st.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.lightProbe.value=j.state.probe,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.directionalShadowMap.value=j.state.directionalShadowMap,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotShadowMap.value=j.state.spotShadowMap,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMap.value=j.state.pointShadowMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),st.currentProgram=Xt,st.uniformsList=null,Xt}function qr(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=Na.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function qo(A,Y){const nt=G.get(A);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function ss(A,Y,nt,st,j){Y.isScene!==!0&&(Y=ht),$.resetTextureUnits();const St=Y.fog,Rt=st.isMeshStandardMaterial?Y.environment:null,Ot=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fr,Ut=(st.isMeshStandardMaterial?vt:xt).get(st.envMap||Rt),Gt=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Xt=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),kt=!!nt.morphAttributes.position,te=!!nt.morphAttributes.normal,ce=!!nt.morphAttributes.color;let ye=Ki;st.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=x.toneMapping);const _e=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,de=_e!==void 0?_e.length:0,Ht=G.get(st),xe=u.state.lights;if(dt===!0&&(F===!0||A!==T)){const Je=A===T&&st.id===E;gt.setState(st,A,Je)}let ie=!1;st.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==xe.state.version||Ht.outputColorSpace!==Ot||j.isBatchedMesh&&Ht.batching===!1||!j.isBatchedMesh&&Ht.batching===!0||j.isBatchedMesh&&Ht.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ht.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ht.instancing===!1||!j.isInstancedMesh&&Ht.instancing===!0||j.isSkinnedMesh&&Ht.skinning===!1||!j.isSkinnedMesh&&Ht.skinning===!0||j.isInstancedMesh&&Ht.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ht.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ht.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ht.instancingMorph===!1&&j.morphTexture!==null||Ht.envMap!==Ut||st.fog===!0&&Ht.fog!==St||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==gt.numPlanes||Ht.numIntersection!==gt.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Xt||Ht.morphTargets!==kt||Ht.morphNormals!==te||Ht.morphColors!==ce||Ht.toneMapping!==ye||Ht.morphTargetsCount!==de)&&(ie=!0):(ie=!0,Ht.__version=st.version);let dn=Ht.currentProgram;ie===!0&&(dn=Di(st,Y,j));let Vs=!1,pn=!1,$r=!1;const Me=dn.getUniforms(),En=Ht.uniforms;if(I.useProgram(dn.program)&&(Vs=!0,pn=!0,$r=!0),st.id!==E&&(E=st.id,pn=!0),Vs||T!==A){I.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",A.projectionMatrix),Me.setValue(D,"viewMatrix",A.matrixWorldInverse);const cn=Me.map.cameraPosition;cn!==void 0&&cn.setValue(D,it.setFromMatrixPosition(A.matrixWorld)),V.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Me.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,pn=!0,$r=!0)}if(j.isSkinnedMesh){Me.setOptional(D,j,"bindMatrix"),Me.setOptional(D,j,"bindMatrixInverse");const Je=j.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Me.setValue(D,"boneTexture",Je.boneTexture,$))}j.isBatchedMesh&&(Me.setOptional(D,j,"batchingTexture"),Me.setValue(D,"batchingTexture",j._matricesTexture,$),Me.setOptional(D,j,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",j._indirectTexture,$),Me.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",j._colorsTexture,$));const Tn=nt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ft.update(j,nt,dn),(pn||Ht.receiveShadow!==j.receiveShadow)&&(Ht.receiveShadow=j.receiveShadow,Me.setValue(D,"receiveShadow",j.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(En.envMap.value=Ut,En.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Y.environment!==null&&(En.envMapIntensity.value=Y.environmentIntensity),pn&&(Me.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&Bs(En,$r),St&&st.fog===!0&&at.refreshFogUniforms(En,St),at.refreshMaterialUniforms(En,st,q,B,u.state.transmissionRenderTarget[A.id]),Na.upload(D,qr(Ht),En,$)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Na.upload(D,qr(Ht),En,$),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Me.setValue(D,"center",j.center),Me.setValue(D,"modelViewMatrix",j.modelViewMatrix),Me.setValue(D,"normalMatrix",j.normalMatrix),Me.setValue(D,"modelMatrix",j.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Je=st.uniformsGroups;for(let cn=0,nc=Je.length;cn<nc;cn++){const rs=Je[cn];zt.update(rs,dn),zt.bind(rs,dn)}}return dn}function Bs(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function zs(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,Y,nt){const st=G.get(A);st.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),G.get(A.texture).__webglTexture=Y,G.get(A.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:nt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){const nt=G.get(A);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0};const Yr=D.createFramebuffer();this.setRenderTarget=function(A,Y=0,nt=0){C=A,y=Y,w=nt;let st=!0,j=null,St=!1,Rt=!1;if(A){const Ut=G.get(A);if(Ut.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(D.FRAMEBUFFER,null),st=!1;else if(Ut.__webglFramebuffer===void 0)$.setupRenderTarget(A);else if(Ut.__hasExternalTextures)$.rebindTextures(A,G.get(A.texture).__webglTexture,G.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const kt=A.depthTexture;if(Ut.__boundDepthTexture!==kt){if(kt!==null&&G.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(A)}}const Gt=A.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Rt=!0);const Xt=G.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[Y])?j=Xt[Y][nt]:j=Xt[Y],St=!0):A.samples>0&&$.useMultisampledRTT(A)===!1?j=G.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?j=Xt[nt]:j=Xt,P.copy(A.viewport),N.copy(A.scissor),z=A.scissorTest}else P.copy(O).multiplyScalar(q).floor(),N.copy(rt).multiplyScalar(q).floor(),z=ut;if(nt!==0&&(j=Yr),I.bindFramebuffer(D.FRAMEBUFFER,j)&&st&&I.drawBuffers(A,j),I.viewport(P),I.scissor(N),I.setScissorTest(z),St){const Ut=G.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,nt)}else if(Rt){const Ut=Y;for(let Gt=0;Gt<A.textures.length;Gt++){const Xt=G.get(A.textures[Gt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,nt,Ut)}}else if(A!==null&&nt!==0){const Ut=G.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ut.__webglTexture,nt)}E=-1},this.readRenderTargetPixels=function(A,Y,nt,st,j,St,Rt,Ot=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut){I.bindFramebuffer(D.FRAMEBUFFER,Ut);try{const Gt=A.textures[Ot],Xt=Gt.format,kt=Gt.type;if(!V.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-st&&nt>=0&&nt<=A.height-j&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ot),D.readPixels(Y,nt,st,j,bt.convert(Xt),bt.convert(kt),St))}finally{const Gt=C!==null?G.get(C).__webglFramebuffer:null;I.bindFramebuffer(D.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,Y,nt,st,j,St,Rt,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=G.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut)if(Y>=0&&Y<=A.width-st&&nt>=0&&nt<=A.height-j){I.bindFramebuffer(D.FRAMEBUFFER,Ut);const Gt=A.textures[Ot],Xt=Gt.format,kt=Gt.type;if(!V.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.bufferData(D.PIXEL_PACK_BUFFER,St.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ot),D.readPixels(Y,nt,st,j,bt.convert(Xt),bt.convert(kt),0);const ce=C!==null?G.get(C).__webglFramebuffer:null;I.bindFramebuffer(D.FRAMEBUFFER,ce);const ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await n0(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,St),D.deleteBuffer(te),D.deleteSync(ye),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,nt=0){const st=Math.pow(2,-nt),j=Math.floor(A.image.width*st),St=Math.floor(A.image.height*st),Rt=Y!==null?Y.x:0,Ot=Y!==null?Y.y:0;$.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,Rt,Ot,j,St),I.unbindTexture()};const Hs=D.createFramebuffer(),Yo=D.createFramebuffer();this.copyTextureToTexture=function(A,Y,nt=null,st=null,j=0,St=null){St===null&&(j!==0?(Oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=j,j=0):St=0);let Rt,Ot,Ut,Gt,Xt,kt,te,ce,ye;const _e=A.isCompressedTexture?A.mipmaps[St]:A.image;if(nt!==null)Rt=nt.max.x-nt.min.x,Ot=nt.max.y-nt.min.y,Ut=nt.isBox3?nt.max.z-nt.min.z:1,Gt=nt.min.x,Xt=nt.min.y,kt=nt.isBox3?nt.min.z:0;else{const Tn=Math.pow(2,-j);Rt=Math.floor(_e.width*Tn),Ot=Math.floor(_e.height*Tn),A.isDataArrayTexture?Ut=_e.depth:A.isData3DTexture?Ut=Math.floor(_e.depth*Tn):Ut=1,Gt=0,Xt=0,kt=0}st!==null?(te=st.x,ce=st.y,ye=st.z):(te=0,ce=0,ye=0);const de=bt.convert(Y.format),Ht=bt.convert(Y.type);let xe;Y.isData3DTexture?($.setTexture3D(Y,0),xe=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?($.setTexture2DArray(Y,0),xe=D.TEXTURE_2D_ARRAY):($.setTexture2D(Y,0),xe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);const ie=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Vs=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),$r=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);const Me=A.isDataArrayTexture||A.isData3DTexture,En=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){const Tn=G.get(A),Je=G.get(Y),cn=G.get(Tn.__renderTarget),nc=G.get(Je.__renderTarget);I.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),I.bindFramebuffer(D.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let rs=0;rs<Ut;rs++)Me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,G.get(A).__webglTexture,j,kt+rs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,G.get(Y).__webglTexture,St,ye+rs)),D.blitFramebuffer(Gt,Xt,Rt,Ot,te,ce,Rt,Ot,D.DEPTH_BUFFER_BIT,D.NEAREST);I.bindFramebuffer(D.READ_FRAMEBUFFER,null),I.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||G.has(A)){const Tn=G.get(A),Je=G.get(Y);I.bindFramebuffer(D.READ_FRAMEBUFFER,Hs),I.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yo);for(let cn=0;cn<Ut;cn++)Me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tn.__webglTexture,j,kt+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tn.__webglTexture,j),En?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,St,ye+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,St),j!==0?D.blitFramebuffer(Gt,Xt,Rt,Ot,te,ce,Rt,Ot,D.COLOR_BUFFER_BIT,D.NEAREST):En?D.copyTexSubImage3D(xe,St,te,ce,ye+cn,Gt,Xt,Rt,Ot):D.copyTexSubImage2D(xe,St,te,ce,Gt,Xt,Rt,Ot);I.bindFramebuffer(D.READ_FRAMEBUFFER,null),I.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else En?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(xe,St,te,ce,ye,Rt,Ot,Ut,de,Ht,_e.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(xe,St,te,ce,ye,Rt,Ot,Ut,de,_e.data):D.texSubImage3D(xe,St,te,ce,ye,Rt,Ot,Ut,de,Ht,_e):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,St,te,ce,Rt,Ot,de,Ht,_e.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,St,te,ce,_e.width,_e.height,de,_e.data):D.texSubImage2D(D.TEXTURE_2D,St,te,ce,Rt,Ot,de,Ht,_e);D.pixelStorei(D.UNPACK_ROW_LENGTH,ie),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vs),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$r),St===0&&Y.generateMipmaps&&D.generateMipmap(xe),I.unbindTexture()},this.initRenderTarget=function(A){G.get(A).__webglFramebuffer===void 0&&$.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$.setTextureCube(A,0):A.isData3DTexture?$.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$.setTexture2DArray(A,0):$.setTexture2D(A,0),I.unbindTexture()},this.resetState=function(){y=0,w=0,C=null,I.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const Xu={type:"change"},xh={type:"start"},Jf={type:"end"},ya=new dh,qu=new Gi,Ex=Math.cos(70*Se.DEG2RAD),Fe=new J,ln=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kc=1e-6;class Tx extends z0{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:br.ROTATE,MIDDLE:br.DOLLY,RIGHT:br.PAN},this.touches={ONE:xr.ROTATE,TWO:xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Is,this._lastTargetPosition=new J,this._quat=new Is().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mu,this._sphericalDelta=new Mu,this._scale=1,this._panOffset=new J,this._rotateStart=new Vt,this._rotateEnd=new Vt,this._rotateDelta=new Vt,this._panStart=new Vt,this._panEnd=new Vt,this._panDelta=new Vt,this._dollyStart=new Vt,this._dollyEnd=new Vt,this._dollyDelta=new Vt,this._dollyDirection=new J,this._mouse=new Vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ax.bind(this),this._onPointerDown=wx.bind(this),this._onPointerUp=Rx.bind(this),this._onContextMenu=Nx.bind(this),this._onMouseWheel=Dx.bind(this),this._onKeyDown=Lx.bind(this),this._onTouchStart=Ix.bind(this),this._onTouchMove=Ux.bind(this),this._onMouseDown=Cx.bind(this),this._onMouseMove=Px.bind(this),this._interceptControlDown=Fx.bind(this),this._interceptControlUp=Ox.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xu),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ln:i>Math.PI&&(i-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Fe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new J(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new J(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<Ex?this.object.lookAt(this.target):(qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(qu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kc||this._lastTargetPosition.distanceToSquared(this.target)>kc?(this.dispatchEvent(Xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function wx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ax(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Rx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jf),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case br.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case br.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case br.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(xh)}function Px(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Dx(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(xh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Jf))}function Lx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ix(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case xr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(xh)}function Ux(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function Nx(n){this.enabled!==!1&&n.preventDefault()}function Fx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ox(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Bt=[-1,1],{hypot:kx,atan2:Bx,acos:Yu,max:bs,min:So,abs:lr}=Math,kr=n=>n|16777216,Tr=n=>So(1,bs(0,n));function We(n){return n=Tr(n),n*n*(3-2*n)}function Zt(n,t,e,i){return We((n-t)/(e-t))*We((i-n)/(i-e))}function Qa(n,t,e=.5){const i=n-Math.floor(n);if(i<=e)return{x:(.5*e-i)*t,lift:0,pitch:0};const s=(i-e)/(1-e),r=Math.sin(Math.PI*s);return{x:(We(s)-.5)*t*e,lift:r*r,pitch:r*(.78*s-.54)}}function tc(n){return We((n-.035)/.81)-.028*Zt(n,.835,.913,1)}function zx(n){const t=n.children[0],e=[];function i(s){if(!s.userData.flexible){s instanceof Oe&&e.push(s);for(const r of s.children)i(r)}}return i(t),s=>{if(t.position.y=0,s<=0)return;n.updateWorldMatrix(!0,!0);let r=1/0;for(const o of e){const a=o.matrixWorld.elements,l=o.geometry.attributes.position.array;for(let c=0;c<l.length;c+=3){const f=l[c]*a[1]+l[c+1]*a[5]+l[c+2]*a[9]+a[13];f<r&&(r=f)}}t.position.y=(n.matrixWorld.elements[13]-r)/n.scale.y*We(s*7)}}function Jt(n,t=0,e=0,i=0){const s=new Yn;return s.position.set(t,e,i),n.add(s),s}const $u=(n,t,e)=>(n+128<<16)+(t+128<<8)+e+128,Bc=[65536,256,1],ju=new Map,Hx=new Gl({vertexColors:!0});class Vx{cells=new Map;box(t,e,i,s,r=e,o=i,a=s){for(let l=Math.round(So(e,r));l<=Math.round(bs(e,r));l++)for(let c=Math.round(So(i,o));c<=Math.round(bs(i,o));c++)for(let f=Math.round(So(s,a));f<=Math.round(bs(s,a));f++)this.cells.set($u(l,c,f),t)}oval(t,e,i,s,r,o,a,l=2.35){for(let c=Math.ceil(e-r);c<=e+r;c++){const f=(lr(c-e)/r)**l;for(let m=Math.ceil(i-o);m<=i+o;m++){const h=f+(lr(m-i)/o)**l;if(!(h>1.001))for(let d=Math.ceil(s-a);d<=s+a;d++)h+(lr(d-s)/a)**l<=1.001&&this.cells.set($u(c,m,d),t)}}}stroke(t,e,i,s=0,r=s){const o=i[0]-e[0],a=i[1]-e[1],l=i[2]-e[2],c=bs(1,Math.ceil(bs(lr(o),lr(a),lr(l))*1.35));for(let f=0;f<=c;f++){const m=f/c,h=s+m*(r-s),d=Math.round(e[0]+m*o),g=Math.round(e[1]+m*a),v=Math.round(e[2]+m*l);h<1?this.box(t,d,g,v):this.oval(t,d,g,v,h,h,h)}}repaint(t){for(const[e,i]of this.cells){const s=t((e>>16)-128,(e>>8&255)-128,(e&255)-128,i);s!==void 0&&this.cells.set(e,s)}}finish(t){const e=[],i=[],s=[],r=[];for(const[l,c]of this.cells){const f=(l>>16)-128,m=(l>>8&255)-128,h=(l&255)-128;let d=ju.get(c);d||(d=new Kt(c&16777215),ju.set(c,d));const g=Math.imul(f*991+m*30103+h*107,1597334677)>>>27,v=c>16777215?2.5:g<2?.86:g>29?1.11:1;for(let p=0;p<3;p++){const u=(p+1)%3,b=(p+2)%3;for(const M of Bt){const x=l+Bc[p]*M;if(this.cells.has(x))continue;const _=e.length/3;for(let y=0;y<4;y++){const w=y===1||y===2?1:-1,C=y>1?1:-1,E=Bc[u]*w,T=Bc[b]*C,P=+this.cells.has(x+E)+ +this.cells.has(x+T)+ +this.cells.has(x+E+T),N=v*(1-.105*P),z=.5*w,U=.5*C,W=.5*M;p===0&&e.push(f+W,m+z,h+U),p===1&&e.push(f+U,m+W,h+z),p===2&&e.push(f+z,m+U,h+W),i.push(p===0?M:0,p===1?M:0,p===2?M:0),s.push(d.r*N,d.g*N,d.b*N)}M===1?r.push(_,_+1,_+2,_,_+2,_+3):r.push(_,_+2,_+1,_,_+3,_+2)}}}const o=new fn;o.setAttribute("position",new Xe(e,3)),o.setAttribute("normal",new Xe(i,3)),o.setAttribute("color",new Xe(s,3)),o.setIndex(r);const a=new Oe(o,Hx);return a.castShadow=a.receiveShadow=!0,t.add(a),a}}function oe(n,t){const e=new Vx;return t(e),e.finish(n)}function Mh(n,t,e,i,s,r,o,a,l=0){const c=So(r+o-.001,bs(.1,kx(i,s))),f=Bx(i,s),m=Yu(Se.clamp((r*r+c*c-o*o)/(2*r*c),-1,1)),h=Yu(Se.clamp((o*o+c*c-r*r)/(2*o*c),-1,1));n.rotation.z=f+a*m,t.rotation.z=-a*(m+h),e.rotation.z=l-n.rotation.z-t.rotation.z}const{sin:je,cos:yo,PI:bo,abs:Xl,sqrt:Qf}=Math,Xi=2301221,xo=3482922,wr=16772029,ql=15385737,vh=12486212,ki=5399862,fs=7833674,hr=3097394,ro=3558966,zc=11250266,oo=12167778;function Bi(n,t,e,i,s){for(let r=1;r<e.length;r++){const o=(s-i)/(e.length-1);n.stroke(t,e[r-1],e[r],i+(r-1)*o,i+r*o)}}function Gx(n,t){const e=new Yn,i=Jt(e),s=Jt(i);i.rotation.y=-bo/2;const r=pi.croc.front*n/41;i.scale.set(r,t*n/14.5,r),oe(s,h=>{h.oval(oo,0,-1.3,0,19.5,4.6,7.6),h.oval(ki,0,0,0,19.8,5,8.1),h.oval(fs,-1,1.5,0,17.8,4.3,7.2),h.oval(ki,13,.5,0,7.8,4.4,6.3);for(let d=-16;d<=14;d+=3){const g=1-(d/21)**2,v=Math.round(4.7*g+.6),p=Math.round(2+g*3.3);for(const u of Bt)h.box(hr,d,p-1,u,d+1,p+1,u*2),h.box(fs,d+1,p+1,u,d+1,p+1,u*2),h.box(ro,d,p-2,u*v,d+1,p,u*(v-1)),h.box(zc,d+1,p,u*v,d+1,p,u*(v-1)),h.stroke(d%2?hr:ki,[d,p-3,u*(v+1)],[d+1,-2,u*(v+2)]),h.box(oo,d,-3,u*(v+1),d+1,-3,u*(v+1))}});const o=Jt(s,15,.35),a=Jt(o,2,-1.22);oe(o,h=>{h.oval(ki,3,1,0,8.2,3.8,6.4),h.oval(fs,9,1,0,7.5,2.7,4.5),h.oval(ki,15,.65,0,6.1,2.2,3.55,3.6),h.oval(fs,19,1,0,3.1,2.6,3.3),h.oval(6565673,10,-1,0,11.6,1,3.6,3.4);for(const d of Bt){h.oval(hr,5,3.25,d*4.2,3.1,2.1,2.2),h.oval(fs,5,4.05,d*4.2,3.4,1.5,2.3),h.box(Xi,5,2,d*6,7,4,d*6),h.box(15644218,5,3,d*6,7,3,d*6),h.box(Xi,6,3,d*6),h.box(16770422,7,4,d*6),h.stroke(zc,[4,5,d*6],[8,4,d*5],1,0),h.stroke(ro,[7,2,d*5],[14,1,d*3],1,.5),h.stroke(zc,[10,3,d*2],[17,2,d*2]),h.box(hr,19,3,2*d,20,3,2*d),h.box(Xi,20,3,2*d),h.stroke(oo,[5,0,d*6],[13,0,d*4]),h.box(oo,14,0,d*3,21,0,d*3);for(let g=7;g<=21;g+=2){const v=g<10?5:g<13?4:3;h.box(wr,g,-1,d*v,g,g===11||g===19?-3:-2,d*v)}}}),oe(a,h=>{h.oval(oo,8,-1.5,0,11,1.6,4,3.2),h.oval(7418158,8,-.5,0,10.8,1,3.8,3.2),h.oval(13457989,8,0,0,8.4,.65,2.5);for(const d of Bt){h.stroke(ql,[4,-2,d*4],[17,-2,d*3],1,1);for(let g=6;g<19;g+=2)h.box(wr,g,-1,d*3,g,g===14?1:0,d*3)}});const l=[];let c=s;for(let h=0;h<3;h++){const d=Jt(c,h?-13:-15,h?-.42:0,0),g=[5.2,3.7,2.3,.45];oe(d,v=>{v.stroke(ki,[0,0,0],[-14,-.5,0],g[h],g[h+1]);for(let p=0;p<=12;p+=3){const u=Math.round(g[h]+p*(g[h+1]-g[h])/13);for(const b of Bt){const M=Math.floor(u*.51)*b;v.box(hr,-p,u-2,M,-p-1,u,M),v.box(fs,-p,u,M),v.box(ro,-p,-1,u*b,-p-1,0,u*b)}}}),c=d,l.push(d)}const f=Bt.flatMap(h=>Bt.map(d=>{const g=Jt(s,10.5*d,-.1,5*h),v=Jt(g,-2.5*d,-2.4,5*h),p=Jt(v,1.5,-2.57,h);return oe(g,u=>{u.stroke(ki,[0,0,0],[-2.5*d,-2.4,h*5],3.2,2.35),u.stroke(fs,[0,1,h],[-2.5*d,-1,h*6],1,.6),u.box(hr,-2*d,-2,6*h,-2*d,-1,7*h)}),oe(v,u=>u.stroke(ro,[0,0,0],[1.5,-2.6,h],2.24,1.55)),oe(p,u=>{u.oval(ki,1,-.46,0,2.5,1,2.1);for(let b=-1;b<=1;b++)u.stroke(ro,[1,-1,0],[4-Xl(b),-1,b*2],1,.7),u.box(vh,5-Xl(b),-1,b*2)}),{s:h,end:d,arm:g,wrist:v,foot:p}})),m=(h,d,g,v,p)=>{const u=1/Qf(n*e.scale.y),b=p==null?g*1.84*u:p/(i.scale.x*e.scale.x*14),M=b*2*bo,x=h==="dodge"?Zt(d,0,.5,.98):0,_=v==null?.8:Tr(v/(i.scale.y*e.scale.y*18)-.3),y=(h==="walk"?.78:h==="run"||h==="charge"?1:0)*We(d*8)*We((1-d)*6),w=h==="bite"||h==="charge"||h==="pounce",C=w?Zt(d,.32,.6,.92):0,E=w?Zt(d,.6,.755,1):0,T=w?Zt(d,0,.29,.52):0,P=w?Zt(d,.05,.43,.6):0,N=h==="swipe"?Zt(d,.05,.56,.92):0,z=h==="hit"?Zt(d,0,.28,1):0,U=h==="down"?1:h==="fall"?tc(d):0,W=je(g*2.4)*(1-U);s.position.set(4+4*C-2.2*z-1.6*T-1.8*E,7.57+.1*W+y*(.72+.22*je(M*2))+1.5*C+.91*U+6.85*je(bo*U),1.8*x),s.rotation.set(U*2.93+.05*y*je(M),y*.105*je(M)+N*.52+.18*E-.09*T+.13*x,.06*C+.11*z),o.rotation.set(-.14*N+.28*E,.155*(1-U)*(1-C)-.15*y*je(M)+.26*N+.21*z,.097+.019*W+.35*P+(.16*_-.084)*C+.12*z-.065*T),a.rotation.z=-.165-.028*W-.51*P+.16*C-.12*z;for(let K=0;K<3;K++){const B=l[K];B.rotation.y=(.13+je(g*1.85-K*.65)*.12+.24*y*je(M-K*.69)+.34*N-.13*x-.13*E)*(1-U),B.rotation.z=(K===0?.105:K===1?.012:-.062)*(1-U)-.044*C}for(const{arm:K,wrist:B,foot:q,s:ot,end:Q}of f){const O=Qa(b+(ot===Q?0:.5),14),rt=y*O.x/3.5,ut=O.lift*y+(ot===1?.5:0)*x;K.rotation.y=.58*ot*rt,K.rotation.x=ot*(.28*ut-.6*U)-s.rotation.x*(1-U)**7,B.rotation.z=.35*rt+.42*ut+.41*U,q.rotation.z=-.38*rt-.23*ut}};return m("idle",0,0),{root:e,pose:m}}const Wx={muskox:[5256755,2891814,8410428,13080156],ibex:[11630918,5911851,13539679,15586720],elk:[12544309,5910566,14651714,16767893]};function Xx(n,t){for(const e of Bt)if(t==="muskox")n.oval(ql,2,5,3*e,4.6,2.6,3.6,3),n.stroke(wr,[4,6,e],[3,6,6*e],1.7,1.5),Bi(n,ql,[[2,5,5*e],[0,4,8*e],[-1,0,9*e],[1,-4,10*e]],2.6,1.6),Bi(n,wr,[[1,-4,10*e],[4,-5,11*e],[7,-3,12*e],[8,1,12*e]],1.85,.65),n.stroke(xo,[8,0,12*e],[8,2,12*e]);else if(t==="ibex"){let i=[0,4,e*2.5];for(let s=1;s<=22;s++){const r=s*1.95/22,o=[-.24-15*(1-yo(r)),4+15*je(r),e*(2.5+.38*s)],a=2.44-.075*s;n.stroke(s<4?6899762:9265725,i,o,a+.08,a),s%2===0&&s<18&&n.oval(12817499,o[0]+yo(r)*a*.74,o[1]+je(r)*a*.74,o[2],1.01,1.14,a+.11),i=o}n.stroke(5585456,i,[-22,16,11*e])}else Bi(n,7817521,[[0,4,2*e],[1,7,4*e],[-1,10,6*e],[-5,13,8*e],[-11,16,10*e]],1.95,1.45),Bi(n,11301437,[[-11,16,10*e],[-16,19,11*e],[-18,22,11*e]],1.45,.61),Bi(n,11102780,[[1,7,4*e],[6,8,5*e],[8,11,6*e]],1.55,.69),Bi(n,12288073,[[-3,11,7*e],[-1,15,8*e],[-1,18,8*e]],1.54,.69),Bi(n,11301437,[[-8,14,9*e],[-6,19,11*e],[-7,22,11*e]],1.66,.69),Bi(n,12944452,[[-13,17,10*e],[-12,20,10*e],[-13,23,10*e]],1.5,.62),n.stroke(wr,[-16,19,11*e],[-20,19,13*e],1.05,.49),n.stroke(vh,[1,5,3*e],[-1,9,5*e],1.26,1.06)}function qx(n,t,e){const i=n==="muskox",s=n==="elk",[r,o,a,l]=Wx[n],c=new Yn,f=Jt(c),m=Jt(f);f.rotation.y=-bo/2;const h=i?20.5:s?26:22.5,d=i?34:s?34.5:31;f.scale.setScalar(e*t/d);const g=Jt(m,i?11:10,i?2:3),v=Jt(g,i?10:s?11:8,i?1:s?10.2:7.75),p=Jt(m,i?-19:-16,3);oe(m,_=>{if(i){_.oval(o,-1,-1,0,20.8,11.3,9.9,2.66),_.oval(r,6,1,0,14.5,12,10.6,2.52),_.oval(a,-4,5,0,14.9,5.6,9.2),_.oval(l,-6,7.3,0,10.1,3.7,6.7);for(const y of Bt)for(let w=0;w<18;w++){const C=-18+w*2,E=y*(10.35-3.2*(Xl(C)/19)**4),T=4.8+2.7*je(w*.62)+.17*C,P=-13+1.95*yo(w*2.7);_.stroke(w%3?r:o,[C,T,E-1*y],[C-.35,P,E],2.38,.61),_.stroke(w%4===0?4730668:6833462,[C,T,E],[C-1,T-5-w%4,E+1*y],1.53,.56),w<13&&_.stroke(a,[C,6,E-y*3],[C-1,2+2.1*yo(w*1.5),E],1.51,.7)}}else{_.oval(r,-1,0,0,17.2,7.3,6.6,2.45),_.oval(a,-4,2,0,14.1,5.8,6.4),_.oval(l,-1,-4.6,0,12.4,3.5,5.6),_.oval(r,-10,0,0,8.7,7.6,6.55),_.oval(l,-15,1.2,0,4.2,5.3,5.55),_.oval(r,9,0,0,8,8.45,6.5),_.stroke(s?o:7684135,[9,7,0],[-13,7.5,0],1.2,.58);for(const y of Bt)_.stroke(a,[-12,5,y*4],[-2,5,y*5],1.21,.59),_.stroke(9327151,[8,-5,y*5],[-5,-5,y*5],1,.8),_.stroke(l,[-10,-3,y*5],[-12,2,6*y],1.21,.6)}}),oe(g,_=>{const y=v.position.x,w=v.position.y;_.stroke(s||i?o:r,[0,0,0],[y,w,0],i?9:6.4,i?6:3.6),_.stroke(i?r:s?7815211:a,[2,1,0],[y,w+1,0],i?7:5,i?5:3);for(const C of Bt)for(let E=0;E<5;E++){const T=E/5,P=i?11:s?6.8:4.9,N=C*((i?8:5)-T*2);_.stroke(E%2?s?7618088:r:o,[y*T,w*T+1,N],[y*T-2,w*T-P,N],i?2.95:1.96,.51)}}),oe(v,_=>{const y=i?6:4,w=i?3810600:s?8995621:r;_.oval(w,1,0,0,i?7:5.4,y+1,y),_.stroke(i?r:12023617,[3,-.5,0],[8,-3,0],i?5.4:3.25,i?3.8:2.35),_.oval(i?9593668:l,8,-3,0,3.65,i?3.55:2.46,i?4.5:2.85),_.oval(Xi,10,-2.3,0,1.95,i?2.3:1.4,i?3.5:2.18,2.8),_.box(xo,9,-4,i?-3:-2,11,-4,i?3:2),n==="ibex"&&(_.stroke(o,[5,-4,0],[4,-10,0],2.3,.61),_.stroke(xo,[6,-5,1],[4,-9,1],1.21,.64));for(const C of Bt)_.stroke(i?r:o,[-2,2,C*(y-1)],[-5,i?2:5,C*(y+4)],2.65,1),_.stroke(i?a:l,[-2,3,C*y],[-4,i?3:5,C*(y+3)],1.34,.49),_.stroke(i?a:l,[3,3,C*(y-1)],[7,0,C*(y-2)],1,.69),_.stroke(i?10251592:l,[3,-1,C*y],[7,-3,C*(y-2)]),_.box(Xi,2,0,C*y,4,1,C*y),_.box(16491316,3,0,C*y),_.box(16768923,2,1,C*y),i&&(_.box(Xi,3,0,6*C,5,2,6*C),_.box(vh,4,1,6*C),_.box(wr,5,1,6*C)),_.box(1381147,11,-2,C*(i?3:1));Xx(_,n)}),oe(p,_=>{_.stroke(i?o:l,[0,0,0],[-4,i?-7:s?-3:2,0],2.5,1.16),_.stroke(i?Xi:o,[-1,1,0],[-5,i?-9:s?-2:3,0],1.38,.63)});const u=(h-1.95)*.49,b=(h-1.95)*.51,M=Bt.flatMap(_=>Bt.map(y=>{const w=y===1,C=(w?1:-1)*(i?11.5:10),E=Jt(m,C,0,_*(i?6.2:4.1)),T=Jt(E,0,-u),P=Jt(T,0,-b),N=i?4.45:w?2.96:3.75;return oe(E,z=>{z.oval(r,0,-1,0,N+1,u*.77,N),z.stroke(i?o:r,[0,-1,0],[0,-u,0],N,N*.5),z.stroke(i?r:a,[-.3,2,N*_*.65],[.3,-u*.65,N*.67*_],N*.53,.45),z.oval(o,0,-u,0,N*.57,2.2,N*.56)}),oe(T,z=>{const U=i?2.3:1.6;z.stroke(i?l:o,[0,0,0],[0,-b,0],U+.24,U-.3),z.stroke(i?a:r,[.5,-1,_],[.5,-b*.57,_],U*.67,.65),z.oval(xo,0,-b+1,0,U+.1,1.64,U)}),oe(P,z=>{for(const U of Bt)z.oval(Xi,.76,-.9,U*.84,i?2.57:2.16,1.31,i?1.3:1.04,3.3);z.box(5718074,0,0,-1,2,0,1),z.box(xo,2,-1,0)}),{s:_,end:y,x:C,thigh:E,shin:T,foot:P}})),x=(_,y,w,C,E)=>{const T=h*(_==="walk"?1.1:i?1.47:1.86),P=E==null?w*(i?1.63:2.21)/Qf(t*c.scale.y):E/(T*f.scale.x*c.scale.x),N=P*2*bo,z=_==="dodge"?Zt(y,.03,.5,.96):0,U=C==null?0:Tr(C/((h+10)*f.scale.y*c.scale.y))-.72,W=(_==="walk"?.78:_==="run"||_==="charge"?1:0)*We(y*8)*We((1-y)*6),K=_==="charge"||_==="bite",B=K?Zt(y,.19,.6,.94):0,q=K?Zt(y,.6,.74,.98):0,ot=K?Zt(y,0,.28,.58):0,Q=_==="swipe"||_==="kick"?Zt(y,.07,.6,.98):0,O=_==="hit"?Zt(y,0,.21,.94):0,rt=_==="hit"?Zt(y,.14,.5,1):0,ut=_==="down"?1:_==="fall"?tc(y):0,ct=je(w*2.4)*(1-ut),dt=.028*W*je(2*N)-.067*B+.14*O+.25*Q,F=h+.18*ct-W*(.96+.97*yo(2*N))-(i?2.1:2.7)*ot-1.1*B-2.4*z-2*rt;m.position.set(1.72*B+2.3*Q-1.7*O-1.4*ot+.9*q,F*(1-ut)+(i?14.42:7.9)*ut+(i?13:19)*ut*(1-ut),2*z),m.rotation.set(1.53*ut+.105*z,.115*O+.17*z-.08*q,dt),g.rotation.z=.021*ct-.035*W-(i?.16:.48)*B-.12*ot+.14*O+.105*Q-.19*ut+.13*q+.14*U*B-.14*z,v.rotation.z=.02*ct-(i?.22:s?.37:.43)*B-.16*ot+.09*Q-.17*ut+.19*q+.17*U*B-.09*rt,v.rotation.y=(i?.34:s?.13:.2)*(1-ut)*(1-B)*(1-W)+.039*je(w*1.4)*(1-ut)+.12*O,v.rotation.x=ut*(i?-.5:-.73),p.rotation.y=.21*je(3*w)*(1-ut),p.rotation.z=-.17*W-.06*ct+.12*ut;for(const{s:H,end:it,x:mt,thigh:ht,shin:Lt,foot:Ft}of M){const D=Qa(P+(H===it?0:.5),T,_==="walk"?.54:.4),Nt=D.lift*W,L=(it*1.55+H*(it>0?1.8:2.3))*(1-W)+D.x*W+1.4*ot,V=F-2.5+mt*je(dt)-Nt*(i?3.9:6);if(Mh(ht,Lt,Ft,L,V,u,b,-it,D.pitch*W),ht.rotation.z-=dt,it===1){const I=Q*(H<0?1:.52);ht.rotation.z+=(1.39-ht.rotation.z)*I,Lt.rotation.z+=(-.08-Lt.rotation.z)*I,Ft.rotation.z+=(-1.13-Ft.rotation.z)*I}ht.rotation.z+=ut*(it*.47+.16*H-ht.rotation.z),Lt.rotation.z+=ut*(it*.39-Lt.rotation.z),Ft.rotation.z+=ut*(-it*.53-Ft.rotation.z)}};return x("idle",0,0),{root:c,pose:x}}function Yx(n,t){const e=pi[n].shoulder/100;return n==="croc"?Gx(t,e):qx(n,t,e)}const Kn=2431268,en=4797242,kn=8463653,hn=12468263,ba=15029799,Ae=14584102,ao=16763217,Ea=kr(16759861),zi=kr(16730891),ds=1519426,Jn=3624291,ur=6124676,Zu=10399674,Hi=7845571,co=11196630,Qn=4685457,mr=15793407,bi=12836587,Ei=1275264,vs=1756354,gr=kr(5439474),Hc=5389363;function Vc(n,t,e,i,s,r,o){n.stroke(Ei,[t,e,i],[t+s,e+r,i+o],2.2,.4),n.stroke(vs,[t+1,e+1,i],[t+s,e+r,i+o],1.35,.4),n.stroke(gr,[t+1,e+2,i],[t+s,e+r,i+o])}const $x={head(n){n.oval(Kn,0,0,0,4.7,5.3,4.3,3.5),n.oval(kn,-1,1,0,4.7,4.9,4.5,3.1),n.oval(hn,0,3,0,4.7,3.3,4.1,3.6),n.oval(Kn,3,0,0,2.3,2.7,4,3.3),n.stroke(en,[4,3,0],[-6,5,0],2,.9),n.stroke(ba,[3,5,0],[-5,6,0],1,.4);for(const t of Bt)n.stroke(Ae,[5,1,t],[1,3,4*t],1,1),n.stroke(ao,[5,2,t],[2,3,4*t]),n.stroke(kr(16772488),[5,0,t],[5,0,t*3]),n.box(zi,4,0,4*t,3,0,4*t),n.stroke(hn,[1,0,4*t],[4,-4,2*t],1.6,1),n.stroke(ao,[2,-1,4*t],[4,-4,t]),n.stroke(en,[0,1,4*t],[-4,4,5*t],1.3,.6),n.stroke(Ae,[0,1,5*t],[-6,4,5*t],1,.5),n.box(zi,0,1,5*t);n.oval(en,4,-3,0,1.6,1.6,2.3),n.box(Ae,5,-4,-1,5,-3,1),n.box(Kn,5,-3,0),n.box(ao,5,1,0,5,4,0)},ribbon(n){n.stroke(kn,[1,0,0],[-4,2,0],2,1.6),n.stroke(hn,[-3,2,0],[-9,1,0],1.7,.5),n.stroke(ba,[-2,3,0],[-7,3,0],1,.5),n.stroke(Ae,[-2,0,0],[-7,-1,0])},chest(n){n.oval(en,0,16,0,3.3,4.7,3.6),n.oval(Kn,0,9,0,4.2,9.1,6,3),n.oval(kn,-.7,12,0,4.2,5,7.5,3);for(const t of Bt){n.oval(hn,2.8,13,3.5*t,2.6,3.4,3.5,3.4),n.stroke(ba,[5,13,2*t],[4,15,6*t],1.1,.4),n.stroke(Ae,[5,11,t],[4,13,6*t],1,.7),n.stroke(ao,[5,10,t],[4,12,6*t]),n.stroke(zi,[5,12,2*t],[5,14,5*t]),n.stroke(Ea,[5,13,2*t],[4,15,4*t]);for(let e=0;e<3;e++){const i=4+e*2;n.stroke(e===2?hn:kn,[4,i,t],[3,i+1,5*t],1,1),n.stroke(Ae,[4,i,2*t],[3,i+1,5*t]),n.stroke(en,[-4,i,0],[-3,i+1,t*5],1,1)}n.stroke(hn,[-4,15,2*t],[-5,9,5*t],1.2,.8),n.stroke(Ae,[-4,15,2*t],[-5,10,5*t])}n.stroke(Kn,[5,9,0],[5,15,0],1.5,1),n.stroke(zi,[6,10,0],[6,14,1],1,.7),n.stroke(Ea,[6,10,0],[6,12,0]),n.oval(en,0,17,0,4.2,1.4,5.9,3),n.box(Ae,3,17,-3,4,17,3)},belt(n){n.oval(Kn,0,-1,0,4.5,4.2,5.6,3);for(const t of Bt)n.box(kn,-3,-5,4*t,3,0,5*t),n.box(hn,-2,-3,5*t,2,-1,6*t),n.box(Ae,-2,-4,5*t,2,-4,6*t),n.stroke(en,[-3,0,t*3],[-5,-7,4*t],1.9,1.1);n.box(en,4,-5,-2,5,1,2),n.box(Ae,5,-5,-2,5,-5,2),n.oval(en,0,1,0,5.5,1.7,6.4,4),n.box(Ae,5,0,-2,5,2,2),n.box(kn,6,1,-1,6,1,1),n.box(Ea,6,1,0)},scarf(n){n.stroke(kn,[0,0,0],[-6,-6,1],1.7,1.1),n.stroke(hn,[-5,-6,1],[-10,-8,1],1,.5),n.stroke(Ae,[-3,-3,2],[-8,-7,2])},arm(n,t){n.oval(Kn,0,-5,0,2.6,5.4,2.5),n.oval(en,0,-1,0,3.8,4.4,3.4,3),n.oval(Ae,0,-1,0,4.1,3.1,3.7,3),n.oval(kn,0,.4,0,4.2,3,3.9,3),n.oval(hn,0,1,t,3.8,2.6,3.3,3),n.stroke(ba,[2,2,3*t],[-2,2,3*t],1,.4),n.stroke(Ae,[2,-1,4*t],[-3,1,4*t]),n.stroke(zi,[2,0,4*t],[-2,2,4*t]),n.oval(kn,0,-5,0,2.8,1.6,2.6,3.5),n.box(Ae,-1,-6,2*t,1,-6,2*t)},fist(n,t){n.oval(en,0,-3,0,3.1,5,3,3.5),n.oval(kn,0,-4,0,3.3,3.4,3.2,3),n.oval(hn,0,-3,0,3.2,2.2,3.3,3),n.oval(Ae,0,-6,0,3.3,1.2,3.2,4),n.stroke(zi,[-1,-5,3*t],[1,-3,3*t],1,.5),n.stroke(Ea,[0,-4,4*t],[-1,-2,3*t]),n.oval(Kn,0,-9,0,2.9,2.8,2.8,4),n.box(hn,-2,-10,-2,2,-8,2),n.box(en,2,-9,-2*t,3,-8,-t);for(let e=-2;e<=2;e+=2)n.box(Ae,-2,-11,e,1,-10,e),n.box(ao,1,-11,e);n.box(zi,-1,-8,2*t,1,-8,2*t)},thigh(n,t){n.oval(Kn,0,-6,0,3,6.7,2.8,3.1),n.oval(en,.5,-6,1*t,2.8,4.5,2.3,3),n.stroke(hn,[1,-4,3*t],[2,-8,2*t],1,.6),n.box(Ae,2,-8,2*t)},shin(n,t){n.oval(en,0,-6,0,2.5,6.4,2.5,3.5),n.oval(kn,.5,-5,0,2.6,4.3,2.8,3.5),n.oval(hn,1,-.3,0,2.5,2.8,2.8,3),n.stroke(Ae,[3,-1,0],[2,-8,0],1.2,.6),n.stroke(zi,[1,-2,2*t],[1,-7,2*t]),n.oval(Ae,0,-9,0,2.6,1.2,2.4,3.4)},foot(n){n.oval(en,1,-.4,0,4.7,2.1,2.5,3.8),n.box(Kn,-2,-2,-2,5,-2,2),n.box(hn,3,-1,-2,5,0,2),n.box(Ae,5,-1,-2,5,-1,2)}},jx={head(n){n.oval(Qn,0,0,0,4.9,5.1,4.7,3.2),n.oval(Hi,2,0,0,3,4.3,4.4,3.6),n.oval(co,3,-2,0,2.2,2.6,3.1,3),n.box(Qn,5,-3,-2,5,-3,2),n.box(co,5,-1,-1,6,0,1);for(const t of Bt){n.box(ds,4,0,t,5,1,3*t),n.box(gr,5,0,2*t,5,0,3*t),n.stroke(bi,[5,1,t],[3,2,4*t],1.2,.6),n.box(Qn,0,-1,4*t,1,1,5*t),n.stroke(mr,[1,1,4*t],[2,-3,4*t],1.4,1.2),n.stroke(bi,[2,-3,4*t],[4,-6,2*t],1.7,.7),n.stroke(mr,[4,-4,2*t],[4,-6,0],1.6,.6),n.stroke(bi,[-2,3,4*t],[-4,-1,4*t],1.6,1.2),n.box(Ei,-4,-2,4*t,-3,-2,5*t);for(let e=0;e<4;e++)n.oval(Gc(e),4+e%2,-3-e*2,3*t,1.35,1.65,1.35);n.box(Ei,4,-8,2*t,5,-8,4*t),n.box(vs,5,-8,4*t)}n.oval(bi,-2,2,0,4.3,4,4.7,3);for(let t=-2;t<=2;t++)n.stroke(Gc(t),[2,4,t*2],[-5,5-Math.abs(t),t*2],1.6,1);n.oval(mr,-2,5,0,4,1.7,2.3),n.stroke(mr,[1,4,2],[4,2,3],1.4,.6)},ribbon(n){for(const t of Bt){for(let e=0;e<8;e++){const i=-1-Math.round(e*1.1),s=1-2*e,r=t*(2+e%2)+1;n.oval(Gc(e),i,s,r,1.8,1.7,1.7),(e===1||e===4||e===6)&&n.oval(Ei,i,s-.8,r,1.9,.9,1.6,3)}n.stroke(mr,[-9,-13,3*t+1],[-10,-16,4*t+1],1.7,.6)}},chest(n){n.oval(Qn,0,16,0,3.8,4.6,3.8),n.oval(Qn,0,9,0,4.8,8.1,6.5),n.oval(Hi,0,12,0,4.9,5.7,8.4),n.oval(Hi,1,5,0,3.2,5.8,4.9);for(const t of Bt){n.oval(co,3,12,3.6*t,2.7,3.3,3.7,3),n.stroke(bi,[5,14,t],[3,15,t*6]),n.oval(Hi,-2,10,5*t,2.7,5,2.9);for(let e=4;e<=8;e+=2)n.oval(Hi,4,e,1.5*t,1.3,1.1,1.6);n.stroke(Jn,[-4,8,3*t],[-4,15,6*t],2,2.5),Vc(n,-4,14,5*t,-1,5,2*t)}for(let t=3;t<17;t++){const e=Math.round(-5+(t-3)*.81),i=t<10?5:t<15?6:4;n.box(ds,i-1,t,e-2,i,t,e+1),n.box(Jn,i,t,e-1,i,t,e),n.box(ur,i,t,e+1)}n.oval(Jn,5,13,4,2,3,3,3),n.oval(Ei,7,13,4,1.1,2,2),n.box(gr,8,12,4,8,14,4),n.box(vs,8,13,3,8,13,5)},belt(n){n.oval(ds,0,-1,0,4.9,4.3,6.4,3),n.oval(Hc,0,1,0,5.1,2.6,6.6,3.8),n.box(Ei,4,-6,-3,5,1,3);for(const t of Bt)n.stroke(ur,[3,0,5*t],[2,-5,6*t],2,1.6),n.stroke(Jn,[0,0,6*t],[-1,-4,6*t],1.6,1.4),n.stroke(vs,[5,-4,3*t],[5,-7,t]),n.box(bi,-2,1,6*t,2,1,6*t);n.oval(Jn,5,1,0,1.8,2.1,2.6,3),n.box(vs,7,0,0,7,2,0),n.box(gr,7,1,0)},scarf(n){n.stroke(Ei,[0,0,0],[-3,-8,0],1.9,.7),n.stroke(Qn,[-1,0,-2],[-6,-7,-2],1.5,.5),n.stroke(bi,[-3,-5,1],[-4,-8,0])},arm(n,t){n.oval(Hi,0,-4,0,3.6,5.9,3.2),n.oval(co,1,-5,t,2.5,3.7,2.2),n.oval(ds,0,-.8,0,4.7,4.1,4.6,3),n.oval(Jn,0,.6,0,4.8,4.1,4.3,3.1),n.oval(ur,-1,2,t,3.6,2.4,3.4,3),n.stroke(Zu,[3,1,3*t],[0,3,4*t],1,.5),n.stroke(vs,[2,0,4*t],[-2,-2,4*t]),Vc(n,-1,2,t*2,-3,t>0?6:4,2*t),Vc(n,1,2,3*t,0,4,2*t),n.oval(Hc,0,-7,0,3.1,1.3,2.8,3)},fist(n,t){n.oval(Qn,0,-.5,0,2.8,3.4,2.8),n.oval(ds,0,-4,0,3.5,3.7,3.6,3),n.oval(Jn,0,-4,0,3.7,2.6,3.6,3.5),n.oval(ur,0,-4,3*t,2,2.4,1.3,3),n.stroke(vs,[0,-6,t*4],[1,-4,t*4]),n.stroke(gr,[1,-4,t*4],[0,-2,t*4]),n.oval(Hi,.3,-9,0,3.1,2.7,2.9,3.5),n.box(co,-2,-11,-2,1,-10,2);for(const e of[-1,1])n.box(Qn,1,-11,e,1,-10,e);n.box(Qn,2,-9,-2*t,3,-8,-t),n.box(bi,-1,-11,0,1,-11,1)},thigh(n,t){n.oval(Jn,0,-4,0,3.5,5.3,3.5),n.oval(Qn,0,-8,0,3.1,4.7,2.9),n.stroke(Hi,[2,-5,t*2],[2,-10,t],1.4,.6)},shin(n,t){n.oval(ds,0,-6,0,3.1,6,3,3.5),n.oval(Jn,0,-5,0,3.1,4.4,3.3,3.4),n.oval(ur,1,0,0,3.2,2.7,3.1,3),n.stroke(Zu,[3,1,0],[3,-7,0],1,.6),n.stroke(Ei,[1,-2,t*3],[0,-6,t*3],1,.5),n.box(gr,1,-4,3*t),n.oval(Hc,0,-9,0,2.8,1.6,2.9,3.5)},foot(n){n.oval(Jn,1,-.5,0,5,2.2,2.9,3.4),n.box(ds,-3,-2,-2,5,-2,2),n.box(ur,3,-1,-2,5,0,2),n.box(Ei,2,0,-2,2,0,2)}};function Gc(n){return n%2?mr:bi}const{abs:Wc,sin:ti,cos:Ku,floor:Zx,round:lo}=Math,Bn=2169375,Xc=2497310,qc=16774093,Kx={tiger:[16024101,12801305,16755782,16772550,2365724],leopard:[14587699,11232803,16105311,16771764,3416092],jaguar:[12679715,8798749,15376445,16044946,2431256],cheetah:[15381075,11367213,16700535,16772547,3547680],cougar:[12814930,9917236,15314021,16768686,4533028],snow:[13093327,9673902,15198175,16775916,4409432],lynx:[12420182,8999484,14855536,16770760,3810594],wolf:[8421250,5065556,10855843,15655108,3551805],hyena:[11896654,7620913,13409374,15319685,4993061],jackal:[13859380,9717025,15247182,16768929,4798777],blackbear:[3025718,1710113,4735820,16770999,1512474],polar:[15657433,12699598,16775393,14739439,2500142],wolverine:[5519404,3417642,7753784,13802339,2563619]},Jx={tiger:[20,30.5,19,4.5,1.1,7.6,3.8],leopard:[20,29.5,19,4,.95,6.3,3.1],jaguar:[18,28.5,17,4,1.12,7.7,3.9],cheetah:[24,32.5,20,4,.8,5.1,2.5],cougar:[21,30.5,19,4,.96,6.3,3.25],snow:[18,28.5,18,4,1.02,7.4,3.65],lynx:[22,31.5,17,5,.97,6.2,3.1],wolf:[22,32.5,18,5,.96,6.6,3.15],hyena:[21,32.5,17,2,1.01,7.2,3.55],jackal:[22,31.5,18,5,.91,5.7,2.65],blackbear:[19,30.5,17,3,1.04,9.3,4.35],polar:[19,30.5,21,3,.98,9.7,4.65],wolverine:[14,23.5,17,2,.93,7.3,3.35]};class Qx{constructor(t){this.id=t;const e=pi[t];this.height=e.shoulder/100,this.colors=Kx[t],this.dimensions=Jx[t],this.headScale=this.dimensions[4],this.width=this.dimensions[5],this.radius=this.dimensions[6],this.cat=e.family==="cat",this.hound=e.family==="canine",this.ursine=e.family==="bear",this.narrow=t==="jackal"||t==="cheetah",this.deepFur=t==="snow"||t==="lynx"||t==="wolf",this.longJaw=this.hound||t==="polar",this.rump=t==="hyena"?-3.5:t==="cougar"||t==="cheetah"?1.5:0,this.snout=this.cat?13.5:this.longJaw?16.5:14.5,this.forward=e.front/(this.dimensions[2]+this.headScale*(this.snout+(this.cat?.33:-.08)))}id;colors;height;dimensions;cat;hound;ursine;narrow;deepFur;longJaw;headScale;width;radius;rump;forward;snout;markings(t,e=0,i=!1){const{id:s}=this,[,r,,o,a]=this.colors;s==="cougar"||s==="wolf"||s==="jackal"||this.ursine||s==="wolverine"||t.repaint((l,c,f,m)=>{const h=f>0?1:-1;if(m===o||!i&&c<-5||i&&c<-9)return;if(s==="tiger"){const w=l+e+.33*h,C=w+.42*ti(w*.47+c*.67)+.26*c*ti(w*.27),E=(C+72)%5.65,T=-4+2.5*ti(Zx((C+72)/5.65)*2.7);return i?Wc(l)<2.7&&Wc(f)>1&&(c+15+.5*l+h*.4)%4.5<1.5?a:void 0:c>=T&&(E<.85+(c-T)*.13||E>3.8&&E<4.85&&c>3.1+ti(w*1.5))?a:void 0}const d=s==="leopard"||s==="jaguar"||s==="snow",g=(s==="jaguar"?6.2:s==="snow"?5.6:d?5:s==="lynx"?5.2:3.9)*(i?.85:1),v=l+e+.24*c+.4*ti(c*1.4+f*.4),p=c+(i?.1:-.42)*Wc(f)+.35*Ku(l*.8),u=lo(p/(g*.86)),b=lo((v+u%2*g*.5)/g),M=u*17+b*31+h*5,x=v-(b-u%2*.5)*g+ti(M)*g*.1,_=p-u*g*.86+Ku(M*7)*g*.09,y=(x*x+_*_*1.16)/(g*g);if(!(s==="lynx"&&ti(M)<.25)&&!(s==="hyena"&&c>5)){if(!d||i&&c<-4)return y<(s==="lynx"?.032:.064)?a:void 0;if(!(y>.154+.023*ti(M+_))){if(s==="jaguar"&&y<.013)return a;if(y<(s==="jaguar"?.06:.039))return s==="snow"?r:this.colors[0];if(!(s!=="jaguar"&&ti(M)>.45&&x>0&&_<0))return a}}})}body(t){const{id:e,width:i,rump:s,narrow:r,ursine:o}=this,[a,l,c,f,m]=this.colors,h=this.dimensions[1]-this.dimensions[0]-.5,g=o||e==="jaguar"||e==="wolverine"?10:r?5.5:7.5;t.oval(l,-2,s*.5,0,18.5,g,i*.89),t.oval(a,-5,1.9+s*.5,0,15.5,h-2.6,i*.92),t.oval(a,-13,s,0,8.5,7.5+i*.12,i),t.oval(c,-12,3+s,0,7.5,5,i*.82),t.oval(a,7,.1,0,12,h,i*1.05),t.oval(c,7,4,0,11,h-4,i*.96),t.oval(a,10,-2,0,8.5,g-.3,i),(this.cat||this.hound)&&(t.oval(f,6,-g+.6,0,10.4,2.5,i*.69),t.oval(f,14,-2,0,5.3,6,i*.75),t.oval(a,14,2,0,7.4,6.9,i));const v=this.dimensions[2],p=this.dimensions[3];if(t.stroke(a,[10,1,0],[v,p,0],i+.3,i*.91),e==="cheetah"&&(t.oval(a,8,-3,0,7.7,6.4,5.6),t.oval(f,10,-7,0,5,2.6,4.5)),e==="wolf"||e==="jackal"||e==="hyena"){const u=e==="hyena",b=e==="jackal";t.oval(m,-3,4+s*.5,0,15.5,4,i*.82);for(let M=-15;M<=11;M+=2){const x=lo(5+(M+14)*.13+(u?M*.15:.1));t.stroke(u?l:m,[M,x,0],[M-3,x+(u?4:1.5)+ti(M),0],2,.5);for(const _ of Bt){const y=x-(b?3:2.4),w=lo(i*.72)*_;t.stroke(M%4===1?l:m,[M,y+1,w],[M-3,y-2,w+_],1.7,.35)}}if(!u)for(const M of Bt)t.stroke(f,[15,2,4*M],[12,-8,3*M],3,.8),t.stroke(c,[12,5,5*M],[6,0,7*M],2.5,.5),t.stroke(a,[10,1,5*M],[7,-3,6*M],2,.4)}if(this.deepFur||e==="tiger")for(const u of Bt)t.stroke(a,[16,4,5*u],[11,-3,7*u],3,.5),t.stroke(c,[14,6,5*u],[10,3,7*u],2,.5),t.stroke(f,[17,-2,4*u],[14,-7,5*u],2,.7);if(o)if(t.oval(a,-7,0,0,16,10,i),t.oval(l,0,-4,0,17,7.5,i*.9),t.oval(a,8,1,0,11,10.3,i*1.04),t.oval(c,-4,5,0,16,5.2,i*.82),e==="blackbear"){t.oval(a,12,1,0,7,9.3,8);for(const u of Bt)t.stroke(f,[17,3,6*u],[19,-3,0],1.5,1.1),t.stroke(c,[11,7,u*6],[7,4,9*u],1.6,.6)}else t.stroke(a,[9,1,0],[22,3,0],9,6.5),t.stroke(c,[9,7,0],[22,7,0],3.7,2.9),t.stroke(l,[13,-5,0],[21,-2,0],3,2.5);if(e==="wolverine"){t.oval(a,0,-1,0,19,8.7,7.5);for(const u of Bt)t.stroke(f,[14,4,5*u],[-3,1,7*u],1.4,2),t.stroke(f,[-3,1,7*u],[-17,5,5*u],2,1.6),t.stroke(l,[12,-2,6*u],[-11,-3,6*u],2.3,2.7)}this.markings(t)}face(t){const{id:e,cat:i,hound:s,ursine:r}=this,[o,a,l,c,f]=this.colors,m=e==="lynx",h=e==="hyena",d=e==="polar",g=e==="wolverine",v=e==="jaguar"||e==="tiger"||e==="snow"||h,p=v?7:6;if(t.oval(o,2,1,0,8,7.3,p+.35,2.55),t.oval(l,4,2,0,6.6,5.6,p,2.5),(s||d)&&t.oval(o,-1,1,0,6.2,6.7,6.6),i){t.oval(o,6,1,0,5.4,5.7,p-.2,2.7),t.oval(l,8,1,0,3.8,5,4.4);for(const M of Bt){if(t.oval(c,7,-.9,M*(p-2),3.8,2.8,2.6),(m||e==="snow"||e==="tiger")&&(t.stroke(c,[6,0,M*5],[1,-4,M*(m?10:8)],2.8,.4),t.stroke(c,[5,-1,5*M],[3,-6,7*M],2.3,.6),t.stroke(l,[5,2,6*M],[1,1,8*M],1.6,.4)),m?(t.stroke(f,[1,5,5*M],[0,12,6*M],3,.5),t.stroke(Bn,[0,11,M*6],[-2,16,7*M],1,.4),t.stroke(c,[3,5,5*M],[1,10,6*M],1.5,.5)):(t.oval(f,1,7,5*M,2.3,2.9,2.6),t.oval(e==="snow"?c:l,2.5,7,5*M,1.5,2.3,2),t.oval(a,3.5,7,5*M,1.2,1.7,1.4),t.box(c,-1,7,5*M,-1,8,5*M)),e==="tiger")t.stroke(f,[6,5,5*M],[1,3,7*M],1.3,.4),t.stroke(f,[7,2,6*M],[2,0,8*M],1,.4),t.stroke(f,[7,0,6*M],[3,-2,8*M]),t.stroke(f,[5,7,2*M],[8,5,M],1,.4),t.stroke(f,[1,6,3*M],[3,7,M]);else if(e!=="cougar"){for(let y=0;y<4;y++)t.box(f,3+y,4+y%2,M*(p-1)),t.box(f,2+y,6+y%2,3*M);t.box(f,5,1,p*M,6,1,p*M)}t.stroke(c,[10,4,M*2],[7,5,5*M],1,.5);const x=v?6:5,_=kr(e==="snow"?8121082:e==="jaguar"?13362491:16761642);t.stroke(Bn,[11,3,2*M],[8,4,x*M],1,.65),t.box(Bn,9,1,(x-1)*M,10,3,x*M),t.box(Bn,11,2,2*M,11,3,(x-1)*M),t.box(_,10,2,x*M),t.box(_,11,2,(x-1)*M),t.box(c,9,0,M*x,10,0,M*x),t.box(f,8,3,M*x),e==="tiger"&&(t.stroke(f,[4,8,M*2],[9,6,M],1,.45),t.stroke(f,[4,7,M*5],[9,5,M*2]),t.stroke(f,[6,4,M*7],[3,5,M*7]),t.stroke(c,[8,4,M*6],[10,4,M*3])),e==="cheetah"?t.stroke(Bn,[10,2,4*M],[11,-2,4*M],1,.6):t.stroke(a,[11,1,3*M],[11,-1,4*M])}t.oval(Bn,10,-3,0,3.5,1.5,4,3);for(const M of Bt)t.oval(c,10.5,-1.5,2*M,2.7,2.2,2.4,2.6),t.box(a,10,-1,4*M),t.box(a,11,-2,4*M),e==="cougar"&&t.stroke(f,[12,0,2*M],[12,-2,4*M]),t.box(qc,12,-3,3*M,12,-5,3*M);t.oval(Xc,12.5,0,0,1.25,1.05,2.3,3),t.box(Xc,13,-2,0),(e==="tiger"||e==="snow")&&t.box(11364704,13,1,-1,13,1,1);return}const u=this.longJaw?16:14,b=g?9461824:h?f:e==="blackbear"?12027224:c;for(const M of Bt){if(s&&!h){const x=e==="jackal"?14:12;t.stroke(f,[1,5,4*M],[0,x,6*M],3.5,.5),t.stroke(l,[2,5,4*M],[1,x-2,6*M],2,.5),t.stroke(a,[3,6,4*M],[2,x-3,6*M],1.4,.4),t.stroke(c,[6,1,5*M],[0,-2,8*M],2.6,.6),t.stroke(c,[4,-1,5*M],[1,-6,6*M],2.4,.5),t.stroke(f,[4,6,4*M],[8,2,4*M],1.7,.7)}else{const x=h||e==="blackbear"?3.1:2.35;t.oval(f,0,7,5*M,2.2,x+1,x),t.oval(o,1,7,5*M,2,x,x),t.oval(a,2,7,5*M,1.2,x-.6,x-.8),h&&t.oval(f,3,8,5*M,1,2,1.9)}g&&t.stroke(c,[0,4,5*M],[7,4,4*M],1,1.6),h&&t.stroke(f,[5,0,6*M],[9,-1,4*M],1.5,1.7),t.stroke(Bn,[7,3,5*M],[10,2,3*M],1.2,.6),t.box(Bn,8,1,5*M,9,2,5*M),t.box(kr(r?16759108:16768357),9,2,5*M),t.box(Bn,9,2,4*M),t.stroke(l,[6,4,M*5],[9,3,M*4])}t.oval(b,9,-1.3,0,u-9,3.3,4.1,2.9),t.stroke(h?f:o,[7,1,0],[u-2,.1,0],3.2,2.45),t.oval(Xc,u-1,0,0,1.9,1.7,2.8,3),t.box(5324872,u,1,-1,u,1,1),t.box(Bn,10,-3,-3,u-2,-3,3);for(const M of Bt)t.box(qc,u-3,-3,3*M,u-3,-5,3*M)}jaw(t){const[e,,,i]=this.colors,s=this.snout-6;t.oval(this.cat||this.longJaw?i:e,s*.47,-1.2,0,s*.51,2,3.45,2.8),t.oval(Bn,s*.5,0,0,s*.53,1.1,3.3,3),t.oval(12342089,s*.58,.5,0,s*.39,.9,2.3);for(const r of Bt)t.box(qc,s-3,0,2*r,s-3,1,2*r)}tail(t,e){const{id:i,cat:s,ursine:r}=this,[o,a,l,c,f]=this.colors;if(r||i==="lynx"){if(e)return;r?t.oval(o,-4,-2,0,3,3.4,2.6):(t.stroke(o,[0,0,0],[-7,-3,0],2.4,1.8),t.stroke(f,[-7,-3,0],[-9,-4,0],2.1,1.5));return}if(!s){if(e)return;const p=i==="wolf",u=i==="hyena",b=i==="wolverine",M=u?[-12,-13,0]:b?[-18,-10,0]:[-20,-15,0];t.stroke(o,[0,0,0],[-9,-5,0],3.2,p?4.2:3.1),t.stroke(l,[-6,-6,0],[-12,-11,0],3.3,2.6),t.stroke(u||b?a:o,[-8,-5,0],M,p||b?4.7:3.8,.7),t.stroke(f,[M[0]+4,M[1]+3,0],M,2.8,1),t.stroke(p?c:a,[-7,-9,0],[M[0]+1,M[1]-1,0],2,.5);return}const m=i==="snow",h=i==="jaguar",d=m?3.3:i==="tiger"?2:1.65;if(!e){t.stroke(o,[0,0,0],[-5,-2,0],d+.6,d),t.stroke(o,[-5,-2,0],[-8,-4,0],d),i==="tiger"&&t.stroke(f,[-5,-2,0],[-6,-2,0],d+.15);return}const g=m?[[0,0,0],[-7,-6,0],[-15,-7,1],[-21,-4,2],[-24,2,3],[-22,6,2]]:h?[[0,0,0],[-6,-5,0],[-12,-5,1],[-15,-2,1]]:i==="cheetah"?[[0,0,0],[-10,-4,0],[-21,-6,2],[-27,-2,2],[-28,3,2]]:[[0,0,0],[-6,-7,0],[-12,-10,1],[-19,-9,2],[-22,-4,2],[-21,0,2]];for(let p=1;p<g.length;p++)t.stroke(o,g[p-1],g[p],d,d);const v=g[g.length-1];t.repaint((p,u)=>{const b=Math.hypot(p-v[0],u-v[1]);if(i==="cougar")return b<5?f:u<-9?c:void 0;if(b<2.5&&(m||i==="cheetah"||i==="leopard"))return c;const M=lo((p>-16?-p:16+u+8)*.43);if((i!=="cheetah"||p<-16)&&M%2===1)return f;if(u<-9||i==="cheetah"&&p<-16)return c})}}const{sin:ue,cos:Ar,PI:Eo,acos:t2,max:_r,min:e2,abs:ko}=Math,Ce=2431008,ps=5516323,Ta=9785389,ms=7419167,An=14981946,vr=16766571,ns=16772543,gs=7344930,Si=12394021,fr=15746087,_n=13202243,zn=15309406,ei=14189644,Ju=10373419,Yc=16760184,Vi=2693660,dr=4663585,Wn=13140528,Ps=14918210,Ji=16039256,ji=16767629,ri=5448987,si=7811093,ni=10962198,_s=13197342,Qu=14778920;function n2(n,t){const e=t==="flare"?$x:t==="titan"?jx:void 0,i=new Yn,s=Jt(i);s.rotation.y=-Eo/2;const r=n.height/100,o=n.weight/(23.5*r*r),a=o<1?.47+.53*o**.7:1+.59*Math.log(o),l=a**.82,c=a**1.08,f=Tr((a-1)*.95),m=Se.clamp((n.reach/n.height*52-13*l)/39,.68,1.37);s.scale.setScalar(r/(t==="flare"?51.45:51));const h=Jt(s),d=Jt(h),g=Jt(d);g.scale.set(c,1,l);const v=Jt(d,t==="titan"?1.5:.5,21,0);oe(v,_=>{if(e)return e.head(_);_.oval(_n,0,0,0,4.2,5,4.1,3.5),_.oval(ei,1,0,0,3.7,4.4,3.6,3.8),_.box(zn,3,-2,-3,4,2,3),_.box(_n,3,-3,-2,4,-2,2),_.box(Vi,4,-3,-2,4,-3,2),_.box(dr,4,-4,-1,4,-4,1),_.box(Yc,5,-1,0,5,0,0),_.box(_n,5,-1,0);for(const y of Bt)_.box(Ce,4,0,y,4,1,3*y),_.box(ns,4,0,3*y),_.box(Ce,4,0,2*y),_.box(ns,3,0,3*y),_.box(Vi,4,1,y,4,1,2*y),_.box(dr,3,1,3*y,4,2,3*y),_.box(zn,0,-1,4*y,1,0,4*y),_.box(_n,1,-1,4*y),_.stroke(dr,[2,-1,y*3],[4,-3,2*y]),_.box(Vi,1,1,4*y,2,2,4*y);_.oval(Vi,-1,3,0,4.8,3.3,4.4,3),_.oval(Vi,-2.5,.5,0,2.5,3.2,3.8),_.box(Vi,-3,3,-3,3,5,3),_.box(dr,1,5,-2,3,6,2),_.box(Vi,3,4,-3,4,5,0),_.box(dr,-4,4,3,-1,5,3),_.box(dr,-4,4,-3,-2,5,-3),_.box(Si,-4,2,-4,3,2,4),_.box(fr,4,2,-2,4,2,2),_.box(gs,-5,2,-3,-5,2,3);for(const y of Bt)_.box(An,3,2,4*y),_.box(zn,2,-1,3*y,3,-1,3*y),_.box(Vi,3,1,3*y,4,1,3*y)});const p=Jt(v,t==="titan"?-4:-5,2,-1);oe(p,_=>{if(e)return e.ribbon(_);_.box(gs,-1,-1,-1,0,0,1),_.stroke(Si,[-1,0,0],[-4,-2,0],1.1,1),_.stroke(fr,[-4,-2,0],[-7,-2,1]),_.stroke(gs,[-1,-1,-1],[-5,-5,-2],1.3,.8)}),oe(g,_=>{if(e)return e.chest(_);_.oval(Ju,0,16,0,2.7,4.4,3.1),_.oval(_n,-.3,9,0,3.9,7.8,5.7),_.oval(ei,0,12,0,4,5.3,7.1),_.oval(_n,0,5,0,3.3,6.1,4.6);for(const y of Bt){_.oval(zn,2.6,12.5,3*y,2,2.9,3,2.9),_.box(ei,4,10,y,4,10,4*y),_.stroke(Yc,[4,15,2*y],[3,15,5*y]),_.oval(ei,-2,11,4*y,2.2,4,2);for(let w=0;w<3;w++)_.oval(w===2?zn:ei,2.75,4+w*2,y*1.5,1.35,1.1,1.45,3)}f>.1&&(_.oval(_n,.25,7,0,3.7+f,5.7,4.9+1.2*f),_.oval(ei,1.5,6.5,0,2.5+1.1*f,4.5,4.4+f));for(let y=0;y<14;y++){const w=Math.round(-4+y*.72),C=y+3,E=y>11?3:y>5?4:3+Math.round(1.6*f);_.box(gs,E,C,w-1,E+1,C,w+1),_.box(y%4===0?Si:13969948,E+1,C,w,E+1,C,w+1);const T=y>11?3:4;_.box(Si,-T,C,w-1,1-T,C,w+1)}_.box(Si,-3,16,3,3,17,6),_.box(fr,0,17,4,3,17,5),_.oval(An,5,13,3,1.1,1.6,1.6),_.box(vr,6,14,3),_.box(ms,6,13,3)});const u=Jt(h);u.scale.set(a,1,a**.95),oe(u,_=>{if(e)return e.belt(_);_.oval(Ce,0,-1,0,4.3,3.8,5.5,3);for(const y of Bt){for(let w=-2;w<=2;w++){const C=w*2,E=-6+ko(w)%2,T=(4-Math.floor(ko(w)*.5))*y;_.box(w%2?Ta:ms,T,E,C-1,T-y,-1,C),_.box(ps,T+y,E+1,C-1,T+y,-2,C-1),_.box(An,T+y,E+1,C-1)}_.box(ms,-2,-4,y*5,2,-1,y*5),_.box(An,1,-3,y*5)}_.box(gs,4,-7,-1,5,0,1),_.box(Si,5,-6,0,5,-1,1),_.box(An,5,-6,-1,5,-6,1),_.oval(ps,0,.6,0,4.8,2.2,5.8,4),_.box(ms,4,0,-4,4,2,4),_.box(An,5,0,-1,5,2,1),_.box(vr,5,2,-1,5,2,1),_.box(ps,5,1,0),_.box(Si,-4,2,-5,3,3,5),_.box(fr,3,3,1,4,3,4)});const b=Jt(h,-3*a,2,4*l);oe(b,_=>{if(e)return e.scarf(_);_.box(gs,-2,-2,0,0,0,1),_.stroke(Si,[-1,-1,0],[-5,-5,1],1.4,1.1),_.stroke(fr,[-3,-3,2],[-6,-7,1]),_.stroke(gs,[-1,-1,0],[-3,-7,0],1.2,.5)});const M=Bt.map(_=>{const y=Jt(d,0,14,_*6.8*l),w=Jt(y,0,-8.4,0),C=oe(y,B=>{if(e)return e.arm(B,_);B.oval(ei,0,0,0,3,3.1,2.7),B.oval(zn,.6,-.5,.3*_,2.4,2.7,2.4),B.oval(_n,-.5,-4.8,0,2.2,4.3,2.2),B.oval(zn,.7,-4,0,2,3,2.1),B.oval(_===1?Si:ps,0,-2,0,2.9,1.2,2.6,4),B.box(_===1?fr:An,-1,-2,2*_,1,-2,2*_)});y.scale.setScalar(m);const E=oe(w,B=>{if(e)return e.fist(B,_);B.oval(_n,0,-.8,0,2.1,2.9,2.1),B.oval(ps,0,-4,0,2.2,3.4,2.2,3.5),B.box(ms,-1,-6,-2,1,-2,2);for(const q of Bt)B.box(An,-1,-2,q*2,1,-2,q*2),B.stroke(Ta,[-1,-3,q*2],[1,-5,q*2]);B.box(An,-2,-6,-1,2,-6,1),B.box(vr,-1,-6,-2,1,-6,2),B.oval(ei,.2,-8.5,0,2.2,2.1,2,3.6),B.box(zn,-1,-10,-1,1,-9,1),B.box(_n,1,-9,-2*_,2,-8,-_),B.box(Yc,-1,-10,0,0,-10,1)}),T=a**.86/m;C.scale.set(T,1,T),E.scale.copy(C.scale);const P=Jt(h,0,0,3.1*_*l),N=Jt(P,0,-11.4,0),z=Jt(N,0,-11.6,0);return oe(P,B=>{if(e)return e.thigh(B,_);B.oval(Ju,0,-3,0,2.9,5,2.9),B.oval(ei,.4,-6,0,2.8,5.4,2.5),B.oval(zn,1,-7,0,2,4,2),B.oval(_n,0,-10,0,2.2,2.6,2)}).scale.set(a**.93,1,l),oe(N,B=>{if(e)return e.shin(B,_);B.oval(ei,0,0,0,2,2.2,2.1),B.oval(zn,1,0,0,1.5,1.6,1.6),B.oval(_n,-.5,-5.6,0,2.1,5.9,1.9),B.oval(ms,-.3,-6,0,2.15,4.6,2.1,3),B.oval(An,0,-3,0,2.2,1.1,2.1,4),B.oval(ps,0,-9,0,2.1,1.2,2,4),B.stroke(Ta,[-1,-4,2*_],[1,-8,2*_]),B.stroke(Ta,[1,-4,2*_],[-1,-8,2*_]),B.box(An,2,-8,-1,2,-4,1),B.box(vr,2,-7,0,2,-4,0)}).scale.set(a**.71,1,a**.71),oe(z,B=>{if(e)return e.foot(B);B.oval(_n,1,-1,0,3.8,1.5,2,3.5),B.box(Ce,-2,-2,-2,4,-2,2),B.box(ps,-1,-1,-2,0,0,2),B.box(zn,3,-1,-1,5,-1,1),B.box(ms,3,-1,-2,3,0,2),B.box(An,3,0,0)}).scale.set(a**.31,1,a**.57),{s:_,arm:y,elbow:w,leg:P,knee:N,foot:z}});p.userData.flexible=b.userData.flexible=!0;const x=(_,y,w,C=r*.62,E)=>{const T=_==="down"?1:_==="fall"?tc(y):0,P=1-T,N=_==="run",z=N||_==="walk",U=ue(w*(t==="titan"?2.12:2.8))*P,W=N?40:22,K=E==null?w*(N?2.28:1.36):E/(W*s.scale.x*i.scale.x),B=z?We(y*8)*We((1-y)*9):0,q=B*(N?1:.48),ot=2*Eo*K,Q=_==="punch"?Zt(y,t==="flare"?.38:.3,.6,.96):0,O=_==="kick"?Zt(y,.27,.6,.91):0,rt=_==="punch"||_==="kick"?Zt(y,0,.315,.56):0,ut=_==="punch"||_==="kick"?Zt(y,.6,.73,1):0,ct=_==="dodge"?Zt(y,.05,.49,.98):0,dt=_==="guard"?We(y/.36)*We((1-y)/.24):0,F=_==="guard"?Zt(y,.57,.66,.9):0,H=_==="hit"?Zt(y,0,.21,.88):0,it=_==="hit"?Zt(y,.08,.47,1):0,mt=_==="fall"?Zt(y,0,.22,.64):0,ht=C/s.scale.y,Lt=Se.clamp(ht*.76-.8,3.65,34),Ft=Tr((21-Lt)/16),D=Tr((Lt-25)/9),Nt=Se.clamp(35.5-ht*.88,-5,24)*Q,L=Q*(e?.42:1.5)+O*(4.2+3.8*Ft+2.4*D)-rt*1.92-2.4*ct-1.6*it-F+.78*ut,V=23.3+.32*U-q*(2.14+1.02*Ar(2*ot))-5.4*ct-1.55*dt-1.7*rt-1.84*it-F-6.5*Ft*O-_r(0,Nt)*.44,I=_==="fall"?Zt(y,.78,.89,1):0;h.position.set(L-T*6,V*P+(e?6.65:5.3)*T+22.6*T*P,1.3*q*ue(ot)+2.4*ct-2.1*O+.8*H),h.rotation.z=T*(Eo/2-.025),d.rotation.z=-.1+U*.014-.26*q-.21*Q-.015*Nt+.32*O+.18*rt+.35*H-.145*it-.36*ct+.12*T+.12*F+.23*mt-.04*I,d.rotation.y=(-.33-.21*q*Ar(ot)+.8*Q-rt*.41+.06*ue(w*1.6)+.19*ut+.31*ct-.25*O-.31*H+.16*dt)*P,d.rotation.x=.15*ct-.11*H+.09*q*ue(ot)+.13*O+.08*mt,g.scale.set(c*(1+.025*U+.035*rt),1+.007*U,l*(1+.018*U)),v.rotation.z=.02+.025*ue(w*2.4)*P+.18*q-.14*O-dt*.18+H*.34-.2*it+.13*ct-.12*rt+.08*mt-.14*I,v.rotation.y=-d.rotation.y*.68+.045*ue(w*1.5)*P-.21*T-.22*H,v.rotation.x=-.24*ct+.16*H,p.rotation.z=-.1+.18*ue(w*4)*P-.42*q-.44*Q+.28*ut+.32*H+T*(t==="flare"?-2.32:1.62),b.rotation.z=-.2+.14*ue(5*w)*P-.63*q-.56*O-.36*Q+.21*ut+1.09*T,b.rotation.y=.18*ue(6*w)*P+.32*ct-.25*H;for(const{s:Z,arm:G,elbow:$,leg:xt,knee:vt,foot:R}of M){const S=Qa(K+(Z===1?.5:0),W,N?.43:.5),X=B*S.lift,et=Z===1?Q:0,at=Z===-1?Q:0;G.position.set(f*2.6*(1-et)+dt*.7+.72*at,14+dt*1.9+.78*at+.3*U,Z*6.8*l);const tt=-Z*5.5*(1-B)+S.x*B-(Z===1&&_==="kick"?0:L),Tt=ct*(Z===1?3.5:.55);if(Mh(xt,vt,R,tt*P,V-2.5-X*(N?8.1:4.2)-Tt,11.4,11.6,1,S.pitch*B),xt.rotation.x=Z*.13*ct+.08*q*ue(ot)+.11*O,Z===1&&_==="kick"){const gt=t2(Se.clamp((V-Lt)/22.9,-1,1)),wt=2.25*O*(1-O)+rt*.94+.37*ut;xt.rotation.z+=O*(gt+.09-xt.rotation.z)+wt,vt.rotation.z+=O*(-.18-vt.rotation.z)-wt*1.16,R.rotation.z+=O*(1.44-gt-R.rotation.z)-.27*rt}xt.rotation.z+=T*(.26+Z*.15-xt.rotation.z)+.24*mt+.11*I,vt.rotation.z+=T*(-.7-Z*.3-vt.rotation.z)-.37*mt,R.rotation.z+=T*(.24-R.rotation.z),G.rotation.z=(Z===1?.54:.87)+.05*ue(w*3+Z)+.79*q*Z*Ar(ot)+et*(1.16-.009*Nt)-rt*Z*.51+dt*.32-.42*O-H*.66+.24*it+.16*at-.17*F-.34*mt-.16*ut*Z,t==="titan"&&(G.rotation.z-=.13*(1-et)*(1-dt)),G.rotation.z+=T*(.06-G.rotation.z),G.rotation.x=-Z*(.17+.23*O+.33*H+.57*T-.22*dt+.17*rt),G.rotation.y=Z*(.15*rt-.26*et-.08*H),$.rotation.z=(Z===1?2.22:1.62)-et*2.02-.74*q+.12*dt+.11*at-.55*H,$.rotation.z+=T*(.08-$.rotation.z),$.rotation.x=Z*(.06-dt*.68-.19*at+.16*ut)}};return x("idle",0,0),{root:i,pose:x}}const Rr=4598309,Cr=7159848,Pr=8999988,Dr=12026194,Ai=3089701,Br=5322294,Ga=7424318,tf=10840151,To=2432813,Wa=4404554,Xa=6836324,vn=16733207,As=16758826;function i2(n){n.oval(ri,-3,-1,0,9,11.8,10.5),n.oval(si,0,1,0,8,11,10),n.oval(ni,1,4,0,7.6,8,9.6),n.stroke(ri,[1,-4,0],[-1,-15,0],6,1);for(const t of Bt){for(let e=0;e<7;e++){const i=-9+e*2.4,s=5.7+3.5*ue(e*.55),r=(6+1.3*ue(e*.6))*t;n.stroke([si,ni,si,_s][e%4],[i,s-3,r],[i-3,-5+ue(e*2.4)*3,r+2*t],3,.7),n.stroke(e%2?ni:_s,[i,s-1,r],[i-3,s-3,r+2*t],1.6,.7)}n.stroke(ri,[4,-1,t*6],[2,-12,t*5],3,.5),n.stroke(si,[5,0,t*5],[4,-9,t*6],3.3,.8),n.stroke(ni,[6,2,t*6],[6,-6,t*7],2.5,.8),n.stroke(_s,[6,5,t*5],[5,-1,t*8],2.2,.7),n.stroke(Qu,[5,7,t*5],[2,3,t*9],1.8,.6),n.stroke(ri,[-7,4,7*t],[-14,-2,8*t],2.5,.6),n.stroke(si,[-6,5,8*t],[-11,-5,9*t],2.4,.7),n.stroke(ni,[-3,5,9*t],[-7,-3,11*t],2.1,.6),n.stroke(si,[0,3,9*t],[-3,-6,10*t],2.4,.7),n.stroke(_s,[2,4,9*t],[1,-1,11*t],1.5,.4),n.stroke(ni,[-2,-3,9*t],[-5,-9,8*t],2,.5),n.stroke(si,[1,-5,8*t],[-2,-13,6*t],2.2,.5),n.stroke(ni,[4,-5,6*t],[2,-10,6*t],1.5,.5),n.stroke(_s,[5,3,7*t],[4,-3,9*t],1.6,.5),n.oval(ri,2,8,t*8,2.7,3.7,3),n.oval(Ps,3.6,8,t*8,1.8,3.1,2.5),n.oval(ri,5,8,t*8,1.1,2,1.6),n.box(ni,5,7,8*t)}for(let t=-3;t<=3;t++){const e=11-ko(t)*.6;n.stroke(t%2===0?Qu:_s,[3,e-1,t*2],[-4,e+t%2,t*2],1.8,1),n.stroke(t%2===0?_s:ni,[4,e-2,t*2],[6,6,t*2],1.6,.6)}n.oval(Wn,5,2,0,5.7,6.8,6.2,2.75),n.oval(Ps,6.5,2,0,4.6,5.6,5.8,2.7),n.oval(Ji,8.5,2,0,3.4,4.7,4.2);for(const t of Bt)n.oval(Ji,8,-.3,t*4,3.6,2.9,2.1),n.stroke(ji,[8,.5,t*5],[6,-2,t*7],1.5,.4),n.stroke(Wn,[9,3.5,t*4],[6,5,t*6],1.2,.5),n.stroke(ri,[11,3,t*2],[9,4,t*5],1,1),n.box(Ce,10,2,t*2,11,3,t*4),n.box(Ce,9,2,t*5,10,3,t*5),n.box(Ce,10,1,t*4,11,1,t*4),n.box(ji,9,1,t*5,10,1,t*5),n.stroke(si,[11,1,t*3],[12,-1,t*3]),n.stroke(Ji,[11,4,t*2],[8,5,t*5]),n.box(Ce,9,1,t*5,11,3,t*5),n.box(16768317,10,2,t*5),n.box(16775351,9,2,t*5),n.box(16763416,11,2,t*4),n.box(Ce,11,2,t*3),n.box(ji,9,0,t*5,10,0,t*5);n.oval(Ps,11,.5,0,2.5,3.6,2.1),n.oval(Ce,10,-3.5,0,4.1,1.6,4.1,3);for(const t of Bt)n.oval(ji,12,-1.5,t*2,2.8,2.1,2.4),n.oval(ns,13,-2,t*2,2,1.6,2),n.box(Wn,12,-1,t*4),n.box(Wn,13,-2,t*4),n.box(Wn,11,-2,t*4),n.stroke(ns,[13,-3,t*3],[13,-5,t*3],1,.4);n.oval(Ce,14,0,0,1.4,1.7,2.5,3.5),n.box(6502186,15,1,-1,15,1,1),n.box(Ce,15,-2,0)}function s2(n,t){if(t==="lion")return i2(n);if(t==="boar"){n.oval(Br,0,1,0,8.4,8.4,7.2),n.oval(Ga,3,-.5,0,7.4,6.2,6.6),n.stroke(Br,[5,1,0],[12,-3,0],5.5,3),n.oval(Ga,9,-1,0,5,3.3,3.8),n.oval(tf,13,-2.5,0,2.1,3.6,4,3),n.oval(12945264,14.5,-2.4,0,1.1,2.7,3.5);for(const e of Bt)n.box(Ai,15,-3,e,15,-2,e*2),n.stroke(Ai,[-1,4,5*e],[0,10,9*e],3,.5),n.stroke(tf,[1,5,6*e],[1,8,8*e],1,.5),n.stroke(Ai,[4,3,6*e],[8,1,5*e],1.4,1),n.box(Ce,6,1,6*e,7,2,6*e),n.box(16755508,7,1,e*6),n.stroke(Dr,[4,-.5,e*6],[7,-1,e*5]),n.stroke(ji,[7,-5,e*4],[11,-4,e*6],1.7,1.5),n.stroke(ns,[11,-4,e*6],[13,-1,e*7],1.5,1),n.stroke(ns,[13,-1,e*7],[12,2,e*8]);return}if(t==="bear"){n.oval(Cr,0,0,0,8.7,8,8.1),n.oval(Pr,3,1,0,6.6,6.6,7.1),n.oval(Dr,8,-1,0,6.3,4.4,4.3),n.oval(13935474,10,-.4,0,4.3,2.6,3.7);for(const e of Bt)n.oval(Rr,-.4,8,6*e,2.8,3.8,3.2),n.oval(Pr,1,8,6*e,1.8,3,2.4),n.oval(Rr,2,8,6*e,1.1,2.2,1.6),n.stroke(Rr,[6,4,6*e],[9,2,3*e],1.4,1),n.box(Ce,7,2,5*e,8,3,5*e),n.box(vr,8,2,e*5),n.box(Ce,7,2,6*e,8,3,6*e),n.box(16764791,7,2,6*e),n.stroke(Dr,[3,3,7*e],[5,4,6*e]),n.stroke(Cr,[4,-1,6*e],[1,-5,7*e],2,.6);n.oval(Ce,13,.4,0,2.3,2,3,3.4),n.box(5587786,14,2,-1,14,2,1),n.box(Ce,12,-3,-3,13,-3,3);return}n.oval(To,0,0,0,8,7,7.5,3),n.oval(Wa,5,1,0,6,5.4,6,3),n.oval(To,10,-.5,0,5.4,3.8,4.5,3);for(const e of Bt){const i=6*e;n.stroke(Xa,[3,4,i],[0,8,i+e],2.8,2),n.stroke(vn,[0,8,i+e],[-3,12,i+2*e],2.5,1.5),n.stroke(As,[-3,12,i+2*e],[-7,15,i+e],1.5,.7),n.stroke(To,[7,2,i],[3,4,i+e],1.6,2),n.stroke(vn,[9,1,4*e],[5,2,i+e],1,1),n.box(16774574,8,1,6*e,7,2,6*e),n.stroke(vn,[0,-1,i+e],[3,-3,i]),n.stroke(vn,[3,-3,i],[7,-2,5*e]),n.box(vn,14,0,e*2,15,1,e*2),n.stroke(vr,[10,-2,4*e],[11,-5,4*e],1.2,.5)}n.stroke(Xa,[10,2,0],[14,5,0],3,2),n.stroke(vn,[14,5,0],[17,9,0],2,1.2),n.stroke(As,[17,9,0],[19,12,0])}function r2(n,t){if(t==="lion"){n.oval(Wn,-4,-.5,0,17,7.5,6.4),n.oval(Ps,-3,1,0,18,7,6.3),n.oval(Ji,-5,4,0,15,4.2,5),n.oval(ji,3,-4,0,13,4.6,5),n.oval(Ps,-13,1,0,8.4,8,7),n.oval(Wn,8,-.6,0,10,9.5,7.4),n.oval(Ps,9,2,0,9,8,7.6),n.oval(si,13,4,0,10,10,8.5);for(const e of Bt)n.stroke(Ji,[-17,6,4*e],[-9,7,3*e],1,.5),n.stroke(Wn,[-10,-1,6*e],[-6,-5,5*e]),n.stroke(ni,[9,9,4*e],[3,5,6*e],2.6,.7),n.stroke(ri,[12,3,6*e],[7,-6,7*e],3,.5)}else if(t==="boar"){n.oval(Br,-2,-1,0,19,9.7,8.1,2.5),n.oval(Ga,5,1,0,14.5,9.5,8.9),n.oval(Ai,2,5,0,15,5.9,6.5);for(let e=-13;e<15;e+=2){const i=9+e*.2+2*Ar(e*.2);n.stroke(Ai,[e,6,0],[e-4,i+e%3,0],3,.6);for(const s of Bt)n.stroke(Br,[e,6,5*s],[e-3,3+ue(e)*2,7*s],2,.5)}}else if(t==="bear"){n.oval(Rr,-2,-2,0,20,11,9.5),n.oval(Cr,-5,0,0,17.6,10,9.8),n.oval(Pr,6,2,0,14,10,10.2),n.oval(Cr,11,-1,0,9.6,10.4,9.2),n.oval(Pr,4,6,0,10,7,8);for(const e of Bt){for(let i=0;i<6;i++)n.stroke(i%2?Cr:Pr,[i*4-12,4,8*e],[i*4-15,-3,9*e],2,.7);n.stroke(Dr,[10,8,6*e],[5,9,6*e],1.3,.5)}}else{n.oval(To,-1,0,0,19,8.5,7.7,2.7);for(let e=-4;e<=3;e++){const i=e*4;n.stroke(e%2?vn:As,[i,5,0],[i-3,11+e*.9,0],2.4,.4);for(const s of Bt)n.stroke(Wa,[i,5,4*s],[i-2,1,7*s],3,1),n.stroke(vn,[i,4,7*s],[i-3,0,8*s],1,.5)}n.oval(Wa,10,2,0,9.6,8.2,8);for(const e of Bt)n.stroke(Xa,[10,6,6*e],[3,13,8*e],2.4,.3),n.stroke(vn,[9,5,7*e],[7,0,8*e],1.4,.8)}}function o2(n,t){const e=n==="lion"||n==="boar"||n==="bear"||n==="ember",i=e?null:new Qx(n),s=n==="lion",r=n==="boar",o=n==="bear",a=n==="ember",[l,c,f,m,h]=e?{lion:[1.1,30.5,20,16.5,5.5],boar:[.8,27,16,16,-.5],bear:[1.1,33.5,20,17,2],ember:[1,28.5,18,15,3]}[n]:[i.height,i.dimensions[1],i.dimensions[0],i.dimensions[2],i.dimensions[3]],[d,g,v]=e?{lion:[Ps,Wn,Ji],boar:[Br,Ai,Ga],bear:[Cr,Rr,Pr],ember:[Wa,To,Xa]}[n]:i.colors,p=new Yn,u=Jt(p);u.rotation.y=-Eo/2,u.scale.setScalar(l*t/c),i&&(u.scale.x=i.forward*t);const b=Jt(u),M=Jt(b,m,h,0);i&&M.scale.setScalar(i.headScale);const x=oe(b,U=>i?i.body(U):r2(U,n));oe(M,U=>i?i.face(U):s2(U,n));const _=Jt(M,6,r?-4.65:-3.5,0);oe(_,U=>{if(i)return i.jaw(U);if(U.oval(s?ji:o?Dr:d,3,-1.5,0,4.8,2.1,3.8),U.oval(Ce,4,0,0,4.5,1.3,3.6),U.oval(a?vn:11353144,5,.3,0,3.2,1,2.5),!r){U.box(s?ns:v,6,-2,-2,8,-1,2);for(const W of Bt)U.box(ns,5,0,3*W,5,1,3*W)}});const y=Jt(b,-18,3+(i?.rump??0),0),w=Jt(y,-8,-4,0);oe(y,U=>{if(i)return i.tail(U,!1);o?U.oval(Rr,-3,-1,0,2.7,3,2):r?(U.stroke(Br,[0,0,0],[-6,-2,0],1.3,.6),U.stroke(Ai,[-6,-2,0],[-6,-8,0],.6,1.1),U.stroke(Ai,[-6,-8,0],[-8,-10,0],1.6,.5)):(U.stroke(d,[0,0,0],[-6,-2,0],a?3.4:1.8,1.4),U.stroke(d,[-6,-2,0],[-8,-4,0],1.4))}),(s||a||i?.cat&&n!=="lynx")&&oe(w,U=>{if(i)return i.tail(U,!0);U.stroke(d,[0,0,0],[-5,-7,0],1.2,1.1),U.stroke(d,[-5,-7,0],[-9,-9,1],1.1),U.stroke(d,[-9,-9,1],[-13,-8,2],1.1),U.stroke(a?vn:ri,[-13,-8,2],[-16,-5,2],1.6,2.4),U.stroke(a?As:si,[-16,-5,2],[-17,-2,1],1.8,.6),U.stroke(a?As:ri,[-17,-5,2],[-19,-3,2],1.3,.6)});const C=Bt.flatMap(U=>Bt.map(W=>{const K=W===1,B=K?s?9.5:10.5:-12.5,q=U*(i?i.width*.72:o?6.7:r?5.3:K&&s?4:4.8),ot=K?0:i?.rump??0,Q=(f+ot)*.45,O=(f+ot)*.48,rt=Jt(b,B,ot,q),ut=Jt(rt,0,-Q,0),ct=Jt(ut,0,-O,0),dt=i?.radius??(o?4.6:r?3:a?3.8:3.35);return oe(rt,F=>{const H=dt+(K?.7:1.4);F.oval(d,0,-.8,0,H+.8,Q*.86,H),F.oval(d,.1,-Q*.56,0,H*.82,Q*.75,H*.76),F.oval(v,.3,.5,U*1.7,H-.2,Q*.6,H-1.5),F.oval(g,-.6,-Q+.5,0,dt*.85,dt*1.1,dt*.8),i&&(n==="wolverine"&&!K&&F.stroke(i.colors[3],[-4,2,3*U],[3,0,4*U],1.45,1.3),(n==="wolf"||n==="jackal")&&F.oval(i.colors[3],.2,-Q*.8,0,dt*.85,Q*.48,dt*.84),i.markings(F,B,!0)),s&&(F.stroke(Wn,[-2,-2,U*3],[-1,-6,U*2],1,.5),K&&F.oval(Wn,.5,1,U*1.8,3.8,4.2,2.8)),a&&(F.stroke(vn,[-3,2,U*4],[0,-2,U*5],1,.5),F.stroke(As,[0,-2,U*5],[2,-2,U*4]))}),oe(ut,F=>{const H=dt*(r?.61:.75);F.stroke(r?g:d,[0,0,0],[K?0:-1,-O*.52,0],H+.35,H),F.stroke(o||r?g:d,[K?0:-1,-O*.52,0],[0,-O+1,0],H,H*.69),i&&((n==="wolf"||n==="jackal"||n==="cheetah")&&F.stroke(i.colors[3],[0,-O*.33,0],[0,-O+1,0],H+.35,H*.73),(n==="lynx"||n==="snow")&&F.stroke(i.colors[3],[0,-O*.62,0],[0,-O,0],H+.4,H*.75),(n==="hyena"||n==="wolverine"||n==="blackbear")&&F.stroke(g,[0,-1,0],[0,-O+1,0],H+.2,H*.77),(n==="tiger"||n==="leopard"||n==="snow")&&i.markings(F,B+4,!0)),s&&F.stroke(Ji,[1,-3,U],[1,-O+1,U],1.25,1.2),a&&F.stroke(vn,[-1,-4,U*2],[1,-6,U*2])}),oe(ct,F=>{if(i){const H=i.ursine||n==="wolverine",it=n==="wolverine"||n==="blackbear"||n==="hyena"?g:i.deepFur||i.narrow?i.colors[3]:v,mt=i.ursine||i.deepFur?3.65:i.narrow?2.25:3;F.oval(it,.75,-.35,0,mt+1.4,2.15,mt,3.3);for(let ht=-1;ht<=1;ht++){const Lt=(H?5:4)-ko(ht);F.oval(it,Lt,-.8,ht*1.8,1.6,1.6,1.2),F.box(H?Ce:g,Lt+1,-2,ht*2),H&&F.box(n==="polar"?Ce:12098161,Lt+2,-1,ht*2)}}else if(r){F.oval(Ai,.5,0,0,2.5,1.9,1.9);for(const H of Bt)F.oval(Ce,1.5,-1,H,2.4,1.6,1.1,3)}else{const H=o?3.5:2.8;F.oval(o?g:d,.8,-.2,0,H+1.4,2.3,H,3);for(let it=-1;it<=1;it++){const mt=(o?5:4)-ko(it);F.oval(s?Ji:g,mt,-.7,it*2,1.8,1.6,1.2),s?(F.box(ji,mt+1,-1,it*2),F.box(10510635,mt,-2,it*2,mt+1,-2,it*2)):F.box(a?As:Dr,mt+2,-1,it*2)}}}),{s:U,end:W,front:K,x:B,y:ot,a:Q,b:O,thigh:rt,shin:ut,foot:ct}}));y.userData.flexible=!0;const E=o||i?.ursine,T=s||i?.cat,P=i?.hound,N=Se.clamp((pi[n].front+.3)*t/u.scale.x-(10+f*.93+5),4.15,11.5),z=(U,W,K,B,q)=>{const ot=t*p.scale.y,Q=U==="fall"?tc(W):U==="down"?1:0,O=1-Q,rt=ue(K*(E?2.14:P?3.65:3))*O,ut=U==="run"||U==="charge"||U==="walk",ct=U!=="walk",dt=U==="charge",F=f*(ct?E?1.72:2.08:1.25),H=q==null?K*(E?1.85:i?.narrow?2.9:2.35)/Math.sqrt(ot):q/(u.scale.x*p.scale.x*F),it=H*2*Eo,mt=ut?We(W*(dt?4:8))*We((1-W)*(dt?3.3:8)):0,ht=mt*(ct?1:.57),Lt=Zt(W,P?.37:E?.24:.3,.6,.963),Ft=U==="pounce"?Zt(W,.245,.48,.825):0,D=U==="pounce"?We((W-.3)/.21)*We((.824-W)/.208):0,Nt=U==="bite"?Lt:0,L=U==="swipe"?Lt:0,V=dt?Zt(W,.15,.6,.91):0,I=U==="fire"?Zt(W,.13,.46,.93):0,Z=["bite","swipe","pounce","charge","fire"].includes(U)?Zt(W,0,E?.33:.25,.49):0,G=U==="swipe"?Zt(W,.58,.71,.95):0,$=U==="pounce"?Zt(W,.693,.823,.995):0,xt=U==="bite"?Zt(W,.6,.715,.94):0,vt=U==="hit"?Zt(W,0,.21,.86):0,R=U==="hit"?Zt(W,.09,.5,1):0,S=U==="dodge"?Zt(W,.05,.48,.98):0,X=U==="guard"?Zt(W,0,.5,1):0,et=U==="fall"?Zt(W,0,.26,.64):0,at=(B??l*ot)/(u.scale.y*p.scale.y),tt=Se.clamp((at*.84-f-h+2)/f,-.68,.55),Tt=_r(0,-tt)*_r(Nt,L,V,Ft),gt=Se.clamp(at/c,.28,1.5),wt=(7.4*gt+5*_r(0,1/ot-1)*e2(1,gt))*Ft,Dt=ue(it*2)*.036*ht-.045*Z+.115*Ft+(E?.34:.19)*L-(r?.04:.078)*V+.046*I+.13*vt-.048*R-.09*$-.105*Tt,ft=f+.28*rt-(r?1.35:T?3.63:2.8)*Z-ht*(1.7+.9*Ar(it*2))-.6*Nt-3.15*$-2.1*R-2.35*S-X-4.2*Tt,Et=(P?3.4:2.65)*Nt+3.3*V+N*(L+D)-1.8*vt-2.2*Z-1.9*xt-1.7*S+.72*$,Ct=(i?f:o?24:r?16.5:20)*Q*O;b.position.set(Et,(ft+wt)*O+(i?i.width+2.45:o?12.4:s?11:r?9.45:10)*Q+Ct,1.65*S+.54*ue(it)*mt+.85*vt),b.rotation.z=Dt-Q*.04,b.rotation.x=Q*1.52+.09*S+.1*vt-.1*L+.08*G,b.rotation.y=.042*ue(it)*ht+.12*S+.12*R-.18*G+(U==="swipe"?.16*Z:0),x.scale.set(1-.016*Z,1+.014*rt-.025*$,1+.029*rt+.036*Z+.044*I),M.position.x=m+1.5*Nt-.83*Z-.8*vt,M.position.y=h+.37*rt-(r?.4:1.5)*Z+.64*Ar(it*2)*ht-(r?.65:1.6)*V+tt*(Nt*2+V)-$+.94*vt,M.rotation.z=-.055+.03*ue(K*2)*O-(r?.01:.08)*ht-(r?.06:.16)*Z-.11*Ft+.21*vt+.09*Nt+.135*I-.1*Q-.12*$+.25*tt*(Nt+V)+.1*et,M.rotation.y=(.345+ue(K*1.7)*.041)*(1-_r(mt,Nt,L,V,Ft,I,Q))-.08*L+.29*vt+.21*xt-.16*S-.14*G,M.rotation.x=-.14*vt+.14*xt+.22*et-.12*Q,_.rotation.z=-.09-.043*rt-.13*ht-.53*Ft-.65*I-.24*vt-.22*L+.08*Q-(U==="bite"?.73*Zt(W,.058,.43,.606):0),y.rotation.y=((i?.21:.33)*ue(K*2.2)+.17*ht*ue(it)-.24*L+.28*S)*O+(i?.09:.21)*Q,y.rotation.z=.09*ue(K*2)*O-.48*ht-.31*Z-.33*Ft-.48*L-.29*vt-.28*Tt,w.rotation.z=(.18*ue(K*2.7+.4)-.12*ht-.23*Ft-.24*G)*O,w.rotation.y=(.44*ue(K*2.2+1)+.27*S-.38*L)*O;for(const{s:bt,end:Mt,front:zt,x:k,y:_t,a:yt,b:Pt,thigh:pt,shin:lt,foot:It}of C){const Wt=ct&&!E?(zt?0:.45)+(bt===1?.19:0):bt===Mt?0:.5,ee=Qa(H+Wt,F,ct?.39:.56),jt=ee.lift*mt,qt=(zt?1.5+bt*2.15:-2.3+bt*3.1)*(1-mt*.8)+ee.x*mt-Et*(1-_r(Ft,L,V))+.75*$,ne=ft+_t+k*ue(Dt)-2.5-jt*(ct?6.8:3.8)-(bt===1?3:1)*S;if(Mh(pt,lt,It,qt,ne,yt,Pt,-Mt,ee.pitch*mt),pt.rotation.z-=Dt,pt.rotation.x=-bt*.13*S,zt){const ge=bt===-1&&U==="swipe",Ke=D+(ge?L:0),Un=1.61+.46*tt-Dt-.15*Ft;pt.rotation.z+=(Un-pt.rotation.z)*Ke+(ge?.66*Z+.23*G:0),lt.rotation.z+=(-.08-lt.rotation.z)*Ke+(ge?.49*Z+.42*G:0),It.rotation.z+=(-1.13-It.rotation.z)*Ke+1.2*Ke*(1-Ke)-.18*$,pt.rotation.x+=-bt*Ft*.12+(ge?.54*Z-.29*L-.34*G:0)}else pt.rotation.z-=Ft*1.04,lt.rotation.z+=Ft*.36;pt.rotation.z+=Q*((zt?.57:-.34)+bt*.15)+et*bt*.15,lt.rotation.z-=Q*Mt*.6}};return z("idle",0,0),{root:p,pose:z}}function a2(n,t,e){const i=re(n),s=i?n2(t,n):n==="ibex"||n==="croc"||n==="muskox"||n==="elk"?Yx(n,e):o2(n,e),r=s.pose,o=zx(s.root);let a=!1;return s.pose=(...l)=>{!a&&s.root.rotation.y!==0&&(ue(s.root.rotation.y)<0===i&&(s.root.children[0].scale.z*=-1),a=!0),r(...l),o(l[0]==="down"?1:l[0]==="fall"?l[1]:0)},s}const{clamp:Yl,lerp:c2}=Se;function l2(n){const t=n.frames,e={left:new Float32Array(t.length),right:new Float32Array(t.length)};for(const r of["left","right"])for(let o=1;o<t.length;o++){const a=t[o][r],l=t[o-1][r];(a.action==="walk"||a.action==="run"||a.action==="charge")&&(e[r][o]=(a.action===l.action?e[r][o-1]:0)+(a.x-l.x)*Math.sin(a.yaw)+(a.z-l.z)*Math.cos(a.yaw))}const i=t.map(({left:r,right:o})=>[r.x,r.z,o.x,o.z]),s=i.map((r,o)=>{const a=[0,0,0,0];for(let l=-12;l<=12;l++){const c=i[Yl(o+l,0,i.length-1)];for(let f=0;f<4;f++)a[f]+=c[f]*(13-Math.abs(l))/169}return a});return{replay:n,smooth:s,stride:e}}function h2(n,t,e,i,s,r,o,a){const{replay:l,smooth:c}=n,[f,m,h,d]=c[t],g=Math.max(.01,Math.hypot(f-h,m-d)),v=(f+h)/2,p=(m+d)/2,u=l.winner!=="draw"?Se.smoothstep(e,l.duration-1.52,l.duration-.2):0,b=1-Se.smoothstep(e,0,1.32);let M=0;if(a)for(const q of l.events){if(q.t>e+.55)break;if(!q.damage||q.t<e-.7)continue;const ot=Se.smoothstep(e,q.t-.52,q.t+.05)*(1-Se.smoothstep(e,q.t+.05,q.t+.68));M=Math.max(M,ot*Yl((q.damage+(q.counter?15:0))/33,.18,1))}const x=a?.34*Math.sin(.83*e)+b*.45-u*.38:.19*Math.sin(.45*e),_=Math.atan2(m-d,h-f)+x,y=Math.max(1.72,r*(a?1.96:2.18)),w=a?1-.25*M-.13*u:1,C=g+(o.left+o.right)*w+Math.max(.79,.48*r),E=Math.max(y,C/s)*(a?1-.105*M+.022*b-.043*u:1),T=Math.max(2.4,Math.min(7.7-Math.hypot(v,p)*.46,E*1.36)),P=.225*Math.sin(x)*(C-.8)**2/T,N=Yl((.44*(o.right-o.left)*w+P)/g,-.45,.45),z=v+(h-f)*N,U=p+(d-m)*N,W=i.left.hp===0||i.right.hp===0,K=c2(.49,.4,W?u:0)*r,B=a?.195+.072*Math.cos(e*.93)-.134*b+.15*u-.06*M:.22;return{targetX:z,targetZ:U,d:T,angle:_,span:E,focus:Math.max(.29,K),rise:B}}const{clamp:$c}=Se,u2={sunset:[8999217,16768146],moon:[4864872,10670335],snow:[7968699,15989759]},$l=n=>new Wr({color:n,transparent:!0,depthWrite:!1,side:ai}),ef=n=>{const t=new Oe(new gh(.942,1,40),$l(n));return t.rotation.x=-Math.PI/2,t};function f2(n){const t=new Va(new Ka(1,8),$l(16777215),120);t.frustumCulled=!1,t.material.opacity=.38,t.renderOrder=1;const e=new Ee,i=ef(16764788),s=ef(16773036),r=new Yn;for(let l=0;l<3;l++){const c=[],f=[];for(let d=0;d<=18;d++){const g=d/18,v=.045*Math.sin(g*Math.PI),p=(g-.5)*1.42,u=Math.sin(Math.PI*g)*.24+(l-1)*.15;c.push(p,u+v,0,p,u-v,0),d<18&&f.push(2*d,2*d+1,2*d+2,2*d+1,2*d+3,2*d+2)}const m=new fn;m.setAttribute("position",new Xe(c,3)),m.setIndex(f);const h=new Oe(m,$l(16773043));h.material.blending=Do,r.add(h)}n.add(t,i,s,r);function o(){t.count=0,i.visible=s.visible=r.visible=!1}o();function a(l,c,f,m,h){o();const d=l.config.venue??"sunset",[g,v]=u2[d];t.material.color.setHex(g);for(const p of Ne){const u=re(l.config[p].kind),b=$c(Math.cbrt(l.config[p].mass/(u?70:140)),.45,1.8),M=Math.min(Math.floor(c*60),l.frames.length-1);for(let x=M-M%9;x>Math.max(0,M-190);x-=9){const _=l.frames[x][p],y=l.frames[x-1][p];if(Math.hypot(_.x-y.x,_.z-y.z)<.006||!["run","walk","charge","dodge"].includes(_.action))continue;const w=(x%18?1:-1)*.137*b,C=Math.sin(_.yaw),E=Math.cos(_.yaw),T=b*Math.min(1,(190-M+x)/75);for(let P=0;P<(u?1:2);P++){const N=u?0:(P===0?.32:-.32)*b;e.position.set(_.x+w*E+N*C,.014,_.z-w*C+N*E),e.rotation.set(-Math.PI/2,_.yaw,0,"YXZ"),e.scale.set((u?.067:.089)*T,(u?.145:.116)*T,1),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix)}}}t.instanceMatrix.needsUpdate=!0;for(let p=l.events.length-1;p>=0;p--){const u=l.events[p],b=c-u.t;if(b<0)continue;if(b>.78)break;if(u.kind!=="hit"&&u.kind!=="block"&&u.kind!=="dodge")continue;const M=u.kind==="hit"?u.from:on(u.from),x=on(M),_=l.frames[Math.min(l.frames.length-1,Math.round(u.t*60))],y=_[M],w=_[x],C=!!u.counter||u.damage>=24||w.hp===0,E=Math.atan2(w.x-y.x,w.z-y.z),T=$c(.42+u.damage/65,.46,1.22);if((C||y.action==="charge"||y.action==="pounce")&&b<.54&&u.kind!=="dodge")for(const[P,N]of[i,s].entries()){const z=(b-.07*P)/.47;z<0||z>1||(N.visible=!0,N.material.color.setHex(P?v:u.counter?8781813:v),N.material.opacity=(1-z)**2*(P?.64:.94),N.position.set(w.x,.022+.004*P,w.z),N.scale.setScalar((.13+1.56*Math.sqrt(z))*T))}if((y.action==="swipe"||y.action==="pounce"||y.action==="kick"||y.action==="punch")&&b<.235){const P=b/.235,N=Math.min(h[x]*.76,Math.hypot(w.x-y.x,w.z-y.z)*.47);r.visible=!0,r.position.set(w.x-Math.sin(E)*N,Math.min(m[M],m[x])*.92+.18*(1-P),w.z-Math.cos(E)*N),r.quaternion.copy(f.quaternion),r.translateZ(Math.min(.48,h[x]*.58+.12));const z=M==="left"?1:-1;r.rotateZ(z*((y.action==="kick"?.53:-.72)+P*.28));const U=$c(m[M]*.72,.38,1.16);r.scale.set(z*U*(.58+P*.68),U*(1-P),U),r.children.forEach((W,K)=>{const B=W;B.visible=K===1||y.action==="swipe",B.material.color.setHex(u.kind==="block"?9691135:u.counter?8256493:16768145),B.material.opacity=(1-P)*(u.kind==="dodge"?.37:.87)})}break}}return{draw:a,clear:o}}const Ie=Math.PI*2,{cos:ii,sin:le,sqrt:qi,abs:ve,max:wi,floor:Vn}=Math;function Fa(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function d2(n="sunset"){return{sunset:{fog:16622185,density:.029,key:16768931,fill:16767932,hemi:16774375,ground:11559538,keyPower:2.35,fillPower:1.35,hemiPower:1.61},moon:{fog:4800390,density:.027,key:10406655,fill:16762538,hemi:12965631,ground:8540292,keyPower:2.68,fillPower:1.25,hemiPower:1.45},snow:{fog:11852271,density:.024,key:16772038,fill:14939135,hemi:15202047,ground:9743826,keyPower:2.13,fillPower:1.38,hemiPower:1.48}}[n]}function p2(n){const t=n==="moon",e=n==="snow",i=768,s=23/i,r=Fa(73453),o=new Uint8ClampedArray(i*i*4),a=Float32Array.from({length:16384},()=>r()-.5),l=(m,h)=>a[(m&127)+((h&127)<<7)];function c(m,h){const d=Vn(m),g=Vn(h),v=m-d,p=h-g;return(l(d,g)*(1-v)+l(d+1,g)*v)*(1-p)+(l(d,g+1)*(1-v)+l(d+1,g+1)*v)*p}for(let m=0,h=0;m<i;++m){const d=(m-i/2)*s;for(let g=0;g<i;++g,h+=4){const v=(g-i/2)*s,p=qi(v*v+d*d),u=l(g,m),b=c(g/23,m/14),M=b*24+c(g/6,m/3)*10+c(g/59,m/64)*16,x=Vn(M*.16)*6+u*11,_=p+b*.026+u*.038,y=_>9.12&&_<9.39,w=ve(_-9.02)<.036||ve(_-9.5)<.05,C=ve(_-3.27)<.047||ve(_-3.43)<.021;let E=0;(y||w||C||_>3.46&&_<3.7&&ve(le(Math.atan2(v,d)*16))<.11)&&u+b*.4>-.39&&(E=y?-.85:C?.71:.87);const T=Math.atan2(v,d);if(_>8.39&&_<8.98&&ve(ve(_-8.68)+.26*ve(le(T*32))-.25)<.044&&(E=.71),_>2.67&&_<3.22&&ve(_-2.71-ve(le(T*4))*2.09)<.078&&(E=.58),t){const Q=T*12/Math.PI,O=ve(Q-Math.round(Q));_>3.79&&(O<.044/_||ve(_%1.6)<.027)&&(E=-.41),_<2.93&&ve(_*(1.84-ve(ii(T*4)))-2.4)<.043&&(E=.29),ve(_-2.86)<.036&&ve(le(T*4))<.43&&(E=.57)}const P=d*.781-v*.625,N=v*.781+d*.625+qi(wi(0,15.23**2-P*P)),z=Math.atan2(v-N*.781,N*.625-d),U=N<7?28:32,W=ve(z*U/Ie-Math.round(z*U/Ie)),K=(U===28?4.38:7.83)+qi(wi(0,1.5-W**2*11)),B=W<.35&&N<K&&N>(U===28?3.7:6.98),q=wi(0,p-8.7)*.19+wi(0,p-10.1)*.32,ot=Math.min(.68,q+(B?.025:.17)*Se.clamp((10.54-N)*3,0,1));if(t){const Q=x*.65+Math.floor(c(g/76,m/76)*5)*3;o[h]=(67+Q+E*67)*(1-ot),o[h+1]=(71+Q+E*130)*(1-ot),o[h+2]=(109+Q+E*147)*(1-ot*.72)}else if(e){const Q=ve(b*2.2+c(g/78,m/88))<.05&&_>3.7?14:0,O=x*.75+Q;o[h]=(183+O-E*74)*(1-ot*.9),o[h+1]=(209+O-E*61)*(1-ot*.65),o[h+2]=(228+O-E*35)*(1-ot*.47)}else o[h]=(201+x+E*51)*(1-ot),o[h+1]=(143+x+E*73)*(1-ot),o[h+2]=(88+x*.8+E*78)*(1-ot*.32);o[h+3]=255}}for(let m=0;m<6600;m++){const h=Vn(r()*i),d=Vn(r()*i),g=1+Vn(r()**2*7),v=1+Vn(r()*1.6),p=(r()<.49?1:-1)*(7+r()*22);for(let u=0;u<g;u++)for(let b=0;b<v;b++){if(r()<.2||h+u>=i||d+b>=i)continue;const M=(h+u+(d+b)*i)*4;for(let x=0;x<3;x++)o[M+x]=Se.clamp(o[M+x]+p,0,255)}}const f=new ph(new Uint8Array(o.buffer),i,i);return f.colorSpace=rn,f.magFilter=an,f.minFilter=go,f.generateMipmaps=!0,f.needsUpdate=!0,f}const Hn=()=>({matrices:[],colors:[]});function nf(n="sunset"){const t=n==="moon",e=n==="snow",i=new Yn;i.name="Flavian amphitheatre";const s=Fa(726273),r=L=>L[Vn(s()*L.length)],o=Hn(),a=Hn(),l=Hn(),c=Hn(),f=[Hn(),Hn(),Hn(),Hn()],m=[Hn(),Hn(),Hn()],h=[12682331,13207901,13867113,14329461,14722675,12419158],d=[9592136,11695440,12157279,10051144,11036490,10184522],g=[15383427,14722673,15644803,15779983,14855292],v=3745323,p=16038993,u=new Ee,b=new Map;function M(L){const V=b.get(L);if(V)return V;const I=new Kt(L);if(t||e){const Z=I.r*.43+I.g*.42+I.b*.15;t?I.setRGB(Z*.38+.012,Z*.39+.016,Z*.81+.043):I.setRGB(Z*.72+.058,Z*.88+.085,Z+.132)}return b.set(L,I),I}function x(L,V,I,Z,G,$,xt,vt,R=0,S=o){u.position.set(V*le(L)+I*ii(L),Z,-V*ii(L)+I*le(L)),u.rotation.set(0,-L,R,"YXZ"),u.scale.set(G,$,xt),u.updateMatrix(),S.matrices.push(u.matrix.clone()),S.colors.push(S===o?M(vt):new Kt(vt))}function _(L,V,I,Z,G,$=48,xt=!1){const vt=2*(L+Z*.5)*Math.tan(Math.PI/$);for(let R=0;R<$;R++)xt&&Math.min(R%($/4),$/4-R%($/4))*vt<1.7||x(R*Ie/$,L,0,V,vt+.01,I,Z,G)}const y=new Oe(new Wo(23,23),new Gl({map:p2(n)}));y.rotation.x=-Math.PI/2,y.receiveShadow=!0,i.add(y);for(let L=0;L<580;L++){const V=s()*Ie,I=2.85+qi(s())*7.45,Z=(.018+s()**3*.115)*(I<5?.55:1);x(V,I,0,.13*Z,Z,.39*Z,.75*Z,r([10709822,12352589,14920564,15776637]),s()*.31)}_(10.9,.8,1.6,.44,6503989,48,!0);for(let L=0;L<80;L++){if(Math.min(L%20,20-L%20)<2)continue;const V=L*Ie/80;for(let I=0;I<4;++I){const Z=s()*.018;x(V,10.735+Z,0,.29+I*.351,.845,.338,.38,r(I<2?d:h))}}_(10.66,.103,.206,.43,7553071,48,!0),_(10.63,.244,.082,.38,11298888,48,!0),_(10.69,1.42,.091,.42,8145465,48,!0),_(10.65,1.54,.16,.59,14919794,48,!0),_(10.78,1.664,.09,.59,16763528,48,!0);for(let L=0;L<24;L++){if(L%6===0)continue;const V=L*Ie/24;x(V,10.43,0,.84,.405,1.38,.39,10181443),x(V,10.38,0,.19,.58,.38,.58,8934207),x(V,10.36,0,1.44,.53,.16,.53,13930336),x(V,10.36,0,1.59,.66,.16,.59,15579508)}function w(L){x(L,10.75+.43,0,1.37,3.76,2.74,.28,v);for(let G of[-1,1]){x(L,10.75+.13,G*1.56,1.12,.86,2.24,.83,8737082);for(let $=0;$<5;$++)x(L,10.75-.17,G*1.435,.18+$*.35,.564,.343,.49,r(h));x(L,10.75-.2,G*1.45,.16,.71,.32,.72,10380101),x(L,10.75-.16,G*1.46,1.48,.76,.16,.78,15777153)}for(let G=-8;G<=8;G++){const $=G*.14,xt=1.48+qi(wi(0,1.18*1.18-$*$));x(L,10.75+.018,$,xt*.5,.137,xt,.23,r([6305831,7158821,5189671,5713950])),G%2===0&&x(L,10.75-.168,$,xt*.5,.058,xt,.13,3154986)}for(const G of[.24,.95,1.72,2.25]){const $=G>1.48?qi(1.3923999999999999-(G-1.48)**2):1.18;x(L,10.75-.24,0,G,2*$,.093,.09,3548971);for(let xt=-3;xt<=3;xt++)x(L,10.75-.295,xt*$/3.3,G,.038,.038,.042,12944711)}for(let G=0;G<15;G++){const $=(G+.5)*Math.PI/15,xt=G===7;x(L,10.75-.17,ii($)*1.451,1.48+le($)*1.451,xt?.72:.55,.342,xt?.83:.59,xt?16040832:r(g),$),x(L,10.75-.127,ii($)*1.765,1.48+le($)*1.765,.092,.383,.39,11036231,$)}x(L,10.75-.63,0,2.92,.16,.16,.06,10115890,Math.PI/4),x(L,10.75-.67,0,2.92,.085,.085,.04,p,Math.PI/4)}for(let L=0;L<4;L++)w(L*Ie/4);for(let L=0;L<4;L++){const V=L*Ie/4;for(const I of[-1,1]){const Z=t?7856127:e?12577535:14917698;x(V,10.395,.237*I,1.34,.102,.12,.09,Z,Math.PI/4,l);for(let G=0;G<8;G++){const $=G*Math.PI/4;x(V,10.34,.237*I+.073*ii($),1.236+.085*le($),.035,.073,.035,Z,$,l)}}if(e)for(let I=-10;I<=10;I++){const Z=I*.145,G=1.48+qi(1.8**2-Z*Z);x(V,10.46,Z,G+.01,.215,.128+.07*le(I),.56,15793151,0,l),I%3===0&&x(V,10.115,Z,G-.122,.048,.32+.105*ii(I),.062,11592445,0,l)}}const C=t?[5852037,3363727,8410512,10974833,4015466,6516907,9135759]:e?[2376022,6256251,2976888,10369335,10183504,6842500,5651542]:[8531764,12804409,13867353,13206867,10127196,10306112,6051157,6505299,3433577,7956054,5781058,5522768,12951672,13476719],E=[8930609,11623734,13400400,15114604,15903344,9916727],T=[2498086,4925733,3745330,3416370,7426114,5518384];for(let L=0;L<4;L++){const V=11.43+L*.805,I=1.435+L*.416;_(V,I*.5,I,.88,L%2?7160380:7883064),_(V,I,.08,.93,12810833);const Z=124+L*10;for(let G=0;G<Z;G++){const $=(G+L*.29+s()*.14)*Ie/Z;if(ve(le($*2))<.14||s()<.115)continue;const xt=f[Vn(s()*f.length)],vt=.41+s()*.19,R=r(E),S=r(C),X=s()<.19;if(x($,V,0,I+vt*.49,.353,vt,.25,S,0,xt),x($,V,0,I+vt+.105,.212,.23,.229,R,0,xt),x($,V+.016,0,I+vt+.217,.23,.112,.25,r(T),0,xt),e&&x($,V,0,I+vt+.279,.27,.086,.27,S,0,xt),X){const et=s()<.5?-1:1;x($,V-.02,.224*et,I+vt+.026,.086,.335,.11,R,-et*.43,xt),x($,V-.02,.298*et,I+vt+.188,.109,.111,.116,R,0,xt)}else s()<.32&&x($,V-.135,0,I+vt*.57,.105,vt*.85,.041,14727048,.44,xt)}for(let G=0;G<4;G++){const $=G*Ie/4;x($,V-.24,0,I+.106,1.36,.2,.46,r(h)),x($,V+.16,0,I+.304,1.36,.2,.46,r(h))}}function P(L,V,I,Z,G){const $=Math.tan(Math.PI/V)*2*L,xt=$*.368,vt=.94;I<4&&_(L,I*.5,I,vt,7554363,V);for(let R=0;R<V;R++){const S=R*Ie/V,X=S+Math.PI/V,et=(Z+I)*.5;if(x(X,L,0,et,$*.285,Z-I,vt,r(h)),x(X,L-.5,0,et,$*.146,Z-I,.39,r(g)),x(X,L-.515,0,I+.15,$*.24,.29,.56,14062940),x(X,L-.54,0,I+.323,$*.18,.131,.44,15775355),x(X,L-.53,0,Z-.12,$*.206,.195,.54,14261356),x(X,L-.52,0,Z+.025,$*.266,.14,.61,15778186),e){x(X,L-.36,0,Z+.157,$*.326,.165,.98,16187391,0,l);for(let at=-2;at<=2;at++)x(X,L-.893,at*.173,Z-.05,.052,.21+.22*(1+le(at*3.7+R)),.074,12969727,0,l);if(R%7!==3&&R%7!==4)continue}for(let at=0;at<11;at++){const tt=(at+.5)*Math.PI/11,Tt=xt+.154,gt=ii(tt)*Tt,wt=Z+le(tt)*Tt;x(S,L-.045,gt,wt,.415,Tt*.305,vt+.12,r(h),tt),x(S,L-.585,gt,wt,at===5?.478:.3,Tt*.296,.136,r(g),tt)}for(let at=0;at<14;at++){const tt=(at-6.5)*$/14,Tt=Z+qi(wi(0,(xt+.16)**2-tt*tt));x(S,L,tt,(Tt+G)*.5,$/13.47,G-Tt,vt,r(d))}x(X,L-.54,0,(Z+G)/2,$*.129,G-Z,.31,13669220),x(X,L-.61,0,G-.22,$*.217,.27,.5,15248500)}e||(_(L,G-.1,.19,1.22,8669495,V),_(L,G+.026,.17,1.46,14852720,V),_(L,G+.19,.2,1.19,10378818,V),_(L,G+.34,.145,1.47,15840887,V))}if(P(15.23,28,3,4.385,6.275),!e)P(16.58,32,6.585,7.83,9.63),_(16.58,10.18,.287,1.12,11825485,32),_(16.58,10.36,.124,1.36,15905649,32);else{const L=Fa(7830);for(let V=0;V<70;V++){const I=Ie*(V+L()*.58)/70,Z=17.6+L()*4.2,G=1.55+2.46*L(),$=2.15;x(I,Z,0,$+G*.36,.19,G*.75,.19,4535864,0,l);for(let xt=0;xt<5;xt++){const vt=G*(.51-xt*.089),R=$+G*(.27+xt*.163);x(I,Z,0,R,vt,G*.168,vt,1983827,0,l),x(I,Z,0,R+.067*G,vt*.87,G*.103,vt*.87,13034484,0,l)}}for(let V=0;V<104;V++){const I=Ie*V/104;ve(le(2*I))<.32||(x(I,10.53,0,1.733,.76,.114+L()*.083,.64,15399423,0,l),x(I,10.08,0,.035,.76,.05+L()*.27,.48+L()*.45,14019829,0,l))}}if(t)for(let L=0;L<28;L++){if(L===27||L===1)continue;const V=Ie*L/28,I=L%2?4.88:5.18;x(V,14.87,0,(I+5.75)/2,.039,5.75-I,.046,10134748,0,l),x(V,14.87,0,I,.375,.375,.22,2235468,Math.PI/4,l),x(V,14.71,0,I,.242,.242,.19,L%2?6022655:12553727,Math.PI/4,c),x(V,14.66,0,I,.09,.09,.19,15007743,Math.PI/4,c);for(const Z of[-1,1])x(V,14.71,.17*Z,I-.13,.051,.225,.12,13608048,-Z*.48,l)}const N=t?[".....xxx.....","...xxx.......","..xxx.....x..",".xxx.....xxx.",".xxx......x..",".xxx.........",".xxxx.......x","..xxxx.....xx","...xxxxxxxxx.","....xxxxxxx..","......xxx...."]:e?["....x.x.x....",".x...xxx...x.","..x...x...x..","xxx.x.x.x.xxx","...xxxxxxx...",".xxxxxxxxxxx.","...xxxxxxx...","xxx.x.x.x.xxx","..x...x...x..",".x...xxx...x.","....x.x.x...."]:["......x......",".....xxx.....","......x......",".x....x....x.","x.x...x...x.x",".xx...x...xx.","x.x...x...x.x",".xx.xxxxx.xx.","..xx..x..xx..","...xx.x.xx...",".....xxx....."];function z(L,V,I,Z){const G=[8528690,9772331,12988720,12527153,11344940,9378601,11280944,13446705,12263981,9771301,12199207,13120050,11280425,9708336,8526120],$=Z*.078,xt=t?8380410:e?15204351:16760136,vt=I-1.1*Z;x(L,V+.212,0,vt,.088,2.9*Z,.09,5844776),x(L,V,0,I,1.59*Z,.073,.09,9917478);for(const R of[-1,1])x(L,V,R*.76*Z,I,.088,.135,.142,p),x(L,V,R*.822*Z,I,.09,.09,.09,p,Math.PI/4);for(let R=-7;R<=7;R++){const S=2.6*Z-ve(R)*.086*Z,X=V+.029*(1+le(R*1.36)),et=G[R+7]>>>16,at=t?(et>>1<<16)+8960+et:e?1245184+(et>>1<<8)+Vn(et*.72):G[R+7];x(L,X,R*$,I-S/2-.045,$+.002,S,.041,at,0,a),x(L,X-.033,R*$,I-S+.035,$+.002,.045,.04,xt,0,a),ve(R)===7&&x(L,X-.034,R*$,I-S/2-.072,$*.38,S-.042,.039,xt,0,a)}x(L,V-.049,0,I-.19*Z,1.08*Z,.035,.029,xt,0,a),x(L,V-.049,0,I-1.94*Z,1.08*Z,.035,.029,xt,0,a);for(const R of[-1,1])x(L,V-.036,.39*R,I-.4*Z,.077,.077,.04,xt,Math.PI/4,a);for(let R=0;R<N.length;R++)for(let S=0;S<N[R].length;S++)N[R][S]==="x"&&x(L,V-.049,(S-6)*$,I-(.66+.081*R)*Z,$+.002,$+.003,.041,(S+R)%5===1?xt:t?13956095:e?16777215:16764507,0,a)}for(let L=0;L<4;L++){for(const V of[-1,1]){const I=L*Ie/4+V*Math.PI/7;z(I,10.07,3.944,1.12)}z(L*Ie/4+Math.PI/4,14.28,6.318,1.27)}const U=[];function W(L,V,I){const Z=1.71*I;x(L,V,0,.148*I,.494*I,.298*I,.488*I,6898490),x(L,V,0,.34*I,.384*I,.133*I,.38*I,10774081),x(L,V,0,.91*I,.153*I,1.089*I,.165*I,4795434);for(const G of[.47,1.24,1.35])x(L,V,0,G*I,.19*I,.064*I,.19*I,14192702);x(L,V,0,1.424*I,.319*I,.166*I,.325*I,5977904),x(L,V,0,1.54*I,.473*I,.157*I,.467*I,3941929),x(L,V,0,1.636*I,.561*I,.076*I,.55*I,14910510);for(let G=-2;G<=2;G++){const $=[.09,.23,.32,.19,.124][G+2]*I,xt=m[(G+2+U.length)%3];x(L,V,G*.093*I,Z+$/2-.05,.124*I,$+.08,.216*I,t?7885567:16737816,-.08,xt),x(L,V-.06,G*.087*I,Z+$*.36-.08,.093*I,$+.05,.18*I,t?4382719:16764198,-.09,xt),ve(G)<2&&x(L,V-.128,G*.073*I,Z+$*.32-.089,.084*I,$*.67,.106*I,t?15072767:16774050,-.125,xt)}U.push(new J(le(L)*V,Z+.12,-ii(L)*V))}for(let L=0;L<4;L++){for(const V of[-1,1])W(L*Ie/4+V*.227,9.941,1.03);W(L*Ie/4+Math.PI/4,10.03,.92)}const K=new Os(1,1,1),B=new Gl,q=new Wr({toneMapped:!1,fog:!1});function ot(L,V){const I=new Va(K,V,L.matrices.length);return L.matrices.forEach((Z,G)=>{I.setMatrixAt(G,Z),I.setColorAt(G,L.colors[G])}),I.computeBoundingSphere(),i.add(I),I}ot(o,B),ot(l,B),t&&ot(c,q);const Q=ot(a,B);Q.instanceMatrix.setUsage(Gh);const O=Q.instanceMatrix.array.slice(),rt=f.map(L=>ot(L,B)),ut=m.map(L=>ot(L,q)),ct=32,dt=new Uint8Array(ct*ct*4);for(let L=0;L<ct;L++)for(let V=0;V<ct;V++){const I=Math.sqrt((V-15.5)**2+(L-15.5)**2)/16,Z=(V+L*ct)*4;dt[Z]=t?92:255,dt[Z+1]=t?155:134,dt[Z+2]=t?255:28,dt[Z+3]=230*wi(0,1-I)**2}const F=new ph(dt,ct,ct);F.colorSpace=rn,F.magFilter=Xn,F.needsUpdate=!0;const H=new Bf({map:F,blending:Do,depthWrite:!1,transparent:!0}),it=U.map(L=>{const V=new Hl(H);return V.position.copy(L).multiplyScalar(.981),V.position.y=L.y,i.add(V),V}),mt=e?970:t?180:120,ht=Float32Array.from({length:mt*4},Fa(1958)),Lt=new fn,Ft=new yn(new Float32Array(mt*3),3);Ft.setUsage(Gh),Lt.setAttribute("position",Ft);const D=new Vf(Lt,new Hf({color:e?16777215:t?8445951:16763242,size:e?.057:.043,transparent:!0,depthWrite:!1,opacity:e?.81:t?.72:.76,blending:e?Cs:Do}));D.frustumCulled=!1,i.add(D);function Nt(L){for(let V=0;V<mt;V++){const I=V*4,Z=ht[I],G=ht[I+1],$=ht[I+2],xt=ht[I+3];if(e){const vt=G-L*(.075+xt*.064);Ft.setXYZ(V,Z*21-10.5+le(L*.9+$*9)*.52,(vt-Vn(vt))*8,$*20-10)}else if(t){const vt=5.1+4.59*$;Ft.setXYZ(V,vt*ii(Z*Ie)+.36*le(L+xt*31),.48+G*3.65+.38*le(L*1.89+$*23),vt*le(Z*Ie))}else{const vt=U[V%U.length],R=(G+L*(.34+xt*.35))%1;Ft.setXYZ(V,vt.x+(Z-.5)*(.28+.4*R)+.28*R,vt.y+R*R+.08,vt.z+($-.5)*.52)}}Ft.needsUpdate=!0}return Nt(0),{root:i,update(L,V=0){const I=Math.max(0,Math.min(1,V));Nt(L);const Z=Q.instanceMatrix.array;for(let G=12;G<Z.length;G+=16){const $=O[G],xt=O[G+1],vt=O[G+2],R=Math.max(0,($*$+vt*vt>155?6.318:3.944)-xt),S=le($*1.62+vt*1.36-xt*.76+L*2.8)*R*.018;Z[G]=$+S,Z[G+2]=vt+S*.79}Q.instanceMatrix.needsUpdate=!0,rt.forEach((G,$)=>{G.position.y=.025*le(3.6*L+4*$)+.068*wi(0,le(1.62*L+$*1.14))**8+I*(.09+.17*wi(0,le(10.24*L+$*1.42)))}),ut.forEach((G,$)=>{G.position.y=.048*le(17.5*L+2.23*$)+.018*le(29.1*L+1.37*$)}),it.forEach((G,$)=>G.scale.setScalar((t?2.97:2.21)+.27*le(L*11.6+$*3.8)+.18*le(L*7.48+$*2.4)))}}}function sf(n,t="sunset"){const e=document.createElement("canvas");e.width=640,e.height=360;const i=e.getContext("2d");let s=34791;const r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=t==="moon",a=t==="snow",l=i.createLinearGradient(0,0,0,168);(o?["#100f34","#1d2157","#384286","#625db4","#9c73c1","#df99c8"]:a?["#5389bd","#80b6d7","#c6e7f9","#ffded0","#fff4dc","#d9eafb"]:["#8c4761","#d96261","#f18256","#ffaf59","#ffe895","#ffe7a2"]).forEach((b,M)=>l.addColorStop(M/5,b)),i.fillStyle=l,i.fillRect(0,0,640,360);const f=213,m=n<1?51:65,h=n<1?15:o?24:26,d=640/(n*360),g=(b,M,x,_,y)=>{i.fillStyle=y,i.fillRect(Math.round(b),Math.round(M),Math.round(x),Math.round(_))};if(o){for(let b=0;b<365;b++){const M=r()*640,x=r()*143,_=r();g(M,x,_>.87?2:1,_>.87?2:1,_>.8?"#d4f7ff":"#a39eda"),_>.952&&(g(M-2,x,5,1,"#cbeafa"),g(M,x-2,1,5,"#cbeafa"),g(M,x,1,1,"#ffffff"))}for(let b=0;b<640;b+=2){const M=78+21*Math.sin(b*.014)+9*Math.sin(b*.031),x=20+Math.sin(b*.026)*9+r()*7;for(let _=0;_<10;_++)g(b,M-x+_*x*.1,2,x*.1+1,"rgba(82,218,230,"+.009*_+")")}}i.save(),i.translate(f,m),i.scale(d,1),i.translate(-f,-m);const v=i.createRadialGradient(f,m,12,f,m,o?95:165);v.addColorStop(0,o?"#dbfaff":a?"#fffbeb":"#ffef99"),v.addColorStop(.32,o?"#79b9ed87":a?"#fff3c698":"#ffb532a8"),v.addColorStop(1,o?"#546cf100":a?"#eefcff00":"#ff9f2700"),i.fillStyle=v,i.fillRect(f-172,m-172,344,344);for(let b=-h;b<=h;b++){const M=Math.round(Math.sqrt(h*h-b*b));g(f-M,m+b,2*M,1,o?"#edfbff":"#fffbd0"),o&&M>4&&g(f-M,m+b,Math.floor((M*.19+1)*(1+b/h)),1,"#b4dbff")}if(o)for(const[b,M,x,_]of[[-9,-6,7,3],[-6,-8,4,2],[9,4,6,4],[6,7,5,2],[-3,10,3,2]]){const y=h/24;g(f+b*y,m+M*y,x*y,_*y,"#c8e5ff")}i.restore();const p=o?19:a?34:55;for(let b=0;b<p;b++){const M=Math.round(r()*660-50),x=Math.round(r()*98+(o?22:0)),_=r()*13+4;if(!(Math.abs(M-f)<h*d+27&&Math.abs(x-m)<h)){for(let y=0;y<_;y++){const w=Math.round(M+y*4),C=Math.round(Math.sin(y/_*Math.PI)*r()*(o?4:9));g(w,x-C-1,7,2+C,o?"#737bc7":a?"#fffbeb":x<40?"#f89c69":"#ffcf7c"),g(w,x-C-1,7,Math.max(1,C-1),o?"#444988":a?"#e1f1fb":x<40?"#bb5358":"#f58452")}g(M+6,x+4,Math.round(30*r()),1,o?"#7278bc":a?"#fff9ef":"#ffd590")}}if(a){const b=(x,_,y,w,C,E,T)=>{for(let P=0;P<640;P+=2){let N=0,z=500;for(let Q=0;Q<x.length;Q++){const O=_[Q]+Math.abs(x[Q]-P)*(n<1?.46:.81+.035*(Q%4));O<z&&(z=O,N=Q)}const U=x[N],W=P-U,K=z+Math.sin(P*.21)*2.2+Math.sin(P*.08)*3.2+r()*2,B=Math.max(0,y-K-Math.abs(W)*.13+Math.sin(P*.21)*4+Math.sin(P*.72)*3),q=Math.max(0,W*2.1+Math.sin(P*.175)*3);g(P,K,2,230,W<0?w:C),g(P,K,2,B,T),g(P,K+Math.min(B,q),2,Math.max(0,B-q),E);const ot=Math.min(B,Math.abs(W)*.54+Math.sin(P*.34)*4);ot>4&&g(P,K+B-ot,2,ot+1,W<0?w:C),B>4&&r()<.43&&g(P,K+B-2,2,3+r()*6,W<0?E:T)}},M=n<1;b([12,111,177,288,409,492,594],M?[73,51,98,78,42,84,54]:[55,24,93,41,17,65,31],M?112:76,"#749abd","#42658e","#fff3e7","#96bedc"),b([41,140,245,337,465,570,660],M?[97,116,103,91,87,118,92]:[68,91,78,64,58,85,67],M?113:83,"#679bb8","#426e96","#d7ecf5","#87b1db")}if(t==="sunset")for(const[b,M]of[[365,61],[380,55],[397,54],[374,70],[410,58]])g(b,M,3,1,"#8e4c46"),g(b+3,M+1,2,1,"#8e4c46"),g(b+5,M,3,1,"#8e4c46");const u=new I0(e);return u.magFilter=u.minFilter=an,u.colorSpace=rn,u}const rf=Se.lerp,m2=Ne,xs=n=>document.getElementById(n),wa=Se.clamp,ho=new Ee,Rn=n=>{const t=Math.sin(n*1201+723)*58551;return t-Math.floor(t)},of=n=>re(n.kind)?[n.kind,n.profile.height,n.mass,n.profile.reach].join():n.kind;function jc(n,t){const e=a2(n.kind,n.profile,1);e.root.rotation.y=(t==="left"?1:-1)*Math.PI*(re(n.kind)?.415:.432),e.pose("idle",0,0);const i=new is().setFromObject(e.root,!0),s=t==="left"?i.max.x:-i.min.x,r=t==="left"?-i.min.x:i.max.x;return{...e,front:s,back:r,height:i.max.y,width:i.max.z-i.min.z}}function Zc(n){return re(n.kind)?1:$a(n.kind,n.mass).scale}function uo(n){return re(n.kind)?n.profile.height*.007:$a(n.kind,n.mass).shoulder/100}function g2(n){n.traverse(t=>{t instanceof Oe&&t.geometry.dispose()}),n.removeFromParent()}function af(){const n=new Ka(1,40),t=new Oe(n,new Wr({color:4396839,transparent:!0,opacity:.35,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t}function _2(n){const t=xs("world"),e=new bx({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),i=new A0,s=new Pn(41,1,.045,60),r=new Tx(s,t);r.enabled=!1,r.minDistance=2.25,r.maxDistance=8.9,r.minPolarAngle=.22,r.maxPolarAngle=Math.PI/2-.045,r.enablePan=!1;const o=f2(i);let a,l=n.venue??"sunset",c=nf(l);i.add(c.root);let f=0;i.fog=new za(16622185,.029);const m=new xu(16768931,2.35);m.position.set(-5,7,-4),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),Object.assign(m.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22}),m.shadow.camera.updateProjectionMatrix(),m.shadow.normalBias=.012,m.shadow.bias=-3e-4;const h=new xu(16767932,1.35);h.position.set(3,4,5);const d=new F0;i.add(d,m,h);function g(){const O=d2(l);m.color.setHex(O.key),m.intensity=O.keyPower,h.color.setHex(O.fill),h.intensity=O.fillPower,d.color.setHex(O.hemi),d.groundColor.setHex(O.ground),d.intensity=O.hemiPower,i.fog=new za(O.fog,O.density),document.body.dataset.venue=l}g();function v(O){const rt=new Set,ut=new Set;c.root.traverse(ct=>{if(ct instanceof Oe||ct instanceof Vf||ct instanceof Hl){ct instanceof Va&&ct.dispose(),ct instanceof Hl||ct.geometry.dispose();for(const dt of Array.isArray(ct.material)?ct.material:[ct.material])ut.add(dt)}});for(const ct of ut){for(const dt of Object.values(ct))dt instanceof ke&&rt.add(dt);ct.dispose()}for(const ct of rt)ct.dispose();c.root.removeFromParent(),l=O,c=nf(l),i.add(c.root),g(),i.background instanceof ke&&i.background.dispose(),i.background=sf(s.aspect,l)}e.shadowMap.enabled=!0,e.shadowMap.type=nh;const p={left:jc(n.left,"left"),right:jc(n.right,"right")};let u=structuredClone(n);const b={left:Zc(u.left),right:Zc(u.right)},M={left:af(),right:af()};for(const O of Ne)p[O].root.scale.setScalar(b[O]),i.add(p[O].root,M[O]);const x=new Va(new Os(1,1,1),new Wr({transparent:!0,opacity:.83,depthWrite:!1}),260);x.frustumCulled=!1,i.add(x);const _=new Kt;let y=0,w=1.45,C=1,E=1;const T=(O,rt,ut,ct,dt,F=1)=>{y>=260||ct<=0||(ho.position.set(O,rt,ut),ho.scale.set(ct,ct*F,ct),ho.rotation.z=10*rt+ut*7,ho.updateMatrix(),x.setMatrixAt(y,ho.matrix),x.setColorAt(y++,_.setHex(dt)))};function P(O){(O.venue??"sunset")!==l&&v(O.venue??"sunset");for(const rt of Ne)of(O[rt])!==of(u[rt])&&(g2(p[rt].root),p[rt]=jc(O[rt],rt),i.add(p[rt].root)),b[rt]=Zc(O[rt]),p[rt].root.scale.setScalar(b[rt]);u=structuredClone(O),U()}function N(O=w){w=O,C=t.clientWidth,E=t.clientHeight;const rt=Math.max(w,C/1260);e.setSize(Math.round(C/rt),Math.round(E/rt),!1),s.aspect=C/E,Math.abs(f-s.aspect)>.01&&(i.background instanceof ke&&i.background.dispose(),f=s.aspect,i.background=sf(f,l)),s.updateProjectionMatrix(),r.enabled||U()}function z(O,rt,ut=0){const ct=new J(O,rt,ut).project(s);return[(ct.x+1)*C*.5,(1-ct.y)*E*.5]}function U(){const O=C/E,rt=C<=760&&E>C,ut=xs("dock").getBoundingClientRect(),ct=ut.top>0?Math.min(.747,(ut.top-Math.max(19,E*.038))/E):.68,dt=rt?Math.max(122,xs("modes").getBoundingClientRect().bottom+50):E<500?100:145,F=Math.max(.225,(dt+20)/E),H=Ct=>({h:p[Ct].height*b[Ct],nose:p[Ct].front*b[Ct],tail:p[Ct].back*b[Ct]}),it=H("left"),mt=H("right"),ht=it.nose+it.tail,Lt=mt.nose+mt.tail,Ft=(ht+Lt)*(rt?1.22:1.39),D=Math.max(it.h,mt.h),Nt=Math.max(D*1.035/Math.max(.2,ct-F),Math.max(Ft,rt?5.34:6.1)/O,3.9),L=Math.min(7.5,Nt/(2*Math.tan(Se.degToRad(41)/2))),V=Nt*(ct-.5);s.fov=Se.radToDeg(2*Math.atan(Nt/(2*L))),s.updateProjectionMatrix(),s.position.set(0,V+.51,L),s.lookAt(0,V,0),s.updateMatrixWorld();const I=Nt*O,Z=I*(rt?.048:.065),G=Math.max(-I*(rt?.29:.255),-I/2+Z+it.tail),$=Math.min(I*(rt?.194:.223),I/2-Z-mt.tail),xt=Math.max(0,(rt?.115:.19)*I-($-mt.nose-G-it.nose)),vt=Math.max(-I/2+Z+it.tail,G-xt/2),R=Math.min(I/2-Z-mt.tail,$+(xt-(G-vt)));p.left.root.position.set(vt,0,0),p.right.root.position.set(R,0,0);for(const Ct of Ne)p[Ct].root.rotation.y=(Ct==="left"?1:-1)*Math.PI*(re(u[Ct].kind)?.415:.432);const[S,X]=z(vt,0),[et]=z(R,0),at=z(0,D)[1],tt=Math.max(dt,at-Math.max(18,E*.032)),Tt=(Ct,bt,Mt)=>{Ct.style.left=bt+"px",Ct.style.top=Mt+"px"};Tt(xs("myself"),rt?C*.24:wa(S,C*.215,C*.31),tt),Tt(xs("opponent"),rt?C*.745:wa(et,C*.69,C*.785),tt);const gt=z((vt+it.nose+R-mt.nose)*.5,0)[0];Tt(xs("versus"),rt?C*.49:gt,rt?tt-27:at*.44+X*.56);const wt=xs("ruler"),Dt=X-z(vt,1)[1],ft=Math.min(4,Math.max(1,Math.round(D))),Et=Dt*ft;Tt(wt,rt?C*.083:Math.max(46,S-Dt*(it.tail+.34)),X-Et),wt.style.height=Et+"px",wt.hidden=!re(u.left.kind)||Et<58,wt.dataset.size!==String(ft)&&(wt.dataset.size=String(ft),wt.innerHTML=Array.from({length:ft*10+1},(Ct,bt)=>'<div class="'+(bt%10===0?"big":bt%5===0?"mid":"")+'">'+(bt%10===0?"<span>"+(ft*10-bt)*10+"</span>":"")+"</div>").join(""))}function W(O){const{root:rt,front:ut,back:ct}=p[O],dt=M[O],F=re(u[O].kind),H=F?u[O].profile.height/175:b[O];dt.position.set(rt.position.x,.009,rt.position.z),dt.scale.set((F?.34:Math.min(.65,(ut+ct)*.21))*H,(F?.52:(ut+ct)*.39)*H,1),dt.rotation.set(-Math.PI/2,rt.rotation.y,0,"YXZ")}function K(O,rt,ut,ct){let dt=0;for(let F=O.events.length-1;F>=0;F--){const H=O.events[F],it=rt-H.t;if(it<0)continue;if(it>.65)break;const mt=O.frames[Math.min(O.frames.length-1,Math.round(H.t*60))],ht=H.kind==="block"?on(H.from):H.from,Lt=b[ht],Ft=mt[on(ht)],D=mt[ht];if(H.kind==="hit"||H.kind==="block"){const Nt=H.kind==="hit"?1:.52;ct&&it<.19&&(dt+=Nt*(1-it/.19)*Math.min(1,H.damage/34));const L=Math.min(uo(u[ht]),uo(u[on(ht)]))*.92;for(let V=0;V<15;V++){const I=V*2.4+F,Z=(.55+Rn(V+F)*1.8)*it,G=wa(p[on(ht)].front*b[on(ht)]/Math.max(.01,Math.hypot(Ft.x-D.x,Ft.z-D.z)),.12,.8),$=rf(Ft.x,D.x,G),xt=rf(Ft.z,D.z,G);T($+Math.sin(I)*Z,L+Math.cos(I)*Z-2*it**2,xt+.25+Math.sin(3*V)*Z,.063*(1-it/.37)*Nt,[16765517,16775853,16742194][V%3],2)}}if(H.kind==="fire")for(let Nt=0;Nt<66;Nt++){const L=wa(it*3.1-Rn(Nt)*.84,0,1),V=Rn(Nt+331),I=(.9+L*2.08)*Lt;T(D.x+Math.sin(D.yaw)*I+(V-.5)*L,1.07*Lt+(Rn(Nt+71)-.41)*(.3+L*.9),D.z+Math.cos(D.yaw)*I+(Rn(5*Nt)-.5)*L,(1-it/.65)*(.09+.14*V),[16733201,16761640,16775072][Nt%3])}}for(const F of m2){const H=ut[F];if(["run","dodge","charge","pounce","fall","walk"].includes(H.action))for(let it=0;it<18;it++){const mt=(rt*2.43+Rn(it))%1,ht=O.frames[Math.max(0,Math.floor((rt-mt*.32)*60))][F];T(ht.x+(Rn(it+3)-.5)*.82,mt*.31,ht.z+(Rn(it+51)-.5)*.55,.084*(1-mt),l==="snow"?it%2?15597055:12969471:l==="moon"?it%2?11838939:14073007:it%2?16368759:16767886)}}return dt}function B(O,rt,ut,ct=!0){y=0;let dt=0;if(rt)for(const H of rt.events){const it=O-H.t;it>=0&&it<1.18&&(dt=Math.max(dt,(1-it/1.18)*(H.kind==="finish"?1:H.kind==="dodge"?.4:Math.min(1,H.damage/28))))}c.update(O,dt);let F;if(rt){const H=Math.min(Math.floor(O*60+1e-4),rt.frames.length-1);F=rt.frames[H],a?.replay!==rt&&(a=l2(rt));for(const L of Ne){const V=p[L],I=F[L];V.root.position.set(I.x,0,I.z),V.root.rotation.y=I.yaw,V.pose(I.action,I.phase,O,uo(u[on(L)]),a.stride[L][H]);const Z=u[L].kind;if((Z==="flare"||Z==="titan")&&["punch","kick","run"].includes(I.action)){const G=u[L].profile.height/175;for(let $=0;$<12;$++){const xt=(O*2.25+Rn($))%1;T(I.x+(.45*Math.cos($*3)+.27*Math.sin(I.yaw))*G,(.22+xt*1.4)*G,I.z+.33*Math.sin($*3)*G,.042*(1-xt)*G,Z==="flare"?$%2?16748850:16772198:8256493,2)}}}const it=K(rt,O,F,ut),{left:mt,right:ht}=F,Lt=(mt.x+ht.x)*.5,Ft=(mt.z+ht.z)*.5,D=Math.max(p.left.height*b.left,p.right.height*b.right),Nt=Math.max(.34,.48*D);if(r.enabled){const L=new J(Lt,Nt,Ft).sub(r.target);s.position.add(L),r.target.add(L),r.maxDistance=Math.max(2.6,9.4-Math.hypot(Lt,Ft)),r.update()}else{const{targetX:L,targetZ:V,d:I,angle:Z,span:G,focus:$,rise:xt}=h2(a,H,O,F,s.aspect,D,{left:p.left.back*b.left,right:p.right.back*b.right},ct);s.fov=Se.radToDeg(2*Math.atan(G/(2*I))),s.updateProjectionMatrix(),s.position.set(L+Math.sin(Z)*I+.063*it*Math.sin(111*O),$+xt*I+.048*it*Math.sin(169*O),V+Math.cos(Z)*I),s.lookAt(L,$,V)}o.draw(rt,O,s,{left:uo(u.left),right:uo(u.right)},{left:p.left.front*b.left,right:p.right.front*b.right})}else{o.clear(),a=void 0;for(const H of Ne)p[H].pose("idle",0,O/Math.sqrt(b[H]));for(let H=0;H<(l==="snow"?0:48);H++){const it=(O*.096+Rn(H*3))%1;T((Rn(H+612)-.5)*10+it*1.2,it*3.5,Rn(H+21)*7-4,.018*Math.sin(Math.PI*it),l==="moon"?8643583:16767617)}}return W("left"),W("right"),x.count=y,x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),e.render(i,s),F}function q(O){r.enabled=O,O&&(s.fov=Math.min(80,s.fov),s.updateProjectionMatrix(),r.target.set((p.left.root.position.x+p.right.root.position.x)/2,.83,(p.left.root.position.z+p.right.root.position.z)/2))}N();function ot(O,rt){const ut=O.getContext("2d"),[ct,dt]=z(p[rt].root.position.x,0),F=dt-z(p[rt].root.position.x,Math.max(2.04,u[rt].profile.height/100+.14))[1],H=F*O.width/O.height,it=t.width/C,mt=t.height/E;ut.imageSmoothingEnabled=!1,ut.drawImage(t,(ct-H*(rt==="left"?.47:.53))*it,(dt-.94*F)*mt,H*it,F*mt,0,0,O.width,O.height)}function Q(O){const rt=p[O],ut=rt.root.position;return z(ut.x,rt.height*b[O]+.17,ut.z)}return{resize:N,render:B,update:P,orbit:q,arrange:U,preview:ot,anchor:Q,get free(){return r.enabled}}}const pe=n=>document.getElementById(n),jl=n=>pe(n),sn=(n,t)=>pe(n).onclick=t,Ln=(n,t)=>pe(n).textContent=t,Ds=()=>Kd({icons:{SlidersHorizontal:Gd,Trophy:Yd,ChevronRight:bd,Sunset:Xd,Moon:Id,Snowflake:Wd,Scale:Bd,Compass:Ed,Flame:Rd,Shield:Hd,Pawprint:Fh,Rotateccw:Oh,Volumex:kh,Logout:Nh,Eyeoff:Uh,Circleplay:Ih,History:Cd,Volume2:$d,VolumeX:kh,Settings:zd,Maximize:Dd,Pencil:Fd,PawPrint:Fh,Weight:jd,Plus:kd,Minus:Ld,Equal:wd,RotateCcw:Oh,Dices:Td,Swords:qd,Play:Od,Pause:Nd,LogOut:Nh,Orbit:Ud,EyeOff:Uh,Eye:Ad,X:Zd,LayoutGrid:Pd,Shuffle:Vd,CirclePlay:Ih},nameAttr:"data-icon"}),ec=(n,t)=>{pe(n).innerHTML=t},$n=rd();let wo,Bo,Zl,td="left";const qa=n=>Ze(n.kind)+" · "+n.mass+" kg";function Kl(n){return n.winner==="draw"?"战成平局":(n.config.left.kind===n.config.right.kind?Es(n.winner):"")+Ze(n.config[n.winner].kind)+"获胜"}const cf=!matchMedia("(prefers-reduced-motion: reduce)").matches,lf={sound:!0,shake:cf,cinema:cf,slow:!0,low:innerWidth<760},Ve={...lf,...bn.get("prefs",lf)},De=pe("dialog"),Sr=bn.get("fights",[]),hf=bn.get("scores",[]),Qi=jl("seek"),uf=[...document.querySelectorAll("meter")],ff=[...document.querySelectorAll("progress")];let Sn,Ue=null,Re=0,Lr=1,jn=!0,zr=!1,Hr=!1,Ya=0,df=0,fo=0,Jl=!1;const Ql=n=>{Ln("toast",n),clearTimeout(df),df=window.setTimeout(()=>Ln("toast",""),2300)};function Vr(n,t,e){ec("content",'<div class="dialogTitle"><h2>'+n+'</h2><button id="close" class="square" aria-label="关闭">'+Ge("X")+"</button></div>"+t),sn("close",()=>De.close()),De.onclose=()=>{De.onclose=null,e?e():Ue&&Hr&&!zr&&zo()},Ds(),De.open||De.showModal(),De.scrollTop=0}De.addEventListener("click",n=>{if(n.target!==De)return;const t=De.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&De.close()});function x2(n){td=n;const{kind:t,profile:e}=$n[n];if(!re(t))return;const i=t==="titan";Vr(Es(n)+" · "+Ze(t),`<form id="form">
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
    <p class="notes">${Aa(t)?"原创幻想角色，能力超出真实人类范围。":"体重范围 25–500 kg。额外体重有助于抵抗冲撞，也会影响移动与耐力。训练主要改善反应和防御。"}</p>
    <button class="primary" type="submit">保存分身</button>
    <p class="notes">数据仅保存在当前浏览器会话中。</p></form>`);const s=pe("form"),r=()=>{const o=new FormData(s),a=Number(o.get("height"));return{height:a,weight:Number(o.get("weight")),reach:Number(o.get("reach"))||a,sprint:Number(o.get("sprint"))||16,training:Number(o.get("training"))}};s.oninput=()=>{clearTimeout(fo),s.checkValidity()&&(fo=window.setTimeout(()=>{fo=0,De.open&&Sn.update({...$n,[n]:ci(t,r())})},140))},s.onsubmit=o=>{o.preventDefault();const a=r();_f(n,t,a),$n[n]=ci(t,a),wo(),De.close()},De.onclose=()=>{clearTimeout(fo),fo=0,Sn.update($n)}}function th(){Pe.toggle(Ve.sound),ec("audio",Ge(Ve.sound?"Volume2":"VolumeX")),Ds(),pe("audio").title=Ve.sound?"关闭声音":"开启声音",pe("audio").setAttribute("aria-label",pe("audio").title)}function M2(){const n=["sound","slow","shake","cinema","low"];Vr("设置",n.map((t,e)=>'<label class="choice">'+["现场音效","关键命中慢放","撞击震屏","电影跟拍","省电画质"][e]+'<input id="pref-'+t+'" type="checkbox" '+(Ve[t]?"checked":"")+"></label>").join("")+'<p>点击场地名切换日落、月夜和雪山。战术可分别设置，还能试算均势体重。点击头像选角，点击人形角色的姓名牌编辑体测。红条为生命，黄条为体力。</p><p class="notes">动物按体重比的立方根缩放。模拟考虑爪牙、体型、惯性与训练，幻想角色另有特殊能力。60 秒内未分胜负则为平局。游戏仅供娱乐，不能预测真实对抗。</p>'),n.forEach(t=>jl("pref-"+t).onchange=()=>{Ve[t]=jl("pref-"+t).checked,bn.put("prefs",Ve),t==="sound"&&th(),t==="low"&&Co()})}function v2(){const n=Sr.map((e,i)=>{const s=e.config;return`<button class="historyEntry" data-id="${i}">
      <img src="${Yi(s.left.kind)}" alt=""><b>${Ze(s.left.kind)} vs ${Ze(s.right.kind)}
      <small>${s.left.mass} kg / ${s.right.mass} kg · ${e.duration.toFixed(1)} 秒</small>
      <small>${$i[s.venue??"sunset"].name} · ${In[li(s,"left")].name} / ${In[li(s,"right")].name}</small><span>${Kl(e)}</span></b><img src="${Yi(s.right.kind)}" alt="">${Ge("circle-play")}</button>`}).join(""),t=hf.length?"<details><summary>旧版战绩 · 仅查看</summary>"+hf.map(e=>'<p class="notes">'+qa(e.config.left)+" 对 "+qa(e.config.right)+" · "+Kl(e)+"</p>").join("")+"</details>":"";Vr("对战记录",(n?n+'<p class="notes">本次会话最近 50 场，点击任一场回看。</p>':t?"":"<p>还没有对战记录。完成第一场对决后，就能在这里比较不同体重下的结果。</p>")+t),document.querySelectorAll(".historyEntry").forEach(e=>e.onclick=()=>{const i=Sr[Number(e.dataset.id)];De.close(),Rs(!0,Vo(structuredClone(i.config)))})}function S2(){const n=[1,1.5,2,.25,.5];Lr=n[(n.indexOf(Lr)+1)%n.length],Ln("rate",Lr+"×")}function Sh(n){Sn.orbit(n),pe("orbit").classList.toggle("on",n),pe("orbit").setAttribute("aria-pressed",String(n)),pe("orbit").title=n?"切回跟拍":"自由视角",ec("orbit",Ge("Orbit")+"<span>"+(n?"切回跟拍":"自由视角")+"</span>"),Ds(),n&&Ql("拖动环视，双指或滚轮缩放")}function Ao(n){pe("show").hidden=n,pe("playback").hidden=!n}function zo(){Bo.clear(),De.onclose=null,De.close(),document.body.dataset.mode="setup",Ue=null,jn=!0,pe("header").hidden=pe("setup").hidden=!1,pe("show").hidden=pe("playback").hidden=!0,Sh(!1),Pe.stop(),wo(),Co(),Ln("toast","")}function Ro(n){Ue&&(jn=n,n?Pe.stop():(Re>=Ue.duration&&(Re=0,Hr=!1,zr=!0),Pe.play("crowd")),ec("pause",Ge(jn?"Play":"Pause")),Ds(),pe("pause").title=jn?"播放":"暂停")}function Rs(n=!1,t,e=0){De.onclose=null,De.close(),document.body.dataset.mode=n?"replay":"battle",Ue=t??Vo(structuredClone($n)),Zl=_d(Ue,Bo.entry),zr=n,Re=e,Lr=e>0?.5:1,Hr=!1,Ln("rate",Lr+"×"),Ln("comment",""),Ln("toast",""),Pe.stop(),pe("header").hidden=pe("setup").hidden=!0,Sn.update(Ue.config),Ao(!0),Sh(!1),Ro(!1),Qi.max=String(Ue.duration),Qi.value=String(Re),ja(Qi),Ln("ally",qa(Ue.config.left)),Ln("foe",qa(Ue.config.right));const i=Ue;Pe.unlock().then(()=>{if(Ue!==i||jn||(Pe.play("crowd"),e>0))return;Pe.play("bell",1,1.35);const s=Ne.find(r=>["lion","bear","tiger","ember","polar","blackbear"].includes(i.config[r].kind));if(s){const r=i.config[s].kind;Pe.play("roar",r==="lion"?1:r==="ember"?1.34:r==="tiger"?.91:.74,.66,s==="left"?-.35:.35)}}),Ya=-1}function y2(){if(!Ue||Hr)return;const n=Ue;if(Hr=!0,Ro(!0),Ao(!0),zr)return;Sr.unshift({config:n.config,duration:n.duration,winner:n.winner}),Sr.length>50&&Sr.pop(),bn.put("fights",Sr),Pe.play("bell",.9,2.3);const t=fd(n),e=Bo.finished(n);Vr(e?.title??Kl(n),`<div class="versusLine"><span>${Ze(n.config.left.kind)}<small>${n.config.left.mass} kg</small></span>对阵<span>${Ze(n.config.right.kind)}<small>${n.config.right.mass} kg</small></span></div>
    <div class="results"><div><b>${n.duration.toFixed(1)}s</b>对战时长</div><div><b>${n.hits} / ${n.rightHits}</b>命中 左/右</div><div><b>${n.dodges} / ${n.rightDodges}</b>闪避 左/右</div></div>
    <div class="recap">${$i[n.config.venue??"sunset"].name} · ${In[li(n.config,"left")].name} 对 ${In[li(n.config,"right")].name}<small>点击精彩瞬间慢放</small></div>
    ${t.map((i,s)=>'<button class="event" data-index="'+s+'">'+Ge("circle-play")+"<time>"+i.t.toFixed(1)+"s</time><span>"+i.text+"</span>"+(i.damage?"<b>−"+i.damage+"</b>":"")+"</button>").join("")}
    <div class="split"><button class="ghost" id="replay">${Ge("CirclePlay")}观看回放</button><button class="ghost" id="retry">${Ge("RotateCcw")}重新挑战</button></div>
    <button class="primary" id="again">${e?.next??"调整体重再战"}</button>
    <p class="notes">${e?"点击关闭返回自由对决。已通过的关卡可随时再战。":"调重再战会保留初始站位与随机种子，方便比较。重新挑战会开启一场新的遭遇。"}</p>`,zo),sn("again",e?e.action:zo),De.querySelectorAll(".event").forEach(i=>i.onclick=()=>Rs(!0,n,Math.max(.01,t[Number(i.dataset.index)].t-.82))),sn("replay",()=>Rs(!0,n)),sn("retry",()=>{if(Bo.entry){Rs(!1,Vo({...n.config,seed:Jc()}));return}$n.seed=Jc(),bn.put("match",$n),Rs()})}function Co(){Sn.resize(Ve.low?innerWidth<600?1.22:2.15:innerWidth<600?.94:1.42)}function ed(n){const t=Math.min(.2,(n-pf)/1e3);if(pf=n,Ue){const e=Ue;if(!jn){const s=!zr&&Ve.slow&&e.events.some(o=>(o.damage>=26||o.counter)&&Re>o.t-.103&&Re<o.t+.155),r=Re;Re=Math.min(e.duration,Re+t*Lr*(s?.39:1)),Zl.play(r,Re)}const i=Sn.render(Re,e,Ve.shake&&!jn,Ve.cinema);if(Zl.draw(Re,i,zr,Sn.anchor),!jn&&Re-Ya>.295){const s=Ne.find(r=>["walk","run","charge"].includes(i[r].action));if(s){const r=Math.sqrt(e.config[s].mass);Pe.play("step",Math.max(.71,1.25-r/44),.55+r/12,i[s].x*.1)}Ya=Re}uf[0].value=i.left.hp,uf[1].value=i.right.hp,ff[0].value=i.left.stamina,ff[1].value=i.right.stamina,Qi.value=String(Re),ja(Qi),Ln("clock",String(Math.max(0,Math.ceil(60-Re))).padStart(2,"0")),Ln("time",Re.toFixed(1)+" / "+e.duration.toFixed(1)+"s"),Re>=e.duration&&y2()}else if(n-mf>(Ve.low?48:31)){Jl&&(Sn.update($n),Jl=!1),mf=n,Sn.render(n/1e3,null,!1);const e=pe("avatarPreview");De.open&&e&&Sn.preview(e,td)}requestAnimationFrame(ed)}let pf=performance.now(),mf=-1e3;function b2(){Ds();try{Sn=_2($n)}catch(n){console.error(n),Ln("wait","无法启动 3D 场地，请开启浏览器硬件加速后刷新。");return}Pe.enabled=Ve.sound,Ve.sound||th(),wo=od($n,{render:()=>{Jl=!0},edit:x2,show:Vr,icons:Ds,flash:Ql}),Bo=pd($n,Vr,wo,Ds,n=>Rs(!1,Vo(n))),sn("gear",M2),sn("history",v2),sn("audio",()=>{Ve.sound=!Ve.sound,bn.put("prefs",Ve),th(),Ve.sound&&Pe.unlock().then(()=>Pe.play("bell",1.3,1.45))}),document.fullscreenEnabled||(pe("full").hidden=!0),pe("history").setAttribute("aria-label","对战记录"),sn("full",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Ql("浏览器暂不支持全屏"))}),sn("begin",()=>Rs()),sn("exit",zo),sn("rate",S2),sn("pause",()=>Ro(!jn)),sn("orbit",()=>Sh(!Sn.free)),sn("hide",()=>Ao(!1)),sn("show",()=>Ao(!0)),Qi.oninput=()=>{Re=Number(Qi.value),Ya=Re-.3,Ue&&Re<Ue.duration&&(Hr=!1),ja(Qi)},window.addEventListener("resize",Co),document.addEventListener("visibilitychange",()=>{document.hidden&&Ue&&!jn&&Ro(!0)}),document.addEventListener("keydown",n=>{!Ue||De.open||n.target instanceof HTMLInputElement||(n.code==="Space"&&(n.preventDefault(),Ro(!jn)),n.code==="Escape"&&(pe("playback").hidden?Ao(!0):zo()))}),wo(),Co(),document.fonts.ready.then(Co),Sn.render(0,null,!1),pe("wait").hidden=!0,requestAnimationFrame(ed)}b2();
