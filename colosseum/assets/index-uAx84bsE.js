(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const ye=(n,t,e,i,s,o,r)=>({id:n,name:t,mass:e,shoulder:i,front:s,family:o,trait:r}),Di={lion:ye("lion","非洲雄狮",200,110,1.15,"cat","飞扑压制"),manul:ye("manul","兔狲",4,30,.34,"cat","伏地突袭"),tiger:ye("tiger","东北虎",220,105,1.23,"cat","伏击猛扑"),bear:ye("bear","棕熊",250,110,1.07,"bear","强力掌击"),boar:ye("boar","野猪",90,80,.93,"boar","獠牙冲撞"),wolf:ye("wolf","灰狼",45,80,.83,"canine","游走撕咬"),leopard:ye("leopard","花豹",60,70,.82,"cat","灵活突袭"),jaguar:ye("jaguar","美洲豹",95,76,.91,"cat","重咬压制"),cheetah:ye("cheetah","猎豹",52,83,.87,"cat","高速追击"),cougar:ye("cougar","美洲狮",72,75,.9,"cat","跃击反扑"),snow:ye("snow","雪豹",48,60,.76,"cat","轻跃扑击"),lynx:ye("lynx","欧亚猞猁",24,62,.61,"cat","灵巧闪避"),hyena:ye("hyena","斑鬣狗",62,82,.84,"canine","强颚撕咬"),jackal:ye("jackal","金豺",12,45,.51,"canine","迅捷试探"),blackbear:ye("blackbear","亚洲黑熊",130,89,.95,"bear","站立挥击"),polar:ye("polar","北极熊",450,140,1.34,"bear","重掌压制"),wolverine:ye("wolverine","狼獾",16,41,.55,"mustelid","近身缠斗"),croc:ye("croc","尼罗鳄",350,42,1.85,"reptile","伏地咬合"),muskox:ye("muskox","麝牛",320,135,1.32,"horn","低头冲锋"),ibex:ye("ibex","羱羊",95,90,.91,"horn","顶角冲撞"),elk:ye("elk","马鹿",280,143,1.43,"horn","鹿角突进"),jiuwei:ye("jiuwei","九尾狐",100,84,.92,"canine","飞扑追击"),lushu:ye("lushu","鹿蜀",100,120,1.19,"horn","赤尾冲锋"),xuangui:ye("xuangui","旋龟",100,72,1.05,"reptile","披甲反制"),xingxing:ye("xingxing","狌狌",100,103,.79,"bear","白耳连掌"),ember:ye("ember","熔角兽",150,100,1.3,"fantasy","烈焰吐息")},Lc={human:{name:"人类",trait:"徒手格斗",profile:{height:175,weight:70,reach:175,sprint:16,training:0}},flare:{name:"烈阳战士",trait:"能量爆发",profile:{height:185,weight:95,reach:192,sprint:10,training:3}},titan:{name:"苍岭巨人",trait:"高大敏捷",profile:{height:300,weight:230,reach:324,sprint:12,training:2}}},oe=n=>Object.hasOwn(Lc,n),Ge=n=>oe(n)?Lc[n].name:Di[n].name,Wd=n=>oe(n)?Lc[n].trait:Di[n].trait,xa=["jiuwei","lushu","xuangui","xingxing"],aa=n=>xa.some(t=>t===n),Bl=n=>n==="flare"||n==="titan"||n==="ember",ke=["left","right"],dn=n=>n==="left"?"right":"left",ch=n=>oe(n)?25:n==="manul"?2:5,xc=n=>oe(n)?Lc[n].profile.weight:Di[n].mass,sn=(n,t)=>{const e=t?.weight??xc(n);return{kind:n,mass:e,profile:{...t??Lc[oe(n)?n:"human"].profile,weight:e}}};function lh(n,t){const e=Di[n];t=Number.isFinite(t)?Math.min(500,Math.max(ch(n),t)):e.mass;const i=Math.cbrt(t/e.mass);return{...e,mass:t,shoulder:e.shoulder*i,front:e.front*i,scale:i,strength:i**2,speed:Math.sqrt(i)}}const Ae=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Gs=n=>{const t=Ae(n);return t*t*(3-2*t)},ni=60,fr=60*ni,_m=Math.round(.95*ni),Se=(n,t,e,i,s)=>({power:n,resilience:t,pace:e,agility:i,tempo:s}),xm={lion:Se(25.5,1.32,5.7,.16,1.31),tiger:Se(26.5,1.33,5.8,.16,1.33),bear:Se(27.5,1.49,4.3,.08,1.13),boar:Se(22,1.19,4.8,.07,1.03),wolf:Se(20,1.02,5.6,.16,1.21),leopard:Se(23,1.1,5.8,.21,1.34),jaguar:Se(26,1.26,5.6,.15,1.25),cheetah:Se(18,.94,7.2,.23,1.4),cougar:Se(23,1.1,5.7,.19,1.27),snow:Se(22,1.09,5.4,.22,1.29),manul:Se(16.5,.88,3.45,.22,1.23),lynx:Se(19,.98,5.2,.25,1.28),hyena:Se(23,1.18,5.3,.12,1.15),jackal:Se(17,.92,4.8,.19,1.22),blackbear:Se(25,1.35,4.5,.1,1.15),polar:Se(28,1.51,4.4,.07,1.12),wolverine:Se(23,1.28,4.1,.13,1.14),croc:Se(29,1.43,3.3,.03,.88),muskox:Se(23,1.34,4.3,.05,.98),ibex:Se(19,1.08,4.9,.17,1.14),elk:Se(21,1.12,5.4,.1,1.07),jiuwei:Se(19.8,1.1,6.5,.24,1.29),lushu:Se(21.1,1.15,5.6,.12,1.15),xuangui:Se(22,1.53,3.9,.06,1.02),xingxing:Se(20.4,1.23,5.2,.15,1.29),ember:Se(27,1.24,5.1,.14,1.22)},wl={punch:{name:"直拳",time:.55,power:.88,cost:10},kick:{name:"踢击",time:.78,power:1.18,cost:16},bite:{name:"撕咬",time:.58,power:.92,cost:11},swipe:{name:"爪击",time:.74,power:1,cost:13},pounce:{name:"飞扑",time:.95,power:1.21,cost:20},charge:{name:"冲撞",time:.91,power:1.26,cost:21},fire:{name:"喷焰",time:1.12,power:1.09,cost:18}};function Io(n,t,e){let i=(n|0)^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822507);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function Hl(n){const t=Number.isFinite(n.mass)?Ae(n.mass,ch(n.kind),500):xc(n.kind);return{kind:n.kind,mass:t,profile:{...n.profile,weight:t}}}function Mc(n){const{kind:t,mass:e,profile:i}=n;if(!oe(t)){const _=lh(t,e),u=xm[t];return{kind:t,mass:e,family:_.family,scale:_.scale,height:_.shoulder/100,front:_.front,width:_.shoulder*.0025,punch:0,kick:0,vitality:u.resilience*(e/70)**.68,power:u.power*(xc(t)/70)**(2/3)*_.strength,speed:u.pace*_.speed,tempo:u.tempo/_.speed**.25,duration:Ae(_.speed,.58,1.55),evasion:u.agility/_.speed**.25,guard:0,coverage:0,recovery:6}}const s=t==="flare",o=t==="titan",r=i.height/175,a=Ae(16/i.sprint,.55,1.55),l=90*r**2*(1+.035*i.training),c=Math.max(0,e/l-1),d=1/(1+.53*c),m=Math.min(e,l)*(1+.1*Math.min(1,c)),f=(m/70)**(2/3),p=i.training,g=Ae(i.reach/175,.65,1.6);return{kind:t,mass:e,family:"humanoid",height:i.height/100,scale:r,front:.17*r,width:.18*r,punch:i.reach*.005,kick:i.height*.0058,vitality:(m/70)**.59*(1+.012*p)*(o?1.57:s?1.28:1),power:14*f*a**.15*(1+.029*p)*Math.sqrt(d)*(s?2.2:o?1.82:1),speed:3.55*a*d*(s?1.36:o?1.18:1),tempo:(.89+.021*p)*a**.19*g**.21*d**.62*(s?1.33:o?1.2:1),duration:Ae((s?.78:o?.92:1)/Math.sqrt(a*d),.65,1.65),evasion:(.115+p*.012+(s?.09:o?.045:0))*a**.45*d,guard:.15+p*.028,coverage:.5+p*.041,recovery:(5.2+p*.43)*d}}function rp(n){const t=Mc(n.left);if(!aa(t.kind)||!aa(n.right.kind)||!Array.isArray(n.spirits))return t;for(const e of new Set(n.spirits))e===t.kind||e===n.right.kind||(e==="jiuwei"&&(t.speed*=1.25),e==="lushu"&&(t.power*=1.18),e==="xuangui"&&(t.vitality*=1.22),e==="xingxing"&&(t.duration*=.84));return t}function $d(n,t,e,i,s){if(n.kind==="xingxing")return e>1.1?"pounce":"swipe";if(n.kind==="xuangui")return e>1.15?"charge":"bite";switch(n.family){case"humanoid":return t.height<.42*n.height||s<.4?"kick":"punch";case"cat":return e>1.1||e>.5&&s<.24?"pounce":s<(n.kind==="jaguar"?.76:.46)?"bite":"swipe";case"canine":return e>1.05&&s<.6?"pounce":"bite";case"bear":return s<.76?"swipe":"bite";case"boar":return e>.55||s<.66?"charge":"bite";case"horn":return"charge";case"mustelid":return s<.66?"bite":"swipe";case"reptile":return"bite";case"fantasy":return i%3===0?"fire":s<.62?"charge":"swipe"}}function ap(n,t,e){return e?{name:"烈阳突击",power:1.38}:n.kind==="lushu"?{name:"赤尾冲阵",power:1.04}:n.kind==="jiuwei"?{name:t==="pounce"?"青丘飞扑":"月牙噬",power:1}:n.kind==="xuangui"?{name:t==="charge"?"玄甲撞":"金喙啄",power:1}:n.kind==="xingxing"?{name:t==="pounce"?"跃山扑":"白耳掌",power:1}:n.kind==="manul"?t==="pounce"?{name:"伏地突袭",power:1.08}:{name:t==="bite"?"扑咬":"探爪",power:1}:t==="bite"&&["jaguar","hyena","croc"].includes(n.kind)?{name:"强颚咬合",power:1.22}:t==="swipe"&&n.family==="bear"?{name:"重掌",power:1.13}:t==="charge"&&n.family==="horn"?{name:"顶角冲锋",power:1.04}:t==="charge"&&n.family==="boar"?{name:"獠牙冲撞",power:1.05}:n.kind==="titan"?{name:t==="kick"?"裂地踢":"巨拳",power:1.1}:{name:wl[t].name,power:1}}function nc(n,t){if(t==="punch")return n.punch;if(t==="kick")return n.kick;if(n.kind==="manul")return n.front+(t==="bite"?.07:.14)*n.scale;const e=t==="fire"?2.65:t==="pounce"||t==="swipe"?.3:.12;return n.front+e*n.scale}function Xd(n,t){return n.kind==="manul"?(t==="pounce"?.88:.15)*n.scale:t==="pounce"||t==="charge"?1.65*n.scale:.31}function fu(n){return{x:n,z:0,yaw:n<0?Math.PI/2:-Math.PI/2,hp:100,stamina:100,phase:0,action:"idle"}}function Ws(n,t){const e=t.x-n.x,i=t.z-n.z,s=Math.hypot(e,i);return{x:e/(s||1),z:i/(s||1),d:s}}function Fc(n,t,e,i,s=0){n.x=t.x+e.x*i-e.z*s,n.z=t.z+e.z*i+e.x*s}function Te(n,t,e){n.action=t,n.phase=Ae(e)}function Ho(n,t){const e=Math.atan2(t.x-n.x,t.z-n.z);n.yaw+=Math.atan2(Math.sin(e-n.yaw),Math.cos(e-n.yaw))}function qd(n){const t=n.profile;return[n.kind,n.mass,...oe(n.kind)?[t.height,t.reach,t.sprint,t.training]:[]].join("/")}function hh(n){const t={left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"},e={...n,left:Hl(n.left),right:Hl(n.right),tactics:t},i={left:rp(e),right:Mc(e.right)},s=qd(e.left)+t.left<=qd(e.right)+t.right?"left":"right",o=dn(s),r=[s,o],a=i.left.front+i.right.front,l=Math.max(3.35,a/2+.65),c={left:fu(-l),right:fu(l)},d=[],m=[],f={left:{hits:0,dodges:0,attacks:0},right:{hits:0,dodges:0,attacks:0}},p=E=>(e.left.kind===e.right.kind?E==="left"?"左侧":"右侧":"")+Ge(e[E].kind);function g(E,C,w,S=0,P=!1){m.push({t:d.length/ni,kind:E,from:C,text:w,damage:S,...P?{counter:!0}:{}})}function _(){for(const E of r){const C=c[E],w=Math.hypot(C.x,C.z),S=9.55-i[E].front;if(w>S){const P=C.x*(S/w-1),F=C.z*(S/w-1);c.left.x+=P,c.left.z+=F,c.right.x+=P,c.right.z+=F}}d.push({left:{...c.left},right:{...c.right}})}function u(){for(const E of ke){const C=c[E],w=C.action==="idle"?1.65:C.action==="walk"?1.28:C.action==="run"||C.action==="guard"?.35:C.action==="hit"?.6:C.phase>.75?.3:0;C.stamina=Math.min(100,C.stamina+i[E].recovery*w/ni)}_()}for(let E=0;E<=ni;E++)Te(c.left,"idle",E/ni),Te(c.right,"idle",E/ni),_();let h,v=0,x,M="draw";t:for(let E=0;d.length<fr;E++){const C=Kt=>Io(e.seed,E,Kt),w=Kt=>{const ae=c[Kt].stamina,Ne=t[Kt],ui=Ne==="pressure"?1.27:Ne==="counter"?.87:1,Pn=ae<10?.16:.48+.52*Math.min(1,ae/55);return i[Kt].tempo*Pn*ui*(h===Kt?.88**v*.66**Math.max(0,v-2):1)},S=w(s),P=x?.side??(C(0)<S/(S+w(o))?s:o),F=dn(P),R=Ws(c.left,c.right).d-a,I=(Kt,ae)=>$d(i[Kt],i[dn(Kt)],R,f[Kt].attacks,C(ae)),A=x?.move??I(P,1),U=I(F,10),B=(Kt,ae)=>{const Ne=i[Kt],ui=Xd(Ne,ae),Pn=Math.max(0,R-(nc(Ne,ae)-Ne.front)-ui);return .6*wl[ae].time*Ne.duration+Pn/Ne.speed},k=!x&&c[F].stamina>18&&R<1.65&&C(9)<(t[F]==="pressure"?.38:t[F]==="counter"?.07:.19),H=k&&B(F,U)+.095<B(P,A),X=H?F:P,q=dn(X),$=H?A:U;v=X===h?v+1:1,h=X;const j=c[X],ct=c[q],at=i[X],G=i[q],Y=Ws(j,ct),Q=f[X].attacks++,st=!x&&t[X]==="pressure"&&j.stamina>15,J=H?U:A,dt=wl[J],vt=!x&&at.kind==="flare"&&Q%3===0&&j.stamina>=20,N=ap(at,J,vt),Et=J==="pounce"||J==="charge"||vt,O=nc(at,J)+G.front,W=J==="fire"?Math.min(O-.1,Y.d):O-Math.min(.11,(O-a)*.38),z=vt?2.2:J==="fire"?0:Xd(at,J),nt=Y.d-Ae(Y.d,W,W+z),V=t[q]==="counter"&&ct.stamina>12,Z=at.speed+G.speed*(V?.13:.38),_t=!x&&j.stamina<(t[X]==="pressure"?10:18)?.52+C(2)*.32:x?.045:st?.09+C(2)*.11:.14+C(2)*.25,D=Math.max(_t,Math.abs(nt)/Z),T=Math.ceil(D*ni),tt={...j},rt={...ct},ft=at.speed/Z,lt=at.family==="cat"||at.family==="canine",Tt=Ae((lt?.54:.28)+(V?.17:0)+nt*.08,.12,.94),Mt=(C(3)<.5?-1:1)*(.48+.52*C(8))*Math.min(Tt,D*Math.min(at.speed,G.speed)*.54)*(st||x||J==="charge"?.34:1);for(let Kt=1;Kt<=T;Kt++){if(d.length>=fr)break t;const ae=Kt/T;Fc(j,tt,Y,nt*ft*ae,Mt*Gs(ae)),Fc(ct,rt,Y,-nt*(1-ft)*ae,-Mt*Gs(ae)),x?Te(j,J,x.windupPhase):Te(j,nt>.75?"run":"walk",ae),Te(ct,nt>3.25?"run":"walk",ae),Ho(j,ct),Ho(ct,j),u()}if(d.length>=fr)break;const Pt={...j},Nt={...ct},gt=Ws(j,ct),At=Ae(1-j.stamina/36),Bt=dt.time*at.duration*(vt?.86:1)*(1+.42*At),Ut=Math.max(15,Math.round(Bt*ni/5)*5),xt=Ut*3/5,Ft=Math.min(Math.round((x?.windupPhase??0)*Ut),xt-6),K=!!x&&d.length+xt-Ft-1<=x.deadline;x=void 0;const yt=(K?.44:k?.38:V?1.22:1)*Ae(ct.stamina/32,.12,1),wt=Ae(G.evasion+(Bt-.76)*.11,.02,.45)*yt,kt=C(4),bt=ct.stamina>=9&&kt<wt,mt=!bt&&G.guard>0&&ct.stamina>=5&&J!=="fire"&&kt<wt+G.guard*yt,Lt=(C(5)<.5?-1:1)*Math.min(G.speed*Bt*.55,1.15*G.scale),Wt=1-.39*At;j.stamina=Math.max(0,j.stamina-dt.cost-(vt?12:st?1:0)),ct.stamina=Math.max(0,ct.stamina-(bt?12:mt?7:k?2:0));let se=!1,te=0,je=!1;for(let Kt=Ft+1;Kt<=Ut;Kt++){if(d.length>=fr)break t;const ae=Kt/Ut,Ne=(Kt-Ft)/(xt-Ft),ui=Gs((Ne-.15)/.85),Pn=bt?Gs((Ne-.08)/.92):0,di=Gs((ae-.6)/.4);if(Fc(j,Pt,gt,Math.max(0,gt.d-W)*ui),Fc(ct,Nt,gt,.18*Pn+te*di,Lt*Pn),Te(j,J,ae),bt||mt?Te(ct,bt?"dodge":"guard",ae):k&&Kt<xt?Te(ct,$,.32*Ne):Te(ct,"idle",ae),Ho(ct,j),J==="fire"&&Kt===Ut*2/5&&g("fire",X,p(X)+"喷出烈焰"),Kt===xt){const Li=ct.x-j.x,cr=ct.z-j.z,ws=Li*gt.x+cr*gt.z,va=Math.abs(Li*gt.z-cr*gt.x),kc=G.width+(J==="fire"?.48:J==="swipe"?.37:.17);if(se=ws>=0&&Math.hypot(ws,va)<=O+1e-6&&va<=kc,!se)f[q].dodges++,g("dodge",q,p(q)+"避开"+N.name);else{const ho=J==="bite"||J==="swipe"||at.family==="horn"||at.family==="boar",lr=at.mass/G.mass,hr=mt?G.coverage*(ho?.51:1)/Math.max(1,Math.sqrt(lr)):0,ya=at.power*N.power*dt.power*Wt*(.86+.28*C(6)),ur=Math.min(ct.hp,Math.max(1,Math.round(ya*(1-hr)/G.vitality)));if(ct.hp-=ur,mt?g("block",q,p(q)+"格挡了"+N.name,ur):(f[X].hits++,g("hit",X,p(X)+(K?"反击，":"的")+N.name+"命中",ur,K)),te=.36*Math.sqrt(lr),Et){const Nc=Math.min(9,xt-Ft),L=d[d.length-Nc],et=L[q].x-L[X].x,ht=L[q].z-L[X].z,ut=Math.max(0,et*gt.x+ht*gt.z-ws)*ni/Nc;te+=.32*ut*at.mass/(at.mass+G.mass)}te=Ae(te*(1-hr),.09,1.75),je=ct.hp===0||!mt&&ur>29&&C(7)<.24,je&&g("fall",q,p(q)+(ct.hp===0?"倒地":"失去平衡")),ct.hp||(M=X)}if((!se||mt)&&!je&&ct.stamina>18&&!K){const ho=$d(G,at,0,f[q].attacks,C(11)),lr=nc(G,ho)+at.front,hr=Math.hypot(Li,cr)+te<=lr+.62*G.speed,ya=(V?.78:t[q]==="pressure"?.34:.47)+(Et?.12:0);hr&&C(12)<ya&&ho!=="fire"&&(x={side:q,move:ho,deadline:d.length+_m,windupPhase:0})}}se&&Kt>=xt&&(je?Te(ct,"fall",(Kt-xt)/32):mt||Te(ct,"hit",(ae-.6)/.4)),x&&Kt>xt+5&&(x.windupPhase=Math.min(.23,(Kt-xt-5)/(ni*wl[x.move].time*G.duration)),Te(ct,x.move,x.windupPhase)),u()}if(je){const Kt=Ut-xt;for(let ae=Kt+1;ae<=(ct.hp===0?32:58);ae++){if(d.length>=fr)break t;Te(j,"idle",ae/60),Te(ct,"fall",ae<32?ae/32:(58-ae)/26),u()}}if(M!=="draw")break}g("finish",M==="draw"?s:M,M==="draw"?"双方战平":p(M)+"获胜");for(let E=0;E<=54&&d.length<=fr;E++){for(const C of[c.left,c.right])Te(C,C.hp===0?"down":"idle",C.hp===0?1:E/54);_()}const{hits:y,dodges:b}=f.left;return{config:e,frames:d,events:m,duration:(d.length-1)/ni,winner:M,hits:y,dodges:b,rightHits:f.right.hits,rightDodges:f.right.dodges}}const hi={adaptive:{name:"应变",icon:"compass",tip:"随距离和体力调整出手节奏。"},pressure:{name:"猛攻",icon:"flame",tip:"更主动地抢攻，连打会加快体力消耗。"},counter:{name:"反击",icon:"shield",tip:"等待破绽，闪开攻击后更容易反击。"}},Zs={sunset:{name:"落日沙场",icon:"sunset"},moon:{name:"月夜星城",icon:"moon"},snow:{name:"雪山古堡",icon:"snowflake"}},Tl=Object.keys(Zs),Mm=Object.keys(hi),Si=(n,t)=>n.tactics?.[t]??"adaptive",bc=[{name:"徒手试炼",hero:"human",stages:[["wolf",40,"pressure"],["boar",41,"adaptive"],["lion",34,"counter"]]},{name:"猛兽之王",hero:"tiger",stages:[["hyena",185,"pressure"],["lion",220,"counter"],["bear",220,"adaptive"]]},{name:"传说之战",hero:"flare",stages:[["polar",130,"counter"],["ember",173,"pressure"],["titan",110,"adaptive"]]}];function jd({league:n,stage:t,tactic:e},i){const s=bc[n],[o,r,a]=s.stages[t],l=sn(s.hero),c=sn(o);return c.mass=c.profile.weight=r,{left:l,right:c,seed:i,tactics:{left:e,right:a},venue:Tl[t]}}const bd=()=>crypto.getRandomValues(new Uint32Array(1))[0];function bm(n){const t=n.events.filter(s=>s.kind==="hit"||s.kind==="block"||s.kind==="dodge");if(!n.config.live)return t.slice(-3);const e=t.slice(-1),i=s=>{e.length<3&&!e.some(o=>Math.abs(s.t-o.t)<.2)&&e.push(s)};for(const s of n.events.slice().reverse())s.from==="left"&&(s.kind==="perfect"||s.kind==="special"||s.counter)&&i(s);for(const s of t.reverse())i(s);return e.sort((s,o)=>s.t-o.t)}async function vm(n,t,e){if(oe(n.right.kind))return;const i=structuredClone(n);let s=performance.now();async function o(m,f,p){i.right.mass=i.right.profile.weight=m;let g=0,_=0;for(let u=0;u<f;u++){if(!t())return;i.seed=p+u;const h=hh(i);h.winner==="left"&&g++,h.winner==="draw"&&_++,performance.now()-s>11&&(await new Promise(v=>requestAnimationFrame(()=>v())),s=performance.now())}return{wins:g,draws:_,rate:(g+_/2)/f}}let r=ch(n.right.kind),a=500,l=r,c=1/0;for(let m=0;m<10&&r<=a;m++){const f=Math.round((r+a)/2),p=await o(f,48,5177);if(!p)return;const g=Math.abs(p.rate-.5);(g<c||g===c&&(p.rate>.5?f>l:f<l))&&(c=g,l=f),p.rate>.5?r=f+1:a=f-1,e((m+1)*9)}const d=await o(l,120,8643);if(d&&t())return{kg:l,...d}}const Vo=n=>n==="left"?"左方":"右方",Al=n=>String(Math.round(n*10)/10),ai=(n,t,e=!1)=>"./faces/"+(e?n+"-full":n==="human"&&t?.appearance==="female"?"human-female":n)+".png",Wi=n=>document.getElementById(n),Oc=n=>Wi(n),Ii=n=>Wi(n),ne=n=>'<i data-icon="'+n+'"></i>';function uh(n){n.style.setProperty("--amount",100*(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))+"%")}const Ve={get(n,t){try{return JSON.parse(sessionStorage.getItem("arena.sh01.v2."+n)||"null")??t}catch{return t}},put(n,t){try{sessionStorage.setItem("arena.sh01.v2."+n,JSON.stringify(t))}catch{}}};let ci={left:{},right:{}};const ca=n=>ci[n].human?.appearance??"male";let cp="";const lp=n=>"arena.sh01.v3.look."+cp+"."+n;function hp(n){const t=Ve.get("profile-owner","");if(t&&t!==n)for(const e of["profiles","wins","drills","match","scores"])Ve.put("saved."+t+"."+e,Ve.get(e,null)),Ve.put(e,Ve.get("saved."+n+"."+e,null));cp=n,Ve.put("profile-owner",n),ci=Ve.get("profiles",{left:{},right:{}});for(const e of["left","right"]){let i=ci[e].human?.appearance;try{i??=localStorage.getItem(lp(e))==="female"?"female":"male"}catch{}(i==="female"||i==="male")&&(ci[e].human={...ci[e].human??sn("human").profile,appearance:i})}}const up=Object.keys(Di).filter(n=>n!=="ember"&&!aa(n)),Yd=["human","flare","titan","ember",...xa,...up],Zd=[{name:"全部",includes:n=>!0},{name:"猛兽",includes:n=>!oe(n)&&!Bl(n)&&!aa(n)},{name:"人形",includes:oe},{name:"幻想",includes:Bl},{name:"山海",includes:aa}],Hr=n=>ch(n.kind),ym=n=>oe(n.kind)?n.profile.height+" cm":"肩高 "+Al(lh(n.kind,n.mass).shoulder)+" cm",Sm=(n,t)=>n.kind==="human"&&t==="left"?"我的分身":Ge(n.kind);function ja(n,t){n.mass=Math.max(Hr(n),Math.min(500,Math.round(t*10)/10)),n.profile.weight=n.mass}function dp(n,t,e){if(ci[n][t]={...e},Ve.put("profiles",ci),t==="human")try{localStorage.setItem(lp(n),e.appearance??"male")}catch{}}function fp(){const n={left:sn("human",ci.left.human),right:sn("lion"),seed:42};try{const t=JSON.parse(sessionStorage.getItem("arena.sh01.v1.match")??"null");t&&!Ve.get("migrated",!1)&&Object.hasOwn(Di,t.species)&&Number.isFinite(t.human?.weight)&&(Ve.put("migrated",!0),n.left=sn("human",t.human),n.right=sn(t.species),ja(n.right,t.mass),n.seed=t.seed,dp("left","human",n.left.profile))}catch{}return Ve.get("match",n)}function Kd(n,{render:t,edit:e,show:i,icons:s,flash:o}){function r(c,d){n[c].kind!==d&&(n[c]=sn(d,oe(d)?ci[c][d]:void 0)),l()}function a(c){const d=n[c],m=_=>`<button type="button" class="candidate" data-kind="${_}" data-category="${aa(_)?"beast":Bl(_)?"fantasy":oe(_)?"people":"animals"}" aria-pressed="${d.kind===_}" aria-label="${Ge(_)}，${Wd(_)}，${xc(_)} 公斤">
      <img src="${ai(_,oe(_)?ci[c][_]:void 0)}" alt=""><strong>${Ge(_)}</strong><small>${Wd(_)}</small>
    </button>`,f=(_,u)=>`<section class="rosterGroup"><h3>${_}</h3><div class="rosterGrid">${u.map(m).join("")}</div></section>`;i("选择"+Vo(c)+"角色",`<div class="catalog">
      <div class="filters">${Zd.map(({name:_,includes:u},h)=>'<button data-filter="'+h+'" aria-pressed="'+(h===0)+'">'+_+" "+Yd.filter(u).length+"</button>").join("")}</div>
      <div class="scrollList">
        ${f("人类与原创幻想角色",["human","flare","titan","ember"])}
        ${f("山海异兽",xa)}
        ${f("现实猛兽",up)}
      </div></div>`);const p=Wi("dialog"),g=[...p.querySelectorAll(".candidate")];for(const _ of g)_.onclick=()=>{const u=_.dataset.kind;p.close(),r(c,u),oe(u)&&o(u==="human"?"点击姓名牌，选择男女外观和体测数据":"点击场上姓名牌，编辑身体数据")};for(const _ of p.querySelectorAll("[data-filter]"))_.onclick=()=>{const u=Number(_.dataset.filter);p.querySelectorAll("[data-filter]").forEach(h=>h.setAttribute("aria-pressed",String(h===_))),g.forEach(h=>h.hidden=!Zd[u].includes(h.dataset.kind)),p.querySelectorAll(".rosterGroup").forEach(h=>{h.hidden=!h.querySelector(".candidate:not([hidden])");const v=h.querySelector("h3");h===p.querySelector(".rosterGroup")&&(v.textContent=["人类与原创幻想角色","","人形角色","原创幻想角色",""][u])}),p.querySelector(".scrollList").scrollTop=0}}function l(c){let d=!1;for(const m of ke){const f=n[m],p=m==="left",g=Sm(f,m),_=Oc("mass-"+m),u=Oc("scale-"+m),h=ym(f)+" · "+Al(f.mass)+" kg";Wi(p?"mySize":"theirSize").textContent=h;const v=Ii(p?"myself":"opponent");v.title=f.kind==="human"?"选择男女外观和体测数据":oe(f.kind)?"编辑身体数据":"更换角色",v.setAttribute("aria-label",Vo(m)+g+"，"+h+"，"+v.title),Wi("card-name-"+m).textContent=Ge(f.kind);const x=Wi("face-"+m),M=ai(f.kind,f.profile);(x.dataset.kind!==f.kind||x.getAttribute("src")!==M)&&(Wi(p?"me":"name").innerHTML=g+ne(oe(f.kind)?"pencil":"layout-grid"),x.src=M,x.dataset.kind=f.kind,d=!0),Wi("pick-"+m).setAttribute("aria-label",Vo(m)+"更换角色，当前为"+g),c!==m&&(_.value=Al(f.mass)),_.classList.toggle("decimal",_.value.length>3),_.min=u.min=String(Hr(f)),u.value=String(f.mass),uh(u),u.setAttribute("aria-valuetext",f.mass+" 千克"),Ii("minus-"+m).disabled=f.mass<=Hr(f),Ii("plus-"+m).disabled=f.mass>=500}Wi("manualHint").hidden=!(n.left.kind==="human"&&n.right.kind==="lion"&&n.right.mass>=2*n.left.mass),d&&s(),t(),Ve.put("match",n)}for(const c of ke){const d=Vo(c);Wi(c+"-panel").innerHTML=`<button id="pick-${c}" class="change">
      <img id="face-${c}" alt=""><span><strong id="card-name-${c}"></strong><small>${ne("layout-grid")}换角色</small></span>
    </button>
    <div class="weightControl">
      <div class="stepper"><button id="minus-${c}" aria-label="${d}减少一公斤">${ne("minus")}</button><label class="readout"><input id="mass-${c}" aria-label="${d}体重（公斤）" type="number" inputmode="decimal" min="5" max="500" step=".1"><span>kg</span></label><button id="plus-${c}" aria-label="${d}增加一公斤">${ne("plus")}</button></div>
      <input type="range" class="massRange" id="scale-${c}" min="5" max="500" step="1" aria-label="滑动调整${d}体重">
    </div>`,Ii("pick-"+c).onclick=()=>a(c),Ii(c==="left"?"myself":"opponent").onclick=()=>oe(n[c].kind)?e(c):a(c);const m=Oc("mass-"+c),f=Oc("scale-"+c),p=(g,_=!1)=>{ja(n[c],g),l(_?c:void 0)};f.oninput=()=>p(f.valueAsNumber),m.oninput=()=>{const g=m.valueAsNumber;g>=Hr(n[c])&&g<=500&&p(g,!0)},m.onblur=m.onchange=()=>p(Number.isFinite(m.valueAsNumber)?m.valueAsNumber:n[c].mass),m.onfocus=()=>m.select(),m.onkeydown=g=>{g.key==="Enter"&&m.blur()};for(const[g,_]of[["minus",-1],["plus",1]]){const u=Ii(g+"-"+c);let h=0,v=!1;const x=()=>clearTimeout(h);u.onpointerdown=M=>{if(M.button!==0)return;v=!1,u.setPointerCapture(M.pointerId);const y=()=>{u.disabled||(v=!0,p(n[c].mass+_),h=window.setTimeout(y,90))};h=window.setTimeout(y,410)},u.onpointerup=u.onpointercancel=u.onlostpointercapture=x,u.onclick=M=>{(!v||M.detail===0)&&p(n[c].mass+_),v=!1},u.oncontextmenu=M=>M.preventDefault()}}return Ii("equal").onclick=()=>{const c=Math.max(n.left.mass,Hr(n.right));for(const d of ke)ja(n[d],c);l(),o("双方均为 "+Al(c)+" kg")},Ii("reset").onclick=()=>{for(const c of ke){const d=n[c].kind;ja(n[c],oe(d)&&ci[c][d]?.weight||xc(d))}l()},Ii("random").onclick=()=>{for(const c of ke){const d=Hr(n[c]);ja(n[c],d+Math.floor(Math.random()*(501-d)))}l()},Ii("shuffle").onclick=()=>{const c=Yd.slice();for(const d of ke){const[m]=c.splice(Math.floor(Math.random()*c.length),1);n[d]=sn(m,oe(m)?ci[d][m]:void 0)}l()},l}const Js={jiuwei:{place:"青丘山",body:"形似狐，生九尾，声如婴儿。",style:"身轻善扑，闪开后用重击追身。",mark:"灵步",gift:"移速 +25%",color:"#ffad99"},lushu:{place:"杻阳山",body:"马身白首，虎纹赤尾，声似歌谣。",style:"助跑冲撞，拉开距离再蓄力。",mark:"赤锋",gift:"攻击力 +18%",color:"#ffc469"},xuangui:{place:"怪水",body:"龟身鸟首，尾如蛇，声似劈木。",style:"披甲耐打，格挡后用轻击反制。",mark:"玄甲",gift:"耐打度 +22%",color:"#78e8c9"},xingxing:{place:"招摇山",body:"形如禺，长白耳，伏行而人走。",style:"近身快攻，连打两掌接重击。",mark:"疾掌",gift:"招式耗时 −16%",color:"#e7c4ff"}},Jd=n=>({hero:n,spirits:[],wins:0}),ic=n=>xa.filter(t=>t!==n.hero&&!n.spirits.includes(t));function Em(n,t,e,i){if(!ic(n).includes(t))throw Error("只能挑战尚未吞噬的异兽");const s=sn(n.hero),o=sn(t),r=n.spirits.length;return s.mass=s.profile.weight=100,o.mass=o.profile.weight=[68,96,126][r],{left:s,right:o,seed:i,live:e,spirits:[...n.spirits],venue:["moon","sunset","snow"][r],tactics:{left:"adaptive",right:["adaptive","counter","pressure"][r]}}}function wm(n,t,e){if(!ic(n).includes(t))throw Error("该对手已离场");if(e==="draw")return n;const i=e==="left";return{hero:i?n.hero:t,spirits:[...n.spirits,i?t:n.hero],wins:n.wins+Number(i)}}const Bs=n=>document.getElementById(n),fo=(n,t)=>Bs(n).onclick=t,Vr=(n,t=!1)=>ai(n,void 0,t),Nn=n=>Ge(n),pp=n=>Js[n].mark+" · "+Js[n].gift,Qd=n=>n.spirits.map(t=>`<span data-soul="${t}" style="--soul:${Js[t].color}"><img src="${Vr(t)}" alt="${Nn(t)}">${pp(t)}</span>`).join(""),Tm=`<details class="huntNotes"><summary>典籍与玩法</summary>
  <p><b>《山海经·南山经》</b>　依招摇山、杻阳山、怪水和青丘山各条取形。这里用白话概述。</p>
  ${xa.map(n=>`<p><b>${Nn(n)} · ${Js[n].place}</b>　${Js[n].body}</p>`).join("")}
  <p><b>后世说法</b>　《初学记》卷二十九引《吴越春秋》讲到涂山白狐九尾。青丘条并未限定毛色。</p>
  <p><b>游戏创作</b>　体重、着色、技能和吞噬精魄均为本作设计。选猎物时列出的天赋，会在吞噬后生效。胜者获得败者的精魄，继承此前全部天赋。三战后决出兽王。</p>
  <p>你操控左方。WASD 移动，J 轻击，K 重击，I 格挡，L 闪避，U 绝招，P 暂停。触屏用摇杆和右侧按键。退出清空本次试炼，不写战绩。</p>
</details>`;function Am(){const n=(t,e,i,s)=>{let o="M0 176";for(let r=0;r<=600;r+=5){const a=t+e*(.49*Math.sin(r*.033+s)+.31*Math.cos(r*.079+s)+.16*Math.sin(r*.187)+.09*Math.sin(r));o+="V"+Math.round(a/3)*3+"h5"}return'<path fill="'+i+'" d="'+o+'V176Z"/>'};return`<svg class="peaks" aria-hidden="true" viewBox="0 0 600 176" preserveAspectRatio="none" shape-rendering="crispEdges">
    ${n(91,38,"#508386",2)}${n(115,32,"#28565d",4)}${n(134,24,"#163e46",1)}
    <path fill="#112b32" d="M0 142h60v4h119v4h170v-5h97v-6h111v-5h43v42H0z"/>
    <path fill="#f5dfa3" opacity=".6" d="M318 31h42v-3h32v3h22v3h-96zM456 54h55v-4h31v3h32v3H456z"/>
    <path fill="#112f39" d="M256 43h5v2h5v-2h4v-2h4v3h-4v2h-4v2h-5v-2h-5zM290 30h3v2h4v-2h4v-2h3v3h-3v2h-4v2h-4v-2h-3z"/>
  </svg>`}const tf=Am();function Rm(n,t,e){let i;function s(a,l,c){const d=Em(a,l,c,bd());i={hunt:a,foe:l,live:c},t(d)}function o(a=Jd("jiuwei")){i=void 0;let l=a;const c=l.spirits.length+1;let d=ic(l)[0];const m=c===1?`<div class="huntPicks" role="group" aria-label="选择化身">
      ${xa.map(g=>`<button data-hero="${g}"><img src="${Vr(g)}" alt=""><strong>${Nn(g)}</strong></button>`).join("")}
    </div>`:`<div class="soulRow">${Qd(l)}</div>`;n("山海斗兽",`<div class="hunt" id="huntHall" data-stage="${c}">
      <div class="huntTop"><div class="mountain"><div class="amberMoon"></div>${tf}
        <div class="beastInfo" aria-live="polite"><span id="huntRegion"></span><h3 id="huntHeroName"></h3>
          <div id="huntBody"></div><div id="huntStyle"></div></div>
        <img id="huntArt" alt="">
      </div>
      ${m}</div>
      <div class="huntLower"><div class="huntPrompt"><b>选择对手</b><span id="stageCount">第 ${c} / 3 战 · ${[68,96,126][c-1]} kg</span></div>
        <div id="huntRivals" role="group" aria-label="选择对手"></div>
        <div class="huntRule">吞噬败者，继承天赋。落败可化身胜者。</div>
        <div class="huntActions"><button class="primary" id="huntPlay">${ne("gamepad-2")}亲自上场</button><button class="ghost" id="huntAuto">${ne("swords")}自动对决</button></div>
        <div class="huntFoot"><button id="huntClassic">返回自由对决</button>${Tm}</div>
      </div></div>`,e);function f(g){d=g,document.querySelectorAll("[data-foe]").forEach(_=>_.setAttribute("aria-pressed",String(_.dataset.foe===d)))}function p(){const g=l.hero,_=Js[g];Bs("huntHeroName").textContent=Nn(g),Bs("huntRegion").textContent="南山经  ·  "+_.place,Bs("huntBody").textContent=_.body,Bs("huntStyle").textContent=_.style;const u=Bs("huntArt");u.src=Vr(g,!0),u.alt=Nn(g),Bs("huntHall").style.setProperty("--spirit",_.color),document.querySelectorAll("[data-hero]").forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.hero===g))),Bs("huntRivals").innerHTML=ic(l).map(h=>`<button data-foe="${h}" aria-label="挑战${Nn(h)}，吞噬获得${pp(h)}">
        <img src="${Vr(h)}" alt=""><strong>${Nn(h)}</strong><small>${Js[h].gift}</small></button>`).join(""),document.querySelectorAll("[data-foe]").forEach(h=>h.onclick=()=>f(h.dataset.foe)),f(ic(l)[0])}document.querySelectorAll("[data-hero]").forEach(g=>g.onclick=()=>{l.hero!==g.dataset.hero&&(l=Jd(g.dataset.hero),p())}),fo("huntPlay",()=>s(l,d,!0)),fo("huntAuto",()=>s(l,d,!1)),fo("huntClassic",e),p()}function r(a,l=""){if(!i)return!1;const{hunt:c,foe:d,live:m}=i;i=void 0;const f=wm(c,d,a.winner),p=a.winner==="left",g=a.winner==="draw",_=f.spirits.length===3,u=p||g?d:c.hero,h=g?"势均力敌":_?"南山兽王":p?"吞噬成功":"对手吞噬了你",v=g?"本场无人获得精魄。":_?"三战结束，"+Nn(f.hero)+"集齐三枚精魄。":p?"天赋会带到下一战。":"可化身"+Nn(d)+"继承全部天赋，或重试本关。";return n(h,`<div id="huntResult" data-winner="${a.winner}" data-stage="${c.spirits.length+1}" class="hunt" style="--spirit:${Js[f.hero].color}">
      <div class="swallow ${g?"equal":""}"><div class="amberMoon"></div>${tf}
        <img class="victor" src="${Vr(f.hero,!0)}" alt="${Nn(f.hero)}">
        <img class="loser" src="${Vr(u,!0)}" alt="${Nn(u)}">
        ${g?"":Array.from({length:7},(x,M)=>`<i style="--n:${M};--rise:${M%2?1:-1}"></i>`).join("")}
      </div>
      <div class="feastText"><strong>${Nn(f.hero)}${g?" 战平 ":" 吞噬 "}${Nn(u)}</strong>
        <small>第 ${c.spirits.length+1} 战 · ${a.duration.toFixed(1)} 秒 · 左右命中 ${a.hits} / ${a.rightHits}</small>
        ${g?"":`<div class="soulRow">${Qd(f)}</div>`}
        <div>${v}</div>
      </div>
      ${_?`<button id="huntNew" class="primary">${ne("rotate-ccw")}再开一轮</button>`:g?"":`<button id="huntContinue" class="primary">${p?"携天赋出战":"化身"+Nn(d)+"继续"} ${ne("chevron-right")}</button>`}
      <div class="split"><button class="ghost" id="huntRetry">重试本关</button><button class="ghost" id="huntLeave">返回首页</button></div>
      ${l}</div>`,e),_?fo("huntNew",()=>o()):g||fo("huntContinue",()=>o(f)),fo("huntRetry",()=>s(c,d,m)),fo("huntLeave",e),!0}return{hall:o,finish:r,clear:()=>{i=void 0}}}function vc(n){return Array.from(crypto.getRandomValues(new Uint8Array(n)),t=>t.toString(16).padStart(2,"0")).join("")}function vd(n){const t=n.normalize("NFC").trim();if(!/^[\p{L}\p{N} _-]{0,12}$/u.test(t))throw Error("ID 最多 12 个字，可用文字、数字、空格、短横线或下划线。");return t}function Vl(n){return n.name||"匿名 · "+n.tag.slice(-5).toUpperCase()}const ef=()=>({wins:0,losses:0,draws:0,time:0}),nf=(n="")=>({name:vd(n),tag:vc(4),token:vc(32),free:ef(),trial:ef()}),ln=n=>n.wins+n.draws+n.losses,sc=n=>n.wins*3+n.draws;function mp(n,t,e){const i=n.filter(s=>ln(s[t])).sort((s,o)=>{const r=s[t],a=o[t];return sc(a)-sc(r)||a.wins*ln(r)-r.wins*ln(a)||a.wins-r.wins||r.time-a.time}).map(({name:s,tag:o,[t]:r},a)=>({tag:o,name:s,wins:r.wins,losses:r.losses,draws:r.draws,rank:a+1,points:sc(r)}));return{rows:i,me:i.find(s=>s.tag===e)??null}}function Gl(n){return n.config.live&&n.inputs&&!n.practice?n.trial?"trial":"free":void 0}function sf(n,t){const e=Gl(t);if(!e)return;const i=n[e];i[t.winner==="left"?"wins":t.winner==="right"?"losses":"draws"]++,i.time=t.time}const of="arena.sh01.v3.players",rf=n=>"arena.sh01.v3.history."+n;function Cm(){let n=!0;const t=new Map;function e(h,v){try{const x=t.get(h)??localStorage.getItem(h);return x===null?v:JSON.parse(x)??v}catch{return v}}function i(h,v,x=!1){let M=JSON.stringify(v);for(;;)try{localStorage.setItem(h,M),t.delete(h);return}catch(y){if(x&&Array.isArray(v)&&v.length>1&&y instanceof DOMException&&y.name==="QuotaExceededError"){v.pop(),M=JSON.stringify(v);continue}n=!1,t.set(h,M);return}}function s(){const h=e(of,[]);return Array.isArray(h)?h.filter(v=>v&&typeof v.name=="string"&&/^[a-f0-9]{8}$/.test(v.tag)&&/^[a-f0-9]{64}$/.test(v.token)&&[v.free,v.trial].every(x=>x&&Number.isSafeInteger(ln(x)))):[]}let o=s();const r=()=>{const h=s();h.some(v=>v.tag===d)&&(o=h)},a=()=>i(of,o),l=(h=d)=>{const v=e(rf(h),[]);return Array.isArray(v)?v.filter(x=>x?.config?.left&&x.config.right&&typeof x.duration=="number"):[]};function c(h,v){if(i(rf(h),v,!0),h===d)try{sessionStorage.setItem("arena.sh01.v2.fights",JSON.stringify(v))}catch{}}let d=e("arena.sh01.v3.current","");if(!o.length){const h=nf();d=h.tag,o=[h];let v=[];try{v=JSON.parse(sessionStorage.getItem("arena.sh01.v2.fights")||"[]")}catch{}if(Array.isArray(v)){const x=v.slice(0,50).filter(M=>M?.config?.left&&M.config.right).map(M=>({...M,id:vc(16),time:0,pending:void 0}));for(const M of x)sf(h,M);c(d,x)}a()}o.some(h=>h.tag===d)||(d=o[0].tag),i("arena.sh01.v3.current",d);function m(){return r(),o.find(h=>h.tag===d)}function f(h){r(),o.some(v=>v.tag===h)&&(d=h,i("arena.sh01.v3.current",h),c(d,l()))}function p(h){const v=nf(h);r(),o.push(v),a(),f(v.tag)}function g(h,v){r();const x=o.find(M=>M.tag===h);x&&(Object.assign(x,v),a())}function _(h){const v=m(),x=l();x.some(M=>M.id===h.id)||(sf(v,h),a(),c(d,[h,...x].slice(0,50)))}function u(h,v){const x=l(h);for(const M of x)(!v||M.id===v)&&delete M.pending;c(h,x)}return{current:m,change:f,create:p,history:l,record:_,synced:u,update:g,list:()=>(r(),o),board:h=>(r(),mp(o,h,d)),get persistent(){return n}}}function gp(n){const t=o=>[o.wins,o.losses,o.draws],e=JSON.stringify([n.tag,n.name,...t(n.free),...t(n.trial)]),i=new TextEncoder().encode(e),s=btoa(String.fromCharCode(...i)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return location.origin+location.pathname+"#score="+s}function _p(n){if(!/^#score=[A-Za-z0-9_-]{1,300}$/.test(n))throw Error();const t=atob(n.slice(7).replaceAll("-","+").replaceAll("_","/")),e=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(Uint8Array.from(t,a=>a.charCodeAt(0))));if(!Array.isArray(e)||e.length!==8)throw Error();const[i,s,...o]=e;if(typeof i!="string"||!/^[a-f0-9]{8}$/.test(i)||typeof s!="string"||s.length>24||!o.every(a=>Number.isInteger(a)&&a>=0&&a<=9999999)||!o.some(Boolean))throw Error();const r=a=>({wins:o[a],losses:o[a+1],draws:o[a+2],time:0});return{tag:i,name:vd(s),free:r(0),trial:r(3)}}function _h(n){const t="arena.sh01.v3.friends."+n.tag,e=new Map;let i=[];try{i=JSON.parse(localStorage.getItem(t)??"[]")}catch{}if(Array.isArray(i))for(const r of i)try{const a=_p(r);e.set(a.tag,a)}catch{}function s(){localStorage.setItem(t,JSON.stringify([...e.values()].map(r=>"#"+gp(r).split("#")[1])))}function o(r){if(r.tag===n.tag)throw Error("这是你自己的战绩。");const a=e.get(r.tag);if(a&&["free","trial"].some(l=>ln(a[l])>ln(r[l])))throw Error("已保存更新的战绩。");e.set(r.tag,r),s()}return{add:o,all:[...e.values()],remove:r=>{e.delete(r),s()},board:r=>mp([n,...e.values()],r,n.tag)}}function Pm(n){let t="";const e=new Set;async function i(){if(!t)try{const p=await fetch("./leaderboard.json",{cache:"no-store",redirect:"error"}),g=p.ok?await p.json():null;if(!g?.base||typeof g.base!="string")return;const _=new URL(g.base,location.href);(_.origin===location.origin||_.protocol==="https:")&&(t=_.href.replace(/\/$/,""))}catch{}}const s=i(),o=p=>!!t&&p.joined===t&&!e.has(p.tag);async function r(p,g,_="GET",u){if(!t)throw Error("未连接共享服务");const h=new AbortController,v=setTimeout(()=>h.abort(),12e3);try{const x=await fetch(t+p,{method:_,signal:h.signal,cache:"no-store",credentials:"omit",redirect:"error",headers:{...g?{Authorization:"Bearer "+g.token}:{},...u?{"Content-Type":"application/json"}:{}},body:u?JSON.stringify(u):void 0});if(!x.ok)throw Error(x.status===429?"请求频繁，稍后再试":"排行榜暂不可用");return await x.json()}finally{clearTimeout(v)}}const a=new Map;function l(p,g){if(!o(p)||g.pending!==t||!Gl(g))return Promise.resolve(!1);const _=a.get(g.id);if(_)return _;const u=r("/fight",p,"POST",{id:g.id,name:p.name,mode:Gl(g),trial:g.trial,config:g.config,inputs:g.inputs,consent:!0}).then(()=>(n.synced(p.tag,g.id),!0)).catch(()=>!1).finally(()=>a.delete(g.id));return a.set(g.id,u),u}async function c(p){for(const g of n.history(p.tag).reverse()){if(g.pending!==t)continue;const _=n.list().find(u=>u.tag===p.tag);if(!_||_.token!==p.token||!o(_)||!await l(_,g))break}}async function d(p,g){const _=await r("/name",p,"POST",{name:g,consent:!0});n.update(p.tag,{name:g,joined:t,sharedTag:_.tag})}async function m(p){e.add(p.tag);try{await Promise.allSettled(a.values()),await r("/player",p,"DELETE"),n.update(p.tag,{joined:void 0,sharedTag:void 0,token:vc(32)}),n.synced(p.tag)}finally{e.delete(p.tag)}}async function f(p,g){return r("/board?mode="+g,o(p)?p:void 0)}return{ready:s,connect:i,member:o,upload:l,sync:c,join:d,leave:m,board:f,get enabled(){return!!t}}}const tn=n=>document.getElementById(n),Re=(n,t)=>{tn(n)&&(tn(n).onclick=t)},yd=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ds=n=>yd(Vl(n)),Ea=(n,t,e)=>'<button id="'+n+'" aria-pressed="'+e+'">'+t+"</button>",xp='<svg viewBox="0 0 22 18" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffca5a" d="M1 3h2v2h2v2h2V5h2V2h1V0h2v2h1v3h2v2h2V5h2V3h2v5h-1v5H2V8H1zm2 12h16v2H3z"/><path fill="#fff2ae" d="M1 3h2v2H1zm9-3h2v3h-2zm9 3h2v2h-2zM3 15h16v1H3z"/><path fill="#bc542c" d="M10 7h2v1h1v2h-1v1h-2v-1H9V8h1z"/></svg>';function af(n,t){return`<div class="rankRow rankGrid" data-wins="${n.wins}" data-losses="${n.losses}" data-draws="${n.draws}" data-points="${n.points}" data-tag="${yd(n.tag)}" data-rank="${n.rank}" aria-current="${t}">
    <b class="place">${n.rank}</b><strong>${ds(n)}${t?"<small>我</small>":""}</strong>
    <span>${n.wins} / ${n.losses} / ${n.draws}</span><span>${Math.round(100*n.wins/Math.max(1,ln(n)))}%</span><b>${n.points}</b></div>`}function Dm(n){if(!n.rows.length)return'<div class="noRanks">'+xp+"<strong>还没有人上榜</strong><span>亲自上场，完成一场对决就能上榜。</span></div>";const t=n.me;return'<div class="rankGrid rankHead"><span>名次</span><span>玩家 ID</span><span>胜 / 负 / 平</span><span>胜率</span><span>积分</span></div>'+n.rows.map(e=>af(e,e.tag===t?.tag)).join("")+(t&&!n.rows.some(e=>e.tag===t.tag)?af(t,!0):"")}function Lm(n,t,e){const i=Pm(n);let s="free",o="local";const r=()=>{const _=n.current();tn("ranking").title="排行榜 · "+Vl(_)};r();const a=()=>{const _=n.current();i.member(_)&&i.sync(_)};i.ready.then(a),window.addEventListener("online",()=>{i.connect().then(a)});function l(_){_&&(s=_);const u=n.current(),h=n.board(s),v=i.member(u),x=o==="online",M=o==="friends",y=_h(u),b='<div class="rankTabs scope">'+Ea("boardLocal","本机榜",o==="local")+Ea("boardFriends","好友榜",M)+(i.enabled?Ea("boardOnline","共享榜",x):"")+"</div>",E=M?'<p class="scoreNote">好友榜只显示你和好友分享时的战绩。打开对方的新链接即可更新，成绩未经服务器核验。</p><button id="shareScore" class="ghost join" '+(ln(u.free)+ln(u.trial)?">分享我的战绩":"disabled>亲自上场后可分享战绩")+"</button>"+(y.all.length?'<button id="manageFriends" class="rankLink">管理好友 · '+y.all.length+"</button>":""):i.enabled?v?'<button id="syncBoard" class="rankLink">'+(C()?"有战绩待同步 · 点击重试":"已参加共享榜 · 刷新")+"</button>":'<button id="joinBoard" class="ghost join">参加共享榜</button>':'<div class="scoreNote">本机榜可在「玩家管理」中新增玩家，轮流对战。想和其他手机上的玩家比一比，可以到好友榜分享战绩。</div>';function C(){return n.history().some(R=>!!R.pending&&R.pending===u.joined)}t("排行榜",`<section class="board">
      <div class="rankProfile">${xp}<div><strong id="rankName">${ds(x&&v&&u.sharedTag?{name:u.name,tag:u.sharedTag}:u)}</strong><small id="myRank"></small></div>
        <button class="ghost" id="switchPlayer">${ne("pencil")}玩家管理</button></div>
      <div class="rankBar">${b}<div class="rankTabs kinds">${Ea("boardFree","自由对决",s==="free")}${Ea("boardTrial","挑战赛",s==="trial")}</div></div>
      <div id="standings"></div>
      <div class="scoreNote">亲自上场才计分。胜 3 分，平 1 分，负 0 分。同分先比胜率，再比胜场。训练和自动对决不计分。</div>
      ${E}
      ${n.persistent?"":'<p class="syncError">浏览器存储空间不足或不可用。请在关闭页面前检查存储设置。</p>'}
    </section>`);const w=tn("standings"),S=tn("myRank"),P=tn("rankName");function F(R){const I=R.me;I&&(P.textContent=Vl(I)),S.textContent=I?"第 "+I.rank+" 名 · "+ln(I)+" 场 · "+I.points+" 积分":x&&!v?"尚未参加共享榜":"暂无排名",w.innerHTML=Dm(R)}x?(w.textContent="正在获取战绩…",i.board(u,s).then(F).catch(()=>{w.textContent="共享榜暂时无法连接，请稍后重试。"})):F(M?y.board(s):h),Re("boardLocal",()=>{o="local",l()}),Re("boardFriends",()=>{o="friends",l()}),Re("shareScore",c),Re("manageFriends",d),Re("boardOnline",()=>{o="online",l()}),Re("boardFree",()=>l("free")),Re("boardTrial",()=>l("trial")),Re("switchPlayer",f),Re("joinBoard",p),Re("syncBoard",async()=>{const R=tn("syncBoard");R.disabled=!0,R.textContent="同步中…",await i.sync(u),R.isConnected&&(o="online",l())})}function c(){const _=n.current(),u=gp(_);t("分享战绩",`<p>链接里包含「${ds(_)}」的名称、短编号和两项赛事的胜负平局数。好友打开后可将你加入自己的好友榜。</p>
      <p class="notes">链接不含体测、回放或 IP。打完新比赛后可重新分享。</p>
      <div class="row"><label>战绩链接<input id="scoreLink" type="text" readonly></label></div>
      <div class="split"><button id="copyScore" class="ghost">复制链接</button>${typeof navigator.share=="function"?'<button id="sendScore" class="ghost">分享给好友</button>':""}</div>
      <p id="copyStatus" class="notes" role="status"></p><button class="rankLink" id="backToRanks">返回好友榜</button>`);const h=tn("scoreLink"),v=tn("copyStatus");h.value=u,h.onclick=()=>h.select(),Re("copyScore",async()=>{try{await navigator.clipboard.writeText(u),v.textContent="已复制，发给好友即可。"}catch{h.select(),v.textContent="请长按上方链接，选择复制。"}}),Re("sendScore",()=>{navigator.share({title:"斗兽场 · 我的战绩",url:u}).catch(()=>{})}),Re("backToRanks",()=>l())}function d(){const _=_h(n.current());t("管理好友",'<div class="board">'+_.all.map(u=>`<button class="playerOption" data-remove="${u.tag}"><strong>${ds(u)}</strong><small>${ln(u.free)+ln(u.trial)} 场</small><b>移除</b></button>`).join("")+'<p class="notes">移除后，仍可通过对方的链接重新添加。</p><button class="rankLink" id="backToRanks">返回好友榜</button></div>'),Re("backToRanks",()=>l());for(const u of document.querySelectorAll("[data-remove]"))u.onclick=()=>{try{_.remove(u.dataset.remove),l()}catch{u.textContent="无法保存，请检查浏览器存储。"}}}function m(_){try{const u=_p(_),h=n.current(),v=M=>M==="free"?"自由对决":"挑战赛",x=["free","trial"].map(M=>{const y=u[M];return ln(y)?`<p>${v(M)} · ${y.wins} 胜 ${y.losses} 负 ${y.draws} 平 · ${sc(y)} 分</p>`:""}).join("");t("好友的战绩",`<p>「${ds(u)}」分享了战绩</p>${x}
        <p class="notes">加入「${ds(h)}」的好友榜后，战绩只保存在此浏览器。重复添加会更新成绩。</p>
        <div class="split"><button class="ghost" id="skipFriend">暂不添加</button><button class="ghost" id="addFriend">加入好友榜</button></div>
        <p id="friendError" class="syncError" role="alert"></p>`),Re("skipFriend",()=>tn("close").click()),Re("addFriend",()=>{try{_h(h).add(u),o="friends",l(ln(u.free)?"free":"trial")}catch(M){tn("friendError").textContent=M instanceof Error&&!(M instanceof DOMException)?M.message:"无法添加，请检查浏览器存储。"}})}catch{t("无法读取战绩","<p>链接不完整或已损坏，请让好友重新分享。</p>")}}function f(){const _=n.current(),u=i.member(_);t("玩家管理",`<div class="board">
      <div class="row"><label>玩家 ID · 选填<input type="text" id="playerName" autocomplete="off" placeholder="留空使用匿名 ID" value="${yd(_.name)}"></label></div>
      <p class="notes">可用 1–12 个文字、数字、空格、短横线或下划线。更改 ID 会保留战绩${u?"并更新共享榜上的名称":""}。</p>
      <div class="split"><button class="primary" id="savePlayer">保存 ID</button><button class="ghost" id="newPlayer">${ne("plus")}新建玩家</button></div>
      <div id="playerError" class="syncError" role="alert"></div>
      <h3>切换本机玩家</h3>
      ${n.list().map(y=>`<button class="playerOption" data-player="${y.tag}" aria-pressed="${y.tag===_.tag}"><strong>${ds(y)}</strong><small>#${y.tag.slice(-5).toUpperCase()} · ${ln(y.free)+ln(y.trial)} 场</small>${y.tag===_.tag?"<b>当前</b>":ne("chevron-right")}</button>`).join("")}
      <p class="notes">每个玩家有独立的战绩和最近 50 场回放。ID 是显示名称，不能用于在其他设备登录。清除网站数据会移除本机身份。</p>
      ${u?'<button id="quitBoard" class="rankLink">退出共享榜并删除我的服务器记录</button>':""}
      <button id="backToRanks" class="rankLink">返回排行榜</button></div>`);const h=tn("playerName"),v=tn("playerError"),x=()=>{o="local",r(),e(),a(),l()};async function M(y){try{const b=vd(h.value);if(y){n.create(b),x();return}u?await i.join(_,b):n.update(_.tag,{name:b}),h.isConnected&&(r(),l())}catch(b){v.textContent=b instanceof Error?b.message:"无法保存，请稍后重试。"}}Re("savePlayer",()=>{M(!1)}),h.onkeydown=y=>{y.key==="Enter"&&!y.isComposing&&M(!1)},Re("newPlayer",()=>{M(!0)}),Re("backToRanks",()=>l());for(const y of document.querySelectorAll(".playerOption"))y.onclick=()=>{n.change(y.dataset.player),x()};Re("quitBoard",()=>{t("退出共享榜",'<p>将删除此玩家在服务器上的战绩、ID 和 IP 记录，并停止上传。保留本机战绩和回放。删除后无法恢复共享榜积分。</p><div class="split"><button class="ghost" id="cancelLeave">取消</button><button class="ghost" id="confirmLeave">确认删除</button></div><div class="syncError" id="leaveError"></div>'),Re("cancelLeave",f),Re("confirmLeave",async()=>{const y=tn("confirmLeave");y.disabled=!0;try{await i.leave(_),y.isConnected&&(o="local",l())}catch{y.isConnected&&(tn("leaveError").textContent="未能删除，请稍后重试。",y.disabled=!1)}})})}function p(){const _=n.current();t("参加共享榜",`<p>以「${ds(_)}」参加。其他玩家可看到你的显示名称、名次、胜负和积分。留空 ID 即为匿名。</p>
      <p>从下一场手操对决起，服务器会接收对阵参数（含体测）和操作记录来核验胜负，核验后只保存战绩和玩家标识。</p>
      <p>为限制刷榜，服务器会记录最近一次提交战绩的 IP，保留 30 天，仅管理员可查。在玩家管理中可退出并删除服务器记录。</p>
      <div class="split"><button id="skipJoin" class="ghost">仅用本机榜</button><button id="confirmJoin" class="ghost">同意并参加</button></div>
      <p id="joinError" class="syncError" role="alert"></p>`),Re("skipJoin",()=>{o="local",l()}),Re("confirmJoin",async()=>{const u=tn("confirmJoin");u.disabled=!0;try{await i.join(_,_.name),u.isConnected&&(o="online",l())}catch{u.isConnected&&(tn("joinError").textContent="连接失败，请稍后重试。",u.disabled=!1)}})}function g(_){const u=n.current(),h=Gl(_);return h&&u.joined&&(_.pending=u.joined),n.record(_),_.pending&&i.upload(u,_),h?ds(u)+" · "+(h==="free"?"自由对决":"挑战赛")+" "+sc(n.current()[h])+" 积分":""}return{open:l,save:g,invitation:m}}const $s=60,xh=$s*60,Im=48,Um=14,zc=4,km=50,xn={light:9,heavy:21,dodge:16,special:0};function Mp(n,t,e,i=!1){return Math.ceil((e?43:t?28:14)*Ae(Math.sqrt(n),.68,1.8)*(i?.46:1))}const bp={human:["punch","直拳","kick","侧踢","kick","回旋重踢"],titan:["punch","巨拳","kick","重踢","kick","裂地踢"],flare:["punch","快拳","kick","烈踢","punch","烈阳突击"],jiuwei:["bite","月牙噬","pounce","青丘飞扑","pounce","九尾逐月"],lushu:["swipe","踏蹄","charge","赤尾冲阵","charge","虎纹奔雷"],xuangui:["bite","金喙啄","charge","玄甲撞","charge","怪水破浪"],xingxing:["swipe","白耳掌","pounce","跃山扑","swipe","撼岳连掌"],lion:["swipe","挥爪","pounce","飞扑","pounce","狮王猛扑"],tiger:["swipe","虎爪","pounce","伏扑","pounce","猛虎下山"],leopard:["bite","撕咬","pounce","跃扑","pounce","猎影突袭"],jaguar:["swipe","横扫","bite","重咬","bite","锁喉猛咬"],cougar:["swipe","挥爪","pounce","跃击","pounce","翻山扑击"],snow:["swipe","挥爪","pounce","跃击","pounce","雪崩飞扑"],cheetah:["bite","快咬","pounce","追扑","pounce","疾风追击"],manul:["swipe","探爪","bite","扑咬","pounce","雪原伏击"],lynx:["swipe","挥爪","bite","撕咬","pounce","飞身突袭"],bear:["swipe","熊掌","bite","重咬","swipe","震地重掌"],polar:["bite","撕咬","swipe","重掌","swipe","冰原震击"],blackbear:["bite","撕咬","swipe","重掌","swipe","裂木重掌"],wolf:["bite","快咬","pounce","扑袭","pounce","奔狼飞扑"],hyena:["bite","撕咬","pounce","扑袭","bite","碎骨重咬"],jackal:["bite","快咬","pounce","突袭","pounce","疾扑追猎"],wolverine:["swipe","挥爪","bite","重咬","bite","狂怒撕咬"],boar:["bite","突刺","charge","冲撞","charge","獠牙冲锋"],croc:["bite","快咬","charge","突进","bite","巨颚钳击"],muskox:["swipe","横顶","charge","冲撞","charge","摧城冲锋"],ibex:["swipe","角扫","charge","冲撞","charge","破阵角击"],elk:["swipe","角扫","charge","顶撞","charge","鹿角突进"],ember:["swipe","热爪","charge","冲撞","fire","烈焰吐息"]};function Sd(n){const[,t,,e,,i]=bp[n];return{light:t,heavy:e,special:i}}const cf=()=>({x:0,z:0,guard:!1}),lf=(n,t,e)=>({side:n,stat:t,body:fu(e),vx:0,vz:0,pushX:0,pushZ:0,focus:0,combo:0,comboEnd:0,counterUntil:0,dodgeReady:0,guarding:!1,guardStart:-100,parryReady:0,guardImpact:-100,regeneration:0,swings:0}),pr=(n,t)=>{n.focus=Math.min(100,n.focus+t)},pu=(n,t)=>bp[n.stat.kind][t==="light"?0:t==="heavy"?2:4],hf=(n,t)=>{const e=pu(n,t);if(e==="fire")return 0;if(n.stat.kind==="manul")return(t==="light"?.22:t==="heavy"?.53:1.26)*n.stat.scale;const i=Ae(n.stat.scale,.58,1.6);return((t==="light"?.49:t==="heavy"?1.04:1.63)+(e==="pounce"||e==="charge"?.65:0))*i*Ae(n.stat.speed/3.55,.5,1.18)};function Rl(n,t){const e=n.crouch?.45:.12;return n.lunge*(1-Gs((t/n.wind-e)/(1-e)))}function vp(n,t){const e=n.state;return e?.type==="attack"&&e.connected&&e.key==="light"&&t>=e.start+e.wind+8||e?.type==="dodge"&&n.counterUntil>=t&&t>=e.start+13}function uf(n,t){const e=n.state,i={focus:n.focus,combo:n.combo,counterTime:Math.max(0,n.counterUntil-t)/$s,dodgeCooldown:Math.max(0,n.dodgeReady-t)/$s,stunned:e?.type==="stun",guarding:n.guarding};if(e?.type==="stun"&&e.broken&&(i.broken=!0),vp(n,t+1)&&(i.followUp=!0),!e&&!n.guarding&&n.body.stamina<100&&t>=n.regeneration&&(i.recovering=!0),e?.type==="attack"){const s=t-e.start,o=s<e.wind?"windup":s<e.wind+zc?"active":"recover",r=o==="windup"?s/e.wind:o==="active"?(s-e.wind)/zc:(s-e.wind-zc)/(e.end-e.start-e.wind-zc);i.attack={name:e.name,phase:o,progress:Ae(r),windTicks:e.wind,ticksLeft:Math.max(0,e.wind-s),range:e.range+Rl(e,s),width:e.width,special:e.key==="special",heavy:e.key!=="light"}}return i}function yp(n){const t={...n,live:!0,left:Hl(n.left),right:Hl(n.right),tactics:{left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"}},e=rp(t),i=Mc(t.right),s=Mc(t.left).duration,o=e.duration/s,r=e.front+i.front+.01,a=Math.max(4.65,r+2.45),l=lf("left",e,-a/2),c=lf("right",i,a/2),d={left:l,right:c},m=R=>e.kind===i.kind?R===l?"左方":"右方":Ge(R.stat.kind),f={config:t,frames:[],events:[],winner:"draw",duration:0,hits:0,dodges:0,rightHits:0,rightDodges:0},p=(R,I,A,U=0,B=!1)=>{f.events.push({t:g/$s,kind:R,from:I.side,text:A,damage:U,...B?{counter:!0}:{}})};let g=0,_=!1,u=-1;function h(){f.frames.push({left:{...l.body},right:{...c.body},live:{left:uf(l,g),right:uf(c,g)}}),f.duration=g/$s}h();const v=R=>{const I=R.body,A=Math.hypot(I.x,I.z),U=8.15-Math.min(2.8,R.stat.front);A>U&&(I.x*=U/A,I.z*=U/A)};function x(){v(l),v(c);const R=l.body,I=c.body,A=Ws(R,I),U=r-A.d;if(U<=0)return;const B=i.mass/(i.mass+e.mass),k=A.d?A.x:Math.sin(R.yaw),H=A.d?A.z:Math.cos(R.yaw);R.x-=U*k*B,R.z-=U*H*B,I.x+=U*k*(1-B),I.z+=U*H*(1-B);for(const X of[l,c]){const q=X===l?I:R,$=X.body.x,j=X.body.z;v(X),q.x+=X.body.x-$,q.z+=X.body.z-j}}const M=t.tactics.right,y=M==="pressure",b=M==="counter",E={think:0,guardUntil:0,read:-1,serial:0,ready:y?32:b?57:45,angle:1,until:0,advance:0,strafe:0,key:"heavy"};function C(){const R=c.focus===100?"special":E.key,I=Ws(c.body,l.body),A=I.d,U=cf();if(c.state)return U;if(E.guardUntil>=g)return U.guard=!0,U;const B=l.state;if(B?.type==="attack"&&B.start!==E.read){const k=g-B.start,H=B.key==="light"&&l.combo>=2,X=Math.round((H?4:8)+Io(t.seed,l.swings,13)*(H?4:8));if(k>=X&&k<B.wind&&A<=B.range+i.front+Rl(B,k)+.14){E.read=B.start;const q=Io(t.seed,l.swings,14);if(c.body.stamina>12&&q<(H?.82:b?.67:y?.24:.42))return c.dodgeReady<=g&&c.body.stamina>=24&&q<.2?(U.press="dodge",U.z=E.angle,E.ready=g+22):(U.guard=!0,E.guardUntil=g+B.wind-k+4,E.ready=E.guardUntil+2),U}}if(g>=E.think){const k=E.serial++,H=ct=>Io(t.seed,k,30+ct);E.think=g+7+Math.floor(H(0)*5),g>=E.until&&(E.until=g+34+Math.floor(H(1)*40),E.angle=H(2)<.5?-1:1);const X=c.body.stamina>=xn[R],q=nc(i,pu(c,R))+e.front+hf(c,R)*.8;if(g>=E.ready&&X&&A<=q)return U.press=R,E.key=H(3)<(y?.58:b?.3:.44)?"heavy":"light",U;const $=!X&&A<q+.42,j=E.ready-g>20;E.advance=$?-.49:A>q-.04?y?.92:b?.63:.78:j&&b?-.22:.13,E.strafe=E.angle*(A>q+.6?.11:(y?.12:.26)+H(4)*.2)}return U.x=E.advance,U.z=E.strafe,U}function w(R,I,A,U){if(R.body.stamina<xn[A]||A==="special"&&R.focus<100||A==="dodge"&&R.dodgeReady>g)return!1;const B=R.stat;if(R.body.stamina-=xn[A],R.regeneration=g+23,R.guarding=!1,Ho(R.body,I.body),A==="dodge"){const N=Ws(R.body,I.body),Et=Math.hypot(U.x,U.z),O=R.body.x*N.z-R.body.z*N.x>=0?1:-1,W=Et>.15?U.x/Et:-.22,z=Et>.15?U.z/Et:O*.97,nt=Ae(B.speed*.3,.45,1.48);return R.state={type:"dodge",start:g,end:g+23,dx:nt*(N.x*W-N.z*z),dz:nt*(N.z*W+N.x*z)},R.dodgeReady=g+Im,!0}R.swings++;const k=pu(R,A),H=g<=R.counterUntil,X=A==="heavy"&&R.combo>=2,q=A!=="light",$=A==="special",j=1+.35*Ae(1-R.body.stamina/27),ct=(R===l?s:B.duration)**.6*j*(H?.79:X?.84:1),at=R===c?$?43:q?34:23:$?29:q?24:13,G=R===l?o:1,Y=Math.round(G*Math.max(R===c?q?28:18:9,at*ct)),Q=Math.round(G*($?27:q?23:16)*Ae(ct,.8,1.55)),st=Sd(B.kind)[A],J=B.kind==="manul",vt=J?(k==="swipe"?.32:.24)*B.scale:k==="fire"?1.12:(k==="swipe"?.87:k==="pounce"||k==="charge"?.69:.52)*Ae(B.scale,.72,1.7)*($?1.25:1);if(R.state={type:"attack",key:A,action:k,name:st,start:g,wind:Y,end:g+Y+Q,range:nc(B,k),lunge:hf(R,A),crouch:J&&$,width:vt,counter:H,finisher:X,connected:!1},R.counterUntil=0,$&&(R.focus=0,p("special",R,m(R)+"发动"+st)),R===c){const N=(y?6:b?25:15)+Io(t.seed,R.swings,50)*12;E.ready=R.state.end+Math.round(N/i.tempo),E.think=R.state.end}return!0}function S(R,I,A){const U=R.body,B=R.stat;R.comboEnd<g&&(R.combo=0),R.state&&g>=R.state.end&&(R.state=void 0),A.press&&(R.buffered={button:A.press,until:g+Um,x:A.x,z:A.z}),R.buffered&&R.buffered.until<g&&(R.buffered=void 0);const k=R.state;R.buffered&&(!k||vp(R,g))&&w(R,I,R.buffered.button,R.buffered)&&(R.buffered=void 0);const H=R.state;if(H){const X=g-H.start;if(R.vx*=.7,R.vz*=.7,R.guarding=!1,H.type==="attack"){X<H.wind*.36&&Ho(U,I.body);const q=X>0?Rl(H,X-1)-Rl(H,X):0,$=Math.max(0,Ws(U,I.body).d-r);U.x+=Math.sin(U.yaw)*Math.min($,q),U.z+=Math.cos(U.yaw)*Math.min($,q);const j=X<H.wind?.6*X/H.wind:.6+.4*(X-H.wind)/(H.end-H.start-H.wind);Te(U,H.action,j),H.action==="fire"&&X===Math.round(H.wind*2/3)&&p("fire",R,m(R)+"喷出烈焰")}else if(H.type==="dodge"){const q=Gs((X+1)/17)-Gs(X/17);U.x+=H.dx*q,U.z+=H.dz*q,Ho(U,I.body),Te(U,"dodge",X/23)}else Te(U,"hit",X/(H.end-H.start))}else{A.guard&&U.stamina>=1?(R.guarding||(R.guardStart=g),R.guarding=!0,U.stamina=Math.max(0,U.stamina-.043),R.regeneration=g+12):(R.guarding=!1,g>=R.regeneration&&(U.stamina=Math.min(100,U.stamina+B.recovery*3.25/$s)));const X=Ws(U,I.body),q=Math.max(1,Math.hypot(A.x,A.z)),$=B.speed*(R.guarding?.31:1)*(A.x<0?.75:1)*(.57+.43*Ae(U.stamina/35))/q,j=A.x*$,ct=A.z*Math.min($*.84,X.d*1.76),at=Ae(.37/Math.sqrt(B.mass/70),.18,.54);R.vx+=(X.x*j-X.z*ct-R.vx)*at,R.vz+=(X.z*j+X.x*ct-R.vz)*at,U.x+=R.vx/$s,U.z+=R.vz/$s;const G=Math.hypot(R.vx,R.vz);R.guarding?Te(U,"guard",g-R.guardImpact<8?.68:Ae((g-R.guardStart+2)/12,0,.48)):G>.11?Te(U,G>B.speed*.64?"run":"walk",.45):Te(U,"idle",0)}U.x+=R.pushX,U.z+=R.pushZ,R.pushX*=.81,R.pushZ*=.81}function P(R,I){const A=R.state;if(A?.type!=="attack"||g!==A.start+A.wind)return;const U=R.stat,B=I.stat,k=R.body,H=I.body,X=H.x-k.x,q=H.z-k.z,$=Math.sin(k.yaw),j=Math.cos(k.yaw),ct=X*$+q*j,at=Math.abs(X*j-q*$),G=ct>=0&&ct<=A.range+B.front&&at<=A.width*.5+B.width,Y=I.state?.type==="dodge"?g-I.state.start:1/0,Q=ct>=-.15&&ct<A.range+B.front+1.25&&at<1.8+B.width;if(!G||Y>=1&&Y<=12){R.combo=0,Q&&(Y<=20||at>A.width*.5+B.width)?(I===l?f.dodges++:f.rightDodges++,p("dodge",I,m(I)+"避开"+A.name),Y>=1&&Y<=8?(pr(I,38),I.counterUntil=g+52,p("perfect",I,I===l?"完美闪避 · 可反击":m(I)+"完美闪避")):Y<=20&&(pr(I,18),I.counterUntil=g+29)):p("miss",R,A.name+"落空"+(R===l?" · 再靠近":""));return}const st=A.key==="special",J=A.key==="heavy",dt=ap(U,A.action,U.kind==="flare"&&st),vt=U.mass/B.mass,N=A.key==="light"&&R.combo>=2,Et=st?1.51:J?1.02:N?.45:.69,O=U.power*Et*dt.power*(A.finisher?1.25:1)*(A.counter?1.19:1)*(.91+.18*Io(t.seed,R.swings,R===l?62:63)),W=!oe(U.kind)&&A.action!=="charge",z=I.guarding&&g-I.guardStart<=6&&g>=I.parryReady,nt=Mp(vt,J,st,z),V=I.guarding&&H.stamina<nt,Z=I.guarding&&!V,pt=Z?(z?.916:.73)*(W&&oe(B.kind)?.62:1)/Math.max(1,vt**.28):0,_t=Math.min(H.hp,Math.max(1,Math.round(O*(1-pt)/B.vitality)));if(H.hp-=_t,I.guarding&&(H.stamina=Math.max(0,H.stamina-nt),I.regeneration=g+24,I.guardImpact=g,I.parryReady=g+24),Z)R.combo=0,pr(I,z?30:10),pr(R,6),p("block",I,m(I)+"挡下"+A.name,_t),I.counterUntil=g+(z?48:20),z&&H.hp>0&&p("perfect",I,I===l?"精准格挡 · 可反击":m(I)+"精准格挡");else{R===l?f.hits++:f.rightHits++,A.connected=!0,R.combo++,R.comboEnd=g+84,I.combo=0,I.counterUntil=0,st||pr(R,J?30:N?9:25),pr(I,Math.min(20,Math.ceil(_t*.63))),p("hit",R,m(R)+(A.counter?"反击 · ":A.finisher?"连招 · ":"的")+A.name+"命中",_t,A.counter),V&&p("break",I,m(I)+"破防");const T=I.state?.type==="attack"&&I.state.key!=="light"&&g-I.state.start>=I.state.wind*.34;if((V||st||!N&&_t>=(T?24:J?8:11))&&H.hp>0){const rt=V?36:st?28:J?20:11;I.guarding=!1,I.state={type:"stun",start:g,end:g+rt,broken:V},Te(H,"hit",0),I===c&&(E.guardUntil=0,E.ready=g+rt,E.think=E.ready)}}const D=Ae((st?1.38:J?.78:.22)*Math.sqrt(vt)*(1-pt),.04,1.72);I.pushX=$*D*.19,I.pushZ=j*D*.19,H.hp===0&&(f.winner=R.side,u=g,I.state=void 0,I.guarding=!1,g===xh?Te(H,"down",1):Te(H,"fall",0),p("fall",I,m(I)+"倒地"))}function F(R){if(!_){if(g++,u<0){const I=C();S(l,c,R),S(c,l,I),x();for(const B of ke){const k=d[B];k.state||Ho(k.body,d[dn(B)].body)}const A=Io(t.seed,g,70)<.5?l:c,U=A===l?c:l;P(A,U),u<0&&P(U,A)}else{const I=f.winner==="left"?l:c,A=I===l?c:l,U=g-u;I.buffered=void 0,S(I,A,cf()),A.body.x+=A.pushX,A.body.z+=A.pushZ,A.pushX*=.81,A.pushZ*=.81,v(A);const B=Math.min(31,xh-u);Te(A.body,U<B?"fall":"down",U/B)}if(g>=xh||u>=0&&g-u>=km){const I=f.winner==="right"?c:l;p("finish",I,f.winner==="draw"?"双方战平":m(I)+"获胜"),_=!0}h()}}return{replay:f,step:F,get done(){return _}}}function Nm(){const n=[];let t=0,e=0,i=0;function s(o,r){const a=Math.round(r.x*100),l=Math.round(r.z*100),c=Number(r.guard);if(r.press||a!==t||l!==e||i!==c){t=a,e=l,i=c;const d=[o,t,e,i];r.press&&d.push(r.press),n.push(d)}return{x:t/100,z:e/100,guard:!!i,press:r.press}}return{inputs:n,capture:s}}function Fm(n,t){const e=yp(structuredClone(n));let i=0,s=0,o=0,r=!1;for(let a=1;a<=3600&&!e.done;a++){const l=t[i];let c;l?.[0]===a&&(s=l[1]/100,o=l[2]/100,r=!!l[3],c=l[4],i++),e.step({x:s,z:o,guard:r,press:c})}return e.replay}function Om(){let n="approach",t=0,e=0,i=1/0;function s(r){const a={x:0,z:0,guard:!1};if(n==="guard")return r.guard?{...a,guard:!0}:void 0;if(n==="release"){if(r.guard)return;if(n="light",r.press!=="light")return a}return n==="light"?r.guard||r.press!=="light"?void 0:(n="punch",{...a,press:"light"}):a}function o(r){const a=r.frames.at(-1).live.right.attack;n==="approach"&&a?.phase==="windup"&&a.progress>=.5&&(n="guard");const l=r.events.at(-1);n==="guard"&&l?.from==="left"&&l.kind==="block"&&(n="release",t=l.damage),n==="punch"&&l?.kind==="hit"&&l.from==="left"&&l.counter&&(e||(e=l.damage,i=r.duration+.3),r.duration>=i&&(n="success")),n!=="success"&&(r.duration>3||r.events.some(c=>c.kind==="hit"&&c.from==="right"))&&(n="retry")}return{kind:"counter",input:s,observe:o,get step(){return n},get block(){return t},get damage(){return e}}}function zm(n,t){const{left:e,right:i}=n.config,s=t.live.right.attack,r=!n.events.length&&e.kind==="human"&&e.mass===70&&e.profile.sprint===16&&e.profile.height===175&&i.kind==="lion"&&[30,50,200].includes(i.mass)&&t.right.action==="pounce"&&n.frames.every(a=>a.left.action==="idle")?21:13;return{start:r,now:s.ticksLeft<=r&&s.ticksLeft>=2,late:s.ticksLeft<2}}function Bm(){let n=0,t=0,e=0,i=!1,s=!1,o="aim";function r(c){n++;const d={x:0,z:0,guard:!1};return!t&&c.press==="dodge"&&(t=n,!e)?{...d,press:"dodge"}:d}function a(c){!e&&c.events.length&&(e=n,s=c.events.some(d=>d.from==="left"&&d.kind==="dodge"),i=c.events.some(d=>d.from==="left"&&d.kind==="perfect")),(e&&n>=e+27||n>=180)&&(o=s?"success":"retry")}function l(){if(!e)return["重新练习","未检测到首扑，请重试。"];if(!t)return["未闪避","等闪避键亮起，立刻点一下。"];const c=e-t;if(c<=0)return["慢了一步","飞扑已经落地。下次一亮就闪。"];const d="落地前 "+Math.round(c*1e3/60)+" 毫秒起闪";return s?[i?"完美闪避":"闪避成功",d]:["闪早了",d+"，再等一拍。"]}return{kind:"dodge",input:r,observe:a,feedback:l,get step(){return o},get pressed(){return!!t}}}function Hm(){let n=2,t=0,e=0,i=0,s=0,o=0,r=0;function a(c,d,m){if(n>0)return t+=c,n=Math.max(0,n-c),!n;let f=!1;for(i++,e+=c,r+=Math.min(c,.2);;){const p=d();if(r+1e-8<p)break;if(!m()){r=0;break}f=!0,o+=p-1/60,r-=p}return f&&s++,!1}function l(c){return'<details class="sessionStats"><summary>本局计时 · '+(e>.2?(s/e).toFixed(1)+" FPS":"采样中")+"</summary><p>倒计时 "+t.toFixed(2)+" 秒 · 实战 "+e.toFixed(2)+" 秒<br>游戏时间 "+c.toFixed(2)+" 秒 · 慢练额外 "+o.toFixed(2)+" 秒</p><small>实战平均绘制帧率，暂停不计时。"+(e>.2?"浏览器每秒回调 "+(i/e).toFixed(1)+" 次。":"")+"</small></details>"}return{advance:a,summary:l,get countdown(){return n}}}const df=["light","heavy","dodge","guard","special"],Bc={KeyJ:"light",KeyK:"heavy",KeyL:"dodge",KeyI:"guard",KeyU:"special",ShiftLeft:"guard",Space:"dodge"},ff={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down"},Hc=n=>document.getElementById(n);function Vm(n,t,e){const i=new Set,s=new Map,o=Hc("stick"),r=Hc("thumb");let a=null,l=0,c=0,d=0,m=0,f,p=!1;const g=y=>[...s.values()].includes(y)||[...i].some(b=>Bc[b]===y);function _(){for(const w of df)Hc(w).classList.toggle("held",g(w));const y=[...i].map(w=>ff[w]),b=l+Number(y.includes("right"))-Number(y.includes("left")),E=c+Number(y.includes("down"))-Number(y.includes("up")),C=Math.max(1,Math.hypot(b,E));d=b/C,m=E/C,o.classList.toggle("held",a!==null||!!d||!!m),r.style.transform="translate("+(-50+d*72)+"%,"+(-50+m*72)+"%)"}function u(y){if(y==="guard"){p=!0;return}e(y)||(f=y)}function h(y){if(y.pointerId!==a)return;const b=o.getBoundingClientRect(),E=(y.clientX-b.left-b.width/2)/(.345*b.width),C=(y.clientY-b.top-b.height/2)/(.345*b.height),w=Math.hypot(E,C),S=Math.max(0,Math.min(1,(w-.11)/.89))/(w||1);l=E*S,c=C*S,_()}function v(y){a===y.pointerId&&(l=c=0,a=null),s.delete(y.pointerId),_()}for(const y of[...df,"stick"]){const b=Hc(y);b.oncontextmenu=E=>E.preventDefault(),b.onpointerdown=E=>{!n()||E.button!==0||(E.preventDefault(),!(y==="stick"&&a!==null)&&(b.setPointerCapture(E.pointerId),y==="stick"?(a=E.pointerId,h(E)):(s.set(E.pointerId,y),u(y),_())))},b.onpointerup=b.onpointercancel=b.onlostpointercapture=v,y!=="stick"&&(b.onclick=E=>{E.detail===0&&n()&&u(y)})}o.onpointermove=h,document.addEventListener("keydown",y=>{if(!(!n()||y.altKey||y.metaKey||y.ctrlKey)){if(y.code==="Escape"||y.code==="KeyP"){y.preventDefault(),y.repeat||t();return}(Bc[y.code]||ff[y.code])&&(y.preventDefault(),!(y.repeat||i.has(y.code))&&(i.add(y.code),Bc[y.code]&&u(Bc[y.code]),_()))}}),document.addEventListener("keyup",y=>{i.delete(y.code)&&_()});function x(){i.clear(),s.clear(),a=null,l=c=0,f=void 0,p=!1,_()}function M(){const y={x:d,z:m,guard:g("guard")||p,press:f};return f=void 0,p=!1,y}return{reset:x,read:M}}const Gm={crowd:[1.9,4.55,1.19],roar:[6.7,2.65,.48],step:[11.64,.66,.11],impact:[11.02,.57,.52],bell:[13.38,2.57,2.25],swish:[.115,.62,2.38],punch:[1.436,.54,1.36],slam:[3.165,.79,1.46],guard:[5.065,.52,1.05],cheer:[5.785,2.83,.55]};class Wm{enabled=!0;ctx;buffers=[];loading;crowd;playing=new Set;async unlock(){if(!(!this.enabled||!window.AudioContext))try{const t=this.ctx??=new AudioContext;await t.resume(),this.loading??=Promise.all(["arena","impacts"].map(async(e,i)=>{if(this.buffers[i])return;const s=await fetch("./"+e+".wav");this.buffers[i]=await t.decodeAudioData(await s.arrayBuffer())})).then(()=>{}),await this.loading}catch{this.loading=void 0}}toggle(t){this.enabled=t,t?this.unlock():(this.stop(),this.ctx?.suspend())}play(t,e=1,i=1,s=0){const o=this.buffers[["swish","punch","slam","guard","cheer"].includes(t)?1:0];if(!this.enabled||!this.ctx||!o)return;const r=this.ctx,a=r.createBufferSource(),l=r.createGain(),c=r.createStereoPanner(),[d,m,f]=Gm[t];a.buffer=o,a.playbackRate.value=e;const p=f*i;l.gain.value=p,c.pan.value=Math.max(-1,Math.min(1,s)),a.connect(l).connect(c).connect(r.destination),this.playing.add(a),a.onended=()=>this.playing.delete(a),t==="crowd"?(this.crowd?.stop(),a.loop=!0,a.loopStart=d,a.loopEnd=d+m,this.crowd=a,a.start(0,d)):(l.gain.setValueAtTime(0,r.currentTime),l.gain.linearRampToValueAtTime(p,r.currentTime+.004),l.gain.setValueAtTime(p,r.currentTime+m/e*.71),l.gain.linearRampToValueAtTime(0,r.currentTime+m/e),a.start(0,d,m))}stop(){for(const t of this.playing)t.stop();this.playing.clear(),this.crowd=void 0}}const fe=new Wm,Ce=n=>document.getElementById(n),Ln=(n,t)=>{const e=Ce(n);e.textContent!==t&&(e.textContent=t)},mu={guard:"I",light:"J",heavy:"K",dodge:"L",special:"U"},$m={light:'<path d="M2 6h3V4h3V3h4v1h3v3h2v6h-2v2h-2v3H6v-3H4v-2H2z"/><path fill="#ea8235" d="M4 7h2V5h2v4h1V4h2v5h1V5h2v5h-4v2H5v-2H4z"/><path fill="#fff6bc" d="M5 5h2v2H5zm4-1h2v2H9zm3 1h2v2h-2z"/><path fill="#ffbd5f" d="M10 11h5v2h-2v1H9v2H7v-3h3z"/>',heavy:'<path d="M3 3h2v2h3V2h2v5h2V4h3V2h3v3h-2v3h-3v2h5v2h-4v2h2v3h-3v-2h-2v3H9v-4H7v2H5v2H2v-3h2v-2h2v-2H1V9h4V7H3z"/><path fill="#ff873b" d="M5 5h2v2h3v2h2v3h-2v2H7v-2H5V9h1z"/><path fill="#fff7b7" d="M8 7h2v2h2v2h-2v2H8v-2H6V9h2z"/>',guard:'<path d="M2 4h3V3h3V2h4v1h3v1h3v7h-1v2h-2v2h-2v2h-2v1H9v-1H7v-2H5v-2H3v-2H2z"/><path fill="#4074a8" d="M4 6h3V5h2V4h2v1h2v1h3v5h-2v2h-2v2h-2v1H9v-2H7v-2H5v-2H4z"/><path fill="#86dffe" d="M4 6h3V5h2V4h1v10H8v-2H6v-2H4z"/><path fill="#fff" d="M6 6h3v2H6z"/>',dodge:'<path d="M10 2h8v4h-2v3h-2v2h-2v2h-2v2H8v2H1v-2h2v-2h3v-2h2V8h2zM1 4h7v2H1zM3 8h4v2H3zM1 11h3v1H1zM12 15h3v-2h2v-2h2v3h-2v2h-2v1h-3z"/><path fill="#44c9c3" d="M11 4h5v2h-2v3h-2V7h-1zM8 11h4v2h-2v1H8z"/>',special:'<path d="M10 1h7v2h-2v2h-2v2h-2v1h6v2h-2v2h-2v2h-2v2H9v2H6v-3h1v-3H3v-2h2V8h1V6h2V4h2z"/><path fill="#ffb83b" d="M11 3h3v1h-2v2h-2v3h4v1h-2v2h-2v2H8v-3H6v-1h2V8h1V6h2z"/>'},Xs=n=>'<svg viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true" fill="currentColor">'+$m[n]+"</svg>",gu={light:"轻击",heavy:"重击",guard:"格挡",dodge:"闪避",special:"绝招"},Vc=n=>`<button id="${n}" class="skill" aria-label="${gu[n]}" aria-keyshortcuts="${mu[n]}"><kbd>${mu[n]}</kbd>${Xs(n)}<strong>${gu[n]}</strong>${n==="dodge"?'<span id="cooldown"></span>':""}</button>`;function Xm(n,t){const e=Ce("handpad");e.innerHTML=`
    <button class="tool" id="livePause" aria-label="暂停与操作说明"><i data-icon="pause"></i></button>
    <div id="countdown"><strong id="countNum"></strong><span id="controlLabel"></span></div>
    <div id="warning" hidden><strong id="dangerText"></strong><b id="dodgeWindow" hidden></b><i></i></div>
    <div id="chain" hidden></div>
    <div id="counterSteps" hidden><div><b>格挡</b><b>松手</b><b>轻击</b></div><strong id="counterHint" role="status"></strong></div>
    <div id="stickZone"><div id="stick" role="group" aria-label="移动摇杆">
      <i></i><i></i><i></i><i></i><div id="thumb"></div></div>
      <div class="stickCaption"><span class="touchHint">拖动移动</span><span class="desktopHint">W A S D　移动</span></div>
    </div>
    <div id="handKeys">
      <button id="special" class="skill" aria-label="绝招" aria-keyshortcuts="U"><kbd>U</kbd>${Xs("special")}<strong id="specialName"></strong><small id="focusNum"></small><i id="focusMeter"></i></button>
      ${Vc("dodge")}${Vc("heavy")}${Vc("guard")}${Vc("light")}
    </div>`;let i=0,s=0,o=0,r;const a=g=>{Ln("comment",g),i=performance.now()+660};let l;const c=Vm(n,t,g=>{if(e.classList.contains("dodging"))return g!=="dodge";if(!l?.live||g==="guard"||!Ce("counterSteps").hidden)return!1;const _=l.live.left;return g==="special"&&_.focus<100?(a("命中或精准防御，积满能量释放绝招"),!0):g==="dodge"&&_.dodgeCooldown>.21?(a("闪避恢复中"),!0):(g!=="special"&&l.left.stamina<xn[g]&&a("体力不足，后退喘息"),!1)});function d(g,_){l=g.frames[0],i=0,f=!1,r=_,Ce("warning").classList.toggle("guided",r==="guided");const u=Mc(g.config.left);s=u.front,o=u.width,Ce("warning").hidden=Ce("chain").hidden=!0,Ce("countdown").hidden=!1;const h=g.config.left.kind,v=Sd(h);for(const x of["light","heavy","special"])Ce(x).title=gu[x]+" · "+v[x]+" ("+mu[x]+")";Ln("specialName",v.special),Ln("controlLabel",(g.config.spirits?"第 "+(g.config.spirits.length+1)+" 战 · 左方 ":"你控制左方 · ")+Ge(h)),c.reset()}const m=matchMedia("(pointer:fine)");let f=!1;function p(g,_,u,h){const v=h?.kind==="counter"?h.step:void 0,x=h?.kind==="dodge";if(e.classList.toggle("dodging",x),l=_,!_.live)return;const{left:M,right:y}=_.live,b=u>1?"2":u>0?"1":"";Ce("countdown").hidden=!b,Ln("countNum",b);const E=M.focus>=100,C=_.left.stamina,w=_.left.hp===0||_.right.hp===0,S=M.stunned||!!M.attack||_.left.action==="dodge",P=S&&!M.followUp,F=C<1,R=C<xn.heavy,I=Ce("condition");if(I.hidden=!!b||w||!!v,!I.hidden){const J=x&&h.pressed?"已按闪避":M.broken?"破防":M.stunned?"硬直":M.followUp&&(E||C>=xn.light)?"可接招":M.attack?.phase==="recover"?"收招":M.attack?"出招":S?"闪避":M.guarding?"格挡中":M.counterTime>0&&C>=xn.light?"可反击":M.recovering?"回体中":R?"体力低":"就绪";Ln("energy","体力 "+Math.floor(C)),Ln("actionState",J),I.classList.toggle("low",R||M.stunned),I.classList.toggle("recovering",!!M.recovering)}const A=Ce("counterSteps");if(e.classList.toggle("drilling",!!v),A.hidden=!v||!!b,v){A.dataset.step!==v&&(A.dataset.step=v);const J=m.matches;Ln("counterHint",v==="approach"?"看红条，等盾牌亮起":v==="guard"?M.guarding?J?"继续按住 I，等飞扑落地":"继续按住盾牌":J?"按住 I 格挡，直到挡下飞扑":"按住盾牌，挡下飞扑":v==="release"?J?"挡住了！松开 I":"挡住了！松开盾牌":v==="light"?J?"按 J 轻击反击":"点发亮的拳头反击":"反击中")}!f&&E&&fe.play("bell",1.95,.61),f=E,Ce("special").classList.toggle("ready",E),Ce("special").setAttribute("aria-disabled",String(!E)),Ln("focusNum",E?"释放":Math.floor(M.focus)+"%"),Ce("focusMeter").style.setProperty("--charge",M.focus+"%");for(const J of["light","heavy","dodge","guard","special"]){const dt=J==="guard"?1:xn[J],vt=Math.ceil(dt-C),N=J==="guard"?S:P,Et=J==="guard"?v==="guard"||v==="release":J==="light"&&v==="light",O=Ce(J);O.classList.toggle("spent",v?!Et:x?h.pressed:N||vt>0||J==="dodge"&&M.dodgeCooldown>0),vt>0&&!N&&!v&&!w&&!(J==="dodge"&&M.dodgeCooldown)?O.dataset.short="差 "+vt:O.hasAttribute("data-short")&&delete O.dataset.short}Ce("guard").classList.toggle("braced",M.guarding),Ln("cooldown",!x&&M.dodgeCooldown>0?M.dodgeCooldown.toFixed(1):"");const U=y.attack,B=Ce("warning");B.hidden=U?.phase!=="windup"||!!b||w;const k=U?C-Mp(g.config.right.mass/g.config.left.mass,U.heavy,U.special)-1:C,H=k<0,X=Ce("dodgeWindow");let q=!1,$=!1,j=!1;if(!B.hidden&&U){const J=_.left.x-_.right.x,dt=_.left.z-_.right.z,vt=Math.sin(_.right.yaw),N=Math.cos(_.right.yaw),Et=J*vt+dt*N,O=Math.abs(J*N-dt*vt);q=Et>=0&&Et<=U.range+s+.15&&O<=U.width*.5+o+.06,B.classList.toggle("danger",q);const W=zm(g,_),z=!S&&!M.guarding&&!M.dodgeCooldown&&C>=xn.dodge&&!(x&&h.pressed);j=q&&z&&r!=="guided"&&!W.late,$=j&&W.now,j&&(X.style.left=(1-W.start/U.windTicks)*100+"%",X.style.right=100/U.windTicks+"%");const nt=v==="approach"?"准备格挡":v==="guard"?"按住格挡":_.left.action==="dodge"?"闪避中":S?"对手蓄力":F?"体力不足":$?m.matches?"现在闪避 L":"现在闪避":j?"准备闪避":x&&h.pressed?"已起闪":H?"小心破防":M.guarding?"格挡中":r==="guided"?"按住格挡":W.late?"即将命中":"快格挡";Ln("dangerText",U.name+" · "+(q?nt:"蓄力")),B.style.setProperty("--wind",U.progress*100+"%")}X.hidden=!j,B.classList.toggle("evadeNow",$),Ce("dodge").classList.toggle("coachKey",$),Ce("guard").classList.toggle("coachKey",v?v==="guard":r==="guided"&&q&&!M.guarding&&!S&&!H);const ct=g.events.at(-1),at=Ce("chain"),G=ct?.kind==="perfect"&&ct.from==="left"&&g.duration-ct.t<.76;at.hidden=!G&&M.combo<2,at.hidden||Ln("chain",G?ct.text.includes("闪避")?"完美闪避":"完美防御":M.combo+" 连击");const Y=!P&&M.combo>=2&&_.left.stamina>=xn.heavy&&!M.attack?.heavy,Q=M.counterTime>0&&!P;if(Ce("light").classList.toggle("opportunity",v?v==="light":Q&&!Y&&_.left.stamina>=xn.light&&!w),Ce("heavy").classList.toggle("opportunity",Y&&!w),v){Ln("comment","");return}const st=m.matches?"松开方向，闪避键亮起就按 L":"松开摇杆，闪避键亮起就点";if(x){Ln("comment",h.pressed?"已按闪避":g.events.length?"飞扑落地":m.matches?"只练首扑 · 亮起就按 L":"只练首扑 · 亮起就点闪避");return}if(performance.now()>i||M.stunned||w){const J=ct&&g.duration-ct.t<.85?ct.text:"";let dt="";!w&&M.stunned?dt=M.broken?"破防 · 暂不能格挡或出招":"硬直 · 暂不能格挡或出招":j?dt=st:q&&H&&!S?dt="松开格挡，后退回体":!w&&!S&&R&&!q?dt=M.guarding?"松开格挡回体 · 小心破防":F?"体力耗尽 · 松开格挡后退":C<xn.light?"后退回体 · 轻击需要 9 点":Q?"可轻击反击":"可轻击 · 格挡易破":!w&&!q&&!S&&!M.guarding&&r!=="guided"&&!g.events.length&&!M.dodgeCooldown&&C>=xn.dodge&&g.duration<1.5?dt=st:r&&!w&&(q?dt=M.guarding?k<xn.light?"挡下后松手回体":"挡下后松手，按轻击反击":F?"后退，松开格挡恢复体力":S?"观察红条，留意对手出招":r==="guided"?"蓄力慢放中 · 按住发亮的盾牌":U?.ticksLeft===1?"即将命中":"按住格挡，挡下后松手":P?dt=M.attack?.phase==="recover"?"收招中 · 暂不能格挡":"":E?dt="能量已满，靠近后点回旋重踢":_.left.stamina<xn.dodge?dt="向左后退，松开格挡恢复体力":Y?dt="连击成功！现在接重击":Q?dt="出现破绽！用轻击反击":M.combo===1?dt="再命中一次轻击，准备接重击":!J&&!M.attack&&(dt="向右靠近，连续轻击")),Ln("comment",b?r==="guided"?"红条出现时，按住格挡":st:dt||J||(M.guarding?"格挡中":M.stunned?"失去平衡":M.attack?.name??(g.duration<2.25&&!q?"轻击连打，接重击收招":"")))}}return Ce("livePause").onclick=t,{begin:d,draw:p,controls:c}}function Sp(n){const t=Sd(n);return`<div class="howto">
    <p>你控制左方。右移靠近，左移后退，上下绕到侧面。<span class="desktopHint">用 WASD 移动，P 暂停。</span></p>
    <div>${Xs("light")}<b>轻击 J</b><span>${t.light}起手，连续命中两次。</span></div>
    <div>${Xs("heavy")}<b>重击 K</b><span>${t.heavy}收招，接在连击后更强。</span></div>
    <div>${Xs("guard")}<b>格挡 I</b><span>按住减伤，体力耗尽会破防。</span></div>
    <div>${Xs("dodge")}<b>闪避 L</b><span>松开方向，闪避键亮起时点一下，自动侧闪。</span></div>
    <div>${Xs("special")}<b>绝招 U</b><span>命中或精准防御，蓄满释放${t.special}。</span></div>
    </div>`}const pf=["二连击","精准防御","释放绝招"];function Ep(n=[]){const t=Ve.get("drills",[]),e=pf.map((i,s)=>!!(t[s]||n[s]));return n.length&&Ve.put("drills",e),'<div class="drills" aria-label="本次会话的训练目标">'+pf.map((i,s)=>'<span class="'+(e[s]?"achieved":"")+'">'+(e[s]?"★":"☆")+" "+i+"</span>").join("")+"</div>"}function qm(n,t,e){let i=0;for(const d of n.frames)i=Math.max(i,d.live?.left.combo??0);const s=d=>n.events.filter(m=>m.from==="left"&&m.kind===d).length,o=s("perfect"),r=s("special"),[a,l]=i<2?["light","向右靠近，连续命中两次轻击。"]:o?r?["heavy","两次轻击命中后，趁重击键亮起收招。"]:["special","能量满格后，靠近对手释放绝招。"]:["dodge","闪避键亮起时侧闪，抓住破绽反击。"],c=e&&n.winner==="right"?`<button id="tryTraining">${Xs(a)}<span><strong>去练手 · 对战 30 kg 雄狮</strong><small>${l}</small></span></button>`:"";return'<div class="report"><span>最高连击 <b>'+i+"</b></span><span>精准防御 <b>"+o+"</b></span><span>绝招 <b>"+r+"</b></span></div>"+(t?Ep([i>=2,o>0,r>0]):c)}const _u=["#trial=rookie","#trial=beasts","#trial=legends"];function jm(n,t){if(!Number.isInteger(n)||!_u[n])throw new RangeError("未知挑战路线");const e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new TypeError("无效的游戏地址");return(e.hostname.endsWith(".chatgpt.site")?"https://jinchen.space/colosseum/":e.origin+e.pathname)+_u[n]}function Ym(n){const t=_u.indexOf(n);return t<0?void 0:t}function wp(n){return`<div class="trialInvite">
    <button type="button" id="inviteTrial" class="rankLink" aria-label="邀请好友挑战「${bc[n].name}」">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
        <path d="m9 10.5 6-4m-6 7 6 4"/>
      </svg>邀请好友挑战
    </button>
    <p id="inviteStatus" class="notes" role="status"></p>
    <textarea id="inviteText" aria-label="挑战邀请和链接" readonly hidden rows="4"></textarea>
  </div>`}function Tp(n){const t=document.getElementById("inviteTrial"),e=document.getElementById("inviteText"),i=document.getElementById("inviteStatus"),s=bc[n],o="斗兽场 · "+s.name,r=s.stages.map(([c])=>Ge(c)).join("、"),a=`来斗兽场挑战「${s.name}」！操控${Ge(s.hero)}迎战${r}，你能连过三关吗？`,l=jm(n,location.href);e.value=a+`
`+l,e.onclick=()=>e.select(),t.onclick=async()=>{t.disabled=!0,e.hidden=!0,i.textContent="";try{if(typeof navigator.share=="function")try{await navigator.share({title:o,text:a,url:l}),i.textContent="已分享挑战邀请。";return}catch(c){if(c&&typeof c=="object"&&"name"in c&&c.name==="AbortError")return}try{await navigator.clipboard.writeText(e.value),i.textContent="已复制邀请和链接，发给好友一起闯关吧。"}catch{i.textContent="请手动复制下方邀请和链接。",e.hidden=!1,e.focus(),e.select()}}finally{t.disabled=!1}}}const Xn=n=>document.getElementById(n),ss=n=>Xn(n),Ya=()=>Xn("dialog"),mf=(n,t)=>`<div class="planSet" data-side="${n}">${Mm.map(e=>`<button data-plan="${e}" aria-pressed="${e===t}">${ne(hi[e].icon)}${hi[e].name}</button>`).join("")}</div><p class="tip" id="tip-${n}">${hi[t].tip}</p>`;function gf(n){Ya().querySelectorAll("[data-plan]").forEach(t=>t.onclick=()=>{const e=t.parentElement,i=e.dataset.side,s=t.dataset.plan;e.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed",String(t===o))),Xn("tip-"+i).textContent=hi[s].tip,n(i,s)})}function _f(n,t,e,i,s){const o=Ve.get("wins",[0,0,0]);let r;function a(){const p=n.venue??"sunset";Xn("venue").innerHTML=ne(Zs[p].icon)+Zs[p].name+ne("chevron-right"),Xn("venue").setAttribute("aria-label",Zs[p].name+"，切换场地"),Xn("planDot").hidden=ke.every(g=>Si(n,g)==="adaptive"),i()}function l(){n.venue=Tl[(Tl.indexOf(n.venue??"sunset")+1)%Tl.length],a(),e()}function c(){const p=structuredClone(n),g=p.tactics={left:Si(n,"left"),right:Si(n,"right")},_=v=>`<h3 class="planTitle"><img src="${ai(n[v].kind,n[v].profile)}" alt="">${Vo(v)} · ${Ge(n[v].kind)}<small>${n[v].mass} kg</small></h3>${mf(v,g[v])}`;t("对战战术",'<p class="notes">亲自上场时，你控制左方，右方按选定战术行动。均势试算以自动对决为准。</p>'+ke.map(_).join("")+(oe(n.right.kind)?'<p class="notes">把右方换成猛兽，即可试算双方实力接近时的体重。</p>':`<button id="balance" class="ghost">${ne("scale")}寻找均势体重</button><p id="estimate" class="notes">固定左方体重和双方战术，通过多场模拟试算右方体重。</p>`)+'<button class="primary" id="savePlan">应用战术</button>');let u=0;const h=()=>{u++,p.right.mass=n.right.mass,Xn("balance")&&(ss("balance").disabled=!1,Xn("estimate").textContent="战术已调整，可重新试算。",Xn("savePlan").textContent="应用战术")};gf((v,x)=>{g[v]=x,h()}),Xn("balance")&&(ss("balance").onclick=async()=>{const v=++u,x=Xn("estimate"),M=()=>u===v&&Ya().open&&x===Xn("estimate");ss("balance").disabled=!0,x.textContent="正在模拟对决…";const y=await vm(p,M,S=>{M()&&(x.textContent="正在模拟对决… "+S+"%")});if(!y||!M())return;const{kg:b,wins:E,draws:C,rate:w}=y;p.right.mass=b,x.textContent=`右方 ${b} kg，另测 120 场，左胜 ${E}、右胜 ${120-E-C}、平局 ${C}。${Math.abs(w-.5)>.15?"在可选范围内仍有明显差距。":"仅供游戏内比较。"}`,Xn("savePlan").textContent="应用战术和体重"}),ss("savePlan").onclick=()=>{n.tactics=g,n.right.mass=n.right.profile.weight=p.right.mass,Ya().close(),a(),e()}}function d(){t("三关挑战赛",'<p class="notes">选择一条路线，用固定阵容连续闯三关。战胜对手即可解锁下一关，失利后可换战术重试。</p>'+bc.map((p,g)=>`<button class="series" data-league="${g}"><img src="${ai(p.hero,{...n.left.profile,appearance:ca("left")})}" alt=""><span><strong>${p.name}</strong><small>${Ge(p.hero)}出战 · ${o[g]===3?"已通关":o[g]+" / 3"}</small></span><span class="rivals">${p.stages.map(([_],u)=>`<img class="${u<o[g]?"won":""}" src="${ai(_)}" alt="${Ge(_)}">`).join("")}</span>${ne("chevron-right")}</button>`).join("")+'<p class="notes">闯关进度保留在本次会话中，自由对决的配置会保留。</p>'),Ya().querySelectorAll(".series").forEach(p=>p.onclick=()=>{const g=Number(p.dataset.league);m({league:g,stage:Math.min(o[g],2),tactic:Si(n,"left")})})}function m(p,g=!1){const{league:_,stage:u,tactic:h}=p,v=bc[_],x=jd(p,bd());x.left.kind==="human"&&(x.left.profile.appearance=ca("left"));const M=y=>`<span><img src="${ai(x[y].kind,x[y].profile)}" alt=""><b>${Ge(x[y].kind)}</b><small>${x[y].mass} kg</small></span>`;t(v.name,`${g?'<p class="challengeInvite">好友邀你闯三关 · 从第一关开始</p>':""}<div class="planSet stages">${v.stages.map((y,b)=>`<button data-stage="${b}" aria-pressed="${b===u}" ${b>o[_]?"disabled":""}>${b<o[_]?"✓ ":""}第 ${b+1} 关</button>`).join("")}</div>
      <div class="duelCard">${M("left")}<b>VS</b>${M("right")}</div>
      <p class="arenaName">${Zs[x.venue].name} · 对手战术「${hi[x.tactics.right].name}」</p>
      <h3 class="planTitle">自动对决战术</h3>${mf("left",h)}
      <div class="trialActions"><button class="primary" id="trialPlay">${ne("gamepad-2")}亲自上场</button><button class="ghost" id="trialStart">自动挑战</button></div>
      <div class="trialLinks"><button id="backSeries">返回挑战列表</button>${wp(_)}</div>`),Tp(_),gf((y,b)=>p.tactic=b),Ya().querySelectorAll("[data-stage]").forEach(y=>y.onclick=()=>m({...p,stage:Number(y.dataset.stage)})),ss("backSeries").onclick=d;for(const y of["trialPlay","trialStart"])ss(y).onclick=()=>{r={...p};const b=jd(p,x.seed);y==="trialPlay"&&(b.live=!0),s(b)}}function f(p){if(!r)return;const{league:g,stage:_}=r,u=p.winner==="left";return u&&(o[g]=Math.max(o[g],_+1),Ve.put("wins",o)),{title:u?_===2?"挑战赛通关":"第 "+(_+1)+" 关获胜":p.winner==="draw"?"本关战平":"挑战未通过",next:u?_===2?"返回挑战列表":"挑战下一关":p.config.live?"再次备战":"调整战术再战",action:()=>{u&&_===2?d():m({...r,stage:u?_+1:_})}}}return ss("venue").onclick=l,ss("challenge").onclick=d,ss("strategy").onclick=c,a(),{finished:f,invitation:p=>m({league:p,stage:0,tactic:Si(n,"left")},!0),clear:()=>{r=void 0},get entry(){return r}}}const Go={guided:{name:"慢练",mass:30,tip:"雄狮蓄力时放慢到 ⅓ 速。红条出现就按住格挡，挡下后松手，轻击反击。"},normal:{name:"常速",mass:30,tip:"同一只雄狮，恢复正常速度。松开方向，闪避键亮起就点，再找机会反击。"},advanced:{name:"进阶",mass:50,tip:"雄狮更重，受到的伤害更高。连续命中两次轻击，接重击收招。"}},Zm=Object.keys(Go);function Km(n,t){return n==="guided"&&t.live?.right.attack?.phase==="windup"?3/60:1/60}const Mh=n=>document.getElementById(n),xf=(n,t,e)=>Math.max(t,Math.min(e,n));function Jm(n,t){const e=Mh("bout"),i=Mh("comment"),s=p=>Mh("impact-"+p),o=n.config.live===!0,r=Array.from(document.querySelectorAll("#bars>div")),a=n.config.spirits?"山海斗兽 · 第 "+(n.config.spirits.length+1)+" 战":t?"挑战赛 · 第 "+(t.stage+1)+" 关":Zs[n.config.venue??"sunset"].name;e.textContent=a;for(const p of ke)s(p).hidden=!0;const l=n.events.find(p=>p.kind==="finish");let c="";const d=n.events.flatMap(p=>{const g=p.kind==="hit"?p.from:dn(p.from),_=n.frames[Math.min(n.frames.length-1,Math.round(p.t*60))][g],u=["kick","punch","pounce","swipe","charge"].includes(_.action);return(p.kind==="hit"||p.kind==="block"||p.kind==="dodge")&&u?[{t:p.t-.24,side:g}]:[]});function m(p,g){if(o&&!l){const _=n.frames.at(-1),u=ke.find(v=>_.live?.[v].attack?.phase==="windup"),h=u?_.live?.[u].attack?.name+u:"";u&&h!==c&&fe.play("swish",_.live?.[u].attack?.heavy?.83:1.4,.76,u==="left"?-.27:.27),c=h}for(const _ of d)_.t>p&&_.t<=g&&fe.play("swish",1.22-Math.min(.47,n.config[_.side].mass/540),.65,_.side==="left"?-.26:.26);for(const _ of n.events)if(_.t>p&&_.t<=g){if(_.kind==="hit"||_.kind==="block"){const u=_.kind==="block"?dn(_.from):_.from,h=n.config[u],v=oe(h.kind)?1.11:Math.max(.71,1.22-Math.sqrt(h.mass)/44),x=_.kind==="block"?"guard":_.damage>29?"slam":"punch";fe.play(x,v,_.kind==="block"?.6:Math.min(1.12,.57+_.damage/57),u==="left"?.28:-.28),(_.counter||_.damage>31)&&fe.play("impact",v*.8,.47)}_.kind==="perfect"&&fe.play("bell",2.1,.67),_.kind==="special"&&fe.play("roar",1.54,.59),_.kind==="break"&&fe.play("guard",.69,1.12),_.kind==="fire"&&fe.play("roar",1.52,.55),_.kind==="fall"&&fe.play("cheer",1,.82),_.kind==="dodge"&&fe.play("swish",1.44,.85)}for(const _ of n.events)_.kind==="fall"&&_.t+.4>p&&_.t+.4<=g&&fe.play("slam",.74,.79)}function f(p,g,_,u){const h=o?g.left.hp<=0||g.right.hp<=0:!!l&&p>l.t-.04&&n.winner!=="draw",v=p<1.16&&(!o||_);e.hidden=!(v||h),e.hidden||(e.dataset.ending=String(h),e.textContent=h?"决胜一击":_?"对战回放":a);const x=n.events.filter(y=>y.t<=p&&p-y.t<1.15).at(-1),M=v?(o?"亲自上场":hi[Si(n.config,"left")].name)+"  VS  "+hi[Si(n.config,"right")].name:x?.text??"";(!o||_)&&i.textContent!==M&&(i.textContent=M);for(let y=0;y<2;y++){const b=ke[y],E=s(b);let C;for(let I=n.events.length-1;I>=0;I--){const A=n.events[I];if(p-A.t>.71)break;if(!(A.t>p||!["hit","block","dodge","perfect","break"].includes(A.kind))&&(A.kind==="hit"?dn(A.from):A.from)===b){C=A;break}}if(r[y].classList.toggle("tired",g[b].stamina<22),r[y].classList.toggle("hurt",!!C&&C.damage>0&&p-C.t<.24),E.hidden=!C,!C)continue;const[w,S]=u(b),P=(p-C.t)/.71,F=C.kind==="perfect"?"perfect":C.kind==="break"?"break":C.kind==="dodge"?"evade":C.kind==="block"?"block":C.counter?"counter":C.damage>26?"critical":"hit";E.dataset.type=F;const R=F==="perfect"?"精准！":F==="break"?"破防！":F==="evade"?"闪避":(F==="block"?"格挡 ":F==="counter"?"反击 ":F==="critical"?"重击 ":"")+"−"+C.damage;E.textContent!==R&&(E.textContent=R),E.style.left=xf(w,56,innerWidth-56)+"px",E.style.top=xf(S-8-30*P,innerHeight<490?81:113,innerHeight*.7)+"px",E.style.opacity=String(Math.min(1,3.6*(1-P))),E.style.transform="translate(-50%,-100%) scale("+(1+.21*Math.sin(Math.min(1,P*3)*Math.PI))+")"}}return{draw:f,play:m}}const Ap={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Rp=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=Rp(s);i.appendChild(o)}),i},Qm=(n,t={})=>{const i={...Ap,...t};return Rp(["svg",i,n])};const t1=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),e1=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",n1=n=>n.flatMap(e1).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),i1=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),Mf=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const o=i1(s),r=e[o];if(!r)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=t1(n),l={...Ap,"data-lucide":s,...i,...a},c=n1(["lucide",`lucide-${s}`,a,i]);c&&Object.assign(l,{class:c});const d=Qm(r,l);return n.parentNode?.replaceChild(d,n)};const s1=[["path",{d:"m9 18 6-6-6-6"}]];const bf=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const o1=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const r1=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];const a1=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];const c1=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];const vf=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const l1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const h1=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const u1=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];const d1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];const f1=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const yf=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];const p1=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const m1=[["path",{d:"M5 12h14"}]];const g1=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const _1=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const x1=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Sf=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];const M1=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const b1=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const v1=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Ef=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const y1=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]];const S1=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const E1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const w1=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const T1=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const A1=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const R1=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];const C1=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];const P1=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];const D1=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];const L1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const wf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const I1=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];const U1=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const k1=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(o=>Mf(o,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const o=i.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(r=>Mf(r,{nameAttr:"icon-name",icons:n,attrs:e})))}};const Ed="180",Zr={ROTATE:0,DOLLY:1,PAN:2},Xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},N1=0,Tf=1,F1=2,wd=1,O1=2,fs=3,oo=0,zn=1,Ei=2,Qs=0,Yo=1,yc=2,Af=3,Rf=4,z1=5,No=100,B1=101,H1=102,V1=103,G1=104,W1=200,$1=201,X1=202,q1=203,xu=204,Mu=205,j1=206,Y1=207,Z1=208,K1=209,J1=210,Q1=211,tg=212,eg=213,ng=214,bu=0,vu=1,yu=2,la=3,Su=4,Eu=5,wu=6,Tu=7,Td=0,ig=1,sg=2,to=0,og=1,rg=2,ag=3,cg=4,lg=5,hg=6,ug=7,Cp=300,ha=301,ua=302,Au=303,Ru=304,dh=306,Cu=1e3,Wo=1001,Pu=1002,Rn=1003,dg=1004,Za=1005,Ri=1006,bh=1007,$o=1008,ns=1009,Pp=1010,Dp=1011,Sc=1012,Ad=1013,Qo=1014,Ji=1015,Ic=1016,Rd=1017,Cd=1018,Ec=1020,Lp=35902,Ip=35899,Up=1021,kp=1022,Ci=1023,wc=1026,Tc=1027,Pd=1028,Dd=1029,Np=1030,Ld=1031,Id=1033,Cl=33776,Pl=33777,Dl=33778,Ll=33779,Du=35840,Lu=35841,Iu=35842,Uu=35843,ku=36196,Nu=37492,Fu=37496,Ou=37808,zu=37809,Bu=37810,Hu=37811,Vu=37812,Gu=37813,Wu=37814,$u=37815,Xu=37816,qu=37817,ju=37818,Yu=37819,Zu=37820,Ku=37821,Ju=36492,Qu=36494,td=36495,ed=36283,nd=36284,id=36285,sd=36286,fg=3200,pg=3201,Fp=0,mg=1,qs="",Sn="srgb",da="srgb-linear",Wl="linear",ge="srgb",mr=7680,Cf=519,gg=512,_g=513,xg=514,Op=515,Mg=516,bg=517,vg=518,yg=519,od=35044,$l=35048,Pf="300 es",Qi=2e3,Xl=2001;class ir{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Df=1234567;const oc=Math.PI/180,Ac=180/Math.PI;function Ss(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Ud(n,t){return(n%t+t)%t}function Sg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Eg(n,t,e){return n!==t?(e-n)/(t-n):0}function rc(n,t,e){return(1-e)*n+e*t}function wg(n,t,e,i){return rc(n,t,1-Math.exp(-e*i))}function Tg(n,t=1){return t-Math.abs(Ud(n,t*2)-t)}function Ag(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Rg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Cg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pg(n,t){return n+Math.random()*(t-n)}function Dg(n){return n*(.5-Math.random())}function Lg(n){n!==void 0&&(Df=n);let t=Df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ig(n){return n*oc}function Ug(n){return n*Ac}function kg(n){return(n&n-1)===0&&n!==0}function Ng(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Og(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),d=r((t+i)/2),m=o((t-i)/2),f=r((t-i)/2),p=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*d,l*m,l*f,a*c);break;case"YZY":n.set(l*f,a*d,l*m,a*c);break;case"ZXZ":n.set(l*m,l*f,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const De={DEG2RAD:oc,RAD2DEG:Ac,generateUUID:Ss,clamp:ee,euclideanModulo:Ud,mapLinear:Sg,inverseLerp:Eg,lerp:rc,damp:wg,pingpong:Tg,smoothstep:Ag,smootherstep:Rg,randInt:Cg,randFloat:Pg,randFloatSpread:Dg,seededRandom:Lg,degToRad:Ig,radToDeg:Ug,isPowerOfTwo:kg,ceilPowerOfTwo:Ng,floorPowerOfTwo:Fg,setQuaternionFromProperEuler:Og,normalize:de,denormalize:wi};class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],m=i[s+3];const f=o[r+0],p=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(m!==_||l!==f||c!==p||d!==g){let u=1-a;const h=l*f+c*p+d*g+m*_,v=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const y=Math.sqrt(x),b=Math.atan2(y,h*v);u=Math.sin(u*b)/y,a=Math.sin(a*b)/y}const M=a*v;if(l=l*u+f*M,c=c*u+p*M,d=d*u+g*M,m=m*u+_*M,u===1-a){const y=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=y,c*=y,d*=y,m*=y}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],m=o[r],f=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+d*m+l*p-c*f,t[e+1]=l*g+d*f+c*m-a*p,t[e+2]=c*g+d*p+a*f-l*m,t[e+3]=d*g-a*m-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),m=a(o/2),f=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=f*d*m+c*p*g,this._y=c*p*m-f*d*g,this._z=c*d*g+f*p*m,this._w=c*d*m-f*p*g;break;case"YXZ":this._x=f*d*m+c*p*g,this._y=c*p*m-f*d*g,this._z=c*d*g-f*p*m,this._w=c*d*m+f*p*g;break;case"ZXY":this._x=f*d*m-c*p*g,this._y=c*p*m+f*d*g,this._z=c*d*g+f*p*m,this._w=c*d*m-f*p*g;break;case"ZYX":this._x=f*d*m-c*p*g,this._y=c*p*m+f*d*g,this._z=c*d*g-f*p*m,this._w=c*d*m+f*p*g;break;case"YZX":this._x=f*d*m+c*p*g,this._y=c*p*m+f*d*g,this._z=c*d*g-f*p*m,this._w=c*d*m-f*p*g;break;case"XZY":this._x=f*d*m-c*p*g,this._y=c*p*m-f*d*g,this._z=c*d*g+f*p*m,this._w=c*d*m+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],m=e[10],f=i+a+m;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>m){const p=2*Math.sqrt(1+i-a-m);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>m){const p=2*Math.sqrt(1+a-i-m);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+m-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),m=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=r*m+this._w*f,this._x=i*m+this._x*f,this._y=s*m+this._y*f,this._z=o*m+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(t=0,e=0,i=0){ot.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),m=2*(o*i-r*e);return this.x=e+l*c+r*m-a*d,this.y=i+l*d+a*c-o*m,this.z=s+l*m+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vh=new ot,Lf=new tr;class Jt{constructor(t,e,i,s,o,r,a,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],m=i[7],f=i[2],p=i[5],g=i[8],_=s[0],u=s[3],h=s[6],v=s[1],x=s[4],M=s[7],y=s[2],b=s[5],E=s[8];return o[0]=r*_+a*v+l*y,o[3]=r*u+a*x+l*b,o[6]=r*h+a*M+l*E,o[1]=c*_+d*v+m*y,o[4]=c*u+d*x+m*b,o[7]=c*h+d*M+m*E,o[2]=f*_+p*v+g*y,o[5]=f*u+p*x+g*b,o[8]=f*h+p*M+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],m=d*r-a*c,f=a*l-d*o,p=c*o-r*l,g=e*m+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=m*_,t[1]=(s*c-d*i)*_,t[2]=(a*i-s*r)*_,t[3]=f*_,t[4]=(d*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yh.makeScale(t,e)),this}rotate(t){return this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yh=new Jt;function zp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ql(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zg(){const n=ql("canvas");return n.style.display="block",n}const If={};function Rc(n){n in If||(If[n]=!0,console.warn(n))}function Bg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Uf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hg(){const n={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ge&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?Wl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Rc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Rc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[da]:{primaries:t,whitePoint:i,transfer:Wl,toXYZ:Uf,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Uf,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}const he=Hg();function Es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gr;class Vg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=ql("canvas")),gr.width=t.width,gr.height=t.height;const s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ql("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Es(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Es(e[i]/255)*255):e[i]=Es(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gg=0;class kd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Sh(s[r].image)):o.push(Sh(s[r]))}else o=Sh(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wg=0;const Eh=new ot;class Ze extends ir{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,i=Wo,s=Wo,o=Ri,r=$o,a=Ci,l=ns,c=Ze.DEFAULT_ANISOTROPY,d=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ss(),this.name="",this.source=new kd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cu:t.x=t.x-Math.floor(t.x);break;case Wo:t.x=t.x<0?0:1;break;case Pu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cu:t.y=t.y-Math.floor(t.y);break;case Wo:t.y=t.y<0?0:1;break;case Pu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Cp;Ze.DEFAULT_ANISOTROPY=1;class Oe{constructor(t=0,e=0,i=0,s=1){Oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],m=l[8],f=l[1],p=l[5],g=l[9],_=l[2],u=l[6],h=l[10];if(Math.abs(d-f)<.01&&Math.abs(m-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(p+1)/2,y=(h+1)/2,b=(d+f)/4,E=(m+_)/4,C=(g+u)/4;return x>M&&x>y?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=b/i,o=E/i):M>y?M<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),i=b/s,o=C/s):y<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(y),i=E/o,s=C/o),this.set(i,s,o,e),this}let v=Math.sqrt((u-g)*(u-g)+(m-_)*(m-_)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(u-g)/v,this.y=(m-_)/v,this.z=(f-d)/v,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $g extends ir{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);const s={width:t,height:e,depth:i.depth},o=new Ze(s);this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new kd(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends $g{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Bp extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Wo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xg extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Wo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lo{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,fi):fi.fromBufferAttribute(o,r),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gc.copy(i.boundingBox)),Gc.applyMatrix4(t.matrixWorld),this.union(Gc)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),Wc.subVectors(this.max,wa),_r.subVectors(t.a,wa),xr.subVectors(t.b,wa),Mr.subVectors(t.c,wa),Ts.subVectors(xr,_r),As.subVectors(Mr,xr),po.subVectors(_r,Mr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-po.z,po.y,Ts.z,0,-Ts.x,As.z,0,-As.x,po.z,0,-po.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-po.y,po.x,0];return!wh(e,_r,xr,Mr,Wc)||(e=[1,0,0,0,1,0,0,0,1],!wh(e,_r,xr,Mr,Wc))?!1:($c.crossVectors(Ts,As),e=[$c.x,$c.y,$c.z],wh(e,_r,xr,Mr,Wc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const os=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],fi=new ot,Gc=new lo,_r=new ot,xr=new ot,Mr=new ot,Ts=new ot,As=new ot,po=new ot,wa=new ot,Wc=new ot,$c=new ot,mo=new ot;function wh(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){mo.fromArray(n,o);const a=s.x*Math.abs(mo.x)+s.y*Math.abs(mo.y)+s.z*Math.abs(mo.z),l=t.dot(mo),c=e.dot(mo),d=i.dot(mo);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const qg=new lo,Ta=new ot,Th=new ot;class Ma{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):qg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);const e=Ta.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(Th)),this.expandByPoint(Ta.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const rs=new ot,Ah=new ot,Xc=new ot,Rs=new ot,Rh=new ot,qc=new ot,Ch=new ot;class Nd{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ah.copy(t).add(e).multiplyScalar(.5),Xc.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(Ah);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Xc),a=Rs.dot(this.direction),l=-Rs.dot(Xc),c=Rs.lengthSq(),d=Math.abs(1-r*r);let m,f,p,g;if(d>0)if(m=r*l-a,f=r*a-l,g=o*d,m>=0)if(f>=-g)if(f<=g){const _=1/d;m*=_,f*=_,p=m*(m+r*f+2*a)+f*(r*m+f+2*l)+c}else f=o,m=Math.max(0,-(r*f+a)),p=-m*m+f*(f+2*l)+c;else f=-o,m=Math.max(0,-(r*f+a)),p=-m*m+f*(f+2*l)+c;else f<=-g?(m=Math.max(0,-(-r*o+a)),f=m>0?-o:Math.min(Math.max(-o,-l),o),p=-m*m+f*(f+2*l)+c):f<=g?(m=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+c):(m=Math.max(0,-(r*o+a)),f=m>0?o:Math.min(Math.max(-o,-l),o),p=-m*m+f*(f+2*l)+c);else f=r>0?-o:o,m=Math.max(0,-(r*f+a)),p=-m*m+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ah).addScaledVector(Xc,f),p}intersectSphere(t,e){rs.subVectors(t.center,this.origin);const i=rs.dot(this.direction),s=rs.dot(rs)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(o=(t.min.y-f.y)*d,r=(t.max.y-f.y)*d):(o=(t.max.y-f.y)*d,r=(t.min.y-f.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),m>=0?(a=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,i,s,o){Rh.subVectors(e,t),qc.subVectors(i,t),Ch.crossVectors(Rh,qc);let r=this.direction.dot(Ch),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Rs.subVectors(this.origin,t);const l=a*this.direction.dot(qc.crossVectors(Rs,qc));if(l<0)return null;const c=a*this.direction.dot(Rh.cross(Rs));if(c<0||l+c>r)return null;const d=-a*Rs.dot(Ch);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,s,o,r,a,l,c,d,m,f,p,g,_,u){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,m,f,p,g,_,u)}set(t,e,i,s,o,r,a,l,c,d,m,f,p,g,_,u){const h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=m,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),o=1/br.setFromMatrixColumn(t,1).length(),r=1/br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),m=Math.sin(o);if(t.order==="XYZ"){const f=r*d,p=r*m,g=a*d,_=a*m;e[0]=l*d,e[4]=-l*m,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*d,p=l*m,g=c*d,_=c*m;e[0]=f+_*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*m,e[5]=r*d,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*d,p=l*m,g=c*d,_=c*m;e[0]=f-_*a,e[4]=-r*m,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*d,e[9]=_-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*d,p=r*m,g=a*d,_=a*m;e[0]=l*d,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*m,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-f*m,e[8]=g*m+p,e[1]=m,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*m+g,e[10]=f-_*m}else if(t.order==="XZY"){const f=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-m,e[8]=c*d,e[1]=f*m+_,e[5]=r*d,e[9]=p*m-g,e[2]=g*m-p,e[6]=a*d,e[10]=_*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jg,t,Yg)}lookAt(t,e,i){const s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Cs.crossVectors(i,Vn),Cs.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Cs.crossVectors(i,Vn)),Cs.normalize(),jc.crossVectors(Vn,Cs),s[0]=Cs.x,s[4]=jc.x,s[8]=Vn.x,s[1]=Cs.y,s[5]=jc.y,s[9]=Vn.y,s[2]=Cs.z,s[6]=jc.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],m=i[5],f=i[9],p=i[13],g=i[2],_=i[6],u=i[10],h=i[14],v=i[3],x=i[7],M=i[11],y=i[15],b=s[0],E=s[4],C=s[8],w=s[12],S=s[1],P=s[5],F=s[9],R=s[13],I=s[2],A=s[6],U=s[10],B=s[14],k=s[3],H=s[7],X=s[11],q=s[15];return o[0]=r*b+a*S+l*I+c*k,o[4]=r*E+a*P+l*A+c*H,o[8]=r*C+a*F+l*U+c*X,o[12]=r*w+a*R+l*B+c*q,o[1]=d*b+m*S+f*I+p*k,o[5]=d*E+m*P+f*A+p*H,o[9]=d*C+m*F+f*U+p*X,o[13]=d*w+m*R+f*B+p*q,o[2]=g*b+_*S+u*I+h*k,o[6]=g*E+_*P+u*A+h*H,o[10]=g*C+_*F+u*U+h*X,o[14]=g*w+_*R+u*B+h*q,o[3]=v*b+x*S+M*I+y*k,o[7]=v*E+x*P+M*A+y*H,o[11]=v*C+x*F+M*U+y*X,o[15]=v*w+x*R+M*B+y*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],m=t[6],f=t[10],p=t[14],g=t[3],_=t[7],u=t[11],h=t[15];return g*(+o*l*m-s*c*m-o*a*f+i*c*f+s*a*p-i*l*p)+_*(+e*l*p-e*c*f+o*r*f-s*r*p+s*c*d-o*l*d)+u*(+e*c*m-e*a*p-o*r*m+i*r*p+o*a*d-i*c*d)+h*(-s*a*d-e*l*m+e*a*f+s*r*m-i*r*f+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],m=t[9],f=t[10],p=t[11],g=t[12],_=t[13],u=t[14],h=t[15],v=m*u*c-_*f*c+_*l*p-a*u*p-m*l*h+a*f*h,x=g*f*c-d*u*c-g*l*p+r*u*p+d*l*h-r*f*h,M=d*_*c-g*m*c+g*a*p-r*_*p-d*a*h+r*m*h,y=g*m*l-d*_*l-g*a*f+r*_*f+d*a*u-r*m*u,b=e*v+i*x+s*M+o*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=v*E,t[1]=(_*f*o-m*u*o-_*s*p+i*u*p+m*s*h-i*f*h)*E,t[2]=(a*u*o-_*l*o+_*s*c-i*u*c-a*s*h+i*l*h)*E,t[3]=(m*l*o-a*f*o-m*s*c+i*f*c+a*s*p-i*l*p)*E,t[4]=x*E,t[5]=(d*u*o-g*f*o+g*s*p-e*u*p-d*s*h+e*f*h)*E,t[6]=(g*l*o-r*u*o-g*s*c+e*u*c+r*s*h-e*l*h)*E,t[7]=(r*f*o-d*l*o+d*s*c-e*f*c-r*s*p+e*l*p)*E,t[8]=M*E,t[9]=(g*m*o-d*_*o-g*i*p+e*_*p+d*i*h-e*m*h)*E,t[10]=(r*_*o-g*a*o+g*i*c-e*_*c-r*i*h+e*a*h)*E,t[11]=(d*a*o-r*m*o-d*i*c+e*m*c+r*i*p-e*a*p)*E,t[12]=y*E,t[13]=(d*_*s-g*m*s+g*i*f-e*_*f-d*i*u+e*m*u)*E,t[14]=(g*a*s-r*_*s-g*i*l+e*_*l+r*i*u-e*a*u)*E,t[15]=(r*m*s-d*a*s+d*i*l-e*m*l-r*i*f+e*a*f)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,m=a+a,f=o*c,p=o*d,g=o*m,_=r*d,u=r*m,h=a*m,v=l*c,x=l*d,M=l*m,y=i.x,b=i.y,E=i.z;return s[0]=(1-(_+h))*y,s[1]=(p+M)*y,s[2]=(g-x)*y,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(f+h))*b,s[6]=(u+v)*b,s[7]=0,s[8]=(g+x)*E,s[9]=(u-v)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=br.set(s[0],s[1],s[2]).length();const r=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);const c=1/o,d=1/r,m=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=d,pi.elements[5]*=d,pi.elements[6]*=d,pi.elements[8]*=m,pi.elements[9]*=m,pi.elements[10]*=m,e.setFromRotationMatrix(pi),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=Qi,l=!1){const c=this.elements,d=2*o/(e-t),m=2*o/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let g,_;if(l)g=o/(r-o),_=r*o/(r-o);else if(a===Qi)g=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Xl)g=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Qi,l=!1){const c=this.elements,d=2/(e-t),m=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,_;if(l)g=1/(r-o),_=r/(r-o);else if(a===Qi)g=-2/(r-o),_=-(r+o)/(r-o);else if(a===Xl)g=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const br=new ot,pi=new Ee,jg=new ot(0,0,0),Yg=new ot(1,1,1),Cs=new ot,jc=new ot,Vn=new ot,Nf=new Ee,Ff=new tr;class is{constructor(t=0,e=0,i=0,s=is.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],m=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class Hp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zg=0;const Of=new ot,vr=new tr,as=new Ee,Yc=new ot,Aa=new ot,Kg=new ot,Jg=new tr,zf=new ot(1,0,0),Bf=new ot(0,1,0),Hf=new ot(0,0,1),Vf={type:"added"},Qg={type:"removed"},yr={type:"childadded",child:null},Ph={type:"childremoved",child:null};class ze extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new ot,e=new is,i=new tr,s=new ot(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Jt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return Of.copy(t).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yc.copy(t):Yc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Aa,Yc,this.up):as.lookAt(Yc,Aa,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(as),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qg),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,Kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const m=l[c];o(t.shapes,m)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),m=r(t.shapes),f=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new ot(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new ot,cs=new ot,Dh=new ot,ls=new ot,Sr=new ot,Er=new ot,Gf=new ot,Lh=new ot,Ih=new ot,Uh=new ot,kh=new Oe,Nh=new Oe,Fh=new Oe;class ri{constructor(t=new ot,e=new ot,i=new ot){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){mi.subVectors(s,e),cs.subVectors(i,e),Dh.subVectors(t,e);const r=mi.dot(mi),a=mi.dot(cs),l=mi.dot(Dh),c=cs.dot(cs),d=cs.dot(Dh),m=r*c-a*a;if(m===0)return o.set(0,0,0),null;const f=1/m,p=(c*l-a*d)*f,g=(r*d-a*l)*f;return o.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ls.x),l.addScaledVector(r,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return kh.setScalar(0),Nh.setScalar(0),Fh.setScalar(0),kh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,i),Fh.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(kh,o.x),r.addScaledVector(Nh,o.y),r.addScaledVector(Fh,o.z),r}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),cs.subVectors(t,e),mi.cross(cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),mi.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return ri.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Sr.subVectors(s,i),Er.subVectors(o,i),Lh.subVectors(t,i);const l=Sr.dot(Lh),c=Er.dot(Lh);if(l<=0&&c<=0)return e.copy(i);Ih.subVectors(t,s);const d=Sr.dot(Ih),m=Er.dot(Ih);if(d>=0&&m<=d)return e.copy(s);const f=l*m-d*c;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(Sr,r);Uh.subVectors(t,o);const p=Sr.dot(Uh),g=Er.dot(Uh);if(g>=0&&p<=g)return e.copy(o);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Er,a);const u=d*g-p*m;if(u<=0&&m-d>=0&&p-g>=0)return Gf.subVectors(o,s),a=(m-d)/(m-d+(p-g)),e.copy(s).addScaledVector(Gf,a);const h=1/(u+_+f);return r=_*h,a=f*h,e.copy(i).addScaledVector(Sr,r).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function Oh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Ud(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Oh(r,o,t+1/3),this.g=Oh(r,o,t),this.b=Oh(r,o,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){const i=Vp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return he.workingToColorSpace(an.copy(this),t),Math.round(ee(an.r*255,0,255))*65536+Math.round(ee(an.g*255,0,255))*256+Math.round(ee(an.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(an.copy(this),e);const i=an.r,s=an.g,o=an.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const m=r-a;switch(c=d<=.5?m/(r+a):m/(2-r-a),r){case i:l=(s-o)/m+(s<o?6:0);break;case s:l=(o-i)/m+2;break;case o:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Sn){he.workingToColorSpace(an.copy(this),t);const e=an.r,i=an.g,s=an.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(Zc);const i=rc(Ps.h,Zc.h,e),s=rc(Ps.s,Zc.s,e),o=rc(Ps.l,Zc.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new jt;jt.NAMES=Vp;let t2=0;class sr extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Yo,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=Mu,this.blendEquation=No,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yo&&(i.blending=this.blending),this.side!==oo&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xu&&(i.blendSrc=this.blendSrc),this.blendDst!==Mu&&(i.blendDst=this.blendDst),this.blendEquation!==No&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class or extends sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const We=new ot,Kc=new Xt;let e2=0;class fn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=od,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Kc.fromBufferAttribute(this,e),Kc.applyMatrix3(t),this.setXY(e,Kc.x,Kc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),o=de(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==od&&(t.usage=this.usage),t}}class Gp extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Wp extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class on extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let n2=0;const Qn=new Ee,zh=new ze,wr=new ot,Gn=new lo,Ra=new lo,Qe=new ot;class Cn extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?Wp:Gp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Jt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,i){return Qn.makeTranslation(t,e,i),this.applyMatrix4(Qn),this}scale(t,e,i){return Qn.makeScale(t,e,i),this.applyMatrix4(Qn),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new on(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Gn.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ma);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ra.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Gn.min,Ra.min),Gn.expandByPoint(Qe),Qe.addVectors(Gn.max,Ra.max),Gn.expandByPoint(Qe)):(Gn.expandByPoint(Ra.min),Gn.expandByPoint(Ra.max))}Gn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Qe.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Qe.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(t,c),Qe.add(wr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new ot,l[C]=new ot;const c=new ot,d=new ot,m=new ot,f=new Xt,p=new Xt,g=new Xt,_=new ot,u=new ot;function h(C,w,S){c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,w),m.fromBufferAttribute(i,S),f.fromBufferAttribute(o,C),p.fromBufferAttribute(o,w),g.fromBufferAttribute(o,S),d.sub(c),m.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(m,-p.y).multiplyScalar(P),u.copy(m).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),a[C].add(_),a[w].add(_),a[S].add(_),l[C].add(u),l[w].add(u),l[S].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,w=v.length;C<w;++C){const S=v[C],P=S.start,F=S.count;for(let R=P,I=P+F;R<I;R+=3)h(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const x=new ot,M=new ot,y=new ot,b=new ot;function E(C){y.fromBufferAttribute(s,C),b.copy(y);const w=a[C];x.copy(w),x.sub(y.multiplyScalar(y.dot(w))).normalize(),M.crossVectors(b,w);const P=M.dot(l[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,w=v.length;C<w;++C){const S=v[C],P=S.start,F=S.count;for(let R=P,I=P+F;R<I;R+=3)E(t.getX(R+0)),E(t.getX(R+1)),E(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new ot,o=new ot,r=new ot,a=new ot,l=new ot,c=new ot,d=new ot,m=new ot;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),u=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,u),d.subVectors(r,o),m.subVectors(s,o),d.cross(m),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,u),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),d.subVectors(r,o),m.subVectors(s,o),d.cross(m),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,m=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,u=l.length;_<u;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*d;for(let h=0;h<d;h++)f[g++]=c[p++]}return new fn(f,d,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Cn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,m=c.length;d<m;d++){const f=c[d],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let m=0,f=c.length;m<f;m++){const p=c[m];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],m=o[c];for(let f=0,p=m.length;f<p;f++)d.push(m[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const m=r[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wf=new Ee,go=new Nd,Jc=new Ma,$f=new ot,Qc=new ot,tl=new ot,el=new ot,Bh=new ot,nl=new ot,Xf=new ot,il=new ot;class qe extends ze{constructor(t=new Cn,e=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){nl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],m=o[l];d!==0&&(Bh.fromBufferAttribute(m,t),r?nl.addScaledVector(Bh,d):nl.addScaledVector(Bh.sub(e),d))}e.add(nl)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(o),go.copy(t.ray).recast(t.near),!(Jc.containsPoint(go.origin)===!1&&(go.intersectSphere(Jc,$f)===null||go.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Wf.copy(o).invert(),go.copy(t.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,go)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,m=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const u=f[g],h=r[u.materialIndex],v=Math.max(u.start,p.start),x=Math.min(a.count,Math.min(u.start+u.count,p.start+p.count));for(let M=v,y=x;M<y;M+=3){const b=a.getX(M),E=a.getX(M+1),C=a.getX(M+2);s=sl(this,h,t,i,c,d,m,b,E,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let u=g,h=_;u<h;u+=3){const v=a.getX(u),x=a.getX(u+1),M=a.getX(u+2);s=sl(this,r,t,i,c,d,m,v,x,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const u=f[g],h=r[u.materialIndex],v=Math.max(u.start,p.start),x=Math.min(l.count,Math.min(u.start+u.count,p.start+p.count));for(let M=v,y=x;M<y;M+=3){const b=M,E=M+1,C=M+2;s=sl(this,h,t,i,c,d,m,b,E,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let u=g,h=_;u<h;u+=3){const v=u,x=u+1,M=u+2;s=sl(this,r,t,i,c,d,m,v,x,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}}function i2(n,t,e,i,s,o,r,a){let l;if(t.side===zn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===oo,a),l===null)return null;il.copy(a),il.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:n}}function sl(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,Qc),n.getVertexPosition(l,tl),n.getVertexPosition(c,el);const d=i2(n,t,e,i,Qc,tl,el,Xf);if(d){const m=new ot;ri.getBarycoord(Xf,Qc,tl,el,m),s&&(d.uv=ri.getInterpolatedAttribute(s,a,l,c,m,new Xt)),o&&(d.uv1=ri.getInterpolatedAttribute(o,a,l,c,m,new Xt)),r&&(d.normal=ri.getInterpolatedAttribute(r,a,l,c,m,new ot),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new ot,materialIndex:0};ri.getNormal(Qc,tl,el,f.normal),d.face=f,d.barycoord=m}return d}class rr extends Cn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],m=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(d,3)),this.setAttribute("uv",new on(m,2));function g(_,u,h,v,x,M,y,b,E,C,w){const S=M/E,P=y/C,F=M/2,R=y/2,I=b/2,A=E+1,U=C+1;let B=0,k=0;const H=new ot;for(let X=0;X<U;X++){const q=X*P-R;for(let $=0;$<A;$++){const j=$*S-F;H[_]=j*v,H[u]=q*x,H[h]=I,c.push(H.x,H.y,H.z),H[_]=0,H[u]=0,H[h]=b>0?1:-1,d.push(H.x,H.y,H.z),m.push($/E),m.push(1-X/C),B+=1}}for(let X=0;X<C;X++)for(let q=0;q<E;q++){const $=f+q+A*X,j=f+q+A*(X+1),ct=f+(q+1)+A*(X+1),at=f+(q+1)+A*X;l.push($,j,at),l.push(j,ct,at),k+=6}a.addGroup(p,k,w),p+=k,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fa(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function _n(n){const t={};for(let e=0;e<n.length;e++){const i=fa(n[e]);for(const s in i)t[s]=i[s]}return t}function s2(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $p(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const o2={clone:fa,merge:_n};var r2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ro extends sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r2,this.fragmentShader=a2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fa(t.uniforms),this.uniformsGroups=s2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Xp extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new ot,qf=new Xt,jf=new Xt;class si extends Xp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ac*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ac*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,qf,jf),e.subVectors(jf,qf)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Tr=-90,Ar=1;class c2 extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new si(Tr,Ar,t,e);s.layers=this.layers,this.add(s);const o=new si(Tr,Ar,t,e);o.layers=this.layers,this.add(o);const r=new si(Tr,Ar,t,e);r.layers=this.layers,this.add(r);const a=new si(Tr,Ar,t,e);a.layers=this.layers,this.add(a);const l=new si(Tr,Ar,t,e);l.layers=this.layers,this.add(l);const c=new si(Tr,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(m,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class qp extends Ze{constructor(t=[],e=ha,i,s,o,r,a,l,c,d){super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class l2 extends er{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),o=new ro({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Qs});o.uniforms.tEquirect.value=e;const r=new qe(s,o),a=e.minFilter;return e.minFilter===$o&&(e.minFilter=Ri),new c2(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class On extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h2={type:"move"};class Hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const u=e.getJointPose(_,i),h=this._getHandJoint(c,_);u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=u.radius),h.visible=u!==null}const d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=d.position.distanceTo(m.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new On;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class jl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new jl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class u2 extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class d2{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=od,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ss()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new ot;class Yl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),o=de(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jp extends sr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rr;const Ca=new ot,Cr=new ot,Pr=new ot,Dr=new Xt,Pa=new Xt,Yp=new Ee,ol=new ot,Da=new ot,rl=new ot,Yf=new Xt,Vh=new Xt,Zf=new Xt;class rd extends ze{constructor(t=new jp){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new Cn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new d2(e,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Yl(i,3,0,!1)),Rr.setAttribute("uv",new Yl(i,2,3,!1))}this.geometry=Rr,this.material=t,this.center=new Xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Yp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Pr.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;al(ol.set(-.5,-.5,0),Pr,r,Cr,s,o),al(Da.set(.5,-.5,0),Pr,r,Cr,s,o),al(rl.set(.5,.5,0),Pr,r,Cr,s,o),Yf.set(0,0),Vh.set(1,0),Zf.set(1,1);let a=t.ray.intersectTriangle(ol,Da,rl,!1,Ca);if(a===null&&(al(Da.set(-.5,.5,0),Pr,r,Cr,s,o),Vh.set(0,1),a=t.ray.intersectTriangle(ol,rl,Da,!1,Ca),a===null))return;const l=t.ray.origin.distanceTo(Ca);l<t.near||l>t.far||e.push({distance:l,point:Ca.clone(),uv:ri.getInterpolation(Ca,ol,Da,rl,Yf,Vh,Zf,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function al(n,t,e,i,s,o){Dr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pa.x=o*Dr.x-s*Dr.y,Pa.y=s*Dr.x+o*Dr.y):Pa.copy(Dr),n.copy(t),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(Yp)}class Fd extends Ze{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Rn,d=Rn,m,f){super(null,r,a,l,c,d,s,o,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kf extends fn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Lr=new Ee,Jf=new Ee,cl=[],Qf=new lo,f2=new Ee,La=new qe,Ia=new Ma;class Zl extends qe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,f2)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new lo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),Qf.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Qf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ma),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Lr),Ia.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),t.ray.intersectsSphere(Ia)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Lr),Jf.multiplyMatrices(i,Lr),La.matrixWorld=Jf,La.raycast(t,cl);for(let r=0,a=cl.length;r<a;r++){const l=cl[r];l.instanceId=o,l.object=this,e.push(l)}cl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fd(new Float32Array(s*this.count),s,this.count,Pd,Ji));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gh=new ot,p2=new ot,m2=new Jt;class Hs{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Gh.subVectors(i,e).cross(p2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Gh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||m2.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _o=new Ma,g2=new Xt(.5,.5),ll=new ot;class Od{constructor(t=new Hs,e=new Hs,i=new Hs,s=new Hs,o=new Hs,r=new Hs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],d=o[4],m=o[5],f=o[6],p=o[7],g=o[8],_=o[9],u=o[10],h=o[11],v=o[12],x=o[13],M=o[14],y=o[15];if(s[0].setComponents(c-r,p-d,h-g,y-v).normalize(),s[1].setComponents(c+r,p+d,h+g,y+v).normalize(),s[2].setComponents(c+a,p+m,h+_,y+x).normalize(),s[3].setComponents(c-a,p-m,h-_,y-x).normalize(),i)s[4].setComponents(l,f,u,M).normalize(),s[5].setComponents(c-l,p-f,h-u,y-M).normalize();else if(s[4].setComponents(c-l,p-f,h-u,y-M).normalize(),e===Qi)s[5].setComponents(c+l,p+f,h+u,y+M).normalize();else if(e===Xl)s[5].setComponents(l,f,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_o.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_o.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_o)}intersectsSprite(t){_o.center.set(0,0,0);const e=g2.distanceTo(t.center);return _o.radius=.7071067811865476+e,_o.applyMatrix4(t.matrixWorld),this.intersectsSphere(_o)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zp extends sr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const t0=new Ee,ad=new Nd,hl=new Ma,ul=new ot;class Kp extends ze{constructor(t=new Cn,e=new Zp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(s),hl.radius+=o,t.ray.intersectsSphere(hl)===!1)return;t0.copy(s).invert(),ad.copy(t.ray).applyMatrix4(t0);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=f,_=p;g<_;g++){const u=c.getX(g);ul.fromBufferAttribute(m,u),e0(ul,u,l,s,t,e,this)}}else{const f=Math.max(0,r.start),p=Math.min(m.count,r.start+r.count);for(let g=f,_=p;g<_;g++)ul.fromBufferAttribute(m,g),e0(ul,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function e0(n,t,e,i,s,o,r){const a=ad.distanceSqToPoint(n);if(a<e){const l=new ot;ad.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class _2 extends Ze{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jp extends Ze{constructor(t,e,i=Qo,s,o,r,a=Rn,l=Rn,c,d=wc,m=1){if(d!==wc&&d!==Tc)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:m};super(f,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Qp extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fh extends Cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new ot,d=new Xt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=e;m++,f+=3){const p=i+m/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[f]/t+1)/2,d.y=(r[f+1]/t+1)/2,l.push(d.x,d.y)}for(let m=1;m<=e;m++)o.push(m,m+1,0);this.setIndex(o),this.setAttribute("position",new on(r,3)),this.setAttribute("normal",new on(a,3)),this.setAttribute("uv",new on(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Uc extends Cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,m=t/a,f=e/l,p=[],g=[],_=[],u=[];for(let h=0;h<d;h++){const v=h*f-r;for(let x=0;x<c;x++){const M=x*m-o;g.push(M,-v,0),_.push(0,0,1),u.push(x/a),u.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const x=v+c*h,M=v+c*(h+1),y=v+1+c*(h+1),b=v+1+c*h;p.push(x,M,b),p.push(M,y,b)}this.setIndex(p),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.width,t.height,t.widthSegments,t.heightSegments)}}class zd extends Cn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let m=t;const f=(e-t)/s,p=new ot,g=new Xt;for(let _=0;_<=s;_++){for(let u=0;u<=i;u++){const h=o+u/i*r;p.x=m*Math.cos(h),p.y=m*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}m+=f}for(let _=0;_<s;_++){const u=_*(i+1);for(let h=0;h<i;h++){const v=h+u,x=v,M=v+i+1,y=v+i+2,b=v+1;a.push(x,M,b),a.push(M,y,b)}}this.setIndex(a),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(c,3)),this.setAttribute("uv",new on(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class cd extends sr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fp,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class x2 extends sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class M2 extends sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class tm extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class b2 extends tm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wh=new Ee,n0=new ot,i0=new ot;class v2{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=ns,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Od,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;n0.setFromMatrixPosition(t.matrixWorld),e.position.copy(n0),i0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(i0),e.updateMatrixWorld(),Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class em extends Xp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class y2 extends v2{constructor(){super(new em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class s0 extends tm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new y2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class S2 extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class o0{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class E2 extends ir{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function r0(n,t,e,i){const s=w2(i);switch(e){case Up:return n*t;case Pd:return n*t/s.components*s.byteLength;case Dd:return n*t/s.components*s.byteLength;case Np:return n*t*2/s.components*s.byteLength;case Ld:return n*t*2/s.components*s.byteLength;case kp:return n*t*3/s.components*s.byteLength;case Ci:return n*t*4/s.components*s.byteLength;case Id:return n*t*4/s.components*s.byteLength;case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lu:case Uu:return Math.max(n,16)*Math.max(t,8)/4;case Du:case Iu:return Math.max(n,8)*Math.max(t,8)/2;case ku:case Nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case qu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ju:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ju:case Qu:case td:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ed:case nd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case id:case sd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w2(n){switch(n){case ns:case Pp:return{byteLength:1,components:1};case Sc:case Dp:case Ic:return{byteLength:2,components:1};case Rd:case Cd:return{byteLength:2,components:4};case Qo:case Ad:case Ji:return{byteLength:4,components:1};case Lp:case Ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ed}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ed);function nm(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function T2(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,m=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){const d=l.array,m=l.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,d);else{m.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<m.length;p++){const g=m[f],_=m[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,m[f]=_)}m.length=f+1;for(let p=0,g=m.length;p<g;p++){const _=m[p];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var A2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R2=`#ifdef USE_ALPHAHASH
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
#endif`,C2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I2=`#ifdef USE_AOMAP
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
#endif`,U2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k2=`#ifdef USE_BATCHING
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
#endif`,N2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B2=`#ifdef USE_IRIDESCENCE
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
#endif`,H2=`#ifdef USE_BUMPMAP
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
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z2=`#define PI 3.141592653589793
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
} // validated`,K2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J2=`vec3 transformedNormal = objectNormal;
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
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p_=`#ifdef USE_GRADIENTMAP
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
}`,m_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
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
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,b_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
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
#endif`,w_=`struct PhysicalMaterial {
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
}`,T_=`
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,Zx=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,t3=`uniform float size;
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
}`,e3=`uniform vec3 diffuse;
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
}`,n3=`#include <common>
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
}`,i3=`uniform vec3 color;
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
}`,s3=`uniform float rotation;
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
}`,o3=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:A2,alphahash_pars_fragment:R2,alphamap_fragment:C2,alphamap_pars_fragment:P2,alphatest_fragment:D2,alphatest_pars_fragment:L2,aomap_fragment:I2,aomap_pars_fragment:U2,batching_pars_vertex:k2,batching_vertex:N2,begin_vertex:F2,beginnormal_vertex:O2,bsdfs:z2,iridescence_fragment:B2,bumpmap_pars_fragment:H2,clipping_planes_fragment:V2,clipping_planes_pars_fragment:G2,clipping_planes_pars_vertex:W2,clipping_planes_vertex:$2,color_fragment:X2,color_pars_fragment:q2,color_pars_vertex:j2,color_vertex:Y2,common:Z2,cube_uv_reflection_fragment:K2,defaultnormal_vertex:J2,displacementmap_pars_vertex:Q2,displacementmap_vertex:t_,emissivemap_fragment:e_,emissivemap_pars_fragment:n_,colorspace_fragment:i_,colorspace_pars_fragment:s_,envmap_fragment:o_,envmap_common_pars_fragment:r_,envmap_pars_fragment:a_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:M_,envmap_vertex:l_,fog_vertex:h_,fog_pars_vertex:u_,fog_fragment:d_,fog_pars_fragment:f_,gradientmap_pars_fragment:p_,lightmap_pars_fragment:m_,lights_lambert_fragment:g_,lights_lambert_pars_fragment:__,lights_pars_begin:x_,lights_toon_fragment:b_,lights_toon_pars_fragment:v_,lights_phong_fragment:y_,lights_phong_pars_fragment:S_,lights_physical_fragment:E_,lights_physical_pars_fragment:w_,lights_fragment_begin:T_,lights_fragment_maps:A_,lights_fragment_end:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:P_,logdepthbuf_pars_vertex:D_,logdepthbuf_vertex:L_,map_fragment:I_,map_pars_fragment:U_,map_particle_fragment:k_,map_particle_pars_fragment:N_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:O_,morphinstance_vertex:z_,morphcolor_vertex:B_,morphnormal_vertex:H_,morphtarget_pars_vertex:V_,morphtarget_vertex:G_,normal_fragment_begin:W_,normal_fragment_maps:$_,normal_pars_fragment:X_,normal_pars_vertex:q_,normal_vertex:j_,normalmap_pars_fragment:Y_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:J_,iridescence_pars_fragment:Q_,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:ox,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:lx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:_x,tonemapping_fragment:xx,tonemapping_pars_fragment:Mx,transmission_fragment:bx,transmission_pars_fragment:vx,uv_pars_fragment:yx,uv_pars_vertex:Sx,uv_vertex:Ex,worldpos_vertex:wx,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Dx,depth_vert:Lx,depth_frag:Ix,distanceRGBA_vert:Ux,distanceRGBA_frag:kx,equirect_vert:Nx,equirect_frag:Fx,linedashed_vert:Ox,linedashed_frag:zx,meshbasic_vert:Bx,meshbasic_frag:Hx,meshlambert_vert:Vx,meshlambert_frag:Gx,meshmatcap_vert:Wx,meshmatcap_frag:$x,meshnormal_vert:Xx,meshnormal_frag:qx,meshphong_vert:jx,meshphong_frag:Yx,meshphysical_vert:Zx,meshphysical_frag:Kx,meshtoon_vert:Jx,meshtoon_frag:Qx,points_vert:t3,points_frag:e3,shadow_vert:n3,shadow_frag:i3,sprite_vert:s3,sprite_frag:o3},Ct={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Yi={basic:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:_n([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:_n([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:_n([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:_n([Ct.points,Ct.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:_n([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:_n([Ct.common,Ct.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:_n([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:_n([Ct.sprite,Ct.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:_n([Ct.common,Ct.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:_n([Ct.lights,Ct.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Yi.physical={uniforms:_n([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const dl={r:0,b:0,g:0},xo=new is,r3=new Ee;function a3(n,t,e,i,s,o,r){const a=new jt(0);let l=o===!0?0:1,c,d,m=null,f=0,p=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const y=g(x);y===null?h(a,l):y&&y.isColor&&(h(y,1),M=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function u(x,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===dh)?(d===void 0&&(d=new qe(new rr(1,1,1),new ro({name:"BackgroundCubeMaterial",uniforms:fa(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),xo.copy(M.backgroundRotation),xo.x*=-1,xo.y*=-1,xo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(r3.makeRotationFromEuler(xo)),d.material.toneMapped=he.getTransfer(y.colorSpace)!==ge,(m!==y||f!==y.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,m=y,f=y.version,p=n.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new qe(new Uc(2,2),new ro({name:"BackgroundMaterial",uniforms:fa(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(m!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,m=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,M){x.getRGB(dl,$p(n)),i.buffers.color.setClear(dl.r,dl.g,dl.b,M,r)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(a,l)},render:_,addToRenderList:u,dispose:v}}function c3(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let o=s,r=!1;function a(S,P,F,R,I){let A=!1;const U=m(R,F,P);o!==U&&(o=U,c(o.object)),A=p(S,R,F,I),A&&g(S,R,F,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(A||r)&&(r=!1,M(S,P,F,R),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function d(S){return n.deleteVertexArray(S)}function m(S,P,F){const R=F.wireframe===!0;let I=i[S.id];I===void 0&&(I={},i[S.id]=I);let A=I[P.id];A===void 0&&(A={},I[P.id]=A);let U=A[R];return U===void 0&&(U=f(l()),A[R]=U),U}function f(S){const P=[],F=[],R=[];for(let I=0;I<e;I++)P[I]=0,F[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:R,object:S,attributes:{},index:null}}function p(S,P,F,R){const I=o.attributes,A=P.attributes;let U=0;const B=F.getAttributes();for(const k in B)if(B[k].location>=0){const X=I[k];let q=A[k];if(q===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),X===void 0||X.attribute!==q||q&&X.data!==q.data)return!0;U++}return o.attributesNum!==U||o.index!==R}function g(S,P,F,R){const I={},A=P.attributes;let U=0;const B=F.getAttributes();for(const k in B)if(B[k].location>=0){let X=A[k];X===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(X=S.instanceColor));const q={};q.attribute=X,X&&X.data&&(q.data=X.data),I[k]=q,U++}o.attributes=I,o.attributesNum=U,o.index=R}function _(){const S=o.newAttributes;for(let P=0,F=S.length;P<F;P++)S[P]=0}function u(S){h(S,0)}function h(S,P){const F=o.newAttributes,R=o.enabledAttributes,I=o.attributeDivisors;F[S]=1,R[S]===0&&(n.enableVertexAttribArray(S),R[S]=1),I[S]!==P&&(n.vertexAttribDivisor(S,P),I[S]=P)}function v(){const S=o.newAttributes,P=o.enabledAttributes;for(let F=0,R=P.length;F<R;F++)P[F]!==S[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function x(S,P,F,R,I,A,U){U===!0?n.vertexAttribIPointer(S,P,F,I,A):n.vertexAttribPointer(S,P,F,R,I,A)}function M(S,P,F,R){_();const I=R.attributes,A=F.getAttributes(),U=P.defaultAttributeValues;for(const B in A){const k=A[B];if(k.location>=0){let H=I[B];if(H===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){const X=H.normalized,q=H.itemSize,$=t.get(H);if($===void 0)continue;const j=$.buffer,ct=$.type,at=$.bytesPerElement,G=ct===n.INT||ct===n.UNSIGNED_INT||H.gpuType===Ad;if(H.isInterleavedBufferAttribute){const Y=H.data,Q=Y.stride,st=H.offset;if(Y.isInstancedInterleavedBuffer){for(let J=0;J<k.locationSize;J++)h(k.location+J,Y.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let J=0;J<k.locationSize;J++)u(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,j);for(let J=0;J<k.locationSize;J++)x(k.location+J,q/k.locationSize,ct,X,Q*at,(st+q/k.locationSize*J)*at,G)}else{if(H.isInstancedBufferAttribute){for(let Y=0;Y<k.locationSize;Y++)h(k.location+Y,H.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Y=0;Y<k.locationSize;Y++)u(k.location+Y);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Y=0;Y<k.locationSize;Y++)x(k.location+Y,q/k.locationSize,ct,X,q*at,q/k.locationSize*Y*at,G)}}else if(U!==void 0){const X=U[B];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(k.location,X);break;case 3:n.vertexAttrib3fv(k.location,X);break;case 4:n.vertexAttrib4fv(k.location,X);break;default:n.vertexAttrib1fv(k.location,X)}}}}v()}function y(){C();for(const S in i){const P=i[S];for(const F in P){const R=P[F];for(const I in R)d(R[I].object),delete R[I];delete P[F]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const F in P){const R=P[F];for(const I in R)d(R[I].object),delete R[I];delete P[F]}delete i[S.id]}function E(S){for(const P in i){const F=i[P];if(F[S.id]===void 0)continue;const R=F[S.id];for(const I in R)d(R[I].object),delete R[I];delete F[S.id]}}function C(){w(),r=!0,o!==s&&(o=s,c(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:u,disableUnusedAttributes:v}}function l3(n,t,e){let i;function s(c){i=c}function o(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,m){m!==0&&(n.drawArraysInstanced(i,c,d,m),e.update(d,i,m))}function a(c,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];e.update(p,i,1)}function l(c,d,m,f){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,m);let g=0;for(let _=0;_<m;_++)g+=d[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function h3(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==Ci&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Ic&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ns&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ji&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const m=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:h,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:y,maxSamples:b}}function u3(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Hs,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){const p=m.length!==0||f||i!==0||s;return s=f,i=m.length,p},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,f){e=d(m,f,0)},this.setState=function(m,f,p){const g=m.clippingPlanes,_=m.clipIntersection,u=m.clipShadows,h=n.get(m);if(!s||g===null||g.length===0||o&&!u)o?d(null):c();else{const v=o?0:i,x=v*4;let M=h.clippingState||null;l.value=M,M=d(g,f,x,p);for(let y=0;y!==x;++y)M[y]=e[y];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(m,f,p,g){const _=m!==null?m.length:0;let u=null;if(_!==0){if(u=l.value,g!==!0||u===null){const h=p+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(u===null||u.length<h)&&(u=new Float32Array(h));for(let x=0,M=p;x!==_;++x,M+=4)r.copy(m[x]).applyMatrix4(v,a),r.normal.toArray(u,M),u[M+3]=r.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}function d3(n){let t=new WeakMap;function e(r,a){return a===Au?r.mapping=ha:a===Ru&&(r.mapping=ua),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Au||a===Ru)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new l2(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const qr=4,a0=[.125,.215,.35,.446,.526,.582],Fo=20,$h=new em,c0=new jt;let Xh=null,qh=0,jh=0,Yh=!1;const Uo=(1+Math.sqrt(5))/2,Ir=1/Uo,l0=[new ot(-Uo,Ir,0),new ot(Uo,Ir,0),new ot(-Ir,0,Uo),new ot(Ir,0,Uo),new ot(0,Uo,-Ir),new ot(0,Uo,Ir),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],f3=new ot;class h0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=f3}=o;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xh,qh,jh),this._renderer.xr.enabled=Yh,t.scissorTest=!1,fl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ha||t.mapping===ua?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:Ic,format:Ci,colorSpace:da,depthBuffer:!1},s=u0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p3(o)),this._blurMaterial=m3(o,t,e)}return s}_compileMaterial(t){const e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,$h)}_sceneToCubeUV(t,e,i,s,o){const l=new si(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,f=m.autoClear,p=m.toneMapping;m.getClearColor(c0),m.toneMapping=to,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));const _=new or({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),u=new qe(new rr,_);let h=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,h=!0):(_.color.copy(c0),h=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+d[x],o.y,o.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+d[x],o.z)):(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+d[x]));const y=this._cubeSize;fl(s,M*y,x>2?y:0,y,y),m.setRenderTarget(s),h&&m.render(u,l),m.render(t,l)}u.geometry.dispose(),u.material.dispose(),m.toneMapping=p,m.autoClear=f,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ha||t.mapping===ua;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=d0());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new qe(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;fl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,$h)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=l0[(s-o-1)%l0.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,m=new qe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Fo-1),_=o/g,u=isFinite(o)?1+Math.floor(d*_):Fo;u>Fo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Fo}`);const h=[];let v=0;for(let E=0;E<Fo;++E){const C=E/_,w=Math.exp(-C*C/2);h.push(w),E===0?v+=w:E<u&&(v+=2*w)}for(let E=0;E<h.length;E++)h[E]=h[E]/v;f.envMap.value=t.texture,f.samples.value=u,f.weights.value=h,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const M=this._sizeLods[s],y=3*M*(s>x-qr?s-x+qr:0),b=4*(this._cubeSize-M);fl(e,y,b,3*M,2*M),l.setRenderTarget(e),l.render(m,$h)}}function p3(n){const t=[],e=[],i=[];let s=n;const o=n-qr+1+a0.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-qr?l=a0[r-n+qr-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,m=1+c,f=[d,d,m,d,m,m,d,d,m,m,d,m],p=6,g=6,_=3,u=2,h=1,v=new Float32Array(_*g*p),x=new Float32Array(u*g*p),M=new Float32Array(h*g*p);for(let b=0;b<p;b++){const E=b%3*2/3-1,C=b>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];v.set(w,_*g*b),x.set(f,u*g*b);const S=[b,b,b,b,b,b];M.set(S,h*g*b)}const y=new Cn;y.setAttribute("position",new fn(v,_)),y.setAttribute("uv",new fn(x,u)),y.setAttribute("faceIndex",new fn(M,h)),t.push(y),s>qr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function u0(n,t,e){const i=new er(n,t,e);return i.texture.mapping=dh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function m3(n,t,e){const i=new Float32Array(Fo),s=new ot(0,1,0);return new ro({name:"SphericalGaussianBlur",defines:{n:Fo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function d0(){return new ro({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function f0(){return new ro({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function Bd(){return`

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
	`}function g3(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Au||l===Ru,d=l===ha||l===ua;if(c||d){let m=t.get(a);const f=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new h0(n)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new h0(n)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",o),m.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function _3(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Rc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function x3(n,t,e,i){const s={},o=new WeakMap;function r(m){const f=m.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const p=o.get(f);p&&(t.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(m,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(m){const f=m.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(m){const f=[],p=m.index,g=m.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let x=0,M=v.length;x<M;x+=3){const y=v[x+0],b=v[x+1],E=v[x+2];f.push(y,b,b,E,E,y)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const y=x+0,b=x+1,E=x+2;f.push(y,b,b,E,E,y)}}else return;const u=new(zp(f)?Wp:Gp)(f,1);u.version=_;const h=o.get(m);h&&t.remove(h),o.set(m,u)}function d(m){const f=o.get(m);if(f){const p=m.index;p!==null&&f.version<p.version&&c(m)}else c(m);return o.get(m)}return{get:a,update:l,getWireframeAttribute:d}}function M3(n,t,e){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,p){n.drawElements(i,p,o,f*r),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,f*r,g),e.update(p,i,g))}function d(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let u=0;for(let h=0;h<g;h++)u+=p[h];e.update(u,i,1)}function m(f,p,g,_){if(g===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let h=0;h<f.length;h++)c(f[h]/r,p[h],_[h]);else{u.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,_,0,g);let h=0;for(let v=0;v<g;v++)h+=p[v]*_[v];e.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function b3(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function v3(n,t,e){const i=new WeakMap,s=new Oe;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=d!==void 0?d.length:0;let f=i.get(a);if(f===void 0||f.count!==m){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,u=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),u===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const E=new Float32Array(y*b*4*m),C=new Bp(E,y,b,m);C.type=Ji,C.needsUpdate=!0;const w=M*4;for(let P=0;P<m;P++){const F=h[P],R=v[P],I=x[P],A=y*b*4*P;for(let U=0;U<F.count;U++){const B=U*w;g===!0&&(s.fromBufferAttribute(F,U),E[A+B+0]=s.x,E[A+B+1]=s.y,E[A+B+2]=s.z,E[A+B+3]=0),_===!0&&(s.fromBufferAttribute(R,U),E[A+B+4]=s.x,E[A+B+5]=s.y,E[A+B+6]=s.z,E[A+B+7]=0),u===!0&&(s.fromBufferAttribute(I,U),E[A+B+8]=s.x,E[A+B+9]=s.y,E[A+B+10]=s.z,E[A+B+11]=I.itemSize===4?s.w:1)}}f={count:m,texture:C,size:new Xt(y,b)},i.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let g=0;for(let u=0;u<c.length;u++)g+=c[u];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function y3(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,d=l.geometry,m=t.get(l,d);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return m}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const im=new Ze,p0=new Jp(1,1),sm=new Bp,om=new Xg,rm=new qp,m0=[],g0=[],_0=new Float32Array(16),x0=new Float32Array(9),M0=new Float32Array(4);function ba(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=m0[s];if(o===void 0&&(o=new Float32Array(s),m0[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ph(n,t){let e=g0[t];e===void 0&&(e=new Int32Array(t),g0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function S3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function E3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function w3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function T3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function A3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;M0.set(i),n.uniformMatrix2fv(this.addr,!1,M0),Je(e,i)}}function R3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),Je(e,i)}}function C3(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,i))return;_0.set(i),n.uniformMatrix4fv(this.addr,!1,_0),Je(e,i)}}function P3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function D3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function L3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function I3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function U3(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function k3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function N3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function F3(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function O3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(p0.compareFunction=Op,o=p0):o=im,e.setTexture2D(t||o,s)}function z3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||om,s)}function B3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||rm,s)}function H3(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||sm,s)}function V3(n){switch(n){case 5126:return S3;case 35664:return E3;case 35665:return w3;case 35666:return T3;case 35674:return A3;case 35675:return R3;case 35676:return C3;case 5124:case 35670:return P3;case 35667:case 35671:return D3;case 35668:case 35672:return L3;case 35669:case 35673:return I3;case 5125:return U3;case 36294:return k3;case 36295:return N3;case 36296:return F3;case 35678:case 36198:case 36298:case 36306:case 35682:return O3;case 35679:case 36299:case 36307:return z3;case 35680:case 36300:case 36308:case 36293:return B3;case 36289:case 36303:case 36311:case 36292:return H3}}function G3(n,t){n.uniform1fv(this.addr,t)}function W3(n,t){const e=ba(t,this.size,2);n.uniform2fv(this.addr,e)}function $3(n,t){const e=ba(t,this.size,3);n.uniform3fv(this.addr,e)}function X3(n,t){const e=ba(t,this.size,4);n.uniform4fv(this.addr,e)}function q3(n,t){const e=ba(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function j3(n,t){const e=ba(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y3(n,t){const e=ba(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z3(n,t){n.uniform1iv(this.addr,t)}function K3(n,t){n.uniform2iv(this.addr,t)}function J3(n,t){n.uniform3iv(this.addr,t)}function Q3(n,t){n.uniform4iv(this.addr,t)}function tM(n,t){n.uniform1uiv(this.addr,t)}function eM(n,t){n.uniform2uiv(this.addr,t)}function nM(n,t){n.uniform3uiv(this.addr,t)}function iM(n,t){n.uniform4uiv(this.addr,t)}function sM(n,t,e){const i=this.cache,s=t.length,o=ph(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||im,o[r])}function oM(n,t,e){const i=this.cache,s=t.length,o=ph(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||om,o[r])}function rM(n,t,e){const i=this.cache,s=t.length,o=ph(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||rm,o[r])}function aM(n,t,e){const i=this.cache,s=t.length,o=ph(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||sm,o[r])}function cM(n){switch(n){case 5126:return G3;case 35664:return W3;case 35665:return $3;case 35666:return X3;case 35674:return q3;case 35675:return j3;case 35676:return Y3;case 5124:case 35670:return Z3;case 35667:case 35671:return K3;case 35668:case 35672:return J3;case 35669:case 35673:return Q3;case 5125:return tM;case 36294:return eM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return aM}}class lM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V3(e.type)}}class hM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cM(e.type)}}class uM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Zh=/(\w+)(\])?(\[|\.)?/g;function b0(n,t){n.seq.push(t),n.map[t.id]=t}function dM(n,t,e){const i=n.name,s=i.length;for(Zh.lastIndex=0;;){const o=Zh.exec(i),r=Zh.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){b0(e,c===void 0?new lM(a,n,t):new hM(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new uM(a),b0(e,m)),e=m}}}class Il{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);dM(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function v0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const fM=37297;let pM=0;function mM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const y0=new Jt;function gM(n){he._getMatrix(y0,he.workingColorSpace,n);const t=`mat3( ${y0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Wl:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function S0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+mM(n.getShaderSource(t),a)}else return o}function _M(n,t){const e=gM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xM(n,t){let e;switch(t){case og:e="Linear";break;case rg:e="Reinhard";break;case ag:e="Cineon";break;case cg:e="ACESFilmic";break;case hg:e="AgX";break;case ug:e="Neutral";break;case lg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pl=new ot;function MM(){he.getLuminanceCoefficients(pl);const n=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function vM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ka(n){return n!==""}function E0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function w0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const SM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(n){return n.replace(SM,wM)}const EM=new Map;function wM(n,t){let e=Qt[t];if(e===void 0){const i=EM.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ld(e)}const TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(n){return n.replace(TM,AM)}function AM(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function A0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function RM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===O1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fs&&(t="SHADOWMAP_TYPE_VSM"),t}function CM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ha:case ua:t="ENVMAP_TYPE_CUBE";break;case dh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function PM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ua&&(t="ENVMAP_MODE_REFRACTION"),t}function DM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Td:t="ENVMAP_BLENDING_MULTIPLY";break;case ig:t="ENVMAP_BLENDING_MIX";break;case sg:t="ENVMAP_BLENDING_ADD";break}return t}function LM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function IM(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=RM(e),c=CM(e),d=PM(e),m=DM(e),f=LM(e),p=bM(e),g=vM(o),_=s.createProgram();let u,h,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ka).join(`
`),u.length>0&&(u+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ka).join(`
`),h.length>0&&(h+=`
`)):(u=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),h=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==to?"#define TONE_MAPPING":"",e.toneMapping!==to?Qt.tonemapping_pars_fragment:"",e.toneMapping!==to?xM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,_M("linearToOutputTexel",e.outputColorSpace),MM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),r=ld(r),r=E0(r,e),r=w0(r,e),a=ld(a),a=E0(a,e),a=w0(a,e),r=T0(r),a=T0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,h=["#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=v+u+r,M=v+h+a,y=v0(s,s.VERTEX_SHADER,x),b=v0(s,s.FRAGMENT_SHADER,M);s.attachShader(_,y),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",R=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(b)||"",A=F.trim(),U=R.trim(),B=I.trim();let k=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,y,b);else{const X=S0(s,y,"vertex"),q=S0(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+A+`
`+X+`
`+q)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(U===""||B==="")&&(H=!1);H&&(P.diagnostics={runnable:k,programLog:A,vertexShader:{log:U,prefix:u},fragmentShader:{log:B,prefix:h}})}s.deleteShader(y),s.deleteShader(b),C=new Il(s,_),w=yM(s,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,fM)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=b,this}let UM=0;class kM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new NM(t),e.set(t,i)),i}}class NM{constructor(t){this.id=UM++,this.code=t,this.usedTimes=0}}function FM(n,t,e,i,s,o,r){const a=new Hp,l=new kM,c=new Set,d=[],m=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function u(w,S,P,F,R){const I=F.fog,A=R.geometry,U=w.isMeshStandardMaterial?F.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),k=B&&B.mapping===dh?B.image.height:null,H=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const X=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,q=X!==void 0?X.length:0;let $=0;A.morphAttributes.position!==void 0&&($=1),A.morphAttributes.normal!==void 0&&($=2),A.morphAttributes.color!==void 0&&($=3);let j,ct,at,G;if(H){const te=Yi[H];j=te.vertexShader,ct=te.fragmentShader}else j=w.vertexShader,ct=w.fragmentShader,l.update(w),at=l.getVertexShaderID(w),G=l.getFragmentShaderID(w);const Y=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),st=R.isInstancedMesh===!0,J=R.isBatchedMesh===!0,dt=!!w.map,vt=!!w.matcap,N=!!B,Et=!!w.aoMap,O=!!w.lightMap,W=!!w.bumpMap,z=!!w.normalMap,nt=!!w.displacementMap,V=!!w.emissiveMap,Z=!!w.metalnessMap,pt=!!w.roughnessMap,_t=w.anisotropy>0,D=w.clearcoat>0,T=w.dispersion>0,tt=w.iridescence>0,rt=w.sheen>0,ft=w.transmission>0,lt=_t&&!!w.anisotropyMap,Tt=D&&!!w.clearcoatMap,Mt=D&&!!w.clearcoatNormalMap,Pt=D&&!!w.clearcoatRoughnessMap,Nt=tt&&!!w.iridescenceMap,gt=tt&&!!w.iridescenceThicknessMap,At=rt&&!!w.sheenColorMap,Bt=rt&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,xt=!!w.specularColorMap,Ft=!!w.specularIntensityMap,K=ft&&!!w.transmissionMap,yt=ft&&!!w.thicknessMap,wt=!!w.gradientMap,kt=!!w.alphaMap,bt=w.alphaTest>0,mt=!!w.alphaHash,Lt=!!w.extensions;let Wt=to;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Wt=n.toneMapping);const se={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:j,fragmentShader:ct,defines:w.defines,customVertexShaderID:at,customFragmentShaderID:G,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:J,batchingColor:J&&R._colorsTexture!==null,instancing:st,instancingColor:st&&R.instanceColor!==null,instancingMorph:st&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:da,alphaToCoverage:!!w.alphaToCoverage,map:dt,matcap:vt,envMap:N,envMapMode:N&&B.mapping,envMapCubeUVHeight:k,aoMap:Et,lightMap:O,bumpMap:W,normalMap:z,displacementMap:f&&nt,emissiveMap:V,normalMapObjectSpace:z&&w.normalMapType===mg,normalMapTangentSpace:z&&w.normalMapType===Fp,metalnessMap:Z,roughnessMap:pt,anisotropy:_t,anisotropyMap:lt,clearcoat:D,clearcoatMap:Tt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Pt,dispersion:T,iridescence:tt,iridescenceMap:Nt,iridescenceThicknessMap:gt,sheen:rt,sheenColorMap:At,sheenRoughnessMap:Bt,specularMap:Ut,specularColorMap:xt,specularIntensityMap:Ft,transmission:ft,transmissionMap:K,thicknessMap:yt,gradientMap:wt,opaque:w.transparent===!1&&w.blending===Yo&&w.alphaToCoverage===!1,alphaMap:kt,alphaTest:bt,alphaHash:mt,combine:w.combine,mapUv:dt&&_(w.map.channel),aoMapUv:Et&&_(w.aoMap.channel),lightMapUv:O&&_(w.lightMap.channel),bumpMapUv:W&&_(w.bumpMap.channel),normalMapUv:z&&_(w.normalMap.channel),displacementMapUv:nt&&_(w.displacementMap.channel),emissiveMapUv:V&&_(w.emissiveMap.channel),metalnessMapUv:Z&&_(w.metalnessMap.channel),roughnessMapUv:pt&&_(w.roughnessMap.channel),anisotropyMapUv:lt&&_(w.anisotropyMap.channel),clearcoatMapUv:Tt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&_(w.sheenRoughnessMap.channel),specularMapUv:Ut&&_(w.specularMap.channel),specularColorMapUv:xt&&_(w.specularColorMap.channel),specularIntensityMapUv:Ft&&_(w.specularIntensityMap.channel),transmissionMapUv:K&&_(w.transmissionMap.channel),thicknessMapUv:yt&&_(w.thicknessMap.channel),alphaMapUv:kt&&_(w.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(z||_t),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!A.attributes.uv&&(dt||kt),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:$,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:dt&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:V&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ei,flipSided:w.side===zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Lt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&w.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function h(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(S,w),x(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){const S=g[w.type];let P;if(S){const F=Yi[S];P=o2.clone(F.uniforms)}else P=w.uniforms;return P}function y(w,S){let P;for(let F=0,R=d.length;F<R;F++){const I=d[F];if(I.cacheKey===S){P=I,++P.usedTimes;break}}return P===void 0&&(P=new IM(n,S,w,o),d.push(P)),P}function b(w){if(--w.usedTimes===0){const S=d.indexOf(w);d[S]=d[d.length-1],d.pop(),w.destroy()}}function E(w){l.remove(w)}function C(){l.dispose()}return{getParameters:u,getProgramCacheKey:h,getUniforms:M,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:d,dispose:C}}function OM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function zM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function R0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function C0(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(m,f,p,g,_,u){let h=n[t];return h===void 0?(h={id:m.id,object:m,geometry:f,material:p,groupOrder:g,renderOrder:m.renderOrder,z:_,group:u},n[t]=h):(h.id=m.id,h.object=m,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=m.renderOrder,h.z=_,h.group=u),t++,h}function a(m,f,p,g,_,u){const h=r(m,f,p,g,_,u);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):e.push(h)}function l(m,f,p,g,_,u){const h=r(m,f,p,g,_,u);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):e.unshift(h)}function c(m,f){e.length>1&&e.sort(m||zM),i.length>1&&i.sort(f||R0),s.length>1&&s.sort(f||R0)}function d(){for(let m=t,f=n.length;m<f;m++){const p=n[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:d,sort:c}}function BM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new C0,n.set(i,[r])):s>=o.length?(r=new C0,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function HM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ot,color:new jt};break;case"SpotLight":e={position:new ot,direction:new ot,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return n[t.id]=e,e}}}function VM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let GM=0;function WM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $M(n){const t=new HM,e=VM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ot);const s=new ot,o=new Ee,r=new Ee;function a(c){let d=0,m=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,_=0,u=0,h=0,v=0,x=0,M=0,y=0,b=0,E=0;c.sort(WM);for(let w=0,S=c.length;w<S;w++){const P=c[w],F=P.color,R=P.intensity,I=P.distance,A=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=F.r*R,m+=F.g*R,f+=F.b*R;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],R);E++}else if(P.isDirectionalLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const B=P.shadow,k=e.get(P);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=A,i.directionalShadowMatrix[p]=P.shadow.matrix,v++}i.directional[p]=U,p++}else if(P.isSpotLight){const U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(F).multiplyScalar(R),U.distance=I,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[_]=U;const B=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,B.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[_]=B.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=A,M++}_++}else if(P.isRectAreaLight){const U=t.get(P);U.color.copy(F).multiplyScalar(R),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[u]=U,u++}else if(P.isPointLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const B=P.shadow,k=e.get(P);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=A,i.pointShadowMatrix[g]=P.shadow.matrix,x++}i.point[g]=U,g++}else if(P.isHemisphereLight){const U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(R),U.groundColor.copy(P.groundColor).multiplyScalar(R),i.hemi[h]=U,h++}}u>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==u||C.hemiLength!==h||C.numDirectionalShadows!==v||C.numPointShadows!==x||C.numSpotShadows!==M||C.numSpotMaps!==y||C.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=u,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=u,C.hemiLength=h,C.numDirectionalShadows=v,C.numPointShadows=x,C.numSpotShadows=M,C.numSpotMaps=y,C.numLightProbes=E,i.version=GM++)}function l(c,d){let m=0,f=0,p=0,g=0,_=0;const u=d.matrixWorldInverse;for(let h=0,v=c.length;h<v;h++){const x=c[h];if(x.isDirectionalLight){const M=i.directional[m];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),m++}else if(x.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),p++}else if(x.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(u),r.identity(),o.copy(x.matrixWorld),o.premultiply(u),r.extractRotation(o),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(u),f++}else if(x.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(u),_++}}}return{setup:a,setupView:l,state:i}}function P0(n){const t=new $M(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function o(d){e.push(d)}function r(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function XM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new P0(n),t.set(s,[a])):o>=r.length?(a=new P0(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const qM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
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
}`;function YM(n,t,e){let i=new Od;const s=new Xt,o=new Xt,r=new Oe,a=new x2({depthPacking:pg}),l=new M2,c={},d=e.maxTextureSize,m={[oo]:zn,[zn]:oo,[Ei]:Ei},f=new ro({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:qM,fragmentShader:jM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Cn;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qe(g,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wd;let h=this.type;this.render=function(b,E,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;const w=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Qs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const R=h!==fs&&this.type===fs,I=h===fs&&this.type!==fs;for(let A=0,U=b.length;A<U;A++){const B=b[A],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const H=k.getFrameExtents();if(s.multiply(H),o.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/H.x),s.x=o.x*H.x,k.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/H.y),s.y=o.y*H.y,k.mapSize.y=o.y)),k.map===null||R===!0||I===!0){const q=this.type!==fs?{minFilter:Rn,magFilter:Rn}:{};k.map!==null&&k.map.dispose(),k.map=new er(s.x,s.y,q),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const X=k.getViewportCount();for(let q=0;q<X;q++){const $=k.getViewport(q);r.set(o.x*$.x,o.y*$.y,o.x*$.z,o.y*$.w),F.viewport(r),k.updateMatrices(B,q),i=k.getFrustum(),M(E,C,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===fs&&v(k,C),k.needsUpdate=!1}h=this.type,u.needsUpdate=!1,n.setRenderTarget(w,S,P)};function v(b,E){const C=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new er(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(E,null,C,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(E,null,C,p,_,null)}function x(b,E,C,w){let S=null;const P=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const F=S.uuid,R=E.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let A=I[R];A===void 0&&(A=S.clone(),I[R]=A,E.addEventListener("dispose",y)),S=A}if(S.visible=E.visible,S.wireframe=E.wireframe,w===fs?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:m[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=n.properties.get(S);F.light=C}return S}function M(b,E,C,w,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===fs)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const R=t.update(b),I=b.material;if(Array.isArray(I)){const A=R.groups;for(let U=0,B=A.length;U<B;U++){const k=A[U],H=I[k.materialIndex];if(H&&H.visible){const X=x(b,H,w,S);b.onBeforeShadow(n,b,E,C,R,X,k),n.renderBufferDirect(C,null,R,X,b,k),b.onAfterShadow(n,b,E,C,R,X,k)}}}else if(I.visible){const A=x(b,I,w,S);b.onBeforeShadow(n,b,E,C,R,A,null),n.renderBufferDirect(C,null,R,A,b,null),b.onAfterShadow(n,b,E,C,R,A,null)}}const F=b.children;for(let R=0,I=F.length;R<I;R++)M(F[R],E,C,w,S)}function y(b){b.target.removeEventListener("dispose",y);for(const C in c){const w=c[C],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const ZM={[bu]:vu,[yu]:wu,[Su]:Tu,[la]:Eu,[vu]:bu,[wu]:yu,[Tu]:Su,[Eu]:la};function KM(n,t){function e(){let K=!1;const yt=new Oe;let wt=null;const kt=new Oe(0,0,0,0);return{setMask:function(bt){wt!==bt&&!K&&(n.colorMask(bt,bt,bt,bt),wt=bt)},setLocked:function(bt){K=bt},setClear:function(bt,mt,Lt,Wt,se){se===!0&&(bt*=Wt,mt*=Wt,Lt*=Wt),yt.set(bt,mt,Lt,Wt),kt.equals(yt)===!1&&(n.clearColor(bt,mt,Lt,Wt),kt.copy(yt))},reset:function(){K=!1,wt=null,kt.set(-1,0,0,0)}}}function i(){let K=!1,yt=!1,wt=null,kt=null,bt=null;return{setReversed:function(mt){if(yt!==mt){const Lt=t.get("EXT_clip_control");mt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),yt=mt;const Wt=bt;bt=null,this.setClear(Wt)}},getReversed:function(){return yt},setTest:function(mt){mt?Y(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(mt){wt!==mt&&!K&&(n.depthMask(mt),wt=mt)},setFunc:function(mt){if(yt&&(mt=ZM[mt]),kt!==mt){switch(mt){case bu:n.depthFunc(n.NEVER);break;case vu:n.depthFunc(n.ALWAYS);break;case yu:n.depthFunc(n.LESS);break;case la:n.depthFunc(n.LEQUAL);break;case Su:n.depthFunc(n.EQUAL);break;case Eu:n.depthFunc(n.GEQUAL);break;case wu:n.depthFunc(n.GREATER);break;case Tu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=mt}},setLocked:function(mt){K=mt},setClear:function(mt){bt!==mt&&(yt&&(mt=1-mt),n.clearDepth(mt),bt=mt)},reset:function(){K=!1,wt=null,kt=null,bt=null,yt=!1}}}function s(){let K=!1,yt=null,wt=null,kt=null,bt=null,mt=null,Lt=null,Wt=null,se=null;return{setTest:function(te){K||(te?Y(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(te){yt!==te&&!K&&(n.stencilMask(te),yt=te)},setFunc:function(te,je,Kt){(wt!==te||kt!==je||bt!==Kt)&&(n.stencilFunc(te,je,Kt),wt=te,kt=je,bt=Kt)},setOp:function(te,je,Kt){(mt!==te||Lt!==je||Wt!==Kt)&&(n.stencilOp(te,je,Kt),mt=te,Lt=je,Wt=Kt)},setLocked:function(te){K=te},setClear:function(te){se!==te&&(n.clearStencil(te),se=te)},reset:function(){K=!1,yt=null,wt=null,kt=null,bt=null,mt=null,Lt=null,Wt=null,se=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},m={},f=new WeakMap,p=[],g=null,_=!1,u=null,h=null,v=null,x=null,M=null,y=null,b=null,E=new jt(0,0,0),C=0,w=!1,S=null,P=null,F=null,R=null,I=null;const A=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,B=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=B>=2);let H=null,X={};const q=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),j=new Oe().fromArray(q),ct=new Oe().fromArray($);function at(K,yt,wt,kt){const bt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(K,mt),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<wt;Lt++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(yt+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return mt}const G={};G[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),r.setFunc(la),W(!1),z(Tf),Y(n.CULL_FACE),Et(Qs);function Y(K){d[K]!==!0&&(n.enable(K),d[K]=!0)}function Q(K){d[K]!==!1&&(n.disable(K),d[K]=!1)}function st(K,yt){return m[K]!==yt?(n.bindFramebuffer(K,yt),m[K]=yt,K===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=yt),K===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function J(K,yt){let wt=p,kt=!1;if(K){wt=f.get(yt),wt===void 0&&(wt=[],f.set(yt,wt));const bt=K.textures;if(wt.length!==bt.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Lt=bt.length;mt<Lt;mt++)wt[mt]=n.COLOR_ATTACHMENT0+mt;wt.length=bt.length,kt=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,kt=!0);kt&&n.drawBuffers(wt)}function dt(K){return g!==K?(n.useProgram(K),g=K,!0):!1}const vt={[No]:n.FUNC_ADD,[B1]:n.FUNC_SUBTRACT,[H1]:n.FUNC_REVERSE_SUBTRACT};vt[V1]=n.MIN,vt[G1]=n.MAX;const N={[W1]:n.ZERO,[$1]:n.ONE,[X1]:n.SRC_COLOR,[xu]:n.SRC_ALPHA,[J1]:n.SRC_ALPHA_SATURATE,[Z1]:n.DST_COLOR,[j1]:n.DST_ALPHA,[q1]:n.ONE_MINUS_SRC_COLOR,[Mu]:n.ONE_MINUS_SRC_ALPHA,[K1]:n.ONE_MINUS_DST_COLOR,[Y1]:n.ONE_MINUS_DST_ALPHA,[Q1]:n.CONSTANT_COLOR,[tg]:n.ONE_MINUS_CONSTANT_COLOR,[eg]:n.CONSTANT_ALPHA,[ng]:n.ONE_MINUS_CONSTANT_ALPHA};function Et(K,yt,wt,kt,bt,mt,Lt,Wt,se,te){if(K===Qs){_===!0&&(Q(n.BLEND),_=!1);return}if(_===!1&&(Y(n.BLEND),_=!0),K!==z1){if(K!==u||te!==w){if((h!==No||M!==No)&&(n.blendEquation(n.FUNC_ADD),h=No,M=No),te)switch(K){case Yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFunc(n.ONE,n.ONE);break;case Af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Af:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}v=null,x=null,y=null,b=null,E.set(0,0,0),C=0,u=K,w=te}return}bt=bt||yt,mt=mt||wt,Lt=Lt||kt,(yt!==h||bt!==M)&&(n.blendEquationSeparate(vt[yt],vt[bt]),h=yt,M=bt),(wt!==v||kt!==x||mt!==y||Lt!==b)&&(n.blendFuncSeparate(N[wt],N[kt],N[mt],N[Lt]),v=wt,x=kt,y=mt,b=Lt),(Wt.equals(E)===!1||se!==C)&&(n.blendColor(Wt.r,Wt.g,Wt.b,se),E.copy(Wt),C=se),u=K,w=!1}function O(K,yt){K.side===Ei?Q(n.CULL_FACE):Y(n.CULL_FACE);let wt=K.side===zn;yt&&(wt=!wt),W(wt),K.blending===Yo&&K.transparent===!1?Et(Qs):Et(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),r.setFunc(K.depthFunc),r.setTest(K.depthTest),r.setMask(K.depthWrite),o.setMask(K.colorWrite);const kt=K.stencilWrite;a.setTest(kt),kt&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),V(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(K){S!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),S=K)}function z(K){K!==N1?(Y(n.CULL_FACE),K!==P&&(K===Tf?n.cullFace(n.BACK):K===F1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),P=K}function nt(K){K!==F&&(U&&n.lineWidth(K),F=K)}function V(K,yt,wt){K?(Y(n.POLYGON_OFFSET_FILL),(R!==yt||I!==wt)&&(n.polygonOffset(yt,wt),R=yt,I=wt)):Q(n.POLYGON_OFFSET_FILL)}function Z(K){K?Y(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function pt(K){K===void 0&&(K=n.TEXTURE0+A-1),H!==K&&(n.activeTexture(K),H=K)}function _t(K,yt,wt){wt===void 0&&(H===null?wt=n.TEXTURE0+A-1:wt=H);let kt=X[wt];kt===void 0&&(kt={type:void 0,texture:void 0},X[wt]=kt),(kt.type!==K||kt.texture!==yt)&&(H!==wt&&(n.activeTexture(wt),H=wt),n.bindTexture(K,yt||G[K]),kt.type=K,kt.texture=yt)}function D(){const K=X[H];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function tt(){try{n.compressedTexImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function rt(){try{n.texSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ft(){try{n.texSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function lt(){try{n.compressedTexSubImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Mt(){try{n.texStorage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pt(){try{n.texStorage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Nt(){try{n.texImage2D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function gt(){try{n.texImage3D(...arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function At(K){j.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),j.copy(K))}function Bt(K){ct.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),ct.copy(K))}function Ut(K,yt){let wt=c.get(yt);wt===void 0&&(wt=new WeakMap,c.set(yt,wt));let kt=wt.get(K);kt===void 0&&(kt=n.getUniformBlockIndex(yt,K.name),wt.set(K,kt))}function xt(K,yt){const kt=c.get(yt).get(K);l.get(yt)!==kt&&(n.uniformBlockBinding(yt,kt,K.__bindingPointIndex),l.set(yt,kt))}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},H=null,X={},m={},f=new WeakMap,p=[],g=null,_=!1,u=null,h=null,v=null,x=null,M=null,y=null,b=null,E=new jt(0,0,0),C=0,w=!1,S=null,P=null,F=null,R=null,I=null,j.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Y,disable:Q,bindFramebuffer:st,drawBuffers:J,useProgram:dt,setBlending:Et,setMaterial:O,setFlipSided:W,setCullFace:z,setLineWidth:nt,setPolygonOffset:V,setScissorTest:Z,activeTexture:pt,bindTexture:_t,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:tt,texImage2D:Nt,texImage3D:gt,updateUBOMapping:Ut,uniformBlockBinding:xt,texStorage2D:Mt,texStorage3D:Pt,texSubImage2D:rt,texSubImage3D:ft,compressedTexSubImage2D:lt,compressedTexSubImage3D:Tt,scissor:At,viewport:Bt,reset:Ft}}function JM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,d=new WeakMap;let m;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return p?new OffscreenCanvas(D,T):ql("canvas")}function _(D,T,tt){let rt=1;const ft=_t(D);if((ft.width>tt||ft.height>tt)&&(rt=tt/Math.max(ft.width,ft.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const lt=Math.floor(rt*ft.width),Tt=Math.floor(rt*ft.height);m===void 0&&(m=g(lt,Tt));const Mt=T?g(lt,Tt):m;return Mt.width=lt,Mt.height=Tt,Mt.getContext("2d").drawImage(D,0,0,lt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+lt+"x"+Tt+")."),Mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function u(D){return D.generateMipmaps}function h(D){n.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(D,T,tt,rt,ft=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let lt=T;if(T===n.RED&&(tt===n.FLOAT&&(lt=n.R32F),tt===n.HALF_FLOAT&&(lt=n.R16F),tt===n.UNSIGNED_BYTE&&(lt=n.R8)),T===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(lt=n.R8UI),tt===n.UNSIGNED_SHORT&&(lt=n.R16UI),tt===n.UNSIGNED_INT&&(lt=n.R32UI),tt===n.BYTE&&(lt=n.R8I),tt===n.SHORT&&(lt=n.R16I),tt===n.INT&&(lt=n.R32I)),T===n.RG&&(tt===n.FLOAT&&(lt=n.RG32F),tt===n.HALF_FLOAT&&(lt=n.RG16F),tt===n.UNSIGNED_BYTE&&(lt=n.RG8)),T===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(lt=n.RG8UI),tt===n.UNSIGNED_SHORT&&(lt=n.RG16UI),tt===n.UNSIGNED_INT&&(lt=n.RG32UI),tt===n.BYTE&&(lt=n.RG8I),tt===n.SHORT&&(lt=n.RG16I),tt===n.INT&&(lt=n.RG32I)),T===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),tt===n.UNSIGNED_INT&&(lt=n.RGB32UI),tt===n.BYTE&&(lt=n.RGB8I),tt===n.SHORT&&(lt=n.RGB16I),tt===n.INT&&(lt=n.RGB32I)),T===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),tt===n.UNSIGNED_INT&&(lt=n.RGBA32UI),tt===n.BYTE&&(lt=n.RGBA8I),tt===n.SHORT&&(lt=n.RGBA16I),tt===n.INT&&(lt=n.RGBA32I)),T===n.RGB&&(tt===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),T===n.RGBA){const Tt=ft?Wl:he.getTransfer(rt);tt===n.FLOAT&&(lt=n.RGBA32F),tt===n.HALF_FLOAT&&(lt=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(lt=Tt===ge?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(D,T){let tt;return D?T===null||T===Qo||T===Ec?tt=n.DEPTH24_STENCIL8:T===Ji?tt=n.DEPTH32F_STENCIL8:T===Sc&&(tt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qo||T===Ec?tt=n.DEPTH_COMPONENT24:T===Ji?tt=n.DEPTH_COMPONENT32F:T===Sc&&(tt=n.DEPTH_COMPONENT16),tt}function y(D,T){return u(D)===!0||D.isFramebufferTexture&&D.minFilter!==Rn&&D.minFilter!==Ri?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function b(D){const T=D.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&d.delete(T)}function E(D){const T=D.target;T.removeEventListener("dispose",E),S(T)}function C(D){const T=i.get(D);if(T.__webglInit===void 0)return;const tt=D.source,rt=f.get(tt);if(rt){const ft=rt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(D),Object.keys(rt).length===0&&f.delete(tt)}i.remove(D)}function w(D){const T=i.get(D);n.deleteTexture(T.__webglTexture);const tt=D.source,rt=f.get(tt);delete rt[T.__cacheKey],r.memory.textures--}function S(D){const T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let ft=0;ft<T.__webglFramebuffer[rt].length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[rt][ft]);else n.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)n.deleteFramebuffer(T.__webglFramebuffer[rt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=D.textures;for(let rt=0,ft=tt.length;rt<ft;rt++){const lt=i.get(tt[rt]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),r.memory.textures--),i.remove(tt[rt])}i.remove(D)}let P=0;function F(){P=0}function R(){const D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function I(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function A(D,T){const tt=i.get(D);if(D.isVideoTexture&&Z(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&tt.__version!==D.version){const rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(tt,D,T);return}}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+T)}function U(D,T){const tt=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){G(tt,D,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+T)}function B(D,T){const tt=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){G(tt,D,T);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+T)}function k(D,T){const tt=i.get(D);if(D.version>0&&tt.__version!==D.version){Y(tt,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+T)}const H={[Cu]:n.REPEAT,[Wo]:n.CLAMP_TO_EDGE,[Pu]:n.MIRRORED_REPEAT},X={[Rn]:n.NEAREST,[dg]:n.NEAREST_MIPMAP_NEAREST,[Za]:n.NEAREST_MIPMAP_LINEAR,[Ri]:n.LINEAR,[bh]:n.LINEAR_MIPMAP_NEAREST,[$o]:n.LINEAR_MIPMAP_LINEAR},q={[gg]:n.NEVER,[yg]:n.ALWAYS,[_g]:n.LESS,[Op]:n.LEQUAL,[xg]:n.EQUAL,[vg]:n.GEQUAL,[Mg]:n.GREATER,[bg]:n.NOTEQUAL};function $(D,T){if(T.type===Ji&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ri||T.magFilter===bh||T.magFilter===Za||T.magFilter===$o||T.minFilter===Ri||T.minFilter===bh||T.minFilter===Za||T.minFilter===$o)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,H[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,H[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,H[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,X[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,q[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rn||T.minFilter!==Za&&T.minFilter!==$o||T.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function j(D,T){let tt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",b));const rt=T.source;let ft=f.get(rt);ft===void 0&&(ft={},f.set(rt,ft));const lt=I(T);if(lt!==D.__cacheKey){ft[lt]===void 0&&(ft[lt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,tt=!0),ft[lt].usedTimes++;const Tt=ft[D.__cacheKey];Tt!==void 0&&(ft[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(T)),D.__cacheKey=lt,D.__webglTexture=ft[lt].texture}return tt}function ct(D,T,tt){return Math.floor(Math.floor(D/tt)/T)}function at(D,T,tt,rt){const lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,tt,rt,T.data);else{lt.sort((gt,At)=>gt.start-At.start);let Tt=0;for(let gt=1;gt<lt.length;gt++){const At=lt[Tt],Bt=lt[gt],Ut=At.start+At.count,xt=ct(Bt.start,T.width,4),Ft=ct(At.start,T.width,4);Bt.start<=Ut+1&&xt===Ft&&ct(Bt.start+Bt.count-1,T.width,4)===xt?At.count=Math.max(At.count,Bt.start+Bt.count-At.start):(++Tt,lt[Tt]=Bt)}lt.length=Tt+1;const Mt=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let gt=0,At=lt.length;gt<At;gt++){const Bt=lt[gt],Ut=Math.floor(Bt.start/4),xt=Math.ceil(Bt.count/4),Ft=Ut%T.width,K=Math.floor(Ut/T.width),yt=xt,wt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,K),e.texSubImage2D(n.TEXTURE_2D,0,Ft,K,yt,wt,tt,rt,T.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function G(D,T,tt){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);const ft=j(D,T),lt=T.source;e.bindTexture(rt,D.__webglTexture,n.TEXTURE0+tt);const Tt=i.get(lt);if(lt.version!==Tt.__version||ft===!0){e.activeTexture(n.TEXTURE0+tt);const Mt=he.getPrimaries(he.workingColorSpace),Pt=T.colorSpace===qs?null:he.getPrimaries(T.colorSpace),Nt=T.colorSpace===qs||Mt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let gt=_(T.image,!1,s.maxTextureSize);gt=pt(T,gt);const At=o.convert(T.format,T.colorSpace),Bt=o.convert(T.type);let Ut=x(T.internalFormat,At,Bt,T.colorSpace,T.isVideoTexture);$(rt,T);let xt;const Ft=T.mipmaps,K=T.isVideoTexture!==!0,yt=Tt.__version===void 0||ft===!0,wt=lt.dataReady,kt=y(T,gt);if(T.isDepthTexture)Ut=M(T.format===Tc,T.type),yt&&(K?e.texStorage2D(n.TEXTURE_2D,1,Ut,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,gt.width,gt.height,0,At,Bt,null));else if(T.isDataTexture)if(Ft.length>0){K&&yt&&e.texStorage2D(n.TEXTURE_2D,kt,Ut,Ft[0].width,Ft[0].height);for(let bt=0,mt=Ft.length;bt<mt;bt++)xt=Ft[bt],K?wt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,xt.width,xt.height,At,Bt,xt.data):e.texImage2D(n.TEXTURE_2D,bt,Ut,xt.width,xt.height,0,At,Bt,xt.data);T.generateMipmaps=!1}else K?(yt&&e.texStorage2D(n.TEXTURE_2D,kt,Ut,gt.width,gt.height),wt&&at(T,gt,At,Bt)):e.texImage2D(n.TEXTURE_2D,0,Ut,gt.width,gt.height,0,At,Bt,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){K&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,Ut,Ft[0].width,Ft[0].height,gt.depth);for(let bt=0,mt=Ft.length;bt<mt;bt++)if(xt=Ft[bt],T.format!==Ci)if(At!==null)if(K){if(wt)if(T.layerUpdates.size>0){const Lt=r0(xt.width,xt.height,T.format,T.type);for(const Wt of T.layerUpdates){const se=xt.data.subarray(Wt*Lt/xt.data.BYTES_PER_ELEMENT,(Wt+1)*Lt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,Wt,xt.width,xt.height,1,At,se)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,xt.width,xt.height,gt.depth,At,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,Ut,xt.width,xt.height,gt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,xt.width,xt.height,gt.depth,At,Bt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,Ut,xt.width,xt.height,gt.depth,0,At,Bt,xt.data)}else{K&&yt&&e.texStorage2D(n.TEXTURE_2D,kt,Ut,Ft[0].width,Ft[0].height);for(let bt=0,mt=Ft.length;bt<mt;bt++)xt=Ft[bt],T.format!==Ci?At!==null?K?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,xt.width,xt.height,At,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?wt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,xt.width,xt.height,At,Bt,xt.data):e.texImage2D(n.TEXTURE_2D,bt,Ut,xt.width,xt.height,0,At,Bt,xt.data)}else if(T.isDataArrayTexture)if(K){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,Ut,gt.width,gt.height,gt.depth),wt)if(T.layerUpdates.size>0){const bt=r0(gt.width,gt.height,T.format,T.type);for(const mt of T.layerUpdates){const Lt=gt.data.subarray(mt*bt/gt.data.BYTES_PER_ELEMENT,(mt+1)*bt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,gt.width,gt.height,1,At,Bt,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,At,Bt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,gt.width,gt.height,gt.depth,0,At,Bt,gt.data);else if(T.isData3DTexture)K?(yt&&e.texStorage3D(n.TEXTURE_3D,kt,Ut,gt.width,gt.height,gt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,At,Bt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,gt.width,gt.height,gt.depth,0,At,Bt,gt.data);else if(T.isFramebufferTexture){if(yt)if(K)e.texStorage2D(n.TEXTURE_2D,kt,Ut,gt.width,gt.height);else{let bt=gt.width,mt=gt.height;for(let Lt=0;Lt<kt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Ut,bt,mt,0,At,Bt,null),bt>>=1,mt>>=1}}else if(Ft.length>0){if(K&&yt){const bt=_t(Ft[0]);e.texStorage2D(n.TEXTURE_2D,kt,Ut,bt.width,bt.height)}for(let bt=0,mt=Ft.length;bt<mt;bt++)xt=Ft[bt],K?wt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,At,Bt,xt):e.texImage2D(n.TEXTURE_2D,bt,Ut,At,Bt,xt);T.generateMipmaps=!1}else if(K){if(yt){const bt=_t(gt);e.texStorage2D(n.TEXTURE_2D,kt,Ut,bt.width,bt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Bt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,At,Bt,gt);u(T)&&h(rt),Tt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Y(D,T,tt){if(T.image.length!==6)return;const rt=j(D,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+tt);const lt=i.get(ft);if(ft.version!==lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+tt);const Tt=he.getPrimaries(he.workingColorSpace),Mt=T.colorSpace===qs?null:he.getPrimaries(T.colorSpace),Pt=T.colorSpace===qs||Tt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,At=[];for(let mt=0;mt<6;mt++)!Nt&&!gt?At[mt]=_(T.image[mt],!0,s.maxCubemapSize):At[mt]=gt?T.image[mt].image:T.image[mt],At[mt]=pt(T,At[mt]);const Bt=At[0],Ut=o.convert(T.format,T.colorSpace),xt=o.convert(T.type),Ft=x(T.internalFormat,Ut,xt,T.colorSpace),K=T.isVideoTexture!==!0,yt=lt.__version===void 0||rt===!0,wt=ft.dataReady;let kt=y(T,Bt);$(n.TEXTURE_CUBE_MAP,T);let bt;if(Nt){K&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ft,Bt.width,Bt.height);for(let mt=0;mt<6;mt++){bt=At[mt].mipmaps;for(let Lt=0;Lt<bt.length;Lt++){const Wt=bt[Lt];T.format!==Ci?Ut!==null?K?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,Wt.width,Wt.height,Ut,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,Ft,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,Wt.width,Wt.height,Ut,xt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,Ft,Wt.width,Wt.height,0,Ut,xt,Wt.data)}}}else{if(bt=T.mipmaps,K&&yt){bt.length>0&&kt++;const mt=_t(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(gt){K?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,At[mt].width,At[mt].height,Ut,xt,At[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ft,At[mt].width,At[mt].height,0,Ut,xt,At[mt].data);for(let Lt=0;Lt<bt.length;Lt++){const se=bt[Lt].image[mt].image;K?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,se.width,se.height,Ut,xt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,Ft,se.width,se.height,0,Ut,xt,se.data)}}else{K?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Ut,xt,At[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ft,Ut,xt,At[mt]);for(let Lt=0;Lt<bt.length;Lt++){const Wt=bt[Lt];K?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,Ut,xt,Wt.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,Ft,Ut,xt,Wt.image[mt])}}}u(T)&&h(n.TEXTURE_CUBE_MAP),lt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Q(D,T,tt,rt,ft,lt){const Tt=o.convert(tt.format,tt.colorSpace),Mt=o.convert(tt.type),Pt=x(tt.internalFormat,Tt,Mt,tt.colorSpace),Nt=i.get(T),gt=i.get(tt);if(gt.__renderTarget=T,!Nt.__hasExternalTextures){const At=Math.max(1,T.width>>lt),Bt=Math.max(1,T.height>>lt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,lt,Pt,At,Bt,T.depth,0,Tt,Mt,null):e.texImage2D(ft,lt,Pt,At,Bt,0,Tt,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),V(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,ft,gt.__webglTexture,0,nt(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,ft,gt.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(D,T,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){const rt=T.depthTexture,ft=rt&&rt.isDepthTexture?rt.type:null,lt=M(T.stencilBuffer,ft),Tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=nt(T);V(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,lt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,lt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,D)}else{const rt=T.textures;for(let ft=0;ft<rt.length;ft++){const lt=rt[ft],Tt=o.convert(lt.format,lt.colorSpace),Mt=o.convert(lt.type),Pt=x(lt.internalFormat,Tt,Mt,lt.colorSpace),Nt=nt(T);tt&&V(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Pt,T.width,T.height):V(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=i.get(T.depthTexture);rt.__renderTarget=T,(!rt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),A(T.depthTexture,0);const ft=rt.__webglTexture,lt=nt(T);if(T.depthTexture.format===wc)V(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(T.depthTexture.format===Tc)V(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function dt(D){const T=i.get(D),tt=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const rt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){const ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",ft)};rt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=rt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const rt=D.texture.mipmaps;rt&&rt.length>0?J(T.__webglFramebuffer[0],D):J(T.__webglFramebuffer,D)}else if(tt){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),st(T.__webglDepthbuffer[rt],D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,lt)}}else{const rt=D.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),st(T.__webglDepthbuffer,D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,lt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(D,T,tt){const rt=i.get(D);T!==void 0&&Q(rt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&dt(D)}function N(D){const T=D.texture,tt=i.get(D),rt=i.get(T);D.addEventListener("dispose",E);const ft=D.textures,lt=D.isWebGLCubeRenderTarget===!0,Tt=ft.length>1;if(Tt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,r.memory.textures++),lt){tt.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Mt]=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)tt.__webglFramebuffer[Mt][Pt]=n.createFramebuffer()}else tt.__webglFramebuffer[Mt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)tt.__webglFramebuffer[Mt]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let Mt=0,Pt=ft.length;Mt<Pt;Mt++){const Nt=i.get(ft[Mt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&V(D)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ft.length;Mt++){const Pt=ft[Mt];tt.__webglColorRenderbuffer[Mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[Mt]);const Nt=o.convert(Pt.format,Pt.colorSpace),gt=o.convert(Pt.type),At=x(Pt.internalFormat,Nt,gt,Pt.colorSpace,D.isXRRenderTarget===!0),Bt=nt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,At,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[Mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),st(tt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),$(n.TEXTURE_CUBE_MAP,T);for(let Mt=0;Mt<6;Mt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)Q(tt.__webglFramebuffer[Mt][Pt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt);else Q(tt.__webglFramebuffer[Mt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);u(T)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let Mt=0,Pt=ft.length;Mt<Pt;Mt++){const Nt=ft[Mt],gt=i.get(Nt);let At=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(At=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,gt.__webglTexture),$(At,Nt),Q(tt.__webglFramebuffer,D,Nt,n.COLOR_ATTACHMENT0+Mt,At,0),u(Nt)&&h(At)}e.unbindTexture()}else{let Mt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Mt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,rt.__webglTexture),$(Mt,T),T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)Q(tt.__webglFramebuffer[Pt],D,T,n.COLOR_ATTACHMENT0,Mt,Pt);else Q(tt.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,Mt,0);u(T)&&h(Mt),e.unbindTexture()}D.depthBuffer&&dt(D)}function Et(D){const T=D.textures;for(let tt=0,rt=T.length;tt<rt;tt++){const ft=T[tt];if(u(ft)){const lt=v(D),Tt=i.get(ft).__webglTexture;e.bindTexture(lt,Tt),h(lt),e.unbindTexture()}}}const O=[],W=[];function z(D){if(D.samples>0){if(V(D)===!1){const T=D.textures,tt=D.width,rt=D.height;let ft=n.COLOR_BUFFER_BIT;const lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(D),Mt=T.length>1;if(Mt)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const Pt=D.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),Mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Nt]);const gt=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,tt,rt,0,0,tt,rt,ft,n.NEAREST),l===!0&&(O.length=0,W.length=0,O.push(n.COLOR_ATTACHMENT0+Nt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(O.push(lt),W.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Mt)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Nt]);const gt=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function nt(D){return Math.min(s.maxSamples,D.samples)}function V(D){const T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Z(D){const T=r.render.frame;d.get(D)!==T&&(d.set(D,T),D.update())}function pt(D,T){const tt=D.colorSpace,rt=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||tt!==da&&tt!==qs&&(he.getTransfer(tt)===ge?(rt!==Ci||ft!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function _t(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=F,this.setTexture2D=A,this.setTexture2DArray=U,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=vt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=V}function QM(n,t){function e(i,s=qs){let o;const r=he.getTransfer(s);if(i===ns)return n.UNSIGNED_BYTE;if(i===Rd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ip)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pp)return n.BYTE;if(i===Dp)return n.SHORT;if(i===Sc)return n.UNSIGNED_SHORT;if(i===Ad)return n.INT;if(i===Qo)return n.UNSIGNED_INT;if(i===Ji)return n.FLOAT;if(i===Ic)return n.HALF_FLOAT;if(i===Up)return n.ALPHA;if(i===kp)return n.RGB;if(i===Ci)return n.RGBA;if(i===wc)return n.DEPTH_COMPONENT;if(i===Tc)return n.DEPTH_STENCIL;if(i===Pd)return n.RED;if(i===Dd)return n.RED_INTEGER;if(i===Np)return n.RG;if(i===Ld)return n.RG_INTEGER;if(i===Id)return n.RGBA_INTEGER;if(i===Cl||i===Pl||i===Dl||i===Ll)if(r===ge)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Cl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ll)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Cl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ll)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Du||i===Lu||i===Iu||i===Uu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Du)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Iu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ku||i===Nu||i===Fu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ku||i===Nu)return r===ge?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Fu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ou||i===zu||i===Bu||i===Hu||i===Vu||i===Gu||i===Wu||i===$u||i===Xu||i===qu||i===ju||i===Yu||i===Zu||i===Ku)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ou)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ju)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zu)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ku)return r===ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ju||i===Qu||i===td)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Ju)return r===ge?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===td)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ed||i===nd||i===id||i===sd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===ed)return o.COMPRESSED_RED_RGTC1_EXT;if(i===nd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===id)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ec?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`;class nb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Qp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ro({vertexShader:tb,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new Uc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ib extends ir{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,m=null,f=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",u=new nb,h={},v=e.getContextAttributes();let x=null,M=null;const y=[],b=[],E=new Xt;let C=null;const w=new si;w.viewport=new Oe;const S=new si;S.viewport=new Oe;const P=[w,S],F=new S2;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=y[G];return Y===void 0&&(Y=new Hh,y[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=y[G];return Y===void 0&&(Y=new Hh,y[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=y[G];return Y===void 0&&(Y=new Hh,y[G]=Y),Y.getHandSpace()};function A(G){const Y=b.indexOf(G.inputSource);if(Y===-1)return;const Q=y[Y];Q!==void 0&&(Q.update(G.inputSource,G.frame,c||r),Q.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",B);for(let G=0;G<y.length;G++){const Y=b[G];Y!==null&&(b[G]=null,y[G].disconnect(Y))}R=null,I=null,u.reset();for(const G in h)delete h[G];t.setRenderTarget(x),p=null,f=null,m=null,s=null,M=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",U),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,st=null,J=null;v.depth&&(J=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=v.stencil?Tc:wc,st=v.stencil?Ec:Qo);const dt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:o};m=this.getBinding(),f=m.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new er(f.textureWidth,f.textureHeight,{format:Ci,type:ns,depthTexture:new Jp(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new er(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function B(G){for(let Y=0;Y<G.removed.length;Y++){const Q=G.removed[Y],st=b.indexOf(Q);st>=0&&(b[st]=null,y[st].disconnect(Q))}for(let Y=0;Y<G.added.length;Y++){const Q=G.added[Y];let st=b.indexOf(Q);if(st===-1){for(let dt=0;dt<y.length;dt++)if(dt>=b.length){b.push(Q),st=dt;break}else if(b[dt]===null){b[dt]=Q,st=dt;break}if(st===-1)break}const J=y[st];J&&J.connect(Q)}}const k=new ot,H=new ot;function X(G,Y,Q){k.setFromMatrixPosition(Y.matrixWorld),H.setFromMatrixPosition(Q.matrixWorld);const st=k.distanceTo(H),J=Y.projectionMatrix.elements,dt=Q.projectionMatrix.elements,vt=J[14]/(J[10]-1),N=J[14]/(J[10]+1),Et=(J[9]+1)/J[5],O=(J[9]-1)/J[5],W=(J[8]-1)/J[0],z=(dt[8]+1)/dt[0],nt=vt*W,V=vt*z,Z=st/(-W+z),pt=Z*-W;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(pt),G.translateZ(Z),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),J[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const _t=vt+Z,D=N+Z,T=nt-pt,tt=V+(st-pt),rt=Et*N/D*_t,ft=O*N/D*_t;G.projectionMatrix.makePerspective(T,tt,rt,ft,_t,D),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function q(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Y=G.near,Q=G.far;u.texture!==null&&(u.depthNear>0&&(Y=u.depthNear),u.depthFar>0&&(Q=u.depthFar)),F.near=S.near=w.near=Y,F.far=S.far=w.far=Q,(R!==F.near||I!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,I=F.far),F.layers.mask=G.layers.mask|6,w.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const st=G.parent,J=F.cameras;q(F,st);for(let dt=0;dt<J.length;dt++)q(J[dt],st);J.length===2?X(F,w,S):F.projectionMatrix.copy(w.projectionMatrix),$(G,F,st)};function $(G,Y,Q){Q===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(Q.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ac*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(F)},this.getCameraTexture=function(G){return h[G]};let j=null;function ct(G,Y){if(d=Y.getViewerPose(c||r),g=Y,d!==null){const Q=d.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let st=!1;Q.length!==F.cameras.length&&(F.cameras.length=0,st=!0);for(let N=0;N<Q.length;N++){const Et=Q[N];let O=null;if(p!==null)O=p.getViewport(Et);else{const z=m.getViewSubImage(f,Et);O=z.viewport,N===0&&(t.setRenderTargetTextures(M,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(M))}let W=P[N];W===void 0&&(W=new si,W.layers.enable(N),W.viewport=new Oe,P[N]=W),W.matrix.fromArray(Et.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Et.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(O.x,O.y,O.width,O.height),N===0&&(F.matrix.copy(W.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),st===!0&&F.cameras.push(W)}const J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();const N=m.getDepthInformation(Q[0]);N&&N.isValid&&N.texture&&u.init(N,s.renderState)}if(J&&J.includes("camera-access")&&_){t.state.unbindTexture(),m=i.getBinding();for(let N=0;N<Q.length;N++){const Et=Q[N].camera;if(Et){let O=h[Et];O||(O=new Qp,h[Et]=O);const W=m.getCameraImage(Et);O.sourceTexture=W}}}}for(let Q=0;Q<y.length;Q++){const st=b[Q],J=y[Q];st!==null&&J!==void 0&&J.update(st,Y,c||r)}j&&j(G,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}const at=new nm;at.setAnimationLoop(ct),this.setAnimationLoop=function(G){j=G},this.dispose=function(){}}}const Mo=new is,sb=new Ee;function ob(n,t){function e(u,h){u.matrixAutoUpdate===!0&&u.updateMatrix(),h.value.copy(u.matrix)}function i(u,h){h.color.getRGB(u.fogColor.value,$p(n)),h.isFog?(u.fogNear.value=h.near,u.fogFar.value=h.far):h.isFogExp2&&(u.fogDensity.value=h.density)}function s(u,h,v,x,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(u,h):h.isMeshToonMaterial?(o(u,h),m(u,h)):h.isMeshPhongMaterial?(o(u,h),d(u,h)):h.isMeshStandardMaterial?(o(u,h),f(u,h),h.isMeshPhysicalMaterial&&p(u,h,M)):h.isMeshMatcapMaterial?(o(u,h),g(u,h)):h.isMeshDepthMaterial?o(u,h):h.isMeshDistanceMaterial?(o(u,h),_(u,h)):h.isMeshNormalMaterial?o(u,h):h.isLineBasicMaterial?(r(u,h),h.isLineDashedMaterial&&a(u,h)):h.isPointsMaterial?l(u,h,v,x):h.isSpriteMaterial?c(u,h):h.isShadowMaterial?(u.color.value.copy(h.color),u.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(u,h){u.opacity.value=h.opacity,h.color&&u.diffuse.value.copy(h.color),h.emissive&&u.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(u.map.value=h.map,e(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.bumpMap&&(u.bumpMap.value=h.bumpMap,e(h.bumpMap,u.bumpMapTransform),u.bumpScale.value=h.bumpScale,h.side===zn&&(u.bumpScale.value*=-1)),h.normalMap&&(u.normalMap.value=h.normalMap,e(h.normalMap,u.normalMapTransform),u.normalScale.value.copy(h.normalScale),h.side===zn&&u.normalScale.value.negate()),h.displacementMap&&(u.displacementMap.value=h.displacementMap,e(h.displacementMap,u.displacementMapTransform),u.displacementScale.value=h.displacementScale,u.displacementBias.value=h.displacementBias),h.emissiveMap&&(u.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,u.emissiveMapTransform)),h.specularMap&&(u.specularMap.value=h.specularMap,e(h.specularMap,u.specularMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest);const v=t.get(h),x=v.envMap,M=v.envMapRotation;x&&(u.envMap.value=x,Mo.copy(M),Mo.x*=-1,Mo.y*=-1,Mo.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mo.y*=-1,Mo.z*=-1),u.envMapRotation.value.setFromMatrix4(sb.makeRotationFromEuler(Mo)),u.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=h.reflectivity,u.ior.value=h.ior,u.refractionRatio.value=h.refractionRatio),h.lightMap&&(u.lightMap.value=h.lightMap,u.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,u.lightMapTransform)),h.aoMap&&(u.aoMap.value=h.aoMap,u.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,u.aoMapTransform))}function r(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,h.map&&(u.map.value=h.map,e(h.map,u.mapTransform))}function a(u,h){u.dashSize.value=h.dashSize,u.totalSize.value=h.dashSize+h.gapSize,u.scale.value=h.scale}function l(u,h,v,x){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.size.value=h.size*v,u.scale.value=x*.5,h.map&&(u.map.value=h.map,e(h.map,u.uvTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function c(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.rotation.value=h.rotation,h.map&&(u.map.value=h.map,e(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function d(u,h){u.specular.value.copy(h.specular),u.shininess.value=Math.max(h.shininess,1e-4)}function m(u,h){h.gradientMap&&(u.gradientMap.value=h.gradientMap)}function f(u,h){u.metalness.value=h.metalness,h.metalnessMap&&(u.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,u.metalnessMapTransform)),u.roughness.value=h.roughness,h.roughnessMap&&(u.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,u.roughnessMapTransform)),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)}function p(u,h,v){u.ior.value=h.ior,h.sheen>0&&(u.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),u.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(u.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,u.sheenColorMapTransform)),h.sheenRoughnessMap&&(u.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,u.sheenRoughnessMapTransform))),h.clearcoat>0&&(u.clearcoat.value=h.clearcoat,u.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(u.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,u.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(u.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===zn&&u.clearcoatNormalScale.value.negate())),h.dispersion>0&&(u.dispersion.value=h.dispersion),h.iridescence>0&&(u.iridescence.value=h.iridescence,u.iridescenceIOR.value=h.iridescenceIOR,u.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(u.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,u.iridescenceMapTransform)),h.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),h.transmission>0&&(u.transmission.value=h.transmission,u.transmissionSamplerMap.value=v.texture,u.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(u.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,u.transmissionMapTransform)),u.thickness.value=h.thickness,h.thicknessMap&&(u.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=h.attenuationDistance,u.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(u.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(u.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=h.specularIntensity,u.specularColor.value.copy(h.specularColor),h.specularColorMap&&(u.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,u.specularColorMapTransform)),h.specularIntensityMap&&(u.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,h){h.matcap&&(u.matcap.value=h.matcap)}function _(u,h){const v=t.get(h).light;u.referencePosition.value.setFromMatrixPosition(v.matrixWorld),u.nearDistance.value=v.shadow.camera.near,u.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rb(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const M=x.program;i.uniformBlockBinding(v,M)}function c(v,x){let M=s[v.id];M===void 0&&(g(v),M=d(v),s[v.id]=M,v.addEventListener("dispose",u));const y=x.program;i.updateUBOMapping(v,y);const b=t.render.frame;o[v.id]!==b&&(f(v),o[v.id]=b)}function d(v){const x=m();v.__bindingPointIndex=x;const M=n.createBuffer(),y=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function m(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],M=v.uniforms,y=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,E=M.length;b<E;b++){const C=Array.isArray(M[b])?M[b]:[M[b]];for(let w=0,S=C.length;w<S;w++){const P=C[w];if(p(P,b,w,y)===!0){const F=P.__offset,R=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let A=0;A<R.length;A++){const U=R[A],B=_(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,F+I,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,x,M,y){const b=v.value,E=x+"_"+M;if(y[E]===void 0)return typeof b=="number"||typeof b=="boolean"?y[E]=b:y[E]=b.clone(),!0;{const C=y[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return y[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(v){const x=v.uniforms;let M=0;const y=16;for(let E=0,C=x.length;E<C;E++){const w=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,P=w.length;S<P;S++){const F=w[S],R=Array.isArray(F.value)?F.value:[F.value];for(let I=0,A=R.length;I<A;I++){const U=R[I],B=_(U),k=M%y,H=k%B.boundary,X=k+H;M+=H,X!==0&&y-X<B.storage&&(M+=y-X),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=B.storage}}}const b=M%y;return b>0&&(M+=y-b),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function u(v){const x=v.target;x.removeEventListener("dispose",u);const M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function h(){for(const v in s)n.deleteBuffer(s[v]);r=[],s={},o={}}return{bind:l,update:c,dispose:h}}class ab{constructor(t={}){const{canvas:e=zg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),_=new Int32Array(4);let u=null,h=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=to,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let y=!1;this._outputColorSpace=Sn;let b=0,E=0,C=null,w=-1,S=null;const P=new Oe,F=new Oe;let R=null;const I=new jt(0);let A=0,U=e.width,B=e.height,k=1,H=null,X=null;const q=new Oe(0,0,U,B),$=new Oe(0,0,U,B);let j=!1;const ct=new Od;let at=!1,G=!1;const Y=new Ee,Q=new ot,st=new Oe,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function vt(){return C===null?k:1}let N=i;function Et(L,et){return e.getContext(L,et)}try{const L={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ed}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),N===null){const et="webgl2";if(N=Et(et,L),N===null)throw Et(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let O,W,z,nt,V,Z,pt,_t,D,T,tt,rt,ft,lt,Tt,Mt,Pt,Nt,gt,At,Bt,Ut,xt,Ft;function K(){O=new _3(N),O.init(),Ut=new QM(N,O),W=new h3(N,O,t,Ut),z=new KM(N,O),W.reversedDepthBuffer&&f&&z.buffers.depth.setReversed(!0),nt=new b3(N),V=new OM,Z=new JM(N,O,z,V,W,Ut,nt),pt=new d3(M),_t=new g3(M),D=new T2(N),xt=new c3(N,D),T=new x3(N,D,nt,xt),tt=new y3(N,T,D,nt),gt=new v3(N,W,Z),Mt=new u3(V),rt=new FM(M,pt,_t,O,W,xt,Mt),ft=new ob(M,V),lt=new BM,Tt=new XM(O),Nt=new a3(M,pt,_t,z,tt,p,l),Pt=new YM(M,tt,W),Ft=new rb(N,nt,W,z),At=new l3(N,O,nt),Bt=new M3(N,O,nt),nt.programs=rt.programs,M.capabilities=W,M.extensions=O,M.properties=V,M.renderLists=lt,M.shadowMap=Pt,M.state=z,M.info=nt}K();const yt=new ib(M,N);this.xr=yt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const L=O.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=O.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(U,B,!1))},this.getSize=function(L){return L.set(U,B)},this.setSize=function(L,et,ht=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,B=et,e.width=Math.floor(L*k),e.height=Math.floor(et*k),ht===!0&&(e.style.width=L+"px",e.style.height=et+"px"),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(U*k,B*k).floor()},this.setDrawingBufferSize=function(L,et,ht){U=L,B=et,k=ht,e.width=Math.floor(L*ht),e.height=Math.floor(et*ht),this.setViewport(0,0,L,et)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(q)},this.setViewport=function(L,et,ht,ut){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,et,ht,ut),z.viewport(P.copy(q).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy($)},this.setScissor=function(L,et,ht,ut){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,et,ht,ut),z.scissor(F.copy($).multiplyScalar(k).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(L){z.setScissorTest(j=L)},this.setOpaqueSort=function(L){H=L},this.setTransparentSort=function(L){X=L},this.getClearColor=function(L){return L.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,ht=!0){let ut=0;if(L){let it=!1;if(C!==null){const St=C.texture.format;it=St===Id||St===Ld||St===Dd}if(it){const St=C.texture.type,It=St===ns||St===Qo||St===Sc||St===Ec||St===Rd||St===Cd,Ht=Nt.getClearColor(),Ot=Nt.getClearAlpha(),qt=Ht.r,Yt=Ht.g,Gt=Ht.b;It?(g[0]=qt,g[1]=Yt,g[2]=Gt,g[3]=Ot,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=qt,_[1]=Yt,_[2]=Gt,_[3]=Ot,N.clearBufferiv(N.COLOR,0,_))}else ut|=N.COLOR_BUFFER_BIT}et&&(ut|=N.DEPTH_BUFFER_BIT),ht&&(ut|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Nt.dispose(),lt.dispose(),Tt.dispose(),V.dispose(),pt.dispose(),_t.dispose(),tt.dispose(),xt.dispose(),Ft.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Kt),yt.removeEventListener("sessionend",ae),Ne.stop()};function wt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const L=nt.autoReset,et=Pt.enabled,ht=Pt.autoUpdate,ut=Pt.needsUpdate,it=Pt.type;K(),nt.autoReset=L,Pt.enabled=et,Pt.autoUpdate=ht,Pt.needsUpdate=ut,Pt.type=it}function bt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function mt(L){const et=L.target;et.removeEventListener("dispose",mt),Lt(et)}function Lt(L){Wt(L),V.remove(L)}function Wt(L){const et=V.get(L).programs;et!==void 0&&(et.forEach(function(ht){rt.releaseProgram(ht)}),L.isShaderMaterial&&rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,ht,ut,it,St){et===null&&(et=J);const It=it.isMesh&&it.matrixWorld.determinant()<0,Ht=ho(L,et,ht,ut,it);z.setMaterial(ut,It);let Ot=ht.index,qt=1;if(ut.wireframe===!0){if(Ot=T.getWireframeAttribute(ht),Ot===void 0)return;qt=2}const Yt=ht.drawRange,Gt=ht.attributes.position;let ie=Yt.start*qt,pe=(Yt.start+Yt.count)*qt;St!==null&&(ie=Math.max(ie,St.start*qt),pe=Math.min(pe,(St.start+St.count)*qt)),Ot!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Ot.count)):Gt!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,Gt.count));const Fe=pe-ie;if(Fe<0||Fe===1/0)return;xt.setup(it,ut,Ht,ht,Ot);let we,xe=At;if(Ot!==null&&(we=D.get(Ot),xe=Bt,xe.setIndex(we)),it.isMesh)ut.wireframe===!0?(z.setLineWidth(ut.wireframeLinewidth*vt()),xe.setMode(N.LINES)):xe.setMode(N.TRIANGLES);else if(it.isLine){let $t=ut.linewidth;$t===void 0&&($t=1),z.setLineWidth($t*vt()),it.isLineSegments?xe.setMode(N.LINES):it.isLineLoop?xe.setMode(N.LINE_LOOP):xe.setMode(N.LINE_STRIP)}else it.isPoints?xe.setMode(N.POINTS):it.isSprite&&xe.setMode(N.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)Rc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))xe.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const $t=it._multiDrawStarts,Le=it._multiDrawCounts,ce=it._multiDrawCount,Bn=Ot?D.get(Ot).bytesPerElement:1,dr=V.get(ut).currentProgram.getUniforms();for(let Hn=0;Hn<ce;Hn++)dr.setValue(N,"_gl_DrawID",Hn),xe.render($t[Hn]/Bn,Le[Hn])}else if(it.isInstancedMesh)xe.renderInstances(ie,Fe,it.count);else if(ht.isInstancedBufferGeometry){const $t=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Le=Math.min(ht.instanceCount,$t);xe.renderInstances(ie,Fe,Le)}else xe.render(ie,Fe)};function se(L,et,ht){L.transparent===!0&&L.side===Ei&&L.forceSinglePass===!1?(L.side=zn,L.needsUpdate=!0,ws(L,et,ht),L.side=oo,L.needsUpdate=!0,ws(L,et,ht),L.side=Ei):ws(L,et,ht)}this.compile=function(L,et,ht=null){ht===null&&(ht=L),h=Tt.get(ht),h.init(et),x.push(h),ht.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(h.pushLight(it),it.castShadow&&h.pushShadow(it))}),L!==ht&&L.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(h.pushLight(it),it.castShadow&&h.pushShadow(it))}),h.setupLights();const ut=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const St=it.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){const Ht=St[It];se(Ht,ht,it),ut.add(Ht)}else se(St,ht,it),ut.add(St)}),h=x.pop(),ut},this.compileAsync=function(L,et,ht=null){const ut=this.compile(L,et,ht);return new Promise(it=>{function St(){if(ut.forEach(function(It){V.get(It).currentProgram.isReady()&&ut.delete(It)}),ut.size===0){it(L);return}setTimeout(St,10)}O.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let te=null;function je(L){te&&te(L)}function Kt(){Ne.stop()}function ae(){Ne.start()}const Ne=new nm;Ne.setAnimationLoop(je),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(L){te=L,yt.setAnimationLoop(L),L===null?Ne.stop():Ne.start()},yt.addEventListener("sessionstart",Kt),yt.addEventListener("sessionend",ae),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(et),et=yt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,et,C),h=Tt.get(L,x.length),h.init(et),x.push(h),Y.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),ct.setFromProjectionMatrix(Y,Qi,et.reversedDepth),G=this.localClippingEnabled,at=Mt.init(this.clippingPlanes,G),u=lt.get(L,v.length),u.init(),v.push(u),yt.enabled===!0&&yt.isPresenting===!0){const St=M.xr.getDepthSensingMesh();St!==null&&ui(St,et,-1/0,M.sortObjects)}ui(L,et,0,M.sortObjects),u.finish(),M.sortObjects===!0&&u.sort(H,X),dt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,dt&&Nt.addToRenderList(u,L),this.info.render.frame++,at===!0&&Mt.beginShadows();const ht=h.state.shadowsArray;Pt.render(ht,L,et),at===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=u.opaque,it=u.transmissive;if(h.setupLights(),et.isArrayCamera){const St=et.cameras;if(it.length>0)for(let It=0,Ht=St.length;It<Ht;It++){const Ot=St[It];di(ut,it,L,Ot)}dt&&Nt.render(L);for(let It=0,Ht=St.length;It<Ht;It++){const Ot=St[It];Pn(u,L,Ot,Ot.viewport)}}else it.length>0&&di(ut,it,L,et),dt&&Nt.render(L),Pn(u,L,et);C!==null&&E===0&&(Z.updateMultisampleRenderTarget(C),Z.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(M,L,et),xt.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(h=x[x.length-1],at===!0&&Mt.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?u=v[v.length-1]:u=null};function ui(L,et,ht,ut){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)ht=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)h.pushLight(L),L.castShadow&&h.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ct.intersectsSprite(L)){ut&&st.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Y);const It=tt.update(L),Ht=L.material;Ht.visible&&u.push(L,It,Ht,ht,st.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ct.intersectsObject(L))){const It=tt.update(L),Ht=L.material;if(ut&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),st.copy(L.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),st.copy(It.boundingSphere.center)),st.applyMatrix4(L.matrixWorld).applyMatrix4(Y)),Array.isArray(Ht)){const Ot=It.groups;for(let qt=0,Yt=Ot.length;qt<Yt;qt++){const Gt=Ot[qt],ie=Ht[Gt.materialIndex];ie&&ie.visible&&u.push(L,It,ie,ht,st.z,Gt)}}else Ht.visible&&u.push(L,It,Ht,ht,st.z,null)}}const St=L.children;for(let It=0,Ht=St.length;It<Ht;It++)ui(St[It],et,ht,ut)}function Pn(L,et,ht,ut){const it=L.opaque,St=L.transmissive,It=L.transparent;h.setupLightsView(ht),at===!0&&Mt.setGlobalState(M.clippingPlanes,ht),ut&&z.viewport(P.copy(ut)),it.length>0&&Li(it,et,ht),St.length>0&&Li(St,et,ht),It.length>0&&Li(It,et,ht),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function di(L,et,ht,ut){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ut.id]===void 0&&(h.state.transmissionRenderTarget[ut.id]=new er(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?Ic:ns,minFilter:$o,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const St=h.state.transmissionRenderTarget[ut.id],It=ut.viewport||P;St.setSize(It.z*M.transmissionResolutionScale,It.w*M.transmissionResolutionScale);const Ht=M.getRenderTarget(),Ot=M.getActiveCubeFace(),qt=M.getActiveMipmapLevel();M.setRenderTarget(St),M.getClearColor(I),A=M.getClearAlpha(),A<1&&M.setClearColor(16777215,.5),M.clear(),dt&&Nt.render(ht);const Yt=M.toneMapping;M.toneMapping=to;const Gt=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),h.setupLightsView(ut),at===!0&&Mt.setGlobalState(M.clippingPlanes,ut),Li(L,ht,ut),Z.updateMultisampleRenderTarget(St),Z.updateRenderTargetMipmap(St),O.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let pe=0,Fe=et.length;pe<Fe;pe++){const we=et[pe],xe=we.object,$t=we.geometry,Le=we.material,ce=we.group;if(Le.side===Ei&&xe.layers.test(ut.layers)){const Bn=Le.side;Le.side=zn,Le.needsUpdate=!0,cr(xe,ht,ut,$t,Le,ce),Le.side=Bn,Le.needsUpdate=!0,ie=!0}}ie===!0&&(Z.updateMultisampleRenderTarget(St),Z.updateRenderTargetMipmap(St))}M.setRenderTarget(Ht,Ot,qt),M.setClearColor(I,A),Gt!==void 0&&(ut.viewport=Gt),M.toneMapping=Yt}function Li(L,et,ht){const ut=et.isScene===!0?et.overrideMaterial:null;for(let it=0,St=L.length;it<St;it++){const It=L[it],Ht=It.object,Ot=It.geometry,qt=It.group;let Yt=It.material;Yt.allowOverride===!0&&ut!==null&&(Yt=ut),Ht.layers.test(ht.layers)&&cr(Ht,et,ht,Ot,Yt,qt)}}function cr(L,et,ht,ut,it,St){L.onBeforeRender(M,et,ht,ut,it,St),L.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(M,et,ht,ut,L,St),it.transparent===!0&&it.side===Ei&&it.forceSinglePass===!1?(it.side=zn,it.needsUpdate=!0,M.renderBufferDirect(ht,et,ut,it,L,St),it.side=oo,it.needsUpdate=!0,M.renderBufferDirect(ht,et,ut,it,L,St),it.side=Ei):M.renderBufferDirect(ht,et,ut,it,L,St),L.onAfterRender(M,et,ht,ut,it,St)}function ws(L,et,ht){et.isScene!==!0&&(et=J);const ut=V.get(L),it=h.state.lights,St=h.state.shadowsArray,It=it.state.version,Ht=rt.getParameters(L,it.state,St,et,ht),Ot=rt.getProgramCacheKey(Ht);let qt=ut.programs;ut.environment=L.isMeshStandardMaterial?et.environment:null,ut.fog=et.fog,ut.envMap=(L.isMeshStandardMaterial?_t:pt).get(L.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,qt===void 0&&(L.addEventListener("dispose",mt),qt=new Map,ut.programs=qt);let Yt=qt.get(Ot);if(Yt!==void 0){if(ut.currentProgram===Yt&&ut.lightsStateVersion===It)return kc(L,Ht),Yt}else Ht.uniforms=rt.getUniforms(L),L.onBeforeCompile(Ht,M),Yt=rt.acquireProgram(Ht,Ot),qt.set(Ot,Yt),ut.uniforms=Ht.uniforms;const Gt=ut.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Gt.clippingPlanes=Mt.uniform),kc(L,Ht),ut.needsLights=hr(L),ut.lightsStateVersion=It,ut.needsLights&&(Gt.ambientLightColor.value=it.state.ambient,Gt.lightProbe.value=it.state.probe,Gt.directionalLights.value=it.state.directional,Gt.directionalLightShadows.value=it.state.directionalShadow,Gt.spotLights.value=it.state.spot,Gt.spotLightShadows.value=it.state.spotShadow,Gt.rectAreaLights.value=it.state.rectArea,Gt.ltc_1.value=it.state.rectAreaLTC1,Gt.ltc_2.value=it.state.rectAreaLTC2,Gt.pointLights.value=it.state.point,Gt.pointLightShadows.value=it.state.pointShadow,Gt.hemisphereLights.value=it.state.hemi,Gt.directionalShadowMap.value=it.state.directionalShadowMap,Gt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Gt.spotShadowMap.value=it.state.spotShadowMap,Gt.spotLightMatrix.value=it.state.spotLightMatrix,Gt.spotLightMap.value=it.state.spotLightMap,Gt.pointShadowMap.value=it.state.pointShadowMap,Gt.pointShadowMatrix.value=it.state.pointShadowMatrix),ut.currentProgram=Yt,ut.uniformsList=null,Yt}function va(L){if(L.uniformsList===null){const et=L.currentProgram.getUniforms();L.uniformsList=Il.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function kc(L,et){const ht=V.get(L);ht.outputColorSpace=et.outputColorSpace,ht.batching=et.batching,ht.batchingColor=et.batchingColor,ht.instancing=et.instancing,ht.instancingColor=et.instancingColor,ht.instancingMorph=et.instancingMorph,ht.skinning=et.skinning,ht.morphTargets=et.morphTargets,ht.morphNormals=et.morphNormals,ht.morphColors=et.morphColors,ht.morphTargetsCount=et.morphTargetsCount,ht.numClippingPlanes=et.numClippingPlanes,ht.numIntersection=et.numClipIntersection,ht.vertexAlphas=et.vertexAlphas,ht.vertexTangents=et.vertexTangents,ht.toneMapping=et.toneMapping}function ho(L,et,ht,ut,it){et.isScene!==!0&&(et=J),Z.resetTextureUnits();const St=et.fog,It=ut.isMeshStandardMaterial?et.environment:null,Ht=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:da,Ot=(ut.isMeshStandardMaterial?_t:pt).get(ut.envMap||It),qt=ut.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Yt=!!ht.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Gt=!!ht.morphAttributes.position,ie=!!ht.morphAttributes.normal,pe=!!ht.morphAttributes.color;let Fe=to;ut.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=M.toneMapping);const we=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,xe=we!==void 0?we.length:0,$t=V.get(ut),Le=h.state.lights;if(at===!0&&(G===!0||L!==S)){const pn=L===S&&ut.id===w;Mt.setState(ut,L,pn)}let ce=!1;ut.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Le.state.version||$t.outputColorSpace!==Ht||it.isBatchedMesh&&$t.batching===!1||!it.isBatchedMesh&&$t.batching===!0||it.isBatchedMesh&&$t.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&$t.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&$t.instancing===!1||!it.isInstancedMesh&&$t.instancing===!0||it.isSkinnedMesh&&$t.skinning===!1||!it.isSkinnedMesh&&$t.skinning===!0||it.isInstancedMesh&&$t.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&$t.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&$t.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&$t.instancingMorph===!1&&it.morphTexture!==null||$t.envMap!==Ot||ut.fog===!0&&$t.fog!==St||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Mt.numPlanes||$t.numIntersection!==Mt.numIntersection)||$t.vertexAlphas!==qt||$t.vertexTangents!==Yt||$t.morphTargets!==Gt||$t.morphNormals!==ie||$t.morphColors!==pe||$t.toneMapping!==Fe||$t.morphTargetsCount!==xe)&&(ce=!0):(ce=!0,$t.__version=ut.version);let Bn=$t.currentProgram;ce===!0&&(Bn=ws(ut,et,it));let dr=!1,Hn=!1,Sa=!1;const Ie=Bn.getUniforms(),Kn=$t.uniforms;if(z.useProgram(Bn.program)&&(dr=!0,Hn=!0,Sa=!0),ut.id!==w&&(w=ut.id,Hn=!0),dr||S!==L){z.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ie.setValue(N,"projectionMatrix",L.projectionMatrix),Ie.setValue(N,"viewMatrix",L.matrixWorldInverse);const Dn=Ie.map.cameraPosition;Dn!==void 0&&Dn.setValue(N,Q.setFromMatrixPosition(L.matrixWorld)),W.logarithmicDepthBuffer&&Ie.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ie.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Hn=!0,Sa=!0)}if(it.isSkinnedMesh){Ie.setOptional(N,it,"bindMatrix"),Ie.setOptional(N,it,"bindMatrixInverse");const pn=it.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ie.setValue(N,"boneTexture",pn.boneTexture,Z))}it.isBatchedMesh&&(Ie.setOptional(N,it,"batchingTexture"),Ie.setValue(N,"batchingTexture",it._matricesTexture,Z),Ie.setOptional(N,it,"batchingIdTexture"),Ie.setValue(N,"batchingIdTexture",it._indirectTexture,Z),Ie.setOptional(N,it,"batchingColorTexture"),it._colorsTexture!==null&&Ie.setValue(N,"batchingColorTexture",it._colorsTexture,Z));const Jn=ht.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&gt.update(it,ht,Bn),(Hn||$t.receiveShadow!==it.receiveShadow)&&($t.receiveShadow=it.receiveShadow,Ie.setValue(N,"receiveShadow",it.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Kn.envMap.value=Ot,Kn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&et.environment!==null&&(Kn.envMapIntensity.value=et.environmentIntensity),Hn&&(Ie.setValue(N,"toneMappingExposure",M.toneMappingExposure),$t.needsLights&&lr(Kn,Sa),St&&ut.fog===!0&&ft.refreshFogUniforms(Kn,St),ft.refreshMaterialUniforms(Kn,ut,k,B,h.state.transmissionRenderTarget[L.id]),Il.upload(N,va($t),Kn,Z)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Il.upload(N,va($t),Kn,Z),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ie.setValue(N,"center",it.center),Ie.setValue(N,"modelViewMatrix",it.modelViewMatrix),Ie.setValue(N,"normalMatrix",it.normalMatrix),Ie.setValue(N,"modelMatrix",it.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const pn=ut.uniformsGroups;for(let Dn=0,gh=pn.length;Dn<gh;Dn++){const uo=pn[Dn];Ft.update(uo,Bn),Ft.bind(uo,Bn)}}return Bn}function lr(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function hr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,et,ht){const ut=V.get(L);ut.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),V.get(L.texture).__webglTexture=et,V.get(L.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ht,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){const ht=V.get(L);ht.__webglFramebuffer=et,ht.__useDefaultFramebuffer=et===void 0};const ya=N.createFramebuffer();this.setRenderTarget=function(L,et=0,ht=0){C=L,b=et,E=ht;let ut=!0,it=null,St=!1,It=!1;if(L){const Ot=V.get(L);if(Ot.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(N.FRAMEBUFFER,null),ut=!1;else if(Ot.__webglFramebuffer===void 0)Z.setupRenderTarget(L);else if(Ot.__hasExternalTextures)Z.rebindTextures(L,V.get(L.texture).__webglTexture,V.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Gt=L.depthTexture;if(Ot.__boundDepthTexture!==Gt){if(Gt!==null&&V.has(Gt)&&(L.width!==Gt.image.width||L.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(L)}}const qt=L.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const Yt=V.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[et])?it=Yt[et][ht]:it=Yt[et],St=!0):L.samples>0&&Z.useMultisampledRTT(L)===!1?it=V.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?it=Yt[ht]:it=Yt,P.copy(L.viewport),F.copy(L.scissor),R=L.scissorTest}else P.copy(q).multiplyScalar(k).floor(),F.copy($).multiplyScalar(k).floor(),R=j;if(ht!==0&&(it=ya),z.bindFramebuffer(N.FRAMEBUFFER,it)&&ut&&z.drawBuffers(L,it),z.viewport(P),z.scissor(F),z.setScissorTest(R),St){const Ot=V.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot.__webglTexture,ht)}else if(It){const Ot=et;for(let qt=0;qt<L.textures.length;qt++){const Yt=V.get(L.textures[qt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,ht,Ot)}}else if(L!==null&&ht!==0){const Ot=V.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ot.__webglTexture,ht)}w=-1},this.readRenderTargetPixels=function(L,et,ht,ut,it,St,It,Ht=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=V.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot){z.bindFramebuffer(N.FRAMEBUFFER,Ot);try{const qt=L.textures[Ht],Yt=qt.format,Gt=qt.type;if(!W.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-ut&&ht>=0&&ht<=L.height-it&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ht),N.readPixels(et,ht,ut,it,Ut.convert(Yt),Ut.convert(Gt),St))}finally{const qt=C!==null?V.get(C).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(L,et,ht,ut,it,St,It,Ht=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=V.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot)if(et>=0&&et<=L.width-ut&&ht>=0&&ht<=L.height-it){z.bindFramebuffer(N.FRAMEBUFFER,Ot);const qt=L.textures[Ht],Yt=qt.format,Gt=qt.type;if(!W.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ie),N.bufferData(N.PIXEL_PACK_BUFFER,St.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ht),N.readPixels(et,ht,ut,it,Ut.convert(Yt),Ut.convert(Gt),0);const pe=C!==null?V.get(C).__webglFramebuffer:null;z.bindFramebuffer(N.FRAMEBUFFER,pe);const Fe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bg(N,Fe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,St),N.deleteBuffer(ie),N.deleteSync(Fe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,ht=0){const ut=Math.pow(2,-ht),it=Math.floor(L.image.width*ut),St=Math.floor(L.image.height*ut),It=et!==null?et.x:0,Ht=et!==null?et.y:0;Z.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,ht,0,0,It,Ht,it,St),z.unbindTexture()};const ur=N.createFramebuffer(),Nc=N.createFramebuffer();this.copyTextureToTexture=function(L,et,ht=null,ut=null,it=0,St=null){St===null&&(it!==0?(Rc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=it,it=0):St=0);let It,Ht,Ot,qt,Yt,Gt,ie,pe,Fe;const we=L.isCompressedTexture?L.mipmaps[St]:L.image;if(ht!==null)It=ht.max.x-ht.min.x,Ht=ht.max.y-ht.min.y,Ot=ht.isBox3?ht.max.z-ht.min.z:1,qt=ht.min.x,Yt=ht.min.y,Gt=ht.isBox3?ht.min.z:0;else{const Jn=Math.pow(2,-it);It=Math.floor(we.width*Jn),Ht=Math.floor(we.height*Jn),L.isDataArrayTexture?Ot=we.depth:L.isData3DTexture?Ot=Math.floor(we.depth*Jn):Ot=1,qt=0,Yt=0,Gt=0}ut!==null?(ie=ut.x,pe=ut.y,Fe=ut.z):(ie=0,pe=0,Fe=0);const xe=Ut.convert(et.format),$t=Ut.convert(et.type);let Le;et.isData3DTexture?(Z.setTexture3D(et,0),Le=N.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(Z.setTexture2DArray(et,0),Le=N.TEXTURE_2D_ARRAY):(Z.setTexture2D(et,0),Le=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,et.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,et.unpackAlignment);const ce=N.getParameter(N.UNPACK_ROW_LENGTH),Bn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),dr=N.getParameter(N.UNPACK_SKIP_PIXELS),Hn=N.getParameter(N.UNPACK_SKIP_ROWS),Sa=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt);const Ie=L.isDataArrayTexture||L.isData3DTexture,Kn=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){const Jn=V.get(L),pn=V.get(et),Dn=V.get(Jn.__renderTarget),gh=V.get(pn.__renderTarget);z.bindFramebuffer(N.READ_FRAMEBUFFER,Dn.__webglFramebuffer),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,gh.__webglFramebuffer);for(let uo=0;uo<Ot;uo++)Ie&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(L).__webglTexture,it,Gt+uo),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(et).__webglTexture,St,Fe+uo)),N.blitFramebuffer(qt,Yt,It,Ht,ie,pe,It,Ht,N.DEPTH_BUFFER_BIT,N.NEAREST);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(it!==0||L.isRenderTargetTexture||V.has(L)){const Jn=V.get(L),pn=V.get(et);z.bindFramebuffer(N.READ_FRAMEBUFFER,ur),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,Nc);for(let Dn=0;Dn<Ot;Dn++)Ie?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jn.__webglTexture,it,Gt+Dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jn.__webglTexture,it),Kn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,St,Fe+Dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,St),it!==0?N.blitFramebuffer(qt,Yt,It,Ht,ie,pe,It,Ht,N.COLOR_BUFFER_BIT,N.NEAREST):Kn?N.copyTexSubImage3D(Le,St,ie,pe,Fe+Dn,qt,Yt,It,Ht):N.copyTexSubImage2D(Le,St,ie,pe,qt,Yt,It,Ht);z.bindFramebuffer(N.READ_FRAMEBUFFER,null),z.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Kn?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Le,St,ie,pe,Fe,It,Ht,Ot,xe,$t,we.data):et.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,St,ie,pe,Fe,It,Ht,Ot,xe,we.data):N.texSubImage3D(Le,St,ie,pe,Fe,It,Ht,Ot,xe,$t,we):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,St,ie,pe,It,Ht,xe,$t,we.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,St,ie,pe,we.width,we.height,xe,we.data):N.texSubImage2D(N.TEXTURE_2D,St,ie,pe,It,Ht,xe,$t,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,ce),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Bn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,dr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Sa),St===0&&et.generateMipmaps&&N.generateMipmap(Le),z.unbindTexture()},this.initRenderTarget=function(L){V.get(L).__webglFramebuffer===void 0&&Z.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Z.setTextureCube(L,0):L.isData3DTexture?Z.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Z.setTexture2DArray(L,0):Z.setTexture2D(L,0),z.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,z.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}const D0={type:"change"},Hd={type:"start"},am={type:"end"},ml=new Nd,L0=new Hs,cb=Math.cos(70*De.DEG2RAD),Ye=new ot,In=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6;class lb extends E2{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new ot,this.cursor=new ot,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zr.ROTATE,MIDDLE:Zr.DOLLY,RIGHT:Zr.PAN},this.touches={ONE:Xr.ROTATE,TWO:Xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ot,this._lastQuaternion=new tr,this._lastTargetPosition=new ot,this._quat=new tr().setFromUnitVectors(t.up,new ot(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new o0,this._sphericalDelta=new o0,this._scale=1,this._panOffset=new ot,this._rotateStart=new Xt,this._rotateEnd=new Xt,this._rotateDelta=new Xt,this._panStart=new Xt,this._panEnd=new Xt,this._panDelta=new Xt,this._dollyStart=new Xt,this._dollyEnd=new Xt,this._dollyDelta=new Xt,this._dollyDirection=new ot,this._mouse=new Xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ub.bind(this),this._onPointerDown=hb.bind(this),this._onPointerUp=db.bind(this),this._onContextMenu=Mb.bind(this),this._onMouseWheel=mb.bind(this),this._onKeyDown=gb.bind(this),this._onTouchStart=_b.bind(this),this._onTouchMove=xb.bind(this),this._onMouseDown=fb.bind(this),this._onMouseMove=pb.bind(this),this._interceptControlDown=bb.bind(this),this._interceptControlUp=vb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(D0),this.update(),this.state=_e.NONE}update(t=null){const e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=In:i>Math.PI&&(i-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ye.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new ot(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new ot(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ml.origin.copy(this.object.position),ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ml.direction))<cb?this.object.lookAt(this.target):(L0.setFromNormalAndCoplanarPoint(this.object.up,this.target),ml.intersectPlane(L0,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(D0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ye.copy(s).sub(this.target);let o=Ye.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function hb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function ub(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function db(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(am),this.state=_e.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function fb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=_e.DOLLY;break;case Zr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}break;case Zr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Hd)}function pb(n){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function mb(n){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(n.preventDefault(),this.dispatchEvent(Hd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(am))}function gb(n){this.enabled!==!1&&this._handleKeyDown(n)}function _b(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=_e.TOUCH_ROTATE;break;case Xr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=_e.TOUCH_DOLLY_PAN;break;case Xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Hd)}function xb(n){switch(this._trackPointer(n),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=_e.NONE}}function Mb(n){this.enabled!==!1&&n.preventDefault()}function bb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Rt=[-1,1],{hypot:yb,atan2:Sb,acos:I0,max:Oo,min:ac,abs:Ur}=Math,Zn=n=>n|16777216,eo=n=>ac(1,Oo(0,n));function Me(n){return n=eo(n),n*n*(3-2*n)}function Vt(n,t,e,i){return Me((n-t)/(e-t))*Me((i-n)/(i-e))}function ao(n,t,e=.5){const i=n-Math.floor(n);if(i<=e)return{x:(.5*e-i)*t,lift:0,pitch:0};const s=(i-e)/(1-e),o=Math.sin(Math.PI*s);return{x:(Me(s)-.5)*t*e,lift:o*o,pitch:o*(.78*s-.54)}}function ar(n){return Me((n-.035)/.81)-.028*Vt(n,.835,.913,1)}function Eb(n){const t=n.children[0],e=[];function i(s){if(!s.userData.flexible){s instanceof qe&&e.push(s);for(const o of s.children)i(o)}}return i(t),s=>{if(t.position.y=0,s<=0)return;n.updateWorldMatrix(!0,!0);let o=1/0;for(const r of e){const a=r.matrixWorld.elements,l=r.geometry.attributes.position.array;for(let c=0;c<l.length;c+=3){const d=l[c]*a[1]+l[c+1]*a[5]+l[c+2]*a[9]+a[13];d<o&&(o=d)}}t.position.y=(n.matrixWorld.elements[13]-o)/n.scale.y*Me(s*7)}}function Dt(n,t=0,e=0,i=0){const s=new On;return s.position.set(t,e,i),n.add(s),s}const U0=(n,t,e)=>(n+128<<16)+(t+128<<8)+e+128,Jh=[65536,256,1],k0=new Map,wb=new cd({vertexColors:!0});class Tb{cells=new Map;box(t,e,i,s,o=e,r=i,a=s){for(let l=Math.round(ac(e,o));l<=Math.round(Oo(e,o));l++)for(let c=Math.round(ac(i,r));c<=Math.round(Oo(i,r));c++)for(let d=Math.round(ac(s,a));d<=Math.round(Oo(s,a));d++)this.cells.set(U0(l,c,d),t)}oval(t,e,i,s,o,r,a,l=2.35){for(let c=Math.ceil(e-o);c<=e+o;c++){const d=(Ur(c-e)/o)**l;for(let m=Math.ceil(i-r);m<=i+r;m++){const f=d+(Ur(m-i)/r)**l;if(!(f>1.001))for(let p=Math.ceil(s-a);p<=s+a;p++)f+(Ur(p-s)/a)**l<=1.001&&this.cells.set(U0(c,m,p),t)}}}stroke(t,e,i,s=0,o=s){const r=i[0]-e[0],a=i[1]-e[1],l=i[2]-e[2],c=Oo(1,Math.ceil(Oo(Ur(r),Ur(a),Ur(l))*1.35));for(let d=0;d<=c;d++){const m=d/c,f=s+m*(o-s),p=Math.round(e[0]+m*r),g=Math.round(e[1]+m*a),_=Math.round(e[2]+m*l);f<1?this.box(t,p,g,_):this.oval(t,p,g,_,f,f,f)}}repaint(t){for(const[e,i]of this.cells){const s=t((e>>16)-128,(e>>8&255)-128,(e&255)-128,i);s!==void 0&&this.cells.set(e,s)}}finish(t){const e=[],i=[],s=[],o=[];for(const[l,c]of this.cells){const d=(l>>16)-128,m=(l>>8&255)-128,f=(l&255)-128;let p=k0.get(c);p||(p=new jt(c&16777215),k0.set(c,p));const g=Math.imul(d*991+m*30103+f*107,1597334677)>>>27,_=c>16777215?2.5:g<2?.86:g>29?1.11:1;for(let u=0;u<3;u++){const h=(u+1)%3,v=(u+2)%3;for(const x of Rt){const M=l+Jh[u]*x;if(this.cells.has(M))continue;const y=e.length/3;for(let b=0;b<4;b++){const E=b===1||b===2?1:-1,C=b>1?1:-1,w=Jh[h]*E,S=Jh[v]*C,P=+this.cells.has(M+w)+ +this.cells.has(M+S)+ +this.cells.has(M+w+S),F=_*(1-.105*P),R=.5*E,I=.5*C,A=.5*x;u===0&&e.push(d+A,m+R,f+I),u===1&&e.push(d+I,m+A,f+R),u===2&&e.push(d+R,m+I,f+A),i.push(u===0?x:0,u===1?x:0,u===2?x:0),s.push(p.r*F,p.g*F,p.b*F)}x===1?o.push(y,y+1,y+2,y,y+2,y+3):o.push(y,y+2,y+1,y,y+3,y+2)}}}const r=new Cn;r.setAttribute("position",new on(e,3)),r.setAttribute("normal",new on(i,3)),r.setAttribute("color",new on(s,3)),r.setIndex(o);const a=new qe(r,wb);return a.castShadow=a.receiveShadow=!0,t.add(a),a}}function zt(n,t){const e=new Tb;return t(e),e.finish(n)}function nr(n,t,e,i,s,o,r,a,l=0){const c=ac(o+r-.001,Oo(.1,yb(i,s))),d=Sb(i,s),m=I0(De.clamp((o*o+c*c-r*r)/(2*o*c),-1,1)),f=I0(De.clamp((r*r+c*c-o*o)/(2*r*c),-1,1));n.rotation.z=d+a*m,t.rotation.z=-a*(m+f),e.rotation.z=l-n.rotation.z-t.rotation.z}const{abs:cc,cos:Ab,max:Rb,PI:N0,sin:gs,sqrt:Cb}=Math,bn=16774881,hn=16770238,Ul=13871776,$i=16776947,vn=14232104,Xo=16730407,vs=8984881,Ja=16759621,Ki=2562088,zo=15239733,Qh=16757837,hd=10701864,Qa=3350052;function Pb(n){zt(n,r=>{r.oval(hn,-1,.5,0,15,5.6,5.1),r.oval(bn,-10,.5,0,6.8,6.6,5.8),r.oval(bn,8,0,0,7,7.4,6),r.stroke(bn,[-11,4,0],[8,4,0],2.5,3);for(const a of Rt)r.stroke(hn,[6,3,a*4],[-3,1,a*5],2,.3),r.stroke($i,[9,5,a*4],[2,1,a*5],2,.5),r.stroke(vn,[-9,4,a*5],[-14,0,a*5],1.35,.3),r.box(Ja,-10,3,a*6);r.stroke($i,[12,1,0],[11,-10,0],4.7,.6)});const t=Dt(n,9,3),e=Dt(t,8.5,5),i=Dt(e,5,-2.5);zt(t,r=>{r.stroke(bn,[0,0,0],[7,5,0],6,5);for(const a of Rt)r.stroke($i,[4,4,a*3],[-4,6,a*4],3,.3),r.stroke(hn,[5,1,a*4],[-3,0,a*6],2.8,.3),r.stroke(bn,[6,-1,a*3],[1,-6,a*5],2.4,.4),r.stroke(vn,[5,-1,a*5],[7,-5,a*2],1.2,.7);r.oval(Ja,7,-5,0,1.5,2.3,2),r.box(Zn(1691321),8,-5,-1,8,-4,1)}),zt(e,r=>{r.oval(bn,1,0,0,7,6.2,6.2),r.stroke($i,[5,0,0],[11,-1,0],3.8,2),r.box(Ki,11,-1,-1,12,0,1),r.box(6505555,12,0,0);for(const a of Rt)r.stroke(hn,[0,-2,a*3],[-5,-3,a*8],3,.4),r.stroke($i,[2,-1,a*4],[-5,1,a*8],2.4,.3),r.stroke(vn,[-3,1,a*7],[2,-1,a*6],.8,1),r.stroke(Xo,[2,-3,a*5],[0,-4,a*6]),r.stroke(vn,[1,4,a*5],[6,2,a*5],1.1,.7),r.box(Ki,3,0,a*6,5,1,a*6),r.box(Ki,2,2,a*6,4,2,a*6),r.box(Ki,6,0,a*5,6,1,a*5),r.box(Zn(1161648),5,0,a*6,5,1,a*6),r.box($i,4,1,a*6),r.stroke(Ul,[6,-3,a*3],[11,-3,a]);r.stroke(vn,[3,6,0],[7,3,0],1.1,.7),r.box(Ja,6,4,0),r.box(Ki,6,-3,-2,11,-3,2);for(const a of Rt)r.box($i,9,-4,a*2)}),zt(i,r=>{r.oval(hn,3,-1,0,3.7,1.4,2.4),r.box(vs,1,0,-1,6,0,1)});const s=Rt.map(r=>{const a=Dt(e,-1,4,r*3.5);return zt(a,l=>{for(let c=0;c<10;c++){const d=Math.floor((10-c)*.36),m=-Math.round(c*.33),f=r*Math.round(c*.42);l.box(c>6?vn:bn,m-d,c,f-1,m+d,c,f+1),c<7&&l.box(c<4?16225154:Xo,m-d+1,c,f+r,m+d-1,c,f+r),c<5&&l.box(hn,m+d,c,f)}l.box(vs,-3,10,r*4)}),{ear:a,s:r}}),o=Array.from({length:9},(r,a)=>{const l=Dt(n,-13,2+(a-4)*.44,1.35*gs(a*.82));l.userData.flexible=!0;const c=26+Math.round((4-cc(a-4))*.92);return zt(l,d=>{d.stroke(Ul,[0,0,0],[-8,0,0],1.8,1.55),d.stroke(hn,[-7,0,0],[-15,-1,0],1.65,2.25),d.stroke(bn,[-15,-1,0],[-c+7,0,0],2.25,2.69),d.stroke(vn,[-c+7,0,0],[-c+3,1,0],2.69,1.69),d.stroke(Xo,[-c+3,1,0],[-c,3,0],1.69,.5),d.stroke(bn,[-c+8,-1,0],[-c+12,-4,0],1.6,.5),d.repaint((m,f,p)=>{const g=m+c+Math.round(.62*f);if(g<7)return f<0?vs:g<5?Xo:vn;if(g===7)return Ja;if(m<-7)return f<-1?Ul:f<=0?hn:$i;if(m===-5&&cc(p)>0)return vn})}),l});return{neck:t,head:e,jaw:i,ears:s,brushes:o}}function Db(n){zt(n,o=>{o.oval(zo,0,-.4,0,17.2,8.1,7.25),o.oval(zo,-12,.4,0,8.8,9,7.6),o.oval(zo,11,0,0,8.1,9.1,7.6),o.repaint((r,a,l)=>{if(a<-5)return a<-6?hn:Qh;const c=r+.34*(7-a)*gs(.33*r+.35)-.07*cc(l);for(const d of[-18,-13,-8,-3,2,7,12,17]){const m=d===-3||d===7?-5:-2;if(a>=m&&cc(c-d)<.62+.085*(a-m))return a>3?Qa:4793130}return a>4?Qh:a<-2?13988139:zo})});const t=Dt(n,10,4),e=Dt(t,10,13),i=Dt(e,5,-3);zt(t,o=>{o.stroke(zo,[0,0,0],[9,12,0],7.3,5),o.stroke(Qh,[4,-1,0],[11,12,0],4,3);for(const r of Rt){for(let a=0;a<3;a++){const l=a*3,c=a*4,d=r*(6-a*.55);o.stroke(Qa,[l-2,c+3,d],[l+5,c-1,d],1.62,.5)}o.stroke(hn,[9,4,r*3],[12,11,r*3],1,1.9)}for(let r=0;r<7;r++){const a=8-r*1.7,l=15-r*2,c=r%2?9:12;o.stroke(Qa,[a,l,0],[a-c,l-1,0],3.4,.5);for(const d of Rt)o.stroke(r%2?vs:vn,[a-1,l+1,d*2],[a-c,l,d*2],1.4,.4)}}),zt(e,o=>{o.oval(bn,1,0,0,6.6,6.45,5.45),o.stroke(bn,[3,1,0],[11,-6,0],5,3.25),o.stroke($i,[5,3,0],[12,-5,0],2.5,2),o.oval(12356472,11,-6,0,3.6,2.75,3.7),o.oval(6897735,12,-6,0,2.75,2.3,3.6),o.box(Ki,9,-8,-2,14,-8,2);for(const r of Rt)o.stroke(hn,[-2,-1,r*4],[5,-4,r*4],2.1,.55),o.stroke(hd,[0,3,r*5],[5,2,r*5],1.1,.7),o.box(Ki,2,0,r*5,5,1,r*5),o.box(Ki,1,1,r*5),o.box(Zn(16750626),4,0,r*5,4,1,r*5),o.box($i,3,1,r*5),o.box(Ki,12,-6,r*3,13,-5,r*3),o.box(Ul,11,-5,r*3),o.stroke(bn,[-1,4,r*3],[-3,11,r*4],2.25,.6),o.stroke(13268061,[0,6,r*4],[-2,10,r*5],1,.3);o.stroke(Qa,[-3,6,0],[4,6,0],3,2),o.stroke(vn,[0,8,0],[7,4,0],1.8,.5),o.stroke(Xo,[0,8,1],[4,7,1])}),zt(i,o=>{o.stroke(hn,[-2,0,0],[5,-5,0],3.6,2.1),o.oval(9986139,6,-6,0,2.65,1.5,2.55),o.box(vs,5,-5,-2,8,-5,2)});const s=Dt(n,-17,5);return s.userData.flexible=!0,zt(s,o=>{o.stroke(vs,[1,0,0],[-7,-3,0],3,3.6);for(let r=-2;r<=2;r++){const a=r*1.45,l=cc(r),c=-8-l*2,d=-13+l*2;o.stroke(l===1?vn:Xo,[-4,-1,a],[c,d,a],2.6,2.1),o.stroke(l===1?vs:vn,[c,d,a],[-11-l*5,-24+l*5,a],2.3,.5),o.stroke(l===2?16744500:Xo,[-7,-2,a],[c-2,d,a],1.25,.4)}}),{neck:t,head:e,jaw:i,ears:[],brushes:[s]}}function cm(n,t){const e=new On,i=Dt(e),s=Dt(i),o=t?26:18,r=n*(t?1.2/35.5:.84/25.5);i.rotation.y=-N0/2,i.scale.set(n*(t?1.19/34.75:.92/30.6),r,r);const{neck:a,head:l,jaw:c,ears:d,brushes:m}=t?Db(s):Pb(s),f=t?11.8:8.1,p=t?12.7:8.8,g=Rt.flatMap(u=>Rt.map(h=>{const v=h>0,x=h*(t?12:9.5),M=Dt(s,x,0,u*(t?5.4:3.9)),y=Dt(M,0,-f),b=Dt(y,0,-p),E=(t?4.2:3.1)+(v?0:.85);return zt(M,C=>{if(C.oval(t?zo:bn,0,-.5,0,E+1,f*.77,E),C.stroke(t?zo:hn,[0,-1,0],[0,-f,0],E,1.85),t){for(let w=0;w<3;w++){const S=3-w*3,P=u*(Math.round(E)-(w===0?1:0));C.stroke(Qa,[-h*2,S,P],[h*2,S-2,P],1.18,.55)}C.oval(hd,0,-f,0,2.35,2.85,2.1)}else C.stroke(hn,[-1,2,u*E],[1,-4,u*(E-1)],1.1,.5),C.stroke(vn,[0,-f+2,0],[0,-f,0],1.9,1.65)}),zt(y,C=>{C.stroke(t?hd:vn,[0,0,0],[0,-p,0],1.75,1.1),C.stroke(t?bn:vs,[0,-p*.48,0],[0,-p,0],1.34,1.64),C.oval(t?hn:Ja,0,-p*.62,0,1.9,1.05,1.85)}),zt(b,C=>{if(t)C.oval(Ki,.5,-1,0,2.85,1.47,2.25,3.5),C.box(6439993,0,0,-1,2,0,1);else{C.oval(vs,.45,-1,0,2.85,1.45,2.12);for(const w of[-1,0,1])C.box(w===0?hn:bn,2,-1,w,3,-1,w)}}),{s:u,end:h,front:v,x,thigh:M,shin:y,foot:b}})),_=(u,h,v,x,M)=>{const y=u==="walk",b=u==="run"||u==="charge",E=o*(y?1.22:1.92),C=M==null?v*(t?1.95:2.45)/Cb(n*e.scale.y):M/(E*i.scale.x*e.scale.x),w=(y||b?1:0)*Me(h*8)*Me((1-h)*7),S=u==="pounce"?Vt(h,.22,.5,.8):0,P=u==="swipe"||u==="punch"||u==="kick",F=P||u==="pounce"||u==="charge"||u==="bite"||u==="fire",R=F?Vt(h,0,.23,.48):0,I=F?Vt(h,.22,.56,.96):0,A=P?0:I,U=P?I:0,B=F?Vt(h,.62,.79,1):0,k=u==="guard"?Me(h*7)*Me((1-h)*7):0,H=u==="dodge"?Vt(h,0,.46,1):0,X=u==="hit"?Vt(h,0,.23,1):0,q=u==="down"?1:u==="fall"?ar(h):0,$=1-q,j=gs(v*2.7)*$,ct=x==null?0:eo(x/(r*e.scale.y*(o+10)))-.74,at=w*Ab(C*N0*4),G=.035*at+.12*X+.26*U-.085*A-.13*k+.115*S,Y=o+.23*j-.77*(at+w)-o*(.156*R+.11*k+.115*H+.103*B);s.position.set(2.1*I-2*R-1.8*X-1.3*k,(Y+o*.29*S)*$+9*q+16*q*$,3*H),s.rotation.set(1.52*q+.15*H,.22*H+.12*X,G),a.rotation.z=.025*j-.09*w-.18*R-(t?.47:.22)*A+.24*ct*A-.24*k-.18*H+.17*X-.32*q,l.rotation.set(-.41*q,(.23+.038*gs(v*1.6))*(1-w)*(1-I)*$,.016*j+.07*at+(t?.24:-.11)*A-.08*U-.16*k+.14*X-.12*q),c.rotation.z=-(t?.19:.51)*(F?Vt(h,.1,.42,.65):0)-.15*X-.08*q;for(const{ear:Q,s:st}of d)Q.rotation.z=.055*gs(4*v+st)*$+.52*k+.31*w+.42*q;for(const[Q,st]of m.entries())if(t)st.rotation.set(.09*j,.27*gs(2.8*v)*$,.08*j-.57*w-.32*I+.16*k-.55*q);else{const J=-.61+Q*.285,dt=gs(2.7*v-.43*Q);st.rotation.z=-J*(1-.205*w-.15*H-.12*I-.84*q)+(.043*dt-.08*k-.12*R-.1*S+.05*X)*$-G,st.rotation.y=(.14*gs(Q*.8)+.045*dt)*$+.15*H+.085*(Q-4)*q}for(const{s:Q,end:st,front:J,x:dt,thigh:vt,shin:N,foot:Et}of g){const O=b?(J?0:.45)+(Q>0?.18:0):Q===st?0:.5,W=ao(C+O,E,b?.4:.55),z=(st*1.5+Q*(J?2:2.6))*(1-w)+W.x*w+R-k*.85,nt=Y+dt*gs(G)-2.5-W.lift*w*(b?o*.34:o*.2)-(Q>0?2.5:.5)*H-(J?1.5*U:0);if(nr(vt,N,Et,z,nt,f,p,-st,W.pitch*w),vt.rotation.z-=G,vt.rotation.x=-Q*(.17*H+.12*S),J){const V=Rb(S,U*(Q<0?1:.57));vt.rotation.z+=(1.54-G+.37*ct-vt.rotation.z)*V,N.rotation.z+=(-.14-N.rotation.z)*V,Et.rotation.z+=(-1.16-Et.rotation.z)*V}else vt.rotation.z-=.82*S,N.rotation.z+=.26*S;vt.rotation.z+=(st*.48+.16*Q-vt.rotation.z)*q,N.rotation.z+=(st*.33-N.rotation.z)*q,Et.rotation.z+=(-st*.48-Et.rotation.z)*q}};return _("idle",0,0),{root:e,pose:_}}function Lb(n){return cm(n,!1)}function Ib(n){return cm(n,!0)}const{sin:en,cos:tc,PI:Jr,sqrt:Kl,abs:ii,max:lc,min:ud,round:Ua}=Math,oi=1578787,Jl=Zn(16355872),lm=Zn(16768929),Gr=12090417,Ti=15710806,hc=16768128,Zo=16773579,Ko=1193781,Ms=1467740,qo=3314292,Qr=7586712,hm=12509875;function Ub(n){n.oval(Ko,-2,-1.6,0,15.6,3.9,10.7),n.oval(12029519,-2,-3,0,14.1,3.1,9.6),n.oval(14924916,-2,-4,0,11.7,2.4,8),n.repaint((e,i,s)=>i<=-4&&(s===0||(e+2+Ua(ii(s)*.32))%6===0)?Gr:void 0);const t=[1534303,1606771,2190944,2460793,2713944];for(let e=-17;e<=17;e++)for(let i=-13;i<=13;i++){const s=(e/17.6)**2+(i/13.5)**2;if(s>1)continue;const o=e-2,r=Ua(Math.atan2(ii(i)*1.3,e)*10);if(n.box(Ko,o,-2,i,o,0,i),n.box(s>.88?Gr:Ms,o,-1,i),n.box(r%3?Ti:hc,o,0,i),s>.92)continue;const a=Ua(9.6*Kl(1-s));let l=1/0,c=1/0,d=0,m=0,f=0,p=0;for(let h=-2;h<=2;h++){const v=ii(h%2)*4,x=Ua((e-v)/8),M=e-v-x*8,y=i-h*7,b=M*M+y*y;b<l?(c=l,l=b,f=M,p=y,d=h,m=x):c=ud(c,b),c=ud(c,(8-ii(M))**2+y*y)}const g=c-l<9,_=a+(g?0:l<=4?2:1),u=t[(m+2*ii(d)+5)%t.length];n.box(Ko,o,1,i,o,_,i),g?s<.84&&c-l<3&&n.box(Gr,o,_,i):(n.box(u,o,lc(1,_-3),i,o,_,i),s>.77&&n.box(r%3?qo:Qr,o,1,i),l>=8&&l<14&&n.box(Ms,o,_,i),ii(d)===1&&l>=6&&l<=12&&p*d>0&&n.box(Gr,o,_-1,i,o,_,i),l<=4&&n.box(qo,o,_,i),ii(f)+ii(p)===2&&n.box(d===0?Ti:Qr,o,_,i),l===0&&n.box(d===0?hc:hm,o,_,i))}for(const e of Rt)for(const i of[-14,-9,-4,1,6,11]){const s=Ua(13.25*Kl(1-((i+2)/17.6)**2))*e;n.box(Gr,i-1,-1,s,i+1,1,s),n.box(hc,i,0,s+e),n.box(Ti,i,1,s)}}function kb(n){n.oval(Ms,-.8,0,0,5.4,5.7,5.6),n.oval(hm,1,-1,0,5.1,4.3,5.3),n.oval(Zo,2,1,0,4.9,4.6,4.9);for(const t of Rt)n.stroke(qo,[0,3,t*3],[-7,6,t*5],2.1,.35),n.stroke(Qr,[1,4,t*2],[-6,7,t*4],1.6,.45),n.stroke(14872267,[1,-1,t*4],[-5,-4,t*6],2.25,.55),n.stroke(Zo,[3,-1,t*5],[-3,-3,t*6],1.45,.4),n.stroke(Ti,[1,2,5*t],[-4,3,6*t],1,.4),n.box(oi,1,0,5*t,5,2,5*t),n.box(oi,5,0,3*t,6,2,4*t),n.stroke(Ko,[2,1,5*t],[-4,1,6*t]),n.stroke(Zo,[6,2,3*t],[1,4,5*t],1.1,.6),n.stroke(15251546,[1,4,t*5],[-5,5,t*6]),n.box(Jl,3,1,5*t,5,2,5*t),n.box(Jl,6,1,4*t),n.box(lm,3,2,5*t),n.box(oi,4,1,5*t),n.box(14914603,6,0,t*3,7,1,2*t),n.box(oi,7,1,2*t);n.stroke(Ms,[1,5,0],[-6,8,0],1.4,.5),n.stroke(hc,[2,5,0],[-4,8,0]),n.box(6961444,5,-2,-2,9,-2,2),n.oval(Ti,6.7,-.3,0,3.3,1.9,2.45,3),n.box(hc,5,2,-1,8,2,1),n.box(Ti,8,0,-1,10,1,1),n.box(13992998,9,-1,-1,10,0,1),n.box(15049783,11,-2,-1,11,0,1),n.box(10376738,10,-3,-1,11,-2,1),n.box(6502950,10,-4,0,11,-4,0);for(const t of Rt)n.box(7356962,7,1,2*t)}function Nb(n){const t=new On,e=Dt(t),i=Dt(e);e.rotation.y=-Jr/2,e.scale.setScalar(.035*n),zt(i,Ub);const s=Dt(i,10,.5),o=Dt(s,8.85,5.35),r=Dt(o,4.2,-2.4);zt(s,m=>{m.stroke(2316106,[0,-1,0],[9,5,0],4.3,3.8),m.stroke(14204534,[2,-2,0],[10,3,0],3.5,3);for(const f of Rt){m.stroke(qo,[1,1,3*f],[9,6,3*f],1.86,1.66),m.stroke(Qr,[3,0,4*f],[8,3,4*f]);for(let p=0;p<3;p++)m.stroke(p===1?Ti:Ms,[5+p*2,-1+p,3*f],[4+p*2,1+p,4*f])}}),zt(o,kb),zt(r,m=>{m.oval(Gr,1.6,-.55,0,3.1,1.3,2.15,3),m.box(8730660,1,0,-2,4,0,2),m.box(Ti,2,-1,-1,5,-1,1)});const a=[],l=[.21,-.56,-.44,.28,.79];for(let m=0;m<l.length;m++){const f=m?Dt(a[m-1],-5,0):Dt(i,-15,-.8);a.push(f);const p=3.15-m*.47;zt(f,g=>{g.stroke(Ms,[0,0,0],[-5,0,0],p,m===4?.45:p-.44),g.repaint((_,u,h)=>u<-.48*p?14333801:_===-3?Ko:_===-2&&u>=0?m%2?Ti:Qr:u>0&&ii(h)<1.1?qo:void 0),m===4&&g.stroke(Ti,[-4,0,0],[-7,1,0],1,.2)})}const c=Rt.flatMap(m=>Rt.map(f=>{const p=-2+f*9.6,g=m*8.25,_=Dt(i,p,0,g),u=Dt(_,0,-4.9),h=Dt(u,0,-4.1);return zt(_,v=>{v.stroke(Ko,[0,.4,0],[0,-4.8,1.8*m],3.85,2.65),v.stroke(Ms,[1,0,m],[1,-4,3*m],2.55,1.75),v.stroke(qo,[2,-1,3*m],[2,-3,4*m],1.4,.6),v.box(Ti,-1,-3,4*m,0,-3,4*m)}),zt(u,v=>{v.stroke(Ms,[0,0,1.8*m],[0,-3,3*m],2.55,1.65),v.stroke(qo,[1,0,3*m],[1,-3,4*m],1.45,.65),v.box(Qr,1,-1,4*m,2,-1,4*m)}),zt(h,v=>{v.oval(Ko,.7,0,3*m,3.55,1.35,3.1,3),v.oval(Ms,1,1,3*m,3,1.3,2.8);for(let x=-1;x<=1;x++)v.box(11235383,3,-1,3*m+x*2,4,0,3*m+x*2),v.box(Zo,5-ii(x),-1,3*m+x*2)}),{s:m,end:f,x:p,thigh:_,shin:u,foot:h}})),d=(m,f,p,g,_)=>{const u=m==="walk",v=(u?.78:m==="run"||m==="charge"?1:0)*Me(f*8)*Me((1-f)*8),x=u?14:21,M=e.scale.x*t.scale.x,y=_==null?p*1.82/Kl(n*t.scale.y):_/(x*M),b=y*Jr*2,E=m==="down"?1:m==="fall"?ar(f):0,C=m==="hit"?Vt(f,0,.25,1):0,w=m==="guard"?Vt(f,0,.46,1):0,S=m==="dodge"?Vt(f,0,.45,1):0,P=m==="bite"||m==="punch"||m==="fire",F=m==="charge"||m==="pounce",R=m==="swipe"||m==="kick",I=P||F||R?Vt(f,0,.28,.52):0,A=P||F||R?Vt(f,.28,.6,.92):0,U=P?A:0,B=F?A:0,k=R?A:0,H=g==null?0:eo(g/(M*30))-.52,X=en(p*2.15)*(1-E),q=8.55+.13*X+.45*v*en(b*2)-.82*w-1.4*I-.4*S+.66*k,$=.105*C+.095*k+(.22*H-.06)*B+.035*v*en(b),j=2.4*A-1.45*I-1.8*C;i.position.set(j,q+1.75*B+5.2*en(Jr*E),1.65*S);const ct=.12*S-.095*k+.05*v*tc(b);i.rotation.set(1.91*E+ct,.15*C-.15*S+.04*v*en(b)+.18*k,$),s.position.x=10-4.8*w-1.8*C+1.65*U,s.position.y=.5+.2*X-.55*w,s.rotation.z=.025*X+.18*I+(.74*H-.24)*U-.15*B-.3*w-.2*S+.19*C,o.rotation.z=.032*X-.11*v+.17*I-.2*U-.2*E+.13*C,o.rotation.y=(.34+.045*en(p*1.8))*(1-lc(v,A,E,w))+.27*C-.17*k,o.rotation.x=.1*C-.15*k,r.rotation.z=-.09-.035*X-(P?.7*Vt(f,.06,.43,.62):.18*B)-.3*C;for(let at=0;at<a.length;at++){const G=en(p*2.65-at*.78);a[at].rotation.y=(.18*G+.14*v*en(b-at*.72)-.14*k)*(1-E),a[at].rotation.z=(l[at]+.13*G-.11*B)*(1-E)+.09*E}for(const{s:at,end:G,x:Y,thigh:Q,shin:st,foot:J}of c){const dt=ao(y+(at===G?0:.5),x,u?.59:.42),vt=G===1&&at===-1?k:0,N=2*G+at*1.2+v*dt.x-j*(1-B),Et=q-1.5+Y*en($)-at*8.25*en(ct)-dt.lift*v*3.3;nr(Q,st,J,N,Et,4.9,4.1,-G,dt.pitch*v),Q.rotation.z-=$,Q.rotation.z+=vt*(1.6-Q.rotation.z)+E*G*.63,st.rotation.z*=1-vt,J.rotation.z+=vt*(-1.1-J.rotation.z),Q.rotation.x=-ct-.13*at*S-.2*at*w-.32*vt}};return d("idle",0,0),{root:t,pose:d}}const xs=3154218,$n=4926252,_s=7551019,qi=10833454,jr=13333310,um=11757392,dd=15243113,kl=6570568,F0=13030352,ka=16775397;function Fb(n){n.oval(xs,0,.6,0,6.3,7.25,6.9),n.oval($n,1,2.4,0,6.25,5.7,7),n.oval(_s,-.5,4.2,0,6,4.2,6.3),n.stroke(qi,[3,6,0],[-3,9,0],2.4,.6),n.stroke(jr,[1,7,0],[-5,9,0],1.4,.45),n.oval(6303275,5,.3,0,3.2,5.5,5.9,3.25);for(const t of Rt)n.oval(F0,-.45,2.5,t*7.5,3.65,4.95,3.5),n.oval(ka,.5,3,t*8.5,3.25,4.55,3),n.stroke(ka,[.5,4,t*9],[-3,7,t*11],2.1,.45),n.stroke(Zo,[1,1,t*8],[0,-2,10*t],1.75,.55),n.oval(11755858,2.15,2.8,9.6*t,1.7,2.95,1.7),n.oval(15506296,2.4,3.4,9.8*t,1.35,2.15,1.45),n.box(ka,3,2,10*t,3,3,11*t),n.box(Zo,2,2,11*t),n.stroke(ka,[2,6,9*t],[0,7,10*t]),n.stroke(F0,[2,1,7*t],[-1,-4,8*t],2.1,.45),n.stroke(ka,[3,1,6*t],[1,-3,8*t],1.85,.6),n.stroke(_s,[4,1,6*t],[3,-5,7*t],2.2,.8),n.stroke(qi,[5,1,6*t],[4,-3,7*t],1.4,.55),n.box(oi,6,0,t,8,3,5*t),n.box(oi,5,1,6*t,7,2,6*t),n.stroke(xs,[8,2,t],[6,4,6*t],1.4,1.7),n.stroke(jr,[8,3,t],[6,5,6*t],.94,.6),n.stroke(qi,[6,5,5*t],[2,7,5*t],1.1,.55),n.stroke(dd,[8,0,3*t],[6,0,5*t]),n.box(Jl,8,1,t*2,8,2,t*5),n.box(Jl,7,1,6*t,7,2,6*t),n.box(oi,8,1,3*t,8,2,3*t),n.box(lm,8,2,4*t);n.oval(um,7,-2.4,0,3.4,2.7,4.55,3),n.oval(dd,8,-2.25,0,2.75,1.9,4,3.7),n.oval(xs,9,-.65,0,2.05,1.45,2.6,3),n.box(kl,10,0,-1,11,0,1);for(const t of Rt)n.box(oi,11,-1,t),n.box(oi,10,-1,2*t),n.box(oi,7,-4,3*t,10,-4,3*t),n.box(Zo,10,-4,3*t,11,-5,3*t),n.box(8732715,9,-2,3*t)}function Ob(n){const t=new On,e=Dt(t),i=Dt(e),s=Dt(i);e.rotation.y=-Jr/2,e.scale.setScalar(1.03/28.5*n),zt(i,c=>{c.oval(xs,0,0,0,5.1,4.7,6.3),c.oval($n,-1,1.4,0,4.65,4.8,6.45)}),zt(s,c=>{c.oval($n,0,7,0,5.2,8.1,6.5),c.oval(_s,-1,12,0,6.7,7.85,8.9),c.oval(qi,-1,15,0,6.4,5.65,8.8),c.oval(13205077,3,8,0,3.05,6.9,5.9),c.oval(15117687,4,10,0,2.55,5.4,5.2);for(const d of Rt)c.oval(15315325,4.2,12.5,3.4*d,3.1,3.75,4.3),c.stroke(jr,[-1,18,4*d],[-6,16,7*d],2.5,.8),c.stroke(qi,[-3,16,5*d],[-8,12,6*d],2.85,.55),c.stroke(_s,[-4,13,6*d],[-8,9,5*d],2.4,.5),c.stroke($n,[-3,9,5*d],[-6,5,4*d],2.25,.65),c.stroke(16765591,[6,13,4*d],[7,11,d],1.3,.75),c.stroke(10440755,[6,9,5*d],[6,8,2*d]);c.stroke(jr,[-3,18,0],[-7,17,0],2.05,.55),c.stroke(qi,[-6,16,0],[-8,12,0],1.5,.8),c.oval($n,2,16,0,5.6,5.5,6.3)});const o=Dt(s,5.85,18.15),r=Dt(o,5.5,-4.1);o.rotation.order="ZXY",zt(o,Fb),zt(r,c=>{c.oval($n,.2,-.8,0,4,2.6,4.8),c.oval(um,2.5,-1,0,2.6,1.65,4.25,3),c.box(oi,3,0,-3,5,0,3),c.box(9583676,3,0,-2,4,0,2),c.box(dd,5,-1,-2,5,-1,2),c.stroke(15911316,[2,-2,-2],[1,-4,0],1.15,.5),c.stroke(15911316,[2,-2,2],[1,-4,0],1.15,.5)});const a=Rt.map(c=>{const d=Dt(i,0,0,4.15*c),m=Dt(d,0,-8.5),f=Dt(m,0,-8.7);zt(d,u=>{u.oval($n,0,-3,0,4.35,6.85,3.8),u.oval(_s,.5,-4,1.3*c,3.8,5.1,2.95),u.stroke(qi,[1,-2,4*c],[1,-6,3*c],1.18,.6),u.oval(xs,.4,-8,0,3.2,3.1,3.2)}),zt(m,u=>{u.stroke(xs,[0,0,0],[0,-7,0],2.95,1.8),u.oval($n,-1,-3,.4*c,2.9,4,2.85),u.stroke(_s,[-1,-2,2*c],[-2,-6,2*c],1.5,.6)}),zt(f,u=>{u.oval(xs,1,0,0,3.55,1.95,3.1,3.3);for(let h=-1;h<=1;h++)u.box(kl,2,-1,h*2,5-ii(h),0,h*2),u.box(9723994,5-ii(h),0,h*2);u.box($n,1,0,-c*3,3,0,-c*3)});const p=Dt(i,0,0,c*8.1),g=Dt(p,0,-11.5),_=Dt(g,0,-11.2);return zt(p,u=>{u.stroke(_s,[0,0,0],[0,-11,0],4.85,3.1),u.oval(qi,0,-.5,.4*c,5,5.1,4.95),u.oval(jr,-.4,1.6,.8*c,4.45,3.25,4.2),u.stroke(15110217,[2,3,3*c],[0,1,5*c],1,.68),u.stroke(jr,[-2,2,4*c],[-4,-3,5*c],1.7,.4),u.stroke(qi,[-3,0,3*c],[-5,-6,4*c],2,.65),u.stroke(_s,[-1,-3,4*c],[-3,-9,4*c],1.88,.52),u.stroke($n,[-2,-6,2*c],[-4,-11,3*c],1.72,.72),u.oval($n,0,-10,0,3.75,3.7,3.66)}),zt(g,u=>{u.stroke($n,[0,0,0],[0,-10,0],3.85,2.95),u.oval(_s,.25,-4.5,.55*c,4.2,5.45,3.86),u.stroke(qi,[1,-1,3*c],[2,-7,4*c],1.46,.44),u.stroke(9193266,[0,-2,4*c],[-2,-7,4*c],1.58,.48),u.stroke($n,[-2,-5,3*c],[-4,-9,3*c],1.63,.72),u.oval(xs,0,-9.7,0,3.4,2.1,3.62)}),zt(_,u=>{u.oval(xs,0,-.5,0,3.44,2.6,3.64,3.75);for(let h=-1;h<=1;h++)u.box(oi,-1,-3,h*2-1,2,-1,h*2),u.box(kl,1,-3,h*2,3,0,h*2),u.box(9659227,3,-2,h*2),u.box(12422002,2,-3,h*2);u.stroke(kl,[2,1,-c*3],[3,-1,-c*2],1.25,1.5)}),{s:c,thigh:d,shin:m,foot:f,arm:p,elbow:g,hand:_}}),l=(c,d,m,f,p)=>{const g=c==="walk",_=c==="run",u=g||_?Me(d*8)*Me((1-d)*7):0,h=_?u:0,v=g?u:0,x=_?34:24,M=e.scale.x*t.scale.x,y=p==null?m*1.95/Kl(n*t.scale.y):p/(x*M),b=y*Jr*2,E=c==="down"?1:c==="fall"?ar(d):0,C=c==="dodge"?Vt(d,.01,.46,.98):0,w=c==="hit"?Vt(d,0,.24,.96):0,S=c==="guard"?Vt(d,0,.46,1):0,P=c==="pounce"||c==="charge"||c==="fire",F=c==="punch"||c==="swipe"||c==="kick",R=c==="bite",I=F||R||P,A=I?Vt(d,0,.31,.52):0,U=I?Vt(d,.3,.6,.9):0,B=I?Vt(d,.6,.76,1):0,k=P?U:0,H=P?Vt(d,.14,.44,.69):0,X=en(m*2.35)*(1-E),q=3.6*U+1.5*B-2.1*A-2.6*w-2*C,$=14.05+.21*X+h*(2.23-.82*tc(b*2))-.61*v-2.85*A-2.55*C-.8*S-1.55*B,j=-.61+.24*h-.11*v+.12*S+.32*w+.2*A-.23*U-.08*B+.15*C+.51*E,ct=.095*u*en(b)+.27*A-.27*U-.13*B+.18*w;i.position.set(-5.1+q,$+6.1*H+2.2*en(Jr*E),1.96*C),i.rotation.set(.18*C+.13*E,.16*C+.06*w,1.66*E),s.rotation.set(.036*u*en(b),ct,j),o.rotation.set(.08*w+.18*C,.39*(1-lc(E,S,u,U))+.033*X-ct*.6,-.99*j-.048+.02*X-.18*k+.17*w-.16*S-.13*B),o.position.x=5.85+(R?2*U:0)-.85*S,r.rotation.z=-.05-.039*X-.29*A-.13*h-.27*w-(R?.47*Vt(d,.07,.46,.66):.15*k);const at=f==null?21:f/M*.86;for(const{s:G,thigh:Y,shin:Q,foot:st,arm:J,elbow:dt,hand:vt}of a){const N=ao(y+(G>0?.5:0),x,_?.37:.56),Et=(-1.2+G*3.1)*(1-u)+N.x*u-q*.77,O=$-1.5-(_?5.5:3.5)*N.lift*u-(.25+.75*G)*C;nr(Y,Q,st,Et,O,8.5,8.7,1,N.pitch*u),Y.rotation.z-=.65*H+.3*E,Q.rotation.z-=H*.65-.32*E;const W=13.3*tc(j)+.4*G*en(b)*u,z=-13.3*en(j)+G*7.4*en(ct);J.position.set(z,W,G*8.1*tc(ct));const nt=ao(y+(G>0?0:.5),x,.55),V=G===-1&&F,Z=V?U:k,pt=S+(V?0:F?.53*U:0),_t=(5.5+G*2.7)*(1-u)+v*nt.x-q*(1-Z),D=$+W-3.5-4.2*v*nt.lift-1.45*G*C,T=lc(-5,ud(11,$+W-at));nr(J,dt,vt,_t,D,11.5,11.2,-1);const tt=G*tc(b),rt=(V?.72:P?1.15:0)*A,ft=lc(h,pt,Z,rt,E),lt=h*(.15+.85*tt)+pt*.48+rt*.9+Z*(1.35-.035*T),Tt=h*.96+pt*1.92+rt*1.48+Z*.38;J.rotation.z=J.rotation.z*(1-ft)+lt-.15*E,dt.rotation.z=dt.rotation.z*(1-ft)+Tt+.38*E,vt.rotation.z=vt.rotation.z*(1-ft)+.31*pt-.08*Z-.2*h,J.rotation.x=-G*(.07*h+.23*rt+.17*H+.29*E)+G*.17*pt,J.rotation.y=G*(.19*Z+.13*pt)-.16*B}};return l("idle",0,0),{root:t,pose:l}}const{sin:un,cos:uc,PI:dc,abs:fd,sqrt:dm}=Math,js=2301221,ec=3482922,ta=16772029,pd=15385737,Vd=12486212,Ls=5399862,bo=7833674,kr=3097394,Na=3558966,tu=11250266,Fa=12167778;function Is(n,t,e,i,s){for(let o=1;o<e.length;o++){const r=(s-i)/(e.length-1);n.stroke(t,e[o-1],e[o],i+(o-1)*r,i+o*r)}}function zb(n,t){const e=new On,i=Dt(e),s=Dt(i);i.rotation.y=-dc/2;const o=Di.croc.front*n/41;i.scale.set(o,t*n/14.5,o),zt(s,f=>{f.oval(Fa,0,-1.3,0,19.5,4.6,7.6),f.oval(Ls,0,0,0,19.8,5,8.1),f.oval(bo,-1,1.5,0,17.8,4.3,7.2),f.oval(Ls,13,.5,0,7.8,4.4,6.3);for(let p=-16;p<=14;p+=3){const g=1-(p/21)**2,_=Math.round(4.7*g+.6),u=Math.round(2+g*3.3);for(const h of Rt)f.box(kr,p,u-1,h,p+1,u+1,h*2),f.box(bo,p+1,u+1,h,p+1,u+1,h*2),f.box(Na,p,u-2,h*_,p+1,u,h*(_-1)),f.box(tu,p+1,u,h*_,p+1,u,h*(_-1)),f.stroke(p%2?kr:Ls,[p,u-3,h*(_+1)],[p+1,-2,h*(_+2)]),f.box(Fa,p,-3,h*(_+1),p+1,-3,h*(_+1))}});const r=Dt(s,15,.35),a=Dt(r,2,-1.22);zt(r,f=>{f.oval(Ls,3,1,0,8.2,3.8,6.4),f.oval(bo,9,1,0,7.5,2.7,4.5),f.oval(Ls,15,.65,0,6.1,2.2,3.55,3.6),f.oval(bo,19,1,0,3.1,2.6,3.3),f.oval(6565673,10,-1,0,11.6,1,3.6,3.4);for(const p of Rt){f.oval(kr,5,3.25,p*4.2,3.1,2.1,2.2),f.oval(bo,5,4.05,p*4.2,3.4,1.5,2.3),f.box(js,5,2,p*6,7,4,p*6),f.box(15644218,5,3,p*6,7,3,p*6),f.box(js,6,3,p*6),f.box(16770422,7,4,p*6),f.stroke(tu,[4,5,p*6],[8,4,p*5],1,0),f.stroke(Na,[7,2,p*5],[14,1,p*3],1,.5),f.stroke(tu,[10,3,p*2],[17,2,p*2]),f.box(kr,19,3,2*p,20,3,2*p),f.box(js,20,3,2*p),f.stroke(Fa,[5,0,p*6],[13,0,p*4]),f.box(Fa,14,0,p*3,21,0,p*3);for(let g=7;g<=21;g+=2){const _=g<10?5:g<13?4:3;f.box(ta,g,-1,p*_,g,g===11||g===19?-3:-2,p*_)}}}),zt(a,f=>{f.oval(Fa,8,-1.5,0,11,1.6,4,3.2),f.oval(7418158,8,-.5,0,10.8,1,3.8,3.2),f.oval(13457989,8,0,0,8.4,.65,2.5);for(const p of Rt){f.stroke(pd,[4,-2,p*4],[17,-2,p*3],1,1);for(let g=6;g<19;g+=2)f.box(ta,g,-1,p*3,g,g===14?1:0,p*3)}});const l=[];let c=s;for(let f=0;f<3;f++){const p=Dt(c,f?-13:-15,f?-.42:0,0),g=[5.2,3.7,2.3,.45];zt(p,_=>{_.stroke(Ls,[0,0,0],[-14,-.5,0],g[f],g[f+1]);for(let u=0;u<=12;u+=3){const h=Math.round(g[f]+u*(g[f+1]-g[f])/13);for(const v of Rt){const x=Math.floor(h*.51)*v;_.box(kr,-u,h-2,x,-u-1,h,x),_.box(bo,-u,h,x),_.box(Na,-u,-1,h*v,-u-1,0,h*v)}}}),c=p,l.push(p)}const d=Rt.flatMap(f=>Rt.map(p=>{const g=Dt(s,10.5*p,-.1,5*f),_=Dt(g,-2.5*p,-2.4,5*f),u=Dt(_,1.5,-2.57,f);return zt(g,h=>{h.stroke(Ls,[0,0,0],[-2.5*p,-2.4,f*5],3.2,2.35),h.stroke(bo,[0,1,f],[-2.5*p,-1,f*6],1,.6),h.box(kr,-2*p,-2,6*f,-2*p,-1,7*f)}),zt(_,h=>h.stroke(Na,[0,0,0],[1.5,-2.6,f],2.24,1.55)),zt(u,h=>{h.oval(Ls,1,-.46,0,2.5,1,2.1);for(let v=-1;v<=1;v++)h.stroke(Na,[1,-1,0],[4-fd(v),-1,v*2],1,.7),h.box(Vd,5-fd(v),-1,v*2)}),{s:f,end:p,arm:g,wrist:_,foot:u}})),m=(f,p,g,_,u)=>{const h=1/dm(n*e.scale.y),v=u==null?g*1.84*h:u/(i.scale.x*e.scale.x*14),x=v*2*dc,M=f==="dodge"?Vt(p,0,.5,.98):0,y=_==null?.8:eo(_/(i.scale.y*e.scale.y*18)-.3),b=(f==="walk"?.78:f==="run"||f==="charge"?1:0)*Me(p*8)*Me((1-p)*6),E=f==="bite"||f==="charge"||f==="pounce",C=E?Vt(p,.32,.6,.92):0,w=E?Vt(p,.6,.755,1):0,S=E?Vt(p,0,.29,.52):0,P=E?Vt(p,.05,.43,.6):0,F=f==="swipe"?Vt(p,.05,.56,.92):0,R=f==="hit"?Vt(p,0,.28,1):0,I=f==="down"?1:f==="fall"?ar(p):0,A=un(g*2.4)*(1-I);s.position.set(4+4*C-2.2*R-1.6*S-1.8*w,7.57+.1*A+b*(.72+.22*un(x*2))+1.5*C+.91*I+6.85*un(dc*I),1.8*M),s.rotation.set(I*2.93+.05*b*un(x),b*.105*un(x)+F*.52+.18*w-.09*S+.13*M,.06*C+.11*R),r.rotation.set(-.14*F+.28*w,.155*(1-I)*(1-C)-.15*b*un(x)+.26*F+.21*R,.097+.019*A+.35*P+(.16*y-.084)*C+.12*R-.065*S),a.rotation.z=-.165-.028*A-.51*P+.16*C-.12*R;for(let U=0;U<3;U++){const B=l[U];B.rotation.y=(.13+un(g*1.85-U*.65)*.12+.24*b*un(x-U*.69)+.34*F-.13*M-.13*w)*(1-I),B.rotation.z=(U===0?.105:U===1?.012:-.062)*(1-I)-.044*C}for(const{arm:U,wrist:B,foot:k,s:H,end:X}of d){const q=ao(v+(H===X?0:.5),14),$=b*q.x/3.5,j=q.lift*b+(H===1?.5:0)*M;U.rotation.y=.58*H*$,U.rotation.x=H*(.28*j-.6*I)-s.rotation.x*(1-I)**7,B.rotation.z=.35*$+.42*j+.41*I,k.rotation.z=-.38*$-.23*j}};return m("idle",0,0),{root:e,pose:m}}const Bb={muskox:[5256755,2891814,8410428,13080156],ibex:[11630918,5911851,13539679,15586720],elk:[12544309,5910566,14651714,16767893]};function Hb(n,t){for(const e of Rt)if(t==="muskox")n.oval(pd,2,5,3*e,4.6,2.6,3.6,3),n.stroke(ta,[4,6,e],[3,6,6*e],1.7,1.5),Is(n,pd,[[2,5,5*e],[0,4,8*e],[-1,0,9*e],[1,-4,10*e]],2.6,1.6),Is(n,ta,[[1,-4,10*e],[4,-5,11*e],[7,-3,12*e],[8,1,12*e]],1.85,.65),n.stroke(ec,[8,0,12*e],[8,2,12*e]);else if(t==="ibex"){let i=[0,4,e*2.5];for(let s=1;s<=22;s++){const o=s*1.95/22,r=[-.24-15*(1-uc(o)),4+15*un(o),e*(2.5+.38*s)],a=2.44-.075*s;n.stroke(s<4?6899762:9265725,i,r,a+.08,a),s%2===0&&s<18&&n.oval(12817499,r[0]+uc(o)*a*.74,r[1]+un(o)*a*.74,r[2],1.01,1.14,a+.11),i=r}n.stroke(5585456,i,[-22,16,11*e])}else Is(n,7817521,[[0,4,2*e],[1,7,4*e],[-1,10,6*e],[-5,13,8*e],[-11,16,10*e]],1.95,1.45),Is(n,11301437,[[-11,16,10*e],[-16,19,11*e],[-18,22,11*e]],1.45,.61),Is(n,11102780,[[1,7,4*e],[6,8,5*e],[8,11,6*e]],1.55,.69),Is(n,12288073,[[-3,11,7*e],[-1,15,8*e],[-1,18,8*e]],1.54,.69),Is(n,11301437,[[-8,14,9*e],[-6,19,11*e],[-7,22,11*e]],1.66,.69),Is(n,12944452,[[-13,17,10*e],[-12,20,10*e],[-13,23,10*e]],1.5,.62),n.stroke(ta,[-16,19,11*e],[-20,19,13*e],1.05,.49),n.stroke(Vd,[1,5,3*e],[-1,9,5*e],1.26,1.06)}function Vb(n,t,e){const i=n==="muskox",s=n==="elk",[o,r,a,l]=Bb[n],c=new On,d=Dt(c),m=Dt(d);d.rotation.y=-dc/2;const f=i?20.5:s?26:22.5,p=i?34:s?34.5:31;d.scale.setScalar(e*t/p);const g=Dt(m,i?11:10,i?2:3),_=Dt(g,i?10:s?11:8,i?1:s?10.2:7.75),u=Dt(m,i?-19:-16,3);zt(m,y=>{if(i){y.oval(r,-1,-1,0,20.8,11.3,9.9,2.66),y.oval(o,6,1,0,14.5,12,10.6,2.52),y.oval(a,-4,5,0,14.9,5.6,9.2),y.oval(l,-6,7.3,0,10.1,3.7,6.7);for(const b of Rt)for(let E=0;E<18;E++){const C=-18+E*2,w=b*(10.35-3.2*(fd(C)/19)**4),S=4.8+2.7*un(E*.62)+.17*C,P=-13+1.95*uc(E*2.7);y.stroke(E%3?o:r,[C,S,w-1*b],[C-.35,P,w],2.38,.61),y.stroke(E%4===0?4730668:6833462,[C,S,w],[C-1,S-5-E%4,w+1*b],1.53,.56),E<13&&y.stroke(a,[C,6,w-b*3],[C-1,2+2.1*uc(E*1.5),w],1.51,.7)}}else{y.oval(o,-1,0,0,17.2,7.3,6.6,2.45),y.oval(a,-4,2,0,14.1,5.8,6.4),y.oval(l,-1,-4.6,0,12.4,3.5,5.6),y.oval(o,-10,0,0,8.7,7.6,6.55),y.oval(l,-15,1.2,0,4.2,5.3,5.55),y.oval(o,9,0,0,8,8.45,6.5),y.stroke(s?r:7684135,[9,7,0],[-13,7.5,0],1.2,.58);for(const b of Rt)y.stroke(a,[-12,5,b*4],[-2,5,b*5],1.21,.59),y.stroke(9327151,[8,-5,b*5],[-5,-5,b*5],1,.8),y.stroke(l,[-10,-3,b*5],[-12,2,6*b],1.21,.6)}}),zt(g,y=>{const b=_.position.x,E=_.position.y;y.stroke(s||i?r:o,[0,0,0],[b,E,0],i?9:6.4,i?6:3.6),y.stroke(i?o:s?7815211:a,[2,1,0],[b,E+1,0],i?7:5,i?5:3);for(const C of Rt)for(let w=0;w<5;w++){const S=w/5,P=i?11:s?6.8:4.9,F=C*((i?8:5)-S*2);y.stroke(w%2?s?7618088:o:r,[b*S,E*S+1,F],[b*S-2,E*S-P,F],i?2.95:1.96,.51)}}),zt(_,y=>{const b=i?6:4,E=i?3810600:s?8995621:o;y.oval(E,1,0,0,i?7:5.4,b+1,b),y.stroke(i?o:12023617,[3,-.5,0],[8,-3,0],i?5.4:3.25,i?3.8:2.35),y.oval(i?9593668:l,8,-3,0,3.65,i?3.55:2.46,i?4.5:2.85),y.oval(js,10,-2.3,0,1.95,i?2.3:1.4,i?3.5:2.18,2.8),y.box(ec,9,-4,i?-3:-2,11,-4,i?3:2),n==="ibex"&&(y.stroke(r,[5,-4,0],[4,-10,0],2.3,.61),y.stroke(ec,[6,-5,1],[4,-9,1],1.21,.64));for(const C of Rt)y.stroke(i?o:r,[-2,2,C*(b-1)],[-5,i?2:5,C*(b+4)],2.65,1),y.stroke(i?a:l,[-2,3,C*b],[-4,i?3:5,C*(b+3)],1.34,.49),y.stroke(i?a:l,[3,3,C*(b-1)],[7,0,C*(b-2)],1,.69),y.stroke(i?10251592:l,[3,-1,C*b],[7,-3,C*(b-2)]),y.box(js,2,0,C*b,4,1,C*b),y.box(16491316,3,0,C*b),y.box(16768923,2,1,C*b),i&&(y.box(js,3,0,6*C,5,2,6*C),y.box(Vd,4,1,6*C),y.box(ta,5,1,6*C)),y.box(1381147,11,-2,C*(i?3:1));Hb(y,n)}),zt(u,y=>{y.stroke(i?r:l,[0,0,0],[-4,i?-7:s?-3:2,0],2.5,1.16),y.stroke(i?js:r,[-1,1,0],[-5,i?-9:s?-2:3,0],1.38,.63)});const h=(f-1.95)*.49,v=(f-1.95)*.51,x=Rt.flatMap(y=>Rt.map(b=>{const E=b===1,C=(E?1:-1)*(i?11.5:10),w=Dt(m,C,0,y*(i?6.2:4.1)),S=Dt(w,0,-h),P=Dt(S,0,-v),F=i?4.45:E?2.96:3.75;return zt(w,R=>{R.oval(o,0,-1,0,F+1,h*.77,F),R.stroke(i?r:o,[0,-1,0],[0,-h,0],F,F*.5),R.stroke(i?o:a,[-.3,2,F*y*.65],[.3,-h*.65,F*.67*y],F*.53,.45),R.oval(r,0,-h,0,F*.57,2.2,F*.56)}),zt(S,R=>{const I=i?2.3:1.6;R.stroke(i?l:r,[0,0,0],[0,-v,0],I+.24,I-.3),R.stroke(i?a:o,[.5,-1,y],[.5,-v*.57,y],I*.67,.65),R.oval(ec,0,-v+1,0,I+.1,1.64,I)}),zt(P,R=>{for(const I of Rt)R.oval(js,.76,-.9,I*.84,i?2.57:2.16,1.31,i?1.3:1.04,3.3);R.box(5718074,0,0,-1,2,0,1),R.box(ec,2,-1,0)}),{s:y,end:b,x:C,thigh:w,shin:S,foot:P}})),M=(y,b,E,C,w)=>{const S=f*(y==="walk"?1.1:i?1.47:1.86),P=w==null?E*(i?1.63:2.21)/dm(t*c.scale.y):w/(S*d.scale.x*c.scale.x),F=P*2*dc,R=y==="dodge"?Vt(b,.03,.5,.96):0,I=C==null?0:eo(C/((f+10)*d.scale.y*c.scale.y))-.72,A=(y==="walk"?.78:y==="run"||y==="charge"?1:0)*Me(b*8)*Me((1-b)*6),U=y==="charge"||y==="bite",B=U?Vt(b,.19,.6,.94):0,k=U?Vt(b,.6,.74,.98):0,H=U?Vt(b,0,.28,.58):0,X=y==="swipe"||y==="kick"?Vt(b,.07,.6,.98):0,q=y==="hit"?Vt(b,0,.21,.94):0,$=y==="hit"?Vt(b,.14,.5,1):0,j=y==="down"?1:y==="fall"?ar(b):0,ct=un(E*2.4)*(1-j),at=.028*A*un(2*F)-.067*B+.14*q+.25*X,G=f+.18*ct-A*(.96+.97*uc(2*F))-(i?2.1:2.7)*H-1.1*B-2.4*R-2*$;m.position.set(1.72*B+2.3*X-1.7*q-1.4*H+.9*k,G*(1-j)+(i?14.42:7.9)*j+(i?13:19)*j*(1-j),2*R),m.rotation.set(1.53*j+.105*R,.115*q+.17*R-.08*k,at),g.rotation.z=.021*ct-.035*A-(i?.16:.48)*B-.12*H+.14*q+.105*X-.19*j+.13*k+.14*I*B-.14*R,_.rotation.z=.02*ct-(i?.22:s?.37:.43)*B-.16*H+.09*X-.17*j+.19*k+.17*I*B-.09*$,_.rotation.y=(i?.34:s?.13:.2)*(1-j)*(1-B)*(1-A)+.039*un(E*1.4)*(1-j)+.12*q,_.rotation.x=j*(i?-.5:-.73),u.rotation.y=.21*un(3*E)*(1-j),u.rotation.z=-.17*A-.06*ct+.12*j;for(const{s:Y,end:Q,x:st,thigh:J,shin:dt,foot:vt}of x){const N=ao(P+(Y===Q?0:.5),S,y==="walk"?.54:.4),Et=N.lift*A,O=(Q*1.55+Y*(Q>0?1.8:2.3))*(1-A)+N.x*A+1.4*H,W=G-2.5+st*un(at)-Et*(i?3.9:6);if(nr(J,dt,vt,O,W,h,v,-Q,N.pitch*A),J.rotation.z-=at,Q===1){const z=X*(Y<0?1:.52);J.rotation.z+=(1.39-J.rotation.z)*z,dt.rotation.z+=(-.08-dt.rotation.z)*z,vt.rotation.z+=(-1.13-vt.rotation.z)*z}J.rotation.z+=j*(Q*.47+.16*Y-J.rotation.z),dt.rotation.z+=j*(Q*.39-dt.rotation.z),vt.rotation.z+=j*(-Q*.53-vt.rotation.z)}};return M("idle",0,0),{root:c,pose:M}}function Gb(n,t){const e=Di[n].shoulder/100;return n==="croc"?zb(t,e):Vb(n,t,e)}const Ui=2431268,gn=4797242,gi=8463653,Un=12468263,gl=15029799,Be=14584102,Oa=16763217,_l=Zn(16759861),Us=Zn(16730891),vo=1519426,ki=3624291,Nr=6124676,O0=10399674,ks=7845571,za=11196630,Ni=4685457,Wr=15793407,ps=12836587,ms=1275264,ko=1756354,$r=Zn(5439474),eu=5389363;function nu(n,t,e,i,s,o,r){n.stroke(ms,[t,e,i],[t+s,e+o,i+r],2.2,.4),n.stroke(ko,[t+1,e+1,i],[t+s,e+o,i+r],1.35,.4),n.stroke($r,[t+1,e+2,i],[t+s,e+o,i+r])}const Wb={head(n){n.oval(Ui,0,0,0,4.7,5.3,4.3,3.5),n.oval(gi,-1,1,0,4.7,4.9,4.5,3.1),n.oval(Un,0,3,0,4.7,3.3,4.1,3.6),n.oval(Ui,3,0,0,2.3,2.7,4,3.3),n.stroke(gn,[4,3,0],[-6,5,0],2,.9),n.stroke(gl,[3,5,0],[-5,6,0],1,.4);for(const t of Rt)n.stroke(Be,[5,1,t],[1,3,4*t],1,1),n.stroke(Oa,[5,2,t],[2,3,4*t]),n.stroke(Zn(16772488),[5,0,t],[5,0,t*3]),n.box(Us,4,0,4*t,3,0,4*t),n.stroke(Un,[1,0,4*t],[4,-4,2*t],1.6,1),n.stroke(Oa,[2,-1,4*t],[4,-4,t]),n.stroke(gn,[0,1,4*t],[-4,4,5*t],1.3,.6),n.stroke(Be,[0,1,5*t],[-6,4,5*t],1,.5),n.box(Us,0,1,5*t);n.oval(gn,4,-3,0,1.6,1.6,2.3),n.box(Be,5,-4,-1,5,-3,1),n.box(Ui,5,-3,0),n.box(Oa,5,1,0,5,4,0)},ribbon(n){n.stroke(gi,[1,0,0],[-4,2,0],2,1.6),n.stroke(Un,[-3,2,0],[-9,1,0],1.7,.5),n.stroke(gl,[-2,3,0],[-7,3,0],1,.5),n.stroke(Be,[-2,0,0],[-7,-1,0])},chest(n){n.oval(gn,0,16,0,3.3,4.7,3.6),n.oval(Ui,0,9,0,4.2,9.1,6,3),n.oval(gi,-.7,12,0,4.2,5,7.5,3);for(const t of Rt){n.oval(Un,2.8,13,3.5*t,2.6,3.4,3.5,3.4),n.stroke(gl,[5,13,2*t],[4,15,6*t],1.1,.4),n.stroke(Be,[5,11,t],[4,13,6*t],1,.7),n.stroke(Oa,[5,10,t],[4,12,6*t]),n.stroke(Us,[5,12,2*t],[5,14,5*t]),n.stroke(_l,[5,13,2*t],[4,15,4*t]);for(let e=0;e<3;e++){const i=4+e*2;n.stroke(e===2?Un:gi,[4,i,t],[3,i+1,5*t],1,1),n.stroke(Be,[4,i,2*t],[3,i+1,5*t]),n.stroke(gn,[-4,i,0],[-3,i+1,t*5],1,1)}n.stroke(Un,[-4,15,2*t],[-5,9,5*t],1.2,.8),n.stroke(Be,[-4,15,2*t],[-5,10,5*t])}n.stroke(Ui,[5,9,0],[5,15,0],1.5,1),n.stroke(Us,[6,10,0],[6,14,1],1,.7),n.stroke(_l,[6,10,0],[6,12,0]),n.oval(gn,0,17,0,4.2,1.4,5.9,3),n.box(Be,3,17,-3,4,17,3)},belt(n){n.oval(Ui,0,-1,0,4.5,4.2,5.6,3);for(const t of Rt)n.box(gi,-3,-5,4*t,3,0,5*t),n.box(Un,-2,-3,5*t,2,-1,6*t),n.box(Be,-2,-4,5*t,2,-4,6*t),n.stroke(gn,[-3,0,t*3],[-5,-7,4*t],1.9,1.1);n.box(gn,4,-5,-2,5,1,2),n.box(Be,5,-5,-2,5,-5,2),n.oval(gn,0,1,0,5.5,1.7,6.4,4),n.box(Be,5,0,-2,5,2,2),n.box(gi,6,1,-1,6,1,1),n.box(_l,6,1,0)},scarf(n){n.stroke(gi,[0,0,0],[-6,-6,1],1.7,1.1),n.stroke(Un,[-5,-6,1],[-10,-8,1],1,.5),n.stroke(Be,[-3,-3,2],[-8,-7,2])},arm(n,t){n.oval(Ui,0,-5,0,2.6,5.4,2.5),n.oval(gn,0,-1,0,3.8,4.4,3.4,3),n.oval(Be,0,-1,0,4.1,3.1,3.7,3),n.oval(gi,0,.4,0,4.2,3,3.9,3),n.oval(Un,0,1,t,3.8,2.6,3.3,3),n.stroke(gl,[2,2,3*t],[-2,2,3*t],1,.4),n.stroke(Be,[2,-1,4*t],[-3,1,4*t]),n.stroke(Us,[2,0,4*t],[-2,2,4*t]),n.oval(gi,0,-5,0,2.8,1.6,2.6,3.5),n.box(Be,-1,-6,2*t,1,-6,2*t)},fist(n,t){n.oval(gn,0,-3,0,3.1,5,3,3.5),n.oval(gi,0,-4,0,3.3,3.4,3.2,3),n.oval(Un,0,-3,0,3.2,2.2,3.3,3),n.oval(Be,0,-6,0,3.3,1.2,3.2,4),n.stroke(Us,[-1,-5,3*t],[1,-3,3*t],1,.5),n.stroke(_l,[0,-4,4*t],[-1,-2,3*t]),n.oval(Ui,0,-9,0,2.9,2.8,2.8,4),n.box(Un,-2,-10,-2,2,-8,2),n.box(gn,2,-9,-2*t,3,-8,-t);for(let e=-2;e<=2;e+=2)n.box(Be,-2,-11,e,1,-10,e),n.box(Oa,1,-11,e);n.box(Us,-1,-8,2*t,1,-8,2*t)},thigh(n,t){n.oval(Ui,0,-6,0,3,6.7,2.8,3.1),n.oval(gn,.5,-6,1*t,2.8,4.5,2.3,3),n.stroke(Un,[1,-4,3*t],[2,-8,2*t],1,.6),n.box(Be,2,-8,2*t)},shin(n,t){n.oval(gn,0,-6,0,2.5,6.4,2.5,3.5),n.oval(gi,.5,-5,0,2.6,4.3,2.8,3.5),n.oval(Un,1,-.3,0,2.5,2.8,2.8,3),n.stroke(Be,[3,-1,0],[2,-8,0],1.2,.6),n.stroke(Us,[1,-2,2*t],[1,-7,2*t]),n.oval(Be,0,-9,0,2.6,1.2,2.4,3.4)},foot(n){n.oval(gn,1,-.4,0,4.7,2.1,2.5,3.8),n.box(Ui,-2,-2,-2,5,-2,2),n.box(Un,3,-1,-2,5,0,2),n.box(Be,5,-1,-2,5,-1,2)}},$b={head(n){n.oval(Ni,0,0,0,4.9,5.1,4.7,3.2),n.oval(ks,2,0,0,3,4.3,4.4,3.6),n.oval(za,3,-2,0,2.2,2.6,3.1,3),n.box(Ni,5,-3,-2,5,-3,2),n.box(za,5,-1,-1,6,0,1);for(const t of Rt){n.box(vo,4,0,t,5,1,3*t),n.box($r,5,0,2*t,5,0,3*t),n.stroke(ps,[5,1,t],[3,2,4*t],1.2,.6),n.box(Ni,0,-1,4*t,1,1,5*t),n.stroke(Wr,[1,1,4*t],[2,-3,4*t],1.4,1.2),n.stroke(ps,[2,-3,4*t],[4,-6,2*t],1.7,.7),n.stroke(Wr,[4,-4,2*t],[4,-6,0],1.6,.6),n.stroke(ps,[-2,3,4*t],[-4,-1,4*t],1.6,1.2),n.box(ms,-4,-2,4*t,-3,-2,5*t);for(let e=0;e<4;e++)n.oval(iu(e),4+e%2,-3-e*2,3*t,1.35,1.65,1.35);n.box(ms,4,-8,2*t,5,-8,4*t),n.box(ko,5,-8,4*t)}n.oval(ps,-2,2,0,4.3,4,4.7,3);for(let t=-2;t<=2;t++)n.stroke(iu(t),[2,4,t*2],[-5,5-Math.abs(t),t*2],1.6,1);n.oval(Wr,-2,5,0,4,1.7,2.3),n.stroke(Wr,[1,4,2],[4,2,3],1.4,.6)},ribbon(n){for(const t of Rt){for(let e=0;e<8;e++){const i=-1-Math.round(e*1.1),s=1-2*e,o=t*(2+e%2)+1;n.oval(iu(e),i,s,o,1.8,1.7,1.7),(e===1||e===4||e===6)&&n.oval(ms,i,s-.8,o,1.9,.9,1.6,3)}n.stroke(Wr,[-9,-13,3*t+1],[-10,-16,4*t+1],1.7,.6)}},chest(n){n.oval(Ni,0,16,0,3.8,4.6,3.8),n.oval(Ni,0,9,0,4.8,8.1,6.5),n.oval(ks,0,12,0,4.9,5.7,8.4),n.oval(ks,1,5,0,3.2,5.8,4.9);for(const t of Rt){n.oval(za,3,12,3.6*t,2.7,3.3,3.7,3),n.stroke(ps,[5,14,t],[3,15,t*6]),n.oval(ks,-2,10,5*t,2.7,5,2.9);for(let e=4;e<=8;e+=2)n.oval(ks,4,e,1.5*t,1.3,1.1,1.6);n.stroke(ki,[-4,8,3*t],[-4,15,6*t],2,2.5),nu(n,-4,14,5*t,-1,5,2*t)}for(let t=3;t<17;t++){const e=Math.round(-5+(t-3)*.81),i=t<10?5:t<15?6:4;n.box(vo,i-1,t,e-2,i,t,e+1),n.box(ki,i,t,e-1,i,t,e),n.box(Nr,i,t,e+1)}n.oval(ki,5,13,4,2,3,3,3),n.oval(ms,7,13,4,1.1,2,2),n.box($r,8,12,4,8,14,4),n.box(ko,8,13,3,8,13,5)},belt(n){n.oval(vo,0,-1,0,4.9,4.3,6.4,3),n.oval(eu,0,1,0,5.1,2.6,6.6,3.8),n.box(ms,4,-6,-3,5,1,3);for(const t of Rt)n.stroke(Nr,[3,0,5*t],[2,-5,6*t],2,1.6),n.stroke(ki,[0,0,6*t],[-1,-4,6*t],1.6,1.4),n.stroke(ko,[5,-4,3*t],[5,-7,t]),n.box(ps,-2,1,6*t,2,1,6*t);n.oval(ki,5,1,0,1.8,2.1,2.6,3),n.box(ko,7,0,0,7,2,0),n.box($r,7,1,0)},scarf(n){n.stroke(ms,[0,0,0],[-3,-8,0],1.9,.7),n.stroke(Ni,[-1,0,-2],[-6,-7,-2],1.5,.5),n.stroke(ps,[-3,-5,1],[-4,-8,0])},arm(n,t){n.oval(ks,0,-4,0,3.6,5.9,3.2),n.oval(za,1,-5,t,2.5,3.7,2.2),n.oval(vo,0,-.8,0,4.7,4.1,4.6,3),n.oval(ki,0,.6,0,4.8,4.1,4.3,3.1),n.oval(Nr,-1,2,t,3.6,2.4,3.4,3),n.stroke(O0,[3,1,3*t],[0,3,4*t],1,.5),n.stroke(ko,[2,0,4*t],[-2,-2,4*t]),nu(n,-1,2,t*2,-3,t>0?6:4,2*t),nu(n,1,2,3*t,0,4,2*t),n.oval(eu,0,-7,0,3.1,1.3,2.8,3)},fist(n,t){n.oval(Ni,0,-.5,0,2.8,3.4,2.8),n.oval(vo,0,-4,0,3.5,3.7,3.6,3),n.oval(ki,0,-4,0,3.7,2.6,3.6,3.5),n.oval(Nr,0,-4,3*t,2,2.4,1.3,3),n.stroke(ko,[0,-6,t*4],[1,-4,t*4]),n.stroke($r,[1,-4,t*4],[0,-2,t*4]),n.oval(ks,.3,-9,0,3.1,2.7,2.9,3.5),n.box(za,-2,-11,-2,1,-10,2);for(const e of[-1,1])n.box(Ni,1,-11,e,1,-10,e);n.box(Ni,2,-9,-2*t,3,-8,-t),n.box(ps,-1,-11,0,1,-11,1)},thigh(n,t){n.oval(ki,0,-4,0,3.5,5.3,3.5),n.oval(Ni,0,-8,0,3.1,4.7,2.9),n.stroke(ks,[2,-5,t*2],[2,-10,t],1.4,.6)},shin(n,t){n.oval(vo,0,-6,0,3.1,6,3,3.5),n.oval(ki,0,-5,0,3.1,4.4,3.3,3.4),n.oval(Nr,1,0,0,3.2,2.7,3.1,3),n.stroke(O0,[3,1,0],[3,-7,0],1,.6),n.stroke(ms,[1,-2,t*3],[0,-6,t*3],1,.5),n.box($r,1,-4,3*t),n.oval(eu,0,-9,0,2.8,1.6,2.9,3.5)},foot(n){n.oval(ki,1,-.5,0,5,2.2,2.9,3.4),n.box(vo,-3,-2,-2,5,-2,2),n.box(Nr,3,-1,-2,5,0,2),n.box(ms,2,0,-2,2,0,2)}};function iu(n){return n%2?Wr:ps}const Fr=2103076,Fi=4268340,Ns=7746359,su=11947571,Xb=11820094,Ba=14123601,ou=15902827,z0=16763020,qb=10239801,Or=1384501,xl=2372690,B0=3556707,Ml=4859441,cn=553084,_i=1415322,yo=5231550,Fs=1196882,Oi=13073458,kn=16764256,H0=16772552,jb=14991255,Yb={head(n){n.oval(Xb,0,0,0,4,4.65,3.95,3),n.oval(Ba,1,.4,0,3.75,4.45,3.6,3.3),n.box(ou,3,-2,-3,4,2,3),n.box(ou,3,-3,-2,4,-3,2),n.box(Ba,3,-4,-1,4,-4,1),n.box(qb,4,-3,-1,4,-3,1),n.box(z0,5,-1,0),n.box(Ba,4,-2,0);for(const t of Rt)n.box(Fr,4,0,t,4,1,3*t),n.box(H0,4,0,t),n.box(Fs,4,0,2*t),n.box(Fr,3,1,4*t),n.box(Ns,4,2,2*t,4,2,3*t),n.box(z0,4,-1,2*t),n.box(Ba,4,-1,3*t),n.box(ou,1,-1,4*t,1,0,4*t),n.box(kn,1,-2,4*t),n.box(_i,1,-3,4*t);n.oval(Fi,-1,2.6,0,4.7,3.7,4.45,2.9),n.oval(Fr,-2,.3,0,3.45,3.5,4.15,3),n.oval(Ns,-.8,4,0,4.4,2.1,3.95);for(const t of Rt)n.stroke(Fi,[3,4,t],[1,3,4*t],1.65,1.15),n.stroke(Ns,[3,5,t],[-3,5,3*t],1.3,.6),n.stroke(su,[1,5,3*t],[-2,5,3*t]),n.stroke(Fi,[2,3,4*t],[3,-1,4*t],1,.65),n.stroke(Ns,[3,2,4*t],[3,-2,4*t]),n.box(Fi,3,-3,4*t),n.stroke(cn,[3,3,4*t],[-3,3,4*t]),n.box(kn,2,3,4*t),n.stroke(Fi,[-4,3,3*t],[-3,-2,3*t],1.8,.7),n.box(cn,3,3,3*t,4,3,3*t);n.box(_i,4,3,-2,4,3,2),n.box(kn,4,3,0,4,4,0),n.box(Fi,3,4,-3,4,5,-1),n.box(Ns,2,5,-2,3,6,1),n.box(su,2,6,0)},ribbon(n){n.stroke(Fi,[0,0,0],[-4,0,0],2.1,2.6),n.stroke(Fi,[-4,0,0],[-7,-4,0],2.55,2.2),n.stroke(Fr,[-7,-4,0],[-9,-10,0],2.1,1.6),n.stroke(Fi,[-9,-10,0],[-12,-12,1],1.7,.5),n.stroke(Ns,[-4,1,1],[-7,-4,2],1.75,1),n.stroke(Ns,[-7,-4,2],[-9,-9,2]),n.stroke(su,[-4,2,1],[-6,0,2]),n.stroke(Ns,[-3,1,-2],[-6,-3,-2]),n.stroke(Fi,[-5,-1,-1],[-5,-7,-2],1.1,.7),n.box(Oi,-2,-2,-2,-1,2,2),n.box(kn,-2,1,-2,-1,2,2),n.box(_i,-1,-1,-2,-1,0,2)},chest(n){n.oval(Ba,0,16,0,2.5,3.9,2.4),n.oval(xl,-.3,10,0,3.8,7.25,5.35,3),n.oval(Fs,0,6,0,3.15,6,4.45,3),n.oval(cn,0,12.5,0,4.22,4.5,6.4,3.2),n.oval(_i,1,13,0,3.35,3.9,5.9,3);for(const t of Rt)n.stroke(_i,[2,5,3*t],[3,11,5*t],1,1.15),n.stroke(yo,[4,14,3*t],[3,15,5*t]),n.stroke(kn,[3,16,4*t],[4,12,t]),n.stroke(Oi,[-3,16,4*t],[-4,12,t]),n.stroke(cn,[2,15,5*t],[-3,14,5*t],1.75,1),n.box(Fs,-2,15,6*t,2,16,6*t),n.box(kn,-2,16,6*t,2,16,6*t);n.stroke(Fs,[3,16,3],[4,9,-3],1.3,1),n.stroke(kn,[4,16,3],[5,11,-2]),n.stroke(yo,[4,10,-2],[3,7,-4]),n.oval(Or,0,16.65,0,3.45,1.25,3.7,3.5),n.box(_i,3,16,-2,3,17,2),n.box(kn,4,16,0);for(const t of[4,6,8])n.box(Or,3,t,-2,3,t,2),n.box(Oi,3,t,0)},belt(n){n.oval(xl,0,-1.1,0,4.25,3.8,5.9,3.15);for(const t of Rt)n.oval(Fs,0,-2,4*t,3.65,3.55,2,3.3),n.box(cn,-2,-5,6*t,2,-2,6*t),n.box(Oi,-2,-5,6*t,2,-5,6*t),n.box(kn,0,-4,6*t),n.stroke(_i,[3,-1,4*t],[2,-5,5*t]);n.oval(Ml,0,1,0,4.5,2.05,5.85,3.9),n.oval(cn,0,2.55,0,4.1,1.35,5.65,3.9),n.box(Oi,4,0,-4,4,0,4),n.box(kn,5,0,-1,5,2,1),n.box(cn,5,1,0),n.box(yo,4,3,-2,4,3,2)},scarf(n){n.stroke(Fs,[0,0,0],[-3,-3,1],1.65,1.5),n.stroke(_i,[-3,-3,1],[-7,-7,1],1.55,1.35),n.stroke(yo,[-2,-1,2],[-6,-6,2]),n.stroke(kn,[-7,-6,2],[-6,-8,2]),n.stroke(cn,[-2,-1,0],[-8,-4,-1],1.2,.6)},arm(n,t){n.oval(Or,0,-4,0,2.28,5.7,2.14),n.oval(B0,.35,-4,0,1.9,3.65,2),n.oval(cn,0,0,0,2.88,2.9,2.7),n.oval(_i,0,.8,.35*t,2.74,2.12,2.7),n.oval(Oi,0,-1.4,0,2.89,.79,2.74,4),n.box(yo,-1,2,2*t,1,2,2*t),n.box(kn,1,-1,2*t),n.box(Fs,-1,-6,2*t,1,-5,2*t)},fist(n,t){n.oval(xl,0,-.8,0,2.05,2.9,2),n.oval(Ml,0,-4,0,2.2,3.3,2.12,3.5),n.oval(Oi,0,-2,0,2.3,1.1,2.15,4),n.box(kn,-1,-2,2*t,1,-2,2*t),n.stroke(_i,[-1,-3,2*t],[1,-5,2*t]),n.oval(jb,0,-6,0,2.15,1.75,2.15,3),n.oval(Fr,.2,-8.5,0,2.2,2.1,2,3.6),n.box(H0,-1,-7,-2,1,-6,2),n.box(_i,-1,-10,-1,1,-8,2),n.box(yo,-1,-10,-1,0,-10,1),n.box(cn,1,-9,-2*t,2,-8,-t)},thigh(n,t){n.oval(Or,0,-5,0,2.85,6.9,2.82,2.8),n.oval(xl,.6,-6,0,2.3,5.45,2.65),n.stroke(B0,[0,-3,3*t],[0,-7,2*t]),n.stroke(cn,[1,-5,2*t],[1,-10,2*t]),n.oval(Fs,0,-10,0,2.08,1.6,2.04,3)},shin(n,t){n.oval(Or,0,-5.5,0,2,6.7,1.97),n.oval(Ml,-.42,-6.1,0,2.18,4.8,2.05,3),n.oval(cn,1,0,0,1.7,2.2,2.05),n.oval(Oi,0,-2.45,0,2.16,.93,2.15,3.4),n.stroke(Oi,[2,-2,0],[2,-8,0]),n.box(cn,-1,-9,2*t,1,-9,2*t),n.box(yo,1,-9,2*t),n.stroke(cn,[-1,-4,2*t],[1,-6,2*t]),n.stroke(cn,[-1,-6,2*t],[1,-8,2*t])},foot(n){n.oval(Ml,1,-1,0,3.8,1.5,2,3.5),n.box(Fr,-2,-2,-2,4,-2,2),n.box(Or,3,-1,-1,5,-1,1),n.box(Oi,3,-1,-2,3,0,2),n.box(cn,-1,-1,-2,0,0,2),n.box(kn,3,0,0)}},Fn=9868442,yi=6841714,yn=12632779,qn=16183521,Mn=3420732,Ql=11768695,Zb=5326663,So=2235428,Kb=[Fn,yi,yn,qn,Mn];function Jb(n){n.oval(yi,-2,-1,0,20,10.3,9.4),n.oval(Fn,-2,.3,0,20.2,10.5,10.3),n.oval(Fn,-13,-.2,0,9.6,10.3,9.4),n.oval(Fn,11,-.3,0,9.5,10.3,10),n.oval(yn,-2,4.7,0,18.3,5.95,9.55),n.oval(Fn,12,3,0,10.5,7.6,10.1),n.oval(yn,11,6,0,8,4.27,9),n.oval(qn,15,-1,0,6.4,8.9,8),n.oval(Ql,-3,-7,0,16,4.5,8.6);for(const t of Rt){for(let e=-16;e<=13;e+=3){const i=(e<-11?8:9)*t;n.stroke(e%2?Fn:Ql,[e,-3,i],[e-2,-9+Math.sin(e),i-t],2.1,.5),n.stroke(e%2?yn:Fn,[e,3,i],[e-2,-2,i+t],1.65,.5)}for(const e of[-15,-10,-5,0])n.stroke(yi,[e,8,6*t],[e-2,4,9*t],1,.4),n.stroke(yi,[e-2,4,9*t],[e-3,0,(e<-12?9:10)*t]);n.stroke(qn,[16,2,7*t],[13,-6,9*t],3,.5),n.stroke(yn,[13,5,8*t],[8,0,11*t],2.5,.5),n.stroke(yn,[8,6,8*t],[4,2,10*t],1.6,.5),n.stroke(yi,[-4,4,10*t],[-7,2,10*t]),n.stroke(yn,[-12,6,t*8],[-19,2,t*8],1.8,.6),n.stroke(Fn,[-14,4,t*8],[-19,-2,t*9],2.2,.6),n.stroke(yi,[-13,5,t*9],[-16,2,t*10],1,.4),n.stroke(yi,[0,5,t*10],[-4,0,t*11],1,.4),n.stroke(yn,[-1,4,t*10],[-6,0,t*11],1.1,.4),n.stroke(yn,[3,3,t*10],[0,-1,t*11],1,.5)}}function Qb(n){n.oval(Fn,1,.3,0,8,7.4,8.7),n.oval(yn,3,2,0,6.4,5.6,8),n.oval(Fn,6,1,0,4,5.7,7.1,2.8),n.oval(yn,6,3,0,3.6,4,6.6),n.oval(qn,6,-3,0,3.6,3.3,7.2);for(const t of Rt)n.oval(Mn,.2,4.5,t*8.5,2.45,2.95,3),n.oval(yn,1,4.8,t*8.5,2.1,2.55,2.6),n.oval(Zb,2.2,4.6,t*9,1.2,1.75,1.7),n.box(Ql,3,4,t*9,3,5,t*9),n.stroke(Fn,[3,1,t*6],[-1,-2,t*11],3.8,.6),n.stroke(yn,[5,0,t*7],[1,-5,t*10],3.2,.7),n.stroke(qn,[6,-2,t*6],[2,-6,t*8],2.9,.55),n.stroke(qn,[8,0,t*5],[3,-2,t*10],2.45,.7),n.stroke(qn,[7,0,t*7],[4,-4,t*11],2.2,1.2),n.stroke(yn,[5,-2,t*8],[2,-6,t*10],2.25,.7),n.stroke(Mn,[9,1,t*6],[5,0,t*11],1.15,1),n.stroke(Mn,[5,0,t*11],[1,-1,t*11],1.1,.4),n.stroke(Mn,[9,-1,t*5],[6,-3,t*11],1.15,1.1),n.stroke(Mn,[6,-3,t*11],[3,-4,t*11],1.12,.55),n.stroke(qn,[8,-3,t*6],[4,-5,t*9],1.2,.35),n.stroke(qn,[9,1,t*3],[9,0,t*6],1.2,.6),n.box(So,9,1,t*2,10,3,t*6),n.box(So,9,2,t*7,9,3,t*7),n.box(Zn(16363067),10,2,t*3,10,2,t*6),n.box(Zn(16764770),10,1,t*3,10,1,t*5),n.box(So,10,2,t*4),n.box(qn,10,2,t*6),n.box(qn,10,0,t*3,10,0,t*5),n.stroke(qn,[10,3,t*2],[8,5,t*6],1,.65),n.stroke(Mn,[10,3,t*3],[9,4,t*6]),n.box(yi,9,5,t*2),n.box(Mn,8,6,t*4),n.box(Mn,6,7,t*2),n.box(Mn,4,7,t*4),n.box(Mn,4,6,t*6),n.box(Mn,7,5,t*6);n.oval(Ql,9,1,0,1.6,3.1,2.15),n.oval(So,9,-3,0,2.5,1.25,4,3);for(const t of Rt)n.oval(qn,9.7,-1.6,2*t,2.15,1.7,2.4,2.8),n.box(yi,11,-2,t*3),n.box(yi,11,-1,t*4),n.box(16775131,11,-3,t*3,11,-4,t*3);n.box(So,11,0,-2,12,0,2),n.box(So,12,-1,-1,12,-1,1),n.box(So,12,-2,0),n.box(9988960,12,0,-1,12,0,1)}function tv(n,t){if(!t){n.stroke(Fn,[0,0,0],[-8,-4,0],3.5,3.85),n.repaint(e=>e===-6||e===-5?Mn:void 0);return}n.stroke(Fn,[0,0,0],[-6,-4,0],3.8,4),n.stroke(Fn,[-6,-4,0],[-14,-4,1],4,3.6),n.repaint((e,i)=>{if(e<=-14||e<=-1&&(1-e)%4===0)return Mn;if(i<-5)return yi;if(i>-2)return yn})}const{abs:bl,sin:zi,cos:V0,floor:ev,round:Ha}=Math,xi=2169375,ru=2497310,au=16774093,nv={tiger:[16024101,12801305,16755782,16772550,2365724],leopard:[14587699,11232803,16105311,16771764,3416092],jaguar:[12679715,8798749,15376445,16044946,2431256],cheetah:[15381075,11367213,16700535,16772547,3547680],cougar:[12814930,9917236,15314021,16768686,4533028],snow:[13093327,9673902,15198175,16775916,4409432],manul:Kb,lynx:[12420182,8999484,14855536,16770760,3810594],wolf:[8421250,5065556,10855843,15655108,3551805],hyena:[11896654,7620913,13409374,15319685,4993061],jackal:[13859380,9717025,15247182,16768929,4798777],blackbear:[3025718,1710113,4735820,16770999,1512474],polar:[15657433,12699598,16775393,14739439,2500142],wolverine:[5519404,3417642,7753784,13802339,2563619]},iv={tiger:[20,30.5,19,4.5,1.1,7.6,3.8],leopard:[20,29.5,19,4,.95,6.3,3.1],jaguar:[18,28.5,17,4,1.12,7.7,3.9],cheetah:[24,32.5,20,4,.8,5.1,2.5],cougar:[21,30.5,19,4,.96,6.3,3.25],snow:[18,28.5,18,4,1.02,7.4,3.65],manul:[15.5,26.5,18,5.6,1.03,10,3.35],lynx:[22,31.5,17,5,.97,6.2,3.1],wolf:[22,32.5,18,5,.96,6.6,3.15],hyena:[21,32.5,17,2,1.01,7.2,3.55],jackal:[22,31.5,18,5,.91,5.7,2.65],blackbear:[19,30.5,17,3,1.04,9.3,4.35],polar:[19,30.5,21,3,.98,9.7,4.65],wolverine:[14,23.5,17,2,.93,7.3,3.35]};class sv{constructor(t){this.id=t;const e=Di[t];this.height=e.shoulder/100,this.colors=nv[t],this.dimensions=iv[t],this.headScale=this.dimensions[4],this.width=this.dimensions[5],this.radius=this.dimensions[6],this.cat=e.family==="cat",this.hound=e.family==="canine",this.ursine=e.family==="bear",this.narrow=t==="jackal"||t==="cheetah",this.deepFur=t==="manul"||t==="snow"||t==="lynx"||t==="wolf",this.longJaw=this.hound||t==="polar",this.rump=t==="hyena"?-3.5:t==="cougar"||t==="cheetah"?1.5:0,this.snout=t==="manul"?12.5:this.cat?13.5:this.longJaw?16.5:14.5,this.forward=e.front/(this.dimensions[2]+this.headScale*(this.snout+(this.cat?.33:-.08)))}id;colors;height;dimensions;cat;hound;ursine;narrow;deepFur;longJaw;headScale;width;radius;rump;forward;snout;markings(t,e=0,i=!1){const{id:s}=this,[,o,,r,a]=this.colors;if(s==="manul"){i&&t.repaint((l,c,d,m)=>{if(c===-4||c===-7&&l<1)return o;if(m===this.colors[2]&&bl(d)>=2&&c<=1)return this.colors[0]});return}s==="cougar"||s==="wolf"||s==="jackal"||this.ursine||s==="wolverine"||t.repaint((l,c,d,m)=>{const f=d>0?1:-1;if(m===r||!i&&c<-5||i&&c<-9)return;if(s==="tiger"){const E=l+e+.33*f,C=E+.42*zi(E*.47+c*.67)+.26*c*zi(E*.27),w=(C+72)%5.65,S=-4+2.5*zi(ev((C+72)/5.65)*2.7);return i?bl(l)<2.7&&bl(d)>1&&(c+15+.5*l+f*.4)%4.5<1.5?a:void 0:c>=S&&(w<.85+(c-S)*.13||w>3.8&&w<4.85&&c>3.1+zi(E*1.5))?a:void 0}const p=s==="leopard"||s==="jaguar"||s==="snow",g=(s==="jaguar"?6.2:s==="snow"?5.6:p?5:s==="lynx"?5.2:3.9)*(i?.85:1),_=l+e+.24*c+.4*zi(c*1.4+d*.4),u=c+(i?.1:-.42)*bl(d)+.35*V0(l*.8),h=Ha(u/(g*.86)),v=Ha((_+h%2*g*.5)/g),x=h*17+v*31+f*5,M=_-(v-h%2*.5)*g+zi(x)*g*.1,y=u-h*g*.86+V0(x*7)*g*.09,b=(M*M+y*y*1.16)/(g*g);if(!(s==="lynx"&&zi(x)<.25)&&!(s==="hyena"&&c>5)){if(!p||i&&c<-4)return b<(s==="lynx"?.032:.064)?a:void 0;if(!(b>.154+.023*zi(x+y))){if(s==="jaguar"&&b<.013)return a;if(b<(s==="jaguar"?.06:.039))return s==="snow"?o:this.colors[0];if(!(s!=="jaguar"&&zi(x)>.45&&M>0&&y<0))return a}}})}body(t){if(this.id==="manul")return Jb(t);const{id:e,width:i,rump:s,narrow:o,ursine:r}=this,[a,l,c,d,m]=this.colors,f=this.dimensions[1]-this.dimensions[0]-.5,g=r||e==="jaguar"||e==="wolverine"?10:o?5.5:7.5;t.oval(l,-2,s*.5,0,18.5,g,i*.89),t.oval(a,-5,1.9+s*.5,0,15.5,f-2.6,i*.92),t.oval(a,-13,s,0,8.5,7.5+i*.12,i),t.oval(c,-12,3+s,0,7.5,5,i*.82),t.oval(a,7,.1,0,12,f,i*1.05),t.oval(c,7,4,0,11,f-4,i*.96),t.oval(a,10,-2,0,8.5,g-.3,i),(this.cat||this.hound)&&(t.oval(d,6,-g+.6,0,10.4,2.5,i*.69),t.oval(d,14,-2,0,5.3,6,i*.75),t.oval(a,14,2,0,7.4,6.9,i));const _=this.dimensions[2],u=this.dimensions[3];if(t.stroke(a,[10,1,0],[_,u,0],i+.3,i*.91),e==="cheetah"&&(t.oval(a,8,-3,0,7.7,6.4,5.6),t.oval(d,10,-7,0,5,2.6,4.5)),e==="wolf"||e==="jackal"||e==="hyena"){const h=e==="hyena",v=e==="jackal";t.oval(m,-3,4+s*.5,0,15.5,4,i*.82);for(let x=-15;x<=11;x+=2){const M=Ha(5+(x+14)*.13+(h?x*.15:.1));t.stroke(h?l:m,[x,M,0],[x-3,M+(h?4:1.5)+zi(x),0],2,.5);for(const y of Rt){const b=M-(v?3:2.4),E=Ha(i*.72)*y;t.stroke(x%4===1?l:m,[x,b+1,E],[x-3,b-2,E+y],1.7,.35)}}if(!h)for(const x of Rt)t.stroke(d,[15,2,4*x],[12,-8,3*x],3,.8),t.stroke(c,[12,5,5*x],[6,0,7*x],2.5,.5),t.stroke(a,[10,1,5*x],[7,-3,6*x],2,.4)}if(this.deepFur||e==="tiger")for(const h of Rt)t.stroke(a,[16,4,5*h],[11,-3,7*h],3,.5),t.stroke(c,[14,6,5*h],[10,3,7*h],2,.5),t.stroke(d,[17,-2,4*h],[14,-7,5*h],2,.7);if(r)if(t.oval(a,-7,0,0,16,10,i),t.oval(l,0,-4,0,17,7.5,i*.9),t.oval(a,8,1,0,11,10.3,i*1.04),t.oval(c,-4,5,0,16,5.2,i*.82),e==="blackbear"){t.oval(a,12,1,0,7,9.3,8);for(const h of Rt)t.stroke(d,[17,3,6*h],[19,-3,0],1.5,1.1),t.stroke(c,[11,7,h*6],[7,4,9*h],1.6,.6)}else t.stroke(a,[9,1,0],[22,3,0],9,6.5),t.stroke(c,[9,7,0],[22,7,0],3.7,2.9),t.stroke(l,[13,-5,0],[21,-2,0],3,2.5);if(e==="wolverine"){t.oval(a,0,-1,0,19,8.7,7.5);for(const h of Rt)t.stroke(d,[14,4,5*h],[-3,1,7*h],1.4,2),t.stroke(d,[-3,1,7*h],[-17,5,5*h],2,1.6),t.stroke(l,[12,-2,6*h],[-11,-3,6*h],2.3,2.7)}this.markings(t)}face(t){if(this.id==="manul")return Qb(t);const{id:e,cat:i,hound:s,ursine:o}=this,[r,a,l,c,d]=this.colors,m=e==="lynx",f=e==="hyena",p=e==="polar",g=e==="wolverine",_=e==="jaguar"||e==="tiger"||e==="snow"||f,u=_?7:6;if(t.oval(r,2,1,0,8,7.3,u+.35,2.55),t.oval(l,4,2,0,6.6,5.6,u,2.5),(s||p)&&t.oval(r,-1,1,0,6.2,6.7,6.6),i){t.oval(r,6,1,0,5.4,5.7,u-.2,2.7),t.oval(l,8,1,0,3.8,5,4.4);for(const x of Rt){if(t.oval(c,7,-.9,x*(u-2),3.8,2.8,2.6),(m||e==="snow"||e==="tiger")&&(t.stroke(c,[6,0,x*5],[1,-4,x*(m?10:8)],2.8,.4),t.stroke(c,[5,-1,5*x],[3,-6,7*x],2.3,.6),t.stroke(l,[5,2,6*x],[1,1,8*x],1.6,.4)),m?(t.stroke(d,[1,5,5*x],[0,12,6*x],3,.5),t.stroke(xi,[0,11,x*6],[-2,16,7*x],1,.4),t.stroke(c,[3,5,5*x],[1,10,6*x],1.5,.5)):(t.oval(d,1,7,5*x,2.3,2.9,2.6),t.oval(e==="snow"?c:l,2.5,7,5*x,1.5,2.3,2),t.oval(a,3.5,7,5*x,1.2,1.7,1.4),t.box(c,-1,7,5*x,-1,8,5*x)),e==="tiger")t.stroke(d,[6,5,5*x],[1,3,7*x],1.3,.4),t.stroke(d,[7,2,6*x],[2,0,8*x],1,.4),t.stroke(d,[7,0,6*x],[3,-2,8*x]),t.stroke(d,[5,7,2*x],[8,5,x],1,.4),t.stroke(d,[1,6,3*x],[3,7,x]);else if(e!=="cougar"){for(let b=0;b<4;b++)t.box(d,3+b,4+b%2,x*(u-1)),t.box(d,2+b,6+b%2,3*x);t.box(d,5,1,u*x,6,1,u*x)}t.stroke(c,[10,4,x*2],[7,5,5*x],1,.5);const M=_?6:5,y=Zn(e==="snow"?8121082:e==="jaguar"?13362491:16761642);t.stroke(xi,[11,3,2*x],[8,4,M*x],1,.65),t.box(xi,9,1,(M-1)*x,10,3,M*x),t.box(xi,11,2,2*x,11,3,(M-1)*x),t.box(y,10,2,M*x),t.box(y,11,2,(M-1)*x),t.box(c,9,0,x*M,10,0,x*M),t.box(d,8,3,x*M),e==="tiger"&&(t.stroke(d,[4,8,x*2],[9,6,x],1,.45),t.stroke(d,[4,7,x*5],[9,5,x*2]),t.stroke(d,[6,4,x*7],[3,5,x*7]),t.stroke(c,[8,4,x*6],[10,4,x*3])),e==="cheetah"?t.stroke(xi,[10,2,4*x],[11,-2,4*x],1,.6):t.stroke(a,[11,1,3*x],[11,-1,4*x])}t.oval(xi,10,-3,0,3.5,1.5,4,3);for(const x of Rt)t.oval(c,10.5,-1.5,2*x,2.7,2.2,2.4,2.6),t.box(a,10,-1,4*x),t.box(a,11,-2,4*x),e==="cougar"&&t.stroke(d,[12,0,2*x],[12,-2,4*x]),t.box(au,12,-3,3*x,12,-5,3*x);t.oval(ru,12.5,0,0,1.25,1.05,2.3,3),t.box(ru,13,-2,0),(e==="tiger"||e==="snow")&&t.box(11364704,13,1,-1,13,1,1);return}const h=this.longJaw?16:14,v=g?9461824:f?d:e==="blackbear"?12027224:c;for(const x of Rt){if(s&&!f){const M=e==="jackal"?14:12;t.stroke(d,[1,5,4*x],[0,M,6*x],3.5,.5),t.stroke(l,[2,5,4*x],[1,M-2,6*x],2,.5),t.stroke(a,[3,6,4*x],[2,M-3,6*x],1.4,.4),t.stroke(c,[6,1,5*x],[0,-2,8*x],2.6,.6),t.stroke(c,[4,-1,5*x],[1,-6,6*x],2.4,.5),t.stroke(d,[4,6,4*x],[8,2,4*x],1.7,.7)}else{const M=f||e==="blackbear"?3.1:2.35;t.oval(d,0,7,5*x,2.2,M+1,M),t.oval(r,1,7,5*x,2,M,M),t.oval(a,2,7,5*x,1.2,M-.6,M-.8),f&&t.oval(d,3,8,5*x,1,2,1.9)}g&&t.stroke(c,[0,4,5*x],[7,4,4*x],1,1.6),f&&t.stroke(d,[5,0,6*x],[9,-1,4*x],1.5,1.7),t.stroke(xi,[7,3,5*x],[10,2,3*x],1.2,.6),t.box(xi,8,1,5*x,9,2,5*x),t.box(Zn(o?16759108:16768357),9,2,5*x),t.box(xi,9,2,4*x),t.stroke(l,[6,4,x*5],[9,3,x*4])}t.oval(v,9,-1.3,0,h-9,3.3,4.1,2.9),t.stroke(f?d:r,[7,1,0],[h-2,.1,0],3.2,2.45),t.oval(ru,h-1,0,0,1.9,1.7,2.8,3),t.box(5324872,h,1,-1,h,1,1),t.box(xi,10,-3,-3,h-2,-3,3);for(const x of Rt)t.box(au,h-3,-3,3*x,h-3,-5,3*x)}jaw(t){const[e,,,i]=this.colors,s=this.snout-6;t.oval(this.cat||this.longJaw?i:e,s*.47,-1.2,0,s*.51,2,3.45,2.8),t.oval(xi,s*.5,0,0,s*.53,1.1,3.3,3),t.oval(12342089,s*.58,.5,0,s*.39,.9,2.3);for(const o of Rt)t.box(au,s-3,0,2*o,s-3,1,2*o)}tail(t,e){if(this.id==="manul")return tv(t,e);const{id:i,cat:s,ursine:o}=this,[r,a,l,c,d]=this.colors;if(o||i==="lynx"){if(e)return;o?t.oval(r,-4,-2,0,3,3.4,2.6):(t.stroke(r,[0,0,0],[-7,-3,0],2.4,1.8),t.stroke(d,[-7,-3,0],[-9,-4,0],2.1,1.5));return}if(!s){if(e)return;const u=i==="wolf",h=i==="hyena",v=i==="wolverine",x=h?[-12,-13,0]:v?[-18,-10,0]:[-20,-15,0];t.stroke(r,[0,0,0],[-9,-5,0],3.2,u?4.2:3.1),t.stroke(l,[-6,-6,0],[-12,-11,0],3.3,2.6),t.stroke(h||v?a:r,[-8,-5,0],x,u||v?4.7:3.8,.7),t.stroke(d,[x[0]+4,x[1]+3,0],x,2.8,1),t.stroke(u?c:a,[-7,-9,0],[x[0]+1,x[1]-1,0],2,.5);return}const m=i==="snow",f=i==="jaguar",p=m?3.3:i==="tiger"?2:1.65;if(!e){t.stroke(r,[0,0,0],[-5,-2,0],p+.6,p),t.stroke(r,[-5,-2,0],[-8,-4,0],p),i==="tiger"&&t.stroke(d,[-5,-2,0],[-6,-2,0],p+.15);return}const g=m?[[0,0,0],[-7,-6,0],[-15,-7,1],[-21,-4,2],[-24,2,3],[-22,6,2]]:f?[[0,0,0],[-6,-5,0],[-12,-5,1],[-15,-2,1]]:i==="cheetah"?[[0,0,0],[-10,-4,0],[-21,-6,2],[-27,-2,2],[-28,3,2]]:[[0,0,0],[-6,-7,0],[-12,-10,1],[-19,-9,2],[-22,-4,2],[-21,0,2]];for(let u=1;u<g.length;u++)t.stroke(r,g[u-1],g[u],p,p);const _=g[g.length-1];t.repaint((u,h)=>{const v=Math.hypot(u-_[0],h-_[1]);if(i==="cougar")return v<5?d:h<-9?c:void 0;if(v<2.5&&(m||i==="cheetah"||i==="leopard"))return c;const x=Ha((u>-16?-u:16+h+8)*.43);if((i!=="cheetah"||u<-16)&&x%2===1)return d;if(h<-9||i==="cheetah"&&u<-16)return c})}}const{sin:le,cos:ea,PI:fc,acos:ov,max:Bo,min:rv,abs:Cc}=Math,He=2431008,Eo=5516323,vl=9785389,wo=7419167,ti=14981946,Yr=16766571,co=16772543,To=7344930,hs=12394021,zr=15746087,Wn=13202243,Mi=15309406,Bi=14189644,G0=10373419,cu=16760184,Os=2693660,Br=4663585,Ai=13140528,Jo=14918210,no=16039256,Ks=16767629,ji=5448987,Xi=7811093,Vi=10962198,Ao=13197342,W0=14778920;function av(n,t){const e=t==="human"&&n.appearance==="female",i=e?Yb:t==="flare"?Wb:t==="titan"?$b:void 0,s=new On,o=Dt(s);o.rotation.y=-fc/2;const r=n.height/100,a=n.weight/(23.5*r*r),l=a<1?.47+.53*a**.7:1+.59*Math.log(a),c=l**.82,d=l**1.08,m=eo((l-1)*.95),f=De.clamp((n.reach/n.height*52-13*c)/39,.68,1.37);o.scale.setScalar(r/(t==="flare"?51.45:51));const p=Dt(o),g=Dt(p),_=Dt(g);_.scale.set(d,1,c);const u=Dt(g,t==="titan"?1.5:.5,21,0);zt(u,b=>{if(i)return i.head(b);b.oval(Wn,0,0,0,4.2,5,4.1,3.5),b.oval(Bi,1,0,0,3.7,4.4,3.6,3.8),b.box(Mi,3,-2,-3,4,2,3),b.box(Wn,3,-3,-2,4,-2,2),b.box(Os,4,-3,-2,4,-3,2),b.box(Br,4,-4,-1,4,-4,1),b.box(cu,5,-1,0,5,0,0),b.box(Wn,5,-1,0);for(const E of Rt)b.box(He,4,0,E,4,1,3*E),b.box(co,4,0,3*E),b.box(He,4,0,2*E),b.box(co,3,0,3*E),b.box(Os,4,1,E,4,1,2*E),b.box(Br,3,1,3*E,4,2,3*E),b.box(Mi,0,-1,4*E,1,0,4*E),b.box(Wn,1,-1,4*E),b.stroke(Br,[2,-1,E*3],[4,-3,2*E]),b.box(Os,1,1,4*E,2,2,4*E);b.oval(Os,-1,3,0,4.8,3.3,4.4,3),b.oval(Os,-2.5,.5,0,2.5,3.2,3.8),b.box(Os,-3,3,-3,3,5,3),b.box(Br,1,5,-2,3,6,2),b.box(Os,3,4,-3,4,5,0),b.box(Br,-4,4,3,-1,5,3),b.box(Br,-4,4,-3,-2,5,-3),b.box(hs,-4,2,-4,3,2,4),b.box(zr,4,2,-2,4,2,2),b.box(To,-5,2,-3,-5,2,3);for(const E of Rt)b.box(ti,3,2,4*E),b.box(Mi,2,-1,3*E,3,-1,3*E),b.box(Os,3,1,3*E,4,1,3*E)});const h=e?Dt(u,-4,3.65,0):Dt(u,t==="titan"?-4:-5,2,-1);zt(h,b=>{if(i)return i.ribbon(b);b.box(To,-1,-1,-1,0,0,1),b.stroke(hs,[-1,0,0],[-4,-2,0],1.1,1),b.stroke(zr,[-4,-2,0],[-7,-2,1]),b.stroke(To,[-1,-1,-1],[-5,-5,-2],1.3,.8)}),zt(_,b=>{if(i)return i.chest(b);b.oval(G0,0,16,0,2.7,4.4,3.1),b.oval(Wn,-.3,9,0,3.9,7.8,5.7),b.oval(Bi,0,12,0,4,5.3,7.1),b.oval(Wn,0,5,0,3.3,6.1,4.6);for(const E of Rt){b.oval(Mi,2.6,12.5,3*E,2,2.9,3,2.9),b.box(Bi,4,10,E,4,10,4*E),b.stroke(cu,[4,15,2*E],[3,15,5*E]),b.oval(Bi,-2,11,4*E,2.2,4,2);for(let C=0;C<3;C++)b.oval(C===2?Mi:Bi,2.75,4+C*2,E*1.5,1.35,1.1,1.45,3)}m>.1&&(b.oval(Wn,.25,7,0,3.7+m,5.7,4.9+1.2*m),b.oval(Bi,1.5,6.5,0,2.5+1.1*m,4.5,4.4+m));for(let E=0;E<14;E++){const C=Math.round(-4+E*.72),w=E+3,S=E>11?3:E>5?4:3+Math.round(1.6*m);b.box(To,S,w,C-1,S+1,w,C+1),b.box(E%4===0?hs:13969948,S+1,w,C,S+1,w,C+1);const P=E>11?3:4;b.box(hs,-P,w,C-1,1-P,w,C+1)}b.box(hs,-3,16,3,3,17,6),b.box(zr,0,17,4,3,17,5),b.oval(ti,5,13,3,1.1,1.6,1.6),b.box(Yr,6,14,3),b.box(wo,6,13,3)});const v=Dt(p);v.scale.set(l,1,l**.95),zt(v,b=>{if(i)return i.belt(b);b.oval(He,0,-1,0,4.3,3.8,5.5,3);for(const E of Rt){for(let C=-2;C<=2;C++){const w=C*2,S=-6+Cc(C)%2,P=(4-Math.floor(Cc(C)*.5))*E;b.box(C%2?vl:wo,P,S,w-1,P-E,-1,w),b.box(Eo,P+E,S+1,w-1,P+E,-2,w-1),b.box(ti,P+E,S+1,w-1)}b.box(wo,-2,-4,E*5,2,-1,E*5),b.box(ti,1,-3,E*5)}b.box(To,4,-7,-1,5,0,1),b.box(hs,5,-6,0,5,-1,1),b.box(ti,5,-6,-1,5,-6,1),b.oval(Eo,0,.6,0,4.8,2.2,5.8,4),b.box(wo,4,0,-4,4,2,4),b.box(ti,5,0,-1,5,2,1),b.box(Yr,5,2,-1,5,2,1),b.box(Eo,5,1,0),b.box(hs,-4,2,-5,3,3,5),b.box(zr,3,3,1,4,3,4)});const x=Dt(p,-3*l,2,4*c);zt(x,b=>{if(i)return i.scarf(b);b.box(To,-2,-2,0,0,0,1),b.stroke(hs,[-1,-1,0],[-5,-5,1],1.4,1.1),b.stroke(zr,[-3,-3,2],[-6,-7,1]),b.stroke(To,[-1,-1,0],[-3,-7,0],1.2,.5)});const M=Rt.map(b=>{const E=Dt(g,0,14,b*6.8*c),C=Dt(E,0,-8.4,0),w=zt(E,k=>{if(i)return i.arm(k,b);k.oval(Bi,0,0,0,3,3.1,2.7),k.oval(Mi,.6,-.5,.3*b,2.4,2.7,2.4),k.oval(Wn,-.5,-4.8,0,2.2,4.3,2.2),k.oval(Mi,.7,-4,0,2,3,2.1),k.oval(b===1?hs:Eo,0,-2,0,2.9,1.2,2.6,4),k.box(b===1?zr:ti,-1,-2,2*b,1,-2,2*b)});E.scale.setScalar(f);const S=zt(C,k=>{if(i)return i.fist(k,b);k.oval(Wn,0,-.8,0,2.1,2.9,2.1),k.oval(Eo,0,-4,0,2.2,3.4,2.2,3.5),k.box(wo,-1,-6,-2,1,-2,2);for(const H of Rt)k.box(ti,-1,-2,H*2,1,-2,H*2),k.stroke(vl,[-1,-3,H*2],[1,-5,H*2]);k.box(ti,-2,-6,-1,2,-6,1),k.box(Yr,-1,-6,-2,1,-6,2),k.oval(Bi,.2,-8.5,0,2.2,2.1,2,3.6),k.box(Mi,-1,-10,-1,1,-9,1),k.box(Wn,1,-9,-2*b,2,-8,-b),k.box(cu,-1,-10,0,0,-10,1)}),P=l**.86/f;w.scale.set(P,1,P),S.scale.copy(w.scale);const F=Dt(p,0,0,3.1*b*c),R=Dt(F,0,-11.4,0),I=Dt(R,0,-11.6,0);return zt(F,k=>{if(i)return i.thigh(k,b);k.oval(G0,0,-3,0,2.9,5,2.9),k.oval(Bi,.4,-6,0,2.8,5.4,2.5),k.oval(Mi,1,-7,0,2,4,2),k.oval(Wn,0,-10,0,2.2,2.6,2)}).scale.set(l**.93,1,c),zt(R,k=>{if(i)return i.shin(k,b);k.oval(Bi,0,0,0,2,2.2,2.1),k.oval(Mi,1,0,0,1.5,1.6,1.6),k.oval(Wn,-.5,-5.6,0,2.1,5.9,1.9),k.oval(wo,-.3,-6,0,2.15,4.6,2.1,3),k.oval(ti,0,-3,0,2.2,1.1,2.1,4),k.oval(Eo,0,-9,0,2.1,1.2,2,4),k.stroke(vl,[-1,-4,2*b],[1,-8,2*b]),k.stroke(vl,[1,-4,2*b],[-1,-8,2*b]),k.box(ti,2,-8,-1,2,-4,1),k.box(Yr,2,-7,0,2,-4,0)}).scale.set(l**.71,1,l**.71),zt(I,k=>{if(i)return i.foot(k);k.oval(Wn,1,-1,0,3.8,1.5,2,3.5),k.box(He,-2,-2,-2,4,-2,2),k.box(Eo,-1,-1,-2,0,0,2),k.box(Mi,3,-1,-1,5,-1,1),k.box(wo,3,-1,-2,3,0,2),k.box(ti,3,0,0)}).scale.set(l**.31,1,l**.57),{s:b,arm:E,elbow:C,leg:F,knee:R,foot:I}});h.userData.flexible=x.userData.flexible=!0;const y=(b,E,C,w=r*.62,S)=>{const P=b==="down"?1:b==="fall"?ar(E):0,F=1-P,R=b==="run",I=R||b==="walk",A=le(C*(t==="titan"?2.12:2.8))*F,U=R?40:22,B=S==null?C*(R?2.28:1.36):S/(U*o.scale.x*s.scale.x),k=I?Me(E*8)*Me((1-E)*9):0,H=k*(R?1:.48),X=2*fc*B,q=b==="punch"?Vt(E,t==="flare"?.38:e?.345:.3,.6,e?.87:.96):0,$=b==="kick"?Vt(E,e?.32:.27,.6,e?.88:.91):0,j=b==="punch"||b==="kick"?Vt(E,0,.315,.56):0,ct=b==="punch"||b==="kick"?Vt(E,.6,.73,1):0,at=b==="dodge"?Vt(E,.05,.49,.98):0,G=b==="guard"?Me(E/.36)*Me((1-E)/.24):0,Y=b==="guard"?Vt(E,.57,.66,.9):0,Q=b==="hit"?Vt(E,0,.21,.88):0,st=b==="hit"?Vt(E,.08,.47,1):0,J=b==="fall"?Vt(E,0,.22,.64):0,dt=w/o.scale.y,vt=De.clamp(dt*.76-.8,3.65,34),N=eo((21-vt)/16),Et=eo((vt-25)/9),O=De.clamp(35.5-dt*.88,-5,24)*q,W=q*(t==="human"?1.5:.42)+$*(4.2+3.8*N+2.4*Et)-j*1.92-2.4*at-1.6*st-Y+.78*ct,z=23.3+.32*A-H*(2.14+1.02*ea(2*X))-5.4*at-1.55*G-1.7*j-1.84*st-Y-6.5*N*$-Bo(0,O)*.44,nt=b==="fall"?Vt(E,.78,.89,1):0;p.position.set(W-P*6,z*F+(t==="human"?5.3:6.65)*P+22.6*P*F,1.3*H*le(X)+2.4*at-2.1*$+.8*Q),p.rotation.z=P*(fc/2-.025),g.rotation.z=-.1+A*.014-.26*H-.21*q-.015*O+.32*$+.18*j+.35*Q-.145*st-.36*at+.12*P+.12*Y+.23*J-.04*nt,g.rotation.y=(-.33-.21*H*ea(X)+.8*q-j*.41+.06*le(C*1.6)+.19*ct+.31*at-.25*$-.31*Q+.16*G)*F,g.rotation.x=.15*at-.11*Q+.09*H*le(X)+.13*$+.08*J,_.scale.set(d*(1+.025*A+.035*j),1+.007*A,c*(1+.018*A)),u.rotation.z=.02+.025*le(C*2.4)*F+.18*H-.14*$-G*.18+Q*.34-.2*st+.13*at-.12*j+.08*J-.14*nt,u.rotation.y=-g.rotation.y*.68+.045*le(C*1.5)*F-.21*P-.22*Q,u.rotation.x=-.24*at+.16*Q,h.rotation.z=-.1+.18*le(C*4)*F-.42*H-.44*q+.28*ct+.32*Q+P*(t==="flare"?-2.32:1.62);const V=e?(1-Bo(q,$,G,at,k,Q,st,j))*F:0;if(e){const Z=le(C*3.8)*V;g.rotation.y-=.16*V+.045*Z,g.rotation.z+=.045*V,p.position.z+=.7*Z,u.rotation.y+=.11*V,h.rotation.z=.07+.077*le(C*3.2)*F-.62*H-.54*q-.35*$+.32*ct+.46*Q-.46*at+.22*j+1.55*P,h.rotation.y=.12*le(C*4.2)*F+.36*at-.24*$+.13*ct}x.rotation.z=-.2+.14*le(5*C)*F-.63*H-.56*$-.36*q+.21*ct+1.09*P,x.rotation.y=.18*le(6*C)*F+.32*at-.25*Q;for(const{s:Z,arm:pt,elbow:_t,leg:D,knee:T,foot:tt}of M){const rt=ao(B+(Z===1?.5:0),U,R?.43:.5),ft=k*rt.lift,lt=Z===1?q:0,Tt=Z===-1?q:0;pt.position.set(m*2.6*(1-lt)+G*.7+.72*Tt,14+G*1.9+.78*Tt+.3*A,Z*6.8*c);const Mt=-Z*5.5*(1-k)+rt.x*k-(Z===1&&b==="kick"?0:W),Pt=at*(Z===1?3.5:.55);if(nr(D,T,tt,Mt*F,z-2.5-ft*(R?8.1:4.2)-Pt,11.4,11.6,1,rt.pitch*k),D.rotation.x=Z*.13*at+.08*H*le(X)+.11*$,Z===1&&b==="kick"){const Nt=ov(De.clamp((z-vt)/22.9,-1,1)),gt=2.25*$*(1-$)+j*.94+.37*ct;D.rotation.z+=$*(Nt+.09-D.rotation.z)+gt,T.rotation.z+=$*(-.18-T.rotation.z)-gt*1.16,tt.rotation.z+=$*(1.44-Nt-tt.rotation.z)-.27*j}D.rotation.z+=P*(.26+Z*.15-D.rotation.z)+.24*J+.11*nt,T.rotation.z+=P*(-.7-Z*.3-T.rotation.z)-.37*J,tt.rotation.z+=P*(.24-tt.rotation.z),pt.rotation.z=(Z===1?.54:.87)+.05*le(C*3+Z)+.79*H*Z*ea(X)+lt*(1.16-.009*O)-j*Z*.51+G*.32-.42*$-Q*.66+.24*st+.16*Tt-.17*Y-.34*J-.16*ct*Z,t==="titan"&&(pt.rotation.z-=.13*(1-lt)*(1-G)),e&&(pt.rotation.z+=(Z===1?.18:.08)*V+.18*Tt),pt.rotation.z+=P*(.06-pt.rotation.z),pt.rotation.x=-Z*(.17+.23*$+.33*Q+.57*P-.22*G+.17*j),pt.rotation.y=Z*(.15*j-.26*lt-.08*Q),_t.rotation.z=(Z===1?2.22:1.62)-lt*2.02-.74*H+.12*G+.11*Tt-.55*Q,e&&(_t.rotation.z+=(Z===1?-.03:.26)*V+.15*Tt),_t.rotation.z+=P*(.08-_t.rotation.z),_t.rotation.x=Z*(.06-G*.68-.19*Tt+.16*ct)}};return y("idle",0,0),{root:s,pose:y}}const na=4598309,ia=7159848,sa=8999988,oa=12026194,ys=3089701,pa=5322294,th=7424318,$0=10840151,pc=2432813,eh=4404554,nh=6836324,jn=16733207,jo=16758826;function cv(n){n.oval(ji,-3,-1,0,9,11.8,10.5),n.oval(Xi,0,1,0,8,11,10),n.oval(Vi,1,4,0,7.6,8,9.6),n.stroke(ji,[1,-4,0],[-1,-15,0],6,1);for(const t of Rt){for(let e=0;e<7;e++){const i=-9+e*2.4,s=5.7+3.5*le(e*.55),o=(6+1.3*le(e*.6))*t;n.stroke([Xi,Vi,Xi,Ao][e%4],[i,s-3,o],[i-3,-5+le(e*2.4)*3,o+2*t],3,.7),n.stroke(e%2?Vi:Ao,[i,s-1,o],[i-3,s-3,o+2*t],1.6,.7)}n.stroke(ji,[4,-1,t*6],[2,-12,t*5],3,.5),n.stroke(Xi,[5,0,t*5],[4,-9,t*6],3.3,.8),n.stroke(Vi,[6,2,t*6],[6,-6,t*7],2.5,.8),n.stroke(Ao,[6,5,t*5],[5,-1,t*8],2.2,.7),n.stroke(W0,[5,7,t*5],[2,3,t*9],1.8,.6),n.stroke(ji,[-7,4,7*t],[-14,-2,8*t],2.5,.6),n.stroke(Xi,[-6,5,8*t],[-11,-5,9*t],2.4,.7),n.stroke(Vi,[-3,5,9*t],[-7,-3,11*t],2.1,.6),n.stroke(Xi,[0,3,9*t],[-3,-6,10*t],2.4,.7),n.stroke(Ao,[2,4,9*t],[1,-1,11*t],1.5,.4),n.stroke(Vi,[-2,-3,9*t],[-5,-9,8*t],2,.5),n.stroke(Xi,[1,-5,8*t],[-2,-13,6*t],2.2,.5),n.stroke(Vi,[4,-5,6*t],[2,-10,6*t],1.5,.5),n.stroke(Ao,[5,3,7*t],[4,-3,9*t],1.6,.5),n.oval(ji,2,8,t*8,2.7,3.7,3),n.oval(Jo,3.6,8,t*8,1.8,3.1,2.5),n.oval(ji,5,8,t*8,1.1,2,1.6),n.box(Vi,5,7,8*t)}for(let t=-3;t<=3;t++){const e=11-Cc(t)*.6;n.stroke(t%2===0?W0:Ao,[3,e-1,t*2],[-4,e+t%2,t*2],1.8,1),n.stroke(t%2===0?Ao:Vi,[4,e-2,t*2],[6,6,t*2],1.6,.6)}n.oval(Ai,5,2,0,5.7,6.8,6.2,2.75),n.oval(Jo,6.5,2,0,4.6,5.6,5.8,2.7),n.oval(no,8.5,2,0,3.4,4.7,4.2);for(const t of Rt)n.oval(no,8,-.3,t*4,3.6,2.9,2.1),n.stroke(Ks,[8,.5,t*5],[6,-2,t*7],1.5,.4),n.stroke(Ai,[9,3.5,t*4],[6,5,t*6],1.2,.5),n.stroke(ji,[11,3,t*2],[9,4,t*5],1,1),n.box(He,10,2,t*2,11,3,t*4),n.box(He,9,2,t*5,10,3,t*5),n.box(He,10,1,t*4,11,1,t*4),n.box(Ks,9,1,t*5,10,1,t*5),n.stroke(Xi,[11,1,t*3],[12,-1,t*3]),n.stroke(no,[11,4,t*2],[8,5,t*5]),n.box(He,9,1,t*5,11,3,t*5),n.box(16768317,10,2,t*5),n.box(16775351,9,2,t*5),n.box(16763416,11,2,t*4),n.box(He,11,2,t*3),n.box(Ks,9,0,t*5,10,0,t*5);n.oval(Jo,11,.5,0,2.5,3.6,2.1),n.oval(He,10,-3.5,0,4.1,1.6,4.1,3);for(const t of Rt)n.oval(Ks,12,-1.5,t*2,2.8,2.1,2.4),n.oval(co,13,-2,t*2,2,1.6,2),n.box(Ai,12,-1,t*4),n.box(Ai,13,-2,t*4),n.box(Ai,11,-2,t*4),n.stroke(co,[13,-3,t*3],[13,-5,t*3],1,.4);n.oval(He,14,0,0,1.4,1.7,2.5,3.5),n.box(6502186,15,1,-1,15,1,1),n.box(He,15,-2,0)}function lv(n,t){if(t==="lion")return cv(n);if(t==="boar"){n.oval(pa,0,1,0,8.4,8.4,7.2),n.oval(th,3,-.5,0,7.4,6.2,6.6),n.stroke(pa,[5,1,0],[12,-3,0],5.5,3),n.oval(th,9,-1,0,5,3.3,3.8),n.oval($0,13,-2.5,0,2.1,3.6,4,3),n.oval(12945264,14.5,-2.4,0,1.1,2.7,3.5);for(const e of Rt)n.box(ys,15,-3,e,15,-2,e*2),n.stroke(ys,[-1,4,5*e],[0,10,9*e],3,.5),n.stroke($0,[1,5,6*e],[1,8,8*e],1,.5),n.stroke(ys,[4,3,6*e],[8,1,5*e],1.4,1),n.box(He,6,1,6*e,7,2,6*e),n.box(16755508,7,1,e*6),n.stroke(oa,[4,-.5,e*6],[7,-1,e*5]),n.stroke(Ks,[7,-5,e*4],[11,-4,e*6],1.7,1.5),n.stroke(co,[11,-4,e*6],[13,-1,e*7],1.5,1),n.stroke(co,[13,-1,e*7],[12,2,e*8]);return}if(t==="bear"){n.oval(ia,0,0,0,8.7,8,8.1),n.oval(sa,3,1,0,6.6,6.6,7.1),n.oval(oa,8,-1,0,6.3,4.4,4.3),n.oval(13935474,10,-.4,0,4.3,2.6,3.7);for(const e of Rt)n.oval(na,-.4,8,6*e,2.8,3.8,3.2),n.oval(sa,1,8,6*e,1.8,3,2.4),n.oval(na,2,8,6*e,1.1,2.2,1.6),n.stroke(na,[6,4,6*e],[9,2,3*e],1.4,1),n.box(He,7,2,5*e,8,3,5*e),n.box(Yr,8,2,e*5),n.box(He,7,2,6*e,8,3,6*e),n.box(16764791,7,2,6*e),n.stroke(oa,[3,3,7*e],[5,4,6*e]),n.stroke(ia,[4,-1,6*e],[1,-5,7*e],2,.6);n.oval(He,13,.4,0,2.3,2,3,3.4),n.box(5587786,14,2,-1,14,2,1),n.box(He,12,-3,-3,13,-3,3);return}n.oval(pc,0,0,0,8,7,7.5,3),n.oval(eh,5,1,0,6,5.4,6,3),n.oval(pc,10,-.5,0,5.4,3.8,4.5,3);for(const e of Rt){const i=6*e;n.stroke(nh,[3,4,i],[0,8,i+e],2.8,2),n.stroke(jn,[0,8,i+e],[-3,12,i+2*e],2.5,1.5),n.stroke(jo,[-3,12,i+2*e],[-7,15,i+e],1.5,.7),n.stroke(pc,[7,2,i],[3,4,i+e],1.6,2),n.stroke(jn,[9,1,4*e],[5,2,i+e],1,1),n.box(16774574,8,1,6*e,7,2,6*e),n.stroke(jn,[0,-1,i+e],[3,-3,i]),n.stroke(jn,[3,-3,i],[7,-2,5*e]),n.box(jn,14,0,e*2,15,1,e*2),n.stroke(Yr,[10,-2,4*e],[11,-5,4*e],1.2,.5)}n.stroke(nh,[10,2,0],[14,5,0],3,2),n.stroke(jn,[14,5,0],[17,9,0],2,1.2),n.stroke(jo,[17,9,0],[19,12,0])}function hv(n,t){if(t==="lion"){n.oval(Ai,-4,-.5,0,17,7.5,6.4),n.oval(Jo,-3,1,0,18,7,6.3),n.oval(no,-5,4,0,15,4.2,5),n.oval(Ks,3,-4,0,13,4.6,5),n.oval(Jo,-13,1,0,8.4,8,7),n.oval(Ai,8,-.6,0,10,9.5,7.4),n.oval(Jo,9,2,0,9,8,7.6),n.oval(Xi,13,4,0,10,10,8.5);for(const e of Rt)n.stroke(no,[-17,6,4*e],[-9,7,3*e],1,.5),n.stroke(Ai,[-10,-1,6*e],[-6,-5,5*e]),n.stroke(Vi,[9,9,4*e],[3,5,6*e],2.6,.7),n.stroke(ji,[12,3,6*e],[7,-6,7*e],3,.5)}else if(t==="boar"){n.oval(pa,-2,-1,0,19,9.7,8.1,2.5),n.oval(th,5,1,0,14.5,9.5,8.9),n.oval(ys,2,5,0,15,5.9,6.5);for(let e=-13;e<15;e+=2){const i=9+e*.2+2*ea(e*.2);n.stroke(ys,[e,6,0],[e-4,i+e%3,0],3,.6);for(const s of Rt)n.stroke(pa,[e,6,5*s],[e-3,3+le(e)*2,7*s],2,.5)}}else if(t==="bear"){n.oval(na,-2,-2,0,20,11,9.5),n.oval(ia,-5,0,0,17.6,10,9.8),n.oval(sa,6,2,0,14,10,10.2),n.oval(ia,11,-1,0,9.6,10.4,9.2),n.oval(sa,4,6,0,10,7,8);for(const e of Rt){for(let i=0;i<6;i++)n.stroke(i%2?ia:sa,[i*4-12,4,8*e],[i*4-15,-3,9*e],2,.7);n.stroke(oa,[10,8,6*e],[5,9,6*e],1.3,.5)}}else{n.oval(pc,-1,0,0,19,8.5,7.7,2.7);for(let e=-4;e<=3;e++){const i=e*4;n.stroke(e%2?jn:jo,[i,5,0],[i-3,11+e*.9,0],2.4,.4);for(const s of Rt)n.stroke(eh,[i,5,4*s],[i-2,1,7*s],3,1),n.stroke(jn,[i,4,7*s],[i-3,0,8*s],1,.5)}n.oval(eh,10,2,0,9.6,8.2,8);for(const e of Rt)n.stroke(nh,[10,6,6*e],[3,13,8*e],2.4,.3),n.stroke(jn,[9,5,7*e],[7,0,8*e],1.4,.8)}}function uv(n,t){const e=n==="lion"||n==="boar"||n==="bear"||n==="ember",i=e?null:new sv(n),s=n==="manul",o=n==="lion",r=n==="boar",a=n==="bear",l=n==="ember",[c,d,m,f,p]=e?{lion:[1.1,30.5,20,16.5,5.5],boar:[.8,27,16,16,-.5],bear:[1.1,33.5,20,17,2],ember:[1,28.5,18,15,3]}[n]:[i.height,i.dimensions[1],i.dimensions[0],i.dimensions[2],i.dimensions[3]],[g,_,u]=e?{lion:[Jo,Ai,no],boar:[pa,ys,th],bear:[ia,na,sa],ember:[eh,pc,nh]}[n]:i.colors,h=new On,v=Dt(h);v.rotation.y=-fc/2,v.scale.setScalar(c*t/d),i&&(v.scale.x=i.forward*t);const x=Dt(v),M=Dt(x,f,p,0);i&&M.scale.setScalar(i.headScale);const y=zt(x,A=>i?i.body(A):hv(A,n));zt(M,A=>i?i.face(A):lv(A,n));const b=Dt(M,6,r?-4.65:-3.5,0);zt(b,A=>{if(i)return i.jaw(A);if(A.oval(o?Ks:a?oa:g,3,-1.5,0,4.8,2.1,3.8),A.oval(He,4,0,0,4.5,1.3,3.6),A.oval(l?jn:11353144,5,.3,0,3.2,1,2.5),!r){A.box(o?co:u,6,-2,-2,8,-1,2);for(const U of Rt)A.box(co,5,0,3*U,5,1,3*U)}});const E=Dt(x,-18,3+(i?.rump??0),0),C=Dt(E,-8,-4,0);zt(E,A=>{if(i)return i.tail(A,!1);a?A.oval(na,-3,-1,0,2.7,3,2):r?(A.stroke(pa,[0,0,0],[-6,-2,0],1.3,.6),A.stroke(ys,[-6,-2,0],[-6,-8,0],.6,1.1),A.stroke(ys,[-6,-8,0],[-8,-10,0],1.6,.5)):(A.stroke(g,[0,0,0],[-6,-2,0],l?3.4:1.8,1.4),A.stroke(g,[-6,-2,0],[-8,-4,0],1.4))}),(o||l||i?.cat&&n!=="lynx")&&zt(C,A=>{if(i)return i.tail(A,!0);A.stroke(g,[0,0,0],[-5,-7,0],1.2,1.1),A.stroke(g,[-5,-7,0],[-9,-9,1],1.1),A.stroke(g,[-9,-9,1],[-13,-8,2],1.1),A.stroke(l?jn:ji,[-13,-8,2],[-16,-5,2],1.6,2.4),A.stroke(l?jo:Xi,[-16,-5,2],[-17,-2,1],1.8,.6),A.stroke(l?jo:ji,[-17,-5,2],[-19,-3,2],1.3,.6)});const w=Rt.flatMap(A=>Rt.map(U=>{const B=U===1,k=B?o?9.5:10.5:-12.5,H=A*(i?i.width*.72:a?6.7:r?5.3:B&&o?4:4.8),X=B?0:i?.rump??0,q=(m+X)*.45,$=(m+X)*.48,j=Dt(x,k,X,H),ct=Dt(j,0,-q,0),at=Dt(ct,0,-$,0),G=i?.radius??(a?4.6:r?3:l?3.8:3.35);return zt(j,Y=>{const Q=G+(B?.7:1.4);Y.oval(g,0,-.8,0,Q+.8,q*.86,Q),Y.oval(g,.1,-q*.56,0,Q*.82,q*.75,Q*.76),Y.oval(u,.3,.5,A*1.7,Q-.2,q*.6,Q-1.5),Y.oval(_,-.6,-q+.5,0,G*.85,G*1.1,G*.8),i&&(n==="wolverine"&&!B&&Y.stroke(i.colors[3],[-4,2,3*A],[3,0,4*A],1.45,1.3),(n==="wolf"||n==="jackal")&&Y.oval(i.colors[3],.2,-q*.8,0,G*.85,q*.48,G*.84),i.markings(Y,k,!0)),o&&(Y.stroke(Ai,[-2,-2,A*3],[-1,-6,A*2],1,.5),B&&Y.oval(Ai,.5,1,A*1.8,3.8,4.2,2.8)),l&&(Y.stroke(jn,[-3,2,A*4],[0,-2,A*5],1,.5),Y.stroke(jo,[0,-2,A*5],[2,-2,A*4]))}),zt(ct,Y=>{const Q=G*(r?.61:.75);Y.stroke(r?_:g,[0,0,0],[B?0:-1,-$*.52,0],Q+.35,Q),Y.stroke(a||r?_:g,[B?0:-1,-$*.52,0],[0,-$+1,0],Q,Q*.69),i&&((n==="wolf"||n==="jackal"||n==="cheetah")&&Y.stroke(i.colors[3],[0,-$*.33,0],[0,-$+1,0],Q+.35,Q*.73),(n==="lynx"||n==="snow")&&Y.stroke(i.colors[3],[0,-$*.62,0],[0,-$,0],Q+.4,Q*.75),(n==="hyena"||n==="wolverine"||n==="blackbear")&&Y.stroke(_,[0,-1,0],[0,-$+1,0],Q+.2,Q*.77),(n==="tiger"||n==="leopard"||n==="snow")&&i.markings(Y,k+4,!0)),o&&Y.stroke(no,[1,-3,A],[1,-$+1,A],1.25,1.2),l&&Y.stroke(jn,[-1,-4,A*2],[1,-6,A*2])}),zt(at,Y=>{if(i){const Q=i.ursine||n==="wolverine",st=s?g:n==="wolverine"||n==="blackbear"||n==="hyena"?_:i.deepFur||i.narrow?i.colors[3]:u,J=s?3.05:i.ursine||i.deepFur?3.65:i.narrow?2.25:3;Y.oval(st,.75,-.35,0,J+1.4,2.15,J,3.3);for(let dt=-1;dt<=1;dt++){const vt=(Q?5:4)-Cc(dt);Y.oval(st,vt,-.8,dt*1.8,1.6,1.6,1.2),Y.box(Q?He:_,vt+1,-2,dt*2),Q&&Y.box(n==="polar"?He:12098161,vt+2,-1,dt*2)}}else if(r){Y.oval(ys,.5,0,0,2.5,1.9,1.9);for(const Q of Rt)Y.oval(He,1.5,-1,Q,2.4,1.6,1.1,3)}else{const Q=a?3.5:2.8;Y.oval(a?_:g,.8,-.2,0,Q+1.4,2.3,Q,3);for(let st=-1;st<=1;st++){const J=(a?5:4)-Cc(st);Y.oval(o?no:_,J,-.7,st*2,1.8,1.6,1.2),o?(Y.box(Ks,J+1,-1,st*2),Y.box(10510635,J,-2,st*2,J+1,-2,st*2)):Y.box(l?jo:oa,J+2,-1,st*2)}}}),{s:A,end:U,front:B,x:k,y:X,a:q,b:$,thigh:j,shin:ct,foot:at}}));E.userData.flexible=!0;const S=a||i?.ursine,P=o||i?.cat,F=i?.hound,R=De.clamp((Di[n].front+.3)*t/v.scale.x-(10+m*.93+5),4.15,11.5),I=(A,U,B,k,H)=>{const X=t*h.scale.y,q=A==="fall"?ar(U):A==="down"?1:0,$=1-q,j=le(B*(S?2.14:F?3.65:3))*$,ct=A==="run"||A==="charge"||A==="walk",at=A!=="walk",G=A==="charge",Y=m*(at?S?1.72:2.08:1.25),Q=H==null?B*(S?1.85:i?.narrow?2.9:2.35)/Math.sqrt(X):H/(v.scale.x*h.scale.x*Y),st=Q*2*fc,J=ct?Me(U*(G?4:8))*Me((1-U)*(G?3.3:8)):0,dt=J*(at?1:.57),vt=Vt(U,F?.37:S?.24:.3,.6,.963),N=A==="pounce"?Vt(U,.245,.48,.825):0,Et=A==="pounce"?Me((U-.3)/.21)*Me((.824-U)/.208):0,O=A==="bite"?vt:0,W=A==="swipe"?vt:0,z=G?Vt(U,.15,.6,.91):0,nt=A==="fire"?Vt(U,.13,.46,.93):0,V=["bite","swipe","pounce","charge","fire"].includes(A)?Vt(U,0,S?.33:.25,.49):0,Z=s&&A==="pounce"?Me(U/.14)*Me((.37-U)/.1):0,pt=A==="swipe"?Vt(U,.58,.71,.95):0,_t=A==="pounce"?Vt(U,.693,.823,.995):0,D=A==="bite"?Vt(U,.6,.715,.94):0,T=A==="hit"?Vt(U,0,.21,.86):0,tt=A==="hit"?Vt(U,.09,.5,1):0,rt=A==="dodge"?Vt(U,.05,.48,.98):0,ft=A==="guard"?Vt(U,0,.5,1):0,lt=A==="fall"?Vt(U,0,.26,.64):0,Tt=(k??c*X)/(v.scale.y*h.scale.y),Mt=De.clamp((Tt*.84-m-p+2)/m,-.68,.55),Pt=Bo(0,-Mt)*Bo(O,W,z,N),Nt=De.clamp(Tt/d,.28,1.5),gt=(7.4*Nt+5*Bo(0,1/X-1)*rv(1,Nt))*N,At=le(st*2)*.036*dt-.045*V+.115*N+(S?.34:.19)*W-(r?.04:.078)*z+.046*nt+.13*T-.048*tt-.09*_t-.105*Pt,Bt=m+.28*j-(r?1.35:P?3.63:2.8)*V-dt*(1.7+.9*ea(st*2))-.6*O-3.15*_t-2.1*tt-2.35*rt-ft-4.2*Pt,Ut=(F?3.4:2.65)*O+3.3*z+R*(W+Et)-1.8*T-2.2*V-1.9*D-1.7*rt+.72*_t,xt=(i?m:a?24:r?16.5:20)*q*$;x.position.set(Ut,(Bt+gt)*$+(i?i.width+2.45:a?12.4:o?11:r?9.45:10)*q+xt,1.65*rt+.54*le(st)*J+.85*T),x.rotation.z=At-q*.04,x.rotation.x=q*1.52+.09*rt+.1*T-.1*W+.08*pt,x.rotation.y=.042*le(st)*dt+.12*rt+.12*tt-.18*pt+(A==="swipe"?.16*V:0),y.scale.set(1-.016*V,1+.014*j-.025*_t,1+.029*j+.036*V+.044*nt),M.position.x=f+1.5*O-.83*V-.8*T,M.position.y=p+.37*j-(r?.4:1.5)*V-3.5*Z+.64*ea(st*2)*dt-(r?.65:1.6)*z+Mt*(O*2+z)-_t+.94*T,M.rotation.z=-.055+.03*le(B*2)*$-(r?.01:.08)*dt-(r?.06:.16)*V-.11*N+.21*T+.09*O+.135*nt-.1*q-.12*_t+.25*Mt*(O+z)+.1*lt,M.rotation.y=((s?.56:.345)+le(B*1.7)*.041)*(1-Bo(J,O,W,z,N,nt,q))-.08*W+.29*T+.21*D-.16*rt-.14*pt,M.rotation.x=-.14*T+.14*D+.22*lt-.12*q,b.rotation.z=(s?.075:-.09)-.043*j-.13*dt-.53*N-.65*nt-.24*T-.22*W+.08*q-(A==="bite"?.73*Vt(U,.058,.43,.606):0),E.rotation.y=((i?.21:.33)*le(B*2.2)+.17*dt*le(st)-.24*W+.28*rt)*$+(i?.09:.21)*q,E.rotation.z=.09*le(B*2)*$-.48*dt-.31*V-.33*N-.48*W-.29*T-.28*Pt,C.rotation.z=(.18*le(B*2.7+.4)-.12*dt-.23*N-.24*pt)*$,C.rotation.y=(.44*le(B*2.2+1)+.27*rt-.38*W)*$,Z&&(M.rotation.y*=1-.84*Z,M.rotation.z+=.23*Z,E.rotation.z-=.19*Z,C.rotation.y+=.28*Z*le(U*22));for(const{s:Ft,end:K,front:yt,x:wt,y:kt,a:bt,b:mt,thigh:Lt,shin:Wt,foot:se}of w){const te=at&&!S?(yt?0:.45)+(Ft===1?.19:0):Ft===K?0:.5,je=ao(Q+te,Y,at?.39:.56),Kt=je.lift*J,Ne=(yt?1.5+Ft*2.15:-2.3+Ft*3.1)*(1-J*.8)+je.x*J-Ut*(1-Bo(N,W,z))+.75*_t,ui=Bt+kt+wt*le(At)-2.5-Kt*(at?6.8:3.8)-(Ft===1?3:1)*rt;if(nr(Lt,Wt,se,Ne,ui,bt,mt,-K,je.pitch*J),Lt.rotation.z-=At,Lt.rotation.x=-Ft*.13*rt,yt){const Pn=Ft===-1&&A==="swipe",di=Et+(Pn?W:0);s&&(Lt.position.x=wt+2.5*di);const Li=1.61+.46*Mt-At-.15*N;Lt.rotation.z+=(Li-Lt.rotation.z)*di+(Pn?.66*V+.23*pt:0),Wt.rotation.z+=(-.08-Wt.rotation.z)*di+(Pn?.49*V+.42*pt:0),se.rotation.z+=(-1.13-se.rotation.z)*di+1.2*di*(1-di)-.18*_t,Lt.rotation.x+=-Ft*N*.12+(Pn?.54*V-.29*W-.34*pt:0)}else Lt.rotation.z-=N*1.04-.11*Z,Wt.rotation.z+=N*.36;Lt.rotation.z+=q*((yt?.57:-.34)+Ft*.15)+lt*Ft*.15,Wt.rotation.z-=q*K*.6}};return I("idle",0,0),{root:h,pose:I}}function dv(n,t,e){const i=oe(n),s=i?av(t,n):n==="jiuwei"?Lb(e):n==="lushu"?Ib(e):n==="xuangui"?Nb(e):n==="xingxing"?Ob(e):n==="ibex"||n==="croc"||n==="muskox"||n==="elk"?Gb(n,e):uv(n,e),o=s.pose,r=Eb(s.root);let a=!1;return s.pose=(...l)=>{!a&&s.root.rotation.y!==0&&(le(s.root.rotation.y)<0===i&&(s.root.children[0].scale.z*=-1),a=!0),o(...l),r(l[0]==="down"?1:l[0]==="fall"?l[1]:0)},s}const{clamp:md,lerp:fm}=De;function fv(n){const t=n.frames,e=n.config.live?3601:t.length,i={left:new Float32Array(e),right:new Float32Array(e)};function s(a){for(const l of["left","right"])for(let c=Math.max(1,a);c<t.length;c++){const d=t[c][l],m=t[c-1][l];(d.action==="walk"||d.action==="run"||d.action==="charge")&&(i[l][c]=(d.action===m.action?i[l][c-1]:0)+(d.x-m.x)*Math.sin(d.yaw)+(d.z-m.z)*Math.cos(d.yaw))}}if(s(1),n.config.live){const a=[],l=()=>{const c=a.length;c&&s(c);for(let d=c;d<t.length;d++){const{left:m,right:f}=t[d],p=a[d-1],g=[m.x,m.z,f.x,f.z];if(p)for(let _=0;_<4;_++)g[_]=fm(p[_],g[_],.34);a.push(g)}};return l(),{replay:n,smooth:a,stride:i,extend:l}}const o=t.map(({left:a,right:l})=>[a.x,a.z,l.x,l.z]),r=o.map((a,l)=>{const c=[0,0,0,0];for(let d=-12;d<=12;d++){const m=o[md(l+d,0,o.length-1)];for(let f=0;f<4;f++)c[f]+=m[f]*(13-Math.abs(d))/169}return c});return{replay:n,smooth:r,stride:i,extend:()=>{}}}function pv(n,t,e,i,s,o,r,a,l=1){const{replay:c,smooth:d}=n,[m,f,p,g]=d[t],_=Math.max(.01,Math.hypot(m-p,f-g)),u=(m+p)/2,h=(f+g)/2,v=!c.config.live&&c.winner!=="draw"?De.smoothstep(e,c.duration-1.52,c.duration-.2):0,x=1-De.smoothstep(e,0,1.32);let M=0;if(a)for(const H of c.events){if(c.config.live&&H.t>e||H.t>e+.55)break;if(!H.damage||H.t<e-.7)continue;const X=De.smoothstep(e,H.t-.52,H.t+.05)*(1-De.smoothstep(e,H.t+.05,H.t+.68));M=Math.max(M,X*md((H.damage+(H.counter?15:0))/33,.18,1))}const y=c.config.live?.1*Math.sin(e*.53):a?.34*Math.sin(.83*e)+x*.45-v*.38:.19*Math.sin(.45*e),b=Math.atan2(f-g,p-m)+y,E=Math.max(1.72,o*(c.config.live?2.27:a?1.96:2.18)),C=c.config.live?.9-.08*M:a?1-.25*M-.13*v:1,w=_+(r.left+r.right)*C+Math.max(.79,.48*o),S=Math.max(E,w/(s*l))*(c.config.live?1.02-.032*M:a?1-.105*M+.022*x-.043*v:1),P=Math.max(2.4,Math.min(7.7-Math.hypot(u,h)*.46,S*1.36)),F=.225*Math.sin(y)*(w-.8)**2/P,R=md((.44*(r.right-r.left)*C+F)/_,-.45,.45),I=u+(p-m)*R,A=h+(g-f)*R,U=i.left.hp===0||i.right.hp===0,B=fm(c.config.live&&s<1?.43:.49,.4,U?v:0)*o,k=c.config.live?.346+.025*Math.cos(e*.83):a?.195+.072*Math.cos(e*.93)-.134*x+.15*v-.06*M:.22;return{targetX:I,targetZ:A,d:P,angle:b,span:S,focus:Math.max(.29,B),rise:k}}const{sin:zs,cos:Hi,max:mv,min:Va,PI:yl}=Math,{clamp:Ro}=De,Sl=new jt(4462113),Co=new jt(16760115),us=new jt(16774056),El=new jt(15935009),Ga=new jt(16740902),Po=new jt(8454143),gv=new jt(1208756),X0=new jt(1497769),_v=new jt(16746534),Wa=512;function xv(n){const t=new Cn,e=new fn(new Float32Array(Wa*12),3).setUsage($l),i=new fn(new Float32Array(Wa*16),4).setUsage($l),s=new Uint16Array(Wa*6);for(let S=0;S<Wa;S++){const P=4*S;s.set([P,P+1,P+2,P,P+2,P+3],S*6)}t.setAttribute("position",e),t.setAttribute("color",i),t.setIndex(new fn(s,1));const o=new or({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ei,fog:!1});o.forceSinglePass=!0;const r=new qe(t,o);r.frustumCulled=!1,r.renderOrder=2,r.visible=!1,n.add(r);let a=0,l=0,c=0,d=1,m=0,f=Co,p=1;function g(S){l=S.x,c=S.z,d=zs(S.yaw),m=Hi(S.yaw)}function _(S,P){f=S,p=P}function u(S,P,F){a>=Wa*4||(e.setXYZ(a,l+d*S-m*F,P,c+m*S+d*F),i.setXYZW(a++,f.r,f.g,f.b,p))}function h(S,P,F,R,I=.019){u(S,I,P),u(S+F,I,P),u(S+F,I,P+R),u(S,I,P+R)}function v(S,P,F,R,I,A,U,B=.02){const k=Hi(A),H=zs(A),X=Hi(U),q=zs(U);u(S+F*k,B,P+R*H),u(S+F*X,B,P+R*q),u(S+(F-I)*X,B,P+(R-I)*q),u(S+(F-I)*k,B,P+(R-I)*H)}function x(S,P,F,R,I,A=0){u(S-R,P-I,F),u(S+R,P-I,F),u(S+R+A,P+I,F),u(S-R+A,P+I,F)}function M(S,P,F,R,I){const A=.5+.5*Hi(F*4);for(let k=0;k<32;k++){const H=k*yl/16,X=H+yl/16;k%8===3||k%8===4||(_(Sl,I?.66:.49),v(0,0,S+.021,P+.021,.087,H,X),_(R?us:Co,.8+.17*A),v(0,0,S,P,.048,H,X),(k%8===0||k%8===7)&&(_(us,.94),v(0,0,S,P,.078,H,X)))}const U=Ro(S*.092,.042,.074),B=.042+U*.26*A;for(let k=0;k<3;k++){const H=(k+1)*U;_(Sl,.96),x(0,B+k*U,P+.069,H+.025,U*.5+.016)}for(let k=0;k<3;k++)_(k===2?us:Co,1),x(0,B+k*U,P+.07,(k+1)*U,U*.5)}function y(S,P){if(S.phase==="recover"||S.range<=0||S.width<=0)return;const F=S.phase==="windup"?Ro(S.progress,0,1):1,R=S.range,I=S.width/2,A=Va(.08,I*.24),U=Ro(Math.ceil(R/.25),4,30),B=F>.78;_(El,(P?.26:.19)+.12*F),h(0,-I,R,S.width),_(B?Ga:El,.14+.16*F),h(0,-I,R*F,S.width);for(let X=0;X<2;X++){const q=X===0?-I:I-A;_(Sl,.65),h(0,q-.018,R,A+.036);for(let $=0;$<U;$++){const j=R/U;_($/U<F?B?us:Ga:El,.98),h(j*$,q,j*.84,A)}}_(Sl,.8),h(R-A-.02,-I,A+.02,S.width),_(B?us:Ga,.99),h(R-A,-I,A,S.width);const k=Ro(Math.round(R/.65),1,5);for(let X=0;X<k;X++){const q=R*(.8+F*.11+X)/k,$=Va(I*.73,R/k*.45);for(let j=0;j<2;j++){const ct=j===0?$:-$;_(B?us:Co,(S.heavy?.81:.62)+F*.18),u(q,.025,0),u(q-$*.68,.025,ct),u(q-$*.98,.025,ct),u(q-$*.3,.025,0)}}const H=(S.heavy?.125:.077)*(.5+F*.5);_(El,.65),u(R,.022,-I),u(R,.022,I),_(Ga,.06),u(R,H+.022,I),u(R,H+.022,-I)}function b(S,P,F){const R=P*.39;for(let I=0;I<10;I++){const A=(I-5)*.232,U=A+.204,B=S+Hi(A)*R*.45,k=S+Hi(U)*R*.45,H=P*.57+zs(A)*R,X=P*.57+zs(U)*R,q=P*.125;_(gv,.8),u(B-.05,H,q),u(B+.03,H,q),u(k+.03,X,q),u(k-.05,X,q),_(Po,.77+.23*F),u(B-.025,H,q),u(B+.014,H,q),u(k+.014,X,q),u(k-.025,X,q),_(Po,.13+.22*F),u(B,H,q),u(k,X,q),u(k,X,-q),u(B,H,-q)}}function E(S,P,F,R){for(let I=0;I<15;I++){const A=2*yl*I/15+P*3.7,U=(I*.382+P*1.9)%1,B=S*(.63-.26*U);if(_(I%3===0?us:R?Po:Co,1-U),x(Hi(A)*B,(.085+U*.94)*S,zs(A)*B,.025*S,.094*S*(1-U),.04*zs(A)),I%3===0)continue;const k=S*(.5+.35*(1-F));_(R?Po:_v,.85),v(0,0,k,k,.045*S,A,A+.39)}}function C(){a=0,r.visible=!1,t.setDrawRange(0,0)}function w(S,P,F){if(C(),!F.live)return;const R=S.config.venue==="snow",I=F.live.right.attack;I&&F.right.hp>0&&(g(F.right),y(I,R));for(const A of ke){const U=F[A],B=F.live[A],k=S.config[A],H=oe(k.kind)?void 0:Di[k.kind],X=!H,q=H?Math.cbrt(k.mass/H.mass):1,$=H?H.shoulder*q/100:k.profile.height/100,j=Ro($*(X?.64:1),.47,1.75),ct=H?H.front*q*.86:$*.18,at=H?Ro(ct,.38,1.65):.44*j,G=Ro(mv(at*.58,.32*j),.34,1.1);if(g(U),A==="left"&&U.hp>0&&M(at,G,P,B.focus>=100,R),U.action==="dodge"){const st=Va(S.frames.length-1,Math.floor(P*60+1e-4));for(let J=1;J<=Va(9,st);J++){const dt=S.frames[st-J][A],vt=S.frames[st-J+1][A];if(dt.action!=="dodge")break;const N=(dt.x-U.x)*d+(dt.z-U.z)*m,Et=(dt.z-U.z)*d-(dt.x-U.x)*m,O=(vt.x-U.x)*d+(vt.z-U.z)*m,W=(vt.z-U.z)*d-(vt.x-U.x)*m;for(let z=0;z<3;z++){const nt=$*(.23+z*.157),V=.034*j*(1-J*.08);_(z===0?X0:Po,.69-J*.07),u(N,nt,Et),u(O,nt,W),u(O,nt+V,W),u(N,nt+V,Et)}}}const Y=B.attack;Y?.special&&Y.phase!=="recover"&&E(j,P,Y.progress,k.kind==="titan"||k.kind==="manul");let Q=0;for(let st=S.events.length-1;st>=0;st--){const J=S.events[st],dt=P-J.t;if(dt>.48)break;if(dt<0||J.from!==A||J.kind!=="block"&&J.kind!=="break"&&J.kind!=="perfect"&&J.kind!=="special")continue;const vt=J.kind==="break",N=J.kind==="perfect",Et=J.kind==="special",O=dt/(vt?.47:Et?.44:.35);if(O>=1)continue;const W=S.frames[Va(S.frames.length-1,Math.round(J.t*60))][A];if(g(W),J.kind==="block"&&(Q=1-O),N||Et){const V=j*(.35+1*Math.sqrt(O));_(N?Po:us,(1-O)*.92);for(let Z=0;Z<24;Z++){const pt=Z*yl/12+P;v(0,0,V,V,.078*j*(1-O),pt,pt+.222)}}const z=N||Et?0:ct+.12*j,nt=Et?16:12;for(let V=0;V<nt;V++){const Z=V*2.39996,pt=(.08+O*(.52+V%4*.14))*j,_t=$*.54+zs(Z)*pt+(vt?.34*O-.68*O*O:.13*O);_t<.03||(_(vt?V%2?Ga:Co:Et?V%2?us:Co:V%2?Po:X0,1-O*O),x(z+Hi(Z)*pt,_t,Hi(V*4)*pt*.54,j*(vt?.044:.027)*(1-O),j*(vt?.088:.049)*(1-O),Hi(Z)*.058*j))}g(U)}U.hp>0&&(B.guarding||Q>.45)&&b(ct,$,Q)}if(a){t.setDrawRange(0,a/4*6);for(const A of[e,i])A.clearUpdateRanges(),A.addUpdateRange(0,a*A.itemSize),A.needsUpdate=!0;r.visible=!0}}return{clear:C,draw:w}}const{clamp:lu}=De,Mv={sunset:[8999217,16768146],moon:[4864872,10670335],snow:[7968699,15989759]},gd=n=>new or({color:n,transparent:!0,depthWrite:!1,side:Ei}),q0=n=>{const t=new qe(new zd(.942,1,40),gd(n));return t.rotation.x=-Math.PI/2,t};function bv(n){const t=new Zl(new fh(1,8),gd(16777215),120);t.frustumCulled=!1,t.material.opacity=.38,t.renderOrder=1;const e=new ze,i=q0(16764788),s=q0(16773036),o=new On;for(let l=0;l<3;l++){const c=[],d=[];for(let p=0;p<=18;p++){const g=p/18,_=.045*Math.sin(g*Math.PI),u=(g-.5)*1.42,h=Math.sin(Math.PI*g)*.24+(l-1)*.15;c.push(u,h+_,0,u,h-_,0),p<18&&d.push(2*p,2*p+1,2*p+2,2*p+1,2*p+3,2*p+2)}const m=new Cn;m.setAttribute("position",new on(c,3)),m.setIndex(d);const f=new qe(m,gd(16773043));f.material.blending=yc,o.add(f)}n.add(t,i,s,o);function r(){t.count=0,i.visible=s.visible=o.visible=!1}r();function a(l,c,d,m,f){r();const p=l.config.venue??"sunset",[g,_]=Mv[p];t.material.color.setHex(g);for(const u of ke){const h=oe(l.config[u].kind),v=lu(Math.cbrt(l.config[u].mass/(h?70:140)),.45,1.8),x=Math.min(Math.floor(c*60),l.frames.length-1);for(let M=x-x%9;M>Math.max(0,x-190);M-=9){const y=l.frames[M][u],b=l.frames[M-1][u];if(Math.hypot(y.x-b.x,y.z-b.z)<.006||!["run","walk","charge","dodge"].includes(y.action))continue;const E=(M%18?1:-1)*.137*v,C=Math.sin(y.yaw),w=Math.cos(y.yaw),S=v*Math.min(1,(190-x+M)/75);for(let P=0;P<(h?1:2);P++){const F=h?0:(P===0?.32:-.32)*v;e.position.set(y.x+E*w+F*C,.014,y.z-E*C+F*w),e.rotation.set(-Math.PI/2,y.yaw,0,"YXZ"),e.scale.set((h?.067:.089)*S,(h?.145:.116)*S,1),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix)}}}t.instanceMatrix.needsUpdate=!0;for(let u=l.events.length-1;u>=0;u--){const h=l.events[u],v=c-h.t;if(v<0)continue;if(v>.78)break;if(h.kind!=="hit"&&h.kind!=="block"&&h.kind!=="dodge")continue;const x=h.kind==="hit"?h.from:dn(h.from),M=dn(x),y=l.frames[Math.min(l.frames.length-1,Math.round(h.t*60))],b=y[x],E=y[M],C=!!h.counter||h.damage>=24||E.hp===0,w=Math.atan2(E.x-b.x,E.z-b.z),S=lu(.42+h.damage/65,.46,1.22);if((C||b.action==="charge"||b.action==="pounce")&&v<.54&&h.kind!=="dodge")for(const[P,F]of[i,s].entries()){const R=(v-.07*P)/.47;R<0||R>1||(F.visible=!0,F.material.color.setHex(P?_:h.counter?8781813:_),F.material.opacity=(1-R)**2*(P?.64:.94),F.position.set(E.x,.022+.004*P,E.z),F.scale.setScalar((.13+1.56*Math.sqrt(R))*S))}if((b.action==="swipe"||b.action==="pounce"||b.action==="kick"||b.action==="punch")&&v<.235){const P=v/.235,F=Math.min(f[M]*.76,Math.hypot(E.x-b.x,E.z-b.z)*.47);o.visible=!0,o.position.set(E.x-Math.sin(w)*F,Math.min(m[x],m[M])*.92+.18*(1-P),E.z-Math.cos(w)*F),o.quaternion.copy(d.quaternion),o.translateZ(Math.min(.48,f[M]*.58+.12));const R=x==="left"?1:-1;o.rotateZ(R*((b.action==="kick"?.53:-.72)+P*.28));const I=lu(m[x]*.72,.38,1.16);o.scale.set(R*I*(.58+P*.68),I*(1-P),I),o.children.forEach((A,U)=>{const B=A;B.visible=U===1||b.action==="swipe",B.material.color.setHex(h.kind==="block"?9691135:h.counter?8256493:16768145),B.material.opacity=(1-P)*(h.kind==="dodge"?.37:.87)})}break}}return{draw:a,clear:r}}const $e=Math.PI*2,{cos:Gi,sin:me,sqrt:Ys,abs:Ue,max:bs,floor:vi}=Math;function Nl(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function vv(n="sunset"){return{sunset:{fog:16622185,density:.029,key:16768931,fill:16767932,hemi:16774375,ground:11559538,keyPower:2.35,fillPower:1.35,hemiPower:1.61},moon:{fog:4800390,density:.027,key:10406655,fill:16762538,hemi:12965631,ground:8540292,keyPower:2.68,fillPower:1.25,hemiPower:1.45},snow:{fog:11852271,density:.024,key:16772038,fill:14939135,hemi:15202047,ground:9743826,keyPower:2.13,fillPower:1.38,hemiPower:1.48}}[n]}function yv(n){const t=n==="moon",e=n==="snow",i=768,s=23/i,o=Nl(73453),r=new Uint8ClampedArray(i*i*4),a=Float32Array.from({length:16384},()=>o()-.5),l=(m,f)=>a[(m&127)+((f&127)<<7)];function c(m,f){const p=vi(m),g=vi(f),_=m-p,u=f-g;return(l(p,g)*(1-_)+l(p+1,g)*_)*(1-u)+(l(p,g+1)*(1-_)+l(p+1,g+1)*_)*u}for(let m=0,f=0;m<i;++m){const p=(m-i/2)*s;for(let g=0;g<i;++g,f+=4){const _=(g-i/2)*s,u=Ys(_*_+p*p),h=l(g,m),v=c(g/23,m/14),x=v*24+c(g/6,m/3)*10+c(g/59,m/64)*16,M=vi(x*.16)*6+h*11,y=u+v*.026+h*.038,b=y>9.12&&y<9.39,E=Ue(y-9.02)<.036||Ue(y-9.5)<.05,C=Ue(y-3.27)<.047||Ue(y-3.43)<.021;let w=0;(b||E||C||y>3.46&&y<3.7&&Ue(me(Math.atan2(_,p)*16))<.11)&&h+v*.4>-.39&&(w=b?-.85:C?.71:.87);const S=Math.atan2(_,p);if(y>8.39&&y<8.98&&Ue(Ue(y-8.68)+.26*Ue(me(S*32))-.25)<.044&&(w=.71),y>2.67&&y<3.22&&Ue(y-2.71-Ue(me(S*4))*2.09)<.078&&(w=.58),t){const X=S*12/Math.PI,q=Ue(X-Math.round(X));y>3.79&&(q<.044/y||Ue(y%1.6)<.027)&&(w=-.41),y<2.93&&Ue(y*(1.84-Ue(Gi(S*4)))-2.4)<.043&&(w=.29),Ue(y-2.86)<.036&&Ue(me(S*4))<.43&&(w=.57)}const P=p*.781-_*.625,F=_*.781+p*.625+Ys(bs(0,15.23**2-P*P)),R=Math.atan2(_-F*.781,F*.625-p),I=F<7?28:32,A=Ue(R*I/$e-Math.round(R*I/$e)),U=(I===28?4.38:7.83)+Ys(bs(0,1.5-A**2*11)),B=A<.35&&F<U&&F>(I===28?3.7:6.98),k=bs(0,u-8.7)*.19+bs(0,u-10.1)*.32,H=Math.min(.68,k+(B?.025:.17)*De.clamp((10.54-F)*3,0,1));if(t){const X=M*.65+Math.floor(c(g/76,m/76)*5)*3;r[f]=(67+X+w*67)*(1-H),r[f+1]=(71+X+w*130)*(1-H),r[f+2]=(109+X+w*147)*(1-H*.72)}else if(e){const X=Ue(v*2.2+c(g/78,m/88))<.05&&y>3.7?14:0,q=M*.75+X;r[f]=(183+q-w*74)*(1-H*.9),r[f+1]=(209+q-w*61)*(1-H*.65),r[f+2]=(228+q-w*35)*(1-H*.47)}else r[f]=(201+M+w*51)*(1-H),r[f+1]=(143+M+w*73)*(1-H),r[f+2]=(88+M*.8+w*78)*(1-H*.32);r[f+3]=255}}for(let m=0;m<6600;m++){const f=vi(o()*i),p=vi(o()*i),g=1+vi(o()**2*7),_=1+vi(o()*1.6),u=(o()<.49?1:-1)*(7+o()*22);for(let h=0;h<g;h++)for(let v=0;v<_;v++){if(o()<.2||f+h>=i||p+v>=i)continue;const x=(f+h+(p+v)*i)*4;for(let M=0;M<3;M++)r[x+M]=De.clamp(r[x+M]+u,0,255)}}const d=new Fd(new Uint8Array(r.buffer),i,i);return d.colorSpace=Sn,d.magFilter=Rn,d.minFilter=Za,d.generateMipmaps=!0,d.needsUpdate=!0,d}const bi=()=>({matrices:[],colors:[]});function j0(n="sunset"){const t=n==="moon",e=n==="snow",i=new On;i.name="Flavian amphitheatre";const s=Nl(726273),o=O=>O[vi(s()*O.length)],r=bi(),a=bi(),l=bi(),c=bi(),d=[bi(),bi(),bi(),bi()],m=[bi(),bi(),bi()],f=[12682331,13207901,13867113,14329461,14722675,12419158],p=[9592136,11695440,12157279,10051144,11036490,10184522],g=[15383427,14722673,15644803,15779983,14855292],_=3745323,u=16038993,h=new ze,v=new Map;function x(O){const W=v.get(O);if(W)return W;const z=new jt(O);if(t||e){const nt=z.r*.43+z.g*.42+z.b*.15;t?z.setRGB(nt*.38+.012,nt*.39+.016,nt*.81+.043):z.setRGB(nt*.72+.058,nt*.88+.085,nt+.132)}return v.set(O,z),z}function M(O,W,z,nt,V,Z,pt,_t,D=0,T=r){h.position.set(W*me(O)+z*Gi(O),nt,-W*Gi(O)+z*me(O)),h.rotation.set(0,-O,D,"YXZ"),h.scale.set(V,Z,pt),h.updateMatrix(),T.matrices.push(h.matrix.clone()),T.colors.push(T===r?x(_t):new jt(_t))}function y(O,W,z,nt,V,Z=48,pt=!1){const _t=2*(O+nt*.5)*Math.tan(Math.PI/Z);for(let D=0;D<Z;D++)pt&&Math.min(D%(Z/4),Z/4-D%(Z/4))*_t<1.7||M(D*$e/Z,O,0,W,_t+.01,z,nt,V)}const b=new qe(new Uc(23,23),new cd({map:yv(n)}));b.rotation.x=-Math.PI/2,b.receiveShadow=!0,i.add(b);for(let O=0;O<580;O++){const W=s()*$e,z=2.85+Ys(s())*7.45,nt=(.018+s()**3*.115)*(z<5?.55:1);M(W,z,0,.13*nt,nt,.39*nt,.75*nt,o([10709822,12352589,14920564,15776637]),s()*.31)}y(10.9,.8,1.6,.44,6503989,48,!0);for(let O=0;O<80;O++){if(Math.min(O%20,20-O%20)<2)continue;const W=O*$e/80;for(let z=0;z<4;++z){const nt=s()*.018;M(W,10.735+nt,0,.29+z*.351,.845,.338,.38,o(z<2?p:f))}}y(10.66,.103,.206,.43,7553071,48,!0),y(10.63,.244,.082,.38,11298888,48,!0),y(10.69,1.42,.091,.42,8145465,48,!0),y(10.65,1.54,.16,.59,14919794,48,!0),y(10.78,1.664,.09,.59,16763528,48,!0);for(let O=0;O<24;O++){if(O%6===0)continue;const W=O*$e/24;M(W,10.43,0,.84,.405,1.38,.39,10181443),M(W,10.38,0,.19,.58,.38,.58,8934207),M(W,10.36,0,1.44,.53,.16,.53,13930336),M(W,10.36,0,1.59,.66,.16,.59,15579508)}function E(O){M(O,10.75+.43,0,1.37,3.76,2.74,.28,_);for(let V of[-1,1]){M(O,10.75+.13,V*1.56,1.12,.86,2.24,.83,8737082);for(let Z=0;Z<5;Z++)M(O,10.75-.17,V*1.435,.18+Z*.35,.564,.343,.49,o(f));M(O,10.75-.2,V*1.45,.16,.71,.32,.72,10380101),M(O,10.75-.16,V*1.46,1.48,.76,.16,.78,15777153)}for(let V=-8;V<=8;V++){const Z=V*.14,pt=1.48+Ys(bs(0,1.18*1.18-Z*Z));M(O,10.75+.018,Z,pt*.5,.137,pt,.23,o([6305831,7158821,5189671,5713950])),V%2===0&&M(O,10.75-.168,Z,pt*.5,.058,pt,.13,3154986)}for(const V of[.24,.95,1.72,2.25]){const Z=V>1.48?Ys(1.3923999999999999-(V-1.48)**2):1.18;M(O,10.75-.24,0,V,2*Z,.093,.09,3548971);for(let pt=-3;pt<=3;pt++)M(O,10.75-.295,pt*Z/3.3,V,.038,.038,.042,12944711)}for(let V=0;V<15;V++){const Z=(V+.5)*Math.PI/15,pt=V===7;M(O,10.75-.17,Gi(Z)*1.451,1.48+me(Z)*1.451,pt?.72:.55,.342,pt?.83:.59,pt?16040832:o(g),Z),M(O,10.75-.127,Gi(Z)*1.765,1.48+me(Z)*1.765,.092,.383,.39,11036231,Z)}M(O,10.75-.63,0,2.92,.16,.16,.06,10115890,Math.PI/4),M(O,10.75-.67,0,2.92,.085,.085,.04,u,Math.PI/4)}for(let O=0;O<4;O++)E(O*$e/4);for(let O=0;O<4;O++){const W=O*$e/4;for(const z of[-1,1]){const nt=t?7856127:e?12577535:14917698;M(W,10.395,.237*z,1.34,.102,.12,.09,nt,Math.PI/4,l);for(let V=0;V<8;V++){const Z=V*Math.PI/4;M(W,10.34,.237*z+.073*Gi(Z),1.236+.085*me(Z),.035,.073,.035,nt,Z,l)}}if(e)for(let z=-10;z<=10;z++){const nt=z*.145,V=1.48+Ys(1.8**2-nt*nt);M(W,10.46,nt,V+.01,.215,.128+.07*me(z),.56,15793151,0,l),z%3===0&&M(W,10.115,nt,V-.122,.048,.32+.105*Gi(z),.062,11592445,0,l)}}const C=t?[5852037,3363727,8410512,10974833,4015466,6516907,9135759]:e?[2376022,6256251,2976888,10369335,10183504,6842500,5651542]:[8531764,12804409,13867353,13206867,10127196,10306112,6051157,6505299,3433577,7956054,5781058,5522768,12951672,13476719],w=[8930609,11623734,13400400,15114604,15903344,9916727],S=[2498086,4925733,3745330,3416370,7426114,5518384];for(let O=0;O<4;O++){const W=11.43+O*.805,z=1.435+O*.416;y(W,z*.5,z,.88,O%2?7160380:7883064),y(W,z,.08,.93,12810833);const nt=124+O*10;for(let V=0;V<nt;V++){const Z=(V+O*.29+s()*.14)*$e/nt;if(Ue(me(Z*2))<.14||s()<.115)continue;const pt=d[vi(s()*d.length)],_t=.41+s()*.19,D=o(w),T=o(C),tt=s()<.19;if(M(Z,W,0,z+_t*.49,.353,_t,.25,T,0,pt),M(Z,W,0,z+_t+.105,.212,.23,.229,D,0,pt),M(Z,W+.016,0,z+_t+.217,.23,.112,.25,o(S),0,pt),e&&M(Z,W,0,z+_t+.279,.27,.086,.27,T,0,pt),tt){const rt=s()<.5?-1:1;M(Z,W-.02,.224*rt,z+_t+.026,.086,.335,.11,D,-rt*.43,pt),M(Z,W-.02,.298*rt,z+_t+.188,.109,.111,.116,D,0,pt)}else s()<.32&&M(Z,W-.135,0,z+_t*.57,.105,_t*.85,.041,14727048,.44,pt)}for(let V=0;V<4;V++){const Z=V*$e/4;M(Z,W-.24,0,z+.106,1.36,.2,.46,o(f)),M(Z,W+.16,0,z+.304,1.36,.2,.46,o(f))}}function P(O,W,z,nt,V){const Z=Math.tan(Math.PI/W)*2*O,pt=Z*.368,_t=.94;z<4&&y(O,z*.5,z,_t,7554363,W);for(let D=0;D<W;D++){const T=D*$e/W,tt=T+Math.PI/W,rt=(nt+z)*.5;if(M(tt,O,0,rt,Z*.285,nt-z,_t,o(f)),M(tt,O-.5,0,rt,Z*.146,nt-z,.39,o(g)),M(tt,O-.515,0,z+.15,Z*.24,.29,.56,14062940),M(tt,O-.54,0,z+.323,Z*.18,.131,.44,15775355),M(tt,O-.53,0,nt-.12,Z*.206,.195,.54,14261356),M(tt,O-.52,0,nt+.025,Z*.266,.14,.61,15778186),e){M(tt,O-.36,0,nt+.157,Z*.326,.165,.98,16187391,0,l);for(let ft=-2;ft<=2;ft++)M(tt,O-.893,ft*.173,nt-.05,.052,.21+.22*(1+me(ft*3.7+D)),.074,12969727,0,l);if(D%7!==3&&D%7!==4)continue}for(let ft=0;ft<11;ft++){const lt=(ft+.5)*Math.PI/11,Tt=pt+.154,Mt=Gi(lt)*Tt,Pt=nt+me(lt)*Tt;M(T,O-.045,Mt,Pt,.415,Tt*.305,_t+.12,o(f),lt),M(T,O-.585,Mt,Pt,ft===5?.478:.3,Tt*.296,.136,o(g),lt)}for(let ft=0;ft<14;ft++){const lt=(ft-6.5)*Z/14,Tt=nt+Ys(bs(0,(pt+.16)**2-lt*lt));M(T,O,lt,(Tt+V)*.5,Z/13.47,V-Tt,_t,o(p))}M(tt,O-.54,0,(nt+V)/2,Z*.129,V-nt,.31,13669220),M(tt,O-.61,0,V-.22,Z*.217,.27,.5,15248500)}e||(y(O,V-.1,.19,1.22,8669495,W),y(O,V+.026,.17,1.46,14852720,W),y(O,V+.19,.2,1.19,10378818,W),y(O,V+.34,.145,1.47,15840887,W))}if(P(15.23,28,3,4.385,6.275),!e)P(16.58,32,6.585,7.83,9.63),y(16.58,10.18,.287,1.12,11825485,32),y(16.58,10.36,.124,1.36,15905649,32);else{const O=Nl(7830);for(let W=0;W<70;W++){const z=$e*(W+O()*.58)/70,nt=17.6+O()*4.2,V=1.55+2.46*O(),Z=2.15;M(z,nt,0,Z+V*.36,.19,V*.75,.19,4535864,0,l);for(let pt=0;pt<5;pt++){const _t=V*(.51-pt*.089),D=Z+V*(.27+pt*.163);M(z,nt,0,D,_t,V*.168,_t,1983827,0,l),M(z,nt,0,D+.067*V,_t*.87,V*.103,_t*.87,13034484,0,l)}}for(let W=0;W<104;W++){const z=$e*W/104;Ue(me(2*z))<.32||(M(z,10.53,0,1.733,.76,.114+O()*.083,.64,15399423,0,l),M(z,10.08,0,.035,.76,.05+O()*.27,.48+O()*.45,14019829,0,l))}}if(t)for(let O=0;O<28;O++){if(O===27||O===1)continue;const W=$e*O/28,z=O%2?4.88:5.18;M(W,14.87,0,(z+5.75)/2,.039,5.75-z,.046,10134748,0,l),M(W,14.87,0,z,.375,.375,.22,2235468,Math.PI/4,l),M(W,14.71,0,z,.242,.242,.19,O%2?6022655:12553727,Math.PI/4,c),M(W,14.66,0,z,.09,.09,.19,15007743,Math.PI/4,c);for(const nt of[-1,1])M(W,14.71,.17*nt,z-.13,.051,.225,.12,13608048,-nt*.48,l)}const F=t?[".....xxx.....","...xxx.......","..xxx.....x..",".xxx.....xxx.",".xxx......x..",".xxx.........",".xxxx.......x","..xxxx.....xx","...xxxxxxxxx.","....xxxxxxx..","......xxx...."]:e?["....x.x.x....",".x...xxx...x.","..x...x...x..","xxx.x.x.x.xxx","...xxxxxxx...",".xxxxxxxxxxx.","...xxxxxxx...","xxx.x.x.x.xxx","..x...x...x..",".x...xxx...x.","....x.x.x...."]:["......x......",".....xxx.....","......x......",".x....x....x.","x.x...x...x.x",".xx...x...xx.","x.x...x...x.x",".xx.xxxxx.xx.","..xx..x..xx..","...xx.x.xx...",".....xxx....."];function R(O,W,z,nt){const V=[8528690,9772331,12988720,12527153,11344940,9378601,11280944,13446705,12263981,9771301,12199207,13120050,11280425,9708336,8526120],Z=nt*.078,pt=t?8380410:e?15204351:16760136,_t=z-1.1*nt;M(O,W+.212,0,_t,.088,2.9*nt,.09,5844776),M(O,W,0,z,1.59*nt,.073,.09,9917478);for(const D of[-1,1])M(O,W,D*.76*nt,z,.088,.135,.142,u),M(O,W,D*.822*nt,z,.09,.09,.09,u,Math.PI/4);for(let D=-7;D<=7;D++){const T=2.6*nt-Ue(D)*.086*nt,tt=W+.029*(1+me(D*1.36)),rt=V[D+7]>>>16,ft=t?(rt>>1<<16)+8960+rt:e?1245184+(rt>>1<<8)+vi(rt*.72):V[D+7];M(O,tt,D*Z,z-T/2-.045,Z+.002,T,.041,ft,0,a),M(O,tt-.033,D*Z,z-T+.035,Z+.002,.045,.04,pt,0,a),Ue(D)===7&&M(O,tt-.034,D*Z,z-T/2-.072,Z*.38,T-.042,.039,pt,0,a)}M(O,W-.049,0,z-.19*nt,1.08*nt,.035,.029,pt,0,a),M(O,W-.049,0,z-1.94*nt,1.08*nt,.035,.029,pt,0,a);for(const D of[-1,1])M(O,W-.036,.39*D,z-.4*nt,.077,.077,.04,pt,Math.PI/4,a);for(let D=0;D<F.length;D++)for(let T=0;T<F[D].length;T++)F[D][T]==="x"&&M(O,W-.049,(T-6)*Z,z-(.66+.081*D)*nt,Z+.002,Z+.003,.041,(T+D)%5===1?pt:t?13956095:e?16777215:16764507,0,a)}for(let O=0;O<4;O++){for(const W of[-1,1]){const z=O*$e/4+W*Math.PI/7;R(z,10.07,3.944,1.12)}R(O*$e/4+Math.PI/4,14.28,6.318,1.27)}const I=[];function A(O,W,z){const nt=1.71*z;M(O,W,0,.148*z,.494*z,.298*z,.488*z,6898490),M(O,W,0,.34*z,.384*z,.133*z,.38*z,10774081),M(O,W,0,.91*z,.153*z,1.089*z,.165*z,4795434);for(const V of[.47,1.24,1.35])M(O,W,0,V*z,.19*z,.064*z,.19*z,14192702);M(O,W,0,1.424*z,.319*z,.166*z,.325*z,5977904),M(O,W,0,1.54*z,.473*z,.157*z,.467*z,3941929),M(O,W,0,1.636*z,.561*z,.076*z,.55*z,14910510);for(let V=-2;V<=2;V++){const Z=[.09,.23,.32,.19,.124][V+2]*z,pt=m[(V+2+I.length)%3];M(O,W,V*.093*z,nt+Z/2-.05,.124*z,Z+.08,.216*z,t?7885567:16737816,-.08,pt),M(O,W-.06,V*.087*z,nt+Z*.36-.08,.093*z,Z+.05,.18*z,t?4382719:16764198,-.09,pt),Ue(V)<2&&M(O,W-.128,V*.073*z,nt+Z*.32-.089,.084*z,Z*.67,.106*z,t?15072767:16774050,-.125,pt)}I.push(new ot(me(O)*W,nt+.12,-Gi(O)*W))}for(let O=0;O<4;O++){for(const W of[-1,1])A(O*$e/4+W*.227,9.941,1.03);A(O*$e/4+Math.PI/4,10.03,.92)}const U=new rr(1,1,1),B=new cd,k=new or({toneMapped:!1,fog:!1});function H(O,W){const z=new Zl(U,W,O.matrices.length);return O.matrices.forEach((nt,V)=>{z.setMatrixAt(V,nt),z.setColorAt(V,O.colors[V])}),z.computeBoundingSphere(),i.add(z),z}H(r,B),H(l,B),t&&H(c,k);const X=H(a,B);X.instanceMatrix.setUsage($l);const q=X.instanceMatrix.array.slice(),$=d.map(O=>H(O,B)),j=m.map(O=>H(O,k)),ct=32,at=new Uint8Array(ct*ct*4);for(let O=0;O<ct;O++)for(let W=0;W<ct;W++){const z=Math.sqrt((W-15.5)**2+(O-15.5)**2)/16,nt=(W+O*ct)*4;at[nt]=t?92:255,at[nt+1]=t?155:134,at[nt+2]=t?255:28,at[nt+3]=230*bs(0,1-z)**2}const G=new Fd(at,ct,ct);G.colorSpace=Sn,G.magFilter=Ri,G.needsUpdate=!0;const Y=new jp({map:G,blending:yc,depthWrite:!1,transparent:!0}),Q=I.map(O=>{const W=new rd(Y);return W.position.copy(O).multiplyScalar(.981),W.position.y=O.y,i.add(W),W}),st=e?970:t?180:120,J=Float32Array.from({length:st*4},Nl(1958)),dt=new Cn,vt=new fn(new Float32Array(st*3),3);vt.setUsage($l),dt.setAttribute("position",vt);const N=new Kp(dt,new Zp({color:e?16777215:t?8445951:16763242,size:e?.057:.043,transparent:!0,depthWrite:!1,opacity:e?.81:t?.72:.76,blending:e?Yo:yc}));N.frustumCulled=!1,i.add(N);function Et(O){for(let W=0;W<st;W++){const z=W*4,nt=J[z],V=J[z+1],Z=J[z+2],pt=J[z+3];if(e){const _t=V-O*(.075+pt*.064);vt.setXYZ(W,nt*21-10.5+me(O*.9+Z*9)*.52,(_t-vi(_t))*8,Z*20-10)}else if(t){const _t=5.1+4.59*Z;vt.setXYZ(W,_t*Gi(nt*$e)+.36*me(O+pt*31),.48+V*3.65+.38*me(O*1.89+Z*23),_t*me(nt*$e))}else{const _t=I[W%I.length],D=(V+O*(.34+pt*.35))%1;vt.setXYZ(W,_t.x+(nt-.5)*(.28+.4*D)+.28*D,_t.y+D*D+.08,_t.z+(Z-.5)*.52)}}vt.needsUpdate=!0}return Et(0),{root:i,update(O,W=0){const z=Math.max(0,Math.min(1,W));Et(O);const nt=X.instanceMatrix.array;for(let V=12;V<nt.length;V+=16){const Z=q[V],pt=q[V+1],_t=q[V+2],D=Math.max(0,(Z*Z+_t*_t>155?6.318:3.944)-pt),T=me(Z*1.62+_t*1.36-pt*.76+O*2.8)*D*.018;nt[V]=Z+T,nt[V+2]=_t+T*.79}X.instanceMatrix.needsUpdate=!0,$.forEach((V,Z)=>{V.position.y=.025*me(3.6*O+4*Z)+.068*bs(0,me(1.62*O+Z*1.14))**8+z*(.09+.17*bs(0,me(10.24*O+Z*1.42)))}),j.forEach((V,Z)=>{V.position.y=.048*me(17.5*O+2.23*Z)+.018*me(29.1*O+1.37*Z)}),Q.forEach((V,Z)=>V.scale.setScalar((t?2.97:2.21)+.27*me(O*11.6+Z*3.8)+.18*me(O*7.48+Z*2.4)))}}}function Y0(n,t="sunset"){const e=document.createElement("canvas");e.width=640,e.height=360;const i=e.getContext("2d");let s=34791;const o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,r=t==="moon",a=t==="snow",l=i.createLinearGradient(0,0,0,168);(r?["#100f34","#1d2157","#384286","#625db4","#9c73c1","#df99c8"]:a?["#5389bd","#80b6d7","#c6e7f9","#ffded0","#fff4dc","#d9eafb"]:["#8c4761","#d96261","#f18256","#ffaf59","#ffe895","#ffe7a2"]).forEach((v,x)=>l.addColorStop(x/5,v)),i.fillStyle=l,i.fillRect(0,0,640,360);const d=213,m=n<1?51:65,f=n<1?15:r?24:26,p=640/(n*360),g=(v,x,M,y,b)=>{i.fillStyle=b,i.fillRect(Math.round(v),Math.round(x),Math.round(M),Math.round(y))};if(r){for(let v=0;v<365;v++){const x=o()*640,M=o()*143,y=o();g(x,M,y>.87?2:1,y>.87?2:1,y>.8?"#d4f7ff":"#a39eda"),y>.952&&(g(x-2,M,5,1,"#cbeafa"),g(x,M-2,1,5,"#cbeafa"),g(x,M,1,1,"#ffffff"))}for(let v=0;v<640;v+=2){const x=78+21*Math.sin(v*.014)+9*Math.sin(v*.031),M=20+Math.sin(v*.026)*9+o()*7;for(let y=0;y<10;y++)g(v,x-M+y*M*.1,2,M*.1+1,"rgba(82,218,230,"+.009*y+")")}}i.save(),i.translate(d,m),i.scale(p,1),i.translate(-d,-m);const _=i.createRadialGradient(d,m,12,d,m,r?95:165);_.addColorStop(0,r?"#dbfaff":a?"#fffbeb":"#ffef99"),_.addColorStop(.32,r?"#79b9ed87":a?"#fff3c698":"#ffb532a8"),_.addColorStop(1,r?"#546cf100":a?"#eefcff00":"#ff9f2700"),i.fillStyle=_,i.fillRect(d-172,m-172,344,344);for(let v=-f;v<=f;v++){const x=Math.round(Math.sqrt(f*f-v*v));g(d-x,m+v,2*x,1,r?"#edfbff":"#fffbd0"),r&&x>4&&g(d-x,m+v,Math.floor((x*.19+1)*(1+v/f)),1,"#b4dbff")}if(r)for(const[v,x,M,y]of[[-9,-6,7,3],[-6,-8,4,2],[9,4,6,4],[6,7,5,2],[-3,10,3,2]]){const b=f/24;g(d+v*b,m+x*b,M*b,y*b,"#c8e5ff")}i.restore();const u=r?19:a?34:55;for(let v=0;v<u;v++){const x=Math.round(o()*660-50),M=Math.round(o()*98+(r?22:0)),y=o()*13+4;if(!(Math.abs(x-d)<f*p+27&&Math.abs(M-m)<f)){for(let b=0;b<y;b++){const E=Math.round(x+b*4),C=Math.round(Math.sin(b/y*Math.PI)*o()*(r?4:9));g(E,M-C-1,7,2+C,r?"#737bc7":a?"#fffbeb":M<40?"#f89c69":"#ffcf7c"),g(E,M-C-1,7,Math.max(1,C-1),r?"#444988":a?"#e1f1fb":M<40?"#bb5358":"#f58452")}g(x+6,M+4,Math.round(30*o()),1,r?"#7278bc":a?"#fff9ef":"#ffd590")}}if(a){const v=(M,y,b,E,C,w,S)=>{for(let P=0;P<640;P+=2){let F=0,R=500;for(let X=0;X<M.length;X++){const q=y[X]+Math.abs(M[X]-P)*(n<1?.46:.81+.035*(X%4));q<R&&(R=q,F=X)}const I=M[F],A=P-I,U=R+Math.sin(P*.21)*2.2+Math.sin(P*.08)*3.2+o()*2,B=Math.max(0,b-U-Math.abs(A)*.13+Math.sin(P*.21)*4+Math.sin(P*.72)*3),k=Math.max(0,A*2.1+Math.sin(P*.175)*3);g(P,U,2,230,A<0?E:C),g(P,U,2,B,S),g(P,U+Math.min(B,k),2,Math.max(0,B-k),w);const H=Math.min(B,Math.abs(A)*.54+Math.sin(P*.34)*4);H>4&&g(P,U+B-H,2,H+1,A<0?E:C),B>4&&o()<.43&&g(P,U+B-2,2,3+o()*6,A<0?w:S)}},x=n<1;v([12,111,177,288,409,492,594],x?[73,51,98,78,42,84,54]:[55,24,93,41,17,65,31],x?112:76,"#749abd","#42658e","#fff3e7","#96bedc"),v([41,140,245,337,465,570,660],x?[97,116,103,91,87,118,92]:[68,91,78,64,58,85,67],x?113:83,"#679bb8","#426e96","#d7ecf5","#87b1db")}if(t==="sunset")for(const[v,x]of[[365,61],[380,55],[397,54],[374,70],[410,58]])g(v,x,3,1,"#8e4c46"),g(v+3,x+1,2,1,"#8e4c46"),g(v+5,x,3,1,"#8e4c46");const h=new _2(e);return h.magFilter=h.minFilter=Rn,h.colorSpace=Sn,h}const Z0=De.lerp,Sv=ke,Do=n=>document.getElementById(n),Lo=De.clamp,$a=new ze,ei=n=>{const t=Math.sin(n*1201+723)*58551;return t-Math.floor(t)},K0=n=>oe(n.kind)?[n.kind,n.profile.height,n.mass,n.profile.reach,n.profile.appearance??"male"].join():n.kind;function hu(n,t){const e=dv(n.kind,n.profile,1);e.root.rotation.y=(t==="left"?1:-1)*Math.PI*(oe(n.kind)?.415:.432),e.pose("idle",0,0);const i=new lo().setFromObject(e.root,!0),s=t==="left"?i.max.x:-i.min.x,o=t==="left"?-i.min.x:i.max.x;return{...e,front:s,back:o,height:i.max.y,width:i.max.z-i.min.z}}function uu(n){return oe(n.kind)?1:lh(n.kind,n.mass).scale}function Xa(n){return oe(n.kind)?n.profile.height*.007:lh(n.kind,n.mass).shoulder/100}function Ev(n){n.traverse(t=>{t instanceof qe&&t.geometry.dispose()}),n.removeFromParent()}function J0(){const n=new fh(1,40),t=new qe(n,new or({color:4396839,transparent:!0,opacity:.35,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t}function wv(n){const t=Do("world"),e=new ab({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),i=new u2,s=new si(41,1,.045,60),o=new lb(s,t);o.enabled=!1,o.minDistance=2.25,o.maxDistance=8.9,o.minPolarAngle=.22,o.maxPolarAngle=Math.PI/2-.045,o.enablePan=!1;const r=bv(i),a=xv(i);let l,c=n.venue??"sunset",d=j0(c);i.add(d.root);let m=0;i.fog=new jl(16622185,.029);const f=new s0(16768931,2.35);f.position.set(-5,7,-4),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22}),f.shadow.camera.updateProjectionMatrix(),f.shadow.normalBias=.012,f.shadow.bias=-3e-4;const p=new s0(16767932,1.35);p.position.set(3,4,5);const g=new b2;i.add(g,f,p);function _(){const $=vv(c);f.color.setHex($.key),f.intensity=$.keyPower,p.color.setHex($.fill),p.intensity=$.fillPower,g.color.setHex($.hemi),g.groundColor.setHex($.ground),g.intensity=$.hemiPower,i.fog=new jl($.fog,$.density),document.body.dataset.venue=c}_();function u($){const j=new Set,ct=new Set;d.root.traverse(at=>{if(at instanceof qe||at instanceof Kp||at instanceof rd){at instanceof Zl&&at.dispose(),at instanceof rd||at.geometry.dispose();for(const G of Array.isArray(at.material)?at.material:[at.material])ct.add(G)}});for(const at of ct){for(const G of Object.values(at))G instanceof Ze&&j.add(G);at.dispose()}for(const at of j)at.dispose();d.root.removeFromParent(),c=$,d=j0(c),i.add(d.root),_(),i.background instanceof Ze&&i.background.dispose(),i.background=Y0(s.aspect,c)}e.shadowMap.enabled=!0,e.shadowMap.type=wd;const h={left:hu(n.left,"left"),right:hu(n.right,"right")};let v=structuredClone(n);const x={left:uu(v.left),right:uu(v.right)},M={left:J0(),right:J0()};for(const $ of ke)h[$].root.scale.setScalar(x[$]),i.add(h[$].root,M[$]);const y=new Zl(new rr(1,1,1),new or({transparent:!0,opacity:.83,depthWrite:!1}),260);y.frustumCulled=!1,i.add(y);const b=new jt;let E=0,C=1.45,w=1,S=1;const P=($,j,ct,at,G,Y=1)=>{E>=260||at<=0||($a.position.set($,j,ct),$a.scale.set(at,at*Y,at),$a.rotation.z=10*j+ct*7,$a.updateMatrix(),y.setMatrixAt(E,$a.matrix),y.setColorAt(E++,b.setHex(G)))};function F($){($.venue??"sunset")!==c&&u($.venue??"sunset");for(const j of ke)K0($[j])!==K0(v[j])&&(Ev(h[j].root),h[j]=hu($[j],j),i.add(h[j].root)),x[j]=uu($[j]),h[j].root.scale.setScalar(x[j]);v=structuredClone($),A()}function R($=C){C=$,w=t.clientWidth,S=t.clientHeight;const j=Math.max(C,w/1260);e.setSize(Math.round(w/j),Math.round(S/j),!1),s.aspect=w/S,Math.abs(m-s.aspect)>.01&&(i.background instanceof Ze&&i.background.dispose(),m=s.aspect,i.background=Y0(m,c)),s.updateProjectionMatrix(),o.enabled||A()}function I($,j,ct=0){const at=new ot($,j,ct).project(s);return[(at.x+1)*w*.5,(1-at.y)*S*.5]}function A(){const $=w/S,j=w<=760&&S>w,ct=Do("dock").getBoundingClientRect(),at=ct.top>0?Math.min(.747,(ct.top-Math.max(19,S*.038))/S):.68,G=j?Math.max(122,Do("modes").getBoundingClientRect().bottom+50):S<500?100:145,Y=Math.max(.225,(G+20)/S),Q=xt=>({h:h[xt].height*x[xt],nose:h[xt].front*x[xt],tail:h[xt].back*x[xt]}),st=Q("left"),J=Q("right"),dt=st.nose+st.tail,vt=J.nose+J.tail,N=(dt+vt)*(j?1.22:1.39),Et=Math.max(st.h,J.h),O=Lo(Et/1.45,.43,1),W=Math.max(Et*1.035/Math.max(.2,at-Y),Math.max(N,(j?5.34:6.1)*O)/$,3.9*O),z=Math.min(7.5,W/(2*Math.tan(De.degToRad(41)/2))),nt=W*(at-.5);s.fov=De.radToDeg(2*Math.atan(W/(2*z))),s.updateProjectionMatrix(),s.position.set(0,nt+.51,z),s.lookAt(0,nt,0),s.updateMatrixWorld();const V=W*$,Z=V*(j?.048:.065),pt=Math.max(-V*(j?.29:.255),-V/2+Z+st.tail),_t=Math.min(V*(j?.194:.223),V/2-Z-J.tail),D=Math.max(0,(j?.115:.19)*V-(_t-J.nose-pt-st.nose)),T=Math.max(-V/2+Z+st.tail,pt-D/2),tt=Math.min(V/2-Z-J.tail,_t+(D-(pt-T)));h.left.root.position.set(T,0,0),h.right.root.position.set(tt,0,0);for(const xt of ke)h[xt].root.rotation.y=(xt==="left"?1:-1)*Math.PI*(oe(v[xt].kind)?.415:.432);const[rt,ft]=I(T,0),[lt]=I(tt,0),Tt=I(0,Et)[1],Mt=Math.max(G,Tt-Math.max(18,S*.032)),Pt=(xt,Ft,K)=>{xt.style.left=Ft+"px",xt.style.top=K+"px"};Pt(Do("myself"),j?w*.24:Lo(rt,w*.215,w*.31),Mt),Pt(Do("opponent"),j?w*.745:Lo(lt,w*.69,w*.785),Mt);const Nt=I((T+st.nose+tt-J.nose)*.5,0)[0];Pt(Do("versus"),j?w*.49:Nt,j?Mt-27:Tt*.44+ft*.56);const gt=Do("ruler"),At=ft-I(T,1)[1],Bt=Math.min(4,Math.max(1,Math.round(Et))),Ut=At*Bt;Pt(gt,j?w*.083:Math.max(46,rt-At*(st.tail+.34)),ft-Ut),gt.style.height=Ut+"px",gt.hidden=!oe(v.left.kind)||Ut<58,gt.dataset.size!==String(Bt)&&(gt.dataset.size=String(Bt),gt.innerHTML=Array.from({length:Bt*10+1},(xt,Ft)=>'<div class="'+(Ft%10===0?"big":Ft%5===0?"mid":"")+'">'+(Ft%10===0?"<span>"+(Bt*10-Ft)*10+"</span>":"")+"</div>").join(""))}function U($){const{root:j,front:ct,back:at}=h[$],G=M[$],Y=oe(v[$].kind),Q=Y?v[$].profile.height/175:x[$];G.position.set(j.position.x,.009,j.position.z),G.scale.set((Y?.34:Math.min(.65,(ct+at)*.21))*Q,(Y?.52:(ct+at)*.39)*Q,1),G.rotation.set(-Math.PI/2,j.rotation.y,0,"YXZ")}function B($,j,ct,at){let G=0;for(let Y=$.events.length-1;Y>=0;Y--){const Q=$.events[Y],st=j-Q.t;if(st<0)continue;if(st>.65)break;const J=$.frames[Math.min($.frames.length-1,Math.round(Q.t*60))],dt=Q.kind==="block"?dn(Q.from):Q.from,vt=x[dt],N=J[dn(dt)],Et=J[dt];if(Q.kind==="hit"||Q.kind==="block"){const O=Q.kind==="hit"?1:.52;at&&st<.19&&(G+=O*(1-st/.19)*Math.min(1,Q.damage/34));const W=Math.min(Xa(v[dt]),Xa(v[dn(dt)]))*.92;for(let z=0;z<15;z++){const nt=z*2.4+Y,V=(.55+ei(z+Y)*1.8)*st,Z=Lo(h[dn(dt)].front*x[dn(dt)]/Math.max(.01,Math.hypot(N.x-Et.x,N.z-Et.z)),.12,.8),pt=Z0(N.x,Et.x,Z),_t=Z0(N.z,Et.z,Z);P(pt+Math.sin(nt)*V,W+Math.cos(nt)*V-2*st**2,_t+.25+Math.sin(3*z)*V,.063*(1-st/.37)*O,[16765517,16775853,16742194][z%3],2)}}if(Q.kind==="fire")for(let O=0;O<66;O++){const W=Lo(st*3.1-ei(O)*.84,0,1),z=ei(O+331),nt=(.9+W*2.08)*vt;P(Et.x+Math.sin(Et.yaw)*nt+(z-.5)*W,1.07*vt+(ei(O+71)-.41)*(.3+W*.9),Et.z+Math.cos(Et.yaw)*nt+(ei(5*O)-.5)*W,(1-st/.65)*(.09+.14*z),[16733201,16761640,16775072][O%3])}}for(const Y of Sv){const Q=ct[Y];if(["run","dodge","charge","pounce","fall","walk"].includes(Q.action))for(let st=0;st<18;st++){const J=(j*2.43+ei(st))%1,dt=$.frames[Math.max(0,Math.floor((j-J*.32)*60))][Y];P(dt.x+(ei(st+3)-.5)*.82,J*.31,dt.z+(ei(st+51)-.5)*.55,.084*(1-J),c==="snow"?st%2?15597055:12969471:c==="moon"?st%2?11838939:14073007:st%2?16368759:16767886)}}return G}function k($,j,ct,at=!0){E=0;let G=0;if(j)for(const Q of j.events){const st=$-Q.t;st>=0&&st<1.18&&(G=Math.max(G,(1-st/1.18)*(Q.kind==="finish"?1:Q.kind==="dodge"?.4:Math.min(1,Q.damage/28))))}d.update($,G);let Y;if(j){const Q=Math.min(Math.floor($*60+1e-4),j.frames.length-1);Y=j.frames[Q],l?.replay!==j?l=fv(j):l.extend();for(const W of ke){const z=h[W],nt=Y[W];z.root.position.set(nt.x,0,nt.z),z.root.rotation.y=nt.yaw,z.pose(nt.action,nt.phase,$,Xa(v[dn(W)]),l.stride[W][Q]);const V=v[W].kind;if((V==="flare"||V==="titan")&&["punch","kick","run"].includes(nt.action)){const Z=v[W].profile.height/175;for(let pt=0;pt<12;pt++){const _t=($*2.25+ei(pt))%1;P(nt.x+(.45*Math.cos(pt*3)+.27*Math.sin(nt.yaw))*Z,(.22+_t*1.4)*Z,nt.z+.33*Math.sin(pt*3)*Z,.042*(1-_t)*Z,V==="flare"?pt%2?16748850:16772198:8256493,2)}}}const st=B(j,$,Y,ct),{left:J,right:dt}=Y,vt=(J.x+dt.x)*.5,N=(J.z+dt.z)*.5,Et=Math.max(h.left.height*x.left,h.right.height*x.right),O=Math.max(.34,.48*Et);if(o.enabled){const W=new ot(vt,O,N).sub(o.target);s.position.add(W),o.target.add(W),o.maxDistance=Math.max(2.6,9.4-Math.hypot(vt,N)),o.update()}else{const W=Y.live&&w>S?Lo(1-2*Lo(S*.39,138,206)/w,.52,.87):1,{targetX:z,targetZ:nt,d:V,angle:Z,span:pt,focus:_t,rise:D}=pv(l,Q,$,Y,s.aspect,Et,{left:h.left.back*x.left,right:h.right.back*x.right},at,W);s.fov=De.radToDeg(2*Math.atan(pt/(2*V))),s.updateProjectionMatrix(),s.position.set(z+Math.sin(Z)*V+.063*st*Math.sin(111*$),_t+D*V+.048*st*Math.sin(169*$),nt+Math.cos(Z)*V),s.lookAt(z,_t,nt)}Y.live?a.draw(j,$,Y):a.clear(),r.draw(j,$,s,{left:Xa(v.left),right:Xa(v.right)},{left:h.left.front*x.left,right:h.right.front*x.right})}else{r.clear(),a.clear(),l=void 0;for(const Q of ke)h[Q].pose("idle",0,$/Math.sqrt(x[Q]));for(let Q=0;Q<(c==="snow"?0:48);Q++){const st=($*.096+ei(Q*3))%1;P((ei(Q+612)-.5)*10+st*1.2,st*3.5,ei(Q+21)*7-4,.018*Math.sin(Math.PI*st),c==="moon"?8643583:16767617)}}if(j?.config.spirits?.length&&Y&&Y.left.hp>0){const Q=Y.left;for(const[st,J]of j.config.spirits.entries()){const dt=$*2.7+st*Math.PI,vt={jiuwei:16746857,lushu:16761931,xuangui:5439446,xingxing:14658559}[J];for(let N=0;N<4;N++){const Et=dt-N*.14;P(Q.x+.53*Math.cos(Et),.25+.12*Math.sin(Et*2),Q.z+.53*Math.sin(Et),.052-N*.01,vt)}}}return U("left"),U("right"),y.count=E,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),e.render(i,s),Y}function H($){o.enabled=$,$&&(s.fov=Math.min(80,s.fov),s.updateProjectionMatrix(),o.target.set((h.left.root.position.x+h.right.root.position.x)/2,.83,(h.left.root.position.z+h.right.root.position.z)/2))}R();function X($,j){const ct=$.getContext("2d"),[at,G]=I(h[j].root.position.x,0),Y=G-I(h[j].root.position.x,Math.max(2.04,v[j].profile.height/100+.14))[1],Q=Y*$.width/$.height,st=t.width/w,J=t.height/S;ct.imageSmoothingEnabled=!1,ct.drawImage(t,(at-Q*(j==="left"?.47:.53))*st,(G-.94*Y)*J,Q*st,Y*J,0,0,$.width,$.height)}function q($){const j=h[$],ct=j.root.position;return I(ct.x,j.height*x[$]+.17,ct.z)}return{resize:R,render:k,update:F,orbit:H,arrange:A,preview:X,anchor:q,get free(){return o.enabled}}}const ve=n=>document.getElementById(n),_d=n=>ve(n),re=(n,t)=>ve(n).onclick=t,Tn=(n,t)=>{const e=ve(n);e.textContent!==t&&(e.textContent=t)},Zi=()=>k1({icons:{Crown:r1,Gamepad2:u1,Target:P1,SlidersHorizontal:T1,Trophy:D1,ChevronRight:s1,Sunset:R1,Moon:g1,Snowflake:A1,Scale:y1,Compass:o1,Flame:h1,Shield:E1,Pawprint:Sf,Rotateccw:Ef,Volumex:wf,Logout:yf,Eyeoff:vf,Circleplay:bf,History:d1,Volume2:L1,VolumeX:wf,Settings:S1,Maximize:p1,Pencil:M1,PawPrint:Sf,Weight:I1,Plus:v1,Minus:m1,Equal:c1,RotateCcw:Ef,Dices:a1,Swords:C1,Play:b1,Pause:x1,LogOut:yf,Orbit:_1,EyeOff:vf,Eye:l1,X:U1,LayoutGrid:f1,Shuffle:w1,CirclePlay:bf},nameAttr:"data-icon"}),mh=(n,t)=>{ve(n).innerHTML=t},Pc=Cm();hp(Pc.current().tag);const Xe=fp();let ma,Vs,En,Fl,pm="left";const ih=n=>Ge(n.kind)+" · "+n.mass+" kg";function xd(n){return n.winner==="draw"?"战成平局":(n.config.left.kind===n.config.right.kind?Vo(n.winner):"")+Ge(n.config[n.winner].kind)+"获胜"}const Q0=!matchMedia("(prefers-reduced-motion: reduce)").matches,tp={sound:!0,shake:Q0,cinema:Q0,slow:!0,low:innerWidth<760},nn={...tp,...Ve.get("prefs",tp)},be=ve("dialog"),io=_d("seek"),ep=[...document.querySelectorAll("meter")],np=[...document.querySelectorAll("progress")];let Yn,Pe=null,ue=0,ra=1,An=!0,ga=!1,Pi=!1,Zt=null,es,mc,sh=0,ip=0,qa=0,oh=!1;const Ol=n=>{Tn("toast",n),clearTimeout(ip),ip=window.setTimeout(()=>Tn("toast",""),2300)};function wn(n,t,e){mh("content",'<div class="dialogTitle"><h2>'+n+'</h2><button id="close" class="square" aria-label="关闭">'+ne("X")+"</button></div>"+t),re("close",()=>be.close()),be.onclose=()=>{be.onclose=null,e?e():Pe&&Pi&&!ga&&li()},Zi(),be.open||be.showModal(),be.scrollTop=0}be.addEventListener("click",n=>{if(n.target!==be)return;const t=be.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&be.close()});function sp(n){pm=n;const{kind:t,profile:e}=Xe[n];if(!oe(t))return;const i=t==="titan";wn(Vo(n)+" · "+Ge(t),`<form id="form">
    ${t==="human"?`<div class="appearance" role="group" aria-label="人类外观">
      ${["male","female"].map(r=>`<label><input type="radio" name="appearance" value="${r}" ${(e.appearance??"male")===r?"checked":""}>
        <img src="${ai("human",{...e,appearance:r})}" alt=""><span>${r==="female"?"女性":"男性"}<small>${r==="female"?"高位抱架":"前手试探"}</small></span></label>`).join("")}
    </div>`:""}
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
    <div class="row"><label>格斗经验<select name="training">${["无训练经验","入门训练","长期训练","专业选手"].map((r,a)=>'<option value="'+a+'" '+(a===e.training?"selected":"")+">"+r+"</option>").join("")}</select></label></div>
    <p class="notes">${Bl(t)?"原创幻想角色，能力超出真实人类范围。":"体重 25–500 kg。男女外观的站姿和收招不同，相同体测下战力一致。"}</p>
    <button class="primary" type="submit">保存分身</button>
    <p class="notes">回放会在本机保存体测数据。只有加入共享榜后才会向服务器提交对战数据。</p></form>`);const s=ve("form"),o=()=>{const r=new FormData(s),a=Number(r.get("height"));return{...t==="human"?{appearance:r.get("appearance")}:{},height:a,weight:Number(r.get("weight")),reach:Number(r.get("reach"))||a,sprint:Number(r.get("sprint"))||16,training:Number(r.get("training"))}};s.oninput=()=>{clearTimeout(qa),s.checkValidity()&&(qa=window.setTimeout(()=>{qa=0,be.open&&Yn.update({...Xe,[n]:sn(t,o())})},140))},s.onsubmit=r=>{r.preventDefault();const a=o();dp(n,t,a),Xe[n]=sn(t,a),Vs(),be.close()},be.onclose=()=>{clearTimeout(qa),qa=0,Yn.update(Xe)}}function Md(){fe.toggle(nn.sound),mh("audio",ne(nn.sound?"Volume2":"VolumeX")),Zi(),ve("audio").title=nn.sound?"关闭声音":"开启声音",ve("audio").setAttribute("aria-label",ve("audio").title)}function Tv(){const n=["sound","slow","shake","cinema","low"];wn("设置",n.map((t,e)=>'<label class="choice">'+["现场音效","关键命中慢放","撞击震屏","电影跟拍","省电画质"][e]+'<input id="pref-'+t+'" type="checkbox" '+(nn[t]?"checked":"")+"></label>").join("")+'<p>点击场地名切换日落、月夜和雪山。战术可分别设置，还能试算均势体重。点「训练」可先练习操作。点击头像选角，点击人类姓名牌切换男女外观或编辑体测。红条为生命，黄条为体力。</p><p class="notes">动物按体重比的立方根缩放。模拟考虑爪牙、体型、惯性与训练，幻想角色另有特殊能力。60 秒内未分胜负则为平局。游戏仅供娱乐，不能预测真实对抗。</p>'),n.forEach(t=>_d("pref-"+t).onchange=()=>{nn[t]=_d("pref-"+t).checked,Ve.put("prefs",nn),t==="sound"&&Md(),t==="low"&&_c()})}function Av(){const n=Pc.history(),t=Ve.get("scores",[]),e=n.map((s,o)=>{const r=s.config;return`<button class="historyEntry" data-id="${o}">
      <img src="${ai(r.left.kind,r.left.profile)}" alt=""><b>${Ge(r.left.kind)} vs ${Ge(r.right.kind)}
      <small>${r.left.mass} kg / ${r.right.mass} kg · ${s.duration.toFixed(1)} 秒</small>${s.time?"<small>"+new Date(s.time).toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})+"</small>":""}
      <small>${Zs[r.venue??"sunset"].name} · ${r.live?s.practice?"训练":s.trial?"挑战赛":"手操":hi[Si(r,"left")].name} / ${hi[Si(r,"right")].name}</small><span>${xd(s)}</span></b><img src="${ai(r.right.kind,r.right.profile)}" alt="">${ne("circle-play")}</button>`}).join(""),i=t.length?"<details><summary>旧版战绩 · 仅查看</summary>"+t.map(s=>'<p class="notes">'+ih(s.config.left)+" 对 "+ih(s.config.right)+" · "+xd(s)+"</p>").join("")+"</details>":"";wn("对战记录",'<button id="historyRanks" class="rankLink">'+ne("crown")+'<span id="historyName"></span> · 查看排行</button>'+(e?e+'<p class="notes">此玩家在本机最近 50 场，点击任一场回看。</p>':i?"":"<p>还没有对战记录。完成第一场对决后，就能在这里比较不同体重下的结果。</p>")+i),Tn("historyName",Vl(Pc.current())),re("historyRanks",()=>ma.open()),document.querySelectorAll(".historyEntry").forEach(s=>s.onclick=()=>{const o=n[Number(s.dataset.id)];be.close(),_a(!0,o.inputs?Fm(o.config,o.inputs):hh(structuredClone(o.config)))})}function Rv(){const n=[1,1.5,2,.25,.5];ra=n[(n.indexOf(ra)+1)%n.length],Tn("rate",ra+"×")}function Gd(n){Yn.orbit(n),ve("orbit").classList.toggle("on",n),ve("orbit").setAttribute("aria-pressed",String(n)),ve("orbit").title=n?"切回跟拍":"自由视角",mh("orbit",ne("Orbit")+"<span>"+(n?"切回跟拍":"自由视角")+"</span>"),Zi(),n&&Ol("拖动环视，双指或滚轮缩放")}function gc(n){ve("show").hidden=n,ve("playback").hidden=!n}function zl(){if(Pe||be.open||document.body.dataset.mode!=="setup")return;const n=location.hash;if(!n.startsWith("#trial=")&&!n.startsWith("#score="))return;if(window.history.replaceState(window.history.state,"",location.pathname+location.search),n.startsWith("#score=")){ma.invitation(n);return}const t=Ym(n);t===void 0?wn("无法读取挑战","<p>这条邀请不完整，请让好友重新分享挑战路线。</p>"):En.invitation(t)}function li(){mc.clear(),En.clear(),Zt=null,es.controls.reset(),be.onclose=null,be.close(),document.body.dataset.mode="setup",Pe=null,An=!0,ve("header").hidden=ve("setup").hidden=!1,ve("show").hidden=ve("playback").hidden=!0,Gd(!1),fe.stop(),Vs(),_c(),Tn("toast",""),window.setTimeout(zl,0)}function so(n){Pe&&(An=n,n?fe.stop():(!Zt&&ue>=Pe.duration&&(ue=0,Pi=!1,ga=!0),fe.play("crowd")),mh("pause",ne(An?"Play":"Pause")),Zi(),ve("pause").title=An?"播放":"暂停")}function ts(n,t,e,i){if(En.entry&&n.left.kind==="human"&&(n.left.profile.appearance=ca("left")),!n.live){_a(!1,hh(n));return}const s=structuredClone(n),o=yp(s);_a(!1,o.replay,0,{battle:o,tape:Nm(),clock:Hm(),drill:i==="dodge"?Bm():i?Om():void 0,lesson:t,rematch:e})}function Dc(n,t,e){En.clear();const i=sn("human"),s=sn("lion");i.profile.appearance=ca("left"),s.mass=s.profile.weight=Go[n].mass,ts({left:i,right:s,seed:71,venue:Xe.venue,live:!0},n,t,e)}function mm(){En.clear();const n=sn("human");n.profile.appearance=ca("left"),ts({left:n,right:sn("lion"),seed:42,venue:Xe.venue,live:!0},void 0,void 0,"dodge")}function Cv(){let n="guided";wn("新手训练",`<div class="lessonLayout"><div><div class="practicePair">
      <button id="startCounter">${ne("shield")}<span>格挡反击<small>30 kg · 分步练</small></span></button>
      <button id="startDodge">${ne("target")}<span>首扑闪避<small>200 kg · 常速</small></span></button>
    </div>
    <div class="trainingPair"><img src="${ai("human",{...Xe.left.profile,appearance:ca("left")})}" alt="">人类 70 kg <b>VS</b> <span id="sparringPartner"></span><img src="${ai("lion")}" alt=""></div>
    <div class="lessonChoice" role="group" aria-label="训练难度">${Zm.map(i=>`<button data-lesson="${i}">${Go[i].name}<small>${Go[i].mass} kg</small></button>`).join("")}</div>
    <p id="lessonTip" aria-live="polite"></p></div><div>
    <p class="firstMove">你控制左方。右移靠近，左移后退。<span class="desktopHint">按 I 格挡，J 轻击，L 闪避。</span></p>
    ${Ep()}
    <details class="lessonHelp"><summary>查看全部操作</summary>${Sp("human")}</details>
    <button id="startTraining" class="primary">${ne("gamepad-2")}开始训练</button></div></div>
    <p class="notes">训练不计分，不改变自由对决。三颗星可在本次会话分多局点亮。</p>`);const t=be.querySelectorAll("[data-lesson]");function e(i){n=i;for(const s of t)s.setAttribute("aria-pressed",String(s.dataset.lesson===i));Tn("sparringPartner","雄狮 "+Go[i].mass+" kg"),Tn("lessonTip",Go[i].tip)}for(const i of t)i.onclick=()=>e(i.dataset.lesson);e(n),re("startCounter",()=>Dc("guided",void 0,"counter")),re("startDodge",mm),re("startTraining",()=>Dc(n))}function du(){if(!Zt||An||Pi||be.open)return;const n=Zt;es.controls.reset(),so(!0),wn("对战暂停",(n.drill?.kind==="dodge"?"<p>只练第一次飞扑。松开方向，闪避键亮起时按 L 或点闪避。仅第一次闪避生效。</p>":n.drill?"<p>分步练习会停下来等你，按顺序格挡、松手、轻击。仅这三个操作生效。</p>":n.clock.summary(ue))+Sp(n.battle.replay.config.left.kind)+'<button class="primary" id="resume">'+ne("play")+'继续对战</button><div class="split"><button class="ghost" id="restartLive">'+ne("rotate-ccw")+'重新开始</button><button class="ghost" id="leaveLive">'+ne("log-out")+"退出对战</button></div>",()=>{Zt===n&&!Pi&&(ah=performance.now(),so(!1))}),re("resume",()=>be.close()),re("restartLive",()=>ts(n.battle.replay.config,n.lesson,n.rematch,n.drill?.kind)),re("leaveLive",li)}function _a(n=!1,t,e=0,i=null){be.onclose=null,be.close(),es.controls.reset(),Zt=i,rh=-1,document.body.dataset.mode=n?"replay":Zt?"live":"battle",Pe=t??hh(structuredClone(Xe)),Fl=Jm(Pe,En.entry),Zt&&(es.begin(Pe,Zt.lesson),es.draw(Pe,Pe.frames[0],Zt.clock.countdown,Zt.drill)),ga=n,ue=e,ra=e>0?.5:1,Pi=!1,Tn("rate",ra+"×"),Tn("comment",""),Tn("toast",""),fe.stop(),ve("header").hidden=ve("setup").hidden=!0,Yn.update(Pe.config),gc(!0),Gd(!1),so(!1),io.max=String(Pe.duration),io.value=String(ue),uh(io),Tn("ally",ih(Pe.config.left)),Tn("foe",ih(Pe.config.right));const s=Pe;fe.unlock().then(()=>{if(Pe!==s||An||(fe.play("crowd"),e>0))return;fe.play("bell",1,1.35);const o=ke.find(r=>["lion","bear","tiger","ember","polar","blackbear"].includes(s.config[r].kind));if(o){const r=s.config[o].kind;fe.play("roar",r==="lion"?1:r==="ember"?1.34:r==="tiger"?.91:.74,.66,o==="left"?-.35:.35)}}),sh=-1,ah=performance.now()}function Pv(n){Pi=!0,so(!0),es.controls.reset();const t=n.step==="success";if(t&&fe.play("bell",1.5,.8),n.kind==="dodge"){const[e,i]=n.feedback();wn("首扑闪避 · 200 kg",`
      <div id="dodgeResult" class="${t?"won":""}">${ne("target")}<strong>${e}</strong><p>${i}</p></div>
      <p class="notes">常速练习只看第一次闪避，不计胜负。实战松开方向再闪，可自动向侧面躲开。</p>
      <button id="dodgeAgain" class="primary">${ne("rotate-ccw")}再练一次</button>
      <button id="dodgeLeave" class="ghost">返回首页</button>`,li),re("dodgeAgain",mm),re("dodgeLeave",li);return}wn(t?"反击成功":"再试一次",`
    <div id="counterResult">${ne("shield")}<strong>${t?"格挡 → 松手 → 轻击":"重新练习格挡时机"}</strong>
    ${t?"<p>格挡后失血 "+n.block+" · 反击命中 −"+n.damage+"</p>":""}</div>
    <p class="notes">分步练习不计胜负。实战中挡住就松手，趁轻击键发亮时反击。</p>
    <button id="counterContinue" class="primary">${ne("gamepad-2")}进入慢练</button>
    <div class="split"><button id="counterAgain" class="ghost">再练一次</button><button id="counterLeave" class="ghost">返回首页</button></div>`,li),re("counterAgain",()=>Dc("guided",void 0,"counter")),re("counterContinue",()=>Dc("guided")),re("counterLeave",li)}function Dv(){if(!Pe||Pi)return;const n=Pe;if(Pi=!0,so(!0),gc(!0),ga)return;if(es.controls.reset(),mc.finish(n,Zt?.clock.summary(ue))){fe.play("bell",1.45,1);return}const t=ma.save({id:vc(16),time:Date.now(),config:n.config,duration:n.duration,winner:n.winner,...En.entry?{trial:{league:En.entry.league,stage:En.entry.stage}}:{},...Zt?{inputs:Zt.tape.inputs,practice:!!Zt.lesson}:{}});fe.play("bell",.9,2.3);const e=bm(n),i=En.finished(n),s=Zt?.rematch,o=En.entry?.league,r=i?.title??(Zt&&n.winner!=="draw"?n.winner==="left"?"你获胜了":"你落败了":xd(n));wn(r,`<div class="versusLine"><span>${Ge(n.config.left.kind)}<small>${n.config.left.mass} kg</small></span>对阵<span>${Ge(n.config.right.kind)}<small>${n.config.right.mass} kg</small></span></div>
    <div class="results"><div><b>${n.duration.toFixed(1)}s</b>对战时长</div><div><b>${n.hits} / ${n.rightHits}</b>命中 左/右</div><div><b>${n.dodges} / ${n.rightDodges}</b>闪避 左/右</div></div>
    ${Zt?qm(n,!!Zt.lesson,!i):""}
    ${t?'<button id="resultRanks" class="rankLink">'+ne("crown")+t+" · 看排行</button>":""}
    ${o===void 0?"":wp(o)}
    <div class="recap">${Zs[n.config.venue??"sunset"].name} · ${Zt?Zt.lesson?Go[Zt.lesson].name:"手操":hi[Si(n.config,"left")].name} 对 ${hi[Si(n.config,"right")].name}<small>点击精彩瞬间慢放</small></div>
    ${e.map((a,l)=>'<button class="event" data-index="'+l+'">'+ne("circle-play")+"<time>"+a.t.toFixed(1)+"s</time><span>"+a.text+"</span>"+(a.damage?"<b>−"+a.damage+"</b>":"")+"</button>").join("")}
    <div class="split"><button class="ghost" id="replay">${ne("CirclePlay")}观看回放</button><button class="ghost" id="retry">${ne("RotateCcw")}${Zt?.lesson?"再练一次":"重新挑战"}</button></div>
    <button class="primary" id="again">${i?.next??(s?"再战原对手":Zt?.lesson?"返回自由对决":"调整体重再战")}</button>
    ${Zt?Zt.clock.summary(ue):""}
    <p class="notes">${i?"点击关闭返回自由对决。已通过的关卡可随时再战。":s?"训练不计分。再战时恢复原阵容和初始站位。":Zt?.lesson?"训练星星可以分多场点亮。":"调重再战会保留初始站位与随机种子，方便比较。重新挑战会开启一场新的遭遇。"}</p>`,li),re("again",i?i.action:s?()=>ts(s):li),o!==void 0&&Tp(o),t&&re("resultRanks",()=>{li(),ma.open(i?"trial":"free")}),ve("tryTraining")&&re("tryTraining",()=>Dc("guided",n.config)),be.querySelectorAll(".event").forEach(a=>a.onclick=()=>_a(!0,n,Math.max(.01,e[Number(a.dataset.index)].t-.82))),re("replay",()=>_a(!0,n)),re("retry",()=>{if(Zt?.lesson){ts(n.config,Zt.lesson,s);return}const a=bd();En.entry||(Xe.seed=a,Ve.put("match",Xe)),ts({...n.config,seed:a})})}let rh=-1;function _c(){rh=-1,Yn.resize(nn.low?innerWidth<600?1.22:2.15:innerWidth<600?.94:1.42)}function gm(n){Zt&&(n=performance.now());const t=Math.max(0,(n-ah)/1e3),e=Math.min(.2,t);if(ah=n,Pe){const i=Pe;if(!An&&Zt){const r=Zt,{clock:a,drill:l,battle:c}=r,d=ue;a.advance(t,()=>Km(r.lesson,i.frames.at(-1)),()=>{if(c.done||l?.step==="success"||l?.step==="retry")return!1;const f=es.controls.read(),p=l?l.input(f):f;return p?(c.step(r.tape.capture(i.frames.length,p)),l?.observe(i),!0):!1})&&fe.play("bell",1.36,.92),ue=i.duration,ue>d&&Fl.play(d,ue)}else if(!An){const r=!ga&&nn.slow&&i.events.some(l=>(l.damage>=26||l.counter)&&ue>l.t-.103&&ue<l.t+.155),a=ue;ue=Math.min(i.duration,ue+e*ra*(r?.39:1)),Fl.play(a,ue)}const s=!Zt||rh!==ue,o=s?Yn.render(ue,i,nn.shake&&!An,nn.cinema):i.frames.at(-1);if(s&&Fl.draw(ue,o,ga,Yn.anchor),Zt&&(rh=ue,es.draw(i,o,Zt.clock.countdown,Zt.drill)),!An&&ue-sh>.295){const r=ke.find(a=>["walk","run","charge"].includes(o[a].action));if(r){const a=Math.sqrt(i.config[r].mass);fe.play("step",Math.max(.71,1.25-a/44),.55+a/12,o[r].x*.1)}sh=ue}ep[0].value=o.left.hp,ep[1].value=o.right.hp,np[0].value=o.left.stamina,np[1].value=o.right.stamina,Zt||(io.value=String(ue),uh(io)),Tn("clock",String(Math.max(0,Math.ceil(60-ue))).padStart(2,"0")),Tn("time",ue.toFixed(1)+" / "+i.duration.toFixed(1)+"s"),Zt?.drill?!Pi&&(Zt.drill.step==="success"||Zt.drill.step==="retry")&&Pv(Zt.drill):(Zt?Zt.battle.done:ue>=i.duration)&&Dv()}else if(n-op>(nn.low?48:31)){oh&&(Yn.update(Xe),oh=!1),op=n,Yn.render(n/1e3,null,!1);const i=ve("avatarPreview");be.open&&i&&Yn.preview(i,pm)}requestAnimationFrame(gm)}let ah=performance.now(),op=-1e3;function Lv(){es=Xm(()=>!!Zt&&!An&&!Pi&&!be.open,du),Zi();try{Yn=wv(Xe)}catch(n){console.error(n),Tn("wait","无法启动 3D 场地，请开启浏览器硬件加速后刷新。");return}fe.enabled=nn.sound,nn.sound||Md(),Vs=Kd(Xe,{render:()=>{oh=!0},edit:sp,show:wn,icons:Zi,flash:Ol}),En=_f(Xe,wn,Vs,Zi,ts),ma=Lm(Pc,wn,()=>{hp(Pc.current().tag),delete Xe.venue,delete Xe.tactics,Object.assign(Xe,fp()),Vs=Kd(Xe,{render:()=>{oh=!0},edit:sp,show:wn,icons:Zi,flash:Ol}),En=_f(Xe,wn,Vs,Zi,ts),Vs(),Zi()}),mc=Rm(wn,n=>{En.clear(),ts(n)},li),re("shanhai",()=>mc.hall()),re("ranking",()=>ma.open()),re("gear",Tv),re("history",Av),re("audio",()=>{nn.sound=!nn.sound,Ve.put("prefs",nn),Md(),nn.sound&&fe.unlock().then(()=>fe.play("bell",1.3,1.45))}),document.fullscreenEnabled||(ve("full").hidden=!0),ve("history").setAttribute("aria-label","对战记录"),re("full",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Ol("浏览器暂不支持全屏"))}),re("manual",()=>ts({...Xe,live:!0})),re("practice",Cv),re("begin",()=>_a()),re("exit",li),re("rate",Rv),re("pause",()=>so(!An)),re("orbit",()=>Gd(!Yn.free)),re("hide",()=>gc(!1)),re("show",()=>gc(!0)),io.oninput=()=>{ue=Number(io.value),sh=ue-.3,Pe&&ue<Pe.duration&&(Pi=!1),uh(io)},window.addEventListener("resize",_c),window.addEventListener("blur",()=>{Zt&&!An&&du()}),document.addEventListener("visibilitychange",()=>{document.hidden&&Pe&&!An&&(Zt?du():so(!0))}),document.addEventListener("keydown",n=>{Zt||!Pe||be.open||n.target instanceof HTMLInputElement||(n.code==="Space"&&(n.preventDefault(),so(!An)),n.code==="Escape"&&(ve("playback").hidden?gc(!0):li()))}),Vs(),_c(),document.fonts.ready.then(_c),Yn.render(0,null,!1),ve("wait").hidden=!0,window.addEventListener("hashchange",zl),be.addEventListener("close",()=>window.setTimeout(zl,0)),document.body.hasAttribute("data-hunt")||location.hash==="#shanhai"?mc.hall():zl(),requestAnimationFrame(gm)}Lv();
