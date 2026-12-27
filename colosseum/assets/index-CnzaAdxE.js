(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const De=(n,t,e,i,s,r,o)=>({id:n,name:t,mass:e,shoulder:i,front:s,family:r,trait:o}),oi={lion:De("lion","非洲雄狮",200,110,1.15,"cat","飞扑压制"),manul:De("manul","兔狲",4,30,.34,"cat","伏地突袭"),tiger:De("tiger","东北虎",220,105,1.23,"cat","伏击猛扑"),bear:De("bear","棕熊",250,110,1.07,"bear","强力掌击"),boar:De("boar","野猪",90,80,.93,"boar","獠牙冲撞"),wolf:De("wolf","灰狼",45,80,.83,"canine","游走撕咬"),leopard:De("leopard","花豹",60,70,.82,"cat","灵活突袭"),jaguar:De("jaguar","美洲豹",95,76,.91,"cat","重咬压制"),cheetah:De("cheetah","猎豹",52,83,.87,"cat","高速追击"),cougar:De("cougar","美洲狮",72,75,.9,"cat","跃击反扑"),snow:De("snow","雪豹",48,60,.76,"cat","轻跃扑击"),lynx:De("lynx","欧亚猞猁",24,62,.61,"cat","灵巧闪避"),hyena:De("hyena","斑鬣狗",62,82,.84,"canine","强颚撕咬"),jackal:De("jackal","金豺",12,45,.51,"canine","迅捷试探"),blackbear:De("blackbear","亚洲黑熊",130,89,.95,"bear","站立挥击"),polar:De("polar","北极熊",450,140,1.34,"bear","重掌压制"),wolverine:De("wolverine","狼獾",16,41,.55,"mustelid","近身缠斗"),croc:De("croc","尼罗鳄",350,42,1.85,"reptile","伏地咬合"),muskox:De("muskox","麝牛",320,135,1.32,"horn","低头冲锋"),ibex:De("ibex","羱羊",95,90,.91,"horn","顶角冲撞"),elk:De("elk","马鹿",280,143,1.43,"horn","鹿角突进"),ember:De("ember","熔角兽",150,100,1.3,"fantasy","烈焰吐息")},xa={human:{name:"人类",trait:"徒手格斗",profile:{height:175,weight:70,reach:175,sprint:16,training:0}},flare:{name:"烈阳战士",trait:"能量爆发",profile:{height:185,weight:95,reach:192,sprint:10,training:3}},titan:{name:"苍岭巨人",trait:"高大敏捷",profile:{height:300,weight:230,reach:324,sprint:12,training:2}}},ie=n=>Object.hasOwn(xa,n),je=n=>ie(n)?xa[n].name:oi[n].name,pu=n=>ie(n)?xa[n].trait:oi[n].trait,bc=n=>n==="flare"||n==="titan"||n==="ember",Re=["left","right"],nn=n=>n==="left"?"right":"left",Oc=n=>ie(n)?25:n==="manul"?2:5,aa=n=>ie(n)?xa[n].profile.weight:oi[n].mass,Hn=(n,t)=>{const e=t?.weight??aa(n);return{kind:n,mass:e,profile:{...t??xa[ie(n)?n:"human"].profile,weight:e}}};function Bc(n,t){const e=oi[n];t=Number.isFinite(t)?Math.min(500,Math.max(Oc(n),t)):e.mass;const i=Math.cbrt(t/e.mass);return{...e,mass:t,shoulder:e.shoulder*i,front:e.front*i,scale:i,strength:i**2,speed:Math.sqrt(i)}}const ve=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),os=n=>{const t=ve(n);return t*t*(3-2*t)},kn=60,Mr=60*kn,ap=Math.round(.95*kn),Le=(n,t,e,i,s)=>({power:n,resilience:t,pace:e,agility:i,tempo:s}),cp={lion:Le(25.5,1.32,5.7,.16,1.31),tiger:Le(26.5,1.33,5.8,.16,1.33),bear:Le(27.5,1.49,4.3,.08,1.13),boar:Le(22,1.19,4.8,.07,1.03),wolf:Le(20,1.02,5.6,.16,1.21),leopard:Le(23,1.1,5.8,.21,1.34),jaguar:Le(26,1.26,5.6,.15,1.25),cheetah:Le(18,.94,7.2,.23,1.4),cougar:Le(23,1.1,5.7,.19,1.27),snow:Le(22,1.09,5.4,.22,1.29),manul:Le(16.5,.88,3.45,.22,1.23),lynx:Le(19,.98,5.2,.25,1.28),hyena:Le(23,1.18,5.3,.12,1.15),jackal:Le(17,.92,4.8,.19,1.22),blackbear:Le(25,1.35,4.5,.1,1.15),polar:Le(28,1.51,4.4,.07,1.12),wolverine:Le(23,1.28,4.1,.13,1.14),croc:Le(29,1.43,3.3,.03,.88),muskox:Le(23,1.34,4.3,.05,.98),ibex:Le(19,1.08,4.9,.17,1.14),elk:Le(21,1.12,5.4,.1,1.07),ember:Le(27,1.24,5.1,.14,1.22)},hc={punch:{name:"直拳",time:.55,power:.88,cost:10},kick:{name:"踢击",time:.78,power:1.18,cost:16},bite:{name:"撕咬",time:.58,power:.92,cost:11},swipe:{name:"爪击",time:.74,power:1,cost:13},pounce:{name:"飞扑",time:.95,power:1.21,cost:20},charge:{name:"冲撞",time:.91,power:1.26,cost:21},fire:{name:"喷焰",time:1.12,power:1.09,cost:18}};function Xs(n,t,e){let i=(n|0)^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822507);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function Sc(n){const t=Number.isFinite(n.mass)?ve(n.mass,Oc(n.kind),500):aa(n.kind);return{kind:n.kind,mass:t,profile:{...n.profile,weight:t}}}function ca(n){const{kind:t,mass:e,profile:i}=n;if(!ie(t)){const x=Bc(t,e),p=cp[t];return{kind:t,mass:e,family:x.family,scale:x.scale,height:x.shoulder/100,front:x.front,width:x.shoulder*.0025,punch:0,kick:0,vitality:p.resilience*(e/70)**.68,power:p.power*(aa(t)/70)**(2/3)*x.strength,speed:p.pace*x.speed,tempo:p.tempo/x.speed**.25,duration:ve(x.speed,.58,1.55),evasion:p.agility/x.speed**.25,guard:0,coverage:0,recovery:6}}const s=t==="flare",r=t==="titan",o=i.height/175,a=ve(16/i.sprint,.55,1.55),l=90*o**2*(1+.035*i.training),c=Math.max(0,e/l-1),f=1/(1+.53*c),m=Math.min(e,l)*(1+.1*Math.min(1,c)),h=(m/70)**(2/3),d=i.training,_=ve(i.reach/175,.65,1.6);return{kind:t,mass:e,family:"humanoid",height:i.height/100,scale:o,front:.17*o,width:.18*o,punch:i.reach*.005,kick:i.height*.0058,vitality:(m/70)**.59*(1+.012*d)*(r?1.57:s?1.28:1),power:14*h*a**.15*(1+.029*d)*Math.sqrt(f)*(s?2.2:r?1.82:1),speed:3.55*a*f*(s?1.36:r?1.18:1),tempo:(.89+.021*d)*a**.19*_**.21*f**.62*(s?1.33:r?1.2:1),duration:ve((s?.78:r?.92:1)/Math.sqrt(a*f),.65,1.65),evasion:(.115+d*.012+(s?.09:r?.045:0))*a**.45*f,guard:.15+d*.028,coverage:.5+d*.041,recovery:(5.2+d*.43)*f}}function mu(n,t,e,i,s){switch(n.family){case"humanoid":return t.height<.42*n.height||s<.4?"kick":"punch";case"cat":return e>1.1||e>.5&&s<.24?"pounce":s<(n.kind==="jaguar"?.76:.46)?"bite":"swipe";case"canine":return e>1.05&&s<.6?"pounce":"bite";case"bear":return s<.76?"swipe":"bite";case"boar":return e>.55||s<.66?"charge":"bite";case"horn":return"charge";case"mustelid":return s<.66?"bite":"swipe";case"reptile":return"bite";case"fantasy":return i%3===0?"fire":s<.62?"charge":"swipe"}}function pf(n,t,e){return e?{name:"烈阳突击",power:1.38}:n.kind==="manul"?t==="pounce"?{name:"伏地突袭",power:1.08}:{name:t==="bite"?"扑咬":"探爪",power:1}:t==="bite"&&["jaguar","hyena","croc"].includes(n.kind)?{name:"强颚咬合",power:1.22}:t==="swipe"&&n.family==="bear"?{name:"重掌",power:1.13}:t==="charge"&&n.family==="horn"?{name:"顶角冲锋",power:1.04}:t==="charge"&&n.family==="boar"?{name:"獠牙冲撞",power:1.05}:n.kind==="titan"?{name:t==="kick"?"裂地踢":"巨拳",power:1.1}:{name:hc[t].name,power:1}}function Zo(n,t){if(t==="punch")return n.punch;if(t==="kick")return n.kick;if(n.kind==="manul")return n.front+(t==="bite"?.07:.14)*n.scale;const e=t==="fire"?2.65:t==="pounce"||t==="swipe"?.3:.12;return n.front+e*n.scale}function gu(n,t){return n.kind==="manul"?(t==="pounce"?.88:.15)*n.scale:t==="pounce"||t==="charge"?1.65*n.scale:.31}function zl(n){return{x:n,z:0,yaw:n<0?Math.PI/2:-Math.PI/2,hp:100,stamina:100,phase:0,action:"idle"}}function as(n,t){const e=t.x-n.x,i=t.z-n.z,s=Math.hypot(e,i);return{x:e/(s||1),z:i/(s||1),d:s}}function Ea(n,t,e,i,s=0){n.x=t.x+e.x*i-e.z*s,n.z=t.z+e.z*i+e.x*s}function Me(n,t,e){n.action=t,n.phase=ve(e)}function Js(n,t){const e=Math.atan2(t.x-n.x,t.z-n.z);n.yaw+=Math.atan2(Math.sin(e-n.yaw),Math.cos(e-n.yaw))}function _u(n){const t=n.profile;return[n.kind,n.mass,...ie(n.kind)?[t.height,t.reach,t.sprint,t.training]:[]].join("/")}function Ma(n){const t={left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"},e={...n,left:Sc(n.left),right:Sc(n.right),tactics:t},i={left:ca(e.left),right:ca(e.right)},s=_u(e.left)+t.left<=_u(e.right)+t.right?"left":"right",r=nn(s),o=[s,r],a=i.left.front+i.right.front,l=Math.max(3.35,a/2+.65),c={left:zl(-l),right:zl(l)},f=[],m=[],h={left:{hits:0,dodges:0,attacks:0},right:{hits:0,dodges:0,attacks:0}},d=A=>(e.left.kind===e.right.kind?A==="left"?"左侧":"右侧":"")+je(e[A].kind);function _(A,L,T,y=0,b=!1){m.push({t:f.length/kn,kind:A,from:L,text:T,damage:y,...b?{counter:!0}:{}})}function x(){for(const A of o){const L=c[A],T=Math.hypot(L.x,L.z),y=9.55-i[A].front;if(T>y){const b=L.x*(y/T-1),R=L.z*(y/T-1);c.left.x+=b,c.left.z+=R,c.right.x+=b,c.right.z+=R}}f.push({left:{...c.left},right:{...c.right}})}function p(){for(const A of Re){const L=c[A],T=L.action==="idle"?1.65:L.action==="walk"?1.28:L.action==="run"||L.action==="guard"?.35:L.action==="hit"?.6:L.phase>.75?.3:0;L.stamina=Math.min(100,L.stamina+i[A].recovery*T/kn)}x()}for(let A=0;A<=kn;A++)Me(c.left,"idle",A/kn),Me(c.right,"idle",A/kn),x();let u,w=0,M,v="draw";t:for(let A=0;f.length<Mr;A++){const L=Yt=>Xs(e.seed,A,Yt),T=Yt=>{const se=c[Yt].stamina,Ce=t[Yt],Gn=Ce==="pressure"?1.27:Ce==="counter"?.87:1,gn=se<10?.16:.48+.52*Math.min(1,se/55);return i[Yt].tempo*gn*Gn*(u===Yt?.88**w*.66**Math.max(0,w-2):1)},y=T(s),b=M?.side??(L(0)<y/(y+T(r))?s:r),R=nn(b),U=as(c.left,c.right).d-a,I=(Yt,se)=>mu(i[Yt],i[nn(Yt)],U,h[Yt].attacks,L(se)),P=M?.move??I(b,1),O=I(R,10),N=(Yt,se)=>{const Ce=i[Yt],Gn=gu(Ce,se),gn=Math.max(0,U-(Zo(Ce,se)-Ce.front)-Gn);return .6*hc[se].time*Ce.duration+gn/Ce.speed},z=!M&&c[R].stamina>18&&U<1.65&&L(9)<(t[R]==="pressure"?.38:t[R]==="counter"?.07:.19),G=z&&N(R,O)+.095<N(b,P),q=G?R:b,J=nn(q),Y=G?P:O;w=q===u?w+1:1,u=q;const K=c[q],dt=c[J],ht=i[q],$=i[J],W=as(K,dt),it=h[q].attacks++,lt=!M&&t[q]==="pressure"&&K.stamina>15,st=G?O:P,gt=hc[st],Lt=!M&&ht.kind==="flare"&&it%3===0&&K.stamina>=20,F=pf(ht,st,Lt),Dt=st==="pounce"||st==="charge"||Lt,k=Zo(ht,st)+$.front,V=st==="fire"?Math.min(k-.1,W.d):k-Math.min(.11,(k-a)*.38),B=Lt?2.2:st==="fire"?0:gu(ht,st),Q=W.d-ve(W.d,V,V+B),H=t[J]==="counter"&&dt.stamina>12,j=ht.speed+$.speed*(H?.13:.38),vt=!M&&K.stamina<(t[q]==="pressure"?10:18)?.52+L(2)*.32:M?.045:lt?.09+L(2)*.11:.14+L(2)*.25,C=Math.max(vt,Math.abs(Q)/j),E=Math.ceil(C*kn),Z={...K},rt={...dt},ut=ht.speed/j,ot=ht.family==="cat"||ht.family==="canine",At=ve((ot?.54:.28)+(H?.17:0)+Q*.08,.12,.94),xt=(L(3)<.5?-1:1)*(.48+.52*L(8))*Math.min(At,C*Math.min(ht.speed,$.speed)*.54)*(lt||M||st==="charge"?.34:1);for(let Yt=1;Yt<=E;Yt++){if(f.length>=Mr)break t;const se=Yt/E;Ea(K,Z,W,Q*ut*se,xt*os(se)),Ea(dt,rt,W,-Q*(1-ut)*se,-xt*os(se)),M?Me(K,st,M.windupPhase):Me(K,Q>.75?"run":"walk",se),Me(dt,Q>3.25?"run":"walk",se),Js(K,dt),Js(dt,K),p()}if(f.length>=Mr)break;const wt={...K},Ft={...dt},mt=as(K,dt),Et=ve(1-K.stamina/36),kt=gt.time*ht.duration*(Lt?.86:1)*(1+.42*Et),Pt=Math.max(15,Math.round(kt*kn/5)*5),_t=Pt*3/5,It=Math.min(Math.round((M?.windupPhase??0)*Pt),_t-6),X=!!M&&f.length+_t-It-1<=M.deadline;M=void 0;const yt=(X?.44:z?.38:H?1.22:1)*ve(dt.stamina/32,.12,1),St=ve($.evasion+(kt-.76)*.11,.02,.45)*yt,Ut=L(4),Mt=dt.stamina>=9&&Ut<St,ft=!Mt&&$.guard>0&&dt.stamina>=5&&st!=="fire"&&Ut<St+$.guard*yt,Rt=(L(5)<.5?-1:1)*Math.min($.speed*kt*.55,1.15*$.scale),Ht=1-.39*Et;K.stamina=Math.max(0,K.stamina-gt.cost-(Lt?12:lt?1:0)),dt.stamina=Math.max(0,dt.stamina-(Mt?12:ft?7:z?2:0));let ne=!1,Kt=0,Ve=!1;for(let Yt=It+1;Yt<=Pt;Yt++){if(f.length>=Mr)break t;const se=Yt/Pt,Ce=(Yt-It)/(_t-It),Gn=os((Ce-.15)/.85),gn=Mt?os((Ce-.08)/.92):0,Wn=os((se-.6)/.4);if(Ea(K,wt,mt,Math.max(0,mt.d-V)*Gn),Ea(dt,Ft,mt,.18*gn+Kt*Wn,Rt*gn),Me(K,st,se),Mt||ft?Me(dt,Mt?"dodge":"guard",se):z&&Yt<_t?Me(dt,Y,.32*Ce):Me(dt,"idle",se),Js(dt,K),st==="fire"&&Yt===Pt*2/5&&_("fire",q,d(q)+"喷出烈焰"),Yt===_t){const ai=dt.x-K.x,pr=dt.z-K.z,qi=ai*mt.x+pr*mt.z,bo=Math.abs(ai*mt.z-pr*mt.x),ba=$.width+(st==="fire"?.48:st==="swipe"?.37:.17);if(ne=qi>=0&&Math.hypot(qi,bo)<=k+1e-6&&bo<=ba,!ne)h[J].dodges++,_("dodge",J,d(J)+"避开"+F.name);else{const ws=st==="bite"||st==="swipe"||ht.family==="horn"||ht.family==="boar",mr=ht.mass/$.mass,gr=ft?$.coverage*(ws?.51:1)/Math.max(1,Math.sqrt(mr)):0,So=ht.power*F.power*gt.power*Ht*(.86+.28*L(6)),_r=Math.min(dt.hp,Math.max(1,Math.round(So*(1-gr)/$.vitality)));if(dt.hp-=_r,ft?_("block",J,d(J)+"格挡了"+F.name,_r):(h[q].hits++,_("hit",q,d(q)+(X?"反击，":"的")+F.name+"命中",_r,X)),Kt=.36*Math.sqrt(mr),Dt){const Sa=Math.min(9,_t-It),D=f[f.length-Sa],tt=D[J].x-D[q].x,at=D[J].z-D[q].z,ct=Math.max(0,tt*mt.x+at*mt.z-qi)*kn/Sa;Kt+=.32*ct*ht.mass/(ht.mass+$.mass)}Kt=ve(Kt*(1-gr),.09,1.75),Ve=dt.hp===0||!ft&&_r>29&&L(7)<.24,Ve&&_("fall",J,d(J)+(dt.hp===0?"倒地":"失去平衡")),dt.hp||(v=q)}if((!ne||ft)&&!Ve&&dt.stamina>18&&!X){const ws=mu($,ht,0,h[J].attacks,L(11)),mr=Zo($,ws)+ht.front,gr=Math.hypot(ai,pr)+Kt<=mr+.62*$.speed,So=(H?.78:t[J]==="pressure"?.34:.47)+(Dt?.12:0);gr&&L(12)<So&&ws!=="fire"&&(M={side:J,move:ws,deadline:f.length+ap,windupPhase:0})}}ne&&Yt>=_t&&(Ve?Me(dt,"fall",(Yt-_t)/32):ft||Me(dt,"hit",(se-.6)/.4)),M&&Yt>_t+5&&(M.windupPhase=Math.min(.23,(Yt-_t-5)/(kn*hc[M.move].time*$.duration)),Me(dt,M.move,M.windupPhase)),p()}if(Ve){const Yt=Pt-_t;for(let se=Yt+1;se<=(dt.hp===0?32:58);se++){if(f.length>=Mr)break t;Me(K,"idle",se/60),Me(dt,"fall",se<32?se/32:(58-se)/26),p()}}if(v!=="draw")break}_("finish",v==="draw"?s:v,v==="draw"?"双方战平":d(v)+"获胜");for(let A=0;A<=54&&f.length<=Mr;A++){for(const L of[c.left,c.right])Me(L,L.hp===0?"down":"idle",L.hp===0?1:A/54);x()}const{hits:g,dodges:S}=h.left;return{config:e,frames:f,events:m,duration:(f.length-1)/kn,winner:v,hits:g,dodges:S,rightHits:h.right.hits,rightDodges:h.right.dodges}}const cs=60,Yc=cs*60,lp=48,hp=14,wa=4,up=50,Bi={light:9,heavy:21,dodge:16,special:0},mf={human:["punch","直拳","kick","侧踢","kick","回旋重踢"],titan:["punch","巨拳","kick","重踢","kick","裂地踢"],flare:["punch","快拳","kick","烈踢","punch","烈阳突击"],lion:["swipe","挥爪","pounce","飞扑","pounce","狮王猛扑"],tiger:["swipe","虎爪","pounce","伏扑","pounce","猛虎下山"],leopard:["bite","撕咬","pounce","跃扑","pounce","猎影突袭"],jaguar:["swipe","横扫","bite","重咬","bite","锁喉猛咬"],cougar:["swipe","挥爪","pounce","跃击","pounce","翻山扑击"],snow:["swipe","挥爪","pounce","跃击","pounce","雪崩飞扑"],cheetah:["bite","快咬","pounce","追扑","pounce","疾风追击"],manul:["swipe","探爪","bite","扑咬","pounce","雪原伏击"],lynx:["swipe","挥爪","bite","撕咬","pounce","飞身突袭"],bear:["swipe","熊掌","bite","重咬","swipe","震地重掌"],polar:["bite","撕咬","swipe","重掌","swipe","冰原震击"],blackbear:["bite","撕咬","swipe","重掌","swipe","裂木重掌"],wolf:["bite","快咬","pounce","扑袭","pounce","奔狼飞扑"],hyena:["bite","撕咬","pounce","扑袭","bite","碎骨重咬"],jackal:["bite","快咬","pounce","突袭","pounce","疾扑追猎"],wolverine:["swipe","挥爪","bite","重咬","bite","狂怒撕咬"],boar:["bite","突刺","charge","冲撞","charge","獠牙冲锋"],croc:["bite","快咬","charge","突进","bite","巨颚钳击"],muskox:["swipe","横顶","charge","冲撞","charge","摧城冲锋"],ibex:["swipe","角扫","charge","冲撞","charge","破阵角击"],elk:["swipe","角扫","charge","顶撞","charge","鹿角突进"],ember:["swipe","热爪","charge","冲撞","fire","烈焰吐息"]};function qh(n){const[,t,,e,,i]=mf[n];return{light:t,heavy:e,special:i}}const xu=()=>({x:0,z:0,guard:!1}),Mu=(n,t,e)=>({side:n,stat:t,body:zl(e),vx:0,vz:0,pushX:0,pushZ:0,focus:0,combo:0,comboEnd:0,counterUntil:0,dodgeReady:0,guarding:!1,guardStart:-100,parryReady:0,guardImpact:-100,regeneration:0,swings:0}),vr=(n,t)=>{n.focus=Math.min(100,n.focus+t)},Hl=(n,t)=>mf[n.stat.kind][t==="light"?0:t==="heavy"?2:4],vu=(n,t)=>{const e=Hl(n,t);if(e==="fire")return 0;if(n.stat.kind==="manul")return(t==="light"?.22:t==="heavy"?.53:1.26)*n.stat.scale;const i=ve(n.stat.scale,.58,1.6);return((t==="light"?.49:t==="heavy"?1.04:1.63)+(e==="pounce"||e==="charge"?.65:0))*i*ve(n.stat.speed/3.55,.5,1.18)};function uc(n,t){const e=n.crouch?.45:.12;return n.lunge*(1-os((t/n.wind-e)/(1-e)))}function yu(n,t){const e=n.state,i={focus:n.focus,combo:n.combo,counterTime:Math.max(0,n.counterUntil-t)/cs,dodgeCooldown:Math.max(0,n.dodgeReady-t)/cs,stunned:e?.type==="stun",guarding:n.guarding};if(e?.type==="attack"){const s=t-e.start,r=s<e.wind?"windup":s<e.wind+wa?"active":"recover",o=r==="windup"?s/e.wind:r==="active"?(s-e.wind)/wa:(s-e.wind-wa)/(e.end-e.start-e.wind-wa);i.attack={name:e.name,phase:r,progress:ve(o),range:e.range+uc(e,s),width:e.width,special:e.key==="special",heavy:e.key!=="light"}}return i}function gf(n){const t={...n,live:!0,left:Sc(n.left),right:Sc(n.right),tactics:{left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"}},e=ca(t.left),i=ca(t.right),s=e.front+i.front+.01,r=Math.max(4.65,s+2.45),o=Mu("left",e,-r/2),a=Mu("right",i,r/2),l={left:o,right:a},c=b=>e.kind===i.kind?b===o?"左方":"右方":je(b.stat.kind),f={config:t,frames:[],events:[],winner:"draw",duration:0,hits:0,dodges:0,rightHits:0,rightDodges:0},m=(b,R,U,I=0,P=!1)=>{f.events.push({t:h/cs,kind:b,from:R.side,text:U,damage:I,...P?{counter:!0}:{}})};let h=0,d=!1,_=-1;function x(){f.frames.push({left:{...o.body},right:{...a.body},live:{left:yu(o,h),right:yu(a,h)}}),f.duration=h/cs}x();const p=b=>{const R=b.body,U=Math.hypot(R.x,R.z),I=8.15-Math.min(2.8,b.stat.front);U>I&&(R.x*=I/U,R.z*=I/U)};function u(){p(o),p(a);const b=o.body,R=a.body,U=as(b,R),I=s-U.d;if(I<=0)return;const P=i.mass/(i.mass+e.mass),O=U.d?U.x:Math.sin(b.yaw),N=U.d?U.z:Math.cos(b.yaw);b.x-=I*O*P,b.z-=I*N*P,R.x+=I*O*(1-P),R.z+=I*N*(1-P);for(const z of[o,a]){const G=z===o?R:b,q=z.body.x,J=z.body.z;p(z),G.x+=z.body.x-q,G.z+=z.body.z-J}}const w=t.tactics.right,M=w==="pressure",v=w==="counter",g={think:0,guardUntil:0,read:-1,serial:0,ready:M?32:v?57:45,angle:1,until:0,advance:0,strafe:0,key:"heavy"};function S(){const b=a.focus===100?"special":g.key,R=as(a.body,o.body),U=R.d,I=xu();if(a.state)return I;if(g.guardUntil>=h)return I.guard=!0,I;const P=o.state;if(P?.type==="attack"&&P.start!==g.read){const O=h-P.start,N=P.key==="light"&&o.combo>=2,z=Math.round((N?4:8)+Xs(t.seed,o.swings,13)*(N?4:8));if(O>=z&&O<P.wind&&U<=P.range+i.front+uc(P,O)+.14){g.read=P.start;const G=Xs(t.seed,o.swings,14);if(a.body.stamina>12&&G<(N?.82:v?.67:M?.24:.42))return a.dodgeReady<=h&&a.body.stamina>=24&&G<.2?(I.press="dodge",I.z=g.angle,g.ready=h+22):(I.guard=!0,g.guardUntil=h+P.wind-O+4,g.ready=g.guardUntil+2),I}}if(h>=g.think){const O=g.serial++,N=Y=>Xs(t.seed,O,30+Y);g.think=h+7+Math.floor(N(0)*5),h>=g.until&&(g.until=h+34+Math.floor(N(1)*40),g.angle=N(2)<.5?-1:1);const z=a.body.stamina>=Bi[b],G=Zo(i,Hl(a,b))+e.front+vu(a,b)*.8;if(h>=g.ready&&z&&U<=G)return I.press=b,g.key=N(3)<(M?.58:v?.3:.44)?"heavy":"light",I;const q=!z&&U<G+.42,J=g.ready-h>20;g.advance=q?-.49:U>G-.04?M?.92:v?.63:.78:J&&v?-.22:.13,g.strafe=g.angle*(U>G+.6?.11:(M?.12:.26)+N(4)*.2)}return I.x=g.advance,I.z=g.strafe,I}function A(b,R,U,I){if(b.body.stamina<Bi[U]||U==="special"&&b.focus<100||U==="dodge"&&b.dodgeReady>h)return!1;const P=b.stat;if(b.body.stamina-=Bi[U],b.regeneration=h+23,b.guarding=!1,Js(b.body,R.body),U==="dodge"){const st=as(b.body,R.body),gt=Math.hypot(I.x,I.z),Lt=b.body.x*st.z-b.body.z*st.x>=0?1:-1,F=gt>.15?I.x/gt:-.22,Dt=gt>.15?I.z/gt:Lt*.97,k=ve(P.speed*.3,.45,1.48);return b.state={type:"dodge",start:h,end:h+23,dx:k*(st.x*F-st.z*Dt),dz:k*(st.z*F+st.x*Dt)},b.dodgeReady=h+lp,!0}b.swings++;const O=Hl(b,U),N=h<=b.counterUntil,z=U==="heavy"&&b.combo>=2,G=U!=="light",q=U==="special",J=1+.35*ve(1-b.body.stamina/27),Y=P.duration**.6*J*(N?.79:z?.84:1),dt=Math.max(b===a?G?28:18:9,Math.round((b===a?q?43:G?34:23:q?29:G?24:13)*Y)),ht=Math.round((q?27:G?23:16)*ve(Y,.8,1.55)),$=qh(P.kind)[U],W=P.kind==="manul",lt=W?(O==="swipe"?.32:.24)*P.scale:O==="fire"?1.12:(O==="swipe"?.87:O==="pounce"||O==="charge"?.69:.52)*ve(P.scale,.72,1.7)*(q?1.25:1);if(b.state={type:"attack",key:U,action:O,name:$,start:h,wind:dt,end:h+dt+ht,range:Zo(P,O),lunge:vu(b,U),crouch:W&&q,width:lt,counter:N,finisher:z,connected:!1},b.counterUntil=0,q&&(b.focus=0,m("special",b,c(b)+"发动"+$)),b===a){const st=(M?6:v?25:15)+Xs(t.seed,b.swings,50)*12;g.ready=b.state.end+Math.round(st/i.tempo),g.think=b.state.end}return!0}function L(b,R,U){const I=b.body,P=b.stat;b.comboEnd<h&&(b.combo=0),b.state&&h>=b.state.end&&(b.state=void 0),U.press&&(b.buffered={button:U.press,until:h+hp,x:U.x,z:U.z}),b.buffered&&b.buffered.until<h&&(b.buffered=void 0);const O=b.state,N=O?.type==="attack"&&O.connected&&O.key==="light"&&h>=O.start+O.wind+8,z=O?.type==="dodge"&&b.counterUntil>=h&&h>=O.start+13;b.buffered&&(!O||N||z)&&A(b,R,b.buffered.button,b.buffered)&&(b.buffered=void 0);const G=b.state;if(G){const q=h-G.start;if(b.vx*=.7,b.vz*=.7,b.guarding=!1,G.type==="attack"){q<G.wind*.36&&Js(I,R.body);const J=q>0?uc(G,q-1)-uc(G,q):0,Y=Math.max(0,as(I,R.body).d-s);I.x+=Math.sin(I.yaw)*Math.min(Y,J),I.z+=Math.cos(I.yaw)*Math.min(Y,J);const K=q<G.wind?.6*q/G.wind:.6+.4*(q-G.wind)/(G.end-G.start-G.wind);Me(I,G.action,K),G.action==="fire"&&q===Math.round(G.wind*2/3)&&m("fire",b,c(b)+"喷出烈焰")}else if(G.type==="dodge"){const J=os((q+1)/17)-os(q/17);I.x+=G.dx*J,I.z+=G.dz*J,Js(I,R.body),Me(I,"dodge",q/23)}else Me(I,"hit",q/(G.end-G.start))}else{U.guard&&I.stamina>=1?(b.guarding||(b.guardStart=h),b.guarding=!0,I.stamina=Math.max(0,I.stamina-.043),b.regeneration=h+12):(b.guarding=!1,h>=b.regeneration&&(I.stamina=Math.min(100,I.stamina+P.recovery*3.25/cs)));const q=as(I,R.body),J=Math.max(1,Math.hypot(U.x,U.z)),Y=P.speed*(b.guarding?.31:1)*(U.x<0?.75:1)*(.57+.43*ve(I.stamina/35))/J,K=U.x*Y,dt=U.z*Math.min(Y*.84,q.d*1.76),ht=ve(.37/Math.sqrt(P.mass/70),.18,.54);b.vx+=(q.x*K-q.z*dt-b.vx)*ht,b.vz+=(q.z*K+q.x*dt-b.vz)*ht,I.x+=b.vx/cs,I.z+=b.vz/cs;const $=Math.hypot(b.vx,b.vz);b.guarding?Me(I,"guard",h-b.guardImpact<8?.68:ve((h-b.guardStart+2)/12,0,.48)):$>.11?Me(I,$>P.speed*.64?"run":"walk",.45):Me(I,"idle",0)}I.x+=b.pushX,I.z+=b.pushZ,b.pushX*=.81,b.pushZ*=.81}function T(b,R){const U=b.state;if(U?.type!=="attack"||h!==U.start+U.wind)return;const I=b.stat,P=R.stat,O=b.body,N=R.body,z=N.x-O.x,G=N.z-O.z,q=Math.sin(O.yaw),J=Math.cos(O.yaw),Y=z*q+G*J,K=Math.abs(z*J-G*q),dt=Y>=0&&Y<=U.range+P.front&&K<=U.width*.5+P.width,ht=R.state?.type==="dodge"?h-R.state.start:1/0,$=Y>=-.15&&Y<U.range+P.front+1.25&&K<1.8+P.width;if(!dt||ht>=1&&ht<=12){b.combo=0,$&&(ht<=20||K>U.width*.5+P.width)?(R===o?f.dodges++:f.rightDodges++,m("dodge",R,c(R)+"避开"+U.name),ht>=1&&ht<=8?(vr(R,38),R.counterUntil=h+52,m("perfect",R,R===o?"完美闪避 · 可反击":c(R)+"完美闪避")):ht<=20&&(vr(R,18),R.counterUntil=h+29)):m("miss",b,U.name+"落空"+(b===o?" · 再靠近":""));return}const W=U.key==="special",it=U.key==="heavy",lt=pf(I,U.action,I.kind==="flare"&&W),st=I.mass/P.mass,gt=U.key==="light"&&b.combo>=2,Lt=W?1.51:it?1.02:gt?.45:.69,F=I.power*Lt*lt.power*(U.finisher?1.25:1)*(U.counter?1.19:1)*(.91+.18*Xs(t.seed,b.swings,b===o?62:63)),Dt=!ie(I.kind)&&U.action!=="charge",k=R.guarding&&h-R.guardStart<=6&&h>=R.parryReady,V=Math.ceil((W?43:it?28:14)*ve(Math.sqrt(st),.68,1.8)*(k?.46:1)),B=R.guarding&&N.stamina<V,Q=R.guarding&&!B,H=Q?(k?.916:.73)*(Dt&&ie(P.kind)?.62:1)/Math.max(1,st**.28):0,j=Math.min(N.hp,Math.max(1,Math.round(F*(1-H)/P.vitality)));if(N.hp-=j,R.guarding&&(N.stamina=Math.max(0,N.stamina-V),R.regeneration=h+24,R.guardImpact=h,R.parryReady=h+24),Q)b.combo=0,vr(R,k?30:10),vr(b,6),m("block",R,c(R)+"挡下"+U.name,j),R.counterUntil=h+(k?48:20),k&&N.hp>0&&m("perfect",R,R===o?"精准格挡 · 可反击":c(R)+"精准格挡");else{b===o?f.hits++:f.rightHits++,U.connected=!0,b.combo++,b.comboEnd=h+84,R.combo=0,R.counterUntil=0,W||vr(b,it?30:gt?9:25),vr(R,Math.min(20,Math.ceil(j*.63))),m("hit",b,c(b)+(U.counter?"反击 · ":U.finisher?"连招 · ":"的")+U.name+"命中",j,U.counter),B&&m("break",R,c(R)+"破防");const vt=R.state?.type==="attack"&&R.state.key!=="light"&&h-R.state.start>=R.state.wind*.34;if((B||W||!gt&&j>=(vt?24:it?8:11))&&N.hp>0){const E=B?36:W?28:it?20:11;R.guarding=!1,R.state={type:"stun",start:h,end:h+E},Me(N,"hit",0),R===a&&(g.guardUntil=0,g.ready=h+E,g.think=g.ready)}}const pt=ve((W?1.38:it?.78:.22)*Math.sqrt(st)*(1-H),.04,1.72);R.pushX=q*pt*.19,R.pushZ=J*pt*.19,N.hp===0&&(f.winner=b.side,_=h,R.state=void 0,R.guarding=!1,h===Yc?Me(N,"down",1):Me(N,"fall",0),m("fall",R,c(R)+"倒地"))}function y(b){if(!d){if(h++,_<0){const R=S();L(o,a,b),L(a,o,R),u();for(const P of Re){const O=l[P];O.state||Js(O.body,l[nn(P)].body)}const U=Xs(t.seed,h,70)<.5?o:a,I=U===o?a:o;T(U,I),_<0&&T(I,U)}else{const R=f.winner==="left"?o:a,U=R===o?a:o,I=h-_;R.buffered=void 0,L(R,U,xu()),U.body.x+=U.pushX,U.body.z+=U.pushZ,U.pushX*=.81,U.pushZ*=.81,p(U);const P=Math.min(31,Yc-_);Me(U.body,I<P?"fall":"down",I/P)}if(h>=Yc||_>=0&&h-_>=up){const R=f.winner==="right"?a:o;m("finish",R,f.winner==="draw"?"双方战平":c(R)+"获胜"),d=!0}x()}}return{replay:f,step:y,get done(){return d}}}function dp(){const n=[];let t=0,e=0,i=0;function s(r,o){const a=Math.round(o.x*100),l=Math.round(o.z*100),c=Number(o.guard);if(o.press||a!==t||l!==e||i!==c){t=a,e=l,i=c;const f=[r,t,e,i];o.press&&f.push(o.press),n.push(f)}return{x:t/100,z:e/100,guard:!!i,press:o.press}}return{inputs:n,capture:s}}function fp(n,t){const e=gf(structuredClone(n));let i=0,s=0,r=0,o=!1;for(let a=1;a<=3600&&!e.done;a++){const l=t[i];let c;l?.[0]===a&&(s=l[1]/100,r=l[2]/100,o=!!l[3],c=l[4],i++),e.step({x:s,z:r,guard:o,press:c})}return e.replay}const bu=["light","heavy","dodge","guard","special"],Ta={KeyJ:"light",KeyK:"heavy",KeyL:"dodge",KeyI:"guard",KeyU:"special",ShiftLeft:"guard",Space:"dodge"},Su={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down"},Aa=n=>document.getElementById(n);function pp(n,t,e){const i=new Set,s=new Map,r=Aa("stick"),o=Aa("thumb");let a=null,l=0,c=0,f=0,m=0,h,d=!1;const _=g=>[...s.values()].includes(g)||[...i].some(S=>Ta[S]===g);function x(){for(const T of bu)Aa(T).classList.toggle("held",_(T));const g=[...i].map(T=>Su[T]),S=l+Number(g.includes("right"))-Number(g.includes("left")),A=c+Number(g.includes("down"))-Number(g.includes("up")),L=Math.max(1,Math.hypot(S,A));f=S/L,m=A/L,r.classList.toggle("held",a!==null||!!f||!!m),o.style.transform="translate("+(-50+f*72)+"%,"+(-50+m*72)+"%)"}function p(g){if(g==="guard"){d=!0;return}e(g)||(h=g)}function u(g){if(g.pointerId!==a)return;const S=r.getBoundingClientRect(),A=(g.clientX-S.left-S.width/2)/(.345*S.width),L=(g.clientY-S.top-S.height/2)/(.345*S.height),T=Math.hypot(A,L),y=Math.max(0,Math.min(1,(T-.11)/.89))/(T||1);l=A*y,c=L*y,x()}function w(g){a===g.pointerId&&(l=c=0,a=null),s.delete(g.pointerId),x()}for(const g of[...bu,"stick"]){const S=Aa(g);S.oncontextmenu=A=>A.preventDefault(),S.onpointerdown=A=>{!n()||A.button!==0||(A.preventDefault(),!(g==="stick"&&a!==null)&&(S.setPointerCapture(A.pointerId),g==="stick"?(a=A.pointerId,u(A)):(s.set(A.pointerId,g),p(g),x())))},S.onpointerup=S.onpointercancel=S.onlostpointercapture=w,g!=="stick"&&(S.onclick=A=>{A.detail===0&&n()&&p(g)})}r.onpointermove=u,document.addEventListener("keydown",g=>{if(!(!n()||g.altKey||g.metaKey||g.ctrlKey)){if(g.code==="Escape"||g.code==="KeyP"){g.preventDefault(),g.repeat||t();return}(Ta[g.code]||Su[g.code])&&(g.preventDefault(),!(g.repeat||i.has(g.code))&&(i.add(g.code),Ta[g.code]&&p(Ta[g.code]),x()))}}),document.addEventListener("keyup",g=>{i.delete(g.code)&&x()});function M(){i.clear(),s.clear(),a=null,l=c=0,h=void 0,d=!1,x()}function v(){const g={x:f,z:m,guard:_("guard")||d,press:h};return h=void 0,d=!1,g}return{reset:M,read:v}}const Qs=n=>n==="left"?"左方":"右方",dc=n=>String(Math.round(n*10)/10),vi=n=>"./faces/"+n+".png",Oi=n=>document.getElementById(n),Ra=n=>Oi(n),ci=n=>Oi(n),Ie=n=>'<i data-icon="'+n+'"></i>';function zc(n){n.style.setProperty("--amount",100*(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))+"%")}const pn={get(n,t){try{return JSON.parse(sessionStorage.getItem("arena.v2."+n)||"null")??t}catch{return t}},put(n,t){try{sessionStorage.setItem("arena.v2."+n,JSON.stringify(t))}catch{}}},Qr=pn.get("profiles",{left:{},right:{}}),_f=Object.keys(oi).filter(n=>n!=="ember"),Eu=["human","flare","titan","ember",..._f],wu=[{name:"全部",includes:n=>!0},{name:"猛兽",includes:n=>!ie(n)&&!bc(n)},{name:"人形",includes:ie},{name:"幻想",includes:bc}],Xr=n=>Oc(n.kind),mp=n=>ie(n.kind)?n.profile.height+" cm":"肩高 "+dc(Bc(n.kind,n.mass).shoulder)+" cm",gp=(n,t)=>n.kind==="human"&&t==="left"?"我的分身":je(n.kind);function Xo(n,t){n.mass=Math.max(Xr(n),Math.min(500,Math.round(t*10)/10)),n.profile.weight=n.mass}function xf(n,t,e){Qr[n][t]={...e},pn.put("profiles",Qr)}function _p(){const n={left:Hn("human"),right:Hn("lion"),seed:42};try{const t=JSON.parse(sessionStorage.getItem("arena.v1.match")??"null");t&&Object.hasOwn(oi,t.species)&&Number.isFinite(t.human?.weight)&&(n.left=Hn("human",t.human),n.right=Hn(t.species),Xo(n.right,t.mass),n.seed=t.seed,Qr.left.human||xf("left","human",n.left.profile))}catch{}return pn.get("match",n)}function xp(n,{render:t,edit:e,show:i,icons:s,flash:r}){function o(c,f){n[c].kind!==f&&(n[c]=Hn(f,ie(f)?Qr[c][f]:void 0)),l()}function a(c){const f=n[c],m=x=>`<button type="button" class="candidate" data-kind="${x}" data-category="${bc(x)?"fantasy":ie(x)?"people":"animals"}" aria-pressed="${f.kind===x}" aria-label="${je(x)}，${pu(x)}，${aa(x)} 公斤">
      <img src="${vi(x)}" alt=""><strong>${je(x)}</strong><small>${pu(x)}</small>
    </button>`,h=(x,p)=>`<section class="rosterGroup"><h3>${x}</h3><div class="rosterGrid">${p.map(m).join("")}</div></section>`;i("选择"+Qs(c)+"角色",`<div class="catalog">
      <div class="filters">${wu.map(({name:x,includes:p},u)=>'<button data-filter="'+u+'" aria-pressed="'+(u===0)+'">'+x+" "+Eu.filter(p).length+"</button>").join("")}</div>
      <div class="scrollList">
        ${h("人类与原创幻想角色",["human","flare","titan","ember"])}
        ${h("现实猛兽",_f)}
      </div></div>`);const d=Oi("dialog"),_=[...d.querySelectorAll(".candidate")];for(const x of _)x.onclick=()=>{const p=x.dataset.kind;d.close(),o(c,p),ie(p)&&r("点击场上姓名牌，编辑身体数据")};for(const x of d.querySelectorAll("[data-filter]"))x.onclick=()=>{const p=Number(x.dataset.filter);d.querySelectorAll("[data-filter]").forEach(u=>u.setAttribute("aria-pressed",String(u===x))),_.forEach(u=>u.hidden=!wu[p].includes(u.dataset.kind)),d.querySelectorAll(".rosterGroup").forEach(u=>{u.hidden=!u.querySelector(".candidate:not([hidden])");const w=u.querySelector("h3");u===d.querySelector(".rosterGroup")&&(w.textContent=["人类与原创幻想角色","","人形角色","原创幻想角色"][p])}),d.querySelector(".scrollList").scrollTop=0}}function l(c){let f=!1;for(const m of Re){const h=n[m],d=m==="left",_=gp(h,m),x=Ra("mass-"+m),p=Ra("scale-"+m),u=mp(h)+" · "+dc(h.mass)+" kg";Oi(d?"mySize":"theirSize").textContent=u;const w=ci(d?"myself":"opponent");w.title=ie(h.kind)?"编辑身体数据":"更换角色",w.setAttribute("aria-label",Qs(m)+_+"，"+u+"，"+w.title),Oi("card-name-"+m).textContent=je(h.kind);const M=Oi("face-"+m);M.dataset.kind!==h.kind&&(Oi(d?"me":"name").innerHTML=_+Ie(ie(h.kind)?"pencil":"layout-grid"),M.src=vi(h.kind),M.dataset.kind=h.kind,f=!0),Oi("pick-"+m).setAttribute("aria-label",Qs(m)+"更换角色，当前为"+_),c!==m&&(x.value=dc(h.mass)),x.classList.toggle("decimal",x.value.length>3),x.min=p.min=String(Xr(h)),p.value=String(h.mass),zc(p),p.setAttribute("aria-valuetext",h.mass+" 千克"),ci("minus-"+m).disabled=h.mass<=Xr(h),ci("plus-"+m).disabled=h.mass>=500}f&&s(),t(),pn.put("match",n)}for(const c of Re){const f=Qs(c);Oi(c+"-panel").innerHTML=`<button id="pick-${c}" class="change">
      <img id="face-${c}" alt=""><span><strong id="card-name-${c}"></strong><small>${Ie("layout-grid")}换角色</small></span>
    </button>
    <div class="weightControl">
      <div class="stepper"><button id="minus-${c}" aria-label="${f}减少一公斤">${Ie("minus")}</button><label class="readout"><input id="mass-${c}" aria-label="${f}体重（公斤）" type="number" inputmode="decimal" min="5" max="500" step=".1"><span>kg</span></label><button id="plus-${c}" aria-label="${f}增加一公斤">${Ie("plus")}</button></div>
      <input type="range" class="massRange" id="scale-${c}" min="5" max="500" step="1" aria-label="滑动调整${f}体重">
    </div>`,ci("pick-"+c).onclick=()=>a(c),ci(c==="left"?"myself":"opponent").onclick=()=>ie(n[c].kind)?e(c):a(c);const m=Ra("mass-"+c),h=Ra("scale-"+c),d=(_,x=!1)=>{Xo(n[c],_),l(x?c:void 0)};h.oninput=()=>d(h.valueAsNumber),m.oninput=()=>{const _=m.valueAsNumber;_>=Xr(n[c])&&_<=500&&d(_,!0)},m.onblur=m.onchange=()=>d(Number.isFinite(m.valueAsNumber)?m.valueAsNumber:n[c].mass),m.onfocus=()=>m.select(),m.onkeydown=_=>{_.key==="Enter"&&m.blur()};for(const[_,x]of[["minus",-1],["plus",1]]){const p=ci(_+"-"+c);let u=0,w=!1;const M=()=>clearTimeout(u);p.onpointerdown=v=>{if(v.button!==0)return;w=!1,p.setPointerCapture(v.pointerId);const g=()=>{p.disabled||(w=!0,d(n[c].mass+x),u=window.setTimeout(g,90))};u=window.setTimeout(g,410)},p.onpointerup=p.onpointercancel=p.onlostpointercapture=M,p.onclick=v=>{(!w||v.detail===0)&&d(n[c].mass+x),w=!1},p.oncontextmenu=v=>v.preventDefault()}}return ci("equal").onclick=()=>{const c=Math.max(n.left.mass,Xr(n.right));for(const f of Re)Xo(n[f],c);l(),r("双方均为 "+dc(c)+" kg")},ci("reset").onclick=()=>{for(const c of Re){const f=n[c].kind;Xo(n[c],ie(f)&&Qr[c][f]?.weight||aa(f))}l()},ci("random").onclick=()=>{for(const c of Re){const f=Xr(n[c]);Xo(n[c],f+Math.floor(Math.random()*(501-f)))}l()},ci("shuffle").onclick=()=>{const c=Eu.slice();for(const f of Re){const[m]=c.splice(Math.floor(Math.random()*c.length),1);n[f]=Hn(m,ie(m)?Qr[f][m]:void 0)}l()},l}const Mp={crowd:[1.9,4.55,1.19],roar:[6.7,2.65,.48],step:[11.64,.66,.11],impact:[11.02,.57,.52],bell:[13.38,2.57,2.25],swish:[.115,.62,2.38],punch:[1.436,.54,1.36],slam:[3.165,.79,1.46],guard:[5.065,.52,1.05],cheer:[5.785,2.83,.55]};class vp{enabled=!0;ctx;buffers=[];loading;crowd;playing=new Set;async unlock(){if(!(!this.enabled||!window.AudioContext))try{const t=this.ctx??=new AudioContext;await t.resume(),this.loading??=Promise.all(["arena","impacts"].map(async(e,i)=>{if(this.buffers[i])return;const s=await fetch("./"+e+".wav");this.buffers[i]=await t.decodeAudioData(await s.arrayBuffer())})).then(()=>{}),await this.loading}catch{this.loading=void 0}}toggle(t){this.enabled=t,t?this.unlock():(this.stop(),this.ctx?.suspend())}play(t,e=1,i=1,s=0){const r=this.buffers[["swish","punch","slam","guard","cheer"].includes(t)?1:0];if(!this.enabled||!this.ctx||!r)return;const o=this.ctx,a=o.createBufferSource(),l=o.createGain(),c=o.createStereoPanner(),[f,m,h]=Mp[t];a.buffer=r,a.playbackRate.value=e;const d=h*i;l.gain.value=d,c.pan.value=Math.max(-1,Math.min(1,s)),a.connect(l).connect(c).connect(o.destination),this.playing.add(a),a.onended=()=>this.playing.delete(a),t==="crowd"?(this.crowd?.stop(),a.loop=!0,a.loopStart=f,a.loopEnd=f+m,this.crowd=a,a.start(0,f)):(l.gain.setValueAtTime(0,o.currentTime),l.gain.linearRampToValueAtTime(d,o.currentTime+.004),l.gain.setValueAtTime(d,o.currentTime+m/e*.71),l.gain.linearRampToValueAtTime(0,o.currentTime+m/e),a.start(0,f,m))}stop(){for(const t of this.playing)t.stop();this.playing.clear(),this.crowd=void 0}}const me=new vp,Ze=n=>document.getElementById(n),Ti=(n,t)=>{const e=Ze(n);e.textContent!==t&&(e.textContent=t)},Vl={guard:"I",light:"J",heavy:"K",dodge:"L",special:"U"},yp={light:'<path d="M2 6h3V4h3V3h4v1h3v3h2v6h-2v2h-2v3H6v-3H4v-2H2z"/><path fill="#ea8235" d="M4 7h2V5h2v4h1V4h2v5h1V5h2v5h-4v2H5v-2H4z"/><path fill="#fff6bc" d="M5 5h2v2H5zm4-1h2v2H9zm3 1h2v2h-2z"/><path fill="#ffbd5f" d="M10 11h5v2h-2v1H9v2H7v-3h3z"/>',heavy:'<path d="M3 3h2v2h3V2h2v5h2V4h3V2h3v3h-2v3h-3v2h5v2h-4v2h2v3h-3v-2h-2v3H9v-4H7v2H5v2H2v-3h2v-2h2v-2H1V9h4V7H3z"/><path fill="#ff873b" d="M5 5h2v2h3v2h2v3h-2v2H7v-2H5V9h1z"/><path fill="#fff7b7" d="M8 7h2v2h2v2h-2v2H8v-2H6V9h2z"/>',guard:'<path d="M2 4h3V3h3V2h4v1h3v1h3v7h-1v2h-2v2h-2v2h-2v1H9v-1H7v-2H5v-2H3v-2H2z"/><path fill="#4074a8" d="M4 6h3V5h2V4h2v1h2v1h3v5h-2v2h-2v2h-2v1H9v-2H7v-2H5v-2H4z"/><path fill="#86dffe" d="M4 6h3V5h2V4h1v10H8v-2H6v-2H4z"/><path fill="#fff" d="M6 6h3v2H6z"/>',dodge:'<path d="M10 2h8v4h-2v3h-2v2h-2v2h-2v2H8v2H1v-2h2v-2h3v-2h2V8h2zM1 4h7v2H1zM3 8h4v2H3zM1 11h3v1H1zM12 15h3v-2h2v-2h2v3h-2v2h-2v1h-3z"/><path fill="#44c9c3" d="M11 4h5v2h-2v3h-2V7h-1zM8 11h4v2h-2v1H8z"/>',special:'<path d="M10 1h7v2h-2v2h-2v2h-2v1h6v2h-2v2h-2v2h-2v2H9v2H6v-3h1v-3H3v-2h2V8h1V6h2V4h2z"/><path fill="#ffb83b" d="M11 3h3v1h-2v2h-2v3h4v1h-2v2h-2v2H8v-3H6v-1h2V8h1V6h2z"/>'},Ys=n=>'<svg viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true" fill="currentColor">'+yp[n]+"</svg>",Gl={light:"轻击",heavy:"重击",guard:"格挡",dodge:"闪避",special:"绝招"},Ca=n=>`<button id="${n}" class="skill" aria-label="${Gl[n]}" aria-keyshortcuts="${Vl[n]}"><kbd>${Vl[n]}</kbd>${Ys(n)}<strong>${Gl[n]}</strong>${n==="dodge"?'<span id="cooldown"></span>':""}</button>`;function bp(n,t){const e=Ze("handpad");e.innerHTML=`
    <button class="tool" id="livePause" aria-label="暂停与操作说明"><i data-icon="pause"></i></button>
    <div id="countdown"><strong id="countNum"></strong><span id="controlLabel"></span></div>
    <div id="warning" hidden><strong id="dangerText"></strong><i></i></div>
    <div id="chain" hidden></div>
    <div id="stickZone"><div id="stick" role="group" aria-label="移动摇杆">
      <i></i><i></i><i></i><i></i><div id="thumb"></div></div>
      <div class="stickCaption"><span class="touchHint">拖动移动</span><span class="desktopHint">W A S D　移动</span></div>
    </div>
    <div id="handKeys">
      <button id="special" class="skill" aria-label="绝招" aria-keyshortcuts="U"><kbd>U</kbd>${Ys("special")}<strong id="specialName"></strong><small id="focusNum"></small><i id="focusMeter"></i></button>
      ${Ca("dodge")}${Ca("heavy")}${Ca("guard")}${Ca("light")}
    </div>`;let i=0,s=0,r=0,o=!1;const a=d=>{Ti("comment",d),i=performance.now()+660};let l;const c=pp(n,t,d=>{if(!l?.live||d==="guard")return!1;const _=l.live.left;return d==="special"&&_.focus<100?(a("命中或精准防御，积满能量释放绝招"),!0):d==="dodge"&&_.dodgeCooldown>.21?(a("闪避恢复中"),!0):(d!=="special"&&l.left.stamina<Bi[d]&&a("体力不足，后退喘息"),!1)});function f(d,_){l=d.frames[0],i=0,m=!1,o=_;const x=ca(d.config.left);s=x.front,r=x.width,Ze("warning").hidden=Ze("chain").hidden=!0,Ze("countdown").hidden=!1;const p=d.config.left.kind,u=qh(p);for(const w of["light","heavy","special"])Ze(w).title=Gl[w]+" · "+u[w]+" ("+Vl[w]+")";Ti("specialName",u.special),Ti("controlLabel","你控制左方 · "+je(p)),c.reset()}let m=!1;function h(d,_,x){if(l=_,!_.live)return;const{left:p,right:u}=_.live,w=x>1?"2":x>0?"1":"";Ze("countdown").hidden=!w,Ti("countNum",w);const M=p.focus>=100;!m&&M&&me.play("bell",1.95,.61),m=M,Ze("special").classList.toggle("ready",M),Ze("special").setAttribute("aria-disabled",String(!M)),Ti("focusNum",M?"释放":Math.floor(p.focus)+"%"),Ze("focusMeter").style.setProperty("--charge",p.focus+"%");for(const U of["light","heavy","dodge"]){const I=_.left.stamina<Bi[U];Ze(U).classList.toggle("spent",I||U==="dodge"&&p.dodgeCooldown>0)}Ze("guard").classList.toggle("braced",p.guarding),Ti("cooldown",p.dodgeCooldown>0?p.dodgeCooldown.toFixed(1):"");const v=u.attack,g=Ze("warning"),S=_.left.hp===0||_.right.hp===0;g.hidden=v?.phase!=="windup"||!!w||S;let A=!1;if(!g.hidden&&v){const U=_.left.x-_.right.x,I=_.left.z-_.right.z,P=Math.sin(_.right.yaw),O=Math.cos(_.right.yaw),N=U*P+I*O,z=Math.abs(U*O-I*P);A=N>=0&&N<=v.range+s+.15&&z<=v.width*.5+r+.06,g.classList.toggle("danger",A);const G=p.guarding?"格挡中":p.dodgeCooldown>.12||_.left.stamina<Bi.dodge?"快格挡":"快闪避";Ti("dangerText",v.name+" · "+(A?G:"蓄力")),g.style.setProperty("--wind",v.progress*100+"%")}const L=d.events.at(-1),T=Ze("chain"),y=L?.kind==="perfect"&&L.from==="left"&&d.duration-L.t<.76;T.hidden=!y&&p.combo<2,T.hidden||Ti("chain",y?"完美防御":p.combo+" 连击");const b=p.combo>=2&&_.left.stamina>=Bi.heavy&&!p.attack?.heavy,R=p.counterTime>0&&!p.stunned;if(Ze("light").classList.toggle("opportunity",R&&!b&&_.left.stamina>=Bi.light&&!S),Ze("heavy").classList.toggle("opportunity",b&&!S),performance.now()>i){const U=L&&d.duration-L.t<.85?L.text:"";let I="";o&&!S&&(A?I=p.guarding?"挡下后松手，按轻击反击":"看红条，在命中前闪避或格挡":M?I="能量已满，靠近后点回旋重踢":_.left.stamina<Bi.dodge?I="向左后退，松开格挡恢复体力":b?I="连击成功！现在接重击":R?I="出现破绽！用轻击反击":p.combo===1?I="再命中一次轻击，准备接重击":!U&&!p.attack&&(I="向右靠近，连续轻击")),Ti("comment",w?"向右靠近 · 按住格挡":I||U||(p.guarding?"格挡中":p.stunned?"失去平衡":p.attack?.name??(d.duration<2.25&&!A?"轻击连打，接重击收招":"")))}}return Ze("livePause").onclick=t,{begin:f,draw:h,controls:c}}function Mf(n){const t=qh(n);return`<div class="howto">
    <p>你控制左方。右移靠近，左移后退，上下绕到侧面。<span class="desktopHint">用 WASD 移动，P 暂停。</span></p>
    <div>${Ys("light")}<b>轻击 J</b><span>${t.light}起手，连续命中两次。</span></div>
    <div>${Ys("heavy")}<b>重击 K</b><span>${t.heavy}收招，接在连击后更强。</span></div>
    <div>${Ys("guard")}<b>格挡 I</b><span>按住减伤，体力耗尽会破防。</span></div>
    <div>${Ys("dodge")}<b>闪避 L</b><span>红条快满时闪开，再反击。</span></div>
    <div>${Ys("special")}<b>绝招 U</b><span>命中或精准防御，蓄满释放${t.special}。</span></div>
    </div>`}const Tu=["二连击","精准防御","释放绝招"];function vf(n=[]){const t=pn.get("drills",[]),e=Tu.map((i,s)=>!!(t[s]||n[s]));return n.length&&pn.put("drills",e),'<div class="drills" aria-label="本次会话的训练目标">'+Tu.map((i,s)=>'<span class="'+(e[s]?"achieved":"")+'">'+(e[s]?"★":"☆")+" "+i+"</span>").join("")+"</div>"}function Sp(n,t){let e=0;for(const s of n.frames)e=Math.max(e,s.live?.left.combo??0);const i=s=>n.events.filter(r=>r.from==="left"&&r.kind===s).length;return'<div class="report"><span>最高连击 <b>'+e+"</b></span><span>精准防御 <b>"+i("perfect")+"</b></span><span>绝招 <b>"+i("special")+"</b></span></div>"+(t?vf([e>=2,i("perfect")>0,i("special")>0]):"")}const Vn={adaptive:{name:"应变",icon:"compass",tip:"随距离和体力调整出手节奏。"},pressure:{name:"猛攻",icon:"flame",tip:"更主动地抢攻，连打会加快体力消耗。"},counter:{name:"反击",icon:"shield",tip:"等待破绽，闪开攻击后更容易反击。"}},ds={sunset:{name:"落日沙场",icon:"sunset"},moon:{name:"月夜星城",icon:"moon"},snow:{name:"雪山古堡",icon:"snowflake"}},fc=Object.keys(ds),Ep=Object.keys(Vn),yi=(n,t)=>n.tactics?.[t]??"adaptive",Wl=[{name:"徒手试炼",hero:"human",stages:[["wolf",40,"pressure"],["boar",41,"adaptive"],["lion",34,"counter"]]},{name:"猛兽之王",hero:"tiger",stages:[["hyena",185,"pressure"],["lion",220,"counter"],["bear",220,"adaptive"]]},{name:"传说之战",hero:"flare",stages:[["polar",130,"counter"],["ember",173,"pressure"],["titan",110,"adaptive"]]}];function Au({league:n,stage:t,tactic:e},i){const s=Wl[n],[r,o,a]=s.stages[t],l=Hn(s.hero),c=Hn(r);return c.mass=c.profile.weight=o,{left:l,right:c,seed:i,tactics:{left:e,right:a},venue:fc[t]}}const pc=()=>crypto.getRandomValues(new Uint32Array(1))[0];function wp(n){const t=n.events.filter(s=>s.kind==="hit"||s.kind==="block"||s.kind==="dodge");if(!n.config.live)return t.slice(-3);const e=t.slice(-1),i=s=>{e.length<3&&!e.some(r=>Math.abs(s.t-r.t)<.2)&&e.push(s)};for(const s of n.events.slice().reverse())s.from==="left"&&(s.kind==="perfect"||s.kind==="special"||s.counter)&&i(s);for(const s of t.reverse())i(s);return e.sort((s,r)=>s.t-r.t)}async function Tp(n,t,e){if(ie(n.right.kind))return;const i=structuredClone(n);let s=performance.now();async function r(m,h,d){i.right.mass=i.right.profile.weight=m;let _=0,x=0;for(let p=0;p<h;p++){if(!t())return;i.seed=d+p;const u=Ma(i);u.winner==="left"&&_++,u.winner==="draw"&&x++,performance.now()-s>11&&(await new Promise(w=>requestAnimationFrame(()=>w())),s=performance.now())}return{wins:_,draws:x,rate:(_+x/2)/h}}let o=Oc(n.right.kind),a=500,l=o,c=1/0;for(let m=0;m<10&&o<=a;m++){const h=Math.round((o+a)/2),d=await r(h,48,5177);if(!d)return;const _=Math.abs(d.rate-.5);(_<c||_===c&&(d.rate>.5?h>l:h<l))&&(c=_,l=h),d.rate>.5?o=h+1:a=h-1,e((m+1)*9)}const f=await r(l,120,8643);if(f&&t())return{kg:l,...f}}const An=n=>document.getElementById(n),Ai=n=>An(n),qo=()=>An("dialog"),Ru=(n,t)=>`<div class="planSet" data-side="${n}">${Ep.map(e=>`<button data-plan="${e}" aria-pressed="${e===t}">${Ie(Vn[e].icon)}${Vn[e].name}</button>`).join("")}</div><p class="tip" id="tip-${n}">${Vn[t].tip}</p>`;function Cu(n){qo().querySelectorAll("[data-plan]").forEach(t=>t.onclick=()=>{const e=t.parentElement,i=e.dataset.side,s=t.dataset.plan;e.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",String(t===r))),An("tip-"+i).textContent=Vn[s].tip,n(i,s)})}function Ap(n,t,e,i,s){const r=pn.get("wins",[0,0,0]);let o;function a(){const d=n.venue??"sunset";An("venue").innerHTML=Ie(ds[d].icon)+ds[d].name+Ie("chevron-right"),An("venue").setAttribute("aria-label",ds[d].name+"，切换场地"),An("planDot").hidden=Re.every(_=>yi(n,_)==="adaptive"),i()}function l(){n.venue=fc[(fc.indexOf(n.venue??"sunset")+1)%fc.length],a(),e()}function c(){const d=structuredClone(n),_=d.tactics={left:yi(n,"left"),right:yi(n,"right")},x=w=>`<h3 class="planTitle"><img src="${vi(n[w].kind)}" alt="">${Qs(w)} · ${je(n[w].kind)}<small>${n[w].mass} kg</small></h3>${Ru(w,_[w])}`;t("对战战术",'<p class="notes">亲自上场时，你控制左方，右方按选定战术行动。均势试算以自动对决为准。</p>'+Re.map(x).join("")+(ie(n.right.kind)?'<p class="notes">把右方换成猛兽，即可试算双方实力接近时的体重。</p>':`<button id="balance" class="ghost">${Ie("scale")}寻找均势体重</button><p id="estimate" class="notes">固定左方体重和双方战术，通过多场模拟试算右方体重。</p>`)+'<button class="primary" id="savePlan">应用战术</button>');let p=0;const u=()=>{p++,d.right.mass=n.right.mass,An("balance")&&(Ai("balance").disabled=!1,An("estimate").textContent="战术已调整，可重新试算。",An("savePlan").textContent="应用战术")};Cu((w,M)=>{_[w]=M,u()}),An("balance")&&(Ai("balance").onclick=async()=>{const w=++p,M=An("estimate"),v=()=>p===w&&qo().open&&M===An("estimate");Ai("balance").disabled=!0,M.textContent="正在模拟对决…";const g=await Tp(d,v,y=>{v()&&(M.textContent="正在模拟对决… "+y+"%")});if(!g||!v())return;const{kg:S,wins:A,draws:L,rate:T}=g;d.right.mass=S,M.textContent=`右方 ${S} kg，另测 120 场，左胜 ${A}、右胜 ${120-A-L}、平局 ${L}。${Math.abs(T-.5)>.15?"在可选范围内仍有明显差距。":"仅供游戏内比较。"}`,An("savePlan").textContent="应用战术和体重"}),Ai("savePlan").onclick=()=>{n.tactics=_,n.right.mass=n.right.profile.weight=d.right.mass,qo().close(),a(),e()}}function f(){t("三关挑战赛",'<p class="notes">选择一条路线，用固定阵容连续闯三关。战胜对手即可解锁下一关，失利后可换战术重试。</p>'+Wl.map((d,_)=>`<button class="series" data-league="${_}"><img src="${vi(d.hero)}" alt=""><span><strong>${d.name}</strong><small>${je(d.hero)}出战 · ${r[_]===3?"已通关":r[_]+" / 3"}</small></span><span class="rivals">${d.stages.map(([x],p)=>`<img class="${p<r[_]?"won":""}" src="${vi(x)}" alt="${je(x)}">`).join("")}</span>${Ie("chevron-right")}</button>`).join("")+'<p class="notes">闯关进度保留在本次会话中，自由对决的配置会保留。</p>'),qo().querySelectorAll(".series").forEach(d=>d.onclick=()=>{const _=Number(d.dataset.league);m({league:_,stage:Math.min(r[_],2),tactic:yi(n,"left")})})}function m(d){const{league:_,stage:x,tactic:p}=d,u=Wl[_],w=Au(d,pc()),M=v=>`<span><img src="${vi(w[v].kind)}" alt=""><b>${je(w[v].kind)}</b><small>${w[v].mass} kg</small></span>`;t(u.name,`<div class="planSet stages">${u.stages.map((v,g)=>`<button data-stage="${g}" aria-pressed="${g===x}" ${g>r[_]?"disabled":""}>${g<r[_]?"✓ ":""}第 ${g+1} 关</button>`).join("")}</div>
      <div class="duelCard">${M("left")}<b>VS</b>${M("right")}</div>
      <p class="arenaName">${ds[w.venue].name} · 对手战术「${Vn[w.tactics.right].name}」</p>
      <h3 class="planTitle">自动对决战术</h3>${Ru("left",p)}
      <div class="trialActions"><button class="primary" id="trialPlay">${Ie("gamepad-2")}亲自上场</button><button class="ghost" id="trialStart">自动挑战</button></div><button id="backSeries">返回挑战列表</button>`),Cu((v,g)=>d.tactic=g),qo().querySelectorAll("[data-stage]").forEach(v=>v.onclick=()=>m({...d,stage:Number(v.dataset.stage)})),Ai("backSeries").onclick=f;for(const v of["trialPlay","trialStart"])Ai(v).onclick=()=>{o={...d};const g=Au(d,w.seed);v==="trialPlay"&&(g.live=!0),s(g)}}function h(d){if(!o)return;const{league:_,stage:x}=o,p=d.winner==="left";return p&&(r[_]=Math.max(r[_],x+1),pn.put("wins",r)),{title:p?x===2?"挑战赛通关":"第 "+(x+1)+" 关获胜":d.winner==="draw"?"本关战平":"挑战未通过",next:p?x===2?"返回挑战列表":"挑战下一关":d.config.live?"再次备战":"调整战术再战",action:()=>{p&&x===2?f():m({...o,stage:p?x+1:x})}}}return Ai("venue").onclick=l,Ai("challenge").onclick=f,Ai("strategy").onclick=c,a(),{finished:h,clear:()=>{o=void 0},get entry(){return o}}}const jc=n=>document.getElementById(n),Pu=(n,t,e)=>Math.max(t,Math.min(e,n));function Rp(n,t){const e=jc("bout"),i=jc("comment"),s=d=>jc("impact-"+d),r=n.config.live===!0,o=Array.from(document.querySelectorAll("#bars>div")),a=t?"挑战赛 · 第 "+(t.stage+1)+" 关":ds[n.config.venue??"sunset"].name;e.textContent=a;for(const d of Re)s(d).hidden=!0;const l=n.events.find(d=>d.kind==="finish");let c="";const f=n.events.flatMap(d=>{const _=d.kind==="hit"?d.from:nn(d.from),x=n.frames[Math.min(n.frames.length-1,Math.round(d.t*60))][_],p=["kick","punch","pounce","swipe","charge"].includes(x.action);return(d.kind==="hit"||d.kind==="block"||d.kind==="dodge")&&p?[{t:d.t-.24,side:_}]:[]});function m(d,_){if(r&&!l){const x=n.frames.at(-1),p=Re.find(w=>x.live?.[w].attack?.phase==="windup"),u=p?x.live?.[p].attack?.name+p:"";p&&u!==c&&me.play("swish",x.live?.[p].attack?.heavy?.83:1.4,.76,p==="left"?-.27:.27),c=u}for(const x of f)x.t>d&&x.t<=_&&me.play("swish",1.22-Math.min(.47,n.config[x.side].mass/540),.65,x.side==="left"?-.26:.26);for(const x of n.events)if(x.t>d&&x.t<=_){if(x.kind==="hit"||x.kind==="block"){const p=x.kind==="block"?nn(x.from):x.from,u=n.config[p],w=ie(u.kind)?1.11:Math.max(.71,1.22-Math.sqrt(u.mass)/44),M=x.kind==="block"?"guard":x.damage>29?"slam":"punch";me.play(M,w,x.kind==="block"?.6:Math.min(1.12,.57+x.damage/57),p==="left"?.28:-.28),(x.counter||x.damage>31)&&me.play("impact",w*.8,.47)}x.kind==="perfect"&&me.play("bell",2.1,.67),x.kind==="special"&&me.play("roar",1.54,.59),x.kind==="break"&&me.play("guard",.69,1.12),x.kind==="fire"&&me.play("roar",1.52,.55),x.kind==="fall"&&me.play("cheer",1,.82),x.kind==="dodge"&&me.play("swish",1.44,.85)}for(const x of n.events)x.kind==="fall"&&x.t+.4>d&&x.t+.4<=_&&me.play("slam",.74,.79)}function h(d,_,x,p){const u=r?_.left.hp<=0||_.right.hp<=0:!!l&&d>l.t-.04&&n.winner!=="draw",w=d<1.16&&(!r||x);e.hidden=!(w||u),e.hidden||(e.dataset.ending=String(u),e.textContent=u?"决胜一击":x?"对战回放":a);const M=n.events.filter(g=>g.t<=d&&d-g.t<1.15).at(-1),v=w?(r?"亲自上场":Vn[yi(n.config,"left")].name)+"  VS  "+Vn[yi(n.config,"right")].name:M?.text??"";(!r||x)&&i.textContent!==v&&(i.textContent=v);for(let g=0;g<2;g++){const S=Re[g],A=s(S);let L;for(let I=n.events.length-1;I>=0;I--){const P=n.events[I];if(d-P.t>.71)break;if(!(P.t>d||!["hit","block","dodge","perfect","break"].includes(P.kind))&&(P.kind==="hit"?nn(P.from):P.from)===S){L=P;break}}if(o[g].classList.toggle("tired",_[S].stamina<22),o[g].classList.toggle("hurt",!!L&&L.damage>0&&d-L.t<.24),A.hidden=!L,!L)continue;const[T,y]=p(S),b=(d-L.t)/.71,R=L.kind==="perfect"?"perfect":L.kind==="break"?"break":L.kind==="dodge"?"evade":L.kind==="block"?"block":L.counter?"counter":L.damage>26?"critical":"hit";A.dataset.type=R;const U=R==="perfect"?"精准！":R==="break"?"破防！":R==="evade"?"闪避":(R==="block"?"格挡 ":R==="counter"?"反击 ":R==="critical"?"重击 ":"")+"−"+L.damage;A.textContent!==U&&(A.textContent=U),A.style.left=Pu(T,56,innerWidth-56)+"px",A.style.top=Pu(y-8-30*b,innerHeight<490?81:113,innerHeight*.7)+"px",A.style.opacity=String(Math.min(1,3.6*(1-b))),A.style.transform="translate(-50%,-100%) scale("+(1+.21*Math.sin(Math.min(1,b*3)*Math.PI))+")"}}return{draw:h,play:m}}const yf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const bf=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=bf(s);i.appendChild(r)}),i},Cp=(n,t={})=>{const i={...yf,...t};return bf(["svg",i,n])};const Pp=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Dp=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",Lp=n=>n.flatMap(Dp).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),Up=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),Du=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=Up(s),o=e[r];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=Pp(n),l={...yf,"data-lucide":s,...i,...a},c=Lp(["lucide",`lucide-${s}`,a,i]);c&&Object.assign(l,{class:c});const f=Cp(o,l);return n.parentNode?.replaceChild(f,n)};const Ip=[["path",{d:"m9 18 6-6-6-6"}]];const Lu=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const Np=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const Fp=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];const kp=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];const Uu=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const Op=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Bp=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const zp=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];const Hp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];const Vp=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const Iu=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];const Gp=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Wp=[["path",{d:"M5 12h14"}]];const Xp=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const qp=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const $p=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Nu=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];const Yp=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const jp=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const Zp=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Fu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Kp=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]];const Jp=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Qp=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const t0=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const e0=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const n0=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const i0=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];const s0=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];const r0=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];const o0=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];const a0=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const ku=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const c0=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];const l0=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const h0=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(r=>Du(r,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const r=i.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(o=>Du(o,{nameAttr:"icon-name",icons:n,attrs:e})))}};const $h="180",to={ROTATE:0,DOLLY:1,PAN:2},jr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},u0=0,Ou=1,d0=2,Yh=1,f0=2,Ni=3,Ms=0,yn=1,ti=2,ms=0,ir=1,la=2,Bu=3,zu=4,p0=5,js=100,m0=101,g0=102,_0=103,x0=104,M0=200,v0=201,y0=202,b0=203,Xl=204,ql=205,S0=206,E0=207,w0=208,T0=209,A0=210,R0=211,C0=212,P0=213,D0=214,$l=0,Yl=1,jl=2,ho=3,Zl=4,Kl=5,Jl=6,Ql=7,jh=0,L0=1,U0=2,gs=0,I0=1,N0=2,F0=3,k0=4,O0=5,B0=6,z0=7,Sf=300,uo=301,fo=302,th=303,eh=304,Hc=306,nh=1e3,tr=1001,ih=1002,fn=1003,H0=1004,$o=1005,ii=1006,Zc=1007,er=1008,Ei=1009,Ef=1010,wf=1011,ha=1012,Zh=1013,ar=1014,bi=1015,va=1016,Kh=1017,Jh=1018,ua=1020,Tf=35902,Af=35899,Rf=1021,Cf=1022,si=1023,da=1026,fa=1027,Qh=1028,tu=1029,Pf=1030,eu=1031,nu=1033,mc=33776,gc=33777,_c=33778,xc=33779,sh=35840,rh=35841,oh=35842,ah=35843,ch=36196,lh=37492,hh=37496,uh=37808,dh=37809,fh=37810,ph=37811,mh=37812,gh=37813,_h=37814,xh=37815,Mh=37816,vh=37817,yh=37818,bh=37819,Sh=37820,Eh=37821,wh=36492,Th=36494,Ah=36495,Rh=36283,Ch=36284,Ph=36285,Dh=36286,V0=3200,G0=3201,Df=0,W0=1,ls="",un="srgb",po="srgb-linear",Ec="linear",de="srgb",yr=7680,Hu=519,X0=512,q0=513,$0=514,Lf=515,Y0=516,j0=517,Z0=518,K0=519,Lh=35044,wc=35048,Vu="300 es",Si=2e3,Tc=2001;class hr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gu=1234567;const Ko=Math.PI/180,pa=180/Math.PI;function Vi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function iu(n,t){return(n%t+t)%t}function J0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Q0(n,t,e){return n!==t?(e-n)/(t-n):0}function Jo(n,t,e){return(1-e)*n+e*t}function tm(n,t,e,i){return Jo(n,t,1-Math.exp(-e*i))}function em(n,t=1){return t-Math.abs(iu(n,t*2)-t)}function nm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function im(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rm(n,t){return n+Math.random()*(t-n)}function om(n){return n*(.5-Math.random())}function am(n){n!==void 0&&(Gu=n);let t=Gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cm(n){return n*Ko}function lm(n){return n*pa}function hm(n){return(n&n-1)===0&&n!==0}function um(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fm(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),f=o((t+i)/2),m=r((t-i)/2),h=o((t-i)/2),d=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":n.set(a*f,l*m,l*h,a*c);break;case"YZY":n.set(l*h,a*f,l*m,a*c);break;case"ZXZ":n.set(l*m,l*h,a*f,a*c);break;case"XZX":n.set(a*f,l*_,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*_,a*c);break;case"ZYZ":n.set(l*_,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Se={DEG2RAD:Ko,RAD2DEG:pa,generateUUID:Vi,clamp:te,euclideanModulo:iu,mapLinear:J0,inverseLerp:Q0,lerp:Jo,damp:tm,pingpong:em,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:cm,radToDeg:lm,isPowerOfTwo:hm,ceilPowerOfTwo:um,floorPowerOfTwo:dm,setQuaternionFromProperEuler:fm,normalize:ce,denormalize:ei};class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],m=i[s+3];const h=r[o+0],d=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=_,t[e+3]=x;return}if(m!==x||l!==h||c!==d||f!==_){let p=1-a;const u=l*h+c*d+f*_+m*x,w=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const g=Math.sqrt(M),S=Math.atan2(g,u*w);p=Math.sin(p*S)/g,a=Math.sin(a*S)/g}const v=a*w;if(l=l*p+h*v,c=c*p+d*v,f=f*p+_*v,m=m*p+x*v,p===1-a){const g=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=g,c*=g,f*=g,m*=g}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],m=r[o],h=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+f*m+l*d-c*h,t[e+1]=l*_+f*h+c*m-a*d,t[e+2]=c*_+f*d+a*h-l*m,t[e+3]=f*_-a*m-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),m=a(r/2),h=l(i/2),d=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*f*m+c*d*_,this._y=c*d*m-h*f*_,this._z=c*f*_+h*d*m,this._w=c*f*m-h*d*_;break;case"YXZ":this._x=h*f*m+c*d*_,this._y=c*d*m-h*f*_,this._z=c*f*_-h*d*m,this._w=c*f*m+h*d*_;break;case"ZXY":this._x=h*f*m-c*d*_,this._y=c*d*m+h*f*_,this._z=c*f*_+h*d*m,this._w=c*f*m-h*d*_;break;case"ZYX":this._x=h*f*m-c*d*_,this._y=c*d*m+h*f*_,this._z=c*f*_-h*d*m,this._w=c*f*m+h*d*_;break;case"YZX":this._x=h*f*m+c*d*_,this._y=c*d*m+h*f*_,this._z=c*f*_-h*d*m,this._w=c*f*m-h*d*_;break;case"XZY":this._x=h*f*m-c*d*_,this._y=c*d*m-h*f*_,this._z=c*f*_+h*d*m,this._w=c*f*m+h*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],m=e[10],h=i+a+m;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>m){const d=2*Math.sqrt(1+i-a-m);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>m){const d=2*Math.sqrt(1+a-i-m);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+m-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),m=Math.sin((1-e)*f)/c,h=Math.sin(e*f)/c;return this._w=o*m+this._w*h,this._x=i*m+this._x*h,this._y=s*m+this._y*h,this._z=r*m+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(t=0,e=0,i=0){nt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),m=2*(r*i-o*e);return this.x=e+l*c+o*m-a*f,this.y=i+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kc=new nt,Wu=new cr;class jt{constructor(t,e,i,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],m=i[7],h=i[2],d=i[5],_=i[8],x=s[0],p=s[3],u=s[6],w=s[1],M=s[4],v=s[7],g=s[2],S=s[5],A=s[8];return r[0]=o*x+a*w+l*g,r[3]=o*p+a*M+l*S,r[6]=o*u+a*v+l*A,r[1]=c*x+f*w+m*g,r[4]=c*p+f*M+m*S,r[7]=c*u+f*v+m*A,r[2]=h*x+d*w+_*g,r[5]=h*p+d*M+_*S,r[8]=h*u+d*v+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=f*o-a*c,h=a*l-f*r,d=c*r-o*l,_=e*m+i*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=m*x,t[1]=(s*c-f*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jc=new jt;function Uf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ac(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pm(){const n=Ac("canvas");return n.style.display="block",n}const Xu={};function ma(n){n in Xu||(Xu[n]=!0,console.warn(n))}function mm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const qu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){const n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Ec:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ma("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ma("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:t,whitePoint:i,transfer:Ec,toXYZ:qu,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:i,transfer:de,toXYZ:qu,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}const oe=gm();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let br;class _m{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{br===void 0&&(br=Ac("canvas")),br.width=t.width,br.height=t.height;const s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ac("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xm=0;class su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qc(s[o].image)):r.push(Qc(s[o]))}else r=Qc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_m.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mm=0;const tl=new nt;class Xe extends hr{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,i=tr,s=tr,r=ii,o=er,a=si,l=Ei,c=Xe.DEFAULT_ANISOTROPY,f=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Vi(),this.name="",this.source=new su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nh:t.x=t.x-Math.floor(t.x);break;case tr:t.x=t.x<0?0:1;break;case ih:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nh:t.y=t.y-Math.floor(t.y);break;case tr:t.y=t.y<0?0:1;break;case ih:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Sf;Xe.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,i=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],f=l[4],m=l[8],h=l[1],d=l[5],_=l[9],x=l[2],p=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(m-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(d+1)/2,g=(u+1)/2,S=(f+h)/4,A=(m+x)/4,L=(_+p)/4;return M>v&&M>g?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=A/i):v>g?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=L/s):g<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(g),i=A/r,s=L/r),this.set(i,s,r,e),this}let w=Math.sqrt((p-_)*(p-_)+(m-x)*(m-x)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(p-_)/w,this.y=(m-x)/w,this.z=(h-f)/w,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vm extends hr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Xe(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new su(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lr extends vm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class If extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ym extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Es{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wo),Da.subVectors(this.max,wo),Sr.subVectors(t.a,wo),Er.subVectors(t.b,wo),wr.subVectors(t.c,wo),$i.subVectors(Er,Sr),Yi.subVectors(wr,Er),As.subVectors(Sr,wr);let e=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-As.z,As.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,As.z,0,-As.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-As.y,As.x,0];return!el(e,Sr,Er,wr,Da)||(e=[1,0,0,0,1,0,0,0,1],!el(e,Sr,Er,wr,Da))?!1:(La.crossVectors($i,Yi),e=[La.x,La.y,La.z],el(e,Sr,Er,wr,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ri=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Xn=new nt,Pa=new Es,Sr=new nt,Er=new nt,wr=new nt,$i=new nt,Yi=new nt,As=new nt,wo=new nt,Da=new nt,La=new nt,Rs=new nt;function el(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Rs.fromArray(n,r);const a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),f=i.dot(Rs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const bm=new Es,To=new nt,nl=new nt;class vo{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):bm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);const e=To.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(nl)),this.expandByPoint(To.copy(t.center).sub(nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ci=new nt,il=new nt,Ua=new nt,ji=new nt,sl=new nt,Ia=new nt,rl=new nt;class ru{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){il.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(il);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ua),a=ji.dot(this.direction),l=-ji.dot(Ua),c=ji.lengthSq(),f=Math.abs(1-o*o);let m,h,d,_;if(f>0)if(m=o*l-a,h=o*a-l,_=r*f,m>=0)if(h>=-_)if(h<=_){const x=1/f;m*=x,h*=x,d=m*(m+o*h+2*a)+h*(o*m+h+2*l)+c}else h=r,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*l)+c;else h<=-_?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+h*(h+2*l)+c):h<=_?(m=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+h*(h+2*l)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),d=-m*m+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(il).addScaledVector(Ua,h),d}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);const i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-h.z)*m,l=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,l=(t.min.z-h.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,s,r){sl.subVectors(e,t),Ia.subVectors(i,t),rl.crossVectors(sl,Ia);let o=this.direction.dot(rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,t);const l=a*this.direction.dot(Ia.crossVectors(ji,Ia));if(l<0)return null;const c=a*this.direction.dot(sl.cross(ji));if(c<0||l+c>o)return null;const f=-a*ji.dot(rl);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,r,o,a,l,c,f,m,h,d,_,x,p){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,m,h,d,_,x,p)}set(t,e,i,s,r,o,a,l,c,f,m,h,d,_,x,p){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=m,u[14]=h,u[3]=d,u[7]=_,u[11]=x,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){const h=o*f,d=o*m,_=a*f,x=a*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=d+_*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=_+d*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*f,d=l*m,_=c*f,x=c*m;e[0]=h+x*a,e[4]=_*a-d,e[8]=o*c,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=d*a-_,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*f,d=l*m,_=c*f,x=c*m;e[0]=h-x*a,e[4]=-o*m,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*f,d=o*m,_=a*f,x=a*m;e[0]=l*f,e[4]=_*c-d,e[8]=h*c+x,e[1]=l*m,e[5]=x*c+h,e[9]=d*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,d=o*c,_=a*l,x=a*c;e[0]=l*f,e[4]=x-h*m,e[8]=_*m+d,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*m+_,e[10]=h-x*m}else if(t.order==="XZY"){const h=o*l,d=o*c,_=a*l,x=a*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=h*m+x,e[5]=o*f,e[9]=d*m-_,e[2]=_*m-d,e[6]=a*f,e[10]=x*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sm,t,Em)}lookAt(t,e,i){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Zi.crossVectors(i,En),Zi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Zi.crossVectors(i,En)),Zi.normalize(),Na.crossVectors(En,Zi),s[0]=Zi.x,s[4]=Na.x,s[8]=En.x,s[1]=Zi.y,s[5]=Na.y,s[9]=En.y,s[2]=Zi.z,s[6]=Na.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],m=i[5],h=i[9],d=i[13],_=i[2],x=i[6],p=i[10],u=i[14],w=i[3],M=i[7],v=i[11],g=i[15],S=s[0],A=s[4],L=s[8],T=s[12],y=s[1],b=s[5],R=s[9],U=s[13],I=s[2],P=s[6],O=s[10],N=s[14],z=s[3],G=s[7],q=s[11],J=s[15];return r[0]=o*S+a*y+l*I+c*z,r[4]=o*A+a*b+l*P+c*G,r[8]=o*L+a*R+l*O+c*q,r[12]=o*T+a*U+l*N+c*J,r[1]=f*S+m*y+h*I+d*z,r[5]=f*A+m*b+h*P+d*G,r[9]=f*L+m*R+h*O+d*q,r[13]=f*T+m*U+h*N+d*J,r[2]=_*S+x*y+p*I+u*z,r[6]=_*A+x*b+p*P+u*G,r[10]=_*L+x*R+p*O+u*q,r[14]=_*T+x*U+p*N+u*J,r[3]=w*S+M*y+v*I+g*z,r[7]=w*A+M*b+v*P+g*G,r[11]=w*L+M*R+v*O+g*q,r[15]=w*T+M*U+v*N+g*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],m=t[6],h=t[10],d=t[14],_=t[3],x=t[7],p=t[11],u=t[15];return _*(+r*l*m-s*c*m-r*a*h+i*c*h+s*a*d-i*l*d)+x*(+e*l*d-e*c*h+r*o*h-s*o*d+s*c*f-r*l*f)+p*(+e*c*m-e*a*d-r*o*m+i*o*d+r*a*f-i*c*f)+u*(-s*a*f-e*l*m+e*a*h+s*o*m-i*o*h+i*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=t[9],h=t[10],d=t[11],_=t[12],x=t[13],p=t[14],u=t[15],w=m*p*c-x*h*c+x*l*d-a*p*d-m*l*u+a*h*u,M=_*h*c-f*p*c-_*l*d+o*p*d+f*l*u-o*h*u,v=f*x*c-_*m*c+_*a*d-o*x*d-f*a*u+o*m*u,g=_*m*l-f*x*l-_*a*h+o*x*h+f*a*p-o*m*p,S=e*w+i*M+s*v+r*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=w*A,t[1]=(x*h*r-m*p*r-x*s*d+i*p*d+m*s*u-i*h*u)*A,t[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*u+i*l*u)*A,t[3]=(m*l*r-a*h*r-m*s*c+i*h*c+a*s*d-i*l*d)*A,t[4]=M*A,t[5]=(f*p*r-_*h*r+_*s*d-e*p*d-f*s*u+e*h*u)*A,t[6]=(_*l*r-o*p*r-_*s*c+e*p*c+o*s*u-e*l*u)*A,t[7]=(o*h*r-f*l*r+f*s*c-e*h*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(_*m*r-f*x*r-_*i*d+e*x*d+f*i*u-e*m*u)*A,t[10]=(o*x*r-_*a*r+_*i*c-e*x*c-o*i*u+e*a*u)*A,t[11]=(f*a*r-o*m*r-f*i*c+e*m*c+o*i*d-e*a*d)*A,t[12]=g*A,t[13]=(f*x*s-_*m*s+_*i*h-e*x*h-f*i*p+e*m*p)*A,t[14]=(_*a*s-o*x*s-_*i*l+e*x*l+o*i*p-e*a*p)*A,t[15]=(o*m*s-f*a*s+f*i*l-e*m*l-o*i*h+e*a*h)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,m=a+a,h=r*c,d=r*f,_=r*m,x=o*f,p=o*m,u=a*m,w=l*c,M=l*f,v=l*m,g=i.x,S=i.y,A=i.z;return s[0]=(1-(x+u))*g,s[1]=(d+v)*g,s[2]=(_-M)*g,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(h+u))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(_+M)*A,s[9]=(p-w)*A,s[10]=(1-(h+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Tr.set(s[0],s[1],s[2]).length();const o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);const c=1/r,f=1/o,m=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=f,qn.elements[5]*=f,qn.elements[6]*=f,qn.elements[8]*=m,qn.elements[9]*=m,qn.elements[10]*=m,e.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Si,l=!1){const c=this.elements,f=2*r/(e-t),m=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s);let _,x;if(l)_=r/(o-r),x=o*r/(o-r);else if(a===Si)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Tc)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si,l=!1){const c=this.elements,f=2/(e-t),m=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s);let _,x;if(l)_=1/(o-r),x=o/(o-r);else if(a===Si)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===Tc)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Tr=new nt,qn=new _e,Sm=new nt(0,0,0),Em=new nt(1,1,1),Zi=new nt,Na=new nt,En=new nt,Yu=new _e,ju=new cr;class wi{constructor(t=0,e=0,i=0,s=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class Nf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wm=0;const Zu=new nt,Ar=new cr,Pi=new _e,Fa=new nt,Ao=new nt,Tm=new nt,Am=new cr,Ku=new nt(1,0,0),Ju=new nt(0,1,0),Qu=new nt(0,0,1),td={type:"added"},Rm={type:"removed"},Rr={type:"childadded",child:null},ol={type:"childremoved",child:null};class Fe extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new nt,e=new wi,i=new cr,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis(Ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis(Ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fa.copy(t):Fa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ao,Fa,this.up):Pi.lookAt(Fa,Ao,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Pi),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rm),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),m=o(t.shapes),h=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new nt(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new nt,Di=new nt,al=new nt,Li=new nt,Cr=new nt,Pr=new nt,ed=new nt,cl=new nt,ll=new nt,hl=new nt,ul=new Ne,dl=new Ne,fl=new Ne;class Bn{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Di.subVectors(i,e),al.subVectors(t,e);const o=$n.dot($n),a=$n.dot(Di),l=$n.dot(al),c=Di.dot(Di),f=Di.dot(al),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;const h=1/m,d=(c*l-a*f)*h,_=(o*f-a*l)*h;return r.set(1-d-_,_,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,i),fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ul,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(fl,r.z),o}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Di.subVectors(t,e),$n.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),$n.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Cr.subVectors(s,i),Pr.subVectors(r,i),cl.subVectors(t,i);const l=Cr.dot(cl),c=Pr.dot(cl);if(l<=0&&c<=0)return e.copy(i);ll.subVectors(t,s);const f=Cr.dot(ll),m=Pr.dot(ll);if(f>=0&&m<=f)return e.copy(s);const h=l*m-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(Cr,o);hl.subVectors(t,r);const d=Cr.dot(hl),_=Pr.dot(hl);if(_>=0&&d<=_)return e.copy(r);const x=d*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Pr,a);const p=f*_-d*m;if(p<=0&&m-f>=0&&d-_>=0)return ed.subVectors(r,s),a=(m-f)/(m-f+(d-_)),e.copy(s).addScaledVector(ed,a);const u=1/(p+x+h);return o=x*u,a=h*u,e.copy(i).addScaledVector(Cr,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ka={h:0,s:0,l:0};function pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=iu(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pl(o,r,t+1/3),this.g=pl(o,r,t),this.b=pl(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){const i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return oe.workingToColorSpace(tn.copy(this),t),Math.round(te(tn.r*255,0,255))*65536+Math.round(te(tn.g*255,0,255))*256+Math.round(te(tn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(tn.copy(this),e);const i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=un){oe.workingToColorSpace(tn.copy(this),t);const e=tn.r,i=tn.g,s=tn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(ka);const i=Jo(Ki.h,ka.h,e),s=Jo(Ki.s,ka.s,e),r=Jo(Ki.l,ka.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Xt;Xt.NAMES=Ff;let Cm=0;class ur extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=ir,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(i.blending=this.blending),this.side!==Ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==ql&&(i.blendDst=this.blendDst),this.blendEquation!==js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class dr extends ur{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new nt,Oa=new Gt;let Pm=0;class sn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}}class kf extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Of extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Je extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Dm=0;const In=new _e,ml=new Fe,Dr=new nt,wn=new Es,Ro=new Es,Ye=new nt;class mn extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uf(t)?Of:kf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(wn.min,Ro.min),wn.expandByPoint(Ye),Ye.addVectors(wn.max,Ro.max),wn.expandByPoint(Ye)):(wn.expandByPoint(Ro.min),wn.expandByPoint(Ro.max))}wn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ye.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),Ye.add(Dr)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new nt,l[L]=new nt;const c=new nt,f=new nt,m=new nt,h=new Gt,d=new Gt,_=new Gt,x=new nt,p=new nt;function u(L,T,y){c.fromBufferAttribute(i,L),f.fromBufferAttribute(i,T),m.fromBufferAttribute(i,y),h.fromBufferAttribute(r,L),d.fromBufferAttribute(r,T),_.fromBufferAttribute(r,y),f.sub(c),m.sub(c),d.sub(h),_.sub(h);const b=1/(d.x*_.y-_.x*d.y);isFinite(b)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(m,-d.y).multiplyScalar(b),p.copy(m).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(b),a[L].add(x),a[T].add(x),a[y].add(x),l[L].add(p),l[T].add(p),l[y].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,T=w.length;L<T;++L){const y=w[L],b=y.start,R=y.count;for(let U=b,I=b+R;U<I;U+=3)u(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new nt,v=new nt,g=new nt,S=new nt;function A(L){g.fromBufferAttribute(s,L),S.copy(g);const T=a[L];M.copy(T),M.sub(g.multiplyScalar(g.dot(T))).normalize(),v.crossVectors(S,T);const b=v.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,b)}for(let L=0,T=w.length;L<T;++L){const y=w[L],b=y.start,R=y.count;for(let U=b,I=b+R;U<I;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,c=new nt,f=new nt,m=new nt;if(t)for(let h=0,d=t.count;h<d;h+=3){const _=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(f),l.add(f),c.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){const c=a.array,f=a.itemSize,m=a.normalized,h=new c.constructor(l.length*f);let d=0,_=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let u=0;u<f;u++)h[_++]=c[d++]}return new sn(h,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new mn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){const h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let m=0,h=c.length;m<h;m++){const d=c[m];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const r=t.morphAttributes;for(const c in r){const f=[],m=r[c];for(let h=0,d=m.length;h<d;h++)f.push(m[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nd=new _e,Cs=new ru,Ba=new vo,id=new nt,za=new nt,Ha=new nt,Va=new nt,gl=new nt,Ga=new nt,sd=new nt,Wa=new nt;class He extends Fe{constructor(t=new mn,e=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=a[l],m=r[l];f!==0&&(gl.fromBufferAttribute(m,t),o?Ga.addScaledVector(gl,f):Ga.addScaledVector(gl.sub(e),f))}e.add(Ga)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Ba.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Ba,id)===null||Cs.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=h.length;_<x;_++){const p=h[_],u=o[p.materialIndex],w=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=w,g=M;v<g;v+=3){const S=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);s=Xa(this,u,t,i,c,f,m,S,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=_,u=x;p<u;p+=3){const w=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=Xa(this,o,t,i,c,f,m,w,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=h.length;_<x;_++){const p=h[_],u=o[p.materialIndex],w=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=w,g=M;v<g;v+=3){const S=v,A=v+1,L=v+2;s=Xa(this,u,t,i,c,f,m,S,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=_,u=x;p<u;p+=3){const w=p,M=p+1,v=p+2;s=Xa(this,o,t,i,c,f,m,w,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Lm(n,t,e,i,s,r,o,a){let l;if(t.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ms,a),l===null)return null;Wa.copy(a),Wa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Wa);return c<e.near||c>e.far?null:{distance:c,point:Wa.clone(),object:n}}function Xa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,za),n.getVertexPosition(l,Ha),n.getVertexPosition(c,Va);const f=Lm(n,t,e,i,za,Ha,Va,sd);if(f){const m=new nt;Bn.getBarycoord(sd,za,Ha,Va,m),s&&(f.uv=Bn.getInterpolatedAttribute(s,a,l,c,m,new Gt)),r&&(f.uv1=Bn.getInterpolatedAttribute(r,a,l,c,m,new Gt)),o&&(f.normal=Bn.getInterpolatedAttribute(o,a,l,c,m,new nt),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new nt,materialIndex:0};Bn.getNormal(za,Ha,Va,h.normal),f.face=h,f.barycoord=m}return f}class fr extends mn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],f=[],m=[];let h=0,d=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(m,2));function _(x,p,u,w,M,v,g,S,A,L,T){const y=v/A,b=g/L,R=v/2,U=g/2,I=S/2,P=A+1,O=L+1;let N=0,z=0;const G=new nt;for(let q=0;q<O;q++){const J=q*b-U;for(let Y=0;Y<P;Y++){const K=Y*y-R;G[x]=K*w,G[p]=J*M,G[u]=I,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[u]=S>0?1:-1,f.push(G.x,G.y,G.z),m.push(Y/A),m.push(1-q/L),N+=1}}for(let q=0;q<L;q++)for(let J=0;J<A;J++){const Y=h+J+P*q,K=h+J+P*(q+1),dt=h+(J+1)+P*(q+1),ht=h+(J+1)+P*q;l.push(Y,K,ht),l.push(K,dt,ht),z+=6}a.addGroup(d,z,T),d+=z,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function mo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function cn(n){const t={};for(let e=0;e<n.length;e++){const i=mo(n[e]);for(const s in i)t[s]=i[s]}return t}function Um(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Im={clone:mo,merge:cn};var Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vs extends ur{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mo(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class zf extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new nt,rd=new Gt,od=new Gt;class On extends zf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,rd,od),e.subVectors(od,rd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Lr=-90,Ur=1;class km extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(Lr,Ur,t,e);s.layers=this.layers,this.add(s);const r=new On(Lr,Ur,t,e);r.layers=this.layers,this.add(r);const o=new On(Lr,Ur,t,e);o.layers=this.layers,this.add(o);const a=new On(Lr,Ur,t,e);a.layers=this.layers,this.add(a);const l=new On(Lr,Ur,t,e);l.layers=this.layers,this.add(l);const c=new On(Lr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,f]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(m,h,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Hf extends Xe{constructor(t=[],e=uo,i,s,r,o,a,l,c,f){super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Om extends lr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Hf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new vs({name:"CubemapFromEquirect",uniforms:mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:ms});r.uniforms.tEquirect.value=e;const o=new He(s,r),a=e.minFilter;return e.minFilter===er&&(e.minFilter=ii),new km(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ri extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bm={type:"move"};class _l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,i),u=this._getHandJoint(c,x);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=f.position.distanceTo(m.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Rc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new Rc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zm extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new nt;class Cc{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Cc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vf extends ur{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ir;const Co=new nt,Nr=new nt,Fr=new nt,kr=new Gt,Po=new Gt,Gf=new _e,qa=new nt,Do=new nt,$a=new nt,ad=new Gt,xl=new Gt,cd=new Gt;class Uh extends Fe{constructor(t=new Vf){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new mn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hm(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Cc(i,3,0,!1)),Ir.setAttribute("uv",new Cc(i,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new Gt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Fr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Ya(qa.set(-.5,-.5,0),Fr,o,Nr,s,r),Ya(Do.set(.5,-.5,0),Fr,o,Nr,s,r),Ya($a.set(.5,.5,0),Fr,o,Nr,s,r),ad.set(0,0),xl.set(1,0),cd.set(1,1);let a=t.ray.intersectTriangle(qa,Do,$a,!1,Co);if(a===null&&(Ya(Do.set(-.5,.5,0),Fr,o,Nr,s,r),xl.set(0,1),a=t.ray.intersectTriangle(qa,$a,Do,!1,Co),a===null))return;const l=t.ray.origin.distanceTo(Co);l<t.near||l>t.far||e.push({distance:l,point:Co.clone(),uv:Bn.getInterpolation(Co,qa,Do,$a,ad,xl,cd,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ya(n,t,e,i,s,r){kr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Po.x=r*kr.x-s*kr.y,Po.y=s*kr.x+r*kr.y):Po.copy(kr),n.copy(t),n.x+=Po.x,n.y+=Po.y,n.applyMatrix4(Gf)}class ou extends Xe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=fn,f=fn,m,h){super(null,o,a,l,c,f,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ld extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Or=new _e,hd=new _e,ja=[],ud=new Es,Vm=new _e,Lo=new He,Uo=new vo;class Pc extends He{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ld(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),ud.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(ud)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Or),Uo.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),hd.multiplyMatrices(i,Or),Lo.matrixWorld=hd,Lo.raycast(t,ja);for(let o=0,a=ja.length;o<a;o++){const l=ja[o];l.instanceId=r,l.object=this,e.push(l)}ja.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ld(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ou(new Float32Array(s*this.count),s,this.count,Qh,bi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ml=new nt,Gm=new nt,Wm=new jt;class rs{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ml.subVectors(i,e).cross(Gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ml),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Wm.getNormalMatrix(t),s=this.coplanarPoint(Ml).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new vo,Xm=new Gt(.5,.5),Za=new nt;class au{constructor(t=new rs,e=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],m=r[5],h=r[6],d=r[7],_=r[8],x=r[9],p=r[10],u=r[11],w=r[12],M=r[13],v=r[14],g=r[15];if(s[0].setComponents(c-o,d-f,u-_,g-w).normalize(),s[1].setComponents(c+o,d+f,u+_,g+w).normalize(),s[2].setComponents(c+a,d+m,u+x,g+M).normalize(),s[3].setComponents(c-a,d-m,u-x,g-M).normalize(),i)s[4].setComponents(l,h,p,v).normalize(),s[5].setComponents(c-l,d-h,u-p,g-v).normalize();else if(s[4].setComponents(c-l,d-h,u-p,g-v).normalize(),e===Si)s[5].setComponents(c+l,d+h,u+p,g+v).normalize();else if(e===Tc)s[5].setComponents(l,h,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);const e=Xm.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wf extends ur{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dd=new _e,Ih=new ru,Ka=new vo,Ja=new nt;class Xf extends Fe{constructor(t=new mn,e=new Wf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;dd.copy(s).invert(),Ih.copy(t.ray).applyMatrix4(dd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let _=h,x=d;_<x;_++){const p=c.getX(_);Ja.fromBufferAttribute(m,p),fd(Ja,p,l,s,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let _=h,x=d;_<x;_++)Ja.fromBufferAttribute(m,_),fd(Ja,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fd(n,t,e,i,s,r,o){const a=Ih.distanceSqToPoint(n);if(a<e){const l=new nt;Ih.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class qm extends Xe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qf extends Xe{constructor(t,e,i=ar,s,r,o,a=fn,l=fn,c,f=da,m=1){if(f!==da&&f!==fa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:m};super(h,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new su(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $f extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vc extends mn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new nt,f=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,h=3;m<=e;m++,h+=3){const d=i+m/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ya extends mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,m=t/a,h=e/l,d=[],_=[],x=[],p=[];for(let u=0;u<f;u++){const w=u*h-o;for(let M=0;M<c;M++){const v=M*m-r;_.push(v,-w,0),x.push(0,0,1),p.push(M/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<a;w++){const M=w+c*u,v=w+c*(u+1),g=w+1+c*(u+1),S=w+1+c*u;d.push(M,v,S),d.push(v,g,S)}this.setIndex(d),this.setAttribute("position",new Je(_,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.width,t.height,t.widthSegments,t.heightSegments)}}class cu extends mn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],f=[];let m=t;const h=(e-t)/s,d=new nt,_=new Gt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const u=r+p/i*o;d.x=m*Math.cos(u),d.y=m*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,f.push(_.x,_.y)}m+=h}for(let x=0;x<s;x++){const p=x*(i+1);for(let u=0;u<i;u++){const w=u+p,M=w,v=w+i+1,g=w+i+2,S=w+1;a.push(M,v,S),a.push(v,g,S)}}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Nh extends ur{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Df,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $m extends ur{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ym extends ur{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yf extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jm extends Yf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const vl=new _e,pd=new nt,md=new nt;class Zm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new au,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class jf extends zf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Km extends Zm{constructor(){super(new jf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gd extends Yf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jm extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class _d{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qm extends hr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function xd(n,t,e,i){const s=t1(i);switch(e){case Rf:return n*t;case Qh:return n*t/s.components*s.byteLength;case tu:return n*t/s.components*s.byteLength;case Pf:return n*t*2/s.components*s.byteLength;case eu:return n*t*2/s.components*s.byteLength;case Cf:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case nu:return n*t*4/s.components*s.byteLength;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _c:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rh:case ah:return Math.max(n,16)*Math.max(t,8)/4;case sh:case oh:return Math.max(n,8)*Math.max(t,8)/2;case ch:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wh:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ph:case Dh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(n){switch(n){case Ei:case Ef:return{byteLength:1,components:1};case ha:case wf:case va:return{byteLength:2,components:1};case Kh:case Jh:return{byteLength:2,components:4};case ar:case Zh:case bi:return{byteLength:4,components:1};case Tf:case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$h);function Zf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function e1(n){const t=new WeakMap;function e(a,l){const c=a.array,f=a.usage,m=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){const f=l.array,m=l.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,f);else{m.sort((d,_)=>d.start-_.start);let h=0;for(let d=1;d<m.length;d++){const _=m[h],x=m[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,m[h]=x)}m.length=h+1;for(let d=0,_=m.length;d<_;d++){const x=m[d];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,l1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m1=`#ifdef USE_IRIDESCENCE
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
#endif`,g1=`#ifdef USE_BUMPMAP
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,T1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A1=`vec3 transformedNormal = objectNormal;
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
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G1=`#ifdef USE_GRADIENTMAP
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
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$1=`uniform bool receiveShadow;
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
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q1=`PhysicalMaterial material;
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
#endif`,tg=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,E_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,T_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:s1,alphamap_pars_fragment:r1,alphatest_fragment:o1,alphatest_pars_fragment:a1,aomap_fragment:c1,aomap_pars_fragment:l1,batching_pars_vertex:h1,batching_vertex:u1,begin_vertex:d1,beginnormal_vertex:f1,bsdfs:p1,iridescence_fragment:m1,bumpmap_pars_fragment:g1,clipping_planes_fragment:_1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:v1,color_fragment:y1,color_pars_fragment:b1,color_pars_vertex:S1,color_vertex:E1,common:w1,cube_uv_reflection_fragment:T1,defaultnormal_vertex:A1,displacementmap_pars_vertex:R1,displacementmap_vertex:C1,emissivemap_fragment:P1,emissivemap_pars_fragment:D1,colorspace_fragment:L1,colorspace_pars_fragment:U1,envmap_fragment:I1,envmap_common_pars_fragment:N1,envmap_pars_fragment:F1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:Y1,envmap_vertex:O1,fog_vertex:B1,fog_pars_vertex:z1,fog_fragment:H1,fog_pars_fragment:V1,gradientmap_pars_fragment:G1,lightmap_pars_fragment:W1,lights_lambert_fragment:X1,lights_lambert_pars_fragment:q1,lights_pars_begin:$1,lights_toon_fragment:j1,lights_toon_pars_fragment:Z1,lights_phong_fragment:K1,lights_phong_pars_fragment:J1,lights_physical_fragment:Q1,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:cg,map_pars_fragment:lg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:_g,morphtarget_vertex:xg,normal_fragment_begin:Mg,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:bg,normal_vertex:Sg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Pg,premultiplied_alpha_fragment:Dg,project_vertex:Lg,dithering_fragment:Ug,dithering_pars_fragment:Ig,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Hg,skinning_pars_vertex:Vg,skinning_vertex:Gg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:$g,tonemapping_pars_fragment:Yg,transmission_fragment:jg,transmission_pars_fragment:Zg,uv_pars_fragment:Kg,uv_pars_vertex:Jg,uv_vertex:Qg,worldpos_vertex:t_,background_vert:e_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:o_,depth_vert:a_,depth_frag:c_,distanceRGBA_vert:l_,distanceRGBA_frag:h_,equirect_vert:u_,equirect_frag:d_,linedashed_vert:f_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:__,meshlambert_frag:x_,meshmatcap_vert:M_,meshmatcap_frag:v_,meshnormal_vert:y_,meshnormal_frag:b_,meshphong_vert:S_,meshphong_frag:E_,meshphysical_vert:w_,meshphysical_frag:T_,meshtoon_vert:A_,meshtoon_frag:R_,points_vert:C_,points_frag:P_,shadow_vert:D_,shadow_frag:L_,sprite_vert:U_,sprite_frag:I_},Tt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Mi={basic:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:cn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:cn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:cn([Tt.points,Tt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:cn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:cn([Tt.common,Tt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:cn([Tt.sprite,Tt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:cn([Tt.common,Tt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:cn([Tt.lights,Tt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Mi.physical={uniforms:cn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Qa={r:0,b:0,g:0},Ds=new wi,N_=new _e;function F_(n,t,e,i,s,r,o){const a=new Xt(0);let l=r===!0?0:1,c,f,m=null,h=0,d=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const g=_(M);g===null?u(a,l):g&&g.isColor&&(u(g,1),v=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){const g=_(v);g&&(g.isCubeTexture||g.mapping===Hc)?(f===void 0&&(f=new He(new fr(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:mo(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ds.copy(v.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),f.material.uniforms.envMap.value=g,f.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Ds)),f.material.toneMapped=oe.getTransfer(g.colorSpace)!==de,(m!==g||h!==g.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,m=g,h=g.version,d=n.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new He(new ya(2,2),new vs({name:"BackgroundMaterial",uniforms:mo(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(g.colorSpace)!==de,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(m!==g||h!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,m=g,h=g.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,v){M.getRGB(Qa,Bf(n)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,v,o)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(a,l)},render:x,addToRenderList:p,dispose:w}}function k_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(y,b,R,U,I){let P=!1;const O=m(U,R,b);r!==O&&(r=O,c(r.object)),P=d(y,U,R,I),P&&_(y,U,R,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(y,b,R,U),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function f(y){return n.deleteVertexArray(y)}function m(y,b,R){const U=R.wireframe===!0;let I=i[y.id];I===void 0&&(I={},i[y.id]=I);let P=I[b.id];P===void 0&&(P={},I[b.id]=P);let O=P[U];return O===void 0&&(O=h(l()),P[U]=O),O}function h(y){const b=[],R=[],U=[];for(let I=0;I<e;I++)b[I]=0,R[I]=0,U[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:U,object:y,attributes:{},index:null}}function d(y,b,R,U){const I=r.attributes,P=b.attributes;let O=0;const N=R.getAttributes();for(const z in N)if(N[z].location>=0){const q=I[z];let J=P[z];if(J===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function _(y,b,R,U){const I={},P=b.attributes;let O=0;const N=R.getAttributes();for(const z in N)if(N[z].location>=0){let q=P[z];q===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));const J={};J.attribute=q,q&&q.data&&(J.data=q.data),I[z]=J,O++}r.attributes=I,r.attributesNum=O,r.index=U}function x(){const y=r.newAttributes;for(let b=0,R=y.length;b<R;b++)y[b]=0}function p(y){u(y,0)}function u(y,b){const R=r.newAttributes,U=r.enabledAttributes,I=r.attributeDivisors;R[y]=1,U[y]===0&&(n.enableVertexAttribArray(y),U[y]=1),I[y]!==b&&(n.vertexAttribDivisor(y,b),I[y]=b)}function w(){const y=r.newAttributes,b=r.enabledAttributes;for(let R=0,U=b.length;R<U;R++)b[R]!==y[R]&&(n.disableVertexAttribArray(R),b[R]=0)}function M(y,b,R,U,I,P,O){O===!0?n.vertexAttribIPointer(y,b,R,I,P):n.vertexAttribPointer(y,b,R,U,I,P)}function v(y,b,R,U){x();const I=U.attributes,P=R.getAttributes(),O=b.defaultAttributeValues;for(const N in P){const z=P[N];if(z.location>=0){let G=I[N];if(G===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){const q=G.normalized,J=G.itemSize,Y=t.get(G);if(Y===void 0)continue;const K=Y.buffer,dt=Y.type,ht=Y.bytesPerElement,$=dt===n.INT||dt===n.UNSIGNED_INT||G.gpuType===Zh;if(G.isInterleavedBufferAttribute){const W=G.data,it=W.stride,lt=G.offset;if(W.isInstancedInterleavedBuffer){for(let st=0;st<z.locationSize;st++)u(z.location+st,W.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let st=0;st<z.locationSize;st++)p(z.location+st);n.bindBuffer(n.ARRAY_BUFFER,K);for(let st=0;st<z.locationSize;st++)M(z.location+st,J/z.locationSize,dt,q,it*ht,(lt+J/z.locationSize*st)*ht,$)}else{if(G.isInstancedBufferAttribute){for(let W=0;W<z.locationSize;W++)u(z.location+W,G.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let W=0;W<z.locationSize;W++)p(z.location+W);n.bindBuffer(n.ARRAY_BUFFER,K);for(let W=0;W<z.locationSize;W++)M(z.location+W,J/z.locationSize,dt,q,J*ht,J/z.locationSize*W*ht,$)}}else if(O!==void 0){const q=O[N];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(z.location,q);break;case 3:n.vertexAttrib3fv(z.location,q);break;case 4:n.vertexAttrib4fv(z.location,q);break;default:n.vertexAttrib1fv(z.location,q)}}}}w()}function g(){L();for(const y in i){const b=i[y];for(const R in b){const U=b[R];for(const I in U)f(U[I].object),delete U[I];delete b[R]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;const b=i[y.id];for(const R in b){const U=b[R];for(const I in U)f(U[I].object),delete U[I];delete b[R]}delete i[y.id]}function A(y){for(const b in i){const R=i[b];if(R[y.id]===void 0)continue;const U=R[y.id];for(const I in U)f(U[I].object),delete U[I];delete R[y.id]}}function L(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:T,dispose:g,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function O_(n,t,e){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function o(c,f,m){m!==0&&(n.drawArraysInstanced(i,c,f,m),e.update(f,i,m))}function a(c,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,m);let d=0;for(let _=0;_<m;_++)d+=f[_];e.update(d,i,1)}function l(c,f,m,h){if(m===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)o(c[_],f[_],h[_]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,m);let _=0;for(let x=0;x<m;x++)_+=f[x]*h[x];e.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function B_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==si&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===va&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ei&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bi&&!L)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const m=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),g=_>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:g,maxSamples:S}}function z_(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new rs,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){const d=m.length!==0||h||i!==0||s;return s=h,i=m.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=f(m,h,0)},this.setState=function(m,h,d){const _=m.clippingPlanes,x=m.clipIntersection,p=m.clipShadows,u=n.get(m);if(!s||_===null||_.length===0||r&&!p)r?f(null):c();else{const w=r?0:i,M=w*4;let v=u.clippingState||null;l.value=v,v=f(_,h,M,d);for(let g=0;g!==M;++g)v[g]=e[g];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(m,h,d,_){const x=m!==null?m.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const u=d+x*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<u)&&(p=new Float32Array(u));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(m[M]).applyMatrix4(w,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function H_(n){let t=new WeakMap;function e(o,a){return a===th?o.mapping=uo:a===eh&&(o.mapping=fo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===th||a===eh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Om(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Zr=4,Md=[.125,.215,.35,.446,.526,.582],Zs=20,yl=new jf,vd=new Xt;let bl=null,Sl=0,El=0,wl=!1;const qs=(1+Math.sqrt(5))/2,Br=1/qs,yd=[new nt(-qs,Br,0),new nt(qs,Br,0),new nt(-Br,0,qs),new nt(Br,0,qs),new nt(0,qs,-Br),new nt(0,qs,Br),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],V_=new nt;class bd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=V_}=r;bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,Sl,El),this._renderer.xr.enabled=wl,t.scissorTest=!1,tc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===uo||t.mapping===fo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:va,format:si,colorSpace:po,depthBuffer:!1},s=Sd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G_(r)),this._blurMaterial=W_(r,t,e)}return s}_compileMaterial(t){const e=new He(this._lodPlanes[0],t);this._renderer.compile(e,yl)}_sceneToCubeUV(t,e,i,s,r){const l=new On(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,h=m.autoClear,d=m.toneMapping;m.getClearColor(vd),m.toneMapping=gs,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));const x=new dr({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),p=new He(new fr,x);let u=!1;const w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,u=!0):(x.color.copy(vd),u=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[M]));const g=this._cubeSize;tc(s,v*g,M>2?g:0,g,g),m.setRenderTarget(s),u&&m.render(p,l),m.render(t,l)}p.geometry.dispose(),p.material.dispose(),m.toneMapping=d,m.autoClear=h,t.background=w}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===uo||t.mapping===fo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;tc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,yl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(s-r-1)%yd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,m=new He(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),x=r/_,p=isFinite(r)?1+Math.floor(f*x):Zs;p>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zs}`);const u=[];let w=0;for(let A=0;A<Zs;++A){const L=A/x,T=Math.exp(-L*L/2);u.push(T),A===0?w+=T:A<p&&(w+=2*T)}for(let A=0;A<u.length;A++)u[A]=u[A]/w;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=u,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=_,h.mipInt.value=M-i;const v=this._sizeLods[s],g=3*v*(s>M-Zr?s-M+Zr:0),S=4*(this._cubeSize-v);tc(e,g,S,3*v,2*v),l.setRenderTarget(e),l.render(m,yl)}}function G_(n){const t=[],e=[],i=[];let s=n;const r=n-Zr+1+Md.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Zr?l=Md[o-n+Zr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,m=1+c,h=[f,f,m,f,m,m,f,f,m,m,f,m],d=6,_=6,x=3,p=2,u=1,w=new Float32Array(x*_*d),M=new Float32Array(p*_*d),v=new Float32Array(u*_*d);for(let S=0;S<d;S++){const A=S%3*2/3-1,L=S>2?0:-1,T=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];w.set(T,x*_*S),M.set(h,p*_*S);const y=[S,S,S,S,S,S];v.set(y,u*_*S)}const g=new mn;g.setAttribute("position",new sn(w,x)),g.setAttribute("uv",new sn(M,p)),g.setAttribute("faceIndex",new sn(v,u)),t.push(g),s>Zr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sd(n,t,e){const i=new lr(n,t,e);return i.texture.mapping=Hc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function W_(n,t,e){const i=new Float32Array(Zs),s=new nt(0,1,0);return new vs({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Ed(){return new vs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function wd(){return new vs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function lu(){return`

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
	`}function X_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===th||l===eh,f=l===uo||l===fo;if(c||f){let m=t.get(a);const h=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new bd(n)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{const d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new bd(n)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function q_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ma("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $_(n,t,e,i){const s={},r=new WeakMap;function o(m){const h=m.target;h.index!==null&&t.remove(h.index);for(const _ in h.attributes)t.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(m,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(m){const h=m.attributes;for(const d in h)t.update(h[d],n.ARRAY_BUFFER)}function c(m){const h=[],d=m.index,_=m.attributes.position;let x=0;if(d!==null){const w=d.array;x=d.version;for(let M=0,v=w.length;M<v;M+=3){const g=w[M+0],S=w[M+1],A=w[M+2];h.push(g,S,S,A,A,g)}}else if(_!==void 0){const w=_.array;x=_.version;for(let M=0,v=w.length/3-1;M<v;M+=3){const g=M+0,S=M+1,A=M+2;h.push(g,S,S,A,A,g)}}else return;const p=new(Uf(h)?Of:kf)(h,1);p.version=x;const u=r.get(m);u&&t.remove(u),r.set(m,p)}function f(m){const h=r.get(m);if(h){const d=m.index;d!==null&&h.version<d.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function Y_(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function c(h,d,_){_!==0&&(n.drawElementsInstanced(i,d,r,h*o,_),e.update(d,i,_))}function f(h,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,_);let p=0;for(let u=0;u<_;u++)p+=d[u];e.update(p,i,1)}function m(h,d,_,x){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h.length;u++)c(h[u]/o,d[u],x[u]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,x,0,_);let u=0;for(let w=0;w<_;w++)u+=d[w]*x[w];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function j_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z_(n,t,e){const i=new WeakMap,s=new Ne;function r(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==m){let y=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var d=y;h!==void 0&&h.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),x===!0&&(v=2),p===!0&&(v=3);let g=a.attributes.position.count*v,S=1;g>t.maxTextureSize&&(S=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);const A=new Float32Array(g*S*4*m),L=new If(A,g,S,m);L.type=bi,L.needsUpdate=!0;const T=v*4;for(let b=0;b<m;b++){const R=u[b],U=w[b],I=M[b],P=g*S*4*b;for(let O=0;O<R.count;O++){const N=O*T;_===!0&&(s.fromBufferAttribute(R,O),A[P+N+0]=s.x,A[P+N+1]=s.y,A[P+N+2]=s.z,A[P+N+3]=0),x===!0&&(s.fromBufferAttribute(U,O),A[P+N+4]=s.x,A[P+N+5]=s.y,A[P+N+6]=s.z,A[P+N+7]=0),p===!0&&(s.fromBufferAttribute(I,O),A[P+N+8]=s.x,A[P+N+9]=s.y,A[P+N+10]=s.z,A[P+N+11]=I.itemSize===4?s.w:1)}}h={count:m,texture:L,size:new Gt(g,S)},i.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function K_(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,f=l.geometry,m=t.get(l,f);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return m}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Kf=new Xe,Td=new qf(1,1),Jf=new If,Qf=new ym,tp=new Hf,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Dd=new Float32Array(4);function yo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Gc(n,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function J_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Q_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function nx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),$e(e,i)}}function ix(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),$e(e,i)}}function sx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,i))return;Cd.set(i),n.uniformMatrix4fv(this.addr,!1,Cd),$e(e,i)}}function rx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function cx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function lx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function ux(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function dx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function fx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Td.compareFunction=Lf,r=Td):r=Kf,e.setTexture2D(t||r,s)}function px(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qf,s)}function mx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||tp,s)}function gx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function _x(n){switch(n){case 5126:return J_;case 35664:return Q_;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(n,t){n.uniform1fv(this.addr,t)}function Mx(n,t){const e=yo(t,this.size,2);n.uniform2fv(this.addr,e)}function vx(n,t){const e=yo(t,this.size,3);n.uniform3fv(this.addr,e)}function yx(n,t){const e=yo(t,this.size,4);n.uniform4fv(this.addr,e)}function bx(n,t){const e=yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sx(n,t){const e=yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ex(n,t){const e=yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wx(n,t){n.uniform1iv(this.addr,t)}function Tx(n,t){n.uniform2iv(this.addr,t)}function Ax(n,t){n.uniform3iv(this.addr,t)}function Rx(n,t){n.uniform4iv(this.addr,t)}function Cx(n,t){n.uniform1uiv(this.addr,t)}function Px(n,t){n.uniform2uiv(this.addr,t)}function Dx(n,t){n.uniform3uiv(this.addr,t)}function Lx(n,t){n.uniform4uiv(this.addr,t)}function Ux(n,t,e){const i=this.cache,s=t.length,r=Gc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kf,r[o])}function Ix(n,t,e){const i=this.cache,s=t.length,r=Gc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function Nx(n,t,e){const i=this.cache,s=t.length,r=Gc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tp,r[o])}function Fx(n,t,e){const i=this.cache,s=t.length,r=Gc(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jf,r[o])}function kx(n){switch(n){case 5126:return xx;case 35664:return Mx;case 35665:return vx;case 35666:return yx;case 35674:return bx;case 35675:return Sx;case 35676:return Ex;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Dx;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}class Ox{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_x(e.type)}}class Bx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}}class zx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Tl=/(\w+)(\])?(\[|\.)?/g;function Ld(n,t){n.seq.push(t),n.map[t.id]=t}function Hx(n,t,e){const i=n.name,s=i.length;for(Tl.lastIndex=0;;){const r=Tl.exec(i),o=Tl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ld(e,c===void 0?new Ox(a,n,t):new Bx(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new zx(a),Ld(e,m)),e=m}}}class Mc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Hx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Ud(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Vx=37297;let Gx=0;function Wx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Id=new jt;function Xx(n){oe._getMatrix(Id,oe.workingColorSpace,n);const t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Ec:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Nd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wx(n.getShaderSource(t),a)}else return r}function qx(n,t){const e=Xx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $x(n,t){let e;switch(t){case I0:e="Linear";break;case N0:e="Reinhard";break;case F0:e="Cineon";break;case k0:e="ACESFilmic";break;case B0:e="AgX";break;case z0:e="Neutral";break;case O0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ec=new nt;function Yx(){oe.getLuminanceCoefficients(ec);const n=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function Zx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Yo(n){return n!==""}function Fd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(n){return n.replace(Jx,t2)}const Qx=new Map;function t2(n,t){let e=Zt[t];if(e===void 0){const i=Qx.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fh(e)}const e2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(n){return n.replace(e2,n2)}function n2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function i2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===f0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function s2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case uo:case fo:t="ENVMAP_TYPE_CUBE";break;case Hc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fo&&(t="ENVMAP_MODE_REFRACTION"),t}function o2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jh:t="ENVMAP_BLENDING_MULTIPLY";break;case L0:t="ENVMAP_BLENDING_MIX";break;case U0:t="ENVMAP_BLENDING_ADD";break}return t}function a2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function c2(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=i2(e),c=s2(e),f=r2(e),m=o2(e),h=a2(e),d=jx(e),_=Zx(r),x=s.createProgram();let p,u,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Yo).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Yo).join(`
`),u.length>0&&(u+=`
`)):(p=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),u=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gs?"#define TONE_MAPPING":"",e.toneMapping!==gs?Zt.tonemapping_pars_fragment:"",e.toneMapping!==gs?$x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Fh(o),o=Fd(o,e),o=kd(o,e),a=Fh(a),a=Fd(a,e),a=kd(a,e),o=Od(o),a=Od(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=w+p+o,v=w+u+a,g=Ud(s,s.VERTEX_SHADER,M),S=Ud(s,s.FRAGMENT_SHADER,v);s.attachShader(x,g),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(b){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(g)||"",I=s.getShaderInfoLog(S)||"",P=R.trim(),O=U.trim(),N=I.trim();let z=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,g,S);else{const q=Nd(s,g,"vertex"),J=Nd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+q+`
`+J)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(O===""||N==="")&&(G=!1);G&&(b.diagnostics={runnable:z,programLog:P,vertexShader:{log:O,prefix:p},fragmentShader:{log:N,prefix:u}})}s.deleteShader(g),s.deleteShader(S),L=new Mc(s,x),T=Kx(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Vx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=g,this.fragmentShader=S,this}let l2=0;class h2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new u2(t),e.set(t,i)),i}}class u2{constructor(t){this.id=l2++,this.code=t,this.usedTimes=0}}function d2(n,t,e,i,s,r,o){const a=new Nf,l=new h2,c=new Set,f=[],m=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,y,b,R,U){const I=R.fog,P=U.geometry,O=T.isMeshStandardMaterial?R.environment:null,N=(T.isMeshStandardMaterial?e:t).get(T.envMap||O),z=N&&N.mapping===Hc?N.image.height:null,G=_[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=q!==void 0?q.length:0;let Y=0;P.morphAttributes.position!==void 0&&(Y=1),P.morphAttributes.normal!==void 0&&(Y=2),P.morphAttributes.color!==void 0&&(Y=3);let K,dt,ht,$;if(G){const Kt=Mi[G];K=Kt.vertexShader,dt=Kt.fragmentShader}else K=T.vertexShader,dt=T.fragmentShader,l.update(T),ht=l.getVertexShaderID(T),$=l.getFragmentShaderID(T);const W=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),lt=U.isInstancedMesh===!0,st=U.isBatchedMesh===!0,gt=!!T.map,Lt=!!T.matcap,F=!!N,Dt=!!T.aoMap,k=!!T.lightMap,V=!!T.bumpMap,B=!!T.normalMap,Q=!!T.displacementMap,H=!!T.emissiveMap,j=!!T.metalnessMap,pt=!!T.roughnessMap,vt=T.anisotropy>0,C=T.clearcoat>0,E=T.dispersion>0,Z=T.iridescence>0,rt=T.sheen>0,ut=T.transmission>0,ot=vt&&!!T.anisotropyMap,At=C&&!!T.clearcoatMap,xt=C&&!!T.clearcoatNormalMap,wt=C&&!!T.clearcoatRoughnessMap,Ft=Z&&!!T.iridescenceMap,mt=Z&&!!T.iridescenceThicknessMap,Et=rt&&!!T.sheenColorMap,kt=rt&&!!T.sheenRoughnessMap,Pt=!!T.specularMap,_t=!!T.specularColorMap,It=!!T.specularIntensityMap,X=ut&&!!T.transmissionMap,yt=ut&&!!T.thicknessMap,St=!!T.gradientMap,Ut=!!T.alphaMap,Mt=T.alphaTest>0,ft=!!T.alphaHash,Rt=!!T.extensions;let Ht=gs;T.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ht=n.toneMapping);const ne={shaderID:G,shaderType:T.type,shaderName:T.name,vertexShader:K,fragmentShader:dt,defines:T.defines,customVertexShaderID:ht,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:st,batchingColor:st&&U._colorsTexture!==null,instancing:lt,instancingColor:lt&&U.instanceColor!==null,instancingMorph:lt&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:po,alphaToCoverage:!!T.alphaToCoverage,map:gt,matcap:Lt,envMap:F,envMapMode:F&&N.mapping,envMapCubeUVHeight:z,aoMap:Dt,lightMap:k,bumpMap:V,normalMap:B,displacementMap:h&&Q,emissiveMap:H,normalMapObjectSpace:B&&T.normalMapType===W0,normalMapTangentSpace:B&&T.normalMapType===Df,metalnessMap:j,roughnessMap:pt,anisotropy:vt,anisotropyMap:ot,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:xt,clearcoatRoughnessMap:wt,dispersion:E,iridescence:Z,iridescenceMap:Ft,iridescenceThicknessMap:mt,sheen:rt,sheenColorMap:Et,sheenRoughnessMap:kt,specularMap:Pt,specularColorMap:_t,specularIntensityMap:It,transmission:ut,transmissionMap:X,thicknessMap:yt,gradientMap:St,opaque:T.transparent===!1&&T.blending===ir&&T.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Mt,alphaHash:ft,combine:T.combine,mapUv:gt&&x(T.map.channel),aoMapUv:Dt&&x(T.aoMap.channel),lightMapUv:k&&x(T.lightMap.channel),bumpMapUv:V&&x(T.bumpMap.channel),normalMapUv:B&&x(T.normalMap.channel),displacementMapUv:Q&&x(T.displacementMap.channel),emissiveMapUv:H&&x(T.emissiveMap.channel),metalnessMapUv:j&&x(T.metalnessMap.channel),roughnessMapUv:pt&&x(T.roughnessMap.channel),anisotropyMapUv:ot&&x(T.anisotropyMap.channel),clearcoatMapUv:At&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(T.sheenRoughnessMap.channel),specularMapUv:Pt&&x(T.specularMap.channel),specularColorMapUv:_t&&x(T.specularColorMap.channel),specularIntensityMapUv:It&&x(T.specularIntensityMap.channel),transmissionMapUv:X&&x(T.transmissionMap.channel),thicknessMapUv:yt&&x(T.thicknessMap.channel),alphaMapUv:Ut&&x(T.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(B||vt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(gt||Ut),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:it,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Y,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:gt&&T.map.isVideoTexture===!0&&oe.getTransfer(T.map.colorSpace)===de,decodeVideoTextureEmissive:H&&T.emissiveMap.isVideoTexture===!0&&oe.getTransfer(T.emissiveMap.colorSpace)===de,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ti,flipSided:T.side===yn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Rt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&T.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function u(T){const y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(const b in T.defines)y.push(b),y.push(T.defines[b]);return T.isRawShaderMaterial===!1&&(w(y,T),M(y,T),y.push(n.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function w(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function M(T,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){const y=_[T.type];let b;if(y){const R=Mi[y];b=Im.clone(R.uniforms)}else b=T.uniforms;return b}function g(T,y){let b;for(let R=0,U=f.length;R<U;R++){const I=f[R];if(I.cacheKey===y){b=I,++b.usedTimes;break}}return b===void 0&&(b=new c2(n,y,T,r),f.push(b)),b}function S(T){if(--T.usedTimes===0){const y=f.indexOf(T);f[y]=f[f.length-1],f.pop(),T.destroy()}}function A(T){l.remove(T)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:v,acquireProgram:g,releaseProgram:S,releaseShaderCache:A,programs:f,dispose:L}}function f2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function p2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hd(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m,h,d,_,x,p){let u=n[t];return u===void 0?(u={id:m.id,object:m,geometry:h,material:d,groupOrder:_,renderOrder:m.renderOrder,z:x,group:p},n[t]=u):(u.id=m.id,u.object=m,u.geometry=h,u.material=d,u.groupOrder=_,u.renderOrder=m.renderOrder,u.z=x,u.group=p),t++,u}function a(m,h,d,_,x,p){const u=o(m,h,d,_,x,p);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(m,h,d,_,x,p){const u=o(m,h,d,_,x,p);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function c(m,h){e.length>1&&e.sort(m||p2),i.length>1&&i.sort(h||zd),s.length>1&&s.sort(h||zd)}function f(){for(let m=t,h=n.length;m<h;m++){const d=n[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function m2(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Hd,n.set(i,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function g2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new Xt};break;case"SpotLight":e={position:new nt,direction:new nt,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function _2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let x2=0;function M2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function v2(n){const t=new g2,e=_2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new nt);const s=new nt,r=new _e,o=new _e;function a(c){let f=0,m=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,_=0,x=0,p=0,u=0,w=0,M=0,v=0,g=0,S=0,A=0;c.sort(M2);for(let T=0,y=c.length;T<y;T++){const b=c[T],R=b.color,U=b.intensity,I=b.distance,P=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)f+=R.r*U,m+=R.g*U,h+=R.b*U;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],U);A++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const N=b.shadow,z=e.get(b);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=P,i.directionalShadowMatrix[d]=b.shadow.matrix,w++}i.directional[d]=O,d++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(R).multiplyScalar(U),O.distance=I,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[x]=O;const N=b.shadow;if(b.map&&(i.spotLightMap[g]=b.map,g++,N.updateMatrices(b),b.castShadow&&S++),i.spotLightMatrix[x]=N.matrix,b.castShadow){const z=e.get(b);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=P,v++}x++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(R).multiplyScalar(U),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=O,p++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const N=b.shadow,z=e.get(b);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,i.pointShadow[_]=z,i.pointShadowMap[_]=P,i.pointShadowMatrix[_]=b.shadow.matrix,M++}i.point[_]=O,_++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(U),O.groundColor.copy(b.groundColor).multiplyScalar(U),i.hemi[u]=O,u++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=h;const L=i.hash;(L.directionalLength!==d||L.pointLength!==_||L.spotLength!==x||L.rectAreaLength!==p||L.hemiLength!==u||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==g||L.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+g-S,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,L.directionalLength=d,L.pointLength=_,L.spotLength=x,L.rectAreaLength=p,L.hemiLength=u,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=g,L.numLightProbes=A,i.version=x2++)}function l(c,f){let m=0,h=0,d=0,_=0,x=0;const p=f.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){const M=c[u];if(M.isDirectionalLight){const v=i.directional[m];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(M.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(M.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Vd(n){const t=new v2(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function y2(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Vd(n),t.set(s,[a])):r>=o.length?(a=new Vd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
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
}`;function E2(n,t,e){let i=new au;const s=new Gt,r=new Gt,o=new Ne,a=new $m({depthPacking:G0}),l=new Ym,c={},f=e.maxTextureSize,m={[Ms]:yn,[yn]:Ms,[ti]:ti},h=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:b2,fragmentShader:S2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const _=new mn;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new He(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let u=this.type;this.render=function(S,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const T=n.getRenderTarget(),y=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ms),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const U=u!==Ni&&this.type===Ni,I=u===Ni&&this.type!==Ni;for(let P=0,O=S.length;P<O;P++){const N=S[P],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const G=z.getFrameExtents();if(s.multiply(G),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/G.y),s.y=r.y*G.y,z.mapSize.y=r.y)),z.map===null||U===!0||I===!0){const J=this.type!==Ni?{minFilter:fn,magFilter:fn}:{};z.map!==null&&z.map.dispose(),z.map=new lr(s.x,s.y,J),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const q=z.getViewportCount();for(let J=0;J<q;J++){const Y=z.getViewport(J);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),R.viewport(o),z.updateMatrices(N,J),i=z.getFrustum(),v(A,L,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===Ni&&w(z,L),z.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(T,y,b)};function w(S,A){const L=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new lr(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,L,h,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,L,d,x,null)}function M(S,A,L,T){let y=null;const b=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)y=b;else if(y=L.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const R=y.uuid,U=A.uuid;let I=c[R];I===void 0&&(I={},c[R]=I);let P=I[U];P===void 0&&(P=y.clone(),I[U]=P,A.addEventListener("dispose",g)),y=P}if(y.visible=A.visible,y.wireframe=A.wireframe,T===Ni?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:m[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const R=n.properties.get(y);R.light=L}return y}function v(S,A,L,T,y){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Ni)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);const U=t.update(S),I=S.material;if(Array.isArray(I)){const P=U.groups;for(let O=0,N=P.length;O<N;O++){const z=P[O],G=I[z.materialIndex];if(G&&G.visible){const q=M(S,G,T,y);S.onBeforeShadow(n,S,A,L,U,q,z),n.renderBufferDirect(L,null,U,q,S,z),S.onAfterShadow(n,S,A,L,U,q,z)}}}else if(I.visible){const P=M(S,I,T,y);S.onBeforeShadow(n,S,A,L,U,P,null),n.renderBufferDirect(L,null,U,P,S,null),S.onAfterShadow(n,S,A,L,U,P,null)}}const R=S.children;for(let U=0,I=R.length;U<I;U++)v(R[U],A,L,T,y)}function g(S){S.target.removeEventListener("dispose",g);for(const L in c){const T=c[L],y=S.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}const w2={[$l]:Yl,[jl]:Jl,[Zl]:Ql,[ho]:Kl,[Yl]:$l,[Jl]:jl,[Ql]:Zl,[Kl]:ho};function T2(n,t){function e(){let X=!1;const yt=new Ne;let St=null;const Ut=new Ne(0,0,0,0);return{setMask:function(Mt){St!==Mt&&!X&&(n.colorMask(Mt,Mt,Mt,Mt),St=Mt)},setLocked:function(Mt){X=Mt},setClear:function(Mt,ft,Rt,Ht,ne){ne===!0&&(Mt*=Ht,ft*=Ht,Rt*=Ht),yt.set(Mt,ft,Rt,Ht),Ut.equals(yt)===!1&&(n.clearColor(Mt,ft,Rt,Ht),Ut.copy(yt))},reset:function(){X=!1,St=null,Ut.set(-1,0,0,0)}}}function i(){let X=!1,yt=!1,St=null,Ut=null,Mt=null;return{setReversed:function(ft){if(yt!==ft){const Rt=t.get("EXT_clip_control");ft?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),yt=ft;const Ht=Mt;Mt=null,this.setClear(Ht)}},getReversed:function(){return yt},setTest:function(ft){ft?W(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(ft){St!==ft&&!X&&(n.depthMask(ft),St=ft)},setFunc:function(ft){if(yt&&(ft=w2[ft]),Ut!==ft){switch(ft){case $l:n.depthFunc(n.NEVER);break;case Yl:n.depthFunc(n.ALWAYS);break;case jl:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case Jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=ft}},setLocked:function(ft){X=ft},setClear:function(ft){Mt!==ft&&(yt&&(ft=1-ft),n.clearDepth(ft),Mt=ft)},reset:function(){X=!1,St=null,Ut=null,Mt=null,yt=!1}}}function s(){let X=!1,yt=null,St=null,Ut=null,Mt=null,ft=null,Rt=null,Ht=null,ne=null;return{setTest:function(Kt){X||(Kt?W(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Kt){yt!==Kt&&!X&&(n.stencilMask(Kt),yt=Kt)},setFunc:function(Kt,Ve,Yt){(St!==Kt||Ut!==Ve||Mt!==Yt)&&(n.stencilFunc(Kt,Ve,Yt),St=Kt,Ut=Ve,Mt=Yt)},setOp:function(Kt,Ve,Yt){(ft!==Kt||Rt!==Ve||Ht!==Yt)&&(n.stencilOp(Kt,Ve,Yt),ft=Kt,Rt=Ve,Ht=Yt)},setLocked:function(Kt){X=Kt},setClear:function(Kt){ne!==Kt&&(n.clearStencil(Kt),ne=Kt)},reset:function(){X=!1,yt=null,St=null,Ut=null,Mt=null,ft=null,Rt=null,Ht=null,ne=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let f={},m={},h=new WeakMap,d=[],_=null,x=!1,p=null,u=null,w=null,M=null,v=null,g=null,S=null,A=new Xt(0,0,0),L=0,T=!1,y=null,b=null,R=null,U=null,I=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,N=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=N>=2);let G=null,q={};const J=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),K=new Ne().fromArray(J),dt=new Ne().fromArray(Y);function ht(X,yt,St,Ut){const Mt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(X,ft),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<St;Rt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(yt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return ft}const $={};$[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(ho),V(!1),B(Ou),W(n.CULL_FACE),Dt(ms);function W(X){f[X]!==!0&&(n.enable(X),f[X]=!0)}function it(X){f[X]!==!1&&(n.disable(X),f[X]=!1)}function lt(X,yt){return m[X]!==yt?(n.bindFramebuffer(X,yt),m[X]=yt,X===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=yt),X===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function st(X,yt){let St=d,Ut=!1;if(X){St=h.get(yt),St===void 0&&(St=[],h.set(yt,St));const Mt=X.textures;if(St.length!==Mt.length||St[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Rt=Mt.length;ft<Rt;ft++)St[ft]=n.COLOR_ATTACHMENT0+ft;St.length=Mt.length,Ut=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(St)}function gt(X){return _!==X?(n.useProgram(X),_=X,!0):!1}const Lt={[js]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};Lt[_0]=n.MIN,Lt[x0]=n.MAX;const F={[M0]:n.ZERO,[v0]:n.ONE,[y0]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[A0]:n.SRC_ALPHA_SATURATE,[w0]:n.DST_COLOR,[S0]:n.DST_ALPHA,[b0]:n.ONE_MINUS_SRC_COLOR,[ql]:n.ONE_MINUS_SRC_ALPHA,[T0]:n.ONE_MINUS_DST_COLOR,[E0]:n.ONE_MINUS_DST_ALPHA,[R0]:n.CONSTANT_COLOR,[C0]:n.ONE_MINUS_CONSTANT_COLOR,[P0]:n.CONSTANT_ALPHA,[D0]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(X,yt,St,Ut,Mt,ft,Rt,Ht,ne,Kt){if(X===ms){x===!0&&(it(n.BLEND),x=!1);return}if(x===!1&&(W(n.BLEND),x=!0),X!==p0){if(X!==p||Kt!==T){if((u!==js||v!==js)&&(n.blendEquation(n.FUNC_ADD),u=js,v=js),Kt)switch(X){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFunc(n.ONE,n.ONE);break;case Bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}w=null,M=null,g=null,S=null,A.set(0,0,0),L=0,p=X,T=Kt}return}Mt=Mt||yt,ft=ft||St,Rt=Rt||Ut,(yt!==u||Mt!==v)&&(n.blendEquationSeparate(Lt[yt],Lt[Mt]),u=yt,v=Mt),(St!==w||Ut!==M||ft!==g||Rt!==S)&&(n.blendFuncSeparate(F[St],F[Ut],F[ft],F[Rt]),w=St,M=Ut,g=ft,S=Rt),(Ht.equals(A)===!1||ne!==L)&&(n.blendColor(Ht.r,Ht.g,Ht.b,ne),A.copy(Ht),L=ne),p=X,T=!1}function k(X,yt){X.side===ti?it(n.CULL_FACE):W(n.CULL_FACE);let St=X.side===yn;yt&&(St=!St),V(St),X.blending===ir&&X.transparent===!1?Dt(ms):Dt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const Ut=X.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),H(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function V(X){y!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),y=X)}function B(X){X!==u0?(W(n.CULL_FACE),X!==b&&(X===Ou?n.cullFace(n.BACK):X===d0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),b=X}function Q(X){X!==R&&(O&&n.lineWidth(X),R=X)}function H(X,yt,St){X?(W(n.POLYGON_OFFSET_FILL),(U!==yt||I!==St)&&(n.polygonOffset(yt,St),U=yt,I=St)):it(n.POLYGON_OFFSET_FILL)}function j(X){X?W(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function pt(X){X===void 0&&(X=n.TEXTURE0+P-1),G!==X&&(n.activeTexture(X),G=X)}function vt(X,yt,St){St===void 0&&(G===null?St=n.TEXTURE0+P-1:St=G);let Ut=q[St];Ut===void 0&&(Ut={type:void 0,texture:void 0},q[St]=Ut),(Ut.type!==X||Ut.texture!==yt)&&(G!==St&&(n.activeTexture(St),G=St),n.bindTexture(X,yt||$[X]),Ut.type=X,Ut.texture=yt)}function C(){const X=q[G];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(X){K.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),K.copy(X))}function kt(X){dt.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),dt.copy(X))}function Pt(X,yt){let St=c.get(yt);St===void 0&&(St=new WeakMap,c.set(yt,St));let Ut=St.get(X);Ut===void 0&&(Ut=n.getUniformBlockIndex(yt,X.name),St.set(X,Ut))}function _t(X,yt){const Ut=c.get(yt).get(X);l.get(yt)!==Ut&&(n.uniformBlockBinding(yt,Ut,X.__bindingPointIndex),l.set(yt,Ut))}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},G=null,q={},m={},h=new WeakMap,d=[],_=null,x=!1,p=null,u=null,w=null,M=null,v=null,g=null,S=null,A=new Xt(0,0,0),L=0,T=!1,y=null,b=null,R=null,U=null,I=null,K.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:it,bindFramebuffer:lt,drawBuffers:st,useProgram:gt,setBlending:Dt,setMaterial:k,setFlipSided:V,setCullFace:B,setLineWidth:Q,setPolygonOffset:H,setScissorTest:j,activeTexture:pt,bindTexture:vt,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:Z,texImage2D:Ft,texImage3D:mt,updateUBOMapping:Pt,uniformBlockBinding:_t,texStorage2D:xt,texStorage3D:wt,texSubImage2D:rt,texSubImage3D:ut,compressedTexSubImage2D:ot,compressedTexSubImage3D:At,scissor:Et,viewport:kt,reset:It}}function A2(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,f=new WeakMap;let m;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,E){return d?new OffscreenCanvas(C,E):Ac("canvas")}function x(C,E,Z){let rt=1;const ut=vt(C);if((ut.width>Z||ut.height>Z)&&(rt=Z/Math.max(ut.width,ut.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ot=Math.floor(rt*ut.width),At=Math.floor(rt*ut.height);m===void 0&&(m=_(ot,At));const xt=E?_(ot,At):m;return xt.width=ot,xt.height=At,xt.getContext("2d").drawImage(C,0,0,ot,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+ot+"x"+At+")."),xt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function p(C){return C.generateMipmaps}function u(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,E,Z,rt,ut=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot=E;if(E===n.RED&&(Z===n.FLOAT&&(ot=n.R32F),Z===n.HALF_FLOAT&&(ot=n.R16F),Z===n.UNSIGNED_BYTE&&(ot=n.R8)),E===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.R8UI),Z===n.UNSIGNED_SHORT&&(ot=n.R16UI),Z===n.UNSIGNED_INT&&(ot=n.R32UI),Z===n.BYTE&&(ot=n.R8I),Z===n.SHORT&&(ot=n.R16I),Z===n.INT&&(ot=n.R32I)),E===n.RG&&(Z===n.FLOAT&&(ot=n.RG32F),Z===n.HALF_FLOAT&&(ot=n.RG16F),Z===n.UNSIGNED_BYTE&&(ot=n.RG8)),E===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Z===n.UNSIGNED_INT&&(ot=n.RG32UI),Z===n.BYTE&&(ot=n.RG8I),Z===n.SHORT&&(ot=n.RG16I),Z===n.INT&&(ot=n.RG32I)),E===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Z===n.UNSIGNED_INT&&(ot=n.RGB32UI),Z===n.BYTE&&(ot=n.RGB8I),Z===n.SHORT&&(ot=n.RGB16I),Z===n.INT&&(ot=n.RGB32I)),E===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Z===n.BYTE&&(ot=n.RGBA8I),Z===n.SHORT&&(ot=n.RGBA16I),Z===n.INT&&(ot=n.RGBA32I)),E===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),E===n.RGBA){const At=ut?Ec:oe.getTransfer(rt);Z===n.FLOAT&&(ot=n.RGBA32F),Z===n.HALF_FLOAT&&(ot=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ot=At===de?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(C,E){let Z;return C?E===null||E===ar||E===ua?Z=n.DEPTH24_STENCIL8:E===bi?Z=n.DEPTH32F_STENCIL8:E===ha&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ar||E===ua?Z=n.DEPTH_COMPONENT24:E===bi?Z=n.DEPTH_COMPONENT32F:E===ha&&(Z=n.DEPTH_COMPONENT16),Z}function g(C,E){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function S(C){const E=C.target;E.removeEventListener("dispose",S),L(E),E.isVideoTexture&&f.delete(E)}function A(C){const E=C.target;E.removeEventListener("dispose",A),y(E)}function L(C){const E=i.get(C);if(E.__webglInit===void 0)return;const Z=C.source,rt=h.get(Z);if(rt){const ut=rt[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&T(C),Object.keys(rt).length===0&&h.delete(Z)}i.remove(C)}function T(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const Z=C.source,rt=h.get(Z);delete rt[E.__cacheKey],o.memory.textures--}function y(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let ut=0;ut<E.__webglFramebuffer[rt].length;ut++)n.deleteFramebuffer(E.__webglFramebuffer[rt][ut]);else n.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)n.deleteFramebuffer(E.__webglFramebuffer[rt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Z=C.textures;for(let rt=0,ut=Z.length;rt<ut;rt++){const ot=i.get(Z[rt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(Z[rt])}i.remove(C)}let b=0;function R(){b=0}function U(){const C=b;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),b+=1,C}function I(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function P(C,E){const Z=i.get(C);if(C.isVideoTexture&&j(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){const rt=C.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,C,E);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+E)}function O(C,E){const Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){$(Z,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+E)}function N(C,E){const Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){$(Z,C,E);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+E)}function z(C,E){const Z=i.get(C);if(C.version>0&&Z.__version!==C.version){W(Z,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+E)}const G={[nh]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[ih]:n.MIRRORED_REPEAT},q={[fn]:n.NEAREST,[H0]:n.NEAREST_MIPMAP_NEAREST,[$o]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[er]:n.LINEAR_MIPMAP_LINEAR},J={[X0]:n.NEVER,[K0]:n.ALWAYS,[q0]:n.LESS,[Lf]:n.LEQUAL,[$0]:n.EQUAL,[Z0]:n.GEQUAL,[Y0]:n.GREATER,[j0]:n.NOTEQUAL};function Y(C,E){if(E.type===bi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ii||E.magFilter===Zc||E.magFilter===$o||E.magFilter===er||E.minFilter===ii||E.minFilter===Zc||E.minFilter===$o||E.minFilter===er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,G[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,G[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,G[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,q[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==$o&&E.minFilter!==er||E.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function K(C,E){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",S));const rt=E.source;let ut=h.get(rt);ut===void 0&&(ut={},h.set(rt,ut));const ot=I(E);if(ot!==C.__cacheKey){ut[ot]===void 0&&(ut[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ut[ot].usedTimes++;const At=ut[C.__cacheKey];At!==void 0&&(ut[C.__cacheKey].usedTimes--,At.usedTimes===0&&T(E)),C.__cacheKey=ot,C.__webglTexture=ut[ot].texture}return Z}function dt(C,E,Z){return Math.floor(Math.floor(C/Z)/E)}function ht(C,E,Z,rt){const ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Z,rt,E.data);else{ot.sort((mt,Et)=>mt.start-Et.start);let At=0;for(let mt=1;mt<ot.length;mt++){const Et=ot[At],kt=ot[mt],Pt=Et.start+Et.count,_t=dt(kt.start,E.width,4),It=dt(Et.start,E.width,4);kt.start<=Pt+1&&_t===It&&dt(kt.start+kt.count-1,E.width,4)===_t?Et.count=Math.max(Et.count,kt.start+kt.count-Et.start):(++At,ot[At]=kt)}ot.length=At+1;const xt=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ft=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let mt=0,Et=ot.length;mt<Et;mt++){const kt=ot[mt],Pt=Math.floor(kt.start/4),_t=Math.ceil(kt.count/4),It=Pt%E.width,X=Math.floor(Pt/E.width),yt=_t,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,It,X,yt,St,Z,rt,E.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function $(C,E,Z){let rt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=n.TEXTURE_3D);const ut=K(C,E),ot=E.source;e.bindTexture(rt,C.__webglTexture,n.TEXTURE0+Z);const At=i.get(ot);if(ot.version!==At.__version||ut===!0){e.activeTexture(n.TEXTURE0+Z);const xt=oe.getPrimaries(oe.workingColorSpace),wt=E.colorSpace===ls?null:oe.getPrimaries(E.colorSpace),Ft=E.colorSpace===ls||xt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let mt=x(E.image,!1,s.maxTextureSize);mt=pt(E,mt);const Et=r.convert(E.format,E.colorSpace),kt=r.convert(E.type);let Pt=M(E.internalFormat,Et,kt,E.colorSpace,E.isVideoTexture);Y(rt,E);let _t;const It=E.mipmaps,X=E.isVideoTexture!==!0,yt=At.__version===void 0||ut===!0,St=ot.dataReady,Ut=g(E,mt);if(E.isDepthTexture)Pt=v(E.format===fa,E.type),yt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Pt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Et,kt,null));else if(E.isDataTexture)if(It.length>0){X&&yt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,It[0].width,It[0].height);for(let Mt=0,ft=It.length;Mt<ft;Mt++)_t=It[Mt],X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,kt,_t.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,Et,kt,_t.data);E.generateMipmaps=!1}else X?(yt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,mt.width,mt.height),St&&ht(E,mt,Et,kt)):e.texImage2D(n.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Et,kt,mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Pt,It[0].width,It[0].height,mt.depth);for(let Mt=0,ft=It.length;Mt<ft;Mt++)if(_t=It[Mt],E.format!==si)if(Et!==null)if(X){if(St)if(E.layerUpdates.size>0){const Rt=xd(_t.width,_t.height,E.format,E.type);for(const Ht of E.layerUpdates){const ne=_t.data.subarray(Ht*Rt/_t.data.BYTES_PER_ELEMENT,(Ht+1)*Rt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ht,_t.width,_t.height,1,Et,ne)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,_t.width,_t.height,mt.depth,Et,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,_t.width,_t.height,mt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,_t.width,_t.height,mt.depth,Et,kt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,_t.width,_t.height,mt.depth,0,Et,kt,_t.data)}else{X&&yt&&e.texStorage2D(n.TEXTURE_2D,Ut,Pt,It[0].width,It[0].height);for(let Mt=0,ft=It.length;Mt<ft;Mt++)_t=It[Mt],E.format!==si?Et!==null?X?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,kt,_t.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,Et,kt,_t.data)}else if(E.isDataArrayTexture)if(X){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Pt,mt.width,mt.height,mt.depth),St)if(E.layerUpdates.size>0){const Mt=xd(mt.width,mt.height,E.format,E.type);for(const ft of E.layerUpdates){const Rt=mt.data.subarray(ft*Mt/mt.data.BYTES_PER_ELEMENT,(ft+1)*Mt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,mt.width,mt.height,1,Et,kt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,kt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,mt.width,mt.height,mt.depth,0,Et,kt,mt.data);else if(E.isData3DTexture)X?(yt&&e.texStorage3D(n.TEXTURE_3D,Ut,Pt,mt.width,mt.height,mt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,kt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,mt.width,mt.height,mt.depth,0,Et,kt,mt.data);else if(E.isFramebufferTexture){if(yt)if(X)e.texStorage2D(n.TEXTURE_2D,Ut,Pt,mt.width,mt.height);else{let Mt=mt.width,ft=mt.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Pt,Mt,ft,0,Et,kt,null),Mt>>=1,ft>>=1}}else if(It.length>0){if(X&&yt){const Mt=vt(It[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Pt,Mt.width,Mt.height)}for(let Mt=0,ft=It.length;Mt<ft;Mt++)_t=It[Mt],X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Et,kt,_t):e.texImage2D(n.TEXTURE_2D,Mt,Pt,Et,kt,_t);E.generateMipmaps=!1}else if(X){if(yt){const Mt=vt(mt);e.texStorage2D(n.TEXTURE_2D,Ut,Pt,Mt.width,Mt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,kt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Et,kt,mt);p(E)&&u(rt),At.__version=ot.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function W(C,E,Z){if(E.image.length!==6)return;const rt=K(C,E),ut=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Z);const ot=i.get(ut);if(ut.version!==ot.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);const At=oe.getPrimaries(oe.workingColorSpace),xt=E.colorSpace===ls?null:oe.getPrimaries(E.colorSpace),wt=E.colorSpace===ls||At===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Ft=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let ft=0;ft<6;ft++)!Ft&&!mt?Et[ft]=x(E.image[ft],!0,s.maxCubemapSize):Et[ft]=mt?E.image[ft].image:E.image[ft],Et[ft]=pt(E,Et[ft]);const kt=Et[0],Pt=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),It=M(E.internalFormat,Pt,_t,E.colorSpace),X=E.isVideoTexture!==!0,yt=ot.__version===void 0||rt===!0,St=ut.dataReady;let Ut=g(E,kt);Y(n.TEXTURE_CUBE_MAP,E);let Mt;if(Ft){X&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,It,kt.width,kt.height);for(let ft=0;ft<6;ft++){Mt=Et[ft].mipmaps;for(let Rt=0;Rt<Mt.length;Rt++){const Ht=Mt[Rt];E.format!==si?Pt!==null?X?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ht.width,Ht.height,Pt,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,It,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ht.width,Ht.height,Pt,_t,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,It,Ht.width,Ht.height,0,Pt,_t,Ht.data)}}}else{if(Mt=E.mipmaps,X&&yt){Mt.length>0&&Ut++;const ft=vt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,It,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(mt){X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Et[ft].width,Et[ft].height,Pt,_t,Et[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,It,Et[ft].width,Et[ft].height,0,Pt,_t,Et[ft].data);for(let Rt=0;Rt<Mt.length;Rt++){const ne=Mt[Rt].image[ft].image;X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,ne.width,ne.height,Pt,_t,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,It,ne.width,ne.height,0,Pt,_t,ne.data)}}else{X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Pt,_t,Et[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,It,Pt,_t,Et[ft]);for(let Rt=0;Rt<Mt.length;Rt++){const Ht=Mt[Rt];X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,Pt,_t,Ht.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,It,Pt,_t,Ht.image[ft])}}}p(E)&&u(n.TEXTURE_CUBE_MAP),ot.__version=ut.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function it(C,E,Z,rt,ut,ot){const At=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),wt=M(Z.internalFormat,At,xt,Z.colorSpace),Ft=i.get(E),mt=i.get(Z);if(mt.__renderTarget=E,!Ft.__hasExternalTextures){const Et=Math.max(1,E.width>>ot),kt=Math.max(1,E.height>>ot);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,ot,wt,Et,kt,E.depth,0,At,xt,null):e.texImage2D(ut,ot,wt,Et,kt,0,At,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),H(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,ut,mt.__webglTexture,0,Q(E)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,ut,mt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(C,E,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const rt=E.depthTexture,ut=rt&&rt.isDepthTexture?rt.type:null,ot=v(E.stencilBuffer,ut),At=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=Q(E);H(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,ot,E.width,E.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,ot,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ot,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,C)}else{const rt=E.textures;for(let ut=0;ut<rt.length;ut++){const ot=rt[ut],At=r.convert(ot.format,ot.colorSpace),xt=r.convert(ot.type),wt=M(ot.internalFormat,At,xt,ot.colorSpace),Ft=Q(E);Z&&H(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,wt,E.width,E.height):H(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function st(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=i.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);const ut=rt.__webglTexture,ot=Q(E);if(E.depthTexture.format===da)H(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(E.depthTexture.format===fa)H(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function gt(C){const E=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const rt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){const ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",ut)};rt.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=rt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const rt=C.texture.mipmaps;rt&&rt.length>0?st(E.__webglFramebuffer[0],C):st(E.__webglFramebuffer,C)}else if(Z){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=n.createRenderbuffer(),lt(E.__webglDepthbuffer[rt],C,!1);else{const ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,ot)}}else{const rt=C.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),lt(E.__webglDepthbuffer,C,!1);else{const ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,ot)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(C,E,Z){const rt=i.get(C);E!==void 0&&it(rt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&gt(C)}function F(C){const E=C.texture,Z=i.get(C),rt=i.get(E);C.addEventListener("dispose",A);const ut=C.textures,ot=C.isWebGLCubeRenderTarget===!0,At=ut.length>1;if(At||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=E.version,o.memory.textures++),ot){Z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[xt]=[];for(let wt=0;wt<E.mipmaps.length;wt++)Z.__webglFramebuffer[xt][wt]=n.createFramebuffer()}else Z.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xt=0;xt<E.mipmaps.length;xt++)Z.__webglFramebuffer[xt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(At)for(let xt=0,wt=ut.length;xt<wt;xt++){const Ft=i.get(ut[xt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&H(C)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xt=0;xt<ut.length;xt++){const wt=ut[xt];Z.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt]);const Ft=r.convert(wt.format,wt.colorSpace),mt=r.convert(wt.type),Et=M(wt.internalFormat,Ft,mt,wt.colorSpace,C.isXRRenderTarget===!0),kt=Q(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Y(n.TEXTURE_CUBE_MAP,E);for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)it(Z.__webglFramebuffer[xt][wt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,wt);else it(Z.__webglFramebuffer[xt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);p(E)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let xt=0,wt=ut.length;xt<wt;xt++){const Ft=ut[xt],mt=i.get(Ft);let Et=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Et=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),Y(Et,Ft),it(Z.__webglFramebuffer,C,Ft,n.COLOR_ATTACHMENT0+xt,Et,0),p(Ft)&&u(Et)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),Y(xt,E),E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)it(Z.__webglFramebuffer[wt],C,E,n.COLOR_ATTACHMENT0,xt,wt);else it(Z.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,xt,0);p(E)&&u(xt),e.unbindTexture()}C.depthBuffer&&gt(C)}function Dt(C){const E=C.textures;for(let Z=0,rt=E.length;Z<rt;Z++){const ut=E[Z];if(p(ut)){const ot=w(C),At=i.get(ut).__webglTexture;e.bindTexture(ot,At),u(ot),e.unbindTexture()}}}const k=[],V=[];function B(C){if(C.samples>0){if(H(C)===!1){const E=C.textures,Z=C.width,rt=C.height;let ut=n.COLOR_BUFFER_BIT;const ot=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(C),xt=E.length>1;if(xt)for(let Ft=0;Ft<E.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const wt=C.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ft=0;Ft<E.length;Ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Ft]);const mt=i.get(E[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,ut,n.NEAREST),l===!0&&(k.length=0,V.length=0,k.push(n.COLOR_ATTACHMENT0+Ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(k.push(ot),V.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Ft=0;Ft<E.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,At.__webglColorRenderbuffer[Ft]);const mt=i.get(E[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Q(C){return Math.min(s.maxSamples,C.samples)}function H(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function j(C){const E=o.render.frame;f.get(C)!==E&&(f.set(C,E),C.update())}function pt(C,E){const Z=C.colorSpace,rt=C.format,ut=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==po&&Z!==ls&&(oe.getTransfer(Z)===de?(rt!==si||ut!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=O,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=Lt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=H}function R2(n,t){function e(i,s=ls){let r;const o=oe.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Kh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ef)return n.BYTE;if(i===wf)return n.SHORT;if(i===ha)return n.UNSIGNED_SHORT;if(i===Zh)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===va)return n.HALF_FLOAT;if(i===Rf)return n.ALPHA;if(i===Cf)return n.RGB;if(i===si)return n.RGBA;if(i===da)return n.DEPTH_COMPONENT;if(i===fa)return n.DEPTH_STENCIL;if(i===Qh)return n.RED;if(i===tu)return n.RED_INTEGER;if(i===Pf)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===nu)return n.RGBA_INTEGER;if(i===mc||i===gc||i===_c||i===xc)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===rh||i===oh||i===ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===lh||i===hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===lh)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===xh||i===Mh||i===vh||i===yh||i===bh||i===Sh||i===Eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Th||i===Ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wh)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===Ph||i===Dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ua?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const C2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P2=`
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

}`;class D2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new $f(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new vs({vertexShader:C2,fragmentShader:P2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new ya(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L2 extends hr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,h=null,d=null,_=null;const x=typeof XRWebGLBinding<"u",p=new D2,u={},w=e.getContextAttributes();let M=null,v=null;const g=[],S=[],A=new Gt;let L=null;const T=new On;T.viewport=new Ne;const y=new On;y.viewport=new Ne;const b=[T,y],R=new Jm;let U=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let W=g[$];return W===void 0&&(W=new _l,g[$]=W),W.getTargetRaySpace()},this.getControllerGrip=function($){let W=g[$];return W===void 0&&(W=new _l,g[$]=W),W.getGripSpace()},this.getHand=function($){let W=g[$];return W===void 0&&(W=new _l,g[$]=W),W.getHandSpace()};function P($){const W=S.indexOf($.inputSource);if(W===-1)return;const it=g[W];it!==void 0&&(it.update($.inputSource,$.frame,c||o),it.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",N);for(let $=0;$<g.length;$++){const W=S[$];W!==null&&(S[$]=null,g[$].disconnect(W))}U=null,I=null,p.reset();for(const $ in u)delete u[$];t.setRenderTarget(M),d=null,h=null,m=null,s=null,v=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",O),s.addEventListener("inputsourceschange",N),w.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,lt=null,st=null;w.depth&&(st=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=w.stencil?fa:da,lt=w.stencil?ua:ar);const gt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(gt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new lr(h.textureWidth,h.textureHeight,{format:si,type:Ei,depthTexture:new qf(h.textureWidth,h.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const it={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new lr(d.framebufferWidth,d.framebufferHeight,{format:si,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N($){for(let W=0;W<$.removed.length;W++){const it=$.removed[W],lt=S.indexOf(it);lt>=0&&(S[lt]=null,g[lt].disconnect(it))}for(let W=0;W<$.added.length;W++){const it=$.added[W];let lt=S.indexOf(it);if(lt===-1){for(let gt=0;gt<g.length;gt++)if(gt>=S.length){S.push(it),lt=gt;break}else if(S[gt]===null){S[gt]=it,lt=gt;break}if(lt===-1)break}const st=g[lt];st&&st.connect(it)}}const z=new nt,G=new nt;function q($,W,it){z.setFromMatrixPosition(W.matrixWorld),G.setFromMatrixPosition(it.matrixWorld);const lt=z.distanceTo(G),st=W.projectionMatrix.elements,gt=it.projectionMatrix.elements,Lt=st[14]/(st[10]-1),F=st[14]/(st[10]+1),Dt=(st[9]+1)/st[5],k=(st[9]-1)/st[5],V=(st[8]-1)/st[0],B=(gt[8]+1)/gt[0],Q=Lt*V,H=Lt*B,j=lt/(-V+B),pt=j*-V;if(W.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pt),$.translateZ(j),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),st[10]===-1)$.projectionMatrix.copy(W.projectionMatrix),$.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const vt=Lt+j,C=F+j,E=Q-pt,Z=H+(lt-pt),rt=Dt*F/C*vt,ut=k*F/C*vt;$.projectionMatrix.makePerspective(E,Z,rt,ut,vt,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,W){W===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(W.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let W=$.near,it=$.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(it=p.depthFar)),R.near=y.near=T.near=W,R.far=y.far=T.far=it,(U!==R.near||I!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,I=R.far),R.layers.mask=$.layers.mask|6,T.layers.mask=R.layers.mask&3,y.layers.mask=R.layers.mask&5;const lt=$.parent,st=R.cameras;J(R,lt);for(let gt=0;gt<st.length;gt++)J(st[gt],lt);st.length===2?q(R,T,y):R.projectionMatrix.copy(T.projectionMatrix),Y($,R,lt)};function Y($,W,it){it===null?$.matrix.copy(W.matrixWorld):($.matrix.copy(it.matrixWorld),$.matrix.invert(),$.matrix.multiply(W.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(W.projectionMatrix),$.projectionMatrixInverse.copy(W.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=pa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function($){return u[$]};let K=null;function dt($,W){if(f=W.getViewerPose(c||o),_=W,f!==null){const it=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let lt=!1;it.length!==R.cameras.length&&(R.cameras.length=0,lt=!0);for(let F=0;F<it.length;F++){const Dt=it[F];let k=null;if(d!==null)k=d.getViewport(Dt);else{const B=m.getViewSubImage(h,Dt);k=B.viewport,F===0&&(t.setRenderTargetTextures(v,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(v))}let V=b[F];V===void 0&&(V=new On,V.layers.enable(F),V.viewport=new Ne,b[F]=V),V.matrix.fromArray(Dt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Dt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(k.x,k.y,k.width,k.height),F===0&&(R.matrix.copy(V.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),lt===!0&&R.cameras.push(V)}const st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=i.getBinding();const F=m.getDepthInformation(it[0]);F&&F.isValid&&F.texture&&p.init(F,s.renderState)}if(st&&st.includes("camera-access")&&x){t.state.unbindTexture(),m=i.getBinding();for(let F=0;F<it.length;F++){const Dt=it[F].camera;if(Dt){let k=u[Dt];k||(k=new $f,u[Dt]=k);const V=m.getCameraImage(Dt);k.sourceTexture=V}}}}for(let it=0;it<g.length;it++){const lt=S[it],st=g[it];lt!==null&&st!==void 0&&st.update(lt,W,c||o)}K&&K($,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),_=null}const ht=new Zf;ht.setAnimationLoop(dt),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}}const Ls=new wi,U2=new _e;function I2(n,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Bf(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,w,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),m(p,u)):u.isMeshPhongMaterial?(r(p,u),f(p,u)):u.isMeshStandardMaterial?(r(p,u),h(p,u),u.isMeshPhysicalMaterial&&d(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),_(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),x(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,w,M):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===yn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===yn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const w=t.get(u),M=w.envMap,v=w.envMapRotation;M&&(p.envMap.value=M,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),p.envMapRotation.value.setFromMatrix4(U2.makeRotationFromEuler(Ls)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,w,M){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*w,p.scale.value=M*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function f(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function m(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function h(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function d(p,u,w){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===yn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function x(p,u){const w=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N2(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){const v=M.program;i.uniformBlockBinding(w,v)}function c(w,M){let v=s[w.id];v===void 0&&(_(w),v=f(w),s[w.id]=v,w.addEventListener("dispose",p));const g=M.program;i.updateUBOMapping(w,g);const S=t.render.frame;r[w.id]!==S&&(h(w),r[w.id]=S)}function f(w){const M=m();w.__bindingPointIndex=M;const v=n.createBuffer(),g=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,g,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function m(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const M=s[w.id],v=w.uniforms,g=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,A=v.length;S<A;S++){const L=Array.isArray(v[S])?v[S]:[v[S]];for(let T=0,y=L.length;T<y;T++){const b=L[T];if(d(b,S,T,g)===!0){const R=b.__offset,U=Array.isArray(b.value)?b.value:[b.value];let I=0;for(let P=0;P<U.length;P++){const O=U[P],N=x(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+I,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,I),I+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,M,v,g){const S=w.value,A=M+"_"+v;if(g[A]===void 0)return typeof S=="number"||typeof S=="boolean"?g[A]=S:g[A]=S.clone(),!0;{const L=g[A];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return g[A]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function _(w){const M=w.uniforms;let v=0;const g=16;for(let A=0,L=M.length;A<L;A++){const T=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,b=T.length;y<b;y++){const R=T[y],U=Array.isArray(R.value)?R.value:[R.value];for(let I=0,P=U.length;I<P;I++){const O=U[I],N=x(O),z=v%g,G=z%N.boundary,q=z+G;v+=G,q!==0&&g-q<N.storage&&(v+=g-q),R.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=N.storage}}}const S=v%g;return S>0&&(v+=g-S),w.__size=v,w.__cache={},this}function x(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function p(w){const M=w.target;M.removeEventListener("dispose",p);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}class F2{constructor(t={}){const{canvas:e=pm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),x=new Int32Array(4);let p=null,u=null;const w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let g=!1;this._outputColorSpace=un;let S=0,A=0,L=null,T=-1,y=null;const b=new Ne,R=new Ne;let U=null;const I=new Xt(0);let P=0,O=e.width,N=e.height,z=1,G=null,q=null;const J=new Ne(0,0,O,N),Y=new Ne(0,0,O,N);let K=!1;const dt=new au;let ht=!1,$=!1;const W=new _e,it=new nt,lt=new Ne,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Lt(){return L===null?z:1}let F=i;function Dt(D,tt){return e.getContext(D,tt)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$h}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),F===null){const tt="webgl2";if(F=Dt(tt,D),F===null)throw Dt(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let k,V,B,Q,H,j,pt,vt,C,E,Z,rt,ut,ot,At,xt,wt,Ft,mt,Et,kt,Pt,_t,It;function X(){k=new q_(F),k.init(),Pt=new R2(F,k),V=new B_(F,k,t,Pt),B=new T2(F,k),V.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),Q=new j_(F),H=new f2,j=new A2(F,k,B,H,V,Pt,Q),pt=new H_(v),vt=new X_(v),C=new e1(F),_t=new k_(F,C),E=new $_(F,C,Q,_t),Z=new K_(F,E,C,Q),mt=new Z_(F,V,j),xt=new z_(H),rt=new d2(v,pt,vt,k,V,_t,xt),ut=new I2(v,H),ot=new m2,At=new y2(k),Ft=new F_(v,pt,vt,B,Z,d,l),wt=new E2(v,Z,V),It=new N2(F,Q,V,B),Et=new O_(F,k,Q),kt=new Y_(F,k,Q),Q.programs=rt.programs,v.capabilities=V,v.extensions=k,v.properties=H,v.renderLists=ot,v.shadowMap=wt,v.state=B,v.info=Q}X();const yt=new L2(v,F);this.xr=yt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const D=k.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=k.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(D){D!==void 0&&(z=D,this.setSize(O,N,!1))},this.getSize=function(D){return D.set(O,N)},this.setSize=function(D,tt,at=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,N=tt,e.width=Math.floor(D*z),e.height=Math.floor(tt*z),at===!0&&(e.style.width=D+"px",e.style.height=tt+"px"),this.setViewport(0,0,D,tt)},this.getDrawingBufferSize=function(D){return D.set(O*z,N*z).floor()},this.setDrawingBufferSize=function(D,tt,at){O=D,N=tt,z=at,e.width=Math.floor(D*at),e.height=Math.floor(tt*at),this.setViewport(0,0,D,tt)},this.getCurrentViewport=function(D){return D.copy(b)},this.getViewport=function(D){return D.copy(J)},this.setViewport=function(D,tt,at,ct){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,tt,at,ct),B.viewport(b.copy(J).multiplyScalar(z).round())},this.getScissor=function(D){return D.copy(Y)},this.setScissor=function(D,tt,at,ct){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,tt,at,ct),B.scissor(R.copy(Y).multiplyScalar(z).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(D){B.setScissorTest(K=D)},this.setOpaqueSort=function(D){G=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(D=!0,tt=!0,at=!0){let ct=0;if(D){let et=!1;if(L!==null){const bt=L.texture.format;et=bt===nu||bt===eu||bt===tu}if(et){const bt=L.texture.type,Ct=bt===Ei||bt===ar||bt===ha||bt===ua||bt===Kh||bt===Jh,Ot=Ft.getClearColor(),Nt=Ft.getClearAlpha(),Wt=Ot.r,qt=Ot.g,zt=Ot.b;Ct?(_[0]=Wt,_[1]=qt,_[2]=zt,_[3]=Nt,F.clearBufferuiv(F.COLOR,0,_)):(x[0]=Wt,x[1]=qt,x[2]=zt,x[3]=Nt,F.clearBufferiv(F.COLOR,0,x))}else ct|=F.COLOR_BUFFER_BIT}tt&&(ct|=F.DEPTH_BUFFER_BIT),at&&(ct|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ft.dispose(),ot.dispose(),At.dispose(),H.dispose(),pt.dispose(),vt.dispose(),Z.dispose(),_t.dispose(),It.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Yt),yt.removeEventListener("sessionend",se),Ce.stop()};function St(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const D=Q.autoReset,tt=wt.enabled,at=wt.autoUpdate,ct=wt.needsUpdate,et=wt.type;X(),Q.autoReset=D,wt.enabled=tt,wt.autoUpdate=at,wt.needsUpdate=ct,wt.type=et}function Mt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ft(D){const tt=D.target;tt.removeEventListener("dispose",ft),Rt(tt)}function Rt(D){Ht(D),H.remove(D)}function Ht(D){const tt=H.get(D).programs;tt!==void 0&&(tt.forEach(function(at){rt.releaseProgram(at)}),D.isShaderMaterial&&rt.releaseShaderCache(D))}this.renderBufferDirect=function(D,tt,at,ct,et,bt){tt===null&&(tt=st);const Ct=et.isMesh&&et.matrixWorld.determinant()<0,Ot=ws(D,tt,at,ct,et);B.setMaterial(ct,Ct);let Nt=at.index,Wt=1;if(ct.wireframe===!0){if(Nt=E.getWireframeAttribute(at),Nt===void 0)return;Wt=2}const qt=at.drawRange,zt=at.attributes.position;let ee=qt.start*Wt,he=(qt.start+qt.count)*Wt;bt!==null&&(ee=Math.max(ee,bt.start*Wt),he=Math.min(he,(bt.start+bt.count)*Wt)),Nt!==null?(ee=Math.max(ee,0),he=Math.min(he,Nt.count)):zt!=null&&(ee=Math.max(ee,0),he=Math.min(he,zt.count));const Pe=he-ee;if(Pe<0||Pe===1/0)return;_t.setup(et,ct,Ot,at,Nt);let xe,pe=Et;if(Nt!==null&&(xe=C.get(Nt),pe=kt,pe.setIndex(xe)),et.isMesh)ct.wireframe===!0?(B.setLineWidth(ct.wireframeLinewidth*Lt()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(et.isLine){let Vt=ct.linewidth;Vt===void 0&&(Vt=1),B.setLineWidth(Vt*Lt()),et.isLineSegments?pe.setMode(F.LINES):et.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else et.isPoints?pe.setMode(F.POINTS):et.isSprite&&pe.setMode(F.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)ma("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Vt=et._multiDrawStarts,Ee=et._multiDrawCounts,re=et._multiDrawCount,bn=Nt?C.get(Nt).bytesPerElement:1,xr=H.get(ct).currentProgram.getUniforms();for(let Sn=0;Sn<re;Sn++)xr.setValue(F,"_gl_DrawID",Sn),pe.render(Vt[Sn]/bn,Ee[Sn])}else if(et.isInstancedMesh)pe.renderInstances(ee,Pe,et.count);else if(at.isInstancedBufferGeometry){const Vt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ee=Math.min(at.instanceCount,Vt);pe.renderInstances(ee,Pe,Ee)}else pe.render(ee,Pe)};function ne(D,tt,at){D.transparent===!0&&D.side===ti&&D.forceSinglePass===!1?(D.side=yn,D.needsUpdate=!0,qi(D,tt,at),D.side=Ms,D.needsUpdate=!0,qi(D,tt,at),D.side=ti):qi(D,tt,at)}this.compile=function(D,tt,at=null){at===null&&(at=D),u=At.get(at),u.init(tt),M.push(u),at.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),D!==at&&D.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights();const ct=new Set;return D.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const bt=et.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){const Ot=bt[Ct];ne(Ot,at,et),ct.add(Ot)}else ne(bt,at,et),ct.add(bt)}),u=M.pop(),ct},this.compileAsync=function(D,tt,at=null){const ct=this.compile(D,tt,at);return new Promise(et=>{function bt(){if(ct.forEach(function(Ct){H.get(Ct).currentProgram.isReady()&&ct.delete(Ct)}),ct.size===0){et(D);return}setTimeout(bt,10)}k.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Kt=null;function Ve(D){Kt&&Kt(D)}function Yt(){Ce.stop()}function se(){Ce.start()}const Ce=new Zf;Ce.setAnimationLoop(Ve),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(D){Kt=D,yt.setAnimationLoop(D),D===null?Ce.stop():Ce.start()},yt.addEventListener("sessionstart",Yt),yt.addEventListener("sessionend",se),this.render=function(D,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(tt),tt=yt.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,tt,L),u=At.get(D,M.length),u.init(tt),M.push(u),W.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),dt.setFromProjectionMatrix(W,Si,tt.reversedDepth),$=this.localClippingEnabled,ht=xt.init(this.clippingPlanes,$),p=ot.get(D,w.length),p.init(),w.push(p),yt.enabled===!0&&yt.isPresenting===!0){const bt=v.xr.getDepthSensingMesh();bt!==null&&Gn(bt,tt,-1/0,v.sortObjects)}Gn(D,tt,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(G,q),gt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,gt&&Ft.addToRenderList(p,D),this.info.render.frame++,ht===!0&&xt.beginShadows();const at=u.state.shadowsArray;wt.render(at,D,tt),ht===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=p.opaque,et=p.transmissive;if(u.setupLights(),tt.isArrayCamera){const bt=tt.cameras;if(et.length>0)for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){const Nt=bt[Ct];Wn(ct,et,D,Nt)}gt&&Ft.render(D);for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){const Nt=bt[Ct];gn(p,D,Nt,Nt.viewport)}}else et.length>0&&Wn(ct,et,D,tt),gt&&Ft.render(D),gn(p,D,tt);L!==null&&A===0&&(j.updateMultisampleRenderTarget(L),j.updateRenderTargetMipmap(L)),D.isScene===!0&&D.onAfterRender(v,D,tt),_t.resetDefaultState(),T=-1,y=null,M.pop(),M.length>0?(u=M[M.length-1],ht===!0&&xt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Gn(D,tt,at,ct){if(D.visible===!1)return;if(D.layers.test(tt.layers)){if(D.isGroup)at=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(tt);else if(D.isLight)u.pushLight(D),D.castShadow&&u.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||dt.intersectsSprite(D)){ct&&lt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(W);const Ct=Z.update(D),Ot=D.material;Ot.visible&&p.push(D,Ct,Ot,at,lt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||dt.intersectsObject(D))){const Ct=Z.update(D),Ot=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),lt.copy(D.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),lt.copy(Ct.boundingSphere.center)),lt.applyMatrix4(D.matrixWorld).applyMatrix4(W)),Array.isArray(Ot)){const Nt=Ct.groups;for(let Wt=0,qt=Nt.length;Wt<qt;Wt++){const zt=Nt[Wt],ee=Ot[zt.materialIndex];ee&&ee.visible&&p.push(D,Ct,ee,at,lt.z,zt)}}else Ot.visible&&p.push(D,Ct,Ot,at,lt.z,null)}}const bt=D.children;for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++)Gn(bt[Ct],tt,at,ct)}function gn(D,tt,at,ct){const et=D.opaque,bt=D.transmissive,Ct=D.transparent;u.setupLightsView(at),ht===!0&&xt.setGlobalState(v.clippingPlanes,at),ct&&B.viewport(b.copy(ct)),et.length>0&&ai(et,tt,at),bt.length>0&&ai(bt,tt,at),Ct.length>0&&ai(Ct,tt,at),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Wn(D,tt,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ct.id]===void 0&&(u.state.transmissionRenderTarget[ct.id]=new lr(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?va:Ei,minFilter:er,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const bt=u.state.transmissionRenderTarget[ct.id],Ct=ct.viewport||b;bt.setSize(Ct.z*v.transmissionResolutionScale,Ct.w*v.transmissionResolutionScale);const Ot=v.getRenderTarget(),Nt=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(bt),v.getClearColor(I),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),gt&&Ft.render(at);const qt=v.toneMapping;v.toneMapping=gs;const zt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),u.setupLightsView(ct),ht===!0&&xt.setGlobalState(v.clippingPlanes,ct),ai(D,at,ct),j.updateMultisampleRenderTarget(bt),j.updateRenderTargetMipmap(bt),k.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Pe=tt.length;he<Pe;he++){const xe=tt[he],pe=xe.object,Vt=xe.geometry,Ee=xe.material,re=xe.group;if(Ee.side===ti&&pe.layers.test(ct.layers)){const bn=Ee.side;Ee.side=yn,Ee.needsUpdate=!0,pr(pe,at,ct,Vt,Ee,re),Ee.side=bn,Ee.needsUpdate=!0,ee=!0}}ee===!0&&(j.updateMultisampleRenderTarget(bt),j.updateRenderTargetMipmap(bt))}v.setRenderTarget(Ot,Nt,Wt),v.setClearColor(I,P),zt!==void 0&&(ct.viewport=zt),v.toneMapping=qt}function ai(D,tt,at){const ct=tt.isScene===!0?tt.overrideMaterial:null;for(let et=0,bt=D.length;et<bt;et++){const Ct=D[et],Ot=Ct.object,Nt=Ct.geometry,Wt=Ct.group;let qt=Ct.material;qt.allowOverride===!0&&ct!==null&&(qt=ct),Ot.layers.test(at.layers)&&pr(Ot,tt,at,Nt,qt,Wt)}}function pr(D,tt,at,ct,et,bt){D.onBeforeRender(v,tt,at,ct,et,bt),D.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(v,tt,at,ct,D,bt),et.transparent===!0&&et.side===ti&&et.forceSinglePass===!1?(et.side=yn,et.needsUpdate=!0,v.renderBufferDirect(at,tt,ct,et,D,bt),et.side=Ms,et.needsUpdate=!0,v.renderBufferDirect(at,tt,ct,et,D,bt),et.side=ti):v.renderBufferDirect(at,tt,ct,et,D,bt),D.onAfterRender(v,tt,at,ct,et,bt)}function qi(D,tt,at){tt.isScene!==!0&&(tt=st);const ct=H.get(D),et=u.state.lights,bt=u.state.shadowsArray,Ct=et.state.version,Ot=rt.getParameters(D,et.state,bt,tt,at),Nt=rt.getProgramCacheKey(Ot);let Wt=ct.programs;ct.environment=D.isMeshStandardMaterial?tt.environment:null,ct.fog=tt.fog,ct.envMap=(D.isMeshStandardMaterial?vt:pt).get(D.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&D.envMap===null?tt.environmentRotation:D.envMapRotation,Wt===void 0&&(D.addEventListener("dispose",ft),Wt=new Map,ct.programs=Wt);let qt=Wt.get(Nt);if(qt!==void 0){if(ct.currentProgram===qt&&ct.lightsStateVersion===Ct)return ba(D,Ot),qt}else Ot.uniforms=rt.getUniforms(D),D.onBeforeCompile(Ot,v),qt=rt.acquireProgram(Ot,Nt),Wt.set(Nt,qt),ct.uniforms=Ot.uniforms;const zt=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(zt.clippingPlanes=xt.uniform),ba(D,Ot),ct.needsLights=gr(D),ct.lightsStateVersion=Ct,ct.needsLights&&(zt.ambientLightColor.value=et.state.ambient,zt.lightProbe.value=et.state.probe,zt.directionalLights.value=et.state.directional,zt.directionalLightShadows.value=et.state.directionalShadow,zt.spotLights.value=et.state.spot,zt.spotLightShadows.value=et.state.spotShadow,zt.rectAreaLights.value=et.state.rectArea,zt.ltc_1.value=et.state.rectAreaLTC1,zt.ltc_2.value=et.state.rectAreaLTC2,zt.pointLights.value=et.state.point,zt.pointLightShadows.value=et.state.pointShadow,zt.hemisphereLights.value=et.state.hemi,zt.directionalShadowMap.value=et.state.directionalShadowMap,zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,zt.spotShadowMap.value=et.state.spotShadowMap,zt.spotLightMatrix.value=et.state.spotLightMatrix,zt.spotLightMap.value=et.state.spotLightMap,zt.pointShadowMap.value=et.state.pointShadowMap,zt.pointShadowMatrix.value=et.state.pointShadowMatrix),ct.currentProgram=qt,ct.uniformsList=null,qt}function bo(D){if(D.uniformsList===null){const tt=D.currentProgram.getUniforms();D.uniformsList=Mc.seqWithValue(tt.seq,D.uniforms)}return D.uniformsList}function ba(D,tt){const at=H.get(D);at.outputColorSpace=tt.outputColorSpace,at.batching=tt.batching,at.batchingColor=tt.batchingColor,at.instancing=tt.instancing,at.instancingColor=tt.instancingColor,at.instancingMorph=tt.instancingMorph,at.skinning=tt.skinning,at.morphTargets=tt.morphTargets,at.morphNormals=tt.morphNormals,at.morphColors=tt.morphColors,at.morphTargetsCount=tt.morphTargetsCount,at.numClippingPlanes=tt.numClippingPlanes,at.numIntersection=tt.numClipIntersection,at.vertexAlphas=tt.vertexAlphas,at.vertexTangents=tt.vertexTangents,at.toneMapping=tt.toneMapping}function ws(D,tt,at,ct,et){tt.isScene!==!0&&(tt=st),j.resetTextureUnits();const bt=tt.fog,Ct=ct.isMeshStandardMaterial?tt.environment:null,Ot=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:po,Nt=(ct.isMeshStandardMaterial?vt:pt).get(ct.envMap||Ct),Wt=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,qt=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),zt=!!at.morphAttributes.position,ee=!!at.morphAttributes.normal,he=!!at.morphAttributes.color;let Pe=gs;ct.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Pe=v.toneMapping);const xe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,pe=xe!==void 0?xe.length:0,Vt=H.get(ct),Ee=u.state.lights;if(ht===!0&&($===!0||D!==y)){const rn=D===y&&ct.id===T;xt.setState(ct,D,rn)}let re=!1;ct.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ee.state.version||Vt.outputColorSpace!==Ot||et.isBatchedMesh&&Vt.batching===!1||!et.isBatchedMesh&&Vt.batching===!0||et.isBatchedMesh&&Vt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Vt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Vt.instancing===!1||!et.isInstancedMesh&&Vt.instancing===!0||et.isSkinnedMesh&&Vt.skinning===!1||!et.isSkinnedMesh&&Vt.skinning===!0||et.isInstancedMesh&&Vt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Vt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Vt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Vt.instancingMorph===!1&&et.morphTexture!==null||Vt.envMap!==Nt||ct.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==xt.numPlanes||Vt.numIntersection!==xt.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==qt||Vt.morphTargets!==zt||Vt.morphNormals!==ee||Vt.morphColors!==he||Vt.toneMapping!==Pe||Vt.morphTargetsCount!==pe)&&(re=!0):(re=!0,Vt.__version=ct.version);let bn=Vt.currentProgram;re===!0&&(bn=qi(ct,tt,et));let xr=!1,Sn=!1,Eo=!1;const we=bn.getUniforms(),Ln=Vt.uniforms;if(B.useProgram(bn.program)&&(xr=!0,Sn=!0,Eo=!0),ct.id!==T&&(T=ct.id,Sn=!0),xr||y!==D){B.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",D.projectionMatrix),we.setValue(F,"viewMatrix",D.matrixWorldInverse);const _n=we.map.cameraPosition;_n!==void 0&&_n.setValue(F,it.setFromMatrixPosition(D.matrixWorld)),V.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&we.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,Sn=!0,Eo=!0)}if(et.isSkinnedMesh){we.setOptional(F,et,"bindMatrix"),we.setOptional(F,et,"bindMatrixInverse");const rn=et.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),we.setValue(F,"boneTexture",rn.boneTexture,j))}et.isBatchedMesh&&(we.setOptional(F,et,"batchingTexture"),we.setValue(F,"batchingTexture",et._matricesTexture,j),we.setOptional(F,et,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",et._indirectTexture,j),we.setOptional(F,et,"batchingColorTexture"),et._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",et._colorsTexture,j));const Un=at.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&mt.update(et,at,bn),(Sn||Vt.receiveShadow!==et.receiveShadow)&&(Vt.receiveShadow=et.receiveShadow,we.setValue(F,"receiveShadow",et.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Ln.envMap.value=Nt,Ln.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&tt.environment!==null&&(Ln.envMapIntensity.value=tt.environmentIntensity),Sn&&(we.setValue(F,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&mr(Ln,Eo),bt&&ct.fog===!0&&ut.refreshFogUniforms(Ln,bt),ut.refreshMaterialUniforms(Ln,ct,z,N,u.state.transmissionRenderTarget[D.id]),Mc.upload(F,bo(Vt),Ln,j)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Mc.upload(F,bo(Vt),Ln,j),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&we.setValue(F,"center",et.center),we.setValue(F,"modelViewMatrix",et.modelViewMatrix),we.setValue(F,"normalMatrix",et.normalMatrix),we.setValue(F,"modelMatrix",et.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const rn=ct.uniformsGroups;for(let _n=0,$c=rn.length;_n<$c;_n++){const Ts=rn[_n];It.update(Ts,bn),It.bind(Ts,bn)}}return bn}function mr(D,tt){D.ambientLightColor.needsUpdate=tt,D.lightProbe.needsUpdate=tt,D.directionalLights.needsUpdate=tt,D.directionalLightShadows.needsUpdate=tt,D.pointLights.needsUpdate=tt,D.pointLightShadows.needsUpdate=tt,D.spotLights.needsUpdate=tt,D.spotLightShadows.needsUpdate=tt,D.rectAreaLights.needsUpdate=tt,D.hemisphereLights.needsUpdate=tt}function gr(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(D,tt,at){const ct=H.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),H.get(D.texture).__webglTexture=tt,H.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:at,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,tt){const at=H.get(D);at.__webglFramebuffer=tt,at.__useDefaultFramebuffer=tt===void 0};const So=F.createFramebuffer();this.setRenderTarget=function(D,tt=0,at=0){L=D,S=tt,A=at;let ct=!0,et=null,bt=!1,Ct=!1;if(D){const Nt=H.get(D);if(Nt.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(F.FRAMEBUFFER,null),ct=!1;else if(Nt.__webglFramebuffer===void 0)j.setupRenderTarget(D);else if(Nt.__hasExternalTextures)j.rebindTextures(D,H.get(D.texture).__webglTexture,H.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const zt=D.depthTexture;if(Nt.__boundDepthTexture!==zt){if(zt!==null&&H.has(zt)&&(D.width!==zt.image.width||D.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(D)}}const Wt=D.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);const qt=H.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(qt[tt])?et=qt[tt][at]:et=qt[tt],bt=!0):D.samples>0&&j.useMultisampledRTT(D)===!1?et=H.get(D).__webglMultisampledFramebuffer:Array.isArray(qt)?et=qt[at]:et=qt,b.copy(D.viewport),R.copy(D.scissor),U=D.scissorTest}else b.copy(J).multiplyScalar(z).floor(),R.copy(Y).multiplyScalar(z).floor(),U=K;if(at!==0&&(et=So),B.bindFramebuffer(F.FRAMEBUFFER,et)&&ct&&B.drawBuffers(D,et),B.viewport(b),B.scissor(R),B.setScissorTest(U),bt){const Nt=H.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt.__webglTexture,at)}else if(Ct){const Nt=tt;for(let Wt=0;Wt<D.textures.length;Wt++){const qt=H.get(D.textures[Wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,at,Nt)}}else if(D!==null&&at!==0){const Nt=H.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,at)}T=-1},this.readRenderTargetPixels=function(D,tt,at,ct,et,bt,Ct,Ot=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=H.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt){B.bindFramebuffer(F.FRAMEBUFFER,Nt);try{const Wt=D.textures[Ot],qt=Wt.format,zt=Wt.type;if(!V.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!V.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=D.width-ct&&at>=0&&at<=D.height-et&&(D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(tt,at,ct,et,Pt.convert(qt),Pt.convert(zt),bt))}finally{const Wt=L!==null?H.get(L).__webglFramebuffer:null;B.bindFramebuffer(F.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(D,tt,at,ct,et,bt,Ct,Ot=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=H.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt)if(tt>=0&&tt<=D.width-ct&&at>=0&&at<=D.height-et){B.bindFramebuffer(F.FRAMEBUFFER,Nt);const Wt=D.textures[Ot],qt=Wt.format,zt=Wt.type;if(!V.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!V.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(tt,at,ct,et,Pt.convert(qt),Pt.convert(zt),0);const he=L!==null?H.get(L).__webglFramebuffer:null;B.bindFramebuffer(F.FRAMEBUFFER,he);const Pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await mm(F,Pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.deleteBuffer(ee),F.deleteSync(Pe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,tt=null,at=0){const ct=Math.pow(2,-at),et=Math.floor(D.image.width*ct),bt=Math.floor(D.image.height*ct),Ct=tt!==null?tt.x:0,Ot=tt!==null?tt.y:0;j.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,at,0,0,Ct,Ot,et,bt),B.unbindTexture()};const _r=F.createFramebuffer(),Sa=F.createFramebuffer();this.copyTextureToTexture=function(D,tt,at=null,ct=null,et=0,bt=null){bt===null&&(et!==0?(ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=et,et=0):bt=0);let Ct,Ot,Nt,Wt,qt,zt,ee,he,Pe;const xe=D.isCompressedTexture?D.mipmaps[bt]:D.image;if(at!==null)Ct=at.max.x-at.min.x,Ot=at.max.y-at.min.y,Nt=at.isBox3?at.max.z-at.min.z:1,Wt=at.min.x,qt=at.min.y,zt=at.isBox3?at.min.z:0;else{const Un=Math.pow(2,-et);Ct=Math.floor(xe.width*Un),Ot=Math.floor(xe.height*Un),D.isDataArrayTexture?Nt=xe.depth:D.isData3DTexture?Nt=Math.floor(xe.depth*Un):Nt=1,Wt=0,qt=0,zt=0}ct!==null?(ee=ct.x,he=ct.y,Pe=ct.z):(ee=0,he=0,Pe=0);const pe=Pt.convert(tt.format),Vt=Pt.convert(tt.type);let Ee;tt.isData3DTexture?(j.setTexture3D(tt,0),Ee=F.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(j.setTexture2DArray(tt,0),Ee=F.TEXTURE_2D_ARRAY):(j.setTexture2D(tt,0),Ee=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,tt.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,tt.unpackAlignment);const re=F.getParameter(F.UNPACK_ROW_LENGTH),bn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),xr=F.getParameter(F.UNPACK_SKIP_PIXELS),Sn=F.getParameter(F.UNPACK_SKIP_ROWS),Eo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),F.pixelStorei(F.UNPACK_SKIP_ROWS,qt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);const we=D.isDataArrayTexture||D.isData3DTexture,Ln=tt.isDataArrayTexture||tt.isData3DTexture;if(D.isDepthTexture){const Un=H.get(D),rn=H.get(tt),_n=H.get(Un.__renderTarget),$c=H.get(rn.__renderTarget);B.bindFramebuffer(F.READ_FRAMEBUFFER,_n.__webglFramebuffer),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,$c.__webglFramebuffer);for(let Ts=0;Ts<Nt;Ts++)we&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,H.get(D).__webglTexture,et,zt+Ts),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,H.get(tt).__webglTexture,bt,Pe+Ts)),F.blitFramebuffer(Wt,qt,Ct,Ot,ee,he,Ct,Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);B.bindFramebuffer(F.READ_FRAMEBUFFER,null),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(et!==0||D.isRenderTargetTexture||H.has(D)){const Un=H.get(D),rn=H.get(tt);B.bindFramebuffer(F.READ_FRAMEBUFFER,_r),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,Sa);for(let _n=0;_n<Nt;_n++)we?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Un.__webglTexture,et,zt+_n):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Un.__webglTexture,et),Ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,rn.__webglTexture,bt,Pe+_n):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,rn.__webglTexture,bt),et!==0?F.blitFramebuffer(Wt,qt,Ct,Ot,ee,he,Ct,Ot,F.COLOR_BUFFER_BIT,F.NEAREST):Ln?F.copyTexSubImage3D(Ee,bt,ee,he,Pe+_n,Wt,qt,Ct,Ot):F.copyTexSubImage2D(Ee,bt,ee,he,Wt,qt,Ct,Ot);B.bindFramebuffer(F.READ_FRAMEBUFFER,null),B.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ln?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Ee,bt,ee,he,Pe,Ct,Ot,Nt,pe,Vt,xe.data):tt.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,bt,ee,he,Pe,Ct,Ot,Nt,pe,xe.data):F.texSubImage3D(Ee,bt,ee,he,Pe,Ct,Ot,Nt,pe,Vt,xe):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,bt,ee,he,Ct,Ot,pe,Vt,xe.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,bt,ee,he,xe.width,xe.height,pe,xe.data):F.texSubImage2D(F.TEXTURE_2D,bt,ee,he,Ct,Ot,pe,Vt,xe);F.pixelStorei(F.UNPACK_ROW_LENGTH,re),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,xr),F.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Eo),bt===0&&tt.generateMipmaps&&F.generateMipmap(Ee),B.unbindTexture()},this.initRenderTarget=function(D){H.get(D).__webglFramebuffer===void 0&&j.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?j.setTextureCube(D,0):D.isData3DTexture?j.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?j.setTexture2DArray(D,0):j.setTexture2D(D,0),B.unbindTexture()},this.resetState=function(){S=0,A=0,L=null,B.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Gd={type:"change"},hu={type:"start"},ep={type:"end"},nc=new ru,Wd=new rs,k2=Math.cos(70*Se.DEG2RAD),Ge=new nt,xn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Al=1e-6;class O2 extends Qm{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:to.ROTATE,MIDDLE:to.DOLLY,RIGHT:to.PAN},this.touches={ONE:jr.ROTATE,TWO:jr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new cr,this._lastTargetPosition=new nt,this._quat=new cr().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _d,this._sphericalDelta=new _d,this._scale=1,this._panOffset=new nt,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new nt,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z2.bind(this),this._onPointerDown=B2.bind(this),this._onPointerUp=H2.bind(this),this._onContextMenu=Y2.bind(this),this._onMouseWheel=W2.bind(this),this._onKeyDown=X2.bind(this),this._onTouchStart=q2.bind(this),this._onTouchMove=$2.bind(this),this._onMouseDown=V2.bind(this),this._onMouseMove=G2.bind(this),this._interceptControlDown=j2.bind(this),this._interceptControlUp=Z2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gd),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ge.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<k2?this.object.lookAt(this.target):(Wd.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(Wd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Al||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Al||this._lastTargetPosition.distanceToSquared(this.target)>Al?(this.dispatchEvent(Gd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ge.copy(s).sub(this.target);let r=Ge.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function B2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function z2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function H2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ep),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function V2(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case to.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case to.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(hu)}function G2(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function W2(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(hu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ep))}function X2(n){this.enabled!==!1&&this._handleKeyDown(n)}function q2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case jr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case jr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case jr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case jr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(hu)}function $2(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function Y2(n){this.enabled!==!1&&n.preventDefault()}function j2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Bt=[-1,1],{hypot:K2,atan2:J2,acos:Xd,max:Ks,min:Qo,abs:zr}=Math,ys=n=>n|16777216,no=n=>Qo(1,Ks(0,n));function We(n){return n=no(n),n*n*(3-2*n)}function Jt(n,t,e,i){return We((n-t)/(e-t))*We((i-n)/(i-e))}function Wc(n,t,e=.5){const i=n-Math.floor(n);if(i<=e)return{x:(.5*e-i)*t,lift:0,pitch:0};const s=(i-e)/(1-e),r=Math.sin(Math.PI*s);return{x:(We(s)-.5)*t*e,lift:r*r,pitch:r*(.78*s-.54)}}function Xc(n){return We((n-.035)/.81)-.028*Jt(n,.835,.913,1)}function Q2(n){const t=n.children[0],e=[];function i(s){if(!s.userData.flexible){s instanceof He&&e.push(s);for(const r of s.children)i(r)}}return i(t),s=>{if(t.position.y=0,s<=0)return;n.updateWorldMatrix(!0,!0);let r=1/0;for(const o of e){const a=o.matrixWorld.elements,l=o.geometry.attributes.position.array;for(let c=0;c<l.length;c+=3){const f=l[c]*a[1]+l[c+1]*a[5]+l[c+2]*a[9]+a[13];f<r&&(r=f)}}t.position.y=(n.matrixWorld.elements[13]-r)/n.scale.y*We(s*7)}}function Qt(n,t=0,e=0,i=0){const s=new ri;return s.position.set(t,e,i),n.add(s),s}const qd=(n,t,e)=>(n+128<<16)+(t+128<<8)+e+128,Rl=[65536,256,1],$d=new Map,tM=new Nh({vertexColors:!0});class eM{cells=new Map;box(t,e,i,s,r=e,o=i,a=s){for(let l=Math.round(Qo(e,r));l<=Math.round(Ks(e,r));l++)for(let c=Math.round(Qo(i,o));c<=Math.round(Ks(i,o));c++)for(let f=Math.round(Qo(s,a));f<=Math.round(Ks(s,a));f++)this.cells.set(qd(l,c,f),t)}oval(t,e,i,s,r,o,a,l=2.35){for(let c=Math.ceil(e-r);c<=e+r;c++){const f=(zr(c-e)/r)**l;for(let m=Math.ceil(i-o);m<=i+o;m++){const h=f+(zr(m-i)/o)**l;if(!(h>1.001))for(let d=Math.ceil(s-a);d<=s+a;d++)h+(zr(d-s)/a)**l<=1.001&&this.cells.set(qd(c,m,d),t)}}}stroke(t,e,i,s=0,r=s){const o=i[0]-e[0],a=i[1]-e[1],l=i[2]-e[2],c=Ks(1,Math.ceil(Ks(zr(o),zr(a),zr(l))*1.35));for(let f=0;f<=c;f++){const m=f/c,h=s+m*(r-s),d=Math.round(e[0]+m*o),_=Math.round(e[1]+m*a),x=Math.round(e[2]+m*l);h<1?this.box(t,d,_,x):this.oval(t,d,_,x,h,h,h)}}repaint(t){for(const[e,i]of this.cells){const s=t((e>>16)-128,(e>>8&255)-128,(e&255)-128,i);s!==void 0&&this.cells.set(e,s)}}finish(t){const e=[],i=[],s=[],r=[];for(const[l,c]of this.cells){const f=(l>>16)-128,m=(l>>8&255)-128,h=(l&255)-128;let d=$d.get(c);d||(d=new Xt(c&16777215),$d.set(c,d));const _=Math.imul(f*991+m*30103+h*107,1597334677)>>>27,x=c>16777215?2.5:_<2?.86:_>29?1.11:1;for(let p=0;p<3;p++){const u=(p+1)%3,w=(p+2)%3;for(const M of Bt){const v=l+Rl[p]*M;if(this.cells.has(v))continue;const g=e.length/3;for(let S=0;S<4;S++){const A=S===1||S===2?1:-1,L=S>1?1:-1,T=Rl[u]*A,y=Rl[w]*L,b=+this.cells.has(v+T)+ +this.cells.has(v+y)+ +this.cells.has(v+T+y),R=x*(1-.105*b),U=.5*A,I=.5*L,P=.5*M;p===0&&e.push(f+P,m+U,h+I),p===1&&e.push(f+I,m+P,h+U),p===2&&e.push(f+U,m+I,h+P),i.push(p===0?M:0,p===1?M:0,p===2?M:0),s.push(d.r*R,d.g*R,d.b*R)}M===1?r.push(g,g+1,g+2,g,g+2,g+3):r.push(g,g+2,g+1,g,g+3,g+2)}}}const o=new mn;o.setAttribute("position",new Je(e,3)),o.setAttribute("normal",new Je(i,3)),o.setAttribute("color",new Je(s,3)),o.setIndex(r);const a=new He(o,tM);return a.castShadow=a.receiveShadow=!0,t.add(a),a}}function ae(n,t){const e=new eM;return t(e),e.finish(n)}function uu(n,t,e,i,s,r,o,a,l=0){const c=Qo(r+o-.001,Ks(.1,K2(i,s))),f=J2(i,s),m=Xd(Se.clamp((r*r+c*c-o*o)/(2*r*c),-1,1)),h=Xd(Se.clamp((o*o+c*c-r*r)/(2*o*c),-1,1));n.rotation.z=f+a*m,t.rotation.z=-a*(m+h),e.rotation.z=l-n.rotation.z-t.rotation.z}const{sin:en,cos:ta,PI:ea,abs:kh,sqrt:np}=Math,hs=2301221,jo=3482922,io=16772029,Oh=15385737,du=12486212,Qi=5399862,Us=7833674,Hr=3097394,Io=3558966,Cl=11250266,No=12167778;function ts(n,t,e,i,s){for(let r=1;r<e.length;r++){const o=(s-i)/(e.length-1);n.stroke(t,e[r-1],e[r],i+(r-1)*o,i+r*o)}}function nM(n,t){const e=new ri,i=Qt(e),s=Qt(i);i.rotation.y=-ea/2;const r=oi.croc.front*n/41;i.scale.set(r,t*n/14.5,r),ae(s,h=>{h.oval(No,0,-1.3,0,19.5,4.6,7.6),h.oval(Qi,0,0,0,19.8,5,8.1),h.oval(Us,-1,1.5,0,17.8,4.3,7.2),h.oval(Qi,13,.5,0,7.8,4.4,6.3);for(let d=-16;d<=14;d+=3){const _=1-(d/21)**2,x=Math.round(4.7*_+.6),p=Math.round(2+_*3.3);for(const u of Bt)h.box(Hr,d,p-1,u,d+1,p+1,u*2),h.box(Us,d+1,p+1,u,d+1,p+1,u*2),h.box(Io,d,p-2,u*x,d+1,p,u*(x-1)),h.box(Cl,d+1,p,u*x,d+1,p,u*(x-1)),h.stroke(d%2?Hr:Qi,[d,p-3,u*(x+1)],[d+1,-2,u*(x+2)]),h.box(No,d,-3,u*(x+1),d+1,-3,u*(x+1))}});const o=Qt(s,15,.35),a=Qt(o,2,-1.22);ae(o,h=>{h.oval(Qi,3,1,0,8.2,3.8,6.4),h.oval(Us,9,1,0,7.5,2.7,4.5),h.oval(Qi,15,.65,0,6.1,2.2,3.55,3.6),h.oval(Us,19,1,0,3.1,2.6,3.3),h.oval(6565673,10,-1,0,11.6,1,3.6,3.4);for(const d of Bt){h.oval(Hr,5,3.25,d*4.2,3.1,2.1,2.2),h.oval(Us,5,4.05,d*4.2,3.4,1.5,2.3),h.box(hs,5,2,d*6,7,4,d*6),h.box(15644218,5,3,d*6,7,3,d*6),h.box(hs,6,3,d*6),h.box(16770422,7,4,d*6),h.stroke(Cl,[4,5,d*6],[8,4,d*5],1,0),h.stroke(Io,[7,2,d*5],[14,1,d*3],1,.5),h.stroke(Cl,[10,3,d*2],[17,2,d*2]),h.box(Hr,19,3,2*d,20,3,2*d),h.box(hs,20,3,2*d),h.stroke(No,[5,0,d*6],[13,0,d*4]),h.box(No,14,0,d*3,21,0,d*3);for(let _=7;_<=21;_+=2){const x=_<10?5:_<13?4:3;h.box(io,_,-1,d*x,_,_===11||_===19?-3:-2,d*x)}}}),ae(a,h=>{h.oval(No,8,-1.5,0,11,1.6,4,3.2),h.oval(7418158,8,-.5,0,10.8,1,3.8,3.2),h.oval(13457989,8,0,0,8.4,.65,2.5);for(const d of Bt){h.stroke(Oh,[4,-2,d*4],[17,-2,d*3],1,1);for(let _=6;_<19;_+=2)h.box(io,_,-1,d*3,_,_===14?1:0,d*3)}});const l=[];let c=s;for(let h=0;h<3;h++){const d=Qt(c,h?-13:-15,h?-.42:0,0),_=[5.2,3.7,2.3,.45];ae(d,x=>{x.stroke(Qi,[0,0,0],[-14,-.5,0],_[h],_[h+1]);for(let p=0;p<=12;p+=3){const u=Math.round(_[h]+p*(_[h+1]-_[h])/13);for(const w of Bt){const M=Math.floor(u*.51)*w;x.box(Hr,-p,u-2,M,-p-1,u,M),x.box(Us,-p,u,M),x.box(Io,-p,-1,u*w,-p-1,0,u*w)}}}),c=d,l.push(d)}const f=Bt.flatMap(h=>Bt.map(d=>{const _=Qt(s,10.5*d,-.1,5*h),x=Qt(_,-2.5*d,-2.4,5*h),p=Qt(x,1.5,-2.57,h);return ae(_,u=>{u.stroke(Qi,[0,0,0],[-2.5*d,-2.4,h*5],3.2,2.35),u.stroke(Us,[0,1,h],[-2.5*d,-1,h*6],1,.6),u.box(Hr,-2*d,-2,6*h,-2*d,-1,7*h)}),ae(x,u=>u.stroke(Io,[0,0,0],[1.5,-2.6,h],2.24,1.55)),ae(p,u=>{u.oval(Qi,1,-.46,0,2.5,1,2.1);for(let w=-1;w<=1;w++)u.stroke(Io,[1,-1,0],[4-kh(w),-1,w*2],1,.7),u.box(du,5-kh(w),-1,w*2)}),{s:h,end:d,arm:_,wrist:x,foot:p}})),m=(h,d,_,x,p)=>{const u=1/np(n*e.scale.y),w=p==null?_*1.84*u:p/(i.scale.x*e.scale.x*14),M=w*2*ea,v=h==="dodge"?Jt(d,0,.5,.98):0,g=x==null?.8:no(x/(i.scale.y*e.scale.y*18)-.3),S=(h==="walk"?.78:h==="run"||h==="charge"?1:0)*We(d*8)*We((1-d)*6),A=h==="bite"||h==="charge"||h==="pounce",L=A?Jt(d,.32,.6,.92):0,T=A?Jt(d,.6,.755,1):0,y=A?Jt(d,0,.29,.52):0,b=A?Jt(d,.05,.43,.6):0,R=h==="swipe"?Jt(d,.05,.56,.92):0,U=h==="hit"?Jt(d,0,.28,1):0,I=h==="down"?1:h==="fall"?Xc(d):0,P=en(_*2.4)*(1-I);s.position.set(4+4*L-2.2*U-1.6*y-1.8*T,7.57+.1*P+S*(.72+.22*en(M*2))+1.5*L+.91*I+6.85*en(ea*I),1.8*v),s.rotation.set(I*2.93+.05*S*en(M),S*.105*en(M)+R*.52+.18*T-.09*y+.13*v,.06*L+.11*U),o.rotation.set(-.14*R+.28*T,.155*(1-I)*(1-L)-.15*S*en(M)+.26*R+.21*U,.097+.019*P+.35*b+(.16*g-.084)*L+.12*U-.065*y),a.rotation.z=-.165-.028*P-.51*b+.16*L-.12*U;for(let O=0;O<3;O++){const N=l[O];N.rotation.y=(.13+en(_*1.85-O*.65)*.12+.24*S*en(M-O*.69)+.34*R-.13*v-.13*T)*(1-I),N.rotation.z=(O===0?.105:O===1?.012:-.062)*(1-I)-.044*L}for(const{arm:O,wrist:N,foot:z,s:G,end:q}of f){const J=Wc(w+(G===q?0:.5),14),Y=S*J.x/3.5,K=J.lift*S+(G===1?.5:0)*v;O.rotation.y=.58*G*Y,O.rotation.x=G*(.28*K-.6*I)-s.rotation.x*(1-I)**7,N.rotation.z=.35*Y+.42*K+.41*I,z.rotation.z=-.38*Y-.23*K}};return m("idle",0,0),{root:e,pose:m}}const iM={muskox:[5256755,2891814,8410428,13080156],ibex:[11630918,5911851,13539679,15586720],elk:[12544309,5910566,14651714,16767893]};function sM(n,t){for(const e of Bt)if(t==="muskox")n.oval(Oh,2,5,3*e,4.6,2.6,3.6,3),n.stroke(io,[4,6,e],[3,6,6*e],1.7,1.5),ts(n,Oh,[[2,5,5*e],[0,4,8*e],[-1,0,9*e],[1,-4,10*e]],2.6,1.6),ts(n,io,[[1,-4,10*e],[4,-5,11*e],[7,-3,12*e],[8,1,12*e]],1.85,.65),n.stroke(jo,[8,0,12*e],[8,2,12*e]);else if(t==="ibex"){let i=[0,4,e*2.5];for(let s=1;s<=22;s++){const r=s*1.95/22,o=[-.24-15*(1-ta(r)),4+15*en(r),e*(2.5+.38*s)],a=2.44-.075*s;n.stroke(s<4?6899762:9265725,i,o,a+.08,a),s%2===0&&s<18&&n.oval(12817499,o[0]+ta(r)*a*.74,o[1]+en(r)*a*.74,o[2],1.01,1.14,a+.11),i=o}n.stroke(5585456,i,[-22,16,11*e])}else ts(n,7817521,[[0,4,2*e],[1,7,4*e],[-1,10,6*e],[-5,13,8*e],[-11,16,10*e]],1.95,1.45),ts(n,11301437,[[-11,16,10*e],[-16,19,11*e],[-18,22,11*e]],1.45,.61),ts(n,11102780,[[1,7,4*e],[6,8,5*e],[8,11,6*e]],1.55,.69),ts(n,12288073,[[-3,11,7*e],[-1,15,8*e],[-1,18,8*e]],1.54,.69),ts(n,11301437,[[-8,14,9*e],[-6,19,11*e],[-7,22,11*e]],1.66,.69),ts(n,12944452,[[-13,17,10*e],[-12,20,10*e],[-13,23,10*e]],1.5,.62),n.stroke(io,[-16,19,11*e],[-20,19,13*e],1.05,.49),n.stroke(du,[1,5,3*e],[-1,9,5*e],1.26,1.06)}function rM(n,t,e){const i=n==="muskox",s=n==="elk",[r,o,a,l]=iM[n],c=new ri,f=Qt(c),m=Qt(f);f.rotation.y=-ea/2;const h=i?20.5:s?26:22.5,d=i?34:s?34.5:31;f.scale.setScalar(e*t/d);const _=Qt(m,i?11:10,i?2:3),x=Qt(_,i?10:s?11:8,i?1:s?10.2:7.75),p=Qt(m,i?-19:-16,3);ae(m,g=>{if(i){g.oval(o,-1,-1,0,20.8,11.3,9.9,2.66),g.oval(r,6,1,0,14.5,12,10.6,2.52),g.oval(a,-4,5,0,14.9,5.6,9.2),g.oval(l,-6,7.3,0,10.1,3.7,6.7);for(const S of Bt)for(let A=0;A<18;A++){const L=-18+A*2,T=S*(10.35-3.2*(kh(L)/19)**4),y=4.8+2.7*en(A*.62)+.17*L,b=-13+1.95*ta(A*2.7);g.stroke(A%3?r:o,[L,y,T-1*S],[L-.35,b,T],2.38,.61),g.stroke(A%4===0?4730668:6833462,[L,y,T],[L-1,y-5-A%4,T+1*S],1.53,.56),A<13&&g.stroke(a,[L,6,T-S*3],[L-1,2+2.1*ta(A*1.5),T],1.51,.7)}}else{g.oval(r,-1,0,0,17.2,7.3,6.6,2.45),g.oval(a,-4,2,0,14.1,5.8,6.4),g.oval(l,-1,-4.6,0,12.4,3.5,5.6),g.oval(r,-10,0,0,8.7,7.6,6.55),g.oval(l,-15,1.2,0,4.2,5.3,5.55),g.oval(r,9,0,0,8,8.45,6.5),g.stroke(s?o:7684135,[9,7,0],[-13,7.5,0],1.2,.58);for(const S of Bt)g.stroke(a,[-12,5,S*4],[-2,5,S*5],1.21,.59),g.stroke(9327151,[8,-5,S*5],[-5,-5,S*5],1,.8),g.stroke(l,[-10,-3,S*5],[-12,2,6*S],1.21,.6)}}),ae(_,g=>{const S=x.position.x,A=x.position.y;g.stroke(s||i?o:r,[0,0,0],[S,A,0],i?9:6.4,i?6:3.6),g.stroke(i?r:s?7815211:a,[2,1,0],[S,A+1,0],i?7:5,i?5:3);for(const L of Bt)for(let T=0;T<5;T++){const y=T/5,b=i?11:s?6.8:4.9,R=L*((i?8:5)-y*2);g.stroke(T%2?s?7618088:r:o,[S*y,A*y+1,R],[S*y-2,A*y-b,R],i?2.95:1.96,.51)}}),ae(x,g=>{const S=i?6:4,A=i?3810600:s?8995621:r;g.oval(A,1,0,0,i?7:5.4,S+1,S),g.stroke(i?r:12023617,[3,-.5,0],[8,-3,0],i?5.4:3.25,i?3.8:2.35),g.oval(i?9593668:l,8,-3,0,3.65,i?3.55:2.46,i?4.5:2.85),g.oval(hs,10,-2.3,0,1.95,i?2.3:1.4,i?3.5:2.18,2.8),g.box(jo,9,-4,i?-3:-2,11,-4,i?3:2),n==="ibex"&&(g.stroke(o,[5,-4,0],[4,-10,0],2.3,.61),g.stroke(jo,[6,-5,1],[4,-9,1],1.21,.64));for(const L of Bt)g.stroke(i?r:o,[-2,2,L*(S-1)],[-5,i?2:5,L*(S+4)],2.65,1),g.stroke(i?a:l,[-2,3,L*S],[-4,i?3:5,L*(S+3)],1.34,.49),g.stroke(i?a:l,[3,3,L*(S-1)],[7,0,L*(S-2)],1,.69),g.stroke(i?10251592:l,[3,-1,L*S],[7,-3,L*(S-2)]),g.box(hs,2,0,L*S,4,1,L*S),g.box(16491316,3,0,L*S),g.box(16768923,2,1,L*S),i&&(g.box(hs,3,0,6*L,5,2,6*L),g.box(du,4,1,6*L),g.box(io,5,1,6*L)),g.box(1381147,11,-2,L*(i?3:1));sM(g,n)}),ae(p,g=>{g.stroke(i?o:l,[0,0,0],[-4,i?-7:s?-3:2,0],2.5,1.16),g.stroke(i?hs:o,[-1,1,0],[-5,i?-9:s?-2:3,0],1.38,.63)});const u=(h-1.95)*.49,w=(h-1.95)*.51,M=Bt.flatMap(g=>Bt.map(S=>{const A=S===1,L=(A?1:-1)*(i?11.5:10),T=Qt(m,L,0,g*(i?6.2:4.1)),y=Qt(T,0,-u),b=Qt(y,0,-w),R=i?4.45:A?2.96:3.75;return ae(T,U=>{U.oval(r,0,-1,0,R+1,u*.77,R),U.stroke(i?o:r,[0,-1,0],[0,-u,0],R,R*.5),U.stroke(i?r:a,[-.3,2,R*g*.65],[.3,-u*.65,R*.67*g],R*.53,.45),U.oval(o,0,-u,0,R*.57,2.2,R*.56)}),ae(y,U=>{const I=i?2.3:1.6;U.stroke(i?l:o,[0,0,0],[0,-w,0],I+.24,I-.3),U.stroke(i?a:r,[.5,-1,g],[.5,-w*.57,g],I*.67,.65),U.oval(jo,0,-w+1,0,I+.1,1.64,I)}),ae(b,U=>{for(const I of Bt)U.oval(hs,.76,-.9,I*.84,i?2.57:2.16,1.31,i?1.3:1.04,3.3);U.box(5718074,0,0,-1,2,0,1),U.box(jo,2,-1,0)}),{s:g,end:S,x:L,thigh:T,shin:y,foot:b}})),v=(g,S,A,L,T)=>{const y=h*(g==="walk"?1.1:i?1.47:1.86),b=T==null?A*(i?1.63:2.21)/np(t*c.scale.y):T/(y*f.scale.x*c.scale.x),R=b*2*ea,U=g==="dodge"?Jt(S,.03,.5,.96):0,I=L==null?0:no(L/((h+10)*f.scale.y*c.scale.y))-.72,P=(g==="walk"?.78:g==="run"||g==="charge"?1:0)*We(S*8)*We((1-S)*6),O=g==="charge"||g==="bite",N=O?Jt(S,.19,.6,.94):0,z=O?Jt(S,.6,.74,.98):0,G=O?Jt(S,0,.28,.58):0,q=g==="swipe"||g==="kick"?Jt(S,.07,.6,.98):0,J=g==="hit"?Jt(S,0,.21,.94):0,Y=g==="hit"?Jt(S,.14,.5,1):0,K=g==="down"?1:g==="fall"?Xc(S):0,dt=en(A*2.4)*(1-K),ht=.028*P*en(2*R)-.067*N+.14*J+.25*q,$=h+.18*dt-P*(.96+.97*ta(2*R))-(i?2.1:2.7)*G-1.1*N-2.4*U-2*Y;m.position.set(1.72*N+2.3*q-1.7*J-1.4*G+.9*z,$*(1-K)+(i?14.42:7.9)*K+(i?13:19)*K*(1-K),2*U),m.rotation.set(1.53*K+.105*U,.115*J+.17*U-.08*z,ht),_.rotation.z=.021*dt-.035*P-(i?.16:.48)*N-.12*G+.14*J+.105*q-.19*K+.13*z+.14*I*N-.14*U,x.rotation.z=.02*dt-(i?.22:s?.37:.43)*N-.16*G+.09*q-.17*K+.19*z+.17*I*N-.09*Y,x.rotation.y=(i?.34:s?.13:.2)*(1-K)*(1-N)*(1-P)+.039*en(A*1.4)*(1-K)+.12*J,x.rotation.x=K*(i?-.5:-.73),p.rotation.y=.21*en(3*A)*(1-K),p.rotation.z=-.17*P-.06*dt+.12*K;for(const{s:W,end:it,x:lt,thigh:st,shin:gt,foot:Lt}of M){const F=Wc(b+(W===it?0:.5),y,g==="walk"?.54:.4),Dt=F.lift*P,k=(it*1.55+W*(it>0?1.8:2.3))*(1-P)+F.x*P+1.4*G,V=$-2.5+lt*en(ht)-Dt*(i?3.9:6);if(uu(st,gt,Lt,k,V,u,w,-it,F.pitch*P),st.rotation.z-=ht,it===1){const B=q*(W<0?1:.52);st.rotation.z+=(1.39-st.rotation.z)*B,gt.rotation.z+=(-.08-gt.rotation.z)*B,Lt.rotation.z+=(-1.13-Lt.rotation.z)*B}st.rotation.z+=K*(it*.47+.16*W-st.rotation.z),gt.rotation.z+=K*(it*.39-gt.rotation.z),Lt.rotation.z+=K*(-it*.53-Lt.rotation.z)}};return v("idle",0,0),{root:c,pose:v}}function oM(n,t){const e=oi[n].shoulder/100;return n==="croc"?nM(t,e):rM(n,t,e)}const li=2431268,an=4797242,Yn=8463653,Mn=12468263,ic=15029799,ke=14584102,Fo=16763217,sc=ys(16759861),es=ys(16730891),Is=1519426,hi=3624291,Vr=6124676,Yd=10399674,ns=7845571,ko=11196630,ui=4685457,qr=15793407,Fi=12836587,ki=1275264,$s=1756354,$r=ys(5439474),Pl=5389363;function Dl(n,t,e,i,s,r,o){n.stroke(ki,[t,e,i],[t+s,e+r,i+o],2.2,.4),n.stroke($s,[t+1,e+1,i],[t+s,e+r,i+o],1.35,.4),n.stroke($r,[t+1,e+2,i],[t+s,e+r,i+o])}const aM={head(n){n.oval(li,0,0,0,4.7,5.3,4.3,3.5),n.oval(Yn,-1,1,0,4.7,4.9,4.5,3.1),n.oval(Mn,0,3,0,4.7,3.3,4.1,3.6),n.oval(li,3,0,0,2.3,2.7,4,3.3),n.stroke(an,[4,3,0],[-6,5,0],2,.9),n.stroke(ic,[3,5,0],[-5,6,0],1,.4);for(const t of Bt)n.stroke(ke,[5,1,t],[1,3,4*t],1,1),n.stroke(Fo,[5,2,t],[2,3,4*t]),n.stroke(ys(16772488),[5,0,t],[5,0,t*3]),n.box(es,4,0,4*t,3,0,4*t),n.stroke(Mn,[1,0,4*t],[4,-4,2*t],1.6,1),n.stroke(Fo,[2,-1,4*t],[4,-4,t]),n.stroke(an,[0,1,4*t],[-4,4,5*t],1.3,.6),n.stroke(ke,[0,1,5*t],[-6,4,5*t],1,.5),n.box(es,0,1,5*t);n.oval(an,4,-3,0,1.6,1.6,2.3),n.box(ke,5,-4,-1,5,-3,1),n.box(li,5,-3,0),n.box(Fo,5,1,0,5,4,0)},ribbon(n){n.stroke(Yn,[1,0,0],[-4,2,0],2,1.6),n.stroke(Mn,[-3,2,0],[-9,1,0],1.7,.5),n.stroke(ic,[-2,3,0],[-7,3,0],1,.5),n.stroke(ke,[-2,0,0],[-7,-1,0])},chest(n){n.oval(an,0,16,0,3.3,4.7,3.6),n.oval(li,0,9,0,4.2,9.1,6,3),n.oval(Yn,-.7,12,0,4.2,5,7.5,3);for(const t of Bt){n.oval(Mn,2.8,13,3.5*t,2.6,3.4,3.5,3.4),n.stroke(ic,[5,13,2*t],[4,15,6*t],1.1,.4),n.stroke(ke,[5,11,t],[4,13,6*t],1,.7),n.stroke(Fo,[5,10,t],[4,12,6*t]),n.stroke(es,[5,12,2*t],[5,14,5*t]),n.stroke(sc,[5,13,2*t],[4,15,4*t]);for(let e=0;e<3;e++){const i=4+e*2;n.stroke(e===2?Mn:Yn,[4,i,t],[3,i+1,5*t],1,1),n.stroke(ke,[4,i,2*t],[3,i+1,5*t]),n.stroke(an,[-4,i,0],[-3,i+1,t*5],1,1)}n.stroke(Mn,[-4,15,2*t],[-5,9,5*t],1.2,.8),n.stroke(ke,[-4,15,2*t],[-5,10,5*t])}n.stroke(li,[5,9,0],[5,15,0],1.5,1),n.stroke(es,[6,10,0],[6,14,1],1,.7),n.stroke(sc,[6,10,0],[6,12,0]),n.oval(an,0,17,0,4.2,1.4,5.9,3),n.box(ke,3,17,-3,4,17,3)},belt(n){n.oval(li,0,-1,0,4.5,4.2,5.6,3);for(const t of Bt)n.box(Yn,-3,-5,4*t,3,0,5*t),n.box(Mn,-2,-3,5*t,2,-1,6*t),n.box(ke,-2,-4,5*t,2,-4,6*t),n.stroke(an,[-3,0,t*3],[-5,-7,4*t],1.9,1.1);n.box(an,4,-5,-2,5,1,2),n.box(ke,5,-5,-2,5,-5,2),n.oval(an,0,1,0,5.5,1.7,6.4,4),n.box(ke,5,0,-2,5,2,2),n.box(Yn,6,1,-1,6,1,1),n.box(sc,6,1,0)},scarf(n){n.stroke(Yn,[0,0,0],[-6,-6,1],1.7,1.1),n.stroke(Mn,[-5,-6,1],[-10,-8,1],1,.5),n.stroke(ke,[-3,-3,2],[-8,-7,2])},arm(n,t){n.oval(li,0,-5,0,2.6,5.4,2.5),n.oval(an,0,-1,0,3.8,4.4,3.4,3),n.oval(ke,0,-1,0,4.1,3.1,3.7,3),n.oval(Yn,0,.4,0,4.2,3,3.9,3),n.oval(Mn,0,1,t,3.8,2.6,3.3,3),n.stroke(ic,[2,2,3*t],[-2,2,3*t],1,.4),n.stroke(ke,[2,-1,4*t],[-3,1,4*t]),n.stroke(es,[2,0,4*t],[-2,2,4*t]),n.oval(Yn,0,-5,0,2.8,1.6,2.6,3.5),n.box(ke,-1,-6,2*t,1,-6,2*t)},fist(n,t){n.oval(an,0,-3,0,3.1,5,3,3.5),n.oval(Yn,0,-4,0,3.3,3.4,3.2,3),n.oval(Mn,0,-3,0,3.2,2.2,3.3,3),n.oval(ke,0,-6,0,3.3,1.2,3.2,4),n.stroke(es,[-1,-5,3*t],[1,-3,3*t],1,.5),n.stroke(sc,[0,-4,4*t],[-1,-2,3*t]),n.oval(li,0,-9,0,2.9,2.8,2.8,4),n.box(Mn,-2,-10,-2,2,-8,2),n.box(an,2,-9,-2*t,3,-8,-t);for(let e=-2;e<=2;e+=2)n.box(ke,-2,-11,e,1,-10,e),n.box(Fo,1,-11,e);n.box(es,-1,-8,2*t,1,-8,2*t)},thigh(n,t){n.oval(li,0,-6,0,3,6.7,2.8,3.1),n.oval(an,.5,-6,1*t,2.8,4.5,2.3,3),n.stroke(Mn,[1,-4,3*t],[2,-8,2*t],1,.6),n.box(ke,2,-8,2*t)},shin(n,t){n.oval(an,0,-6,0,2.5,6.4,2.5,3.5),n.oval(Yn,.5,-5,0,2.6,4.3,2.8,3.5),n.oval(Mn,1,-.3,0,2.5,2.8,2.8,3),n.stroke(ke,[3,-1,0],[2,-8,0],1.2,.6),n.stroke(es,[1,-2,2*t],[1,-7,2*t]),n.oval(ke,0,-9,0,2.6,1.2,2.4,3.4)},foot(n){n.oval(an,1,-.4,0,4.7,2.1,2.5,3.8),n.box(li,-2,-2,-2,5,-2,2),n.box(Mn,3,-1,-2,5,0,2),n.box(ke,5,-1,-2,5,-1,2)}},cM={head(n){n.oval(ui,0,0,0,4.9,5.1,4.7,3.2),n.oval(ns,2,0,0,3,4.3,4.4,3.6),n.oval(ko,3,-2,0,2.2,2.6,3.1,3),n.box(ui,5,-3,-2,5,-3,2),n.box(ko,5,-1,-1,6,0,1);for(const t of Bt){n.box(Is,4,0,t,5,1,3*t),n.box($r,5,0,2*t,5,0,3*t),n.stroke(Fi,[5,1,t],[3,2,4*t],1.2,.6),n.box(ui,0,-1,4*t,1,1,5*t),n.stroke(qr,[1,1,4*t],[2,-3,4*t],1.4,1.2),n.stroke(Fi,[2,-3,4*t],[4,-6,2*t],1.7,.7),n.stroke(qr,[4,-4,2*t],[4,-6,0],1.6,.6),n.stroke(Fi,[-2,3,4*t],[-4,-1,4*t],1.6,1.2),n.box(ki,-4,-2,4*t,-3,-2,5*t);for(let e=0;e<4;e++)n.oval(Ll(e),4+e%2,-3-e*2,3*t,1.35,1.65,1.35);n.box(ki,4,-8,2*t,5,-8,4*t),n.box($s,5,-8,4*t)}n.oval(Fi,-2,2,0,4.3,4,4.7,3);for(let t=-2;t<=2;t++)n.stroke(Ll(t),[2,4,t*2],[-5,5-Math.abs(t),t*2],1.6,1);n.oval(qr,-2,5,0,4,1.7,2.3),n.stroke(qr,[1,4,2],[4,2,3],1.4,.6)},ribbon(n){for(const t of Bt){for(let e=0;e<8;e++){const i=-1-Math.round(e*1.1),s=1-2*e,r=t*(2+e%2)+1;n.oval(Ll(e),i,s,r,1.8,1.7,1.7),(e===1||e===4||e===6)&&n.oval(ki,i,s-.8,r,1.9,.9,1.6,3)}n.stroke(qr,[-9,-13,3*t+1],[-10,-16,4*t+1],1.7,.6)}},chest(n){n.oval(ui,0,16,0,3.8,4.6,3.8),n.oval(ui,0,9,0,4.8,8.1,6.5),n.oval(ns,0,12,0,4.9,5.7,8.4),n.oval(ns,1,5,0,3.2,5.8,4.9);for(const t of Bt){n.oval(ko,3,12,3.6*t,2.7,3.3,3.7,3),n.stroke(Fi,[5,14,t],[3,15,t*6]),n.oval(ns,-2,10,5*t,2.7,5,2.9);for(let e=4;e<=8;e+=2)n.oval(ns,4,e,1.5*t,1.3,1.1,1.6);n.stroke(hi,[-4,8,3*t],[-4,15,6*t],2,2.5),Dl(n,-4,14,5*t,-1,5,2*t)}for(let t=3;t<17;t++){const e=Math.round(-5+(t-3)*.81),i=t<10?5:t<15?6:4;n.box(Is,i-1,t,e-2,i,t,e+1),n.box(hi,i,t,e-1,i,t,e),n.box(Vr,i,t,e+1)}n.oval(hi,5,13,4,2,3,3,3),n.oval(ki,7,13,4,1.1,2,2),n.box($r,8,12,4,8,14,4),n.box($s,8,13,3,8,13,5)},belt(n){n.oval(Is,0,-1,0,4.9,4.3,6.4,3),n.oval(Pl,0,1,0,5.1,2.6,6.6,3.8),n.box(ki,4,-6,-3,5,1,3);for(const t of Bt)n.stroke(Vr,[3,0,5*t],[2,-5,6*t],2,1.6),n.stroke(hi,[0,0,6*t],[-1,-4,6*t],1.6,1.4),n.stroke($s,[5,-4,3*t],[5,-7,t]),n.box(Fi,-2,1,6*t,2,1,6*t);n.oval(hi,5,1,0,1.8,2.1,2.6,3),n.box($s,7,0,0,7,2,0),n.box($r,7,1,0)},scarf(n){n.stroke(ki,[0,0,0],[-3,-8,0],1.9,.7),n.stroke(ui,[-1,0,-2],[-6,-7,-2],1.5,.5),n.stroke(Fi,[-3,-5,1],[-4,-8,0])},arm(n,t){n.oval(ns,0,-4,0,3.6,5.9,3.2),n.oval(ko,1,-5,t,2.5,3.7,2.2),n.oval(Is,0,-.8,0,4.7,4.1,4.6,3),n.oval(hi,0,.6,0,4.8,4.1,4.3,3.1),n.oval(Vr,-1,2,t,3.6,2.4,3.4,3),n.stroke(Yd,[3,1,3*t],[0,3,4*t],1,.5),n.stroke($s,[2,0,4*t],[-2,-2,4*t]),Dl(n,-1,2,t*2,-3,t>0?6:4,2*t),Dl(n,1,2,3*t,0,4,2*t),n.oval(Pl,0,-7,0,3.1,1.3,2.8,3)},fist(n,t){n.oval(ui,0,-.5,0,2.8,3.4,2.8),n.oval(Is,0,-4,0,3.5,3.7,3.6,3),n.oval(hi,0,-4,0,3.7,2.6,3.6,3.5),n.oval(Vr,0,-4,3*t,2,2.4,1.3,3),n.stroke($s,[0,-6,t*4],[1,-4,t*4]),n.stroke($r,[1,-4,t*4],[0,-2,t*4]),n.oval(ns,.3,-9,0,3.1,2.7,2.9,3.5),n.box(ko,-2,-11,-2,1,-10,2);for(const e of[-1,1])n.box(ui,1,-11,e,1,-10,e);n.box(ui,2,-9,-2*t,3,-8,-t),n.box(Fi,-1,-11,0,1,-11,1)},thigh(n,t){n.oval(hi,0,-4,0,3.5,5.3,3.5),n.oval(ui,0,-8,0,3.1,4.7,2.9),n.stroke(ns,[2,-5,t*2],[2,-10,t],1.4,.6)},shin(n,t){n.oval(Is,0,-6,0,3.1,6,3,3.5),n.oval(hi,0,-5,0,3.1,4.4,3.3,3.4),n.oval(Vr,1,0,0,3.2,2.7,3.1,3),n.stroke(Yd,[3,1,0],[3,-7,0],1,.6),n.stroke(ki,[1,-2,t*3],[0,-6,t*3],1,.5),n.box($r,1,-4,3*t),n.oval(Pl,0,-9,0,2.8,1.6,2.9,3.5)},foot(n){n.oval(hi,1,-.5,0,5,2.2,2.9,3.4),n.box(Is,-3,-2,-2,5,-2,2),n.box(Vr,3,-1,-2,5,0,2),n.box(ki,2,0,-2,2,0,2)}};function Ll(n){return n%2?qr:Fi}const vn=9868442,Qn=6841714,hn=12632779,Rn=16183521,ln=3420732,Dc=11768695,lM=5326663,Ns=2235428,hM=[vn,Qn,hn,Rn,ln];function uM(n){n.oval(Qn,-2,-1,0,20,10.3,9.4),n.oval(vn,-2,.3,0,20.2,10.5,10.3),n.oval(vn,-13,-.2,0,9.6,10.3,9.4),n.oval(vn,11,-.3,0,9.5,10.3,10),n.oval(hn,-2,4.7,0,18.3,5.95,9.55),n.oval(vn,12,3,0,10.5,7.6,10.1),n.oval(hn,11,6,0,8,4.27,9),n.oval(Rn,15,-1,0,6.4,8.9,8),n.oval(Dc,-3,-7,0,16,4.5,8.6);for(const t of Bt){for(let e=-16;e<=13;e+=3){const i=(e<-11?8:9)*t;n.stroke(e%2?vn:Dc,[e,-3,i],[e-2,-9+Math.sin(e),i-t],2.1,.5),n.stroke(e%2?hn:vn,[e,3,i],[e-2,-2,i+t],1.65,.5)}for(const e of[-15,-10,-5,0])n.stroke(Qn,[e,8,6*t],[e-2,4,9*t],1,.4),n.stroke(Qn,[e-2,4,9*t],[e-3,0,(e<-12?9:10)*t]);n.stroke(Rn,[16,2,7*t],[13,-6,9*t],3,.5),n.stroke(hn,[13,5,8*t],[8,0,11*t],2.5,.5),n.stroke(hn,[8,6,8*t],[4,2,10*t],1.6,.5),n.stroke(Qn,[-4,4,10*t],[-7,2,10*t]),n.stroke(hn,[-12,6,t*8],[-19,2,t*8],1.8,.6),n.stroke(vn,[-14,4,t*8],[-19,-2,t*9],2.2,.6),n.stroke(Qn,[-13,5,t*9],[-16,2,t*10],1,.4),n.stroke(Qn,[0,5,t*10],[-4,0,t*11],1,.4),n.stroke(hn,[-1,4,t*10],[-6,0,t*11],1.1,.4),n.stroke(hn,[3,3,t*10],[0,-1,t*11],1,.5)}}function dM(n){n.oval(vn,1,.3,0,8,7.4,8.7),n.oval(hn,3,2,0,6.4,5.6,8),n.oval(vn,6,1,0,4,5.7,7.1,2.8),n.oval(hn,6,3,0,3.6,4,6.6),n.oval(Rn,6,-3,0,3.6,3.3,7.2);for(const t of Bt)n.oval(ln,.2,4.5,t*8.5,2.45,2.95,3),n.oval(hn,1,4.8,t*8.5,2.1,2.55,2.6),n.oval(lM,2.2,4.6,t*9,1.2,1.75,1.7),n.box(Dc,3,4,t*9,3,5,t*9),n.stroke(vn,[3,1,t*6],[-1,-2,t*11],3.8,.6),n.stroke(hn,[5,0,t*7],[1,-5,t*10],3.2,.7),n.stroke(Rn,[6,-2,t*6],[2,-6,t*8],2.9,.55),n.stroke(Rn,[8,0,t*5],[3,-2,t*10],2.45,.7),n.stroke(Rn,[7,0,t*7],[4,-4,t*11],2.2,1.2),n.stroke(hn,[5,-2,t*8],[2,-6,t*10],2.25,.7),n.stroke(ln,[9,1,t*6],[5,0,t*11],1.15,1),n.stroke(ln,[5,0,t*11],[1,-1,t*11],1.1,.4),n.stroke(ln,[9,-1,t*5],[6,-3,t*11],1.15,1.1),n.stroke(ln,[6,-3,t*11],[3,-4,t*11],1.12,.55),n.stroke(Rn,[8,-3,t*6],[4,-5,t*9],1.2,.35),n.stroke(Rn,[9,1,t*3],[9,0,t*6],1.2,.6),n.box(Ns,9,1,t*2,10,3,t*6),n.box(Ns,9,2,t*7,9,3,t*7),n.box(ys(16363067),10,2,t*3,10,2,t*6),n.box(ys(16764770),10,1,t*3,10,1,t*5),n.box(Ns,10,2,t*4),n.box(Rn,10,2,t*6),n.box(Rn,10,0,t*3,10,0,t*5),n.stroke(Rn,[10,3,t*2],[8,5,t*6],1,.65),n.stroke(ln,[10,3,t*3],[9,4,t*6]),n.box(Qn,9,5,t*2),n.box(ln,8,6,t*4),n.box(ln,6,7,t*2),n.box(ln,4,7,t*4),n.box(ln,4,6,t*6),n.box(ln,7,5,t*6);n.oval(Dc,9,1,0,1.6,3.1,2.15),n.oval(Ns,9,-3,0,2.5,1.25,4,3);for(const t of Bt)n.oval(Rn,9.7,-1.6,2*t,2.15,1.7,2.4,2.8),n.box(Qn,11,-2,t*3),n.box(Qn,11,-1,t*4),n.box(16775131,11,-3,t*3,11,-4,t*3);n.box(Ns,11,0,-2,12,0,2),n.box(Ns,12,-1,-1,12,-1,1),n.box(Ns,12,-2,0),n.box(9988960,12,0,-1,12,0,1)}function fM(n,t){if(!t){n.stroke(vn,[0,0,0],[-8,-4,0],3.5,3.85),n.repaint(e=>e===-6||e===-5?ln:void 0);return}n.stroke(vn,[0,0,0],[-6,-4,0],3.8,4),n.stroke(vn,[-6,-4,0],[-14,-4,1],4,3.6),n.repaint((e,i)=>{if(e<=-14||e<=-1&&(1-e)%4===0)return ln;if(i<-5)return Qn;if(i>-2)return hn})}const{abs:rc,sin:di,cos:jd,floor:pM,round:Oo}=Math,jn=2169375,Ul=2497310,Il=16774093,mM={tiger:[16024101,12801305,16755782,16772550,2365724],leopard:[14587699,11232803,16105311,16771764,3416092],jaguar:[12679715,8798749,15376445,16044946,2431256],cheetah:[15381075,11367213,16700535,16772547,3547680],cougar:[12814930,9917236,15314021,16768686,4533028],snow:[13093327,9673902,15198175,16775916,4409432],manul:hM,lynx:[12420182,8999484,14855536,16770760,3810594],wolf:[8421250,5065556,10855843,15655108,3551805],hyena:[11896654,7620913,13409374,15319685,4993061],jackal:[13859380,9717025,15247182,16768929,4798777],blackbear:[3025718,1710113,4735820,16770999,1512474],polar:[15657433,12699598,16775393,14739439,2500142],wolverine:[5519404,3417642,7753784,13802339,2563619]},gM={tiger:[20,30.5,19,4.5,1.1,7.6,3.8],leopard:[20,29.5,19,4,.95,6.3,3.1],jaguar:[18,28.5,17,4,1.12,7.7,3.9],cheetah:[24,32.5,20,4,.8,5.1,2.5],cougar:[21,30.5,19,4,.96,6.3,3.25],snow:[18,28.5,18,4,1.02,7.4,3.65],manul:[15.5,26.5,18,5.6,1.03,10,3.35],lynx:[22,31.5,17,5,.97,6.2,3.1],wolf:[22,32.5,18,5,.96,6.6,3.15],hyena:[21,32.5,17,2,1.01,7.2,3.55],jackal:[22,31.5,18,5,.91,5.7,2.65],blackbear:[19,30.5,17,3,1.04,9.3,4.35],polar:[19,30.5,21,3,.98,9.7,4.65],wolverine:[14,23.5,17,2,.93,7.3,3.35]};class _M{constructor(t){this.id=t;const e=oi[t];this.height=e.shoulder/100,this.colors=mM[t],this.dimensions=gM[t],this.headScale=this.dimensions[4],this.width=this.dimensions[5],this.radius=this.dimensions[6],this.cat=e.family==="cat",this.hound=e.family==="canine",this.ursine=e.family==="bear",this.narrow=t==="jackal"||t==="cheetah",this.deepFur=t==="manul"||t==="snow"||t==="lynx"||t==="wolf",this.longJaw=this.hound||t==="polar",this.rump=t==="hyena"?-3.5:t==="cougar"||t==="cheetah"?1.5:0,this.snout=t==="manul"?12.5:this.cat?13.5:this.longJaw?16.5:14.5,this.forward=e.front/(this.dimensions[2]+this.headScale*(this.snout+(this.cat?.33:-.08)))}id;colors;height;dimensions;cat;hound;ursine;narrow;deepFur;longJaw;headScale;width;radius;rump;forward;snout;markings(t,e=0,i=!1){const{id:s}=this,[,r,,o,a]=this.colors;if(s==="manul"){i&&t.repaint((l,c,f,m)=>{if(c===-4||c===-7&&l<1)return r;if(m===this.colors[2]&&rc(f)>=2&&c<=1)return this.colors[0]});return}s==="cougar"||s==="wolf"||s==="jackal"||this.ursine||s==="wolverine"||t.repaint((l,c,f,m)=>{const h=f>0?1:-1;if(m===o||!i&&c<-5||i&&c<-9)return;if(s==="tiger"){const A=l+e+.33*h,L=A+.42*di(A*.47+c*.67)+.26*c*di(A*.27),T=(L+72)%5.65,y=-4+2.5*di(pM((L+72)/5.65)*2.7);return i?rc(l)<2.7&&rc(f)>1&&(c+15+.5*l+h*.4)%4.5<1.5?a:void 0:c>=y&&(T<.85+(c-y)*.13||T>3.8&&T<4.85&&c>3.1+di(A*1.5))?a:void 0}const d=s==="leopard"||s==="jaguar"||s==="snow",_=(s==="jaguar"?6.2:s==="snow"?5.6:d?5:s==="lynx"?5.2:3.9)*(i?.85:1),x=l+e+.24*c+.4*di(c*1.4+f*.4),p=c+(i?.1:-.42)*rc(f)+.35*jd(l*.8),u=Oo(p/(_*.86)),w=Oo((x+u%2*_*.5)/_),M=u*17+w*31+h*5,v=x-(w-u%2*.5)*_+di(M)*_*.1,g=p-u*_*.86+jd(M*7)*_*.09,S=(v*v+g*g*1.16)/(_*_);if(!(s==="lynx"&&di(M)<.25)&&!(s==="hyena"&&c>5)){if(!d||i&&c<-4)return S<(s==="lynx"?.032:.064)?a:void 0;if(!(S>.154+.023*di(M+g))){if(s==="jaguar"&&S<.013)return a;if(S<(s==="jaguar"?.06:.039))return s==="snow"?r:this.colors[0];if(!(s!=="jaguar"&&di(M)>.45&&v>0&&g<0))return a}}})}body(t){if(this.id==="manul")return uM(t);const{id:e,width:i,rump:s,narrow:r,ursine:o}=this,[a,l,c,f,m]=this.colors,h=this.dimensions[1]-this.dimensions[0]-.5,_=o||e==="jaguar"||e==="wolverine"?10:r?5.5:7.5;t.oval(l,-2,s*.5,0,18.5,_,i*.89),t.oval(a,-5,1.9+s*.5,0,15.5,h-2.6,i*.92),t.oval(a,-13,s,0,8.5,7.5+i*.12,i),t.oval(c,-12,3+s,0,7.5,5,i*.82),t.oval(a,7,.1,0,12,h,i*1.05),t.oval(c,7,4,0,11,h-4,i*.96),t.oval(a,10,-2,0,8.5,_-.3,i),(this.cat||this.hound)&&(t.oval(f,6,-_+.6,0,10.4,2.5,i*.69),t.oval(f,14,-2,0,5.3,6,i*.75),t.oval(a,14,2,0,7.4,6.9,i));const x=this.dimensions[2],p=this.dimensions[3];if(t.stroke(a,[10,1,0],[x,p,0],i+.3,i*.91),e==="cheetah"&&(t.oval(a,8,-3,0,7.7,6.4,5.6),t.oval(f,10,-7,0,5,2.6,4.5)),e==="wolf"||e==="jackal"||e==="hyena"){const u=e==="hyena",w=e==="jackal";t.oval(m,-3,4+s*.5,0,15.5,4,i*.82);for(let M=-15;M<=11;M+=2){const v=Oo(5+(M+14)*.13+(u?M*.15:.1));t.stroke(u?l:m,[M,v,0],[M-3,v+(u?4:1.5)+di(M),0],2,.5);for(const g of Bt){const S=v-(w?3:2.4),A=Oo(i*.72)*g;t.stroke(M%4===1?l:m,[M,S+1,A],[M-3,S-2,A+g],1.7,.35)}}if(!u)for(const M of Bt)t.stroke(f,[15,2,4*M],[12,-8,3*M],3,.8),t.stroke(c,[12,5,5*M],[6,0,7*M],2.5,.5),t.stroke(a,[10,1,5*M],[7,-3,6*M],2,.4)}if(this.deepFur||e==="tiger")for(const u of Bt)t.stroke(a,[16,4,5*u],[11,-3,7*u],3,.5),t.stroke(c,[14,6,5*u],[10,3,7*u],2,.5),t.stroke(f,[17,-2,4*u],[14,-7,5*u],2,.7);if(o)if(t.oval(a,-7,0,0,16,10,i),t.oval(l,0,-4,0,17,7.5,i*.9),t.oval(a,8,1,0,11,10.3,i*1.04),t.oval(c,-4,5,0,16,5.2,i*.82),e==="blackbear"){t.oval(a,12,1,0,7,9.3,8);for(const u of Bt)t.stroke(f,[17,3,6*u],[19,-3,0],1.5,1.1),t.stroke(c,[11,7,u*6],[7,4,9*u],1.6,.6)}else t.stroke(a,[9,1,0],[22,3,0],9,6.5),t.stroke(c,[9,7,0],[22,7,0],3.7,2.9),t.stroke(l,[13,-5,0],[21,-2,0],3,2.5);if(e==="wolverine"){t.oval(a,0,-1,0,19,8.7,7.5);for(const u of Bt)t.stroke(f,[14,4,5*u],[-3,1,7*u],1.4,2),t.stroke(f,[-3,1,7*u],[-17,5,5*u],2,1.6),t.stroke(l,[12,-2,6*u],[-11,-3,6*u],2.3,2.7)}this.markings(t)}face(t){if(this.id==="manul")return dM(t);const{id:e,cat:i,hound:s,ursine:r}=this,[o,a,l,c,f]=this.colors,m=e==="lynx",h=e==="hyena",d=e==="polar",_=e==="wolverine",x=e==="jaguar"||e==="tiger"||e==="snow"||h,p=x?7:6;if(t.oval(o,2,1,0,8,7.3,p+.35,2.55),t.oval(l,4,2,0,6.6,5.6,p,2.5),(s||d)&&t.oval(o,-1,1,0,6.2,6.7,6.6),i){t.oval(o,6,1,0,5.4,5.7,p-.2,2.7),t.oval(l,8,1,0,3.8,5,4.4);for(const M of Bt){if(t.oval(c,7,-.9,M*(p-2),3.8,2.8,2.6),(m||e==="snow"||e==="tiger")&&(t.stroke(c,[6,0,M*5],[1,-4,M*(m?10:8)],2.8,.4),t.stroke(c,[5,-1,5*M],[3,-6,7*M],2.3,.6),t.stroke(l,[5,2,6*M],[1,1,8*M],1.6,.4)),m?(t.stroke(f,[1,5,5*M],[0,12,6*M],3,.5),t.stroke(jn,[0,11,M*6],[-2,16,7*M],1,.4),t.stroke(c,[3,5,5*M],[1,10,6*M],1.5,.5)):(t.oval(f,1,7,5*M,2.3,2.9,2.6),t.oval(e==="snow"?c:l,2.5,7,5*M,1.5,2.3,2),t.oval(a,3.5,7,5*M,1.2,1.7,1.4),t.box(c,-1,7,5*M,-1,8,5*M)),e==="tiger")t.stroke(f,[6,5,5*M],[1,3,7*M],1.3,.4),t.stroke(f,[7,2,6*M],[2,0,8*M],1,.4),t.stroke(f,[7,0,6*M],[3,-2,8*M]),t.stroke(f,[5,7,2*M],[8,5,M],1,.4),t.stroke(f,[1,6,3*M],[3,7,M]);else if(e!=="cougar"){for(let S=0;S<4;S++)t.box(f,3+S,4+S%2,M*(p-1)),t.box(f,2+S,6+S%2,3*M);t.box(f,5,1,p*M,6,1,p*M)}t.stroke(c,[10,4,M*2],[7,5,5*M],1,.5);const v=x?6:5,g=ys(e==="snow"?8121082:e==="jaguar"?13362491:16761642);t.stroke(jn,[11,3,2*M],[8,4,v*M],1,.65),t.box(jn,9,1,(v-1)*M,10,3,v*M),t.box(jn,11,2,2*M,11,3,(v-1)*M),t.box(g,10,2,v*M),t.box(g,11,2,(v-1)*M),t.box(c,9,0,M*v,10,0,M*v),t.box(f,8,3,M*v),e==="tiger"&&(t.stroke(f,[4,8,M*2],[9,6,M],1,.45),t.stroke(f,[4,7,M*5],[9,5,M*2]),t.stroke(f,[6,4,M*7],[3,5,M*7]),t.stroke(c,[8,4,M*6],[10,4,M*3])),e==="cheetah"?t.stroke(jn,[10,2,4*M],[11,-2,4*M],1,.6):t.stroke(a,[11,1,3*M],[11,-1,4*M])}t.oval(jn,10,-3,0,3.5,1.5,4,3);for(const M of Bt)t.oval(c,10.5,-1.5,2*M,2.7,2.2,2.4,2.6),t.box(a,10,-1,4*M),t.box(a,11,-2,4*M),e==="cougar"&&t.stroke(f,[12,0,2*M],[12,-2,4*M]),t.box(Il,12,-3,3*M,12,-5,3*M);t.oval(Ul,12.5,0,0,1.25,1.05,2.3,3),t.box(Ul,13,-2,0),(e==="tiger"||e==="snow")&&t.box(11364704,13,1,-1,13,1,1);return}const u=this.longJaw?16:14,w=_?9461824:h?f:e==="blackbear"?12027224:c;for(const M of Bt){if(s&&!h){const v=e==="jackal"?14:12;t.stroke(f,[1,5,4*M],[0,v,6*M],3.5,.5),t.stroke(l,[2,5,4*M],[1,v-2,6*M],2,.5),t.stroke(a,[3,6,4*M],[2,v-3,6*M],1.4,.4),t.stroke(c,[6,1,5*M],[0,-2,8*M],2.6,.6),t.stroke(c,[4,-1,5*M],[1,-6,6*M],2.4,.5),t.stroke(f,[4,6,4*M],[8,2,4*M],1.7,.7)}else{const v=h||e==="blackbear"?3.1:2.35;t.oval(f,0,7,5*M,2.2,v+1,v),t.oval(o,1,7,5*M,2,v,v),t.oval(a,2,7,5*M,1.2,v-.6,v-.8),h&&t.oval(f,3,8,5*M,1,2,1.9)}_&&t.stroke(c,[0,4,5*M],[7,4,4*M],1,1.6),h&&t.stroke(f,[5,0,6*M],[9,-1,4*M],1.5,1.7),t.stroke(jn,[7,3,5*M],[10,2,3*M],1.2,.6),t.box(jn,8,1,5*M,9,2,5*M),t.box(ys(r?16759108:16768357),9,2,5*M),t.box(jn,9,2,4*M),t.stroke(l,[6,4,M*5],[9,3,M*4])}t.oval(w,9,-1.3,0,u-9,3.3,4.1,2.9),t.stroke(h?f:o,[7,1,0],[u-2,.1,0],3.2,2.45),t.oval(Ul,u-1,0,0,1.9,1.7,2.8,3),t.box(5324872,u,1,-1,u,1,1),t.box(jn,10,-3,-3,u-2,-3,3);for(const M of Bt)t.box(Il,u-3,-3,3*M,u-3,-5,3*M)}jaw(t){const[e,,,i]=this.colors,s=this.snout-6;t.oval(this.cat||this.longJaw?i:e,s*.47,-1.2,0,s*.51,2,3.45,2.8),t.oval(jn,s*.5,0,0,s*.53,1.1,3.3,3),t.oval(12342089,s*.58,.5,0,s*.39,.9,2.3);for(const r of Bt)t.box(Il,s-3,0,2*r,s-3,1,2*r)}tail(t,e){if(this.id==="manul")return fM(t,e);const{id:i,cat:s,ursine:r}=this,[o,a,l,c,f]=this.colors;if(r||i==="lynx"){if(e)return;r?t.oval(o,-4,-2,0,3,3.4,2.6):(t.stroke(o,[0,0,0],[-7,-3,0],2.4,1.8),t.stroke(f,[-7,-3,0],[-9,-4,0],2.1,1.5));return}if(!s){if(e)return;const p=i==="wolf",u=i==="hyena",w=i==="wolverine",M=u?[-12,-13,0]:w?[-18,-10,0]:[-20,-15,0];t.stroke(o,[0,0,0],[-9,-5,0],3.2,p?4.2:3.1),t.stroke(l,[-6,-6,0],[-12,-11,0],3.3,2.6),t.stroke(u||w?a:o,[-8,-5,0],M,p||w?4.7:3.8,.7),t.stroke(f,[M[0]+4,M[1]+3,0],M,2.8,1),t.stroke(p?c:a,[-7,-9,0],[M[0]+1,M[1]-1,0],2,.5);return}const m=i==="snow",h=i==="jaguar",d=m?3.3:i==="tiger"?2:1.65;if(!e){t.stroke(o,[0,0,0],[-5,-2,0],d+.6,d),t.stroke(o,[-5,-2,0],[-8,-4,0],d),i==="tiger"&&t.stroke(f,[-5,-2,0],[-6,-2,0],d+.15);return}const _=m?[[0,0,0],[-7,-6,0],[-15,-7,1],[-21,-4,2],[-24,2,3],[-22,6,2]]:h?[[0,0,0],[-6,-5,0],[-12,-5,1],[-15,-2,1]]:i==="cheetah"?[[0,0,0],[-10,-4,0],[-21,-6,2],[-27,-2,2],[-28,3,2]]:[[0,0,0],[-6,-7,0],[-12,-10,1],[-19,-9,2],[-22,-4,2],[-21,0,2]];for(let p=1;p<_.length;p++)t.stroke(o,_[p-1],_[p],d,d);const x=_[_.length-1];t.repaint((p,u)=>{const w=Math.hypot(p-x[0],u-x[1]);if(i==="cougar")return w<5?f:u<-9?c:void 0;if(w<2.5&&(m||i==="cheetah"||i==="leopard"))return c;const M=Oo((p>-16?-p:16+u+8)*.43);if((i!=="cheetah"||p<-16)&&M%2===1)return f;if(u<-9||i==="cheetah"&&p<-16)return c})}}const{sin:le,cos:so,PI:na,acos:xM,max:Yr,min:MM,abs:ga}=Math,Oe=2431008,Fs=5516323,oc=9785389,ks=7419167,Nn=14981946,Kr=16766571,bs=16772543,Os=7344930,Ui=12394021,Gr=15746087,Tn=13202243,Zn=15309406,fi=14189644,Zd=10373419,Nl=16760184,is=2693660,Wr=4663585,ni=13140528,sr=14918210,_s=16039256,fs=16767629,xi=5448987,_i=7811093,mi=10962198,Bs=13197342,Kd=14778920;function vM(n,t){const e=t==="flare"?aM:t==="titan"?cM:void 0,i=new ri,s=Qt(i);s.rotation.y=-na/2;const r=n.height/100,o=n.weight/(23.5*r*r),a=o<1?.47+.53*o**.7:1+.59*Math.log(o),l=a**.82,c=a**1.08,f=no((a-1)*.95),m=Se.clamp((n.reach/n.height*52-13*l)/39,.68,1.37);s.scale.setScalar(r/(t==="flare"?51.45:51));const h=Qt(s),d=Qt(h),_=Qt(d);_.scale.set(c,1,l);const x=Qt(d,t==="titan"?1.5:.5,21,0);ae(x,g=>{if(e)return e.head(g);g.oval(Tn,0,0,0,4.2,5,4.1,3.5),g.oval(fi,1,0,0,3.7,4.4,3.6,3.8),g.box(Zn,3,-2,-3,4,2,3),g.box(Tn,3,-3,-2,4,-2,2),g.box(is,4,-3,-2,4,-3,2),g.box(Wr,4,-4,-1,4,-4,1),g.box(Nl,5,-1,0,5,0,0),g.box(Tn,5,-1,0);for(const S of Bt)g.box(Oe,4,0,S,4,1,3*S),g.box(bs,4,0,3*S),g.box(Oe,4,0,2*S),g.box(bs,3,0,3*S),g.box(is,4,1,S,4,1,2*S),g.box(Wr,3,1,3*S,4,2,3*S),g.box(Zn,0,-1,4*S,1,0,4*S),g.box(Tn,1,-1,4*S),g.stroke(Wr,[2,-1,S*3],[4,-3,2*S]),g.box(is,1,1,4*S,2,2,4*S);g.oval(is,-1,3,0,4.8,3.3,4.4,3),g.oval(is,-2.5,.5,0,2.5,3.2,3.8),g.box(is,-3,3,-3,3,5,3),g.box(Wr,1,5,-2,3,6,2),g.box(is,3,4,-3,4,5,0),g.box(Wr,-4,4,3,-1,5,3),g.box(Wr,-4,4,-3,-2,5,-3),g.box(Ui,-4,2,-4,3,2,4),g.box(Gr,4,2,-2,4,2,2),g.box(Os,-5,2,-3,-5,2,3);for(const S of Bt)g.box(Nn,3,2,4*S),g.box(Zn,2,-1,3*S,3,-1,3*S),g.box(is,3,1,3*S,4,1,3*S)});const p=Qt(x,t==="titan"?-4:-5,2,-1);ae(p,g=>{if(e)return e.ribbon(g);g.box(Os,-1,-1,-1,0,0,1),g.stroke(Ui,[-1,0,0],[-4,-2,0],1.1,1),g.stroke(Gr,[-4,-2,0],[-7,-2,1]),g.stroke(Os,[-1,-1,-1],[-5,-5,-2],1.3,.8)}),ae(_,g=>{if(e)return e.chest(g);g.oval(Zd,0,16,0,2.7,4.4,3.1),g.oval(Tn,-.3,9,0,3.9,7.8,5.7),g.oval(fi,0,12,0,4,5.3,7.1),g.oval(Tn,0,5,0,3.3,6.1,4.6);for(const S of Bt){g.oval(Zn,2.6,12.5,3*S,2,2.9,3,2.9),g.box(fi,4,10,S,4,10,4*S),g.stroke(Nl,[4,15,2*S],[3,15,5*S]),g.oval(fi,-2,11,4*S,2.2,4,2);for(let A=0;A<3;A++)g.oval(A===2?Zn:fi,2.75,4+A*2,S*1.5,1.35,1.1,1.45,3)}f>.1&&(g.oval(Tn,.25,7,0,3.7+f,5.7,4.9+1.2*f),g.oval(fi,1.5,6.5,0,2.5+1.1*f,4.5,4.4+f));for(let S=0;S<14;S++){const A=Math.round(-4+S*.72),L=S+3,T=S>11?3:S>5?4:3+Math.round(1.6*f);g.box(Os,T,L,A-1,T+1,L,A+1),g.box(S%4===0?Ui:13969948,T+1,L,A,T+1,L,A+1);const y=S>11?3:4;g.box(Ui,-y,L,A-1,1-y,L,A+1)}g.box(Ui,-3,16,3,3,17,6),g.box(Gr,0,17,4,3,17,5),g.oval(Nn,5,13,3,1.1,1.6,1.6),g.box(Kr,6,14,3),g.box(ks,6,13,3)});const u=Qt(h);u.scale.set(a,1,a**.95),ae(u,g=>{if(e)return e.belt(g);g.oval(Oe,0,-1,0,4.3,3.8,5.5,3);for(const S of Bt){for(let A=-2;A<=2;A++){const L=A*2,T=-6+ga(A)%2,y=(4-Math.floor(ga(A)*.5))*S;g.box(A%2?oc:ks,y,T,L-1,y-S,-1,L),g.box(Fs,y+S,T+1,L-1,y+S,-2,L-1),g.box(Nn,y+S,T+1,L-1)}g.box(ks,-2,-4,S*5,2,-1,S*5),g.box(Nn,1,-3,S*5)}g.box(Os,4,-7,-1,5,0,1),g.box(Ui,5,-6,0,5,-1,1),g.box(Nn,5,-6,-1,5,-6,1),g.oval(Fs,0,.6,0,4.8,2.2,5.8,4),g.box(ks,4,0,-4,4,2,4),g.box(Nn,5,0,-1,5,2,1),g.box(Kr,5,2,-1,5,2,1),g.box(Fs,5,1,0),g.box(Ui,-4,2,-5,3,3,5),g.box(Gr,3,3,1,4,3,4)});const w=Qt(h,-3*a,2,4*l);ae(w,g=>{if(e)return e.scarf(g);g.box(Os,-2,-2,0,0,0,1),g.stroke(Ui,[-1,-1,0],[-5,-5,1],1.4,1.1),g.stroke(Gr,[-3,-3,2],[-6,-7,1]),g.stroke(Os,[-1,-1,0],[-3,-7,0],1.2,.5)});const M=Bt.map(g=>{const S=Qt(d,0,14,g*6.8*l),A=Qt(S,0,-8.4,0),L=ae(S,N=>{if(e)return e.arm(N,g);N.oval(fi,0,0,0,3,3.1,2.7),N.oval(Zn,.6,-.5,.3*g,2.4,2.7,2.4),N.oval(Tn,-.5,-4.8,0,2.2,4.3,2.2),N.oval(Zn,.7,-4,0,2,3,2.1),N.oval(g===1?Ui:Fs,0,-2,0,2.9,1.2,2.6,4),N.box(g===1?Gr:Nn,-1,-2,2*g,1,-2,2*g)});S.scale.setScalar(m);const T=ae(A,N=>{if(e)return e.fist(N,g);N.oval(Tn,0,-.8,0,2.1,2.9,2.1),N.oval(Fs,0,-4,0,2.2,3.4,2.2,3.5),N.box(ks,-1,-6,-2,1,-2,2);for(const z of Bt)N.box(Nn,-1,-2,z*2,1,-2,z*2),N.stroke(oc,[-1,-3,z*2],[1,-5,z*2]);N.box(Nn,-2,-6,-1,2,-6,1),N.box(Kr,-1,-6,-2,1,-6,2),N.oval(fi,.2,-8.5,0,2.2,2.1,2,3.6),N.box(Zn,-1,-10,-1,1,-9,1),N.box(Tn,1,-9,-2*g,2,-8,-g),N.box(Nl,-1,-10,0,0,-10,1)}),y=a**.86/m;L.scale.set(y,1,y),T.scale.copy(L.scale);const b=Qt(h,0,0,3.1*g*l),R=Qt(b,0,-11.4,0),U=Qt(R,0,-11.6,0);return ae(b,N=>{if(e)return e.thigh(N,g);N.oval(Zd,0,-3,0,2.9,5,2.9),N.oval(fi,.4,-6,0,2.8,5.4,2.5),N.oval(Zn,1,-7,0,2,4,2),N.oval(Tn,0,-10,0,2.2,2.6,2)}).scale.set(a**.93,1,l),ae(R,N=>{if(e)return e.shin(N,g);N.oval(fi,0,0,0,2,2.2,2.1),N.oval(Zn,1,0,0,1.5,1.6,1.6),N.oval(Tn,-.5,-5.6,0,2.1,5.9,1.9),N.oval(ks,-.3,-6,0,2.15,4.6,2.1,3),N.oval(Nn,0,-3,0,2.2,1.1,2.1,4),N.oval(Fs,0,-9,0,2.1,1.2,2,4),N.stroke(oc,[-1,-4,2*g],[1,-8,2*g]),N.stroke(oc,[1,-4,2*g],[-1,-8,2*g]),N.box(Nn,2,-8,-1,2,-4,1),N.box(Kr,2,-7,0,2,-4,0)}).scale.set(a**.71,1,a**.71),ae(U,N=>{if(e)return e.foot(N);N.oval(Tn,1,-1,0,3.8,1.5,2,3.5),N.box(Oe,-2,-2,-2,4,-2,2),N.box(Fs,-1,-1,-2,0,0,2),N.box(Zn,3,-1,-1,5,-1,1),N.box(ks,3,-1,-2,3,0,2),N.box(Nn,3,0,0)}).scale.set(a**.31,1,a**.57),{s:g,arm:S,elbow:A,leg:b,knee:R,foot:U}});p.userData.flexible=w.userData.flexible=!0;const v=(g,S,A,L=r*.62,T)=>{const y=g==="down"?1:g==="fall"?Xc(S):0,b=1-y,R=g==="run",U=R||g==="walk",I=le(A*(t==="titan"?2.12:2.8))*b,P=R?40:22,O=T==null?A*(R?2.28:1.36):T/(P*s.scale.x*i.scale.x),N=U?We(S*8)*We((1-S)*9):0,z=N*(R?1:.48),G=2*na*O,q=g==="punch"?Jt(S,t==="flare"?.38:.3,.6,.96):0,J=g==="kick"?Jt(S,.27,.6,.91):0,Y=g==="punch"||g==="kick"?Jt(S,0,.315,.56):0,K=g==="punch"||g==="kick"?Jt(S,.6,.73,1):0,dt=g==="dodge"?Jt(S,.05,.49,.98):0,ht=g==="guard"?We(S/.36)*We((1-S)/.24):0,$=g==="guard"?Jt(S,.57,.66,.9):0,W=g==="hit"?Jt(S,0,.21,.88):0,it=g==="hit"?Jt(S,.08,.47,1):0,lt=g==="fall"?Jt(S,0,.22,.64):0,st=L/s.scale.y,gt=Se.clamp(st*.76-.8,3.65,34),Lt=no((21-gt)/16),F=no((gt-25)/9),Dt=Se.clamp(35.5-st*.88,-5,24)*q,k=q*(e?.42:1.5)+J*(4.2+3.8*Lt+2.4*F)-Y*1.92-2.4*dt-1.6*it-$+.78*K,V=23.3+.32*I-z*(2.14+1.02*so(2*G))-5.4*dt-1.55*ht-1.7*Y-1.84*it-$-6.5*Lt*J-Yr(0,Dt)*.44,B=g==="fall"?Jt(S,.78,.89,1):0;h.position.set(k-y*6,V*b+(e?6.65:5.3)*y+22.6*y*b,1.3*z*le(G)+2.4*dt-2.1*J+.8*W),h.rotation.z=y*(na/2-.025),d.rotation.z=-.1+I*.014-.26*z-.21*q-.015*Dt+.32*J+.18*Y+.35*W-.145*it-.36*dt+.12*y+.12*$+.23*lt-.04*B,d.rotation.y=(-.33-.21*z*so(G)+.8*q-Y*.41+.06*le(A*1.6)+.19*K+.31*dt-.25*J-.31*W+.16*ht)*b,d.rotation.x=.15*dt-.11*W+.09*z*le(G)+.13*J+.08*lt,_.scale.set(c*(1+.025*I+.035*Y),1+.007*I,l*(1+.018*I)),x.rotation.z=.02+.025*le(A*2.4)*b+.18*z-.14*J-ht*.18+W*.34-.2*it+.13*dt-.12*Y+.08*lt-.14*B,x.rotation.y=-d.rotation.y*.68+.045*le(A*1.5)*b-.21*y-.22*W,x.rotation.x=-.24*dt+.16*W,p.rotation.z=-.1+.18*le(A*4)*b-.42*z-.44*q+.28*K+.32*W+y*(t==="flare"?-2.32:1.62),w.rotation.z=-.2+.14*le(5*A)*b-.63*z-.56*J-.36*q+.21*K+1.09*y,w.rotation.y=.18*le(6*A)*b+.32*dt-.25*W;for(const{s:Q,arm:H,elbow:j,leg:pt,knee:vt,foot:C}of M){const E=Wc(O+(Q===1?.5:0),P,R?.43:.5),Z=N*E.lift,rt=Q===1?q:0,ut=Q===-1?q:0;H.position.set(f*2.6*(1-rt)+ht*.7+.72*ut,14+ht*1.9+.78*ut+.3*I,Q*6.8*l);const ot=-Q*5.5*(1-N)+E.x*N-(Q===1&&g==="kick"?0:k),At=dt*(Q===1?3.5:.55);if(uu(pt,vt,C,ot*b,V-2.5-Z*(R?8.1:4.2)-At,11.4,11.6,1,E.pitch*N),pt.rotation.x=Q*.13*dt+.08*z*le(G)+.11*J,Q===1&&g==="kick"){const xt=xM(Se.clamp((V-gt)/22.9,-1,1)),wt=2.25*J*(1-J)+Y*.94+.37*K;pt.rotation.z+=J*(xt+.09-pt.rotation.z)+wt,vt.rotation.z+=J*(-.18-vt.rotation.z)-wt*1.16,C.rotation.z+=J*(1.44-xt-C.rotation.z)-.27*Y}pt.rotation.z+=y*(.26+Q*.15-pt.rotation.z)+.24*lt+.11*B,vt.rotation.z+=y*(-.7-Q*.3-vt.rotation.z)-.37*lt,C.rotation.z+=y*(.24-C.rotation.z),H.rotation.z=(Q===1?.54:.87)+.05*le(A*3+Q)+.79*z*Q*so(G)+rt*(1.16-.009*Dt)-Y*Q*.51+ht*.32-.42*J-W*.66+.24*it+.16*ut-.17*$-.34*lt-.16*K*Q,t==="titan"&&(H.rotation.z-=.13*(1-rt)*(1-ht)),H.rotation.z+=y*(.06-H.rotation.z),H.rotation.x=-Q*(.17+.23*J+.33*W+.57*y-.22*ht+.17*Y),H.rotation.y=Q*(.15*Y-.26*rt-.08*W),j.rotation.z=(Q===1?2.22:1.62)-rt*2.02-.74*z+.12*ht+.11*ut-.55*W,j.rotation.z+=y*(.08-j.rotation.z),j.rotation.x=Q*(.06-ht*.68-.19*ut+.16*K)}};return v("idle",0,0),{root:i,pose:v}}const ro=4598309,oo=7159848,ao=8999988,co=12026194,Hi=3089701,go=5322294,Lc=7424318,Jd=10840151,ia=2432813,Uc=4404554,Ic=6836324,Cn=16733207,nr=16758826;function yM(n){n.oval(xi,-3,-1,0,9,11.8,10.5),n.oval(_i,0,1,0,8,11,10),n.oval(mi,1,4,0,7.6,8,9.6),n.stroke(xi,[1,-4,0],[-1,-15,0],6,1);for(const t of Bt){for(let e=0;e<7;e++){const i=-9+e*2.4,s=5.7+3.5*le(e*.55),r=(6+1.3*le(e*.6))*t;n.stroke([_i,mi,_i,Bs][e%4],[i,s-3,r],[i-3,-5+le(e*2.4)*3,r+2*t],3,.7),n.stroke(e%2?mi:Bs,[i,s-1,r],[i-3,s-3,r+2*t],1.6,.7)}n.stroke(xi,[4,-1,t*6],[2,-12,t*5],3,.5),n.stroke(_i,[5,0,t*5],[4,-9,t*6],3.3,.8),n.stroke(mi,[6,2,t*6],[6,-6,t*7],2.5,.8),n.stroke(Bs,[6,5,t*5],[5,-1,t*8],2.2,.7),n.stroke(Kd,[5,7,t*5],[2,3,t*9],1.8,.6),n.stroke(xi,[-7,4,7*t],[-14,-2,8*t],2.5,.6),n.stroke(_i,[-6,5,8*t],[-11,-5,9*t],2.4,.7),n.stroke(mi,[-3,5,9*t],[-7,-3,11*t],2.1,.6),n.stroke(_i,[0,3,9*t],[-3,-6,10*t],2.4,.7),n.stroke(Bs,[2,4,9*t],[1,-1,11*t],1.5,.4),n.stroke(mi,[-2,-3,9*t],[-5,-9,8*t],2,.5),n.stroke(_i,[1,-5,8*t],[-2,-13,6*t],2.2,.5),n.stroke(mi,[4,-5,6*t],[2,-10,6*t],1.5,.5),n.stroke(Bs,[5,3,7*t],[4,-3,9*t],1.6,.5),n.oval(xi,2,8,t*8,2.7,3.7,3),n.oval(sr,3.6,8,t*8,1.8,3.1,2.5),n.oval(xi,5,8,t*8,1.1,2,1.6),n.box(mi,5,7,8*t)}for(let t=-3;t<=3;t++){const e=11-ga(t)*.6;n.stroke(t%2===0?Kd:Bs,[3,e-1,t*2],[-4,e+t%2,t*2],1.8,1),n.stroke(t%2===0?Bs:mi,[4,e-2,t*2],[6,6,t*2],1.6,.6)}n.oval(ni,5,2,0,5.7,6.8,6.2,2.75),n.oval(sr,6.5,2,0,4.6,5.6,5.8,2.7),n.oval(_s,8.5,2,0,3.4,4.7,4.2);for(const t of Bt)n.oval(_s,8,-.3,t*4,3.6,2.9,2.1),n.stroke(fs,[8,.5,t*5],[6,-2,t*7],1.5,.4),n.stroke(ni,[9,3.5,t*4],[6,5,t*6],1.2,.5),n.stroke(xi,[11,3,t*2],[9,4,t*5],1,1),n.box(Oe,10,2,t*2,11,3,t*4),n.box(Oe,9,2,t*5,10,3,t*5),n.box(Oe,10,1,t*4,11,1,t*4),n.box(fs,9,1,t*5,10,1,t*5),n.stroke(_i,[11,1,t*3],[12,-1,t*3]),n.stroke(_s,[11,4,t*2],[8,5,t*5]),n.box(Oe,9,1,t*5,11,3,t*5),n.box(16768317,10,2,t*5),n.box(16775351,9,2,t*5),n.box(16763416,11,2,t*4),n.box(Oe,11,2,t*3),n.box(fs,9,0,t*5,10,0,t*5);n.oval(sr,11,.5,0,2.5,3.6,2.1),n.oval(Oe,10,-3.5,0,4.1,1.6,4.1,3);for(const t of Bt)n.oval(fs,12,-1.5,t*2,2.8,2.1,2.4),n.oval(bs,13,-2,t*2,2,1.6,2),n.box(ni,12,-1,t*4),n.box(ni,13,-2,t*4),n.box(ni,11,-2,t*4),n.stroke(bs,[13,-3,t*3],[13,-5,t*3],1,.4);n.oval(Oe,14,0,0,1.4,1.7,2.5,3.5),n.box(6502186,15,1,-1,15,1,1),n.box(Oe,15,-2,0)}function bM(n,t){if(t==="lion")return yM(n);if(t==="boar"){n.oval(go,0,1,0,8.4,8.4,7.2),n.oval(Lc,3,-.5,0,7.4,6.2,6.6),n.stroke(go,[5,1,0],[12,-3,0],5.5,3),n.oval(Lc,9,-1,0,5,3.3,3.8),n.oval(Jd,13,-2.5,0,2.1,3.6,4,3),n.oval(12945264,14.5,-2.4,0,1.1,2.7,3.5);for(const e of Bt)n.box(Hi,15,-3,e,15,-2,e*2),n.stroke(Hi,[-1,4,5*e],[0,10,9*e],3,.5),n.stroke(Jd,[1,5,6*e],[1,8,8*e],1,.5),n.stroke(Hi,[4,3,6*e],[8,1,5*e],1.4,1),n.box(Oe,6,1,6*e,7,2,6*e),n.box(16755508,7,1,e*6),n.stroke(co,[4,-.5,e*6],[7,-1,e*5]),n.stroke(fs,[7,-5,e*4],[11,-4,e*6],1.7,1.5),n.stroke(bs,[11,-4,e*6],[13,-1,e*7],1.5,1),n.stroke(bs,[13,-1,e*7],[12,2,e*8]);return}if(t==="bear"){n.oval(oo,0,0,0,8.7,8,8.1),n.oval(ao,3,1,0,6.6,6.6,7.1),n.oval(co,8,-1,0,6.3,4.4,4.3),n.oval(13935474,10,-.4,0,4.3,2.6,3.7);for(const e of Bt)n.oval(ro,-.4,8,6*e,2.8,3.8,3.2),n.oval(ao,1,8,6*e,1.8,3,2.4),n.oval(ro,2,8,6*e,1.1,2.2,1.6),n.stroke(ro,[6,4,6*e],[9,2,3*e],1.4,1),n.box(Oe,7,2,5*e,8,3,5*e),n.box(Kr,8,2,e*5),n.box(Oe,7,2,6*e,8,3,6*e),n.box(16764791,7,2,6*e),n.stroke(co,[3,3,7*e],[5,4,6*e]),n.stroke(oo,[4,-1,6*e],[1,-5,7*e],2,.6);n.oval(Oe,13,.4,0,2.3,2,3,3.4),n.box(5587786,14,2,-1,14,2,1),n.box(Oe,12,-3,-3,13,-3,3);return}n.oval(ia,0,0,0,8,7,7.5,3),n.oval(Uc,5,1,0,6,5.4,6,3),n.oval(ia,10,-.5,0,5.4,3.8,4.5,3);for(const e of Bt){const i=6*e;n.stroke(Ic,[3,4,i],[0,8,i+e],2.8,2),n.stroke(Cn,[0,8,i+e],[-3,12,i+2*e],2.5,1.5),n.stroke(nr,[-3,12,i+2*e],[-7,15,i+e],1.5,.7),n.stroke(ia,[7,2,i],[3,4,i+e],1.6,2),n.stroke(Cn,[9,1,4*e],[5,2,i+e],1,1),n.box(16774574,8,1,6*e,7,2,6*e),n.stroke(Cn,[0,-1,i+e],[3,-3,i]),n.stroke(Cn,[3,-3,i],[7,-2,5*e]),n.box(Cn,14,0,e*2,15,1,e*2),n.stroke(Kr,[10,-2,4*e],[11,-5,4*e],1.2,.5)}n.stroke(Ic,[10,2,0],[14,5,0],3,2),n.stroke(Cn,[14,5,0],[17,9,0],2,1.2),n.stroke(nr,[17,9,0],[19,12,0])}function SM(n,t){if(t==="lion"){n.oval(ni,-4,-.5,0,17,7.5,6.4),n.oval(sr,-3,1,0,18,7,6.3),n.oval(_s,-5,4,0,15,4.2,5),n.oval(fs,3,-4,0,13,4.6,5),n.oval(sr,-13,1,0,8.4,8,7),n.oval(ni,8,-.6,0,10,9.5,7.4),n.oval(sr,9,2,0,9,8,7.6),n.oval(_i,13,4,0,10,10,8.5);for(const e of Bt)n.stroke(_s,[-17,6,4*e],[-9,7,3*e],1,.5),n.stroke(ni,[-10,-1,6*e],[-6,-5,5*e]),n.stroke(mi,[9,9,4*e],[3,5,6*e],2.6,.7),n.stroke(xi,[12,3,6*e],[7,-6,7*e],3,.5)}else if(t==="boar"){n.oval(go,-2,-1,0,19,9.7,8.1,2.5),n.oval(Lc,5,1,0,14.5,9.5,8.9),n.oval(Hi,2,5,0,15,5.9,6.5);for(let e=-13;e<15;e+=2){const i=9+e*.2+2*so(e*.2);n.stroke(Hi,[e,6,0],[e-4,i+e%3,0],3,.6);for(const s of Bt)n.stroke(go,[e,6,5*s],[e-3,3+le(e)*2,7*s],2,.5)}}else if(t==="bear"){n.oval(ro,-2,-2,0,20,11,9.5),n.oval(oo,-5,0,0,17.6,10,9.8),n.oval(ao,6,2,0,14,10,10.2),n.oval(oo,11,-1,0,9.6,10.4,9.2),n.oval(ao,4,6,0,10,7,8);for(const e of Bt){for(let i=0;i<6;i++)n.stroke(i%2?oo:ao,[i*4-12,4,8*e],[i*4-15,-3,9*e],2,.7);n.stroke(co,[10,8,6*e],[5,9,6*e],1.3,.5)}}else{n.oval(ia,-1,0,0,19,8.5,7.7,2.7);for(let e=-4;e<=3;e++){const i=e*4;n.stroke(e%2?Cn:nr,[i,5,0],[i-3,11+e*.9,0],2.4,.4);for(const s of Bt)n.stroke(Uc,[i,5,4*s],[i-2,1,7*s],3,1),n.stroke(Cn,[i,4,7*s],[i-3,0,8*s],1,.5)}n.oval(Uc,10,2,0,9.6,8.2,8);for(const e of Bt)n.stroke(Ic,[10,6,6*e],[3,13,8*e],2.4,.3),n.stroke(Cn,[9,5,7*e],[7,0,8*e],1.4,.8)}}function EM(n,t){const e=n==="lion"||n==="boar"||n==="bear"||n==="ember",i=e?null:new _M(n),s=n==="manul",r=n==="lion",o=n==="boar",a=n==="bear",l=n==="ember",[c,f,m,h,d]=e?{lion:[1.1,30.5,20,16.5,5.5],boar:[.8,27,16,16,-.5],bear:[1.1,33.5,20,17,2],ember:[1,28.5,18,15,3]}[n]:[i.height,i.dimensions[1],i.dimensions[0],i.dimensions[2],i.dimensions[3]],[_,x,p]=e?{lion:[sr,ni,_s],boar:[go,Hi,Lc],bear:[oo,ro,ao],ember:[Uc,ia,Ic]}[n]:i.colors,u=new ri,w=Qt(u);w.rotation.y=-na/2,w.scale.setScalar(c*t/f),i&&(w.scale.x=i.forward*t);const M=Qt(w),v=Qt(M,h,d,0);i&&v.scale.setScalar(i.headScale);const g=ae(M,P=>i?i.body(P):SM(P,n));ae(v,P=>i?i.face(P):bM(P,n));const S=Qt(v,6,o?-4.65:-3.5,0);ae(S,P=>{if(i)return i.jaw(P);if(P.oval(r?fs:a?co:_,3,-1.5,0,4.8,2.1,3.8),P.oval(Oe,4,0,0,4.5,1.3,3.6),P.oval(l?Cn:11353144,5,.3,0,3.2,1,2.5),!o){P.box(r?bs:p,6,-2,-2,8,-1,2);for(const O of Bt)P.box(bs,5,0,3*O,5,1,3*O)}});const A=Qt(M,-18,3+(i?.rump??0),0),L=Qt(A,-8,-4,0);ae(A,P=>{if(i)return i.tail(P,!1);a?P.oval(ro,-3,-1,0,2.7,3,2):o?(P.stroke(go,[0,0,0],[-6,-2,0],1.3,.6),P.stroke(Hi,[-6,-2,0],[-6,-8,0],.6,1.1),P.stroke(Hi,[-6,-8,0],[-8,-10,0],1.6,.5)):(P.stroke(_,[0,0,0],[-6,-2,0],l?3.4:1.8,1.4),P.stroke(_,[-6,-2,0],[-8,-4,0],1.4))}),(r||l||i?.cat&&n!=="lynx")&&ae(L,P=>{if(i)return i.tail(P,!0);P.stroke(_,[0,0,0],[-5,-7,0],1.2,1.1),P.stroke(_,[-5,-7,0],[-9,-9,1],1.1),P.stroke(_,[-9,-9,1],[-13,-8,2],1.1),P.stroke(l?Cn:xi,[-13,-8,2],[-16,-5,2],1.6,2.4),P.stroke(l?nr:_i,[-16,-5,2],[-17,-2,1],1.8,.6),P.stroke(l?nr:xi,[-17,-5,2],[-19,-3,2],1.3,.6)});const T=Bt.flatMap(P=>Bt.map(O=>{const N=O===1,z=N?r?9.5:10.5:-12.5,G=P*(i?i.width*.72:a?6.7:o?5.3:N&&r?4:4.8),q=N?0:i?.rump??0,J=(m+q)*.45,Y=(m+q)*.48,K=Qt(M,z,q,G),dt=Qt(K,0,-J,0),ht=Qt(dt,0,-Y,0),$=i?.radius??(a?4.6:o?3:l?3.8:3.35);return ae(K,W=>{const it=$+(N?.7:1.4);W.oval(_,0,-.8,0,it+.8,J*.86,it),W.oval(_,.1,-J*.56,0,it*.82,J*.75,it*.76),W.oval(p,.3,.5,P*1.7,it-.2,J*.6,it-1.5),W.oval(x,-.6,-J+.5,0,$*.85,$*1.1,$*.8),i&&(n==="wolverine"&&!N&&W.stroke(i.colors[3],[-4,2,3*P],[3,0,4*P],1.45,1.3),(n==="wolf"||n==="jackal")&&W.oval(i.colors[3],.2,-J*.8,0,$*.85,J*.48,$*.84),i.markings(W,z,!0)),r&&(W.stroke(ni,[-2,-2,P*3],[-1,-6,P*2],1,.5),N&&W.oval(ni,.5,1,P*1.8,3.8,4.2,2.8)),l&&(W.stroke(Cn,[-3,2,P*4],[0,-2,P*5],1,.5),W.stroke(nr,[0,-2,P*5],[2,-2,P*4]))}),ae(dt,W=>{const it=$*(o?.61:.75);W.stroke(o?x:_,[0,0,0],[N?0:-1,-Y*.52,0],it+.35,it),W.stroke(a||o?x:_,[N?0:-1,-Y*.52,0],[0,-Y+1,0],it,it*.69),i&&((n==="wolf"||n==="jackal"||n==="cheetah")&&W.stroke(i.colors[3],[0,-Y*.33,0],[0,-Y+1,0],it+.35,it*.73),(n==="lynx"||n==="snow")&&W.stroke(i.colors[3],[0,-Y*.62,0],[0,-Y,0],it+.4,it*.75),(n==="hyena"||n==="wolverine"||n==="blackbear")&&W.stroke(x,[0,-1,0],[0,-Y+1,0],it+.2,it*.77),(n==="tiger"||n==="leopard"||n==="snow")&&i.markings(W,z+4,!0)),r&&W.stroke(_s,[1,-3,P],[1,-Y+1,P],1.25,1.2),l&&W.stroke(Cn,[-1,-4,P*2],[1,-6,P*2])}),ae(ht,W=>{if(i){const it=i.ursine||n==="wolverine",lt=s?_:n==="wolverine"||n==="blackbear"||n==="hyena"?x:i.deepFur||i.narrow?i.colors[3]:p,st=s?3.05:i.ursine||i.deepFur?3.65:i.narrow?2.25:3;W.oval(lt,.75,-.35,0,st+1.4,2.15,st,3.3);for(let gt=-1;gt<=1;gt++){const Lt=(it?5:4)-ga(gt);W.oval(lt,Lt,-.8,gt*1.8,1.6,1.6,1.2),W.box(it?Oe:x,Lt+1,-2,gt*2),it&&W.box(n==="polar"?Oe:12098161,Lt+2,-1,gt*2)}}else if(o){W.oval(Hi,.5,0,0,2.5,1.9,1.9);for(const it of Bt)W.oval(Oe,1.5,-1,it,2.4,1.6,1.1,3)}else{const it=a?3.5:2.8;W.oval(a?x:_,.8,-.2,0,it+1.4,2.3,it,3);for(let lt=-1;lt<=1;lt++){const st=(a?5:4)-ga(lt);W.oval(r?_s:x,st,-.7,lt*2,1.8,1.6,1.2),r?(W.box(fs,st+1,-1,lt*2),W.box(10510635,st,-2,lt*2,st+1,-2,lt*2)):W.box(l?nr:co,st+2,-1,lt*2)}}}),{s:P,end:O,front:N,x:z,y:q,a:J,b:Y,thigh:K,shin:dt,foot:ht}}));A.userData.flexible=!0;const y=a||i?.ursine,b=r||i?.cat,R=i?.hound,U=Se.clamp((oi[n].front+.3)*t/w.scale.x-(10+m*.93+5),4.15,11.5),I=(P,O,N,z,G)=>{const q=t*u.scale.y,J=P==="fall"?Xc(O):P==="down"?1:0,Y=1-J,K=le(N*(y?2.14:R?3.65:3))*Y,dt=P==="run"||P==="charge"||P==="walk",ht=P!=="walk",$=P==="charge",W=m*(ht?y?1.72:2.08:1.25),it=G==null?N*(y?1.85:i?.narrow?2.9:2.35)/Math.sqrt(q):G/(w.scale.x*u.scale.x*W),lt=it*2*na,st=dt?We(O*($?4:8))*We((1-O)*($?3.3:8)):0,gt=st*(ht?1:.57),Lt=Jt(O,R?.37:y?.24:.3,.6,.963),F=P==="pounce"?Jt(O,.245,.48,.825):0,Dt=P==="pounce"?We((O-.3)/.21)*We((.824-O)/.208):0,k=P==="bite"?Lt:0,V=P==="swipe"?Lt:0,B=$?Jt(O,.15,.6,.91):0,Q=P==="fire"?Jt(O,.13,.46,.93):0,H=["bite","swipe","pounce","charge","fire"].includes(P)?Jt(O,0,y?.33:.25,.49):0,j=s&&P==="pounce"?We(O/.14)*We((.37-O)/.1):0,pt=P==="swipe"?Jt(O,.58,.71,.95):0,vt=P==="pounce"?Jt(O,.693,.823,.995):0,C=P==="bite"?Jt(O,.6,.715,.94):0,E=P==="hit"?Jt(O,0,.21,.86):0,Z=P==="hit"?Jt(O,.09,.5,1):0,rt=P==="dodge"?Jt(O,.05,.48,.98):0,ut=P==="guard"?Jt(O,0,.5,1):0,ot=P==="fall"?Jt(O,0,.26,.64):0,At=(z??c*q)/(w.scale.y*u.scale.y),xt=Se.clamp((At*.84-m-d+2)/m,-.68,.55),wt=Yr(0,-xt)*Yr(k,V,B,F),Ft=Se.clamp(At/f,.28,1.5),mt=(7.4*Ft+5*Yr(0,1/q-1)*MM(1,Ft))*F,Et=le(lt*2)*.036*gt-.045*H+.115*F+(y?.34:.19)*V-(o?.04:.078)*B+.046*Q+.13*E-.048*Z-.09*vt-.105*wt,kt=m+.28*K-(o?1.35:b?3.63:2.8)*H-gt*(1.7+.9*so(lt*2))-.6*k-3.15*vt-2.1*Z-2.35*rt-ut-4.2*wt,Pt=(R?3.4:2.65)*k+3.3*B+U*(V+Dt)-1.8*E-2.2*H-1.9*C-1.7*rt+.72*vt,_t=(i?m:a?24:o?16.5:20)*J*Y;M.position.set(Pt,(kt+mt)*Y+(i?i.width+2.45:a?12.4:r?11:o?9.45:10)*J+_t,1.65*rt+.54*le(lt)*st+.85*E),M.rotation.z=Et-J*.04,M.rotation.x=J*1.52+.09*rt+.1*E-.1*V+.08*pt,M.rotation.y=.042*le(lt)*gt+.12*rt+.12*Z-.18*pt+(P==="swipe"?.16*H:0),g.scale.set(1-.016*H,1+.014*K-.025*vt,1+.029*K+.036*H+.044*Q),v.position.x=h+1.5*k-.83*H-.8*E,v.position.y=d+.37*K-(o?.4:1.5)*H-3.5*j+.64*so(lt*2)*gt-(o?.65:1.6)*B+xt*(k*2+B)-vt+.94*E,v.rotation.z=-.055+.03*le(N*2)*Y-(o?.01:.08)*gt-(o?.06:.16)*H-.11*F+.21*E+.09*k+.135*Q-.1*J-.12*vt+.25*xt*(k+B)+.1*ot,v.rotation.y=((s?.56:.345)+le(N*1.7)*.041)*(1-Yr(st,k,V,B,F,Q,J))-.08*V+.29*E+.21*C-.16*rt-.14*pt,v.rotation.x=-.14*E+.14*C+.22*ot-.12*J,S.rotation.z=(s?.075:-.09)-.043*K-.13*gt-.53*F-.65*Q-.24*E-.22*V+.08*J-(P==="bite"?.73*Jt(O,.058,.43,.606):0),A.rotation.y=((i?.21:.33)*le(N*2.2)+.17*gt*le(lt)-.24*V+.28*rt)*Y+(i?.09:.21)*J,A.rotation.z=.09*le(N*2)*Y-.48*gt-.31*H-.33*F-.48*V-.29*E-.28*wt,L.rotation.z=(.18*le(N*2.7+.4)-.12*gt-.23*F-.24*pt)*Y,L.rotation.y=(.44*le(N*2.2+1)+.27*rt-.38*V)*Y,j&&(v.rotation.y*=1-.84*j,v.rotation.z+=.23*j,A.rotation.z-=.19*j,L.rotation.y+=.28*j*le(O*22));for(const{s:It,end:X,front:yt,x:St,y:Ut,a:Mt,b:ft,thigh:Rt,shin:Ht,foot:ne}of T){const Kt=ht&&!y?(yt?0:.45)+(It===1?.19:0):It===X?0:.5,Ve=Wc(it+Kt,W,ht?.39:.56),Yt=Ve.lift*st,Ce=(yt?1.5+It*2.15:-2.3+It*3.1)*(1-st*.8)+Ve.x*st-Pt*(1-Yr(F,V,B))+.75*vt,Gn=kt+Ut+St*le(Et)-2.5-Yt*(ht?6.8:3.8)-(It===1?3:1)*rt;if(uu(Rt,Ht,ne,Ce,Gn,Mt,ft,-X,Ve.pitch*st),Rt.rotation.z-=Et,Rt.rotation.x=-It*.13*rt,yt){const gn=It===-1&&P==="swipe",Wn=Dt+(gn?V:0);s&&(Rt.position.x=St+2.5*Wn);const ai=1.61+.46*xt-Et-.15*F;Rt.rotation.z+=(ai-Rt.rotation.z)*Wn+(gn?.66*H+.23*pt:0),Ht.rotation.z+=(-.08-Ht.rotation.z)*Wn+(gn?.49*H+.42*pt:0),ne.rotation.z+=(-1.13-ne.rotation.z)*Wn+1.2*Wn*(1-Wn)-.18*vt,Rt.rotation.x+=-It*F*.12+(gn?.54*H-.29*V-.34*pt:0)}else Rt.rotation.z-=F*1.04-.11*j,Ht.rotation.z+=F*.36;Rt.rotation.z+=J*((yt?.57:-.34)+It*.15)+ot*It*.15,Ht.rotation.z-=J*X*.6}};return I("idle",0,0),{root:u,pose:I}}function wM(n,t,e){const i=ie(n),s=i?vM(t,n):n==="ibex"||n==="croc"||n==="muskox"||n==="elk"?oM(n,e):EM(n,e),r=s.pose,o=Q2(s.root);let a=!1;return s.pose=(...l)=>{!a&&s.root.rotation.y!==0&&(le(s.root.rotation.y)<0===i&&(s.root.children[0].scale.z*=-1),a=!0),r(...l),o(l[0]==="down"?1:l[0]==="fall"?l[1]:0)},s}const{clamp:Bh,lerp:ip}=Se;function TM(n){const t=n.frames,e=n.config.live?3601:t.length,i={left:new Float32Array(e),right:new Float32Array(e)};function s(a){for(const l of["left","right"])for(let c=Math.max(1,a);c<t.length;c++){const f=t[c][l],m=t[c-1][l];(f.action==="walk"||f.action==="run"||f.action==="charge")&&(i[l][c]=(f.action===m.action?i[l][c-1]:0)+(f.x-m.x)*Math.sin(f.yaw)+(f.z-m.z)*Math.cos(f.yaw))}}if(s(1),n.config.live){const a=[],l=()=>{const c=a.length;c&&s(c);for(let f=c;f<t.length;f++){const{left:m,right:h}=t[f],d=a[f-1],_=[m.x,m.z,h.x,h.z];if(d)for(let x=0;x<4;x++)_[x]=ip(d[x],_[x],.34);a.push(_)}};return l(),{replay:n,smooth:a,stride:i,extend:l}}const r=t.map(({left:a,right:l})=>[a.x,a.z,l.x,l.z]),o=r.map((a,l)=>{const c=[0,0,0,0];for(let f=-12;f<=12;f++){const m=r[Bh(l+f,0,r.length-1)];for(let h=0;h<4;h++)c[h]+=m[h]*(13-Math.abs(f))/169}return c});return{replay:n,smooth:o,stride:i,extend:()=>{}}}function AM(n,t,e,i,s,r,o,a,l=1){const{replay:c,smooth:f}=n,[m,h,d,_]=f[t],x=Math.max(.01,Math.hypot(m-d,h-_)),p=(m+d)/2,u=(h+_)/2,w=!c.config.live&&c.winner!=="draw"?Se.smoothstep(e,c.duration-1.52,c.duration-.2):0,M=1-Se.smoothstep(e,0,1.32);let v=0;if(a)for(const G of c.events){if(c.config.live&&G.t>e||G.t>e+.55)break;if(!G.damage||G.t<e-.7)continue;const q=Se.smoothstep(e,G.t-.52,G.t+.05)*(1-Se.smoothstep(e,G.t+.05,G.t+.68));v=Math.max(v,q*Bh((G.damage+(G.counter?15:0))/33,.18,1))}const g=c.config.live?.1*Math.sin(e*.53):a?.34*Math.sin(.83*e)+M*.45-w*.38:.19*Math.sin(.45*e),S=Math.atan2(h-_,d-m)+g,A=Math.max(1.72,r*(c.config.live?2.27:a?1.96:2.18)),L=c.config.live?.9-.08*v:a?1-.25*v-.13*w:1,T=x+(o.left+o.right)*L+Math.max(.79,.48*r),y=Math.max(A,T/(s*l))*(c.config.live?1.02-.032*v:a?1-.105*v+.022*M-.043*w:1),b=Math.max(2.4,Math.min(7.7-Math.hypot(p,u)*.46,y*1.36)),R=.225*Math.sin(g)*(T-.8)**2/b,U=Bh((.44*(o.right-o.left)*L+R)/x,-.45,.45),I=p+(d-m)*U,P=u+(_-h)*U,O=i.left.hp===0||i.right.hp===0,N=ip(c.config.live&&s<1?.43:.49,.4,O?w:0)*r,z=c.config.live?.346+.025*Math.cos(e*.83):a?.195+.072*Math.cos(e*.93)-.134*M+.15*w-.06*v:.22;return{targetX:I,targetZ:P,d:b,angle:S,span:y,focus:Math.max(.29,N),rise:z}}const{sin:ss,cos:pi,max:RM,min:Bo,PI:ac}=Math,{clamp:zs}=Se,cc=new Xt(4462113),Hs=new Xt(16760115),Ii=new Xt(16774056),lc=new Xt(15935009),zo=new Xt(16740902),Vs=new Xt(8454143),CM=new Xt(1208756),Qd=new Xt(1497769),PM=new Xt(16746534),Ho=512;function DM(n){const t=new mn,e=new sn(new Float32Array(Ho*12),3).setUsage(wc),i=new sn(new Float32Array(Ho*16),4).setUsage(wc),s=new Uint16Array(Ho*6);for(let y=0;y<Ho;y++){const b=4*y;s.set([b,b+1,b+2,b,b+2,b+3],y*6)}t.setAttribute("position",e),t.setAttribute("color",i),t.setIndex(new sn(s,1));const r=new dr({vertexColors:!0,transparent:!0,depthWrite:!1,side:ti,fog:!1});r.forceSinglePass=!0;const o=new He(t,r);o.frustumCulled=!1,o.renderOrder=2,o.visible=!1,n.add(o);let a=0,l=0,c=0,f=1,m=0,h=Hs,d=1;function _(y){l=y.x,c=y.z,f=ss(y.yaw),m=pi(y.yaw)}function x(y,b){h=y,d=b}function p(y,b,R){a>=Ho*4||(e.setXYZ(a,l+f*y-m*R,b,c+m*y+f*R),i.setXYZW(a++,h.r,h.g,h.b,d))}function u(y,b,R,U,I=.019){p(y,I,b),p(y+R,I,b),p(y+R,I,b+U),p(y,I,b+U)}function w(y,b,R,U,I,P,O,N=.02){const z=pi(P),G=ss(P),q=pi(O),J=ss(O);p(y+R*z,N,b+U*G),p(y+R*q,N,b+U*J),p(y+(R-I)*q,N,b+(U-I)*J),p(y+(R-I)*z,N,b+(U-I)*G)}function M(y,b,R,U,I,P=0){p(y-U,b-I,R),p(y+U,b-I,R),p(y+U+P,b+I,R),p(y-U+P,b+I,R)}function v(y,b,R,U,I){const P=.5+.5*pi(R*4);for(let z=0;z<32;z++){const G=z*ac/16,q=G+ac/16;z%8===3||z%8===4||(x(cc,I?.66:.49),w(0,0,y+.021,b+.021,.087,G,q),x(U?Ii:Hs,.8+.17*P),w(0,0,y,b,.048,G,q),(z%8===0||z%8===7)&&(x(Ii,.94),w(0,0,y,b,.078,G,q)))}const O=zs(y*.092,.042,.074),N=.042+O*.26*P;for(let z=0;z<3;z++){const G=(z+1)*O;x(cc,.96),M(0,N+z*O,b+.069,G+.025,O*.5+.016)}for(let z=0;z<3;z++)x(z===2?Ii:Hs,1),M(0,N+z*O,b+.07,(z+1)*O,O*.5)}function g(y,b){if(y.phase==="recover"||y.range<=0||y.width<=0)return;const R=y.phase==="windup"?zs(y.progress,0,1):1,U=y.range,I=y.width/2,P=Bo(.08,I*.24),O=zs(Math.ceil(U/.25),4,30),N=R>.78;x(lc,(b?.26:.19)+.12*R),u(0,-I,U,y.width),x(N?zo:lc,.14+.16*R),u(0,-I,U*R,y.width);for(let q=0;q<2;q++){const J=q===0?-I:I-P;x(cc,.65),u(0,J-.018,U,P+.036);for(let Y=0;Y<O;Y++){const K=U/O;x(Y/O<R?N?Ii:zo:lc,.98),u(K*Y,J,K*.84,P)}}x(cc,.8),u(U-P-.02,-I,P+.02,y.width),x(N?Ii:zo,.99),u(U-P,-I,P,y.width);const z=zs(Math.round(U/.65),1,5);for(let q=0;q<z;q++){const J=U*(.8+R*.11+q)/z,Y=Bo(I*.73,U/z*.45);for(let K=0;K<2;K++){const dt=K===0?Y:-Y;x(N?Ii:Hs,(y.heavy?.81:.62)+R*.18),p(J,.025,0),p(J-Y*.68,.025,dt),p(J-Y*.98,.025,dt),p(J-Y*.3,.025,0)}}const G=(y.heavy?.125:.077)*(.5+R*.5);x(lc,.65),p(U,.022,-I),p(U,.022,I),x(zo,.06),p(U,G+.022,I),p(U,G+.022,-I)}function S(y,b,R){const U=b*.39;for(let I=0;I<10;I++){const P=(I-5)*.232,O=P+.204,N=y+pi(P)*U*.45,z=y+pi(O)*U*.45,G=b*.57+ss(P)*U,q=b*.57+ss(O)*U,J=b*.125;x(CM,.8),p(N-.05,G,J),p(N+.03,G,J),p(z+.03,q,J),p(z-.05,q,J),x(Vs,.77+.23*R),p(N-.025,G,J),p(N+.014,G,J),p(z+.014,q,J),p(z-.025,q,J),x(Vs,.13+.22*R),p(N,G,J),p(z,q,J),p(z,q,-J),p(N,G,-J)}}function A(y,b,R,U){for(let I=0;I<15;I++){const P=2*ac*I/15+b*3.7,O=(I*.382+b*1.9)%1,N=y*(.63-.26*O);if(x(I%3===0?Ii:U?Vs:Hs,1-O),M(pi(P)*N,(.085+O*.94)*y,ss(P)*N,.025*y,.094*y*(1-O),.04*ss(P)),I%3===0)continue;const z=y*(.5+.35*(1-R));x(U?Vs:PM,.85),w(0,0,z,z,.045*y,P,P+.39)}}function L(){a=0,o.visible=!1,t.setDrawRange(0,0)}function T(y,b,R){if(L(),!R.live)return;const U=y.config.venue==="snow",I=R.live.right.attack;I&&R.right.hp>0&&(_(R.right),g(I,U));for(const P of Re){const O=R[P],N=R.live[P],z=y.config[P],G=ie(z.kind)?void 0:oi[z.kind],q=!G,J=G?Math.cbrt(z.mass/G.mass):1,Y=G?G.shoulder*J/100:z.profile.height/100,K=zs(Y*(q?.64:1),.47,1.75),dt=G?G.front*J*.86:Y*.18,ht=G?zs(dt,.38,1.65):.44*K,$=zs(RM(ht*.58,.32*K),.34,1.1);if(_(O),P==="left"&&O.hp>0&&v(ht,$,b,N.focus>=100,U),O.action==="dodge"){const lt=Bo(y.frames.length-1,Math.floor(b*60+1e-4));for(let st=1;st<=Bo(9,lt);st++){const gt=y.frames[lt-st][P],Lt=y.frames[lt-st+1][P];if(gt.action!=="dodge")break;const F=(gt.x-O.x)*f+(gt.z-O.z)*m,Dt=(gt.z-O.z)*f-(gt.x-O.x)*m,k=(Lt.x-O.x)*f+(Lt.z-O.z)*m,V=(Lt.z-O.z)*f-(Lt.x-O.x)*m;for(let B=0;B<3;B++){const Q=Y*(.23+B*.157),H=.034*K*(1-st*.08);x(B===0?Qd:Vs,.69-st*.07),p(F,Q,Dt),p(k,Q,V),p(k,Q+H,V),p(F,Q+H,Dt)}}}const W=N.attack;W?.special&&W.phase!=="recover"&&A(K,b,W.progress,z.kind==="titan"||z.kind==="manul");let it=0;for(let lt=y.events.length-1;lt>=0;lt--){const st=y.events[lt],gt=b-st.t;if(gt>.48)break;if(gt<0||st.from!==P||st.kind!=="block"&&st.kind!=="break"&&st.kind!=="perfect"&&st.kind!=="special")continue;const Lt=st.kind==="break",F=st.kind==="perfect",Dt=st.kind==="special",k=gt/(Lt?.47:Dt?.44:.35);if(k>=1)continue;const V=y.frames[Bo(y.frames.length-1,Math.round(st.t*60))][P];if(_(V),st.kind==="block"&&(it=1-k),F||Dt){const H=K*(.35+1*Math.sqrt(k));x(F?Vs:Ii,(1-k)*.92);for(let j=0;j<24;j++){const pt=j*ac/12+b;w(0,0,H,H,.078*K*(1-k),pt,pt+.222)}}const B=F||Dt?0:dt+.12*K,Q=Dt?16:12;for(let H=0;H<Q;H++){const j=H*2.39996,pt=(.08+k*(.52+H%4*.14))*K,vt=Y*.54+ss(j)*pt+(Lt?.34*k-.68*k*k:.13*k);vt<.03||(x(Lt?H%2?zo:Hs:Dt?H%2?Ii:Hs:H%2?Vs:Qd,1-k*k),M(B+pi(j)*pt,vt,pi(H*4)*pt*.54,K*(Lt?.044:.027)*(1-k),K*(Lt?.088:.049)*(1-k),pi(j)*.058*K))}_(O)}O.hp>0&&(N.guarding||it>.45)&&S(dt,Y,it)}if(a){t.setDrawRange(0,a/4*6);for(const P of[e,i])P.clearUpdateRanges(),P.addUpdateRange(0,a*P.itemSize),P.needsUpdate=!0;o.visible=!0}}return{clear:L,draw:T}}const{clamp:Fl}=Se,LM={sunset:[8999217,16768146],moon:[4864872,10670335],snow:[7968699,15989759]},zh=n=>new dr({color:n,transparent:!0,depthWrite:!1,side:ti}),tf=n=>{const t=new He(new cu(.942,1,40),zh(n));return t.rotation.x=-Math.PI/2,t};function UM(n){const t=new Pc(new Vc(1,8),zh(16777215),120);t.frustumCulled=!1,t.material.opacity=.38,t.renderOrder=1;const e=new Fe,i=tf(16764788),s=tf(16773036),r=new ri;for(let l=0;l<3;l++){const c=[],f=[];for(let d=0;d<=18;d++){const _=d/18,x=.045*Math.sin(_*Math.PI),p=(_-.5)*1.42,u=Math.sin(Math.PI*_)*.24+(l-1)*.15;c.push(p,u+x,0,p,u-x,0),d<18&&f.push(2*d,2*d+1,2*d+2,2*d+1,2*d+3,2*d+2)}const m=new mn;m.setAttribute("position",new Je(c,3)),m.setIndex(f);const h=new He(m,zh(16773043));h.material.blending=la,r.add(h)}n.add(t,i,s,r);function o(){t.count=0,i.visible=s.visible=r.visible=!1}o();function a(l,c,f,m,h){o();const d=l.config.venue??"sunset",[_,x]=LM[d];t.material.color.setHex(_);for(const p of Re){const u=ie(l.config[p].kind),w=Fl(Math.cbrt(l.config[p].mass/(u?70:140)),.45,1.8),M=Math.min(Math.floor(c*60),l.frames.length-1);for(let v=M-M%9;v>Math.max(0,M-190);v-=9){const g=l.frames[v][p],S=l.frames[v-1][p];if(Math.hypot(g.x-S.x,g.z-S.z)<.006||!["run","walk","charge","dodge"].includes(g.action))continue;const A=(v%18?1:-1)*.137*w,L=Math.sin(g.yaw),T=Math.cos(g.yaw),y=w*Math.min(1,(190-M+v)/75);for(let b=0;b<(u?1:2);b++){const R=u?0:(b===0?.32:-.32)*w;e.position.set(g.x+A*T+R*L,.014,g.z-A*L+R*T),e.rotation.set(-Math.PI/2,g.yaw,0,"YXZ"),e.scale.set((u?.067:.089)*y,(u?.145:.116)*y,1),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix)}}}t.instanceMatrix.needsUpdate=!0;for(let p=l.events.length-1;p>=0;p--){const u=l.events[p],w=c-u.t;if(w<0)continue;if(w>.78)break;if(u.kind!=="hit"&&u.kind!=="block"&&u.kind!=="dodge")continue;const M=u.kind==="hit"?u.from:nn(u.from),v=nn(M),g=l.frames[Math.min(l.frames.length-1,Math.round(u.t*60))],S=g[M],A=g[v],L=!!u.counter||u.damage>=24||A.hp===0,T=Math.atan2(A.x-S.x,A.z-S.z),y=Fl(.42+u.damage/65,.46,1.22);if((L||S.action==="charge"||S.action==="pounce")&&w<.54&&u.kind!=="dodge")for(const[b,R]of[i,s].entries()){const U=(w-.07*b)/.47;U<0||U>1||(R.visible=!0,R.material.color.setHex(b?x:u.counter?8781813:x),R.material.opacity=(1-U)**2*(b?.64:.94),R.position.set(A.x,.022+.004*b,A.z),R.scale.setScalar((.13+1.56*Math.sqrt(U))*y))}if((S.action==="swipe"||S.action==="pounce"||S.action==="kick"||S.action==="punch")&&w<.235){const b=w/.235,R=Math.min(h[v]*.76,Math.hypot(A.x-S.x,A.z-S.z)*.47);r.visible=!0,r.position.set(A.x-Math.sin(T)*R,Math.min(m[M],m[v])*.92+.18*(1-b),A.z-Math.cos(T)*R),r.quaternion.copy(f.quaternion),r.translateZ(Math.min(.48,h[v]*.58+.12));const U=M==="left"?1:-1;r.rotateZ(U*((S.action==="kick"?.53:-.72)+b*.28));const I=Fl(m[M]*.72,.38,1.16);r.scale.set(U*I*(.58+b*.68),I*(1-b),I),r.children.forEach((P,O)=>{const N=P;N.visible=O===1||S.action==="swipe",N.material.color.setHex(u.kind==="block"?9691135:u.counter?8256493:16768145),N.material.opacity=(1-b)*(u.kind==="dodge"?.37:.87)})}break}}return{draw:a,clear:o}}const ze=Math.PI*2,{cos:gi,sin:ue,sqrt:us,abs:Te,max:zi,floor:Jn}=Math;function vc(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function IM(n="sunset"){return{sunset:{fog:16622185,density:.029,key:16768931,fill:16767932,hemi:16774375,ground:11559538,keyPower:2.35,fillPower:1.35,hemiPower:1.61},moon:{fog:4800390,density:.027,key:10406655,fill:16762538,hemi:12965631,ground:8540292,keyPower:2.68,fillPower:1.25,hemiPower:1.45},snow:{fog:11852271,density:.024,key:16772038,fill:14939135,hemi:15202047,ground:9743826,keyPower:2.13,fillPower:1.38,hemiPower:1.48}}[n]}function NM(n){const t=n==="moon",e=n==="snow",i=768,s=23/i,r=vc(73453),o=new Uint8ClampedArray(i*i*4),a=Float32Array.from({length:16384},()=>r()-.5),l=(m,h)=>a[(m&127)+((h&127)<<7)];function c(m,h){const d=Jn(m),_=Jn(h),x=m-d,p=h-_;return(l(d,_)*(1-x)+l(d+1,_)*x)*(1-p)+(l(d,_+1)*(1-x)+l(d+1,_+1)*x)*p}for(let m=0,h=0;m<i;++m){const d=(m-i/2)*s;for(let _=0;_<i;++_,h+=4){const x=(_-i/2)*s,p=us(x*x+d*d),u=l(_,m),w=c(_/23,m/14),M=w*24+c(_/6,m/3)*10+c(_/59,m/64)*16,v=Jn(M*.16)*6+u*11,g=p+w*.026+u*.038,S=g>9.12&&g<9.39,A=Te(g-9.02)<.036||Te(g-9.5)<.05,L=Te(g-3.27)<.047||Te(g-3.43)<.021;let T=0;(S||A||L||g>3.46&&g<3.7&&Te(ue(Math.atan2(x,d)*16))<.11)&&u+w*.4>-.39&&(T=S?-.85:L?.71:.87);const y=Math.atan2(x,d);if(g>8.39&&g<8.98&&Te(Te(g-8.68)+.26*Te(ue(y*32))-.25)<.044&&(T=.71),g>2.67&&g<3.22&&Te(g-2.71-Te(ue(y*4))*2.09)<.078&&(T=.58),t){const q=y*12/Math.PI,J=Te(q-Math.round(q));g>3.79&&(J<.044/g||Te(g%1.6)<.027)&&(T=-.41),g<2.93&&Te(g*(1.84-Te(gi(y*4)))-2.4)<.043&&(T=.29),Te(g-2.86)<.036&&Te(ue(y*4))<.43&&(T=.57)}const b=d*.781-x*.625,R=x*.781+d*.625+us(zi(0,15.23**2-b*b)),U=Math.atan2(x-R*.781,R*.625-d),I=R<7?28:32,P=Te(U*I/ze-Math.round(U*I/ze)),O=(I===28?4.38:7.83)+us(zi(0,1.5-P**2*11)),N=P<.35&&R<O&&R>(I===28?3.7:6.98),z=zi(0,p-8.7)*.19+zi(0,p-10.1)*.32,G=Math.min(.68,z+(N?.025:.17)*Se.clamp((10.54-R)*3,0,1));if(t){const q=v*.65+Math.floor(c(_/76,m/76)*5)*3;o[h]=(67+q+T*67)*(1-G),o[h+1]=(71+q+T*130)*(1-G),o[h+2]=(109+q+T*147)*(1-G*.72)}else if(e){const q=Te(w*2.2+c(_/78,m/88))<.05&&g>3.7?14:0,J=v*.75+q;o[h]=(183+J-T*74)*(1-G*.9),o[h+1]=(209+J-T*61)*(1-G*.65),o[h+2]=(228+J-T*35)*(1-G*.47)}else o[h]=(201+v+T*51)*(1-G),o[h+1]=(143+v+T*73)*(1-G),o[h+2]=(88+v*.8+T*78)*(1-G*.32);o[h+3]=255}}for(let m=0;m<6600;m++){const h=Jn(r()*i),d=Jn(r()*i),_=1+Jn(r()**2*7),x=1+Jn(r()*1.6),p=(r()<.49?1:-1)*(7+r()*22);for(let u=0;u<_;u++)for(let w=0;w<x;w++){if(r()<.2||h+u>=i||d+w>=i)continue;const M=(h+u+(d+w)*i)*4;for(let v=0;v<3;v++)o[M+v]=Se.clamp(o[M+v]+p,0,255)}}const f=new ou(new Uint8Array(o.buffer),i,i);return f.colorSpace=un,f.magFilter=fn,f.minFilter=$o,f.generateMipmaps=!0,f.needsUpdate=!0,f}const Kn=()=>({matrices:[],colors:[]});function ef(n="sunset"){const t=n==="moon",e=n==="snow",i=new ri;i.name="Flavian amphitheatre";const s=vc(726273),r=k=>k[Jn(s()*k.length)],o=Kn(),a=Kn(),l=Kn(),c=Kn(),f=[Kn(),Kn(),Kn(),Kn()],m=[Kn(),Kn(),Kn()],h=[12682331,13207901,13867113,14329461,14722675,12419158],d=[9592136,11695440,12157279,10051144,11036490,10184522],_=[15383427,14722673,15644803,15779983,14855292],x=3745323,p=16038993,u=new Fe,w=new Map;function M(k){const V=w.get(k);if(V)return V;const B=new Xt(k);if(t||e){const Q=B.r*.43+B.g*.42+B.b*.15;t?B.setRGB(Q*.38+.012,Q*.39+.016,Q*.81+.043):B.setRGB(Q*.72+.058,Q*.88+.085,Q+.132)}return w.set(k,B),B}function v(k,V,B,Q,H,j,pt,vt,C=0,E=o){u.position.set(V*ue(k)+B*gi(k),Q,-V*gi(k)+B*ue(k)),u.rotation.set(0,-k,C,"YXZ"),u.scale.set(H,j,pt),u.updateMatrix(),E.matrices.push(u.matrix.clone()),E.colors.push(E===o?M(vt):new Xt(vt))}function g(k,V,B,Q,H,j=48,pt=!1){const vt=2*(k+Q*.5)*Math.tan(Math.PI/j);for(let C=0;C<j;C++)pt&&Math.min(C%(j/4),j/4-C%(j/4))*vt<1.7||v(C*ze/j,k,0,V,vt+.01,B,Q,H)}const S=new He(new ya(23,23),new Nh({map:NM(n)}));S.rotation.x=-Math.PI/2,S.receiveShadow=!0,i.add(S);for(let k=0;k<580;k++){const V=s()*ze,B=2.85+us(s())*7.45,Q=(.018+s()**3*.115)*(B<5?.55:1);v(V,B,0,.13*Q,Q,.39*Q,.75*Q,r([10709822,12352589,14920564,15776637]),s()*.31)}g(10.9,.8,1.6,.44,6503989,48,!0);for(let k=0;k<80;k++){if(Math.min(k%20,20-k%20)<2)continue;const V=k*ze/80;for(let B=0;B<4;++B){const Q=s()*.018;v(V,10.735+Q,0,.29+B*.351,.845,.338,.38,r(B<2?d:h))}}g(10.66,.103,.206,.43,7553071,48,!0),g(10.63,.244,.082,.38,11298888,48,!0),g(10.69,1.42,.091,.42,8145465,48,!0),g(10.65,1.54,.16,.59,14919794,48,!0),g(10.78,1.664,.09,.59,16763528,48,!0);for(let k=0;k<24;k++){if(k%6===0)continue;const V=k*ze/24;v(V,10.43,0,.84,.405,1.38,.39,10181443),v(V,10.38,0,.19,.58,.38,.58,8934207),v(V,10.36,0,1.44,.53,.16,.53,13930336),v(V,10.36,0,1.59,.66,.16,.59,15579508)}function A(k){v(k,10.75+.43,0,1.37,3.76,2.74,.28,x);for(let H of[-1,1]){v(k,10.75+.13,H*1.56,1.12,.86,2.24,.83,8737082);for(let j=0;j<5;j++)v(k,10.75-.17,H*1.435,.18+j*.35,.564,.343,.49,r(h));v(k,10.75-.2,H*1.45,.16,.71,.32,.72,10380101),v(k,10.75-.16,H*1.46,1.48,.76,.16,.78,15777153)}for(let H=-8;H<=8;H++){const j=H*.14,pt=1.48+us(zi(0,1.18*1.18-j*j));v(k,10.75+.018,j,pt*.5,.137,pt,.23,r([6305831,7158821,5189671,5713950])),H%2===0&&v(k,10.75-.168,j,pt*.5,.058,pt,.13,3154986)}for(const H of[.24,.95,1.72,2.25]){const j=H>1.48?us(1.3923999999999999-(H-1.48)**2):1.18;v(k,10.75-.24,0,H,2*j,.093,.09,3548971);for(let pt=-3;pt<=3;pt++)v(k,10.75-.295,pt*j/3.3,H,.038,.038,.042,12944711)}for(let H=0;H<15;H++){const j=(H+.5)*Math.PI/15,pt=H===7;v(k,10.75-.17,gi(j)*1.451,1.48+ue(j)*1.451,pt?.72:.55,.342,pt?.83:.59,pt?16040832:r(_),j),v(k,10.75-.127,gi(j)*1.765,1.48+ue(j)*1.765,.092,.383,.39,11036231,j)}v(k,10.75-.63,0,2.92,.16,.16,.06,10115890,Math.PI/4),v(k,10.75-.67,0,2.92,.085,.085,.04,p,Math.PI/4)}for(let k=0;k<4;k++)A(k*ze/4);for(let k=0;k<4;k++){const V=k*ze/4;for(const B of[-1,1]){const Q=t?7856127:e?12577535:14917698;v(V,10.395,.237*B,1.34,.102,.12,.09,Q,Math.PI/4,l);for(let H=0;H<8;H++){const j=H*Math.PI/4;v(V,10.34,.237*B+.073*gi(j),1.236+.085*ue(j),.035,.073,.035,Q,j,l)}}if(e)for(let B=-10;B<=10;B++){const Q=B*.145,H=1.48+us(1.8**2-Q*Q);v(V,10.46,Q,H+.01,.215,.128+.07*ue(B),.56,15793151,0,l),B%3===0&&v(V,10.115,Q,H-.122,.048,.32+.105*gi(B),.062,11592445,0,l)}}const L=t?[5852037,3363727,8410512,10974833,4015466,6516907,9135759]:e?[2376022,6256251,2976888,10369335,10183504,6842500,5651542]:[8531764,12804409,13867353,13206867,10127196,10306112,6051157,6505299,3433577,7956054,5781058,5522768,12951672,13476719],T=[8930609,11623734,13400400,15114604,15903344,9916727],y=[2498086,4925733,3745330,3416370,7426114,5518384];for(let k=0;k<4;k++){const V=11.43+k*.805,B=1.435+k*.416;g(V,B*.5,B,.88,k%2?7160380:7883064),g(V,B,.08,.93,12810833);const Q=124+k*10;for(let H=0;H<Q;H++){const j=(H+k*.29+s()*.14)*ze/Q;if(Te(ue(j*2))<.14||s()<.115)continue;const pt=f[Jn(s()*f.length)],vt=.41+s()*.19,C=r(T),E=r(L),Z=s()<.19;if(v(j,V,0,B+vt*.49,.353,vt,.25,E,0,pt),v(j,V,0,B+vt+.105,.212,.23,.229,C,0,pt),v(j,V+.016,0,B+vt+.217,.23,.112,.25,r(y),0,pt),e&&v(j,V,0,B+vt+.279,.27,.086,.27,E,0,pt),Z){const rt=s()<.5?-1:1;v(j,V-.02,.224*rt,B+vt+.026,.086,.335,.11,C,-rt*.43,pt),v(j,V-.02,.298*rt,B+vt+.188,.109,.111,.116,C,0,pt)}else s()<.32&&v(j,V-.135,0,B+vt*.57,.105,vt*.85,.041,14727048,.44,pt)}for(let H=0;H<4;H++){const j=H*ze/4;v(j,V-.24,0,B+.106,1.36,.2,.46,r(h)),v(j,V+.16,0,B+.304,1.36,.2,.46,r(h))}}function b(k,V,B,Q,H){const j=Math.tan(Math.PI/V)*2*k,pt=j*.368,vt=.94;B<4&&g(k,B*.5,B,vt,7554363,V);for(let C=0;C<V;C++){const E=C*ze/V,Z=E+Math.PI/V,rt=(Q+B)*.5;if(v(Z,k,0,rt,j*.285,Q-B,vt,r(h)),v(Z,k-.5,0,rt,j*.146,Q-B,.39,r(_)),v(Z,k-.515,0,B+.15,j*.24,.29,.56,14062940),v(Z,k-.54,0,B+.323,j*.18,.131,.44,15775355),v(Z,k-.53,0,Q-.12,j*.206,.195,.54,14261356),v(Z,k-.52,0,Q+.025,j*.266,.14,.61,15778186),e){v(Z,k-.36,0,Q+.157,j*.326,.165,.98,16187391,0,l);for(let ut=-2;ut<=2;ut++)v(Z,k-.893,ut*.173,Q-.05,.052,.21+.22*(1+ue(ut*3.7+C)),.074,12969727,0,l);if(C%7!==3&&C%7!==4)continue}for(let ut=0;ut<11;ut++){const ot=(ut+.5)*Math.PI/11,At=pt+.154,xt=gi(ot)*At,wt=Q+ue(ot)*At;v(E,k-.045,xt,wt,.415,At*.305,vt+.12,r(h),ot),v(E,k-.585,xt,wt,ut===5?.478:.3,At*.296,.136,r(_),ot)}for(let ut=0;ut<14;ut++){const ot=(ut-6.5)*j/14,At=Q+us(zi(0,(pt+.16)**2-ot*ot));v(E,k,ot,(At+H)*.5,j/13.47,H-At,vt,r(d))}v(Z,k-.54,0,(Q+H)/2,j*.129,H-Q,.31,13669220),v(Z,k-.61,0,H-.22,j*.217,.27,.5,15248500)}e||(g(k,H-.1,.19,1.22,8669495,V),g(k,H+.026,.17,1.46,14852720,V),g(k,H+.19,.2,1.19,10378818,V),g(k,H+.34,.145,1.47,15840887,V))}if(b(15.23,28,3,4.385,6.275),!e)b(16.58,32,6.585,7.83,9.63),g(16.58,10.18,.287,1.12,11825485,32),g(16.58,10.36,.124,1.36,15905649,32);else{const k=vc(7830);for(let V=0;V<70;V++){const B=ze*(V+k()*.58)/70,Q=17.6+k()*4.2,H=1.55+2.46*k(),j=2.15;v(B,Q,0,j+H*.36,.19,H*.75,.19,4535864,0,l);for(let pt=0;pt<5;pt++){const vt=H*(.51-pt*.089),C=j+H*(.27+pt*.163);v(B,Q,0,C,vt,H*.168,vt,1983827,0,l),v(B,Q,0,C+.067*H,vt*.87,H*.103,vt*.87,13034484,0,l)}}for(let V=0;V<104;V++){const B=ze*V/104;Te(ue(2*B))<.32||(v(B,10.53,0,1.733,.76,.114+k()*.083,.64,15399423,0,l),v(B,10.08,0,.035,.76,.05+k()*.27,.48+k()*.45,14019829,0,l))}}if(t)for(let k=0;k<28;k++){if(k===27||k===1)continue;const V=ze*k/28,B=k%2?4.88:5.18;v(V,14.87,0,(B+5.75)/2,.039,5.75-B,.046,10134748,0,l),v(V,14.87,0,B,.375,.375,.22,2235468,Math.PI/4,l),v(V,14.71,0,B,.242,.242,.19,k%2?6022655:12553727,Math.PI/4,c),v(V,14.66,0,B,.09,.09,.19,15007743,Math.PI/4,c);for(const Q of[-1,1])v(V,14.71,.17*Q,B-.13,.051,.225,.12,13608048,-Q*.48,l)}const R=t?[".....xxx.....","...xxx.......","..xxx.....x..",".xxx.....xxx.",".xxx......x..",".xxx.........",".xxxx.......x","..xxxx.....xx","...xxxxxxxxx.","....xxxxxxx..","......xxx...."]:e?["....x.x.x....",".x...xxx...x.","..x...x...x..","xxx.x.x.x.xxx","...xxxxxxx...",".xxxxxxxxxxx.","...xxxxxxx...","xxx.x.x.x.xxx","..x...x...x..",".x...xxx...x.","....x.x.x...."]:["......x......",".....xxx.....","......x......",".x....x....x.","x.x...x...x.x",".xx...x...xx.","x.x...x...x.x",".xx.xxxxx.xx.","..xx..x..xx..","...xx.x.xx...",".....xxx....."];function U(k,V,B,Q){const H=[8528690,9772331,12988720,12527153,11344940,9378601,11280944,13446705,12263981,9771301,12199207,13120050,11280425,9708336,8526120],j=Q*.078,pt=t?8380410:e?15204351:16760136,vt=B-1.1*Q;v(k,V+.212,0,vt,.088,2.9*Q,.09,5844776),v(k,V,0,B,1.59*Q,.073,.09,9917478);for(const C of[-1,1])v(k,V,C*.76*Q,B,.088,.135,.142,p),v(k,V,C*.822*Q,B,.09,.09,.09,p,Math.PI/4);for(let C=-7;C<=7;C++){const E=2.6*Q-Te(C)*.086*Q,Z=V+.029*(1+ue(C*1.36)),rt=H[C+7]>>>16,ut=t?(rt>>1<<16)+8960+rt:e?1245184+(rt>>1<<8)+Jn(rt*.72):H[C+7];v(k,Z,C*j,B-E/2-.045,j+.002,E,.041,ut,0,a),v(k,Z-.033,C*j,B-E+.035,j+.002,.045,.04,pt,0,a),Te(C)===7&&v(k,Z-.034,C*j,B-E/2-.072,j*.38,E-.042,.039,pt,0,a)}v(k,V-.049,0,B-.19*Q,1.08*Q,.035,.029,pt,0,a),v(k,V-.049,0,B-1.94*Q,1.08*Q,.035,.029,pt,0,a);for(const C of[-1,1])v(k,V-.036,.39*C,B-.4*Q,.077,.077,.04,pt,Math.PI/4,a);for(let C=0;C<R.length;C++)for(let E=0;E<R[C].length;E++)R[C][E]==="x"&&v(k,V-.049,(E-6)*j,B-(.66+.081*C)*Q,j+.002,j+.003,.041,(E+C)%5===1?pt:t?13956095:e?16777215:16764507,0,a)}for(let k=0;k<4;k++){for(const V of[-1,1]){const B=k*ze/4+V*Math.PI/7;U(B,10.07,3.944,1.12)}U(k*ze/4+Math.PI/4,14.28,6.318,1.27)}const I=[];function P(k,V,B){const Q=1.71*B;v(k,V,0,.148*B,.494*B,.298*B,.488*B,6898490),v(k,V,0,.34*B,.384*B,.133*B,.38*B,10774081),v(k,V,0,.91*B,.153*B,1.089*B,.165*B,4795434);for(const H of[.47,1.24,1.35])v(k,V,0,H*B,.19*B,.064*B,.19*B,14192702);v(k,V,0,1.424*B,.319*B,.166*B,.325*B,5977904),v(k,V,0,1.54*B,.473*B,.157*B,.467*B,3941929),v(k,V,0,1.636*B,.561*B,.076*B,.55*B,14910510);for(let H=-2;H<=2;H++){const j=[.09,.23,.32,.19,.124][H+2]*B,pt=m[(H+2+I.length)%3];v(k,V,H*.093*B,Q+j/2-.05,.124*B,j+.08,.216*B,t?7885567:16737816,-.08,pt),v(k,V-.06,H*.087*B,Q+j*.36-.08,.093*B,j+.05,.18*B,t?4382719:16764198,-.09,pt),Te(H)<2&&v(k,V-.128,H*.073*B,Q+j*.32-.089,.084*B,j*.67,.106*B,t?15072767:16774050,-.125,pt)}I.push(new nt(ue(k)*V,Q+.12,-gi(k)*V))}for(let k=0;k<4;k++){for(const V of[-1,1])P(k*ze/4+V*.227,9.941,1.03);P(k*ze/4+Math.PI/4,10.03,.92)}const O=new fr(1,1,1),N=new Nh,z=new dr({toneMapped:!1,fog:!1});function G(k,V){const B=new Pc(O,V,k.matrices.length);return k.matrices.forEach((Q,H)=>{B.setMatrixAt(H,Q),B.setColorAt(H,k.colors[H])}),B.computeBoundingSphere(),i.add(B),B}G(o,N),G(l,N),t&&G(c,z);const q=G(a,N);q.instanceMatrix.setUsage(wc);const J=q.instanceMatrix.array.slice(),Y=f.map(k=>G(k,N)),K=m.map(k=>G(k,z)),dt=32,ht=new Uint8Array(dt*dt*4);for(let k=0;k<dt;k++)for(let V=0;V<dt;V++){const B=Math.sqrt((V-15.5)**2+(k-15.5)**2)/16,Q=(V+k*dt)*4;ht[Q]=t?92:255,ht[Q+1]=t?155:134,ht[Q+2]=t?255:28,ht[Q+3]=230*zi(0,1-B)**2}const $=new ou(ht,dt,dt);$.colorSpace=un,$.magFilter=ii,$.needsUpdate=!0;const W=new Vf({map:$,blending:la,depthWrite:!1,transparent:!0}),it=I.map(k=>{const V=new Uh(W);return V.position.copy(k).multiplyScalar(.981),V.position.y=k.y,i.add(V),V}),lt=e?970:t?180:120,st=Float32Array.from({length:lt*4},vc(1958)),gt=new mn,Lt=new sn(new Float32Array(lt*3),3);Lt.setUsage(wc),gt.setAttribute("position",Lt);const F=new Xf(gt,new Wf({color:e?16777215:t?8445951:16763242,size:e?.057:.043,transparent:!0,depthWrite:!1,opacity:e?.81:t?.72:.76,blending:e?ir:la}));F.frustumCulled=!1,i.add(F);function Dt(k){for(let V=0;V<lt;V++){const B=V*4,Q=st[B],H=st[B+1],j=st[B+2],pt=st[B+3];if(e){const vt=H-k*(.075+pt*.064);Lt.setXYZ(V,Q*21-10.5+ue(k*.9+j*9)*.52,(vt-Jn(vt))*8,j*20-10)}else if(t){const vt=5.1+4.59*j;Lt.setXYZ(V,vt*gi(Q*ze)+.36*ue(k+pt*31),.48+H*3.65+.38*ue(k*1.89+j*23),vt*ue(Q*ze))}else{const vt=I[V%I.length],C=(H+k*(.34+pt*.35))%1;Lt.setXYZ(V,vt.x+(Q-.5)*(.28+.4*C)+.28*C,vt.y+C*C+.08,vt.z+(j-.5)*.52)}}Lt.needsUpdate=!0}return Dt(0),{root:i,update(k,V=0){const B=Math.max(0,Math.min(1,V));Dt(k);const Q=q.instanceMatrix.array;for(let H=12;H<Q.length;H+=16){const j=J[H],pt=J[H+1],vt=J[H+2],C=Math.max(0,(j*j+vt*vt>155?6.318:3.944)-pt),E=ue(j*1.62+vt*1.36-pt*.76+k*2.8)*C*.018;Q[H]=j+E,Q[H+2]=vt+E*.79}q.instanceMatrix.needsUpdate=!0,Y.forEach((H,j)=>{H.position.y=.025*ue(3.6*k+4*j)+.068*zi(0,ue(1.62*k+j*1.14))**8+B*(.09+.17*zi(0,ue(10.24*k+j*1.42)))}),K.forEach((H,j)=>{H.position.y=.048*ue(17.5*k+2.23*j)+.018*ue(29.1*k+1.37*j)}),it.forEach((H,j)=>H.scale.setScalar((t?2.97:2.21)+.27*ue(k*11.6+j*3.8)+.18*ue(k*7.48+j*2.4)))}}}function nf(n,t="sunset"){const e=document.createElement("canvas");e.width=640,e.height=360;const i=e.getContext("2d");let s=34791;const r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=t==="moon",a=t==="snow",l=i.createLinearGradient(0,0,0,168);(o?["#100f34","#1d2157","#384286","#625db4","#9c73c1","#df99c8"]:a?["#5389bd","#80b6d7","#c6e7f9","#ffded0","#fff4dc","#d9eafb"]:["#8c4761","#d96261","#f18256","#ffaf59","#ffe895","#ffe7a2"]).forEach((w,M)=>l.addColorStop(M/5,w)),i.fillStyle=l,i.fillRect(0,0,640,360);const f=213,m=n<1?51:65,h=n<1?15:o?24:26,d=640/(n*360),_=(w,M,v,g,S)=>{i.fillStyle=S,i.fillRect(Math.round(w),Math.round(M),Math.round(v),Math.round(g))};if(o){for(let w=0;w<365;w++){const M=r()*640,v=r()*143,g=r();_(M,v,g>.87?2:1,g>.87?2:1,g>.8?"#d4f7ff":"#a39eda"),g>.952&&(_(M-2,v,5,1,"#cbeafa"),_(M,v-2,1,5,"#cbeafa"),_(M,v,1,1,"#ffffff"))}for(let w=0;w<640;w+=2){const M=78+21*Math.sin(w*.014)+9*Math.sin(w*.031),v=20+Math.sin(w*.026)*9+r()*7;for(let g=0;g<10;g++)_(w,M-v+g*v*.1,2,v*.1+1,"rgba(82,218,230,"+.009*g+")")}}i.save(),i.translate(f,m),i.scale(d,1),i.translate(-f,-m);const x=i.createRadialGradient(f,m,12,f,m,o?95:165);x.addColorStop(0,o?"#dbfaff":a?"#fffbeb":"#ffef99"),x.addColorStop(.32,o?"#79b9ed87":a?"#fff3c698":"#ffb532a8"),x.addColorStop(1,o?"#546cf100":a?"#eefcff00":"#ff9f2700"),i.fillStyle=x,i.fillRect(f-172,m-172,344,344);for(let w=-h;w<=h;w++){const M=Math.round(Math.sqrt(h*h-w*w));_(f-M,m+w,2*M,1,o?"#edfbff":"#fffbd0"),o&&M>4&&_(f-M,m+w,Math.floor((M*.19+1)*(1+w/h)),1,"#b4dbff")}if(o)for(const[w,M,v,g]of[[-9,-6,7,3],[-6,-8,4,2],[9,4,6,4],[6,7,5,2],[-3,10,3,2]]){const S=h/24;_(f+w*S,m+M*S,v*S,g*S,"#c8e5ff")}i.restore();const p=o?19:a?34:55;for(let w=0;w<p;w++){const M=Math.round(r()*660-50),v=Math.round(r()*98+(o?22:0)),g=r()*13+4;if(!(Math.abs(M-f)<h*d+27&&Math.abs(v-m)<h)){for(let S=0;S<g;S++){const A=Math.round(M+S*4),L=Math.round(Math.sin(S/g*Math.PI)*r()*(o?4:9));_(A,v-L-1,7,2+L,o?"#737bc7":a?"#fffbeb":v<40?"#f89c69":"#ffcf7c"),_(A,v-L-1,7,Math.max(1,L-1),o?"#444988":a?"#e1f1fb":v<40?"#bb5358":"#f58452")}_(M+6,v+4,Math.round(30*r()),1,o?"#7278bc":a?"#fff9ef":"#ffd590")}}if(a){const w=(v,g,S,A,L,T,y)=>{for(let b=0;b<640;b+=2){let R=0,U=500;for(let q=0;q<v.length;q++){const J=g[q]+Math.abs(v[q]-b)*(n<1?.46:.81+.035*(q%4));J<U&&(U=J,R=q)}const I=v[R],P=b-I,O=U+Math.sin(b*.21)*2.2+Math.sin(b*.08)*3.2+r()*2,N=Math.max(0,S-O-Math.abs(P)*.13+Math.sin(b*.21)*4+Math.sin(b*.72)*3),z=Math.max(0,P*2.1+Math.sin(b*.175)*3);_(b,O,2,230,P<0?A:L),_(b,O,2,N,y),_(b,O+Math.min(N,z),2,Math.max(0,N-z),T);const G=Math.min(N,Math.abs(P)*.54+Math.sin(b*.34)*4);G>4&&_(b,O+N-G,2,G+1,P<0?A:L),N>4&&r()<.43&&_(b,O+N-2,2,3+r()*6,P<0?T:y)}},M=n<1;w([12,111,177,288,409,492,594],M?[73,51,98,78,42,84,54]:[55,24,93,41,17,65,31],M?112:76,"#749abd","#42658e","#fff3e7","#96bedc"),w([41,140,245,337,465,570,660],M?[97,116,103,91,87,118,92]:[68,91,78,64,58,85,67],M?113:83,"#679bb8","#426e96","#d7ecf5","#87b1db")}if(t==="sunset")for(const[w,M]of[[365,61],[380,55],[397,54],[374,70],[410,58]])_(w,M,3,1,"#8e4c46"),_(w+3,M+1,2,1,"#8e4c46"),_(w+5,M,3,1,"#8e4c46");const u=new qm(e);return u.magFilter=u.minFilter=fn,u.colorSpace=un,u}const sf=Se.lerp,FM=Re,Gs=n=>document.getElementById(n),Ws=Se.clamp,Vo=new Fe,Fn=n=>{const t=Math.sin(n*1201+723)*58551;return t-Math.floor(t)},rf=n=>ie(n.kind)?[n.kind,n.profile.height,n.mass,n.profile.reach].join():n.kind;function kl(n,t){const e=wM(n.kind,n.profile,1);e.root.rotation.y=(t==="left"?1:-1)*Math.PI*(ie(n.kind)?.415:.432),e.pose("idle",0,0);const i=new Es().setFromObject(e.root,!0),s=t==="left"?i.max.x:-i.min.x,r=t==="left"?-i.min.x:i.max.x;return{...e,front:s,back:r,height:i.max.y,width:i.max.z-i.min.z}}function Ol(n){return ie(n.kind)?1:Bc(n.kind,n.mass).scale}function Go(n){return ie(n.kind)?n.profile.height*.007:Bc(n.kind,n.mass).shoulder/100}function kM(n){n.traverse(t=>{t instanceof He&&t.geometry.dispose()}),n.removeFromParent()}function of(){const n=new Vc(1,40),t=new He(n,new dr({color:4396839,transparent:!0,opacity:.35,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t}function OM(n){const t=Gs("world"),e=new F2({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),i=new zm,s=new On(41,1,.045,60),r=new O2(s,t);r.enabled=!1,r.minDistance=2.25,r.maxDistance=8.9,r.minPolarAngle=.22,r.maxPolarAngle=Math.PI/2-.045,r.enablePan=!1;const o=UM(i),a=DM(i);let l,c=n.venue??"sunset",f=ef(c);i.add(f.root);let m=0;i.fog=new Rc(16622185,.029);const h=new gd(16768931,2.35);h.position.set(-5,7,-4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22}),h.shadow.camera.updateProjectionMatrix(),h.shadow.normalBias=.012,h.shadow.bias=-3e-4;const d=new gd(16767932,1.35);d.position.set(3,4,5);const _=new jm;i.add(_,h,d);function x(){const Y=IM(c);h.color.setHex(Y.key),h.intensity=Y.keyPower,d.color.setHex(Y.fill),d.intensity=Y.fillPower,_.color.setHex(Y.hemi),_.groundColor.setHex(Y.ground),_.intensity=Y.hemiPower,i.fog=new Rc(Y.fog,Y.density),document.body.dataset.venue=c}x();function p(Y){const K=new Set,dt=new Set;f.root.traverse(ht=>{if(ht instanceof He||ht instanceof Xf||ht instanceof Uh){ht instanceof Pc&&ht.dispose(),ht instanceof Uh||ht.geometry.dispose();for(const $ of Array.isArray(ht.material)?ht.material:[ht.material])dt.add($)}});for(const ht of dt){for(const $ of Object.values(ht))$ instanceof Xe&&K.add($);ht.dispose()}for(const ht of K)ht.dispose();f.root.removeFromParent(),c=Y,f=ef(c),i.add(f.root),x(),i.background instanceof Xe&&i.background.dispose(),i.background=nf(s.aspect,c)}e.shadowMap.enabled=!0,e.shadowMap.type=Yh;const u={left:kl(n.left,"left"),right:kl(n.right,"right")};let w=structuredClone(n);const M={left:Ol(w.left),right:Ol(w.right)},v={left:of(),right:of()};for(const Y of Re)u[Y].root.scale.setScalar(M[Y]),i.add(u[Y].root,v[Y]);const g=new Pc(new fr(1,1,1),new dr({transparent:!0,opacity:.83,depthWrite:!1}),260);g.frustumCulled=!1,i.add(g);const S=new Xt;let A=0,L=1.45,T=1,y=1;const b=(Y,K,dt,ht,$,W=1)=>{A>=260||ht<=0||(Vo.position.set(Y,K,dt),Vo.scale.set(ht,ht*W,ht),Vo.rotation.z=10*K+dt*7,Vo.updateMatrix(),g.setMatrixAt(A,Vo.matrix),g.setColorAt(A++,S.setHex($)))};function R(Y){(Y.venue??"sunset")!==c&&p(Y.venue??"sunset");for(const K of Re)rf(Y[K])!==rf(w[K])&&(kM(u[K].root),u[K]=kl(Y[K],K),i.add(u[K].root)),M[K]=Ol(Y[K]),u[K].root.scale.setScalar(M[K]);w=structuredClone(Y),P()}function U(Y=L){L=Y,T=t.clientWidth,y=t.clientHeight;const K=Math.max(L,T/1260);e.setSize(Math.round(T/K),Math.round(y/K),!1),s.aspect=T/y,Math.abs(m-s.aspect)>.01&&(i.background instanceof Xe&&i.background.dispose(),m=s.aspect,i.background=nf(m,c)),s.updateProjectionMatrix(),r.enabled||P()}function I(Y,K,dt=0){const ht=new nt(Y,K,dt).project(s);return[(ht.x+1)*T*.5,(1-ht.y)*y*.5]}function P(){const Y=T/y,K=T<=760&&y>T,dt=Gs("dock").getBoundingClientRect(),ht=dt.top>0?Math.min(.747,(dt.top-Math.max(19,y*.038))/y):.68,$=K?Math.max(122,Gs("modes").getBoundingClientRect().bottom+50):y<500?100:145,W=Math.max(.225,($+20)/y),it=_t=>({h:u[_t].height*M[_t],nose:u[_t].front*M[_t],tail:u[_t].back*M[_t]}),lt=it("left"),st=it("right"),gt=lt.nose+lt.tail,Lt=st.nose+st.tail,F=(gt+Lt)*(K?1.22:1.39),Dt=Math.max(lt.h,st.h),k=Ws(Dt/1.45,.43,1),V=Math.max(Dt*1.035/Math.max(.2,ht-W),Math.max(F,(K?5.34:6.1)*k)/Y,3.9*k),B=Math.min(7.5,V/(2*Math.tan(Se.degToRad(41)/2))),Q=V*(ht-.5);s.fov=Se.radToDeg(2*Math.atan(V/(2*B))),s.updateProjectionMatrix(),s.position.set(0,Q+.51,B),s.lookAt(0,Q,0),s.updateMatrixWorld();const H=V*Y,j=H*(K?.048:.065),pt=Math.max(-H*(K?.29:.255),-H/2+j+lt.tail),vt=Math.min(H*(K?.194:.223),H/2-j-st.tail),C=Math.max(0,(K?.115:.19)*H-(vt-st.nose-pt-lt.nose)),E=Math.max(-H/2+j+lt.tail,pt-C/2),Z=Math.min(H/2-j-st.tail,vt+(C-(pt-E)));u.left.root.position.set(E,0,0),u.right.root.position.set(Z,0,0);for(const _t of Re)u[_t].root.rotation.y=(_t==="left"?1:-1)*Math.PI*(ie(w[_t].kind)?.415:.432);const[rt,ut]=I(E,0),[ot]=I(Z,0),At=I(0,Dt)[1],xt=Math.max($,At-Math.max(18,y*.032)),wt=(_t,It,X)=>{_t.style.left=It+"px",_t.style.top=X+"px"};wt(Gs("myself"),K?T*.24:Ws(rt,T*.215,T*.31),xt),wt(Gs("opponent"),K?T*.745:Ws(ot,T*.69,T*.785),xt);const Ft=I((E+lt.nose+Z-st.nose)*.5,0)[0];wt(Gs("versus"),K?T*.49:Ft,K?xt-27:At*.44+ut*.56);const mt=Gs("ruler"),Et=ut-I(E,1)[1],kt=Math.min(4,Math.max(1,Math.round(Dt))),Pt=Et*kt;wt(mt,K?T*.083:Math.max(46,rt-Et*(lt.tail+.34)),ut-Pt),mt.style.height=Pt+"px",mt.hidden=!ie(w.left.kind)||Pt<58,mt.dataset.size!==String(kt)&&(mt.dataset.size=String(kt),mt.innerHTML=Array.from({length:kt*10+1},(_t,It)=>'<div class="'+(It%10===0?"big":It%5===0?"mid":"")+'">'+(It%10===0?"<span>"+(kt*10-It)*10+"</span>":"")+"</div>").join(""))}function O(Y){const{root:K,front:dt,back:ht}=u[Y],$=v[Y],W=ie(w[Y].kind),it=W?w[Y].profile.height/175:M[Y];$.position.set(K.position.x,.009,K.position.z),$.scale.set((W?.34:Math.min(.65,(dt+ht)*.21))*it,(W?.52:(dt+ht)*.39)*it,1),$.rotation.set(-Math.PI/2,K.rotation.y,0,"YXZ")}function N(Y,K,dt,ht){let $=0;for(let W=Y.events.length-1;W>=0;W--){const it=Y.events[W],lt=K-it.t;if(lt<0)continue;if(lt>.65)break;const st=Y.frames[Math.min(Y.frames.length-1,Math.round(it.t*60))],gt=it.kind==="block"?nn(it.from):it.from,Lt=M[gt],F=st[nn(gt)],Dt=st[gt];if(it.kind==="hit"||it.kind==="block"){const k=it.kind==="hit"?1:.52;ht&&lt<.19&&($+=k*(1-lt/.19)*Math.min(1,it.damage/34));const V=Math.min(Go(w[gt]),Go(w[nn(gt)]))*.92;for(let B=0;B<15;B++){const Q=B*2.4+W,H=(.55+Fn(B+W)*1.8)*lt,j=Ws(u[nn(gt)].front*M[nn(gt)]/Math.max(.01,Math.hypot(F.x-Dt.x,F.z-Dt.z)),.12,.8),pt=sf(F.x,Dt.x,j),vt=sf(F.z,Dt.z,j);b(pt+Math.sin(Q)*H,V+Math.cos(Q)*H-2*lt**2,vt+.25+Math.sin(3*B)*H,.063*(1-lt/.37)*k,[16765517,16775853,16742194][B%3],2)}}if(it.kind==="fire")for(let k=0;k<66;k++){const V=Ws(lt*3.1-Fn(k)*.84,0,1),B=Fn(k+331),Q=(.9+V*2.08)*Lt;b(Dt.x+Math.sin(Dt.yaw)*Q+(B-.5)*V,1.07*Lt+(Fn(k+71)-.41)*(.3+V*.9),Dt.z+Math.cos(Dt.yaw)*Q+(Fn(5*k)-.5)*V,(1-lt/.65)*(.09+.14*B),[16733201,16761640,16775072][k%3])}}for(const W of FM){const it=dt[W];if(["run","dodge","charge","pounce","fall","walk"].includes(it.action))for(let lt=0;lt<18;lt++){const st=(K*2.43+Fn(lt))%1,gt=Y.frames[Math.max(0,Math.floor((K-st*.32)*60))][W];b(gt.x+(Fn(lt+3)-.5)*.82,st*.31,gt.z+(Fn(lt+51)-.5)*.55,.084*(1-st),c==="snow"?lt%2?15597055:12969471:c==="moon"?lt%2?11838939:14073007:lt%2?16368759:16767886)}}return $}function z(Y,K,dt,ht=!0){A=0;let $=0;if(K)for(const it of K.events){const lt=Y-it.t;lt>=0&&lt<1.18&&($=Math.max($,(1-lt/1.18)*(it.kind==="finish"?1:it.kind==="dodge"?.4:Math.min(1,it.damage/28))))}f.update(Y,$);let W;if(K){const it=Math.min(Math.floor(Y*60+1e-4),K.frames.length-1);W=K.frames[it],l?.replay!==K?l=TM(K):l.extend();for(const V of Re){const B=u[V],Q=W[V];B.root.position.set(Q.x,0,Q.z),B.root.rotation.y=Q.yaw,B.pose(Q.action,Q.phase,Y,Go(w[nn(V)]),l.stride[V][it]);const H=w[V].kind;if((H==="flare"||H==="titan")&&["punch","kick","run"].includes(Q.action)){const j=w[V].profile.height/175;for(let pt=0;pt<12;pt++){const vt=(Y*2.25+Fn(pt))%1;b(Q.x+(.45*Math.cos(pt*3)+.27*Math.sin(Q.yaw))*j,(.22+vt*1.4)*j,Q.z+.33*Math.sin(pt*3)*j,.042*(1-vt)*j,H==="flare"?pt%2?16748850:16772198:8256493,2)}}}const lt=N(K,Y,W,dt),{left:st,right:gt}=W,Lt=(st.x+gt.x)*.5,F=(st.z+gt.z)*.5,Dt=Math.max(u.left.height*M.left,u.right.height*M.right),k=Math.max(.34,.48*Dt);if(r.enabled){const V=new nt(Lt,k,F).sub(r.target);s.position.add(V),r.target.add(V),r.maxDistance=Math.max(2.6,9.4-Math.hypot(Lt,F)),r.update()}else{const V=W.live&&T>y?Ws(1-2*Ws(y*.39,138,206)/T,.52,.87):1,{targetX:B,targetZ:Q,d:H,angle:j,span:pt,focus:vt,rise:C}=AM(l,it,Y,W,s.aspect,Dt,{left:u.left.back*M.left,right:u.right.back*M.right},ht,V);s.fov=Se.radToDeg(2*Math.atan(pt/(2*H))),s.updateProjectionMatrix(),s.position.set(B+Math.sin(j)*H+.063*lt*Math.sin(111*Y),vt+C*H+.048*lt*Math.sin(169*Y),Q+Math.cos(j)*H),s.lookAt(B,vt,Q)}W.live?a.draw(K,Y,W):a.clear(),o.draw(K,Y,s,{left:Go(w.left),right:Go(w.right)},{left:u.left.front*M.left,right:u.right.front*M.right})}else{o.clear(),a.clear(),l=void 0;for(const it of Re)u[it].pose("idle",0,Y/Math.sqrt(M[it]));for(let it=0;it<(c==="snow"?0:48);it++){const lt=(Y*.096+Fn(it*3))%1;b((Fn(it+612)-.5)*10+lt*1.2,lt*3.5,Fn(it+21)*7-4,.018*Math.sin(Math.PI*lt),c==="moon"?8643583:16767617)}}return O("left"),O("right"),g.count=A,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),e.render(i,s),W}function G(Y){r.enabled=Y,Y&&(s.fov=Math.min(80,s.fov),s.updateProjectionMatrix(),r.target.set((u.left.root.position.x+u.right.root.position.x)/2,.83,(u.left.root.position.z+u.right.root.position.z)/2))}U();function q(Y,K){const dt=Y.getContext("2d"),[ht,$]=I(u[K].root.position.x,0),W=$-I(u[K].root.position.x,Math.max(2.04,w[K].profile.height/100+.14))[1],it=W*Y.width/Y.height,lt=t.width/T,st=t.height/y;dt.imageSmoothingEnabled=!1,dt.drawImage(t,(ht-it*(K==="left"?.47:.53))*lt,($-.94*W)*st,it*lt,W*st,0,0,Y.width,Y.height)}function J(Y){const K=u[Y],dt=K.root.position;return I(dt.x,K.height*M[Y]+.17,dt.z)}return{resize:U,render:z,update:R,orbit:G,arrange:P,preview:q,anchor:J,get free(){return r.enabled}}}const ge=n=>document.getElementById(n),Hh=n=>ge(n),Ue=(n,t)=>ge(n).onclick=t,zn=(n,t)=>ge(n).textContent=t,rr=()=>h0({icons:{Gamepad2:zp,Target:r0,SlidersHorizontal:e0,Trophy:o0,ChevronRight:Ip,Sunset:i0,Moon:Xp,Snowflake:n0,Scale:Kp,Compass:Np,Flame:Bp,Shield:Qp,Pawprint:Nu,Rotateccw:Fu,Volumex:ku,Logout:Iu,Eyeoff:Uu,Circleplay:Lu,History:Hp,Volume2:a0,VolumeX:ku,Settings:Jp,Maximize:Gp,Pencil:Yp,PawPrint:Nu,Weight:c0,Plus:Zp,Minus:Wp,Equal:kp,RotateCcw:Fu,Dices:Fp,Swords:s0,Play:jp,Pause:$p,LogOut:Iu,Orbit:qp,EyeOff:Uu,Eye:Op,X:l0,LayoutGrid:Vp,Shuffle:t0,CirclePlay:Lu},nameAttr:"data-icon"}),qc=(n,t)=>{ge(n).innerHTML=t},Dn=_p();let sa,_o,yc,sp="left";const Nc=n=>je(n.kind)+" · "+n.mass+" kg";function Vh(n){return n.winner==="draw"?"战成平局":(n.config.left.kind===n.config.right.kind?Qs(n.winner):"")+je(n.config[n.winner].kind)+"获胜"}const af=!matchMedia("(prefers-reduced-motion: reduce)").matches,cf={sound:!0,shake:af,cinema:af,slow:!0,low:innerWidth<760},Ke={...cf,...pn.get("prefs",cf)},be=ge("dialog"),Jr=pn.get("fights",[]),lf=pn.get("scores",[]),xs=Hh("seek"),hf=[...document.querySelectorAll("meter")],uf=[...document.querySelectorAll("progress")];let Pn,Ae=null,ye=0,lo=1,dn=!0,xo=!1,Xi=!1,$t=null,Wi,Fc=0,df=0,Wo=0,Gh=!1;const Wh=n=>{zn("toast",n),clearTimeout(df),df=window.setTimeout(()=>zn("toast",""),2300)};function Ss(n,t,e){qc("content",'<div class="dialogTitle"><h2>'+n+'</h2><button id="close" class="square" aria-label="关闭">'+Ie("X")+"</button></div>"+t),Ue("close",()=>be.close()),be.onclose=()=>{be.onclose=null,e?e():Ae&&Xi&&!xo&&Mo()},rr(),be.open||be.showModal(),be.scrollTop=0}be.addEventListener("click",n=>{if(n.target!==be)return;const t=be.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&be.close()});function BM(n){sp=n;const{kind:t,profile:e}=Dn[n];if(!ie(t))return;const i=t==="titan";Ss(Qs(n)+" · "+je(t),`<form id="form">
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
    <p class="notes">${bc(t)?"原创幻想角色，能力超出真实人类范围。":"体重范围 25–500 kg。额外体重有助于抵抗冲撞，也会影响移动与耐力。训练主要改善反应和防御。"}</p>
    <button class="primary" type="submit">保存分身</button>
    <p class="notes">数据仅保存在当前浏览器会话中。</p></form>`);const s=ge("form"),r=()=>{const o=new FormData(s),a=Number(o.get("height"));return{height:a,weight:Number(o.get("weight")),reach:Number(o.get("reach"))||a,sprint:Number(o.get("sprint"))||16,training:Number(o.get("training"))}};s.oninput=()=>{clearTimeout(Wo),s.checkValidity()&&(Wo=window.setTimeout(()=>{Wo=0,be.open&&Pn.update({...Dn,[n]:Hn(t,r())})},140))},s.onsubmit=o=>{o.preventDefault();const a=r();xf(n,t,a),Dn[n]=Hn(t,a),sa(),be.close()},be.onclose=()=>{clearTimeout(Wo),Wo=0,Pn.update(Dn)}}function Xh(){me.toggle(Ke.sound),qc("audio",Ie(Ke.sound?"Volume2":"VolumeX")),rr(),ge("audio").title=Ke.sound?"关闭声音":"开启声音",ge("audio").setAttribute("aria-label",ge("audio").title)}function zM(){const n=["sound","slow","shake","cinema","low"];Ss("设置",n.map((t,e)=>'<label class="choice">'+["现场音效","关键命中慢放","撞击震屏","电影跟拍","省电画质"][e]+'<input id="pref-'+t+'" type="checkbox" '+(Ke[t]?"checked":"")+"></label>").join("")+'<p>点击场地名切换日落、月夜和雪山。战术可分别设置，还能试算均势体重。点「训练」可先练习操作。点击头像选角，点击人形角色的姓名牌编辑体测。红条为生命，黄条为体力。</p><p class="notes">动物按体重比的立方根缩放。模拟考虑爪牙、体型、惯性与训练，幻想角色另有特殊能力。60 秒内未分胜负则为平局。游戏仅供娱乐，不能预测真实对抗。</p>'),n.forEach(t=>Hh("pref-"+t).onchange=()=>{Ke[t]=Hh("pref-"+t).checked,pn.put("prefs",Ke),t==="sound"&&Xh(),t==="low"&&oa()})}function HM(){const n=Jr.map((e,i)=>{const s=e.config;return`<button class="historyEntry" data-id="${i}">
      <img src="${vi(s.left.kind)}" alt=""><b>${je(s.left.kind)} vs ${je(s.right.kind)}
      <small>${s.left.mass} kg / ${s.right.mass} kg · ${e.duration.toFixed(1)} 秒</small>
      <small>${ds[s.venue??"sunset"].name} · ${s.live?e.practice?"训练":"手操":Vn[yi(s,"left")].name} / ${Vn[yi(s,"right")].name}</small><span>${Vh(e)}</span></b><img src="${vi(s.right.kind)}" alt="">${Ie("circle-play")}</button>`}).join(""),t=lf.length?"<details><summary>旧版战绩 · 仅查看</summary>"+lf.map(e=>'<p class="notes">'+Nc(e.config.left)+" 对 "+Nc(e.config.right)+" · "+Vh(e)+"</p>").join("")+"</details>":"";Ss("对战记录",(n?n+'<p class="notes">本次会话最近 50 场，点击任一场回看。</p>':t?"":"<p>还没有对战记录。完成第一场对决后，就能在这里比较不同体重下的结果。</p>")+t),document.querySelectorAll(".historyEntry").forEach(e=>e.onclick=()=>{const i=Jr[Number(e.dataset.id)];be.close(),ps(!0,i.inputs?fp(i.config,i.inputs):Ma(structuredClone(i.config)))})}function VM(){const n=[1,1.5,2,.25,.5];lo=n[(n.indexOf(lo)+1)%n.length],zn("rate",lo+"×")}function fu(n){Pn.orbit(n),ge("orbit").classList.toggle("on",n),ge("orbit").setAttribute("aria-pressed",String(n)),ge("orbit").title=n?"切回跟拍":"自由视角",qc("orbit",Ie("Orbit")+"<span>"+(n?"切回跟拍":"自由视角")+"</span>"),rr(),n&&Wh("拖动环视，双指或滚轮缩放")}function ra(n){ge("show").hidden=n,ge("playback").hidden=!n}function Mo(){_o.clear(),$t=null,Wi.controls.reset(),be.onclose=null,be.close(),document.body.dataset.mode="setup",Ae=null,dn=!0,ge("header").hidden=ge("setup").hidden=!1,ge("show").hidden=ge("playback").hidden=!0,fu(!1),me.stop(),sa(),oa(),zn("toast","")}function or(n){Ae&&(dn=n,n?me.stop():(!$t&&ye>=Ae.duration&&(ye=0,Xi=!1,xo=!0),me.play("crowd")),qc("pause",Ie(dn?"Play":"Pause")),rr(),ge("pause").title=dn?"播放":"暂停")}function _a(n,t=!1){if(!n.live){ps(!1,Ma(n));return}const e=gf(structuredClone(n));ps(!1,e.replay,0,{battle:e,tape:dp(),countdown:2,lag:0,practice:t})}function GM(){_o.clear();const n=Hn("human"),t=Hn("lion");t.mass=t.profile.weight=30,_a({left:n,right:t,seed:71,venue:Dn.venue,live:!0},!0)}function rp(){Ss("训练场",`<div class="trainingPair"><img src="${vi("human")}" alt="">人类 70 kg <b>VS</b> 雄狮 30 kg<img src="${vi("lion")}" alt=""></div>
    ${vf()}${Mf("human")}
    <button id="startTraining" class="primary">${Ie("gamepad-2")}开始训练</button>
    <p class="notes">三颗星可分多场点亮，保留到标签页关闭。训练不会改变自由对决配置。</p>`),Ue("startTraining",GM)}function Bl(){if(!$t||dn||Xi||be.open)return;const n=$t;Wi.controls.reset(),or(!0),Ss("对战暂停",Mf(n.battle.replay.config.left.kind)+'<button class="primary" id="resume">'+Ie("play")+'继续对战</button><div class="split"><button class="ghost" id="restartLive">'+Ie("rotate-ccw")+'重新开始</button><button class="ghost" id="leaveLive">'+Ie("log-out")+"退出对战</button></div>",()=>{$t===n&&!Xi&&(kc=performance.now(),or(!1))}),Ue("resume",()=>be.close()),Ue("restartLive",()=>_a(n.battle.replay.config,n.practice)),Ue("leaveLive",Mo)}function ps(n=!1,t,e=0,i=null){be.onclose=null,be.close(),Wi.controls.reset(),$t=i,document.body.dataset.mode=n?"replay":$t?"live":"battle",Ae=t??Ma(structuredClone(Dn)),yc=Rp(Ae,_o.entry),$t&&(Wi.begin(Ae,$t.practice),Wi.draw(Ae,Ae.frames[0],$t.countdown)),xo=n,ye=e,lo=e>0?.5:1,Xi=!1,zn("rate",lo+"×"),zn("comment",""),zn("toast",""),me.stop(),ge("header").hidden=ge("setup").hidden=!0,Pn.update(Ae.config),ra(!0),fu(!1),or(!1),xs.max=String(Ae.duration),xs.value=String(ye),zc(xs),zn("ally",Nc(Ae.config.left)),zn("foe",Nc(Ae.config.right));const s=Ae;me.unlock().then(()=>{if(Ae!==s||dn||(me.play("crowd"),e>0))return;me.play("bell",1,1.35);const r=Re.find(o=>["lion","bear","tiger","ember","polar","blackbear"].includes(s.config[o].kind));if(r){const o=s.config[r].kind;me.play("roar",o==="lion"?1:o==="ember"?1.34:o==="tiger"?.91:.74,.66,r==="left"?-.35:.35)}}),Fc=-1,kc=performance.now()}function WM(){if(!Ae||Xi)return;const n=Ae;if(Xi=!0,or(!0),ra(!0),xo)return;Wi.controls.reset(),Jr.unshift({config:n.config,duration:n.duration,winner:n.winner,...$t?{inputs:$t.tape.inputs,practice:$t.practice}:{}}),Jr.length>50&&Jr.pop(),pn.put("fights",Jr),me.play("bell",.9,2.3);const t=wp(n),e=_o.finished(n),i=e?.title??($t&&n.winner!=="draw"?n.winner==="left"?"你获胜了":"你落败了":Vh(n));Ss(i,`<div class="versusLine"><span>${je(n.config.left.kind)}<small>${n.config.left.mass} kg</small></span>对阵<span>${je(n.config.right.kind)}<small>${n.config.right.mass} kg</small></span></div>
    <div class="results"><div><b>${n.duration.toFixed(1)}s</b>对战时长</div><div><b>${n.hits} / ${n.rightHits}</b>命中 左/右</div><div><b>${n.dodges} / ${n.rightDodges}</b>闪避 左/右</div></div>
    ${$t?Sp(n,$t.practice):""}
    <div class="recap">${ds[n.config.venue??"sunset"].name} · ${$t?$t.practice?"训练":"手操":Vn[yi(n.config,"left")].name} 对 ${Vn[yi(n.config,"right")].name}<small>点击精彩瞬间慢放</small></div>
    ${t.map((s,r)=>'<button class="event" data-index="'+r+'">'+Ie("circle-play")+"<time>"+s.t.toFixed(1)+"s</time><span>"+s.text+"</span>"+(s.damage?"<b>−"+s.damage+"</b>":"")+"</button>").join("")}
    <div class="split"><button class="ghost" id="replay">${Ie("CirclePlay")}观看回放</button><button class="ghost" id="retry">${Ie("RotateCcw")}重新挑战</button></div>
    <button class="primary" id="again">${e?.next??($t?.practice?"返回自由对决":"调整体重再战")}</button>
    ${$t&&!e&&!$t.practice&&n.winner==="right"?'<button id="tryTraining">试试和 30 kg 的雄狮对练</button>':""}
    <p class="notes">${e?"点击关闭返回自由对决。已通过的关卡可随时再战。":$t?.practice?"训练星星可以分多场点亮。按「重新挑战」继续练习。":"调重再战会保留初始站位与随机种子，方便比较。重新挑战会开启一场新的遭遇。"}</p>`,Mo),Ue("again",e?e.action:Mo),ge("tryTraining")&&Ue("tryTraining",rp),be.querySelectorAll(".event").forEach(s=>s.onclick=()=>ps(!0,n,Math.max(.01,t[Number(s.dataset.index)].t-.82))),Ue("replay",()=>ps(!0,n)),Ue("retry",()=>{if($t){_a({...n.config,seed:$t.practice?n.config.seed:pc()},$t.practice);return}if(_o.entry){ps(!1,Ma({...n.config,seed:pc()}));return}Dn.seed=pc(),pn.put("match",Dn),ps()})}function oa(){Pn.resize(Ke.low?innerWidth<600?1.22:2.15:innerWidth<600?.94:1.42)}function op(n){const t=Math.max(0,Math.min(.2,(n-kc)/1e3));if(kc=n,Ae){const e=Ae;if(!dn&&$t){const s=ye;if($t.countdown>0)$t.countdown=Math.max(0,$t.countdown-t),$t.countdown||me.play("bell",1.36,.92);else{for($t.lag+=Math.min(.125,t);$t.lag+1e-8>=1/60&&!$t.battle.done;)$t.battle.step($t.tape.capture(e.frames.length,Wi.controls.read())),$t.lag-=1/60;ye=e.duration,yc.play(s,ye)}}else if(!dn){const s=!xo&&Ke.slow&&e.events.some(o=>(o.damage>=26||o.counter)&&ye>o.t-.103&&ye<o.t+.155),r=ye;ye=Math.min(e.duration,ye+t*lo*(s?.39:1)),yc.play(r,ye)}const i=Pn.render(ye,e,Ke.shake&&!dn,Ke.cinema);if(yc.draw(ye,i,xo,Pn.anchor),$t&&Wi.draw(e,i,$t.countdown),!dn&&ye-Fc>.295){const s=Re.find(r=>["walk","run","charge"].includes(i[r].action));if(s){const r=Math.sqrt(e.config[s].mass);me.play("step",Math.max(.71,1.25-r/44),.55+r/12,i[s].x*.1)}Fc=ye}hf[0].value=i.left.hp,hf[1].value=i.right.hp,uf[0].value=i.left.stamina,uf[1].value=i.right.stamina,$t||(xs.value=String(ye),zc(xs)),zn("clock",String(Math.max(0,Math.ceil(60-ye))).padStart(2,"0")),zn("time",ye.toFixed(1)+" / "+e.duration.toFixed(1)+"s"),($t?$t.battle.done:ye>=e.duration)&&WM()}else if(n-ff>(Ke.low?48:31)){Gh&&(Pn.update(Dn),Gh=!1),ff=n,Pn.render(n/1e3,null,!1);const e=ge("avatarPreview");be.open&&e&&Pn.preview(e,sp)}requestAnimationFrame(op)}let kc=performance.now(),ff=-1e3;function XM(){Wi=bp(()=>!!$t&&!dn&&!Xi&&!be.open,Bl),rr();try{Pn=OM(Dn)}catch(n){console.error(n),zn("wait","无法启动 3D 场地，请开启浏览器硬件加速后刷新。");return}me.enabled=Ke.sound,Ke.sound||Xh(),sa=xp(Dn,{render:()=>{Gh=!0},edit:BM,show:Ss,icons:rr,flash:Wh}),_o=Ap(Dn,Ss,sa,rr,_a),Ue("gear",zM),Ue("history",HM),Ue("audio",()=>{Ke.sound=!Ke.sound,pn.put("prefs",Ke),Xh(),Ke.sound&&me.unlock().then(()=>me.play("bell",1.3,1.45))}),document.fullscreenEnabled||(ge("full").hidden=!0),ge("history").setAttribute("aria-label","对战记录"),Ue("full",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Wh("浏览器暂不支持全屏"))}),Ue("manual",()=>_a({...Dn,live:!0})),Ue("practice",rp),Ue("begin",()=>ps()),Ue("exit",Mo),Ue("rate",VM),Ue("pause",()=>or(!dn)),Ue("orbit",()=>fu(!Pn.free)),Ue("hide",()=>ra(!1)),Ue("show",()=>ra(!0)),xs.oninput=()=>{ye=Number(xs.value),Fc=ye-.3,Ae&&ye<Ae.duration&&(Xi=!1),zc(xs)},window.addEventListener("resize",oa),window.addEventListener("blur",()=>{$t&&!dn&&Bl()}),document.addEventListener("visibilitychange",()=>{document.hidden&&Ae&&!dn&&($t?Bl():or(!0))}),document.addEventListener("keydown",n=>{$t||!Ae||be.open||n.target instanceof HTMLInputElement||(n.code==="Space"&&(n.preventDefault(),or(!dn)),n.code==="Escape"&&(ge("playback").hidden?ra(!0):Mo()))}),sa(),oa(),document.fonts.ready.then(oa),Pn.render(0,null,!1),ge("wait").hidden=!0,requestAnimationFrame(op)}XM();
