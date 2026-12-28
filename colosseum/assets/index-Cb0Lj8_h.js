(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function wa(n){return Array.from(crypto.getRandomValues(new Uint8Array(n)),t=>t.toString(16).padStart(2,"0")).join("")}function vu(n){const t=n.normalize("NFC").trim();if(!/^[\p{L}\p{N} _-]{0,12}$/u.test(t))throw Error("ID 最多 12 个字，可用文字、数字、空格、短横线或下划线。");return t}function Xc(n){return n.name||"匿名 · "+n.tag.slice(-5).toUpperCase()}const Wu=()=>({wins:0,losses:0,draws:0,time:0}),Xu=(n="")=>({name:vu(n),tag:wa(4),token:wa(32),free:Wu(),trial:Wu()}),an=n=>n.wins+n.draws+n.losses,pa=n=>n.wins*3+n.draws;function ep(n,t,e){const i=n.filter(s=>an(s[t])).sort((s,r)=>{const o=s[t],a=r[t];return pa(a)-pa(o)||a.wins*an(o)-o.wins*an(a)||a.wins-o.wins||o.time-a.time}).map(({name:s,tag:r,[t]:o},a)=>({tag:r,name:s,wins:o.wins,losses:o.losses,draws:o.draws,rank:a+1,points:pa(o)}));return{rows:i,me:i.find(s=>s.tag===e)??null}}function $c(n){return n.config.live&&n.inputs&&!n.practice?n.trial?"trial":"free":void 0}function $u(n,t){const e=$c(t);if(!e)return;const i=n[e];i[t.winner==="left"?"wins":t.winner==="right"?"losses":"draws"]++,i.time=t.time}const qu="arena.v3.players",Yu=n=>"arena.v3.history."+n;function r0(){let n=!0;const t=new Map;function e(h,E){try{const x=t.get(h)??localStorage.getItem(h);return x===null?E:JSON.parse(x)??E}catch{return E}}function i(h,E,x=!1){let M=JSON.stringify(E);for(;;)try{localStorage.setItem(h,M),t.delete(h);return}catch(v){if(x&&Array.isArray(E)&&E.length>1&&v instanceof DOMException&&v.name==="QuotaExceededError"){E.pop(),M=JSON.stringify(E);continue}n=!1,t.set(h,M);return}}function s(){const h=e(qu,[]);return Array.isArray(h)?h.filter(E=>E&&typeof E.name=="string"&&/^[a-f0-9]{8}$/.test(E.tag)&&/^[a-f0-9]{64}$/.test(E.token)&&[E.free,E.trial].every(x=>x&&Number.isSafeInteger(an(x)))):[]}let r=s();const o=()=>{const h=s();h.some(E=>E.tag===p)&&(r=h)},a=()=>i(qu,r),l=(h=p)=>{const E=e(Yu(h),[]);return Array.isArray(E)?E.filter(x=>x?.config?.left&&x.config.right&&typeof x.duration=="number"):[]};function c(h,E){if(i(Yu(h),E,!0),h===p)try{sessionStorage.setItem("arena.v2.fights",JSON.stringify(E))}catch{}}let p=e("arena.v3.current","");if(!r.length){const h=Xu();p=h.tag,r=[h];let E=[];try{E=JSON.parse(sessionStorage.getItem("arena.v2.fights")||"[]")}catch{}if(Array.isArray(E)){const x=E.slice(0,50).filter(M=>M?.config?.left&&M.config.right).map(M=>({...M,id:wa(16),time:0,pending:void 0}));for(const M of x)$u(h,M);c(p,x)}a()}r.some(h=>h.tag===p)||(p=r[0].tag),i("arena.v3.current",p);function m(){return o(),r.find(h=>h.tag===p)}function u(h){o(),r.some(E=>E.tag===h)&&(p=h,i("arena.v3.current",h),c(p,l()))}function d(h){const E=Xu(h);o(),r.push(E),a(),u(E.tag)}function g(h,E){o();const x=r.find(M=>M.tag===h);x&&(Object.assign(x,E),a())}function _(h){const E=m(),x=l();x.some(M=>M.id===h.id)||($u(E,h),a(),c(p,[h,...x].slice(0,50)))}function f(h,E){const x=l(h);for(const M of x)(!E||M.id===E)&&delete M.pending;c(h,x)}return{current:m,change:u,create:d,history:l,record:_,synced:f,update:g,list:()=>(o(),r),board:h=>(o(),ep(r,h,p)),get persistent(){return n}}}function np(n){const t=r=>[r.wins,r.losses,r.draws],e=JSON.stringify([n.tag,n.name,...t(n.free),...t(n.trial)]),i=new TextEncoder().encode(e),s=btoa(String.fromCharCode(...i)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return location.origin+location.pathname+"#score="+s}function ip(n){if(!/^#score=[A-Za-z0-9_-]{1,300}$/.test(n))throw Error();const t=atob(n.slice(7).replaceAll("-","+").replaceAll("_","/")),e=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(Uint8Array.from(t,a=>a.charCodeAt(0))));if(!Array.isArray(e)||e.length!==8)throw Error();const[i,s,...r]=e;if(typeof i!="string"||!/^[a-f0-9]{8}$/.test(i)||typeof s!="string"||s.length>24||!r.every(a=>Number.isInteger(a)&&a>=0&&a<=9999999)||!r.some(Boolean))throw Error();const o=a=>({wins:r[a],losses:r[a+1],draws:r[a+2],time:0});return{tag:i,name:vu(s),free:o(0),trial:o(3)}}function yl(n){const t="arena.v3.friends."+n.tag,e=new Map;let i=[];try{i=JSON.parse(localStorage.getItem(t)??"[]")}catch{}if(Array.isArray(i))for(const o of i)try{const a=ip(o);e.set(a.tag,a)}catch{}function s(){localStorage.setItem(t,JSON.stringify([...e.values()].map(o=>"#"+np(o).split("#")[1])))}function r(o){if(o.tag===n.tag)throw Error("这是你自己的战绩。");const a=e.get(o.tag);if(a&&["free","trial"].some(l=>an(a[l])>an(o[l])))throw Error("已保存更新的战绩。");e.set(o.tag,o),s()}return{add:r,all:[...e.values()],remove:o=>{e.delete(o),s()},board:o=>ep([n,...e.values()],o,n.tag)}}function o0(n){let t="";const e=new Set;async function i(){if(!t)try{const d=await fetch("./leaderboard.json",{cache:"no-store",redirect:"error"}),g=d.ok?await d.json():null;if(!g?.base||typeof g.base!="string")return;const _=new URL(g.base,location.href);(_.origin===location.origin||_.protocol==="https:")&&(t=_.href.replace(/\/$/,""))}catch{}}const s=i(),r=d=>!!t&&d.joined===t&&!e.has(d.tag);async function o(d,g,_="GET",f){if(!t)throw Error("未连接共享服务");const h=new AbortController,E=setTimeout(()=>h.abort(),12e3);try{const x=await fetch(t+d,{method:_,signal:h.signal,cache:"no-store",credentials:"omit",redirect:"error",headers:{...g?{Authorization:"Bearer "+g.token}:{},...f?{"Content-Type":"application/json"}:{}},body:f?JSON.stringify(f):void 0});if(!x.ok)throw Error(x.status===429?"请求频繁，稍后再试":"排行榜暂不可用");return await x.json()}finally{clearTimeout(E)}}const a=new Map;function l(d,g){if(!r(d)||g.pending!==t||!$c(g))return Promise.resolve(!1);const _=a.get(g.id);if(_)return _;const f=o("/fight",d,"POST",{id:g.id,name:d.name,mode:$c(g),trial:g.trial,config:g.config,inputs:g.inputs,consent:!0}).then(()=>(n.synced(d.tag,g.id),!0)).catch(()=>!1).finally(()=>a.delete(g.id));return a.set(g.id,f),f}async function c(d){for(const g of n.history(d.tag).reverse()){if(g.pending!==t)continue;const _=n.list().find(f=>f.tag===d.tag);if(!_||_.token!==d.token||!r(_)||!await l(_,g))break}}async function p(d,g){const _=await o("/name",d,"POST",{name:g,consent:!0});n.update(d.tag,{name:g,joined:t,sharedTag:_.tag})}async function m(d){e.add(d.tag);try{await Promise.allSettled(a.values()),await o("/player",d,"DELETE"),n.update(d.tag,{joined:void 0,sharedTag:void 0,token:wa(32)}),n.synced(d.tag)}finally{e.delete(d.tag)}}async function u(d,g){return o("/board?mode="+g,r(d)?d:void 0)}return{ready:s,connect:i,member:r,upload:l,sync:c,join:p,leave:m,board:u,get enabled(){return!!t}}}const Ue=(n,t,e,i,s,r,o)=>({id:n,name:t,mass:e,shoulder:i,front:s,family:r,trait:o}),_i={lion:Ue("lion","非洲雄狮",200,110,1.15,"cat","飞扑压制"),manul:Ue("manul","兔狲",4,30,.34,"cat","伏地突袭"),tiger:Ue("tiger","东北虎",220,105,1.23,"cat","伏击猛扑"),bear:Ue("bear","棕熊",250,110,1.07,"bear","强力掌击"),boar:Ue("boar","野猪",90,80,.93,"boar","獠牙冲撞"),wolf:Ue("wolf","灰狼",45,80,.83,"canine","游走撕咬"),leopard:Ue("leopard","花豹",60,70,.82,"cat","灵活突袭"),jaguar:Ue("jaguar","美洲豹",95,76,.91,"cat","重咬压制"),cheetah:Ue("cheetah","猎豹",52,83,.87,"cat","高速追击"),cougar:Ue("cougar","美洲狮",72,75,.9,"cat","跃击反扑"),snow:Ue("snow","雪豹",48,60,.76,"cat","轻跃扑击"),lynx:Ue("lynx","欧亚猞猁",24,62,.61,"cat","灵巧闪避"),hyena:Ue("hyena","斑鬣狗",62,82,.84,"canine","强颚撕咬"),jackal:Ue("jackal","金豺",12,45,.51,"canine","迅捷试探"),blackbear:Ue("blackbear","亚洲黑熊",130,89,.95,"bear","站立挥击"),polar:Ue("polar","北极熊",450,140,1.34,"bear","重掌压制"),wolverine:Ue("wolverine","狼獾",16,41,.55,"mustelid","近身缠斗"),croc:Ue("croc","尼罗鳄",350,42,1.85,"reptile","伏地咬合"),muskox:Ue("muskox","麝牛",320,135,1.32,"horn","低头冲锋"),ibex:Ue("ibex","羱羊",95,90,.91,"horn","顶角冲撞"),elk:Ue("elk","马鹿",280,143,1.43,"horn","鹿角突进"),ember:Ue("ember","熔角兽",150,100,1.3,"fantasy","烈焰吐息")},Ba={human:{name:"人类",trait:"徒手格斗",profile:{height:175,weight:70,reach:175,sprint:16,training:0}},flare:{name:"烈阳战士",trait:"能量爆发",profile:{height:185,weight:95,reach:192,sprint:10,training:3}},titan:{name:"苍岭巨人",trait:"高大敏捷",profile:{height:300,weight:230,reach:324,sprint:12,training:2}}},ie=n=>Object.hasOwn(Ba,n),Ge=n=>ie(n)?Ba[n].name:_i[n].name,ju=n=>ie(n)?Ba[n].trait:_i[n].trait,qc=n=>n==="flare"||n==="titan"||n==="ember",De=["left","right"],ln=n=>n==="left"?"right":"left",hl=n=>ie(n)?25:n==="manul"?2:5,Ta=n=>ie(n)?Ba[n].profile.weight:_i[n].mass,Bn=(n,t)=>{const e=t?.weight??Ta(n);return{kind:n,mass:e,profile:{...t??Ba[ie(n)?n:"human"].profile,weight:e}}};function ul(n,t){const e=_i[n];t=Number.isFinite(t)?Math.min(500,Math.max(hl(n),t)):e.mass;const i=Math.cbrt(t/e.mass);return{...e,mass:t,shoulder:e.shoulder*i,front:e.front*i,scale:i,strength:i**2,speed:Math.sqrt(i)}}const mr=n=>n==="left"?"左方":"右方",Lc=n=>String(Math.round(n*10)/10),fi=(n,t)=>"./faces/"+(n==="human"&&t?.appearance==="female"?"human-female":n)+".png",Ki=n=>document.getElementById(n),Wa=n=>Ki(n),Mi=n=>Ki(n),ge=n=>'<i data-icon="'+n+'"></i>';function dl(n){n.style.setProperty("--amount",100*(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))+"%")}const ze={get(n,t){try{return JSON.parse(sessionStorage.getItem("arena.v2."+n)||"null")??t}catch{return t}},put(n,t){try{sessionStorage.setItem("arena.v2."+n,JSON.stringify(t))}catch{}}};let jn={left:{},right:{}};const Aa=n=>jn[n].human?.appearance??"male";let sp="";const rp=n=>"arena.v3.look."+sp+"."+n;function op(n){const t=ze.get("profile-owner","");if(t&&t!==n)for(const e of["profiles","wins","drills","match","scores"])ze.put("saved."+t+"."+e,ze.get(e,null)),ze.put(e,ze.get("saved."+n+"."+e,null));sp=n,ze.put("profile-owner",n),jn=ze.get("profiles",{left:{},right:{}});for(const e of["left","right"]){let i=jn[e].human?.appearance;try{i??=localStorage.getItem(rp(e))==="female"?"female":"male"}catch{}(i==="female"||i==="male")&&(jn[e].human={...jn[e].human??Bn("human").profile,appearance:i})}}const ap=Object.keys(_i).filter(n=>n!=="ember"),Zu=["human","flare","titan","ember",...ap],Ku=[{name:"全部",includes:n=>!0},{name:"猛兽",includes:n=>!ie(n)&&!qc(n)},{name:"人形",includes:ie},{name:"幻想",includes:qc}],ho=n=>hl(n.kind),a0=n=>ie(n.kind)?n.profile.height+" cm":"肩高 "+Lc(ul(n.kind,n.mass).shoulder)+" cm",c0=(n,t)=>n.kind==="human"&&t==="left"?"我的分身":Ge(n.kind);function la(n,t){n.mass=Math.max(ho(n),Math.min(500,Math.round(t*10)/10)),n.profile.weight=n.mass}function cp(n,t,e){if(jn[n][t]={...e},ze.put("profiles",jn),t==="human")try{localStorage.setItem(rp(n),e.appearance??"male")}catch{}}function lp(){const n={left:Bn("human",jn.left.human),right:Bn("lion"),seed:42};try{const t=JSON.parse(sessionStorage.getItem("arena.v1.match")??"null");t&&!ze.get("migrated",!1)&&Object.hasOwn(_i,t.species)&&Number.isFinite(t.human?.weight)&&(ze.put("migrated",!0),n.left=Bn("human",t.human),n.right=Bn(t.species),la(n.right,t.mass),n.seed=t.seed,cp("left","human",n.left.profile))}catch{}return ze.get("match",n)}function Ju(n,{render:t,edit:e,show:i,icons:s,flash:r}){function o(c,p){n[c].kind!==p&&(n[c]=Bn(p,ie(p)?jn[c][p]:void 0)),l()}function a(c){const p=n[c],m=_=>`<button type="button" class="candidate" data-kind="${_}" data-category="${qc(_)?"fantasy":ie(_)?"people":"animals"}" aria-pressed="${p.kind===_}" aria-label="${Ge(_)}，${ju(_)}，${Ta(_)} 公斤">
      <img src="${fi(_,ie(_)?jn[c][_]:void 0)}" alt=""><strong>${Ge(_)}</strong><small>${ju(_)}</small>
    </button>`,u=(_,f)=>`<section class="rosterGroup"><h3>${_}</h3><div class="rosterGrid">${f.map(m).join("")}</div></section>`;i("选择"+mr(c)+"角色",`<div class="catalog">
      <div class="filters">${Ku.map(({name:_,includes:f},h)=>'<button data-filter="'+h+'" aria-pressed="'+(h===0)+'">'+_+" "+Zu.filter(f).length+"</button>").join("")}</div>
      <div class="scrollList">
        ${u("人类与原创幻想角色",["human","flare","titan","ember"])}
        ${u("现实猛兽",ap)}
      </div></div>`);const d=Ki("dialog"),g=[...d.querySelectorAll(".candidate")];for(const _ of g)_.onclick=()=>{const f=_.dataset.kind;d.close(),o(c,f),ie(f)&&r(f==="human"?"点击姓名牌，选择男女外观和体测数据":"点击场上姓名牌，编辑身体数据")};for(const _ of d.querySelectorAll("[data-filter]"))_.onclick=()=>{const f=Number(_.dataset.filter);d.querySelectorAll("[data-filter]").forEach(h=>h.setAttribute("aria-pressed",String(h===_))),g.forEach(h=>h.hidden=!Ku[f].includes(h.dataset.kind)),d.querySelectorAll(".rosterGroup").forEach(h=>{h.hidden=!h.querySelector(".candidate:not([hidden])");const E=h.querySelector("h3");h===d.querySelector(".rosterGroup")&&(E.textContent=["人类与原创幻想角色","","人形角色","原创幻想角色"][f])}),d.querySelector(".scrollList").scrollTop=0}}function l(c){let p=!1;for(const m of De){const u=n[m],d=m==="left",g=c0(u,m),_=Wa("mass-"+m),f=Wa("scale-"+m),h=a0(u)+" · "+Lc(u.mass)+" kg";Ki(d?"mySize":"theirSize").textContent=h;const E=Mi(d?"myself":"opponent");E.title=u.kind==="human"?"选择男女外观和体测数据":ie(u.kind)?"编辑身体数据":"更换角色",E.setAttribute("aria-label",mr(m)+g+"，"+h+"，"+E.title),Ki("card-name-"+m).textContent=Ge(u.kind);const x=Ki("face-"+m),M=fi(u.kind,u.profile);(x.dataset.kind!==u.kind||x.getAttribute("src")!==M)&&(Ki(d?"me":"name").innerHTML=g+ge(ie(u.kind)?"pencil":"layout-grid"),x.src=M,x.dataset.kind=u.kind,p=!0),Ki("pick-"+m).setAttribute("aria-label",mr(m)+"更换角色，当前为"+g),c!==m&&(_.value=Lc(u.mass)),_.classList.toggle("decimal",_.value.length>3),_.min=f.min=String(ho(u)),f.value=String(u.mass),dl(f),f.setAttribute("aria-valuetext",u.mass+" 千克"),Mi("minus-"+m).disabled=u.mass<=ho(u),Mi("plus-"+m).disabled=u.mass>=500}p&&s(),t(),ze.put("match",n)}for(const c of De){const p=mr(c);Ki(c+"-panel").innerHTML=`<button id="pick-${c}" class="change">
      <img id="face-${c}" alt=""><span><strong id="card-name-${c}"></strong><small>${ge("layout-grid")}换角色</small></span>
    </button>
    <div class="weightControl">
      <div class="stepper"><button id="minus-${c}" aria-label="${p}减少一公斤">${ge("minus")}</button><label class="readout"><input id="mass-${c}" aria-label="${p}体重（公斤）" type="number" inputmode="decimal" min="5" max="500" step=".1"><span>kg</span></label><button id="plus-${c}" aria-label="${p}增加一公斤">${ge("plus")}</button></div>
      <input type="range" class="massRange" id="scale-${c}" min="5" max="500" step="1" aria-label="滑动调整${p}体重">
    </div>`,Mi("pick-"+c).onclick=()=>a(c),Mi(c==="left"?"myself":"opponent").onclick=()=>ie(n[c].kind)?e(c):a(c);const m=Wa("mass-"+c),u=Wa("scale-"+c),d=(g,_=!1)=>{la(n[c],g),l(_?c:void 0)};u.oninput=()=>d(u.valueAsNumber),m.oninput=()=>{const g=m.valueAsNumber;g>=ho(n[c])&&g<=500&&d(g,!0)},m.onblur=m.onchange=()=>d(Number.isFinite(m.valueAsNumber)?m.valueAsNumber:n[c].mass),m.onfocus=()=>m.select(),m.onkeydown=g=>{g.key==="Enter"&&m.blur()};for(const[g,_]of[["minus",-1],["plus",1]]){const f=Mi(g+"-"+c);let h=0,E=!1;const x=()=>clearTimeout(h);f.onpointerdown=M=>{if(M.button!==0)return;E=!1,f.setPointerCapture(M.pointerId);const v=()=>{f.disabled||(E=!0,d(n[c].mass+_),h=window.setTimeout(v,90))};h=window.setTimeout(v,410)},f.onpointerup=f.onpointercancel=f.onlostpointercapture=x,f.onclick=M=>{(!E||M.detail===0)&&d(n[c].mass+_),E=!1},f.oncontextmenu=M=>M.preventDefault()}}return Mi("equal").onclick=()=>{const c=Math.max(n.left.mass,ho(n.right));for(const p of De)la(n[p],c);l(),r("双方均为 "+Lc(c)+" kg")},Mi("reset").onclick=()=>{for(const c of De){const p=n[c].kind;la(n[c],ie(p)&&jn[c][p]?.weight||Ta(p))}l()},Mi("random").onclick=()=>{for(const c of De){const p=ho(n[c]);la(n[c],p+Math.floor(Math.random()*(501-p)))}l()},Mi("shuffle").onclick=()=>{const c=Zu.slice();for(const p of De){const[m]=c.splice(Math.floor(Math.random()*c.length),1);n[p]=Bn(m,ie(m)?jn[p][m]:void 0)}l()},l}const tn=n=>document.getElementById(n),Ee=(n,t)=>{tn(n)&&(tn(n).onclick=t)},yu=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),qi=n=>yu(Xc(n)),Ho=(n,t,e)=>'<button id="'+n+'" aria-pressed="'+e+'">'+t+"</button>",hp='<svg viewBox="0 0 22 18" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffca5a" d="M1 3h2v2h2v2h2V5h2V2h1V0h2v2h1v3h2v2h2V5h2V3h2v5h-1v5H2V8H1zm2 12h16v2H3z"/><path fill="#fff2ae" d="M1 3h2v2H1zm9-3h2v3h-2zm9 3h2v2h-2zM3 15h16v1H3z"/><path fill="#bc542c" d="M10 7h2v1h1v2h-1v1h-2v-1H9V8h1z"/></svg>';function Qu(n,t){return`<div class="rankRow rankGrid" data-wins="${n.wins}" data-losses="${n.losses}" data-draws="${n.draws}" data-points="${n.points}" data-tag="${yu(n.tag)}" data-rank="${n.rank}" aria-current="${t}">
    <b class="place">${n.rank}</b><strong>${qi(n)}${t?"<small>我</small>":""}</strong>
    <span>${n.wins} / ${n.losses} / ${n.draws}</span><span>${Math.round(100*n.wins/Math.max(1,an(n)))}%</span><b>${n.points}</b></div>`}function l0(n){if(!n.rows.length)return'<div class="noRanks">'+hp+"<strong>还没有人上榜</strong><span>亲自上场，完成一场对决就能上榜。</span></div>";const t=n.me;return'<div class="rankGrid rankHead"><span>名次</span><span>玩家 ID</span><span>胜 / 负 / 平</span><span>胜率</span><span>积分</span></div>'+n.rows.map(e=>Qu(e,e.tag===t?.tag)).join("")+(t&&!n.rows.some(e=>e.tag===t.tag)?Qu(t,!0):"")}function h0(n,t,e){const i=o0(n);let s="free",r="local";const o=()=>{const _=n.current();tn("ranking").title="排行榜 · "+Xc(_)};o();const a=()=>{const _=n.current();i.member(_)&&i.sync(_)};i.ready.then(a),window.addEventListener("online",()=>{i.connect().then(a)});function l(_){_&&(s=_);const f=n.current(),h=n.board(s),E=i.member(f),x=r==="online",M=r==="friends",v=yl(f),y='<div class="rankTabs scope">'+Ho("boardLocal","本机榜",r==="local")+Ho("boardFriends","好友榜",M)+(i.enabled?Ho("boardOnline","共享榜",x):"")+"</div>",A=M?'<p class="scoreNote">好友榜只显示你和好友分享时的战绩。打开对方的新链接即可更新，成绩未经服务器核验。</p><button id="shareScore" class="ghost join" '+(an(f.free)+an(f.trial)?">分享我的战绩":"disabled>亲自上场后可分享战绩")+"</button>"+(v.all.length?'<button id="manageFriends" class="rankLink">管理好友 · '+v.all.length+"</button>":""):i.enabled?E?'<button id="syncBoard" class="rankLink">'+(C()?"有战绩待同步 · 点击重试":"已参加共享榜 · 刷新")+"</button>":'<button id="joinBoard" class="ghost join">参加共享榜</button>':'<div class="scoreNote">本机榜可在「玩家管理」中新增玩家，轮流对战。想和其他手机上的玩家比一比，可以到好友榜分享战绩。</div>';function C(){return n.history().some(P=>!!P.pending&&P.pending===f.joined)}t("排行榜",`<section class="board">
      <div class="rankProfile">${hp}<div><strong id="rankName">${qi(x&&E&&f.sharedTag?{name:f.name,tag:f.sharedTag}:f)}</strong><small id="myRank"></small></div>
        <button class="ghost" id="switchPlayer">${ge("pencil")}玩家管理</button></div>
      <div class="rankBar">${y}<div class="rankTabs kinds">${Ho("boardFree","自由对决",s==="free")}${Ho("boardTrial","挑战赛",s==="trial")}</div></div>
      <div id="standings"></div>
      <div class="scoreNote">亲自上场才计分。胜 3 分，平 1 分，负 0 分。同分先比胜率，再比胜场。训练和自动对决不计分。</div>
      ${A}
      ${n.persistent?"":'<p class="syncError">浏览器存储空间不足或不可用。请在关闭页面前检查存储设置。</p>'}
    </section>`);const T=tn("standings"),S=tn("myRank"),b=tn("rankName");function R(P){const U=P.me;U&&(b.textContent=Xc(U)),S.textContent=U?"第 "+U.rank+" 名 · "+an(U)+" 场 · "+U.points+" 积分":x&&!E?"尚未参加共享榜":"暂无排名",T.innerHTML=l0(P)}x?(T.textContent="正在获取战绩…",i.board(f,s).then(R).catch(()=>{T.textContent="共享榜暂时无法连接，请稍后重试。"})):R(M?v.board(s):h),Ee("boardLocal",()=>{r="local",l()}),Ee("boardFriends",()=>{r="friends",l()}),Ee("shareScore",c),Ee("manageFriends",p),Ee("boardOnline",()=>{r="online",l()}),Ee("boardFree",()=>l("free")),Ee("boardTrial",()=>l("trial")),Ee("switchPlayer",u),Ee("joinBoard",d),Ee("syncBoard",async()=>{const P=tn("syncBoard");P.disabled=!0,P.textContent="同步中…",await i.sync(f),P.isConnected&&(r="online",l())})}function c(){const _=n.current(),f=np(_);t("分享战绩",`<p>链接里包含「${qi(_)}」的名称、短编号和两项赛事的胜负平局数。好友打开后可将你加入自己的好友榜。</p>
      <p class="notes">链接不含体测、回放或 IP。打完新比赛后可重新分享。</p>
      <div class="row"><label>战绩链接<input id="scoreLink" type="text" readonly></label></div>
      <div class="split"><button id="copyScore" class="ghost">复制链接</button>${typeof navigator.share=="function"?'<button id="sendScore" class="ghost">分享给好友</button>':""}</div>
      <p id="copyStatus" class="notes" role="status"></p><button class="rankLink" id="backToRanks">返回好友榜</button>`);const h=tn("scoreLink"),E=tn("copyStatus");h.value=f,h.onclick=()=>h.select(),Ee("copyScore",async()=>{try{await navigator.clipboard.writeText(f),E.textContent="已复制，发给好友即可。"}catch{h.select(),E.textContent="请长按上方链接，选择复制。"}}),Ee("sendScore",()=>{navigator.share({title:"斗兽场 · 我的战绩",url:f}).catch(()=>{})}),Ee("backToRanks",()=>l())}function p(){const _=yl(n.current());t("管理好友",'<div class="board">'+_.all.map(f=>`<button class="playerOption" data-remove="${f.tag}"><strong>${qi(f)}</strong><small>${an(f.free)+an(f.trial)} 场</small><b>移除</b></button>`).join("")+'<p class="notes">移除后，仍可通过对方的链接重新添加。</p><button class="rankLink" id="backToRanks">返回好友榜</button></div>'),Ee("backToRanks",()=>l());for(const f of document.querySelectorAll("[data-remove]"))f.onclick=()=>{try{_.remove(f.dataset.remove),l()}catch{f.textContent="无法保存，请检查浏览器存储。"}}}function m(_){try{const f=ip(_),h=n.current(),E=M=>M==="free"?"自由对决":"挑战赛",x=["free","trial"].map(M=>{const v=f[M];return an(v)?`<p>${E(M)} · ${v.wins} 胜 ${v.losses} 负 ${v.draws} 平 · ${pa(v)} 分</p>`:""}).join("");t("好友的战绩",`<p>「${qi(f)}」分享了战绩</p>${x}
        <p class="notes">加入「${qi(h)}」的好友榜后，战绩只保存在此浏览器。重复添加会更新成绩。</p>
        <div class="split"><button class="ghost" id="skipFriend">暂不添加</button><button class="ghost" id="addFriend">加入好友榜</button></div>
        <p id="friendError" class="syncError" role="alert"></p>`),Ee("skipFriend",()=>tn("close").click()),Ee("addFriend",()=>{try{yl(h).add(f),r="friends",l(an(f.free)?"free":"trial")}catch(M){tn("friendError").textContent=M instanceof Error&&!(M instanceof DOMException)?M.message:"无法添加，请检查浏览器存储。"}})}catch{t("无法读取战绩","<p>链接不完整或已损坏，请让好友重新分享。</p>")}}function u(){const _=n.current(),f=i.member(_);t("玩家管理",`<div class="board">
      <div class="row"><label>玩家 ID · 选填<input type="text" id="playerName" autocomplete="off" placeholder="留空使用匿名 ID" value="${yu(_.name)}"></label></div>
      <p class="notes">可用 1–12 个文字、数字、空格、短横线或下划线。更改 ID 会保留战绩${f?"并更新共享榜上的名称":""}。</p>
      <div class="split"><button class="primary" id="savePlayer">保存 ID</button><button class="ghost" id="newPlayer">${ge("plus")}新建玩家</button></div>
      <div id="playerError" class="syncError" role="alert"></div>
      <h3>切换本机玩家</h3>
      ${n.list().map(v=>`<button class="playerOption" data-player="${v.tag}" aria-pressed="${v.tag===_.tag}"><strong>${qi(v)}</strong><small>#${v.tag.slice(-5).toUpperCase()} · ${an(v.free)+an(v.trial)} 场</small>${v.tag===_.tag?"<b>当前</b>":ge("chevron-right")}</button>`).join("")}
      <p class="notes">每个玩家有独立的战绩和最近 50 场回放。ID 是显示名称，不能用于在其他设备登录。清除网站数据会移除本机身份。</p>
      ${f?'<button id="quitBoard" class="rankLink">退出共享榜并删除我的服务器记录</button>':""}
      <button id="backToRanks" class="rankLink">返回排行榜</button></div>`);const h=tn("playerName"),E=tn("playerError"),x=()=>{r="local",o(),e(),a(),l()};async function M(v){try{const y=vu(h.value);if(v){n.create(y),x();return}f?await i.join(_,y):n.update(_.tag,{name:y}),h.isConnected&&(o(),l())}catch(y){E.textContent=y instanceof Error?y.message:"无法保存，请稍后重试。"}}Ee("savePlayer",()=>{M(!1)}),h.onkeydown=v=>{v.key==="Enter"&&!v.isComposing&&M(!1)},Ee("newPlayer",()=>{M(!0)}),Ee("backToRanks",()=>l());for(const v of document.querySelectorAll(".playerOption"))v.onclick=()=>{n.change(v.dataset.player),x()};Ee("quitBoard",()=>{t("退出共享榜",'<p>将删除此玩家在服务器上的战绩、ID 和 IP 记录，并停止上传。保留本机战绩和回放。删除后无法恢复共享榜积分。</p><div class="split"><button class="ghost" id="cancelLeave">取消</button><button class="ghost" id="confirmLeave">确认删除</button></div><div class="syncError" id="leaveError"></div>'),Ee("cancelLeave",u),Ee("confirmLeave",async()=>{const v=tn("confirmLeave");v.disabled=!0;try{await i.leave(_),v.isConnected&&(r="local",l())}catch{v.isConnected&&(tn("leaveError").textContent="未能删除，请稍后重试。",v.disabled=!1)}})})}function d(){const _=n.current();t("参加共享榜",`<p>以「${qi(_)}」参加。其他玩家可看到你的显示名称、名次、胜负和积分。留空 ID 即为匿名。</p>
      <p>从下一场手操对决起，服务器会接收对阵参数（含体测）和操作记录来核验胜负，核验后只保存战绩和玩家标识。</p>
      <p>为限制刷榜，服务器会记录最近一次提交战绩的 IP，保留 30 天，仅管理员可查。在玩家管理中可退出并删除服务器记录。</p>
      <div class="split"><button id="skipJoin" class="ghost">仅用本机榜</button><button id="confirmJoin" class="ghost">同意并参加</button></div>
      <p id="joinError" class="syncError" role="alert"></p>`),Ee("skipJoin",()=>{r="local",l()}),Ee("confirmJoin",async()=>{const f=tn("confirmJoin");f.disabled=!0;try{await i.join(_,_.name),f.isConnected&&(r="online",l())}catch{f.isConnected&&(tn("joinError").textContent="连接失败，请稍后重试。",f.disabled=!1)}})}function g(_){const f=n.current(),h=$c(_);return h&&f.joined&&(_.pending=f.joined),n.record(_),_.pending&&i.upload(f,_),h?qi(f)+" · "+(h==="free"?"自由对决":"挑战赛")+" "+pa(n.current()[h])+" 积分":""}return{open:l,save:g,invitation:m}}const Se=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),bs=n=>{const t=Se(n);return t*t*(3-2*t)},Xn=60,kr=60*Xn,u0=Math.round(.95*Xn),Ne=(n,t,e,i,s)=>({power:n,resilience:t,pace:e,agility:i,tempo:s}),d0={lion:Ne(25.5,1.32,5.7,.16,1.31),tiger:Ne(26.5,1.33,5.8,.16,1.33),bear:Ne(27.5,1.49,4.3,.08,1.13),boar:Ne(22,1.19,4.8,.07,1.03),wolf:Ne(20,1.02,5.6,.16,1.21),leopard:Ne(23,1.1,5.8,.21,1.34),jaguar:Ne(26,1.26,5.6,.15,1.25),cheetah:Ne(18,.94,7.2,.23,1.4),cougar:Ne(23,1.1,5.7,.19,1.27),snow:Ne(22,1.09,5.4,.22,1.29),manul:Ne(16.5,.88,3.45,.22,1.23),lynx:Ne(19,.98,5.2,.25,1.28),hyena:Ne(23,1.18,5.3,.12,1.15),jackal:Ne(17,.92,4.8,.19,1.22),blackbear:Ne(25,1.35,4.5,.1,1.15),polar:Ne(28,1.51,4.4,.07,1.12),wolverine:Ne(23,1.28,4.1,.13,1.14),croc:Ne(29,1.43,3.3,.03,.88),muskox:Ne(23,1.34,4.3,.05,.98),ibex:Ne(19,1.08,4.9,.17,1.14),elk:Ne(21,1.12,5.4,.1,1.07),ember:Ne(27,1.24,5.1,.14,1.22)},Ic={punch:{name:"直拳",time:.55,power:.88,cost:10},kick:{name:"踢击",time:.78,power:1.18,cost:16},bite:{name:"撕咬",time:.58,power:.92,cost:11},swipe:{name:"爪击",time:.74,power:1,cost:13},pounce:{name:"飞扑",time:.95,power:1.21,cost:20},charge:{name:"冲撞",time:.91,power:1.26,cost:21},fire:{name:"喷焰",time:1.12,power:1.09,cost:18}};function cr(n,t,e){let i=(n|0)^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822507);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function Yc(n){const t=Number.isFinite(n.mass)?Se(n.mass,hl(n.kind),500):Ta(n.kind);return{kind:n.kind,mass:t,profile:{...n.profile,weight:t}}}function Ra(n){const{kind:t,mass:e,profile:i}=n;if(!ie(t)){const _=ul(t,e),f=d0[t];return{kind:t,mass:e,family:_.family,scale:_.scale,height:_.shoulder/100,front:_.front,width:_.shoulder*.0025,punch:0,kick:0,vitality:f.resilience*(e/70)**.68,power:f.power*(Ta(t)/70)**(2/3)*_.strength,speed:f.pace*_.speed,tempo:f.tempo/_.speed**.25,duration:Se(_.speed,.58,1.55),evasion:f.agility/_.speed**.25,guard:0,coverage:0,recovery:6}}const s=t==="flare",r=t==="titan",o=i.height/175,a=Se(16/i.sprint,.55,1.55),l=90*o**2*(1+.035*i.training),c=Math.max(0,e/l-1),p=1/(1+.53*c),m=Math.min(e,l)*(1+.1*Math.min(1,c)),u=(m/70)**(2/3),d=i.training,g=Se(i.reach/175,.65,1.6);return{kind:t,mass:e,family:"humanoid",height:i.height/100,scale:o,front:.17*o,width:.18*o,punch:i.reach*.005,kick:i.height*.0058,vitality:(m/70)**.59*(1+.012*d)*(r?1.57:s?1.28:1),power:14*u*a**.15*(1+.029*d)*Math.sqrt(p)*(s?2.2:r?1.82:1),speed:3.55*a*p*(s?1.36:r?1.18:1),tempo:(.89+.021*d)*a**.19*g**.21*p**.62*(s?1.33:r?1.2:1),duration:Se((s?.78:r?.92:1)/Math.sqrt(a*p),.65,1.65),evasion:(.115+d*.012+(s?.09:r?.045:0))*a**.45*p,guard:.15+d*.028,coverage:.5+d*.041,recovery:(5.2+d*.43)*p}}function td(n,t,e,i,s){switch(n.family){case"humanoid":return t.height<.42*n.height||s<.4?"kick":"punch";case"cat":return e>1.1||e>.5&&s<.24?"pounce":s<(n.kind==="jaguar"?.76:.46)?"bite":"swipe";case"canine":return e>1.05&&s<.6?"pounce":"bite";case"bear":return s<.76?"swipe":"bite";case"boar":return e>.55||s<.66?"charge":"bite";case"horn":return"charge";case"mustelid":return s<.66?"bite":"swipe";case"reptile":return"bite";case"fantasy":return i%3===0?"fire":s<.62?"charge":"swipe"}}function up(n,t,e){return e?{name:"烈阳突击",power:1.38}:n.kind==="manul"?t==="pounce"?{name:"伏地突袭",power:1.08}:{name:t==="bite"?"扑咬":"探爪",power:1}:t==="bite"&&["jaguar","hyena","croc"].includes(n.kind)?{name:"强颚咬合",power:1.22}:t==="swipe"&&n.family==="bear"?{name:"重掌",power:1.13}:t==="charge"&&n.family==="horn"?{name:"顶角冲锋",power:1.04}:t==="charge"&&n.family==="boar"?{name:"獠牙冲撞",power:1.05}:n.kind==="titan"?{name:t==="kick"?"裂地踢":"巨拳",power:1.1}:{name:Ic[t].name,power:1}}function ma(n,t){if(t==="punch")return n.punch;if(t==="kick")return n.kick;if(n.kind==="manul")return n.front+(t==="bite"?.07:.14)*n.scale;const e=t==="fire"?2.65:t==="pounce"||t==="swipe"?.3:.12;return n.front+e*n.scale}function ed(n,t){return n.kind==="manul"?(t==="pounce"?.88:.15)*n.scale:t==="pounce"||t==="charge"?1.65*n.scale:.31}function gh(n){return{x:n,z:0,yaw:n<0?Math.PI/2:-Math.PI/2,hp:100,stamina:100,phase:0,action:"idle"}}function Ss(n,t){const e=t.x-n.x,i=t.z-n.z,s=Math.hypot(e,i);return{x:e/(s||1),z:i/(s||1),d:s}}function Xa(n,t,e,i,s=0){n.x=t.x+e.x*i-e.z*s,n.z=t.z+e.z*i+e.x*s}function ye(n,t,e){n.action=t,n.phase=Se(e)}function gr(n,t){const e=Math.atan2(t.x-n.x,t.z-n.z);n.yaw+=Math.atan2(Math.sin(e-n.yaw),Math.cos(e-n.yaw))}function nd(n){const t=n.profile;return[n.kind,n.mass,...ie(n.kind)?[t.height,t.reach,t.sprint,t.training]:[]].join("/")}function fl(n){const t={left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"},e={...n,left:Yc(n.left),right:Yc(n.right),tactics:t},i={left:Ra(e.left),right:Ra(e.right)},s=nd(e.left)+t.left<=nd(e.right)+t.right?"left":"right",r=ln(s),o=[s,r],a=i.left.front+i.right.front,l=Math.max(3.35,a/2+.65),c={left:gh(-l),right:gh(l)},p=[],m=[],u={left:{hits:0,dodges:0,attacks:0},right:{hits:0,dodges:0,attacks:0}},d=A=>(e.left.kind===e.right.kind?A==="left"?"左侧":"右侧":"")+Ge(e[A].kind);function g(A,C,T,S=0,b=!1){m.push({t:p.length/Xn,kind:A,from:C,text:T,damage:S,...b?{counter:!0}:{}})}function _(){for(const A of o){const C=c[A],T=Math.hypot(C.x,C.z),S=9.55-i[A].front;if(T>S){const b=C.x*(S/T-1),R=C.z*(S/T-1);c.left.x+=b,c.left.z+=R,c.right.x+=b,c.right.z+=R}}p.push({left:{...c.left},right:{...c.right}})}function f(){for(const A of De){const C=c[A],T=C.action==="idle"?1.65:C.action==="walk"?1.28:C.action==="run"||C.action==="guard"?.35:C.action==="hit"?.6:C.phase>.75?.3:0;C.stamina=Math.min(100,C.stamina+i[A].recovery*T/Xn)}_()}for(let A=0;A<=Xn;A++)ye(c.left,"idle",A/Xn),ye(c.right,"idle",A/Xn),_();let h,E=0,x,M="draw";t:for(let A=0;p.length<kr;A++){const C=qt=>cr(e.seed,A,qt),T=qt=>{const se=c[qt].stamina,Le=t[qt],Kn=Le==="pressure"?1.27:Le==="counter"?.87:1,yn=se<10?.16:.48+.52*Math.min(1,se/55);return i[qt].tempo*yn*Kn*(h===qt?.88**E*.66**Math.max(0,E-2):1)},S=T(s),b=x?.side??(C(0)<S/(S+T(r))?s:r),R=ln(b),P=Ss(c.left,c.right).d-a,U=(qt,se)=>td(i[qt],i[ln(qt)],P,u[qt].attacks,C(se)),D=x?.move??U(b,1),O=U(R,10),z=(qt,se)=>{const Le=i[qt],Kn=ed(Le,se),yn=Math.max(0,P-(ma(Le,se)-Le.front)-Kn);return .6*Ic[se].time*Le.duration+yn/Le.speed},N=!x&&c[R].stamina>18&&P<1.65&&C(9)<(t[R]==="pressure"?.38:t[R]==="counter"?.07:.19),V=N&&z(R,O)+.095<z(b,D),j=V?R:b,Q=ln(j),Y=V?D:O;E=j===h?E+1:1,h=j;const K=c[j],ut=c[Q],ht=i[j],q=i[Q],$=Ss(K,ut),tt=u[j].attacks++,lt=!x&&t[j]==="pressure"&&K.stamina>15,it=V?O:D,gt=Ic[it],Dt=!x&&ht.kind==="flare"&&tt%3===0&&K.stamina>=20,k=up(ht,it,Dt),Lt=it==="pounce"||it==="charge"||Dt,F=ma(ht,it)+q.front,G=it==="fire"?Math.min(F-.1,$.d):F-Math.min(.11,(F-a)*.38),B=Dt?2.2:it==="fire"?0:ed(ht,it),st=$.d-Se($.d,G,G+B),H=t[Q]==="counter"&&ut.stamina>12,W=ht.speed+q.speed*(H?.13:.38),vt=!x&&K.stamina<(t[j]==="pressure"?10:18)?.52+C(2)*.32:x?.045:lt?.09+C(2)*.11:.14+C(2)*.25,L=Math.max(vt,Math.abs(st)/W),w=Math.ceil(L*Xn),Z={...K},rt={...ut},dt=ht.speed/W,ot=ht.family==="cat"||ht.family==="canine",wt=Se((ot?.54:.28)+(H?.17:0)+st*.08,.12,.94),xt=(C(3)<.5?-1:1)*(.48+.52*C(8))*Math.min(wt,L*Math.min(ht.speed,q.speed)*.54)*(lt||x||it==="charge"?.34:1);for(let qt=1;qt<=w;qt++){if(p.length>=kr)break t;const se=qt/w;Xa(K,Z,$,st*dt*se,xt*bs(se)),Xa(ut,rt,$,-st*(1-dt)*se,-xt*bs(se)),x?ye(K,it,x.windupPhase):ye(K,st>.75?"run":"walk",se),ye(ut,st>3.25?"run":"walk",se),gr(K,ut),gr(ut,K),f()}if(p.length>=kr)break;const At={...K},Ut={...ut},mt=Ss(K,ut),Et=Se(1-K.stamina/36),Ft=gt.time*ht.duration*(Dt?.86:1)*(1+.42*Et),Pt=Math.max(15,Math.round(Ft*Xn/5)*5),_t=Pt*3/5,Nt=Math.min(Math.round((x?.windupPhase??0)*Pt),_t-6),X=!!x&&p.length+_t-Nt-1<=x.deadline;x=void 0;const yt=(X?.44:N?.38:H?1.22:1)*Se(ut.stamina/32,.12,1),St=Se(q.evasion+(Ft-.76)*.11,.02,.45)*yt,It=C(4),Mt=ut.stamina>=9&&It<St,ft=!Mt&&q.guard>0&&ut.stamina>=5&&it!=="fire"&&It<St+q.guard*yt,Rt=(C(5)<.5?-1:1)*Math.min(q.speed*Ft*.55,1.15*q.scale),Ht=1-.39*Et;K.stamina=Math.max(0,K.stamina-gt.cost-(Dt?12:lt?1:0)),ut.stamina=Math.max(0,ut.stamina-(Mt?12:ft?7:N?2:0));let ne=!1,Kt=0,Xe=!1;for(let qt=Nt+1;qt<=Pt;qt++){if(p.length>=kr)break t;const se=qt/Pt,Le=(qt-Nt)/(_t-Nt),Kn=bs((Le-.15)/.85),yn=Mt?bs((Le-.08)/.92):0,Jn=bs((se-.6)/.4);if(Xa(K,At,mt,Math.max(0,mt.d-G)*Kn),Xa(ut,Ut,mt,.18*yn+Kt*Jn,Rt*yn),ye(K,it,se),Mt||ft?ye(ut,Mt?"dodge":"guard",se):N&&qt<_t?ye(ut,Y,.32*Le):ye(ut,"idle",se),gr(ut,K),it==="fire"&&qt===Pt*2/5&&g("fire",j,d(j)+"喷出烈焰"),qt===_t){const xi=ut.x-K.x,Dr=ut.z-K.z,rs=xi*mt.x+Dr*mt.z,Oo=Math.abs(xi*mt.z-Dr*mt.x),Va=q.width+(it==="fire"?.48:it==="swipe"?.37:.17);if(ne=rs>=0&&Math.hypot(rs,Oo)<=F+1e-6&&Oo<=Va,!ne)u[Q].dodges++,g("dodge",Q,d(Q)+"避开"+k.name);else{const Hs=it==="bite"||it==="swipe"||ht.family==="horn"||ht.family==="boar",Lr=ht.mass/q.mass,Ir=ft?q.coverage*(Hs?.51:1)/Math.max(1,Math.sqrt(Lr)):0,Bo=ht.power*k.power*gt.power*Ht*(.86+.28*C(6)),Ur=Math.min(ut.hp,Math.max(1,Math.round(Bo*(1-Ir)/q.vitality)));if(ut.hp-=Ur,ft?g("block",Q,d(Q)+"格挡了"+k.name,Ur):(u[j].hits++,g("hit",j,d(j)+(X?"反击，":"的")+k.name+"命中",Ur,X)),Kt=.36*Math.sqrt(Lr),Lt){const Ga=Math.min(9,_t-Nt),I=p[p.length-Ga],J=I[Q].x-I[j].x,at=I[Q].z-I[j].z,ct=Math.max(0,J*mt.x+at*mt.z-rs)*Xn/Ga;Kt+=.32*ct*ht.mass/(ht.mass+q.mass)}Kt=Se(Kt*(1-Ir),.09,1.75),Xe=ut.hp===0||!ft&&Ur>29&&C(7)<.24,Xe&&g("fall",Q,d(Q)+(ut.hp===0?"倒地":"失去平衡")),ut.hp||(M=j)}if((!ne||ft)&&!Xe&&ut.stamina>18&&!X){const Hs=td(q,ht,0,u[Q].attacks,C(11)),Lr=ma(q,Hs)+ht.front,Ir=Math.hypot(xi,Dr)+Kt<=Lr+.62*q.speed,Bo=(H?.78:t[Q]==="pressure"?.34:.47)+(Lt?.12:0);Ir&&C(12)<Bo&&Hs!=="fire"&&(x={side:Q,move:Hs,deadline:p.length+u0,windupPhase:0})}}ne&&qt>=_t&&(Xe?ye(ut,"fall",(qt-_t)/32):ft||ye(ut,"hit",(se-.6)/.4)),x&&qt>_t+5&&(x.windupPhase=Math.min(.23,(qt-_t-5)/(Xn*Ic[x.move].time*q.duration)),ye(ut,x.move,x.windupPhase)),f()}if(Xe){const qt=Pt-_t;for(let se=qt+1;se<=(ut.hp===0?32:58);se++){if(p.length>=kr)break t;ye(K,"idle",se/60),ye(ut,"fall",se<32?se/32:(58-se)/26),f()}}if(M!=="draw")break}g("finish",M==="draw"?s:M,M==="draw"?"双方战平":d(M)+"获胜");for(let A=0;A<=54&&p.length<=kr;A++){for(const C of[c.left,c.right])ye(C,C.hp===0?"down":"idle",C.hp===0?1:A/54);_()}const{hits:v,dodges:y}=u.left;return{config:e,frames:p,events:m,duration:(p.length-1)/Xn,winner:M,hits:v,dodges:y,rightHits:u.right.hits,rightDodges:u.right.dodges}}const Es=60,bl=Es*60,f0=48,p0=14,$a=4,m0=50,Ji={light:9,heavy:21,dodge:16,special:0},dp={human:["punch","直拳","kick","侧踢","kick","回旋重踢"],titan:["punch","巨拳","kick","重踢","kick","裂地踢"],flare:["punch","快拳","kick","烈踢","punch","烈阳突击"],lion:["swipe","挥爪","pounce","飞扑","pounce","狮王猛扑"],tiger:["swipe","虎爪","pounce","伏扑","pounce","猛虎下山"],leopard:["bite","撕咬","pounce","跃扑","pounce","猎影突袭"],jaguar:["swipe","横扫","bite","重咬","bite","锁喉猛咬"],cougar:["swipe","挥爪","pounce","跃击","pounce","翻山扑击"],snow:["swipe","挥爪","pounce","跃击","pounce","雪崩飞扑"],cheetah:["bite","快咬","pounce","追扑","pounce","疾风追击"],manul:["swipe","探爪","bite","扑咬","pounce","雪原伏击"],lynx:["swipe","挥爪","bite","撕咬","pounce","飞身突袭"],bear:["swipe","熊掌","bite","重咬","swipe","震地重掌"],polar:["bite","撕咬","swipe","重掌","swipe","冰原震击"],blackbear:["bite","撕咬","swipe","重掌","swipe","裂木重掌"],wolf:["bite","快咬","pounce","扑袭","pounce","奔狼飞扑"],hyena:["bite","撕咬","pounce","扑袭","bite","碎骨重咬"],jackal:["bite","快咬","pounce","突袭","pounce","疾扑追猎"],wolverine:["swipe","挥爪","bite","重咬","bite","狂怒撕咬"],boar:["bite","突刺","charge","冲撞","charge","獠牙冲锋"],croc:["bite","快咬","charge","突进","bite","巨颚钳击"],muskox:["swipe","横顶","charge","冲撞","charge","摧城冲锋"],ibex:["swipe","角扫","charge","冲撞","charge","破阵角击"],elk:["swipe","角扫","charge","顶撞","charge","鹿角突进"],ember:["swipe","热爪","charge","冲撞","fire","烈焰吐息"]};function bu(n){const[,t,,e,,i]=dp[n];return{light:t,heavy:e,special:i}}const id=()=>({x:0,z:0,guard:!1}),sd=(n,t,e)=>({side:n,stat:t,body:gh(e),vx:0,vz:0,pushX:0,pushZ:0,focus:0,combo:0,comboEnd:0,counterUntil:0,dodgeReady:0,guarding:!1,guardStart:-100,parryReady:0,guardImpact:-100,regeneration:0,swings:0}),Fr=(n,t)=>{n.focus=Math.min(100,n.focus+t)},_h=(n,t)=>dp[n.stat.kind][t==="light"?0:t==="heavy"?2:4],rd=(n,t)=>{const e=_h(n,t);if(e==="fire")return 0;if(n.stat.kind==="manul")return(t==="light"?.22:t==="heavy"?.53:1.26)*n.stat.scale;const i=Se(n.stat.scale,.58,1.6);return((t==="light"?.49:t==="heavy"?1.04:1.63)+(e==="pounce"||e==="charge"?.65:0))*i*Se(n.stat.speed/3.55,.5,1.18)};function Uc(n,t){const e=n.crouch?.45:.12;return n.lunge*(1-bs((t/n.wind-e)/(1-e)))}function od(n,t){const e=n.state,i={focus:n.focus,combo:n.combo,counterTime:Math.max(0,n.counterUntil-t)/Es,dodgeCooldown:Math.max(0,n.dodgeReady-t)/Es,stunned:e?.type==="stun",guarding:n.guarding};if(e?.type==="attack"){const s=t-e.start,r=s<e.wind?"windup":s<e.wind+$a?"active":"recover",o=r==="windup"?s/e.wind:r==="active"?(s-e.wind)/$a:(s-e.wind-$a)/(e.end-e.start-e.wind-$a);i.attack={name:e.name,phase:r,progress:Se(o),range:e.range+Uc(e,s),width:e.width,special:e.key==="special",heavy:e.key!=="light"}}return i}function fp(n){const t={...n,live:!0,left:Yc(n.left),right:Yc(n.right),tactics:{left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"}},e=Ra(t.left),i=Ra(t.right),s=e.front+i.front+.01,r=Math.max(4.65,s+2.45),o=sd("left",e,-r/2),a=sd("right",i,r/2),l={left:o,right:a},c=b=>e.kind===i.kind?b===o?"左方":"右方":Ge(b.stat.kind),p={config:t,frames:[],events:[],winner:"draw",duration:0,hits:0,dodges:0,rightHits:0,rightDodges:0},m=(b,R,P,U=0,D=!1)=>{p.events.push({t:u/Es,kind:b,from:R.side,text:P,damage:U,...D?{counter:!0}:{}})};let u=0,d=!1,g=-1;function _(){p.frames.push({left:{...o.body},right:{...a.body},live:{left:od(o,u),right:od(a,u)}}),p.duration=u/Es}_();const f=b=>{const R=b.body,P=Math.hypot(R.x,R.z),U=8.15-Math.min(2.8,b.stat.front);P>U&&(R.x*=U/P,R.z*=U/P)};function h(){f(o),f(a);const b=o.body,R=a.body,P=Ss(b,R),U=s-P.d;if(U<=0)return;const D=i.mass/(i.mass+e.mass),O=P.d?P.x:Math.sin(b.yaw),z=P.d?P.z:Math.cos(b.yaw);b.x-=U*O*D,b.z-=U*z*D,R.x+=U*O*(1-D),R.z+=U*z*(1-D);for(const N of[o,a]){const V=N===o?R:b,j=N.body.x,Q=N.body.z;f(N),V.x+=N.body.x-j,V.z+=N.body.z-Q}}const E=t.tactics.right,x=E==="pressure",M=E==="counter",v={think:0,guardUntil:0,read:-1,serial:0,ready:x?32:M?57:45,angle:1,until:0,advance:0,strafe:0,key:"heavy"};function y(){const b=a.focus===100?"special":v.key,R=Ss(a.body,o.body),P=R.d,U=id();if(a.state)return U;if(v.guardUntil>=u)return U.guard=!0,U;const D=o.state;if(D?.type==="attack"&&D.start!==v.read){const O=u-D.start,z=D.key==="light"&&o.combo>=2,N=Math.round((z?4:8)+cr(t.seed,o.swings,13)*(z?4:8));if(O>=N&&O<D.wind&&P<=D.range+i.front+Uc(D,O)+.14){v.read=D.start;const V=cr(t.seed,o.swings,14);if(a.body.stamina>12&&V<(z?.82:M?.67:x?.24:.42))return a.dodgeReady<=u&&a.body.stamina>=24&&V<.2?(U.press="dodge",U.z=v.angle,v.ready=u+22):(U.guard=!0,v.guardUntil=u+D.wind-O+4,v.ready=v.guardUntil+2),U}}if(u>=v.think){const O=v.serial++,z=Y=>cr(t.seed,O,30+Y);v.think=u+7+Math.floor(z(0)*5),u>=v.until&&(v.until=u+34+Math.floor(z(1)*40),v.angle=z(2)<.5?-1:1);const N=a.body.stamina>=Ji[b],V=ma(i,_h(a,b))+e.front+rd(a,b)*.8;if(u>=v.ready&&N&&P<=V)return U.press=b,v.key=z(3)<(x?.58:M?.3:.44)?"heavy":"light",U;const j=!N&&P<V+.42,Q=v.ready-u>20;v.advance=j?-.49:P>V-.04?x?.92:M?.63:.78:Q&&M?-.22:.13,v.strafe=v.angle*(P>V+.6?.11:(x?.12:.26)+z(4)*.2)}return U.x=v.advance,U.z=v.strafe,U}function A(b,R,P,U){if(b.body.stamina<Ji[P]||P==="special"&&b.focus<100||P==="dodge"&&b.dodgeReady>u)return!1;const D=b.stat;if(b.body.stamina-=Ji[P],b.regeneration=u+23,b.guarding=!1,gr(b.body,R.body),P==="dodge"){const it=Ss(b.body,R.body),gt=Math.hypot(U.x,U.z),Dt=b.body.x*it.z-b.body.z*it.x>=0?1:-1,k=gt>.15?U.x/gt:-.22,Lt=gt>.15?U.z/gt:Dt*.97,F=Se(D.speed*.3,.45,1.48);return b.state={type:"dodge",start:u,end:u+23,dx:F*(it.x*k-it.z*Lt),dz:F*(it.z*k+it.x*Lt)},b.dodgeReady=u+f0,!0}b.swings++;const O=_h(b,P),z=u<=b.counterUntil,N=P==="heavy"&&b.combo>=2,V=P!=="light",j=P==="special",Q=1+.35*Se(1-b.body.stamina/27),Y=D.duration**.6*Q*(z?.79:N?.84:1),ut=Math.max(b===a?V?28:18:9,Math.round((b===a?j?43:V?34:23:j?29:V?24:13)*Y)),ht=Math.round((j?27:V?23:16)*Se(Y,.8,1.55)),q=bu(D.kind)[P],$=D.kind==="manul",lt=$?(O==="swipe"?.32:.24)*D.scale:O==="fire"?1.12:(O==="swipe"?.87:O==="pounce"||O==="charge"?.69:.52)*Se(D.scale,.72,1.7)*(j?1.25:1);if(b.state={type:"attack",key:P,action:O,name:q,start:u,wind:ut,end:u+ut+ht,range:ma(D,O),lunge:rd(b,P),crouch:$&&j,width:lt,counter:z,finisher:N,connected:!1},b.counterUntil=0,j&&(b.focus=0,m("special",b,c(b)+"发动"+q)),b===a){const it=(x?6:M?25:15)+cr(t.seed,b.swings,50)*12;v.ready=b.state.end+Math.round(it/i.tempo),v.think=b.state.end}return!0}function C(b,R,P){const U=b.body,D=b.stat;b.comboEnd<u&&(b.combo=0),b.state&&u>=b.state.end&&(b.state=void 0),P.press&&(b.buffered={button:P.press,until:u+p0,x:P.x,z:P.z}),b.buffered&&b.buffered.until<u&&(b.buffered=void 0);const O=b.state,z=O?.type==="attack"&&O.connected&&O.key==="light"&&u>=O.start+O.wind+8,N=O?.type==="dodge"&&b.counterUntil>=u&&u>=O.start+13;b.buffered&&(!O||z||N)&&A(b,R,b.buffered.button,b.buffered)&&(b.buffered=void 0);const V=b.state;if(V){const j=u-V.start;if(b.vx*=.7,b.vz*=.7,b.guarding=!1,V.type==="attack"){j<V.wind*.36&&gr(U,R.body);const Q=j>0?Uc(V,j-1)-Uc(V,j):0,Y=Math.max(0,Ss(U,R.body).d-s);U.x+=Math.sin(U.yaw)*Math.min(Y,Q),U.z+=Math.cos(U.yaw)*Math.min(Y,Q);const K=j<V.wind?.6*j/V.wind:.6+.4*(j-V.wind)/(V.end-V.start-V.wind);ye(U,V.action,K),V.action==="fire"&&j===Math.round(V.wind*2/3)&&m("fire",b,c(b)+"喷出烈焰")}else if(V.type==="dodge"){const Q=bs((j+1)/17)-bs(j/17);U.x+=V.dx*Q,U.z+=V.dz*Q,gr(U,R.body),ye(U,"dodge",j/23)}else ye(U,"hit",j/(V.end-V.start))}else{P.guard&&U.stamina>=1?(b.guarding||(b.guardStart=u),b.guarding=!0,U.stamina=Math.max(0,U.stamina-.043),b.regeneration=u+12):(b.guarding=!1,u>=b.regeneration&&(U.stamina=Math.min(100,U.stamina+D.recovery*3.25/Es)));const j=Ss(U,R.body),Q=Math.max(1,Math.hypot(P.x,P.z)),Y=D.speed*(b.guarding?.31:1)*(P.x<0?.75:1)*(.57+.43*Se(U.stamina/35))/Q,K=P.x*Y,ut=P.z*Math.min(Y*.84,j.d*1.76),ht=Se(.37/Math.sqrt(D.mass/70),.18,.54);b.vx+=(j.x*K-j.z*ut-b.vx)*ht,b.vz+=(j.z*K+j.x*ut-b.vz)*ht,U.x+=b.vx/Es,U.z+=b.vz/Es;const q=Math.hypot(b.vx,b.vz);b.guarding?ye(U,"guard",u-b.guardImpact<8?.68:Se((u-b.guardStart+2)/12,0,.48)):q>.11?ye(U,q>D.speed*.64?"run":"walk",.45):ye(U,"idle",0)}U.x+=b.pushX,U.z+=b.pushZ,b.pushX*=.81,b.pushZ*=.81}function T(b,R){const P=b.state;if(P?.type!=="attack"||u!==P.start+P.wind)return;const U=b.stat,D=R.stat,O=b.body,z=R.body,N=z.x-O.x,V=z.z-O.z,j=Math.sin(O.yaw),Q=Math.cos(O.yaw),Y=N*j+V*Q,K=Math.abs(N*Q-V*j),ut=Y>=0&&Y<=P.range+D.front&&K<=P.width*.5+D.width,ht=R.state?.type==="dodge"?u-R.state.start:1/0,q=Y>=-.15&&Y<P.range+D.front+1.25&&K<1.8+D.width;if(!ut||ht>=1&&ht<=12){b.combo=0,q&&(ht<=20||K>P.width*.5+D.width)?(R===o?p.dodges++:p.rightDodges++,m("dodge",R,c(R)+"避开"+P.name),ht>=1&&ht<=8?(Fr(R,38),R.counterUntil=u+52,m("perfect",R,R===o?"完美闪避 · 可反击":c(R)+"完美闪避")):ht<=20&&(Fr(R,18),R.counterUntil=u+29)):m("miss",b,P.name+"落空"+(b===o?" · 再靠近":""));return}const $=P.key==="special",tt=P.key==="heavy",lt=up(U,P.action,U.kind==="flare"&&$),it=U.mass/D.mass,gt=P.key==="light"&&b.combo>=2,Dt=$?1.51:tt?1.02:gt?.45:.69,k=U.power*Dt*lt.power*(P.finisher?1.25:1)*(P.counter?1.19:1)*(.91+.18*cr(t.seed,b.swings,b===o?62:63)),Lt=!ie(U.kind)&&P.action!=="charge",F=R.guarding&&u-R.guardStart<=6&&u>=R.parryReady,G=Math.ceil(($?43:tt?28:14)*Se(Math.sqrt(it),.68,1.8)*(F?.46:1)),B=R.guarding&&z.stamina<G,st=R.guarding&&!B,H=st?(F?.916:.73)*(Lt&&ie(D.kind)?.62:1)/Math.max(1,it**.28):0,W=Math.min(z.hp,Math.max(1,Math.round(k*(1-H)/D.vitality)));if(z.hp-=W,R.guarding&&(z.stamina=Math.max(0,z.stamina-G),R.regeneration=u+24,R.guardImpact=u,R.parryReady=u+24),st)b.combo=0,Fr(R,F?30:10),Fr(b,6),m("block",R,c(R)+"挡下"+P.name,W),R.counterUntil=u+(F?48:20),F&&z.hp>0&&m("perfect",R,R===o?"精准格挡 · 可反击":c(R)+"精准格挡");else{b===o?p.hits++:p.rightHits++,P.connected=!0,b.combo++,b.comboEnd=u+84,R.combo=0,R.counterUntil=0,$||Fr(b,tt?30:gt?9:25),Fr(R,Math.min(20,Math.ceil(W*.63))),m("hit",b,c(b)+(P.counter?"反击 · ":P.finisher?"连招 · ":"的")+P.name+"命中",W,P.counter),B&&m("break",R,c(R)+"破防");const vt=R.state?.type==="attack"&&R.state.key!=="light"&&u-R.state.start>=R.state.wind*.34;if((B||$||!gt&&W>=(vt?24:tt?8:11))&&z.hp>0){const w=B?36:$?28:tt?20:11;R.guarding=!1,R.state={type:"stun",start:u,end:u+w},ye(z,"hit",0),R===a&&(v.guardUntil=0,v.ready=u+w,v.think=v.ready)}}const pt=Se(($?1.38:tt?.78:.22)*Math.sqrt(it)*(1-H),.04,1.72);R.pushX=j*pt*.19,R.pushZ=Q*pt*.19,z.hp===0&&(p.winner=b.side,g=u,R.state=void 0,R.guarding=!1,u===bl?ye(z,"down",1):ye(z,"fall",0),m("fall",R,c(R)+"倒地"))}function S(b){if(!d){if(u++,g<0){const R=y();C(o,a,b),C(a,o,R),h();for(const D of De){const O=l[D];O.state||gr(O.body,l[ln(D)].body)}const P=cr(t.seed,u,70)<.5?o:a,U=P===o?a:o;T(P,U),g<0&&T(U,P)}else{const R=p.winner==="left"?o:a,P=R===o?a:o,U=u-g;R.buffered=void 0,C(R,P,id()),P.body.x+=P.pushX,P.body.z+=P.pushZ,P.pushX*=.81,P.pushZ*=.81,f(P);const D=Math.min(31,bl-g);ye(P.body,U<D?"fall":"down",U/D)}if(u>=bl||g>=0&&u-g>=m0){const R=p.winner==="right"?a:o;m("finish",R,p.winner==="draw"?"双方战平":c(R)+"获胜"),d=!0}_()}}return{replay:p,step:S,get done(){return d}}}function g0(){const n=[];let t=0,e=0,i=0;function s(r,o){const a=Math.round(o.x*100),l=Math.round(o.z*100),c=Number(o.guard);if(o.press||a!==t||l!==e||i!==c){t=a,e=l,i=c;const p=[r,t,e,i];o.press&&p.push(o.press),n.push(p)}return{x:t/100,z:e/100,guard:!!i,press:o.press}}return{inputs:n,capture:s}}function _0(n,t){const e=fp(structuredClone(n));let i=0,s=0,r=0,o=!1;for(let a=1;a<=3600&&!e.done;a++){const l=t[i];let c;l?.[0]===a&&(s=l[1]/100,r=l[2]/100,o=!!l[3],c=l[4],i++),e.step({x:s,z:r,guard:o,press:c})}return e.replay}const ad=["light","heavy","dodge","guard","special"],qa={KeyJ:"light",KeyK:"heavy",KeyL:"dodge",KeyI:"guard",KeyU:"special",ShiftLeft:"guard",Space:"dodge"},cd={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down"},Ya=n=>document.getElementById(n);function x0(n,t,e){const i=new Set,s=new Map,r=Ya("stick"),o=Ya("thumb");let a=null,l=0,c=0,p=0,m=0,u,d=!1;const g=v=>[...s.values()].includes(v)||[...i].some(y=>qa[y]===v);function _(){for(const T of ad)Ya(T).classList.toggle("held",g(T));const v=[...i].map(T=>cd[T]),y=l+Number(v.includes("right"))-Number(v.includes("left")),A=c+Number(v.includes("down"))-Number(v.includes("up")),C=Math.max(1,Math.hypot(y,A));p=y/C,m=A/C,r.classList.toggle("held",a!==null||!!p||!!m),o.style.transform="translate("+(-50+p*72)+"%,"+(-50+m*72)+"%)"}function f(v){if(v==="guard"){d=!0;return}e(v)||(u=v)}function h(v){if(v.pointerId!==a)return;const y=r.getBoundingClientRect(),A=(v.clientX-y.left-y.width/2)/(.345*y.width),C=(v.clientY-y.top-y.height/2)/(.345*y.height),T=Math.hypot(A,C),S=Math.max(0,Math.min(1,(T-.11)/.89))/(T||1);l=A*S,c=C*S,_()}function E(v){a===v.pointerId&&(l=c=0,a=null),s.delete(v.pointerId),_()}for(const v of[...ad,"stick"]){const y=Ya(v);y.oncontextmenu=A=>A.preventDefault(),y.onpointerdown=A=>{!n()||A.button!==0||(A.preventDefault(),!(v==="stick"&&a!==null)&&(y.setPointerCapture(A.pointerId),v==="stick"?(a=A.pointerId,h(A)):(s.set(A.pointerId,v),f(v),_())))},y.onpointerup=y.onpointercancel=y.onlostpointercapture=E,v!=="stick"&&(y.onclick=A=>{A.detail===0&&n()&&f(v)})}r.onpointermove=h,document.addEventListener("keydown",v=>{if(!(!n()||v.altKey||v.metaKey||v.ctrlKey)){if(v.code==="Escape"||v.code==="KeyP"){v.preventDefault(),v.repeat||t();return}(qa[v.code]||cd[v.code])&&(v.preventDefault(),!(v.repeat||i.has(v.code))&&(i.add(v.code),qa[v.code]&&f(qa[v.code]),_()))}}),document.addEventListener("keyup",v=>{i.delete(v.code)&&_()});function x(){i.clear(),s.clear(),a=null,l=c=0,u=void 0,d=!1,_()}function M(){const v={x:p,z:m,guard:g("guard")||d,press:u};return u=void 0,d=!1,v}return{reset:x,read:M}}const M0={crowd:[1.9,4.55,1.19],roar:[6.7,2.65,.48],step:[11.64,.66,.11],impact:[11.02,.57,.52],bell:[13.38,2.57,2.25],swish:[.115,.62,2.38],punch:[1.436,.54,1.36],slam:[3.165,.79,1.46],guard:[5.065,.52,1.05],cheer:[5.785,2.83,.55]};class v0{enabled=!0;ctx;buffers=[];loading;crowd;playing=new Set;async unlock(){if(!(!this.enabled||!window.AudioContext))try{const t=this.ctx??=new AudioContext;await t.resume(),this.loading??=Promise.all(["arena","impacts"].map(async(e,i)=>{if(this.buffers[i])return;const s=await fetch("./"+e+".wav");this.buffers[i]=await t.decodeAudioData(await s.arrayBuffer())})).then(()=>{}),await this.loading}catch{this.loading=void 0}}toggle(t){this.enabled=t,t?this.unlock():(this.stop(),this.ctx?.suspend())}play(t,e=1,i=1,s=0){const r=this.buffers[["swish","punch","slam","guard","cheer"].includes(t)?1:0];if(!this.enabled||!this.ctx||!r)return;const o=this.ctx,a=o.createBufferSource(),l=o.createGain(),c=o.createStereoPanner(),[p,m,u]=M0[t];a.buffer=r,a.playbackRate.value=e;const d=u*i;l.gain.value=d,c.pan.value=Math.max(-1,Math.min(1,s)),a.connect(l).connect(c).connect(o.destination),this.playing.add(a),a.onended=()=>this.playing.delete(a),t==="crowd"?(this.crowd?.stop(),a.loop=!0,a.loopStart=p,a.loopEnd=p+m,this.crowd=a,a.start(0,p)):(l.gain.setValueAtTime(0,o.currentTime),l.gain.linearRampToValueAtTime(d,o.currentTime+.004),l.gain.setValueAtTime(d,o.currentTime+m/e*.71),l.gain.linearRampToValueAtTime(0,o.currentTime+m/e),a.start(0,p,m))}stop(){for(const t of this.playing)t.stop();this.playing.clear(),this.crowd=void 0}}const me=new v0,Qe=n=>document.getElementById(n),Oi=(n,t)=>{const e=Qe(n);e.textContent!==t&&(e.textContent=t)},xh={guard:"I",light:"J",heavy:"K",dodge:"L",special:"U"},y0={light:'<path d="M2 6h3V4h3V3h4v1h3v3h2v6h-2v2h-2v3H6v-3H4v-2H2z"/><path fill="#ea8235" d="M4 7h2V5h2v4h1V4h2v5h1V5h2v5h-4v2H5v-2H4z"/><path fill="#fff6bc" d="M5 5h2v2H5zm4-1h2v2H9zm3 1h2v2h-2z"/><path fill="#ffbd5f" d="M10 11h5v2h-2v1H9v2H7v-3h3z"/>',heavy:'<path d="M3 3h2v2h3V2h2v5h2V4h3V2h3v3h-2v3h-3v2h5v2h-4v2h2v3h-3v-2h-2v3H9v-4H7v2H5v2H2v-3h2v-2h2v-2H1V9h4V7H3z"/><path fill="#ff873b" d="M5 5h2v2h3v2h2v3h-2v2H7v-2H5V9h1z"/><path fill="#fff7b7" d="M8 7h2v2h2v2h-2v2H8v-2H6V9h2z"/>',guard:'<path d="M2 4h3V3h3V2h4v1h3v1h3v7h-1v2h-2v2h-2v2h-2v1H9v-1H7v-2H5v-2H3v-2H2z"/><path fill="#4074a8" d="M4 6h3V5h2V4h2v1h2v1h3v5h-2v2h-2v2h-2v1H9v-2H7v-2H5v-2H4z"/><path fill="#86dffe" d="M4 6h3V5h2V4h1v10H8v-2H6v-2H4z"/><path fill="#fff" d="M6 6h3v2H6z"/>',dodge:'<path d="M10 2h8v4h-2v3h-2v2h-2v2h-2v2H8v2H1v-2h2v-2h3v-2h2V8h2zM1 4h7v2H1zM3 8h4v2H3zM1 11h3v1H1zM12 15h3v-2h2v-2h2v3h-2v2h-2v1h-3z"/><path fill="#44c9c3" d="M11 4h5v2h-2v3h-2V7h-1zM8 11h4v2h-2v1H8z"/>',special:'<path d="M10 1h7v2h-2v2h-2v2h-2v1h6v2h-2v2h-2v2h-2v2H9v2H6v-3h1v-3H3v-2h2V8h1V6h2V4h2z"/><path fill="#ffb83b" d="M11 3h3v1h-2v2h-2v3h4v1h-2v2h-2v2H8v-3H6v-1h2V8h1V6h2z"/>'},ws=n=>'<svg viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true" fill="currentColor">'+y0[n]+"</svg>",Mh={light:"轻击",heavy:"重击",guard:"格挡",dodge:"闪避",special:"绝招"},ja=n=>`<button id="${n}" class="skill" aria-label="${Mh[n]}" aria-keyshortcuts="${xh[n]}"><kbd>${xh[n]}</kbd>${ws(n)}<strong>${Mh[n]}</strong>${n==="dodge"?'<span id="cooldown"></span>':""}</button>`;function b0(n,t){const e=Qe("handpad");e.innerHTML=`
    <button class="tool" id="livePause" aria-label="暂停与操作说明"><i data-icon="pause"></i></button>
    <div id="countdown"><strong id="countNum"></strong><span id="controlLabel"></span></div>
    <div id="warning" hidden><strong id="dangerText"></strong><i></i></div>
    <div id="chain" hidden></div>
    <div id="stickZone"><div id="stick" role="group" aria-label="移动摇杆">
      <i></i><i></i><i></i><i></i><div id="thumb"></div></div>
      <div class="stickCaption"><span class="touchHint">拖动移动</span><span class="desktopHint">W A S D　移动</span></div>
    </div>
    <div id="handKeys">
      <button id="special" class="skill" aria-label="绝招" aria-keyshortcuts="U"><kbd>U</kbd>${ws("special")}<strong id="specialName"></strong><small id="focusNum"></small><i id="focusMeter"></i></button>
      ${ja("dodge")}${ja("heavy")}${ja("guard")}${ja("light")}
    </div>`;let i=0,s=0,r=0,o=!1;const a=d=>{Oi("comment",d),i=performance.now()+660};let l;const c=x0(n,t,d=>{if(!l?.live||d==="guard")return!1;const g=l.live.left;return d==="special"&&g.focus<100?(a("命中或精准防御，积满能量释放绝招"),!0):d==="dodge"&&g.dodgeCooldown>.21?(a("闪避恢复中"),!0):(d!=="special"&&l.left.stamina<Ji[d]&&a("体力不足，后退喘息"),!1)});function p(d,g){l=d.frames[0],i=0,m=!1,o=g;const _=Ra(d.config.left);s=_.front,r=_.width,Qe("warning").hidden=Qe("chain").hidden=!0,Qe("countdown").hidden=!1;const f=d.config.left.kind,h=bu(f);for(const E of["light","heavy","special"])Qe(E).title=Mh[E]+" · "+h[E]+" ("+xh[E]+")";Oi("specialName",h.special),Oi("controlLabel","你控制左方 · "+Ge(f)),c.reset()}let m=!1;function u(d,g,_){if(l=g,!g.live)return;const{left:f,right:h}=g.live,E=_>1?"2":_>0?"1":"";Qe("countdown").hidden=!E,Oi("countNum",E);const x=f.focus>=100;!m&&x&&me.play("bell",1.95,.61),m=x,Qe("special").classList.toggle("ready",x),Qe("special").setAttribute("aria-disabled",String(!x)),Oi("focusNum",x?"释放":Math.floor(f.focus)+"%"),Qe("focusMeter").style.setProperty("--charge",f.focus+"%");for(const P of["light","heavy","dodge"]){const U=g.left.stamina<Ji[P];Qe(P).classList.toggle("spent",U||P==="dodge"&&f.dodgeCooldown>0)}Qe("guard").classList.toggle("braced",f.guarding),Oi("cooldown",f.dodgeCooldown>0?f.dodgeCooldown.toFixed(1):"");const M=h.attack,v=Qe("warning"),y=g.left.hp===0||g.right.hp===0;v.hidden=M?.phase!=="windup"||!!E||y;let A=!1;if(!v.hidden&&M){const P=g.left.x-g.right.x,U=g.left.z-g.right.z,D=Math.sin(g.right.yaw),O=Math.cos(g.right.yaw),z=P*D+U*O,N=Math.abs(P*O-U*D);A=z>=0&&z<=M.range+s+.15&&N<=M.width*.5+r+.06,v.classList.toggle("danger",A);const V=f.guarding?"格挡中":f.dodgeCooldown>.12||g.left.stamina<Ji.dodge?"快格挡":"快闪避";Oi("dangerText",M.name+" · "+(A?V:"蓄力")),v.style.setProperty("--wind",M.progress*100+"%")}const C=d.events.at(-1),T=Qe("chain"),S=C?.kind==="perfect"&&C.from==="left"&&d.duration-C.t<.76;T.hidden=!S&&f.combo<2,T.hidden||Oi("chain",S?"完美防御":f.combo+" 连击");const b=f.combo>=2&&g.left.stamina>=Ji.heavy&&!f.attack?.heavy,R=f.counterTime>0&&!f.stunned;if(Qe("light").classList.toggle("opportunity",R&&!b&&g.left.stamina>=Ji.light&&!y),Qe("heavy").classList.toggle("opportunity",b&&!y),performance.now()>i){const P=C&&d.duration-C.t<.85?C.text:"";let U="";o&&!y&&(A?U=f.guarding?"挡下后松手，按轻击反击":"看红条，在命中前闪避或格挡":x?U="能量已满，靠近后点回旋重踢":g.left.stamina<Ji.dodge?U="向左后退，松开格挡恢复体力":b?U="连击成功！现在接重击":R?U="出现破绽！用轻击反击":f.combo===1?U="再命中一次轻击，准备接重击":!P&&!f.attack&&(U="向右靠近，连续轻击")),Oi("comment",E?"向右靠近 · 按住格挡":U||P||(f.guarding?"格挡中":f.stunned?"失去平衡":f.attack?.name??(d.duration<2.25&&!A?"轻击连打，接重击收招":"")))}}return Qe("livePause").onclick=t,{begin:p,draw:u,controls:c}}function pp(n){const t=bu(n);return`<div class="howto">
    <p>你控制左方。右移靠近，左移后退，上下绕到侧面。<span class="desktopHint">用 WASD 移动，P 暂停。</span></p>
    <div>${ws("light")}<b>轻击 J</b><span>${t.light}起手，连续命中两次。</span></div>
    <div>${ws("heavy")}<b>重击 K</b><span>${t.heavy}收招，接在连击后更强。</span></div>
    <div>${ws("guard")}<b>格挡 I</b><span>按住减伤，体力耗尽会破防。</span></div>
    <div>${ws("dodge")}<b>闪避 L</b><span>红条快满时闪开，再反击。</span></div>
    <div>${ws("special")}<b>绝招 U</b><span>命中或精准防御，蓄满释放${t.special}。</span></div>
    </div>`}const ld=["二连击","精准防御","释放绝招"];function mp(n=[]){const t=ze.get("drills",[]),e=ld.map((i,s)=>!!(t[s]||n[s]));return n.length&&ze.put("drills",e),'<div class="drills" aria-label="本次会话的训练目标">'+ld.map((i,s)=>'<span class="'+(e[s]?"achieved":"")+'">'+(e[s]?"★":"☆")+" "+i+"</span>").join("")+"</div>"}function S0(n,t,e){let i=0;for(const p of n.frames)i=Math.max(i,p.live?.left.combo??0);const s=p=>n.events.filter(m=>m.from==="left"&&m.kind===p).length,r=s("perfect"),o=s("special"),[a,l]=i<2?["light","向右靠近，连续命中两次轻击。"]:r?o?["heavy","两次轻击命中后，趁重击键亮起收招。"]:["special","能量满格后，靠近对手释放绝招。"]:["dodge","等红条快满时闪避，抓住破绽反击。"],c=e&&n.winner==="right"?`<button id="tryTraining">${ws(a)}<span><strong>去练手 · 对战 30 kg 雄狮</strong><small>${l}</small></span></button>`:"";return'<div class="report"><span>最高连击 <b>'+i+"</b></span><span>精准防御 <b>"+r+"</b></span><span>绝招 <b>"+o+"</b></span></div>"+(t?mp([i>=2,r>0,o>0]):c)}const Zn={adaptive:{name:"应变",icon:"compass",tip:"随距离和体力调整出手节奏。"},pressure:{name:"猛攻",icon:"flame",tip:"更主动地抢攻，连打会加快体力消耗。"},counter:{name:"反击",icon:"shield",tip:"等待破绽，闪开攻击后更容易反击。"}},Cs={sunset:{name:"落日沙场",icon:"sunset"},moon:{name:"月夜星城",icon:"moon"},snow:{name:"雪山古堡",icon:"snowflake"}},Nc=Object.keys(Cs),E0=Object.keys(Zn),li=(n,t)=>n.tactics?.[t]??"adaptive",Ca=[{name:"徒手试炼",hero:"human",stages:[["wolf",40,"pressure"],["boar",41,"adaptive"],["lion",34,"counter"]]},{name:"猛兽之王",hero:"tiger",stages:[["hyena",185,"pressure"],["lion",220,"counter"],["bear",220,"adaptive"]]},{name:"传说之战",hero:"flare",stages:[["polar",130,"counter"],["ember",173,"pressure"],["titan",110,"adaptive"]]}];function hd({league:n,stage:t,tactic:e},i){const s=Ca[n],[r,o,a]=s.stages[t],l=Bn(s.hero),c=Bn(r);return c.mass=c.profile.weight=o,{left:l,right:c,seed:i,tactics:{left:e,right:a},venue:Nc[t]}}const gp=()=>crypto.getRandomValues(new Uint32Array(1))[0];function w0(n){const t=n.events.filter(s=>s.kind==="hit"||s.kind==="block"||s.kind==="dodge");if(!n.config.live)return t.slice(-3);const e=t.slice(-1),i=s=>{e.length<3&&!e.some(r=>Math.abs(s.t-r.t)<.2)&&e.push(s)};for(const s of n.events.slice().reverse())s.from==="left"&&(s.kind==="perfect"||s.kind==="special"||s.counter)&&i(s);for(const s of t.reverse())i(s);return e.sort((s,r)=>s.t-r.t)}async function T0(n,t,e){if(ie(n.right.kind))return;const i=structuredClone(n);let s=performance.now();async function r(m,u,d){i.right.mass=i.right.profile.weight=m;let g=0,_=0;for(let f=0;f<u;f++){if(!t())return;i.seed=d+f;const h=fl(i);h.winner==="left"&&g++,h.winner==="draw"&&_++,performance.now()-s>11&&(await new Promise(E=>requestAnimationFrame(()=>E())),s=performance.now())}return{wins:g,draws:_,rate:(g+_/2)/u}}let o=hl(n.right.kind),a=500,l=o,c=1/0;for(let m=0;m<10&&o<=a;m++){const u=Math.round((o+a)/2),d=await r(u,48,5177);if(!d)return;const g=Math.abs(d.rate-.5);(g<c||g===c&&(d.rate>.5?u>l:u<l))&&(c=g,l=u),d.rate>.5?o=u+1:a=u-1,e((m+1)*9)}const p=await r(l,120,8643);if(p&&t())return{kg:l,...p}}const vh=["#trial=rookie","#trial=beasts","#trial=legends"];function A0(n,t){if(!Number.isInteger(n)||!vh[n])throw new RangeError("未知挑战路线");const e=new URL(t);if(e.protocol!=="https:"&&e.protocol!=="http:")throw new TypeError("无效的游戏地址");return(e.hostname.endsWith(".chatgpt.site")?"https://jinchen.space/colosseum/":e.origin+e.pathname)+vh[n]}function R0(n){const t=vh.indexOf(n);return t<0?void 0:t}function _p(n){return`<div class="trialInvite">
    <button type="button" id="inviteTrial" class="rankLink" aria-label="邀请好友挑战「${Ca[n].name}」">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
        <path d="m9 10.5 6-4m-6 7 6 4"/>
      </svg>邀请好友挑战
    </button>
    <p id="inviteStatus" class="notes" role="status"></p>
    <textarea id="inviteText" aria-label="挑战邀请和链接" readonly hidden rows="4"></textarea>
  </div>`}function xp(n){const t=document.getElementById("inviteTrial"),e=document.getElementById("inviteText"),i=document.getElementById("inviteStatus"),s=Ca[n],r="斗兽场 · "+s.name,o=s.stages.map(([c])=>Ge(c)).join("、"),a=`来斗兽场挑战「${s.name}」！操控${Ge(s.hero)}迎战${o}，你能连过三关吗？`,l=A0(n,location.href);e.value=a+`
`+l,e.onclick=()=>e.select(),t.onclick=async()=>{t.disabled=!0,e.hidden=!0,i.textContent="";try{if(typeof navigator.share=="function")try{await navigator.share({title:r,text:a,url:l}),i.textContent="已分享挑战邀请。";return}catch(c){if(c&&typeof c=="object"&&"name"in c&&c.name==="AbortError")return}try{await navigator.clipboard.writeText(e.value),i.textContent="已复制邀请和链接，发给好友一起闯关吧。"}catch{i.textContent="请手动复制下方邀请和链接。",e.hidden=!1,e.focus(),e.select()}}finally{t.disabled=!1}}}const In=n=>document.getElementById(n),Bi=n=>In(n),ha=()=>In("dialog"),ud=(n,t)=>`<div class="planSet" data-side="${n}">${E0.map(e=>`<button data-plan="${e}" aria-pressed="${e===t}">${ge(Zn[e].icon)}${Zn[e].name}</button>`).join("")}</div><p class="tip" id="tip-${n}">${Zn[t].tip}</p>`;function dd(n){ha().querySelectorAll("[data-plan]").forEach(t=>t.onclick=()=>{const e=t.parentElement,i=e.dataset.side,s=t.dataset.plan;e.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",String(t===r))),In("tip-"+i).textContent=Zn[s].tip,n(i,s)})}function fd(n,t,e,i,s){const r=ze.get("wins",[0,0,0]);let o;function a(){const d=n.venue??"sunset";In("venue").innerHTML=ge(Cs[d].icon)+Cs[d].name+ge("chevron-right"),In("venue").setAttribute("aria-label",Cs[d].name+"，切换场地"),In("planDot").hidden=De.every(g=>li(n,g)==="adaptive"),i()}function l(){n.venue=Nc[(Nc.indexOf(n.venue??"sunset")+1)%Nc.length],a(),e()}function c(){const d=structuredClone(n),g=d.tactics={left:li(n,"left"),right:li(n,"right")},_=E=>`<h3 class="planTitle"><img src="${fi(n[E].kind,n[E].profile)}" alt="">${mr(E)} · ${Ge(n[E].kind)}<small>${n[E].mass} kg</small></h3>${ud(E,g[E])}`;t("对战战术",'<p class="notes">亲自上场时，你控制左方，右方按选定战术行动。均势试算以自动对决为准。</p>'+De.map(_).join("")+(ie(n.right.kind)?'<p class="notes">把右方换成猛兽，即可试算双方实力接近时的体重。</p>':`<button id="balance" class="ghost">${ge("scale")}寻找均势体重</button><p id="estimate" class="notes">固定左方体重和双方战术，通过多场模拟试算右方体重。</p>`)+'<button class="primary" id="savePlan">应用战术</button>');let f=0;const h=()=>{f++,d.right.mass=n.right.mass,In("balance")&&(Bi("balance").disabled=!1,In("estimate").textContent="战术已调整，可重新试算。",In("savePlan").textContent="应用战术")};dd((E,x)=>{g[E]=x,h()}),In("balance")&&(Bi("balance").onclick=async()=>{const E=++f,x=In("estimate"),M=()=>f===E&&ha().open&&x===In("estimate");Bi("balance").disabled=!0,x.textContent="正在模拟对决…";const v=await T0(d,M,S=>{M()&&(x.textContent="正在模拟对决… "+S+"%")});if(!v||!M())return;const{kg:y,wins:A,draws:C,rate:T}=v;d.right.mass=y,x.textContent=`右方 ${y} kg，另测 120 场，左胜 ${A}、右胜 ${120-A-C}、平局 ${C}。${Math.abs(T-.5)>.15?"在可选范围内仍有明显差距。":"仅供游戏内比较。"}`,In("savePlan").textContent="应用战术和体重"}),Bi("savePlan").onclick=()=>{n.tactics=g,n.right.mass=n.right.profile.weight=d.right.mass,ha().close(),a(),e()}}function p(){t("三关挑战赛",'<p class="notes">选择一条路线，用固定阵容连续闯三关。战胜对手即可解锁下一关，失利后可换战术重试。</p>'+Ca.map((d,g)=>`<button class="series" data-league="${g}"><img src="${fi(d.hero,{...n.left.profile,appearance:Aa("left")})}" alt=""><span><strong>${d.name}</strong><small>${Ge(d.hero)}出战 · ${r[g]===3?"已通关":r[g]+" / 3"}</small></span><span class="rivals">${d.stages.map(([_],f)=>`<img class="${f<r[g]?"won":""}" src="${fi(_)}" alt="${Ge(_)}">`).join("")}</span>${ge("chevron-right")}</button>`).join("")+'<p class="notes">闯关进度保留在本次会话中，自由对决的配置会保留。</p>'),ha().querySelectorAll(".series").forEach(d=>d.onclick=()=>{const g=Number(d.dataset.league);m({league:g,stage:Math.min(r[g],2),tactic:li(n,"left")})})}function m(d,g=!1){const{league:_,stage:f,tactic:h}=d,E=Ca[_],x=hd(d,gp());x.left.kind==="human"&&(x.left.profile.appearance=Aa("left"));const M=v=>`<span><img src="${fi(x[v].kind,x[v].profile)}" alt=""><b>${Ge(x[v].kind)}</b><small>${x[v].mass} kg</small></span>`;t(E.name,`${g?'<p class="challengeInvite">好友邀你闯三关 · 从第一关开始</p>':""}<div class="planSet stages">${E.stages.map((v,y)=>`<button data-stage="${y}" aria-pressed="${y===f}" ${y>r[_]?"disabled":""}>${y<r[_]?"✓ ":""}第 ${y+1} 关</button>`).join("")}</div>
      <div class="duelCard">${M("left")}<b>VS</b>${M("right")}</div>
      <p class="arenaName">${Cs[x.venue].name} · 对手战术「${Zn[x.tactics.right].name}」</p>
      <h3 class="planTitle">自动对决战术</h3>${ud("left",h)}
      <div class="trialActions"><button class="primary" id="trialPlay">${ge("gamepad-2")}亲自上场</button><button class="ghost" id="trialStart">自动挑战</button></div>
      <div class="trialLinks"><button id="backSeries">返回挑战列表</button>${_p(_)}</div>`),xp(_),dd((v,y)=>d.tactic=y),ha().querySelectorAll("[data-stage]").forEach(v=>v.onclick=()=>m({...d,stage:Number(v.dataset.stage)})),Bi("backSeries").onclick=p;for(const v of["trialPlay","trialStart"])Bi(v).onclick=()=>{o={...d};const y=hd(d,x.seed);v==="trialPlay"&&(y.live=!0),s(y)}}function u(d){if(!o)return;const{league:g,stage:_}=o,f=d.winner==="left";return f&&(r[g]=Math.max(r[g],_+1),ze.put("wins",r)),{title:f?_===2?"挑战赛通关":"第 "+(_+1)+" 关获胜":d.winner==="draw"?"本关战平":"挑战未通过",next:f?_===2?"返回挑战列表":"挑战下一关":d.config.live?"再次备战":"调整战术再战",action:()=>{f&&_===2?p():m({...o,stage:f?_+1:_})}}}return Bi("venue").onclick=l,Bi("challenge").onclick=p,Bi("strategy").onclick=c,a(),{finished:u,invitation:d=>m({league:d,stage:0,tactic:li(n,"left")},!0),clear:()=>{o=void 0},get entry(){return o}}}const Sl=n=>document.getElementById(n),pd=(n,t,e)=>Math.max(t,Math.min(e,n));function C0(n,t){const e=Sl("bout"),i=Sl("comment"),s=d=>Sl("impact-"+d),r=n.config.live===!0,o=Array.from(document.querySelectorAll("#bars>div")),a=t?"挑战赛 · 第 "+(t.stage+1)+" 关":Cs[n.config.venue??"sunset"].name;e.textContent=a;for(const d of De)s(d).hidden=!0;const l=n.events.find(d=>d.kind==="finish");let c="";const p=n.events.flatMap(d=>{const g=d.kind==="hit"?d.from:ln(d.from),_=n.frames[Math.min(n.frames.length-1,Math.round(d.t*60))][g],f=["kick","punch","pounce","swipe","charge"].includes(_.action);return(d.kind==="hit"||d.kind==="block"||d.kind==="dodge")&&f?[{t:d.t-.24,side:g}]:[]});function m(d,g){if(r&&!l){const _=n.frames.at(-1),f=De.find(E=>_.live?.[E].attack?.phase==="windup"),h=f?_.live?.[f].attack?.name+f:"";f&&h!==c&&me.play("swish",_.live?.[f].attack?.heavy?.83:1.4,.76,f==="left"?-.27:.27),c=h}for(const _ of p)_.t>d&&_.t<=g&&me.play("swish",1.22-Math.min(.47,n.config[_.side].mass/540),.65,_.side==="left"?-.26:.26);for(const _ of n.events)if(_.t>d&&_.t<=g){if(_.kind==="hit"||_.kind==="block"){const f=_.kind==="block"?ln(_.from):_.from,h=n.config[f],E=ie(h.kind)?1.11:Math.max(.71,1.22-Math.sqrt(h.mass)/44),x=_.kind==="block"?"guard":_.damage>29?"slam":"punch";me.play(x,E,_.kind==="block"?.6:Math.min(1.12,.57+_.damage/57),f==="left"?.28:-.28),(_.counter||_.damage>31)&&me.play("impact",E*.8,.47)}_.kind==="perfect"&&me.play("bell",2.1,.67),_.kind==="special"&&me.play("roar",1.54,.59),_.kind==="break"&&me.play("guard",.69,1.12),_.kind==="fire"&&me.play("roar",1.52,.55),_.kind==="fall"&&me.play("cheer",1,.82),_.kind==="dodge"&&me.play("swish",1.44,.85)}for(const _ of n.events)_.kind==="fall"&&_.t+.4>d&&_.t+.4<=g&&me.play("slam",.74,.79)}function u(d,g,_,f){const h=r?g.left.hp<=0||g.right.hp<=0:!!l&&d>l.t-.04&&n.winner!=="draw",E=d<1.16&&(!r||_);e.hidden=!(E||h),e.hidden||(e.dataset.ending=String(h),e.textContent=h?"决胜一击":_?"对战回放":a);const x=n.events.filter(v=>v.t<=d&&d-v.t<1.15).at(-1),M=E?(r?"亲自上场":Zn[li(n.config,"left")].name)+"  VS  "+Zn[li(n.config,"right")].name:x?.text??"";(!r||_)&&i.textContent!==M&&(i.textContent=M);for(let v=0;v<2;v++){const y=De[v],A=s(y);let C;for(let U=n.events.length-1;U>=0;U--){const D=n.events[U];if(d-D.t>.71)break;if(!(D.t>d||!["hit","block","dodge","perfect","break"].includes(D.kind))&&(D.kind==="hit"?ln(D.from):D.from)===y){C=D;break}}if(o[v].classList.toggle("tired",g[y].stamina<22),o[v].classList.toggle("hurt",!!C&&C.damage>0&&d-C.t<.24),A.hidden=!C,!C)continue;const[T,S]=f(y),b=(d-C.t)/.71,R=C.kind==="perfect"?"perfect":C.kind==="break"?"break":C.kind==="dodge"?"evade":C.kind==="block"?"block":C.counter?"counter":C.damage>26?"critical":"hit";A.dataset.type=R;const P=R==="perfect"?"精准！":R==="break"?"破防！":R==="evade"?"闪避":(R==="block"?"格挡 ":R==="counter"?"反击 ":R==="critical"?"重击 ":"")+"−"+C.damage;A.textContent!==P&&(A.textContent=P),A.style.left=pd(T,56,innerWidth-56)+"px",A.style.top=pd(S-8-30*b,innerHeight<490?81:113,innerHeight*.7)+"px",A.style.opacity=String(Math.min(1,3.6*(1-b))),A.style.transform="translate(-50%,-100%) scale("+(1+.21*Math.sin(Math.min(1,b*3)*Math.PI))+")"}}return{draw:u,play:m}}const Mp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const vp=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=vp(s);i.appendChild(r)}),i},P0=(n,t={})=>{const i={...Mp,...t};return vp(["svg",i,n])};const D0=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),L0=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",I0=n=>n.flatMap(L0).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),U0=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),md=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=U0(s),o=e[r];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=D0(n),l={...Mp,"data-lucide":s,...i,...a},c=I0(["lucide",`lucide-${s}`,a,i]);c&&Object.assign(l,{class:c});const p=P0(o,l);return n.parentNode?.replaceChild(p,n)};const N0=[["path",{d:"m9 18 6-6-6-6"}]];const gd=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const k0=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const F0=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];const O0=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];const B0=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];const _d=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const z0=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const H0=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const V0=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];const G0=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];const W0=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const xd=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];const X0=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const $0=[["path",{d:"M5 12h14"}]];const q0=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Y0=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const j0=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Md=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];const Z0=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const K0=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const J0=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const vd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Q0=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]];const tm=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const em=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const nm=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const im=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const sm=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const rm=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];const om=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];const am=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];const cm=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];const lm=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const yd=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const hm=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];const um=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const dm=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(r=>md(r,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const r=i.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(o=>md(o,{nameAttr:"icon-name",icons:n,attrs:e})))}};const Su="180",_o={ROTATE:0,DOLLY:1,PAN:2},po={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fm=0,bd=1,pm=2,Eu=1,mm=2,Yi=3,ks=0,An=1,hi=2,Ds=0,vr=1,Pa=2,Sd=3,Ed=4,gm=5,ur=100,_m=101,xm=102,Mm=103,vm=104,ym=200,bm=201,Sm=202,Em=203,yh=204,bh=205,wm=206,Tm=207,Am=208,Rm=209,Cm=210,Pm=211,Dm=212,Lm=213,Im=214,Sh=0,Eh=1,wh=2,Ao=3,Th=4,Ah=5,Rh=6,Ch=7,wu=0,Um=1,Nm=2,Ls=0,km=1,Fm=2,Om=3,Bm=4,zm=5,Hm=6,Vm=7,yp=300,Ro=301,Co=302,Ph=303,Dh=304,pl=306,Lh=1e3,_r=1001,Ih=1002,Mn=1003,Gm=1004,ua=1005,pi=1006,El=1007,xr=1008,ki=1009,bp=1010,Sp=1011,Da=1012,Tu=1013,Er=1014,Ui=1015,za=1016,Au=1017,Ru=1018,La=1020,Ep=35902,wp=35899,Tp=1021,Ap=1022,mi=1023,Ia=1026,Ua=1027,Cu=1028,Pu=1029,Rp=1030,Du=1031,Lu=1033,kc=33776,Fc=33777,Oc=33778,Bc=33779,Uh=35840,Nh=35841,kh=35842,Fh=35843,Oh=36196,Bh=37492,zh=37496,Hh=37808,Vh=37809,Gh=37810,Wh=37811,Xh=37812,$h=37813,qh=37814,Yh=37815,jh=37816,Zh=37817,Kh=37818,Jh=37819,Qh=37820,tu=37821,eu=36492,nu=36494,iu=36495,su=36283,ru=36284,ou=36285,au=36286,Wm=3200,Xm=3201,Cp=0,$m=1,Ts="",_n="srgb",Po="srgb-linear",jc="linear",de="srgb",Or=7680,wd=519,qm=512,Ym=513,jm=514,Pp=515,Zm=516,Km=517,Jm=518,Qm=519,cu=35044,Zc=35048,Td="300 es",Ni=2e3,Kc=2001;class Ar{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ad=1234567;const ga=Math.PI/180,Na=180/Math.PI;function es(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Iu(n,t){return(n%t+t)%t}function t1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function e1(n,t,e){return n!==t?(e-n)/(t-n):0}function _a(n,t,e){return(1-e)*n+e*t}function n1(n,t,e,i){return _a(n,t,1-Math.exp(-e*i))}function i1(n,t=1){return t-Math.abs(Iu(n,t*2)-t)}function s1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function r1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function o1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function a1(n,t){return n+Math.random()*(t-n)}function c1(n){return n*(.5-Math.random())}function l1(n){n!==void 0&&(Ad=n);let t=Ad+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function h1(n){return n*ga}function u1(n){return n*Na}function d1(n){return(n&n-1)===0&&n!==0}function f1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function p1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function m1(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),p=o((t+i)/2),m=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*p,l*m,l*u,a*c);break;case"YZY":n.set(l*u,a*p,l*m,a*c);break;case"ZXZ":n.set(l*m,l*u,a*p,a*c);break;case"XZX":n.set(a*p,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*p,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*p,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ae={DEG2RAD:ga,RAD2DEG:Na,generateUUID:es,clamp:te,euclideanModulo:Iu,mapLinear:t1,inverseLerp:e1,lerp:_a,damp:n1,pingpong:i1,smoothstep:s1,smootherstep:r1,randInt:o1,randFloat:a1,randFloatSpread:c1,seededRandom:l1,degToRad:h1,radToDeg:u1,isPowerOfTwo:d1,ceilPowerOfTwo:f1,floorPowerOfTwo:p1,setQuaternionFromProperEuler:m1,normalize:le,denormalize:ui};class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],p=i[s+2],m=i[s+3];const u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=p,t[e+3]=m;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(m!==_||l!==u||c!==d||p!==g){let f=1-a;const h=l*u+c*d+p*g+m*_,E=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const v=Math.sqrt(x),y=Math.atan2(v,h*E);f=Math.sin(f*y)/v,a=Math.sin(a*y)/v}const M=a*E;if(l=l*f+u*M,c=c*f+d*M,p=p*f+g*M,m=m*f+_*M,f===1-a){const v=1/Math.sqrt(l*l+c*c+p*p+m*m);l*=v,c*=v,p*=v,m*=v}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],p=i[s+3],m=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+p*m+l*d-c*u,t[e+1]=l*g+p*u+c*m-a*d,t[e+2]=c*g+p*d+a*u-l*m,t[e+3]=p*g-a*m-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),p=a(s/2),m=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*p*m+c*d*g,this._y=c*d*m-u*p*g,this._z=c*p*g+u*d*m,this._w=c*p*m-u*d*g;break;case"YXZ":this._x=u*p*m+c*d*g,this._y=c*d*m-u*p*g,this._z=c*p*g-u*d*m,this._w=c*p*m+u*d*g;break;case"ZXY":this._x=u*p*m-c*d*g,this._y=c*d*m+u*p*g,this._z=c*p*g+u*d*m,this._w=c*p*m-u*d*g;break;case"ZYX":this._x=u*p*m-c*d*g,this._y=c*d*m+u*p*g,this._z=c*p*g-u*d*m,this._w=c*p*m+u*d*g;break;case"YZX":this._x=u*p*m+c*d*g,this._y=c*d*m+u*p*g,this._z=c*p*g-u*d*m,this._w=c*p*m-u*d*g;break;case"XZY":this._x=u*p*m-c*d*g,this._y=c*d*m-u*p*g,this._z=c*p*g+u*d*m,this._w=c*p*m+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],p=e[6],m=e[10],u=i+a+m;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(p-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>m){const d=2*Math.sqrt(1+i-a-m);this._w=(p-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>m){const d=2*Math.sqrt(1+a-i-m);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+p)/d}else{const d=2*Math.sqrt(1+m-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-i*c,this._z=r*p+o*c+i*l-s*a,this._w=o*p-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),p=Math.atan2(c,a),m=Math.sin((1-e)*p)/c,u=Math.sin(e*p)/c;return this._w=o*m+this._w*u,this._x=i*m+this._x*u,this._y=s*m+this._y*u,this._z=r*m+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(t=0,e=0,i=0){nt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),p=2*(a*e-r*s),m=2*(r*i-o*e);return this.x=e+l*c+o*m-a*p,this.y=i+l*p+a*c-r*m,this.z=s+l*m+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wl=new nt,Rd=new wr;class jt{constructor(t,e,i,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=l,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],p=i[4],m=i[7],u=i[2],d=i[5],g=i[8],_=s[0],f=s[3],h=s[6],E=s[1],x=s[4],M=s[7],v=s[2],y=s[5],A=s[8];return r[0]=o*_+a*E+l*v,r[3]=o*f+a*x+l*y,r[6]=o*h+a*M+l*A,r[1]=c*_+p*E+m*v,r[4]=c*f+p*x+m*y,r[7]=c*h+p*M+m*A,r[2]=u*_+d*E+g*v,r[5]=u*f+d*x+g*y,r[8]=u*h+d*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*r*p+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],m=p*o-a*c,u=a*l-p*r,d=c*r-o*l,g=e*m+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=m*_,t[1]=(s*c-p*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(p*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Tl=new jt;function Dp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function g1(){const n=Jc("canvas");return n.style.display="block",n}const Cd={};function ka(n){n in Cd||(Cd[n]=!0,console.warn(n))}function _1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Pd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x1(){const n={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?jc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ka("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ka("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Po]:{primaries:t,whitePoint:i,transfer:jc,toXYZ:Pd,fromXYZ:Dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Pd,fromXYZ:Dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const ae=x1();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Br;class M1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Br===void 0&&(Br=Jc("canvas")),Br.width=t.width,Br.height=t.height;const s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let v1=0;class Uu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?M1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let y1=0;const Rl=new nt;class je extends Ar{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,i=_r,s=_r,r=pi,o=xr,a=mi,l=ki,c=je.DEFAULT_ANISOTROPY,p=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=es(),this.name="",this.source=new Uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lh:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case Ih:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lh:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case Ih:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=yp;je.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],p=l[4],m=l[8],u=l[1],d=l[5],g=l[9],_=l[2],f=l[6],h=l[10];if(Math.abs(p-u)<.01&&Math.abs(m-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(p+u)<.1&&Math.abs(m+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(d+1)/2,v=(h+1)/2,y=(p+u)/4,A=(m+_)/4,C=(g+f)/4;return x>M&&x>v?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=y/i,r=A/i):M>v?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=C/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=A/r,s=C/r),this.set(i,s,r,e),this}let E=Math.sqrt((f-g)*(f-g)+(m-_)*(m-_)+(u-p)*(u-p));return Math.abs(E)<.001&&(E=1),this.x=(f-g)/E,this.y=(m-_)/E,this.z=(u-p)/E,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class b1 extends Ar{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tr extends b1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Lp extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class S1 extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),Ka.subVectors(this.max,Vo),zr.subVectors(t.a,Vo),Hr.subVectors(t.b,Vo),Vr.subVectors(t.c,Vo),os.subVectors(Hr,zr),as.subVectors(Vr,Hr),Gs.subVectors(zr,Vr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Gs.z,Gs.y,os.z,0,-os.x,as.z,0,-as.x,Gs.z,0,-Gs.x,-os.y,os.x,0,-as.y,as.x,0,-Gs.y,Gs.x,0];return!Cl(e,zr,Hr,Vr,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Cl(e,zr,Hr,Vr,Ka))?!1:(Ja.crossVectors(os,as),e=[Ja.x,Ja.y,Ja.z],Cl(e,zr,Hr,Vr,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const zi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Qn=new nt,Za=new zs,zr=new nt,Hr=new nt,Vr=new nt,os=new nt,as=new nt,Gs=new nt,Vo=new nt,Ka=new nt,Ja=new nt,Ws=new nt;function Cl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ws.fromArray(n,r);const a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),p=i.dot(Ws);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}const E1=new zs,Go=new nt,Pl=new nt;class ko{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):E1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);const e=Go.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(Pl)),this.expandByPoint(Go.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Hi=new nt,Dl=new nt,Qa=new nt,cs=new nt,Ll=new nt,tc=new nt,Il=new nt;class Nu{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dl.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(Dl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=cs.dot(this.direction),l=-cs.dot(Qa),c=cs.lengthSq(),p=Math.abs(1-o*o);let m,u,d,g;if(p>0)if(m=o*l-a,u=o*a-l,g=r*p,m>=0)if(u>=-g)if(u<=g){const _=1/p;m*=_,u*=_,d=m*(m+o*u+2*a)+u*(o*m+u+2*l)+c}else u=r,m=Math.max(0,-(o*u+a)),d=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(o*u+a)),d=-m*m+u*(u+2*l)+c;else u<=-g?(m=Math.max(0,-(-o*r+a)),u=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+u*(u+2*l)+c):u<=g?(m=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(m=Math.max(0,-(o*r+a)),u=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+u*(u+2*l)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+a)),d=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Dl).addScaledVector(Qa,u),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),p>=0?(r=(t.min.y-u.y)*p,o=(t.max.y-u.y)*p):(r=(t.max.y-u.y)*p,o=(t.min.y-u.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(a=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){Ll.subVectors(e,t),tc.subVectors(i,t),Il.crossVectors(Ll,tc);let o=this.direction.dot(Il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,t);const l=a*this.direction.dot(tc.crossVectors(cs,tc));if(l<0)return null;const c=a*this.direction.dot(Ll.cross(cs));if(c<0||l+c>o)return null;const p=-a*cs.dot(Il);return p<0?null:this.at(p/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,i,s,r,o,a,l,c,p,m,u,d,g,_,f){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,p,m,u,d,g,_,f)}set(t,e,i,s,r,o,a,l,c,p,m,u,d,g,_,f){const h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=p,h[10]=m,h[14]=u,h[3]=d,h[7]=g,h[11]=_,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){const u=o*p,d=o*m,g=a*p,_=a*m;e[0]=l*p,e[4]=-l*m,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*p,d=l*m,g=c*p,_=c*m;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*m,e[5]=o*p,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*p,d=l*m,g=c*p,_=c*m;e[0]=u-_*a,e[4]=-o*m,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*p,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*p,d=o*m,g=a*p,_=a*m;e[0]=l*p,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*m,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*p,e[4]=_-u*m,e[8]=g*m+d,e[1]=m,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=d*m+g,e[10]=u-_*m}else if(t.order==="XZY"){const u=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*p,e[4]=-m,e[8]=c*p,e[1]=u*m+_,e[5]=o*p,e[9]=d*m-g,e[2]=g*m-d,e[6]=a*p,e[10]=_*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(w1,t,T1)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ls.crossVectors(i,Pn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ls.crossVectors(i,Pn)),ls.normalize(),ec.crossVectors(Pn,ls),s[0]=ls.x,s[4]=ec.x,s[8]=Pn.x,s[1]=ls.y,s[5]=ec.y,s[9]=Pn.y,s[2]=ls.z,s[6]=ec.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],p=i[1],m=i[5],u=i[9],d=i[13],g=i[2],_=i[6],f=i[10],h=i[14],E=i[3],x=i[7],M=i[11],v=i[15],y=s[0],A=s[4],C=s[8],T=s[12],S=s[1],b=s[5],R=s[9],P=s[13],U=s[2],D=s[6],O=s[10],z=s[14],N=s[3],V=s[7],j=s[11],Q=s[15];return r[0]=o*y+a*S+l*U+c*N,r[4]=o*A+a*b+l*D+c*V,r[8]=o*C+a*R+l*O+c*j,r[12]=o*T+a*P+l*z+c*Q,r[1]=p*y+m*S+u*U+d*N,r[5]=p*A+m*b+u*D+d*V,r[9]=p*C+m*R+u*O+d*j,r[13]=p*T+m*P+u*z+d*Q,r[2]=g*y+_*S+f*U+h*N,r[6]=g*A+_*b+f*D+h*V,r[10]=g*C+_*R+f*O+h*j,r[14]=g*T+_*P+f*z+h*Q,r[3]=E*y+x*S+M*U+v*N,r[7]=E*A+x*b+M*D+v*V,r[11]=E*C+x*R+M*O+v*j,r[15]=E*T+x*P+M*z+v*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],p=t[2],m=t[6],u=t[10],d=t[14],g=t[3],_=t[7],f=t[11],h=t[15];return g*(+r*l*m-s*c*m-r*a*u+i*c*u+s*a*d-i*l*d)+_*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*p-r*l*p)+f*(+e*c*m-e*a*d-r*o*m+i*o*d+r*a*p-i*c*p)+h*(-s*a*p-e*l*m+e*a*u+s*o*m-i*o*u+i*l*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],m=t[9],u=t[10],d=t[11],g=t[12],_=t[13],f=t[14],h=t[15],E=m*f*c-_*u*c+_*l*d-a*f*d-m*l*h+a*u*h,x=g*u*c-p*f*c-g*l*d+o*f*d+p*l*h-o*u*h,M=p*_*c-g*m*c+g*a*d-o*_*d-p*a*h+o*m*h,v=g*m*l-p*_*l-g*a*u+o*_*u+p*a*f-o*m*f,y=e*E+i*x+s*M+r*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/y;return t[0]=E*A,t[1]=(_*u*r-m*f*r-_*s*d+i*f*d+m*s*h-i*u*h)*A,t[2]=(a*f*r-_*l*r+_*s*c-i*f*c-a*s*h+i*l*h)*A,t[3]=(m*l*r-a*u*r-m*s*c+i*u*c+a*s*d-i*l*d)*A,t[4]=x*A,t[5]=(p*f*r-g*u*r+g*s*d-e*f*d-p*s*h+e*u*h)*A,t[6]=(g*l*r-o*f*r-g*s*c+e*f*c+o*s*h-e*l*h)*A,t[7]=(o*u*r-p*l*r+p*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=M*A,t[9]=(g*m*r-p*_*r-g*i*d+e*_*d+p*i*h-e*m*h)*A,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*h+e*a*h)*A,t[11]=(p*a*r-o*m*r-p*i*c+e*m*c+o*i*d-e*a*d)*A,t[12]=v*A,t[13]=(p*_*s-g*m*s+g*i*u-e*_*u-p*i*f+e*m*f)*A,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*f-e*a*f)*A,t[15]=(o*m*s-p*a*s+p*i*l-e*m*l-o*i*u+e*a*u)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,p=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+i,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,p=o+o,m=a+a,u=r*c,d=r*p,g=r*m,_=o*p,f=o*m,h=a*m,E=l*c,x=l*p,M=l*m,v=i.x,y=i.y,A=i.z;return s[0]=(1-(_+h))*v,s[1]=(d+M)*v,s[2]=(g-x)*v,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(u+h))*y,s[6]=(f+E)*y,s[7]=0,s[8]=(g+x)*A,s[9]=(f-E)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Gr.set(s[0],s[1],s[2]).length();const o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);const c=1/r,p=1/o,m=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=p,ti.elements[5]*=p,ti.elements[6]*=p,ti.elements[8]*=m,ti.elements[9]*=m,ti.elements[10]*=m,e.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ni,l=!1){const c=this.elements,p=2*r/(e-t),m=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Ni)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Kc)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ni,l=!1){const c=this.elements,p=2/(e-t),m=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Ni)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Kc)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Gr=new nt,ti=new Me,w1=new nt(0,0,0),T1=new nt(1,1,1),ls=new nt,ec=new nt,Pn=new nt,Ld=new Me,Id=new wr;class Fi{constructor(t=0,e=0,i=0,s=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],m=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Ip{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let A1=0;const Ud=new nt,Wr=new wr,Vi=new Me,nc=new nt,Wo=new nt,R1=new nt,C1=new wr,Nd=new nt(1,0,0),kd=new nt(0,1,0),Fd=new nt(0,0,1),Od={type:"added"},P1={type:"removed"},Xr={type:"childadded",child:null},Ul={type:"childremoved",child:null};class Fe extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new nt,e=new Fi,i=new wr,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new jt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ip,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(kd,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(kd,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?nc.copy(t):nc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Wo,nc,this.up):Vi.lookAt(nc,Wo,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Vi),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(P1),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,R1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,C1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){const m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),p=o(t.images),m=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const p=a[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new nt(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new nt,Gi=new nt,Nl=new nt,Wi=new nt,$r=new nt,qr=new nt,Bd=new nt,kl=new nt,Fl=new nt,Ol=new nt,Bl=new ke,zl=new ke,Hl=new ke;class qn{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Gi.subVectors(i,e),Nl.subVectors(t,e);const o=ei.dot(ei),a=ei.dot(Gi),l=ei.dot(Nl),c=Gi.dot(Gi),p=Gi.dot(Nl),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;const u=1/m,d=(c*l-a*p)*u,g=(o*p-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Bl.setScalar(0),zl.setScalar(0),Hl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,i),Hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(zl,r.y),o.addScaledVector(Hl,r.z),o}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Gi.subVectors(t,e),ei.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ei.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;$r.subVectors(s,i),qr.subVectors(r,i),kl.subVectors(t,i);const l=$r.dot(kl),c=qr.dot(kl);if(l<=0&&c<=0)return e.copy(i);Fl.subVectors(t,s);const p=$r.dot(Fl),m=qr.dot(Fl);if(p>=0&&m<=p)return e.copy(s);const u=l*m-p*c;if(u<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector($r,o);Ol.subVectors(t,r);const d=$r.dot(Ol),g=qr.dot(Ol);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(qr,a);const f=p*g-d*m;if(f<=0&&m-p>=0&&d-g>=0)return Bd.subVectors(r,s),a=(m-p)/(m-p+(d-g)),e.copy(s).addScaledVector(Bd,a);const h=1/(f+_+u);return o=_*h,a=u*h,e.copy(i).addScaledVector($r,o).addScaledVector(qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Vl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Iu(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Vl(o,r,t+1/3),this.g=Vl(o,r,t),this.b=Vl(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const i=Up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ae.workingToColorSpace(rn.copy(this),t),Math.round(te(rn.r*255,0,255))*65536+Math.round(te(rn.g*255,0,255))*256+Math.round(te(rn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(rn.copy(this),e);const i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const p=(a+o)/2;if(a===o)l=0,c=0;else{const m=o-a;switch(c=p<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=_n){ae.workingToColorSpace(rn.copy(this),t);const e=rn.r,i=rn.g,s=rn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(ic);const i=_a(hs.h,ic.h,e),s=_a(hs.s,ic.s,e),r=_a(hs.l,ic.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Xt;Xt.NAMES=Up;let D1=0;class Rr extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=es(),this.name="",this.type="Material",this.blending=vr,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=bh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(i.blending=this.blending),this.side!==ks&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yh&&(i.blendSrc=this.blendSrc),this.blendDst!==bh&&(i.blendDst=this.blendDst),this.blendEquation!==ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ao&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Cr extends Rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new nt,sc=new Gt;let L1=0;class hn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sc.fromBufferAttribute(this,e),sc.applyMatrix3(t),this.setXY(e,sc.x,sc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cu&&(t.usage=this.usage),t}}class Np extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class kp extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class nn extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let I1=0;const Vn=new Me,Gl=new Fe,Yr=new nt,Dn=new zs,Xo=new zs,Je=new nt;class vn extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dp(t)?kp:Np)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,i){return Vn.makeTranslation(t,e,i),this.applyMatrix4(Vn),this}scale(t,e,i){return Vn.makeScale(t,e,i),this.applyMatrix4(Vn),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nn(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ko);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Dn.min,Xo.min),Dn.expandByPoint(Je),Je.addVectors(Dn.max,Xo.max),Dn.expandByPoint(Je)):(Dn.expandByPoint(Xo.min),Dn.expandByPoint(Xo.max))}Dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Je.fromBufferAttribute(a,c),l&&(Yr.fromBufferAttribute(t,c),Je.add(Yr)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new nt,l[C]=new nt;const c=new nt,p=new nt,m=new nt,u=new Gt,d=new Gt,g=new Gt,_=new nt,f=new nt;function h(C,T,S){c.fromBufferAttribute(i,C),p.fromBufferAttribute(i,T),m.fromBufferAttribute(i,S),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),p.sub(c),m.sub(c),d.sub(u),g.sub(u);const b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(_.copy(p).multiplyScalar(g.y).addScaledVector(m,-d.y).multiplyScalar(b),f.copy(m).multiplyScalar(d.x).addScaledVector(p,-g.x).multiplyScalar(b),a[C].add(_),a[T].add(_),a[S].add(_),l[C].add(f),l[T].add(f),l[S].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,T=E.length;C<T;++C){const S=E[C],b=S.start,R=S.count;for(let P=b,U=b+R;P<U;P+=3)h(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const x=new nt,M=new nt,v=new nt,y=new nt;function A(C){v.fromBufferAttribute(s,C),y.copy(v);const T=a[C];x.copy(T),x.sub(v.multiplyScalar(v.dot(T))).normalize(),M.crossVectors(y,T);const b=M.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,b)}for(let C=0,T=E.length;C<T;++C){const S=E[C],b=S.start,R=S.count;for(let P=b,U=b+R;P<U;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,c=new nt,p=new nt,m=new nt;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),_=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,f),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),a.add(p),l.add(p),c.add(p),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),i.setXYZ(u+0,p.x,p.y,p.z),i.setXYZ(u+1,p.x,p.y,p.z),i.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){const c=a.array,p=a.itemSize,m=a.normalized,u=new c.constructor(l.length*p);let d=0,g=0;for(let _=0,f=l.length;_<f;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*p;for(let h=0;h<p;h++)u[g++]=c[d++]}return new hn(u,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new vn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let p=0,m=c.length;p<m;p++){const u=c[p],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],p=[];for(let m=0,u=c.length;m<u;m++){const d=c[m];p.push(d.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const p=s[c];this.setAttribute(c,p.clone(e))}const r=t.morphAttributes;for(const c in r){const p=[],m=r[c];for(let u=0,d=m.length;u<d;u++)p.push(m[u].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,p=o.length;c<p;c++){const m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zd=new Me,Xs=new Nu,rc=new ko,Hd=new nt,oc=new nt,ac=new nt,cc=new nt,Wl=new nt,lc=new nt,Vd=new nt,hc=new nt;class We extends Fe{constructor(t=new vn,e=new Cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){lc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const p=a[l],m=r[l];p!==0&&(Wl.fromBufferAttribute(m,t),o?lc.addScaledVector(Wl,p):lc.addScaledVector(Wl.sub(e),p))}e.add(lc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(rc.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(rc,Hd)===null||Xs.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const f=u[g],h=o[f.materialIndex],E=Math.max(f.start,d.start),x=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let M=E,v=x;M<v;M+=3){const y=a.getX(M),A=a.getX(M+1),C=a.getX(M+2);s=uc(this,h,t,i,c,p,m,y,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let f=g,h=_;f<h;f+=3){const E=a.getX(f),x=a.getX(f+1),M=a.getX(f+2);s=uc(this,o,t,i,c,p,m,E,x,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const f=u[g],h=o[f.materialIndex],E=Math.max(f.start,d.start),x=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let M=E,v=x;M<v;M+=3){const y=M,A=M+1,C=M+2;s=uc(this,h,t,i,c,p,m,y,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let f=g,h=_;f<h;f+=3){const E=f,x=f+1,M=f+2;s=uc(this,o,t,i,c,p,m,E,x,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function U1(n,t,e,i,s,r,o,a){let l;if(t.side===An?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ks,a),l===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(hc);return c<e.near||c>e.far?null:{distance:c,point:hc.clone(),object:n}}function uc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,oc),n.getVertexPosition(l,ac),n.getVertexPosition(c,cc);const p=U1(n,t,e,i,oc,ac,cc,Vd);if(p){const m=new nt;qn.getBarycoord(Vd,oc,ac,cc,m),s&&(p.uv=qn.getInterpolatedAttribute(s,a,l,c,m,new Gt)),r&&(p.uv1=qn.getInterpolatedAttribute(r,a,l,c,m,new Gt)),o&&(p.normal=qn.getInterpolatedAttribute(o,a,l,c,m,new nt),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new nt,materialIndex:0};qn.getNormal(oc,ac,cc,u.normal),p.face=u,p.barycoord=m}return p}class Pr extends vn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],p=[],m=[];let u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(p,3)),this.setAttribute("uv",new nn(m,2));function g(_,f,h,E,x,M,v,y,A,C,T){const S=M/A,b=v/C,R=M/2,P=v/2,U=y/2,D=A+1,O=C+1;let z=0,N=0;const V=new nt;for(let j=0;j<O;j++){const Q=j*b-P;for(let Y=0;Y<D;Y++){const K=Y*S-R;V[_]=K*E,V[f]=Q*x,V[h]=U,c.push(V.x,V.y,V.z),V[_]=0,V[f]=0,V[h]=y>0?1:-1,p.push(V.x,V.y,V.z),m.push(Y/A),m.push(1-j/C),z+=1}}for(let j=0;j<C;j++)for(let Q=0;Q<A;Q++){const Y=u+Q+D*j,K=u+Q+D*(j+1),ut=u+(Q+1)+D*(j+1),ht=u+(Q+1)+D*j;l.push(Y,K,ht),l.push(K,ut,ht),N+=6}a.addGroup(d,N,T),d+=N,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Do(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=Do(n[e]);for(const s in i)t[s]=i[s]}return t}function N1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const k1={clone:Do,merge:pn};var F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fs extends Rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Do(t.uniforms),this.uniformsGroups=N1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Op extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new nt,Gd=new Gt,Wd=new Gt;class $n extends Op{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Gd,Wd),e.subVectors(Wd,Gd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ga*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const jr=-90,Zr=1;class B1 extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $n(jr,Zr,t,e);s.layers=this.layers,this.add(s);const r=new $n(jr,Zr,t,e);r.layers=this.layers,this.add(r);const o=new $n(jr,Zr,t,e);o.layers=this.layers,this.add(o);const a=new $n(jr,Zr,t,e);a.layers=this.layers,this.add(a);const l=new $n(jr,Zr,t,e);l.layers=this.layers,this.add(l);const c=new $n(jr,Zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,p]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,p),t.setRenderTarget(m,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bp extends je{constructor(t=[],e=Ro,i,s,r,o,a,l,c,p){super(t,e,i,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class z1 extends Tr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Bp(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new Fs({name:"CubemapFromEquirect",uniforms:Do(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ds});r.uniforms.tEquirect.value=e;const o=new We(s,r),a=e.minFilter;return e.minFilter===xr&&(e.minFilter=pi),new B1(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class gi extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const H1={type:"move"};class Xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,i),h=this._getHandJoint(c,_);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}const p=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=p.position.distanceTo(m.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Qc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new Qc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class V1 extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class G1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new nt;class tl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zp extends Rr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Kr;const $o=new nt,Jr=new nt,Qr=new nt,to=new Gt,qo=new Gt,Hp=new Me,dc=new nt,Yo=new nt,fc=new nt,Xd=new Gt,$l=new Gt,$d=new Gt;class lu extends Fe{constructor(t=new zp){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new vn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new G1(e,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new tl(i,3,0,!1)),Kr.setAttribute("uv",new tl(i,2,3,!1))}this.geometry=Kr,this.material=t,this.center=new Gt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),Hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Qr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;pc(dc.set(-.5,-.5,0),Qr,o,Jr,s,r),pc(Yo.set(.5,-.5,0),Qr,o,Jr,s,r),pc(fc.set(.5,.5,0),Qr,o,Jr,s,r),Xd.set(0,0),$l.set(1,0),$d.set(1,1);let a=t.ray.intersectTriangle(dc,Yo,fc,!1,$o);if(a===null&&(pc(Yo.set(-.5,.5,0),Qr,o,Jr,s,r),$l.set(0,1),a=t.ray.intersectTriangle(dc,fc,Yo,!1,$o),a===null))return;const l=t.ray.origin.distanceTo($o);l<t.near||l>t.far||e.push({distance:l,point:$o.clone(),uv:qn.getInterpolation($o,dc,Yo,fc,Xd,$l,$d,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pc(n,t,e,i,s,r){to.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qo.x=r*to.x-s*to.y,qo.y=s*to.x+r*to.y):qo.copy(to),n.copy(t),n.x+=qo.x,n.y+=qo.y,n.applyMatrix4(Hp)}class ku extends je{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Mn,p=Mn,m,u){super(null,o,a,l,c,p,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qd extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const eo=new Me,Yd=new Me,mc=[],jd=new zs,W1=new Me,jo=new We,Zo=new ko;class el extends We{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qd(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,W1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),jd.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(jd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ko),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),Zo.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),t.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),Yd.multiplyMatrices(i,eo),jo.matrixWorld=Yd,jo.raycast(t,mc);for(let o=0,a=mc.length;o<a;o++){const l=mc[o];l.instanceId=r,l.object=this,e.push(l)}mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ku(new Float32Array(s*this.count),s,this.count,Cu,Ui));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ql=new nt,X1=new nt,$1=new jt;class vs{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ql.subVectors(i,e).cross(X1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||$1.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $s=new ko,q1=new Gt(.5,.5),gc=new nt;class Fu{constructor(t=new vs,e=new vs,i=new vs,s=new vs,r=new vs,o=new vs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],p=r[4],m=r[5],u=r[6],d=r[7],g=r[8],_=r[9],f=r[10],h=r[11],E=r[12],x=r[13],M=r[14],v=r[15];if(s[0].setComponents(c-o,d-p,h-g,v-E).normalize(),s[1].setComponents(c+o,d+p,h+g,v+E).normalize(),s[2].setComponents(c+a,d+m,h+_,v+x).normalize(),s[3].setComponents(c-a,d-m,h-_,v-x).normalize(),i)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,d-u,h-f,v-M).normalize();else if(s[4].setComponents(c-l,d-u,h-f,v-M).normalize(),e===Ni)s[5].setComponents(c+l,d+u,h+f,v+M).normalize();else if(e===Kc)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);const e=q1.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vp extends Rr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zd=new Me,hu=new Nu,_c=new ko,xc=new nt;class Gp extends Fe{constructor(t=new vn,e=new Vp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;Zd.copy(s).invert(),hu.copy(t.ray).applyMatrix4(Zd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,_=d;g<_;g++){const f=c.getX(g);xc.fromBufferAttribute(m,f),Kd(xc,f,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let g=u,_=d;g<_;g++)xc.fromBufferAttribute(m,g),Kd(xc,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Kd(n,t,e,i,s,r,o){const a=hu.distanceSqToPoint(n);if(a<e){const l=new nt;hu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Y1 extends je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wp extends je{constructor(t,e,i=Er,s,r,o,a=Mn,l=Mn,c,p=Ia,m=1){if(p!==Ia&&p!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:m};super(u,s,r,o,a,l,p,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xp extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ml extends vn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new nt,p=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=e;m++,u+=3){const d=i+m/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),p.x=(o[u]/t+1)/2,p.y=(o[u+1]/t+1)/2,l.push(p.x,p.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(a,3)),this.setAttribute("uv",new nn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ha extends vn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,p=l+1,m=t/a,u=e/l,d=[],g=[],_=[],f=[];for(let h=0;h<p;h++){const E=h*u-o;for(let x=0;x<c;x++){const M=x*m-r;g.push(M,-E,0),_.push(0,0,1),f.push(x/a),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let E=0;E<a;E++){const x=E+c*h,M=E+c*(h+1),v=E+1+c*(h+1),y=E+1+c*h;d.push(x,M,y),d.push(M,v,y)}this.setIndex(d),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(_,3)),this.setAttribute("uv",new nn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ou extends vn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],p=[];let m=t;const u=(e-t)/s,d=new nt,g=new Gt;for(let _=0;_<=s;_++){for(let f=0;f<=i;f++){const h=r+f/i*o;d.x=m*Math.cos(h),d.y=m*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,p.push(g.x,g.y)}m+=u}for(let _=0;_<s;_++){const f=_*(i+1);for(let h=0;h<i;h++){const E=h+f,x=E,M=E+i+1,v=E+i+2,y=E+1;a.push(x,M,y),a.push(M,v,y)}}this.setIndex(a),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(c,3)),this.setAttribute("uv",new nn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class uu extends Rr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cp,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class j1 extends Rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Z1 extends Rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $p extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class K1 extends $p{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yl=new Me,Jd=new nt,Qd=new nt;class J1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fu,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qp extends Op{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Q1 extends J1{constructor(){super(new qp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tf extends $p{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Q1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tg extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ef{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class eg extends Ar{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function nf(n,t,e,i){const s=ng(i);switch(e){case Tp:return n*t;case Cu:return n*t/s.components*s.byteLength;case Pu:return n*t/s.components*s.byteLength;case Rp:return n*t*2/s.components*s.byteLength;case Du:return n*t*2/s.components*s.byteLength;case Ap:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case Lu:return n*t*4/s.components*s.byteLength;case kc:case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nh:case Fh:return Math.max(n,16)*Math.max(t,8)/4;case Uh:case kh:return Math.max(n,8)*Math.max(t,8)/2;case Oh:case Bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case eu:case nu:case iu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case su:case ru:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ou:case au:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(n){switch(n){case ki:case bp:return{byteLength:1,components:1};case Da:case Sp:case za:return{byteLength:2,components:1};case Au:case Ru:return{byteLength:2,components:4};case Er:case Tu:case Ui:return{byteLength:4,components:1};case Ep:case wp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Su);function Yp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ig(n){const t=new WeakMap;function e(a,l){const c=a.array,p=a.usage,m=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,p),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){const p=l.array,m=l.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,p);else{m.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<m.length;d++){const g=m[u],_=m[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,m[u]=_)}m.length=u+1;for(let d=0,g=m.length;d<g;d++){const _=m[d];n.bufferSubData(c,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cg=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,n_=`struct PhysicalMaterial {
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s2=`uniform sampler2D t2D;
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`#include <common>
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
}`,h2=`#if DEPTH_PACKING == 3200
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
}`,u2=`#define DISTANCE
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
}`,d2=`#define DISTANCE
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`uniform float scale;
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
}`,g2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,x2=`uniform vec3 diffuse;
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
}`,M2=`#define LAMBERT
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
}`,v2=`#define LAMBERT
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
}`,y2=`#define MATCAP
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
}`,b2=`#define MATCAP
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
}`,S2=`#define NORMAL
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
}`,E2=`#define NORMAL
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
}`,w2=`#define PHONG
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
}`,T2=`#define PHONG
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
}`,A2=`#define STANDARD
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
}`,R2=`#define STANDARD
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
}`,C2=`#define TOON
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
}`,P2=`#define TOON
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
}`,D2=`uniform float size;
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
}`,L2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,U2=`uniform vec3 color;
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
}`,N2=`uniform float rotation;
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
}`,k2=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:_g,bumpmap_pars_fragment:xg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:bg,color_fragment:Sg,color_pars_fragment:Eg,color_pars_vertex:wg,color_vertex:Tg,common:Ag,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Dg,emissivemap_fragment:Lg,emissivemap_pars_fragment:Ig,colorspace_fragment:Ug,colorspace_pars_fragment:Ng,envmap_fragment:kg,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Zg,envmap_vertex:zg,fog_vertex:Hg,fog_pars_vertex:Vg,fog_fragment:Gg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:$g,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:jg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:t_,lights_physical_fragment:e_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:c_,logdepthbuf_vertex:l_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:d_,map_particle_pars_fragment:f_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:__,morphnormal_vertex:x_,morphtarget_pars_vertex:M_,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:b_,normal_pars_fragment:S_,normal_pars_vertex:E_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:D_,packing:L_,premultiplied_alpha_fragment:I_,project_vertex:U_,dithering_fragment:N_,dithering_pars_fragment:k_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:H_,shadowmask_pars_fragment:V_,skinbase_vertex:G_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:$_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:j_,tonemapping_pars_fragment:Z_,transmission_fragment:K_,transmission_pars_fragment:J_,uv_pars_fragment:Q_,uv_pars_vertex:t2,uv_vertex:e2,worldpos_vertex:n2,background_vert:i2,background_frag:s2,backgroundCube_vert:r2,backgroundCube_frag:o2,cube_vert:a2,cube_frag:c2,depth_vert:l2,depth_frag:h2,distanceRGBA_vert:u2,distanceRGBA_frag:d2,equirect_vert:f2,equirect_frag:p2,linedashed_vert:m2,linedashed_frag:g2,meshbasic_vert:_2,meshbasic_frag:x2,meshlambert_vert:M2,meshlambert_frag:v2,meshmatcap_vert:y2,meshmatcap_frag:b2,meshnormal_vert:S2,meshnormal_frag:E2,meshphong_vert:w2,meshphong_frag:T2,meshphysical_vert:A2,meshphysical_frag:R2,meshtoon_vert:C2,meshtoon_frag:P2,points_vert:D2,points_frag:L2,shadow_vert:I2,shadow_frag:U2,sprite_vert:N2,sprite_frag:k2},Tt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Li={basic:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:pn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:pn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:pn([Tt.points,Tt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:pn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:pn([Tt.common,Tt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:pn([Tt.sprite,Tt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:pn([Tt.common,Tt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:pn([Tt.lights,Tt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Li.physical={uniforms:pn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Mc={r:0,b:0,g:0},qs=new Fi,F2=new Me;function O2(n,t,e,i,s,r,o){const a=new Xt(0);let l=r===!0?0:1,c,p,m=null,u=0,d=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=g(x);v===null?h(a,l):v&&v.isColor&&(h(v,1),M=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(x,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===pl)?(p===void 0&&(p=new We(new Pr(1,1,1),new Fs({name:"BackgroundCubeMaterial",uniforms:Do(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(y,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),qs.copy(M.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),p.material.uniforms.envMap.value=v,p.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(F2.makeRotationFromEuler(qs)),p.material.toneMapped=ae.getTransfer(v.colorSpace)!==de,(m!==v||u!==v.version||d!==n.toneMapping)&&(p.material.needsUpdate=!0,m=v,u=v.version,d=n.toneMapping),p.layers.enableAll(),x.unshift(p,p.geometry,p.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new We(new Ha(2,2),new Fs({name:"BackgroundMaterial",uniforms:Do(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==de,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(m!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,m=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,M){x.getRGB(Mc,Fp(n)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,M,o)}function E(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(a,l)},render:_,addToRenderList:f,dispose:E}}function B2(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(S,b,R,P,U){let D=!1;const O=m(P,R,b);r!==O&&(r=O,c(r.object)),D=d(S,P,R,U),D&&g(S,P,R,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(S,b,R,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function p(S){return n.deleteVertexArray(S)}function m(S,b,R){const P=R.wireframe===!0;let U=i[S.id];U===void 0&&(U={},i[S.id]=U);let D=U[b.id];D===void 0&&(D={},U[b.id]=D);let O=D[P];return O===void 0&&(O=u(l()),D[P]=O),O}function u(S){const b=[],R=[],P=[];for(let U=0;U<e;U++)b[U]=0,R[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:P,object:S,attributes:{},index:null}}function d(S,b,R,P){const U=r.attributes,D=b.attributes;let O=0;const z=R.getAttributes();for(const N in z)if(z[N].location>=0){const j=U[N];let Q=D[N];if(Q===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),j===void 0||j.attribute!==Q||Q&&j.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function g(S,b,R,P){const U={},D=b.attributes;let O=0;const z=R.getAttributes();for(const N in z)if(z[N].location>=0){let j=D[N];j===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));const Q={};Q.attribute=j,j&&j.data&&(Q.data=j.data),U[N]=Q,O++}r.attributes=U,r.attributesNum=O,r.index=P}function _(){const S=r.newAttributes;for(let b=0,R=S.length;b<R;b++)S[b]=0}function f(S){h(S,0)}function h(S,b){const R=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;R[S]=1,P[S]===0&&(n.enableVertexAttribArray(S),P[S]=1),U[S]!==b&&(n.vertexAttribDivisor(S,b),U[S]=b)}function E(){const S=r.newAttributes,b=r.enabledAttributes;for(let R=0,P=b.length;R<P;R++)b[R]!==S[R]&&(n.disableVertexAttribArray(R),b[R]=0)}function x(S,b,R,P,U,D,O){O===!0?n.vertexAttribIPointer(S,b,R,U,D):n.vertexAttribPointer(S,b,R,P,U,D)}function M(S,b,R,P){_();const U=P.attributes,D=R.getAttributes(),O=b.defaultAttributeValues;for(const z in D){const N=D[z];if(N.location>=0){let V=U[z];if(V===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){const j=V.normalized,Q=V.itemSize,Y=t.get(V);if(Y===void 0)continue;const K=Y.buffer,ut=Y.type,ht=Y.bytesPerElement,q=ut===n.INT||ut===n.UNSIGNED_INT||V.gpuType===Tu;if(V.isInterleavedBufferAttribute){const $=V.data,tt=$.stride,lt=V.offset;if($.isInstancedInterleavedBuffer){for(let it=0;it<N.locationSize;it++)h(N.location+it,$.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let it=0;it<N.locationSize;it++)f(N.location+it);n.bindBuffer(n.ARRAY_BUFFER,K);for(let it=0;it<N.locationSize;it++)x(N.location+it,Q/N.locationSize,ut,j,tt*ht,(lt+Q/N.locationSize*it)*ht,q)}else{if(V.isInstancedBufferAttribute){for(let $=0;$<N.locationSize;$++)h(N.location+$,V.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let $=0;$<N.locationSize;$++)f(N.location+$);n.bindBuffer(n.ARRAY_BUFFER,K);for(let $=0;$<N.locationSize;$++)x(N.location+$,Q/N.locationSize,ut,j,Q*ht,Q/N.locationSize*$*ht,q)}}else if(O!==void 0){const j=O[z];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(N.location,j);break;case 3:n.vertexAttrib3fv(N.location,j);break;case 4:n.vertexAttrib4fv(N.location,j);break;default:n.vertexAttrib1fv(N.location,j)}}}}E()}function v(){C();for(const S in i){const b=i[S];for(const R in b){const P=b[R];for(const U in P)p(P[U].object),delete P[U];delete b[R]}delete i[S]}}function y(S){if(i[S.id]===void 0)return;const b=i[S.id];for(const R in b){const P=b[R];for(const U in P)p(P[U].object),delete P[U];delete b[R]}delete i[S.id]}function A(S){for(const b in i){const R=i[b];if(R[S.id]===void 0)continue;const P=R[S.id];for(const U in P)p(P[U].object),delete P[U];delete R[S.id]}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:f,disableUnusedAttributes:E}}function z2(n,t,e){let i;function s(c){i=c}function r(c,p){n.drawArrays(i,c,p),e.update(p,i,1)}function o(c,p,m){m!==0&&(n.drawArraysInstanced(i,c,p,m),e.update(p,i,m))}function a(c,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,m);let d=0;for(let g=0;g<m;g++)d+=p[g];e.update(d,i,1)}function l(c,p,m,u){if(m===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],p[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,p,0,u,0,m);let g=0;for(let _=0;_<m;_++)g+=p[_]*u[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function H2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==mi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===za&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ki&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ui&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const m=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:v,maxSamples:y}}function V2(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new vs,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const d=m.length!==0||u||i!==0||s;return s=u,i=m.length,d},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=p(m,u,0)},this.setState=function(m,u,d){const g=m.clippingPlanes,_=m.clipIntersection,f=m.clipShadows,h=n.get(m);if(!s||g===null||g.length===0||r&&!f)r?p(null):c();else{const E=r?0:i,x=E*4;let M=h.clippingState||null;l.value=M,M=p(g,u,x,d);for(let v=0;v!==x;++v)M[v]=e[v];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,u,d,g){const _=m!==null?m.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const h=d+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(f===null||f.length<h)&&(f=new Float32Array(h));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(m[x]).applyMatrix4(E,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function G2(n){let t=new WeakMap;function e(o,a){return a===Ph?o.mapping=Ro:a===Dh&&(o.mapping=Co),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ph||a===Dh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new z1(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const mo=4,sf=[.125,.215,.35,.446,.526,.582],dr=20,jl=new qp,rf=new Xt;let Zl=null,Kl=0,Jl=0,Ql=!1;const lr=(1+Math.sqrt(5))/2,no=1/lr,of=[new nt(-lr,no,0),new nt(lr,no,0),new nt(-no,0,lr),new nt(no,0,lr),new nt(0,lr,-no),new nt(0,lr,no),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],W2=new nt;class af{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=W2}=r;Zl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,Kl,Jl),this._renderer.xr.enabled=Ql,t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ro||t.mapping===Co?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:za,format:mi,colorSpace:Po,depthBuffer:!1},s=cf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X2(r)),this._blurMaterial=$2(r,t,e)}return s}_compileMaterial(t){const e=new We(this._lodPlanes[0],t);this._renderer.compile(e,jl)}_sceneToCubeUV(t,e,i,s,r){const l=new $n(90,1,e,i),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,d=m.toneMapping;m.getClearColor(rf),m.toneMapping=Ls,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));const _=new Cr({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),f=new We(new Pr,_);let h=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,h=!0):(_.color.copy(rf),h=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+p[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+p[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+p[x]));const v=this._cubeSize;vc(s,M*v,x>2?v:0,v,v),m.setRenderTarget(s),h&&m.render(f,l),m.render(t,l)}f.geometry.dispose(),f.material.dispose(),m.toneMapping=d,m.autoClear=u,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ro||t.mapping===Co;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;vc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,jl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=of[(s-r-1)%of.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,m=new We(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*dr-1),_=r/g,f=isFinite(r)?1+Math.floor(p*_):dr;f>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${dr}`);const h=[];let E=0;for(let A=0;A<dr;++A){const C=A/_,T=Math.exp(-C*C/2);h.push(T),A===0?E+=T:A<f&&(E+=2*T)}for(let A=0;A<h.length;A++)h[A]=h[A]/E;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const M=this._sizeLods[s],v=3*M*(s>x-mo?s-x+mo:0),y=4*(this._cubeSize-M);vc(e,v,y,3*M,2*M),l.setRenderTarget(e),l.render(m,jl)}}function X2(n){const t=[],e=[],i=[];let s=n;const r=n-mo+1+sf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-mo?l=sf[o-n+mo-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),p=-c,m=1+c,u=[p,p,m,p,m,m,p,p,m,m,p,m],d=6,g=6,_=3,f=2,h=1,E=new Float32Array(_*g*d),x=new Float32Array(f*g*d),M=new Float32Array(h*g*d);for(let y=0;y<d;y++){const A=y%3*2/3-1,C=y>2?0:-1,T=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];E.set(T,_*g*y),x.set(u,f*g*y);const S=[y,y,y,y,y,y];M.set(S,h*g*y)}const v=new vn;v.setAttribute("position",new hn(E,_)),v.setAttribute("uv",new hn(x,f)),v.setAttribute("faceIndex",new hn(M,h)),t.push(v),s>mo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cf(n,t,e){const i=new Tr(n,t,e);return i.texture.mapping=pl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function $2(n,t,e){const i=new Float32Array(dr),s=new nt(0,1,0);return new Fs({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function lf(){return new Fs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function hf(){return new Fs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function q2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ph||l===Dh,p=l===Ro||l===Co;if(c||p){let m=t.get(a);const u=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new af(n)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{const d=a.image;return c&&d&&d.height>0||p&&d&&s(d)?(e===null&&(e=new af(n)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let l=0;const c=6;for(let p=0;p<c;p++)a[p]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Y2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ka("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j2(n,t,e,i){const s={},r=new WeakMap;function o(m){const u=m.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(m,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(m){const u=m.attributes;for(const d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(m){const u=[],d=m.index,g=m.attributes.position;let _=0;if(d!==null){const E=d.array;_=d.version;for(let x=0,M=E.length;x<M;x+=3){const v=E[x+0],y=E[x+1],A=E[x+2];u.push(v,y,y,A,A,v)}}else if(g!==void 0){const E=g.array;_=g.version;for(let x=0,M=E.length/3-1;x<M;x+=3){const v=x+0,y=x+1,A=x+2;u.push(v,y,y,A,A,v)}}else return;const f=new(Dp(u)?kp:Np)(u,1);f.version=_;const h=r.get(m);h&&t.remove(h),r.set(m,f)}function p(m){const u=r.get(m);if(u){const d=m.index;d!==null&&u.version<d.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:p}}function Z2(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),e.update(d,i,g))}function p(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let f=0;for(let h=0;h<g;h++)f+=d[h];e.update(f,i,1)}function m(u,d,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<u.length;h++)c(u[h]/o,d[h],_[h]);else{f.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,_,0,g);let h=0;for(let E=0;E<g;E++)h+=d[E]*_[E];e.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function K2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function J2(n,t,e){const i=new WeakMap,s=new ke;function r(o,a,l){const c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=p!==void 0?p.length:0;let u=i.get(a);if(u===void 0||u.count!==m){let S=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),f===!0&&(M=3);let v=a.attributes.position.count*M,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const A=new Float32Array(v*y*4*m),C=new Lp(A,v,y,m);C.type=Ui,C.needsUpdate=!0;const T=M*4;for(let b=0;b<m;b++){const R=h[b],P=E[b],U=x[b],D=v*y*4*b;for(let O=0;O<R.count;O++){const z=O*T;g===!0&&(s.fromBufferAttribute(R,O),A[D+z+0]=s.x,A[D+z+1]=s.y,A[D+z+2]=s.z,A[D+z+3]=0),_===!0&&(s.fromBufferAttribute(P,O),A[D+z+4]=s.x,A[D+z+5]=s.y,A[D+z+6]=s.z,A[D+z+7]=0),f===!0&&(s.fromBufferAttribute(U,O),A[D+z+8]=s.x,A[D+z+9]=s.y,A[D+z+10]=s.z,A[D+z+11]=U.itemSize===4?s.w:1)}}u={count:m,texture:C,size:new Gt(v,y)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Q2(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,p=l.geometry,m=t.get(l,p);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return m}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const jp=new je,uf=new Wp(1,1),Zp=new Lp,Kp=new S1,Jp=new Bp,df=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Fo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gl(n,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function nx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function ix(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function sx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),Ke(e,i)}}function rx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),Ke(e,i)}}function ox(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),Ke(e,i)}}function ax(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function lx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function ux(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function mx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(uf.compareFunction=Pp,r=uf):r=jp,e.setTexture2D(t||r,s)}function gx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kp,s)}function _x(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Jp,s)}function xx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zp,s)}function Mx(n){switch(n){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return xx}}function vx(n,t){n.uniform1fv(this.addr,t)}function yx(n,t){const e=Fo(t,this.size,2);n.uniform2fv(this.addr,e)}function bx(n,t){const e=Fo(t,this.size,3);n.uniform3fv(this.addr,e)}function Sx(n,t){const e=Fo(t,this.size,4);n.uniform4fv(this.addr,e)}function Ex(n,t){const e=Fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function wx(n,t){const e=Fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tx(n,t){const e=Fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ax(n,t){n.uniform1iv(this.addr,t)}function Rx(n,t){n.uniform2iv(this.addr,t)}function Cx(n,t){n.uniform3iv(this.addr,t)}function Px(n,t){n.uniform4iv(this.addr,t)}function Dx(n,t){n.uniform1uiv(this.addr,t)}function Lx(n,t){n.uniform2uiv(this.addr,t)}function Ix(n,t){n.uniform3uiv(this.addr,t)}function Ux(n,t){n.uniform4uiv(this.addr,t)}function Nx(n,t,e){const i=this.cache,s=t.length,r=gl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jp,r[o])}function kx(n,t,e){const i=this.cache,s=t.length,r=gl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kp,r[o])}function Fx(n,t,e){const i=this.cache,s=t.length,r=gl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jp,r[o])}function Ox(n,t,e){const i=this.cache,s=t.length,r=gl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zp,r[o])}function Bx(n){switch(n){case 5126:return vx;case 35664:return yx;case 35665:return bx;case 35666:return Sx;case 35674:return Ex;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Dx;case 36294:return Lx;case 36295:return Ix;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}class zx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}}class Hx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}}class Vx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const th=/(\w+)(\])?(\[|\.)?/g;function _f(n,t){n.seq.push(t),n.map[t.id]=t}function Gx(n,t,e){const i=n.name,s=i.length;for(th.lastIndex=0;;){const r=th.exec(i),o=th.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_f(e,c===void 0?new zx(a,n,t):new Hx(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new Vx(a),_f(e,m)),e=m}}}class zc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function xf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Wx=37297;let Xx=0;function $x(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Mf=new jt;function qx(n){ae._getMatrix(Mf,ae.workingColorSpace,n);const t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case jc:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$x(n.getShaderSource(t),a)}else return r}function Yx(n,t){const e=qx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jx(n,t){let e;switch(t){case km:e="Linear";break;case Fm:e="Reinhard";break;case Om:e="Cineon";break;case Bm:e="ACESFilmic";break;case Hm:e="AgX";break;case Vm:e="Neutral";break;case zm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yc=new nt;function Zx(){ae.getLuminanceCoefficients(yc);const n=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Jx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Qx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function da(n){return n!==""}function yf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const tM=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(tM,nM)}const eM=new Map;function nM(n,t){let e=Zt[t];if(e===void 0){const i=eM.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return du(e)}const iM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(n){return n.replace(iM,sM)}function sM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function rM(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===mm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function oM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ro:case Co:t="ENVMAP_TYPE_CUBE";break;case pl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function aM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Co&&(t="ENVMAP_MODE_REFRACTION"),t}function cM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wu:t="ENVMAP_BLENDING_MULTIPLY";break;case Um:t="ENVMAP_BLENDING_MIX";break;case Nm:t="ENVMAP_BLENDING_ADD";break}return t}function lM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function hM(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=rM(e),c=oM(e),p=aM(e),m=cM(e),u=lM(e),d=Kx(e),g=Jx(r),_=s.createProgram();let f,h,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(da).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(da).join(`
`),h.length>0&&(h+=`
`)):(f=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),h=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ls?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Yx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),o=du(o),o=yf(o,e),o=bf(o,e),a=du(a),a=yf(a,e),a=bf(a,e),o=Sf(o),a=Sf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=E+f+o,M=E+h+a,v=xf(s,s.VERTEX_SHADER,x),y=xf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,v),s.attachShader(_,y),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(b){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(y)||"",D=R.trim(),O=P.trim(),z=U.trim();let N=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,v,y);else{const j=vf(s,v,"vertex"),Q=vf(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+j+`
`+Q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||z==="")&&(V=!1);V&&(b.diagnostics={runnable:N,programLog:D,vertexShader:{log:O,prefix:f},fragmentShader:{log:z,prefix:h}})}s.deleteShader(v),s.deleteShader(y),C=new zc(s,_),T=Qx(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Wx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=y,this}let uM=0;class dM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new fM(t),e.set(t,i)),i}}class fM{constructor(t){this.id=uM++,this.code=t,this.usedTimes=0}}function pM(n,t,e,i,s,r,o){const a=new Ip,l=new dM,c=new Set,p=[],m=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function f(T,S,b,R,P){const U=R.fog,D=P.geometry,O=T.isMeshStandardMaterial?R.environment:null,z=(T.isMeshStandardMaterial?e:t).get(T.envMap||O),N=z&&z.mapping===pl?z.image.height:null,V=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=j!==void 0?j.length:0;let Y=0;D.morphAttributes.position!==void 0&&(Y=1),D.morphAttributes.normal!==void 0&&(Y=2),D.morphAttributes.color!==void 0&&(Y=3);let K,ut,ht,q;if(V){const Kt=Li[V];K=Kt.vertexShader,ut=Kt.fragmentShader}else K=T.vertexShader,ut=T.fragmentShader,l.update(T),ht=l.getVertexShaderID(T),q=l.getFragmentShaderID(T);const $=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),lt=P.isInstancedMesh===!0,it=P.isBatchedMesh===!0,gt=!!T.map,Dt=!!T.matcap,k=!!z,Lt=!!T.aoMap,F=!!T.lightMap,G=!!T.bumpMap,B=!!T.normalMap,st=!!T.displacementMap,H=!!T.emissiveMap,W=!!T.metalnessMap,pt=!!T.roughnessMap,vt=T.anisotropy>0,L=T.clearcoat>0,w=T.dispersion>0,Z=T.iridescence>0,rt=T.sheen>0,dt=T.transmission>0,ot=vt&&!!T.anisotropyMap,wt=L&&!!T.clearcoatMap,xt=L&&!!T.clearcoatNormalMap,At=L&&!!T.clearcoatRoughnessMap,Ut=Z&&!!T.iridescenceMap,mt=Z&&!!T.iridescenceThicknessMap,Et=rt&&!!T.sheenColorMap,Ft=rt&&!!T.sheenRoughnessMap,Pt=!!T.specularMap,_t=!!T.specularColorMap,Nt=!!T.specularIntensityMap,X=dt&&!!T.transmissionMap,yt=dt&&!!T.thicknessMap,St=!!T.gradientMap,It=!!T.alphaMap,Mt=T.alphaTest>0,ft=!!T.alphaHash,Rt=!!T.extensions;let Ht=Ls;T.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ht=n.toneMapping);const ne={shaderID:V,shaderType:T.type,shaderName:T.name,vertexShader:K,fragmentShader:ut,defines:T.defines,customVertexShaderID:ht,customFragmentShaderID:q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:it,batchingColor:it&&P._colorsTexture!==null,instancing:lt,instancingColor:lt&&P.instanceColor!==null,instancingMorph:lt&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Po,alphaToCoverage:!!T.alphaToCoverage,map:gt,matcap:Dt,envMap:k,envMapMode:k&&z.mapping,envMapCubeUVHeight:N,aoMap:Lt,lightMap:F,bumpMap:G,normalMap:B,displacementMap:u&&st,emissiveMap:H,normalMapObjectSpace:B&&T.normalMapType===$m,normalMapTangentSpace:B&&T.normalMapType===Cp,metalnessMap:W,roughnessMap:pt,anisotropy:vt,anisotropyMap:ot,clearcoat:L,clearcoatMap:wt,clearcoatNormalMap:xt,clearcoatRoughnessMap:At,dispersion:w,iridescence:Z,iridescenceMap:Ut,iridescenceThicknessMap:mt,sheen:rt,sheenColorMap:Et,sheenRoughnessMap:Ft,specularMap:Pt,specularColorMap:_t,specularIntensityMap:Nt,transmission:dt,transmissionMap:X,thicknessMap:yt,gradientMap:St,opaque:T.transparent===!1&&T.blending===vr&&T.alphaToCoverage===!1,alphaMap:It,alphaTest:Mt,alphaHash:ft,combine:T.combine,mapUv:gt&&_(T.map.channel),aoMapUv:Lt&&_(T.aoMap.channel),lightMapUv:F&&_(T.lightMap.channel),bumpMapUv:G&&_(T.bumpMap.channel),normalMapUv:B&&_(T.normalMap.channel),displacementMapUv:st&&_(T.displacementMap.channel),emissiveMapUv:H&&_(T.emissiveMap.channel),metalnessMapUv:W&&_(T.metalnessMap.channel),roughnessMapUv:pt&&_(T.roughnessMap.channel),anisotropyMapUv:ot&&_(T.anisotropyMap.channel),clearcoatMapUv:wt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(T.sheenRoughnessMap.channel),specularMapUv:Pt&&_(T.specularMap.channel),specularColorMapUv:_t&&_(T.specularColorMap.channel),specularIntensityMapUv:Nt&&_(T.specularIntensityMap.channel),transmissionMapUv:X&&_(T.transmissionMap.channel),thicknessMapUv:yt&&_(T.thicknessMap.channel),alphaMapUv:It&&_(T.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(B||vt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(gt||It),fog:!!U,useFog:T.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:tt,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Y,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:gt&&T.map.isVideoTexture===!0&&ae.getTransfer(T.map.colorSpace)===de,decodeVideoTextureEmissive:H&&T.emissiveMap.isVideoTexture===!0&&ae.getTransfer(T.emissiveMap.colorSpace)===de,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===hi,flipSided:T.side===An,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Rt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&T.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function h(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const b in T.defines)S.push(b),S.push(T.defines[b]);return T.isRawShaderMaterial===!1&&(E(S,T),x(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function E(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function x(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){const S=g[T.type];let b;if(S){const R=Li[S];b=k1.clone(R.uniforms)}else b=T.uniforms;return b}function v(T,S){let b;for(let R=0,P=p.length;R<P;R++){const U=p[R];if(U.cacheKey===S){b=U,++b.usedTimes;break}}return b===void 0&&(b=new hM(n,S,T,r),p.push(b)),b}function y(T){if(--T.usedTimes===0){const S=p.indexOf(T);p[S]=p[p.length-1],p.pop(),T.destroy()}}function A(T){l.remove(T)}function C(){l.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:M,acquireProgram:v,releaseProgram:y,releaseShaderCache:A,programs:p,dispose:C}}function mM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m,u,d,g,_,f){let h=n[t];return h===void 0?(h={id:m.id,object:m,geometry:u,material:d,groupOrder:g,renderOrder:m.renderOrder,z:_,group:f},n[t]=h):(h.id=m.id,h.object=m,h.geometry=u,h.material=d,h.groupOrder=g,h.renderOrder=m.renderOrder,h.z=_,h.group=f),t++,h}function a(m,u,d,g,_,f){const h=o(m,u,d,g,_,f);d.transmission>0?i.push(h):d.transparent===!0?s.push(h):e.push(h)}function l(m,u,d,g,_,f){const h=o(m,u,d,g,_,f);d.transmission>0?i.unshift(h):d.transparent===!0?s.unshift(h):e.unshift(h)}function c(m,u){e.length>1&&e.sort(m||gM),i.length>1&&i.sort(u||wf),s.length>1&&s.sort(u||wf)}function p(){for(let m=t,u=n.length;m<u;m++){const d=n[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:p,sort:c}}function _M(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Tf,n.set(i,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function xM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new Xt};break;case"SpotLight":e={position:new nt,direction:new nt,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function MM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let vM=0;function yM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bM(n){const t=new xM,e=MM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new nt);const s=new nt,r=new Me,o=new Me;function a(c){let p=0,m=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,_=0,f=0,h=0,E=0,x=0,M=0,v=0,y=0,A=0;c.sort(yM);for(let T=0,S=c.length;T<S;T++){const b=c[T],R=b.color,P=b.intensity,U=b.distance,D=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)p+=R.r*P,m+=R.g*P,u+=R.b*P;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],P);A++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const z=b.shadow,N=e.get(b);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=D,i.directionalShadowMatrix[d]=b.shadow.matrix,E++}i.directional[d]=O,d++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(R).multiplyScalar(P),O.distance=U,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[_]=O;const z=b.shadow;if(b.map&&(i.spotLightMap[v]=b.map,v++,z.updateMatrices(b),b.castShadow&&y++),i.spotLightMatrix[_]=z.matrix,b.castShadow){const N=e.get(b);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.spotShadow[_]=N,i.spotShadowMap[_]=D,M++}_++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(R).multiplyScalar(P),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[f]=O,f++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const z=b.shadow,N=e.get(b);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=b.shadow.matrix,x++}i.point[g]=O,g++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(P),O.groundColor.copy(b.groundColor).multiplyScalar(P),i.hemi[h]=O,h++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=u;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==f||C.hemiLength!==h||C.numDirectionalShadows!==E||C.numPointShadows!==x||C.numSpotShadows!==M||C.numSpotMaps!==v||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=f,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=f,C.hemiLength=h,C.numDirectionalShadows=E,C.numPointShadows=x,C.numSpotShadows=M,C.numSpotMaps=v,C.numLightProbes=A,i.version=vM++)}function l(c,p){let m=0,u=0,d=0,g=0,_=0;const f=p.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){const x=c[h];if(x.isDirectionalLight){const M=i.directional[m];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),m++}else if(x.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),d++}else if(x.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(x.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(f),_++}}}return{setup:a,setupView:l,state:i}}function Af(n){const t=new bM(n),e=[],i=[];function s(p){c.camera=p,e.length=0,i.length=0}function r(p){e.push(p)}function o(p){i.push(p)}function a(){t.setup(e)}function l(p){t.setupView(e,p)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function SM(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Af(n),t.set(s,[a])):r>=o.length?(a=new Af(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wM=`uniform sampler2D shadow_pass;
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
}`;function TM(n,t,e){let i=new Fu;const s=new Gt,r=new Gt,o=new ke,a=new j1({depthPacking:Xm}),l=new Z1,c={},p=e.maxTextureSize,m={[ks]:An,[An]:ks,[hi]:hi},u=new Fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:EM,fragmentShader:wM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new We(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let h=this.type;this.render=function(y,A,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;const T=n.getRenderTarget(),S=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ds),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const P=h!==Yi&&this.type===Yi,U=h===Yi&&this.type!==Yi;for(let D=0,O=y.length;D<O;D++){const z=y[D],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const V=N.getFrameExtents();if(s.multiply(V),r.copy(N.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/V.y),s.y=r.y*V.y,N.mapSize.y=r.y)),N.map===null||P===!0||U===!0){const Q=this.type!==Yi?{minFilter:Mn,magFilter:Mn}:{};N.map!==null&&N.map.dispose(),N.map=new Tr(s.x,s.y,Q),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const j=N.getViewportCount();for(let Q=0;Q<j;Q++){const Y=N.getViewport(Q);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),R.viewport(o),N.updateMatrices(z,Q),i=N.getFrustum(),M(A,C,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===Yi&&E(N,C),N.needsUpdate=!1}h=this.type,f.needsUpdate=!1,n.setRenderTarget(T,S,b)};function E(y,A){const C=t.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Tr(s.x,s.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(A,null,C,u,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(A,null,C,d,_,null)}function x(y,A,C,T){let S=null;const b=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)S=b;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const R=S.uuid,P=A.uuid;let U=c[R];U===void 0&&(U={},c[R]=U);let D=U[P];D===void 0&&(D=S.clone(),U[P]=D,A.addEventListener("dispose",v)),S=D}if(S.visible=A.visible,S.wireframe=A.wireframe,T===Yi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:m[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const R=n.properties.get(S);R.light=C}return S}function M(y,A,C,T,S){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Yi)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const P=t.update(y),U=y.material;if(Array.isArray(U)){const D=P.groups;for(let O=0,z=D.length;O<z;O++){const N=D[O],V=U[N.materialIndex];if(V&&V.visible){const j=x(y,V,T,S);y.onBeforeShadow(n,y,A,C,P,j,N),n.renderBufferDirect(C,null,P,j,y,N),y.onAfterShadow(n,y,A,C,P,j,N)}}}else if(U.visible){const D=x(y,U,T,S);y.onBeforeShadow(n,y,A,C,P,D,null),n.renderBufferDirect(C,null,P,D,y,null),y.onAfterShadow(n,y,A,C,P,D,null)}}const R=y.children;for(let P=0,U=R.length;P<U;P++)M(R[P],A,C,T,S)}function v(y){y.target.removeEventListener("dispose",v);for(const C in c){const T=c[C],S=y.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const AM={[Sh]:Eh,[wh]:Rh,[Th]:Ch,[Ao]:Ah,[Eh]:Sh,[Rh]:wh,[Ch]:Th,[Ah]:Ao};function RM(n,t){function e(){let X=!1;const yt=new ke;let St=null;const It=new ke(0,0,0,0);return{setMask:function(Mt){St!==Mt&&!X&&(n.colorMask(Mt,Mt,Mt,Mt),St=Mt)},setLocked:function(Mt){X=Mt},setClear:function(Mt,ft,Rt,Ht,ne){ne===!0&&(Mt*=Ht,ft*=Ht,Rt*=Ht),yt.set(Mt,ft,Rt,Ht),It.equals(yt)===!1&&(n.clearColor(Mt,ft,Rt,Ht),It.copy(yt))},reset:function(){X=!1,St=null,It.set(-1,0,0,0)}}}function i(){let X=!1,yt=!1,St=null,It=null,Mt=null;return{setReversed:function(ft){if(yt!==ft){const Rt=t.get("EXT_clip_control");ft?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),yt=ft;const Ht=Mt;Mt=null,this.setClear(Ht)}},getReversed:function(){return yt},setTest:function(ft){ft?$(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(ft){St!==ft&&!X&&(n.depthMask(ft),St=ft)},setFunc:function(ft){if(yt&&(ft=AM[ft]),It!==ft){switch(ft){case Sh:n.depthFunc(n.NEVER);break;case Eh:n.depthFunc(n.ALWAYS);break;case wh:n.depthFunc(n.LESS);break;case Ao:n.depthFunc(n.LEQUAL);break;case Th:n.depthFunc(n.EQUAL);break;case Ah:n.depthFunc(n.GEQUAL);break;case Rh:n.depthFunc(n.GREATER);break;case Ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=ft}},setLocked:function(ft){X=ft},setClear:function(ft){Mt!==ft&&(yt&&(ft=1-ft),n.clearDepth(ft),Mt=ft)},reset:function(){X=!1,St=null,It=null,Mt=null,yt=!1}}}function s(){let X=!1,yt=null,St=null,It=null,Mt=null,ft=null,Rt=null,Ht=null,ne=null;return{setTest:function(Kt){X||(Kt?$(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(Kt){yt!==Kt&&!X&&(n.stencilMask(Kt),yt=Kt)},setFunc:function(Kt,Xe,qt){(St!==Kt||It!==Xe||Mt!==qt)&&(n.stencilFunc(Kt,Xe,qt),St=Kt,It=Xe,Mt=qt)},setOp:function(Kt,Xe,qt){(ft!==Kt||Rt!==Xe||Ht!==qt)&&(n.stencilOp(Kt,Xe,qt),ft=Kt,Rt=Xe,Ht=qt)},setLocked:function(Kt){X=Kt},setClear:function(Kt){ne!==Kt&&(n.clearStencil(Kt),ne=Kt)},reset:function(){X=!1,yt=null,St=null,It=null,Mt=null,ft=null,Rt=null,Ht=null,ne=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let p={},m={},u=new WeakMap,d=[],g=null,_=!1,f=null,h=null,E=null,x=null,M=null,v=null,y=null,A=new Xt(0,0,0),C=0,T=!1,S=null,b=null,R=null,P=null,U=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=z>=2);let V=null,j={};const Q=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),K=new ke().fromArray(Q),ut=new ke().fromArray(Y);function ht(X,yt,St,It){const Mt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(X,ft),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<St;Rt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(yt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return ft}const q={};q[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Ao),G(!1),B(bd),$(n.CULL_FACE),Lt(Ds);function $(X){p[X]!==!0&&(n.enable(X),p[X]=!0)}function tt(X){p[X]!==!1&&(n.disable(X),p[X]=!1)}function lt(X,yt){return m[X]!==yt?(n.bindFramebuffer(X,yt),m[X]=yt,X===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=yt),X===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function it(X,yt){let St=d,It=!1;if(X){St=u.get(yt),St===void 0&&(St=[],u.set(yt,St));const Mt=X.textures;if(St.length!==Mt.length||St[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Rt=Mt.length;ft<Rt;ft++)St[ft]=n.COLOR_ATTACHMENT0+ft;St.length=Mt.length,It=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,It=!0);It&&n.drawBuffers(St)}function gt(X){return g!==X?(n.useProgram(X),g=X,!0):!1}const Dt={[ur]:n.FUNC_ADD,[_m]:n.FUNC_SUBTRACT,[xm]:n.FUNC_REVERSE_SUBTRACT};Dt[Mm]=n.MIN,Dt[vm]=n.MAX;const k={[ym]:n.ZERO,[bm]:n.ONE,[Sm]:n.SRC_COLOR,[yh]:n.SRC_ALPHA,[Cm]:n.SRC_ALPHA_SATURATE,[Am]:n.DST_COLOR,[wm]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[bh]:n.ONE_MINUS_SRC_ALPHA,[Rm]:n.ONE_MINUS_DST_COLOR,[Tm]:n.ONE_MINUS_DST_ALPHA,[Pm]:n.CONSTANT_COLOR,[Dm]:n.ONE_MINUS_CONSTANT_COLOR,[Lm]:n.CONSTANT_ALPHA,[Im]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(X,yt,St,It,Mt,ft,Rt,Ht,ne,Kt){if(X===Ds){_===!0&&(tt(n.BLEND),_=!1);return}if(_===!1&&($(n.BLEND),_=!0),X!==gm){if(X!==f||Kt!==T){if((h!==ur||M!==ur)&&(n.blendEquation(n.FUNC_ADD),h=ur,M=ur),Kt)switch(X){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pa:n.blendFunc(n.ONE,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}E=null,x=null,v=null,y=null,A.set(0,0,0),C=0,f=X,T=Kt}return}Mt=Mt||yt,ft=ft||St,Rt=Rt||It,(yt!==h||Mt!==M)&&(n.blendEquationSeparate(Dt[yt],Dt[Mt]),h=yt,M=Mt),(St!==E||It!==x||ft!==v||Rt!==y)&&(n.blendFuncSeparate(k[St],k[It],k[ft],k[Rt]),E=St,x=It,v=ft,y=Rt),(Ht.equals(A)===!1||ne!==C)&&(n.blendColor(Ht.r,Ht.g,Ht.b,ne),A.copy(Ht),C=ne),f=X,T=!1}function F(X,yt){X.side===hi?tt(n.CULL_FACE):$(n.CULL_FACE);let St=X.side===An;yt&&(St=!St),G(St),X.blending===vr&&X.transparent===!1?Lt(Ds):Lt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const It=X.stencilWrite;a.setTest(It),It&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),H(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function G(X){S!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),S=X)}function B(X){X!==fm?($(n.CULL_FACE),X!==b&&(X===bd?n.cullFace(n.BACK):X===pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),b=X}function st(X){X!==R&&(O&&n.lineWidth(X),R=X)}function H(X,yt,St){X?($(n.POLYGON_OFFSET_FILL),(P!==yt||U!==St)&&(n.polygonOffset(yt,St),P=yt,U=St)):tt(n.POLYGON_OFFSET_FILL)}function W(X){X?$(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function pt(X){X===void 0&&(X=n.TEXTURE0+D-1),V!==X&&(n.activeTexture(X),V=X)}function vt(X,yt,St){St===void 0&&(V===null?St=n.TEXTURE0+D-1:St=V);let It=j[St];It===void 0&&(It={type:void 0,texture:void 0},j[St]=It),(It.type!==X||It.texture!==yt)&&(V!==St&&(n.activeTexture(St),V=St),n.bindTexture(X,yt||q[X]),It.type=X,It.texture=yt)}function L(){const X=j[V];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(X){K.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),K.copy(X))}function Ft(X){ut.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ut.copy(X))}function Pt(X,yt){let St=c.get(yt);St===void 0&&(St=new WeakMap,c.set(yt,St));let It=St.get(X);It===void 0&&(It=n.getUniformBlockIndex(yt,X.name),St.set(X,It))}function _t(X,yt){const It=c.get(yt).get(X);l.get(yt)!==It&&(n.uniformBlockBinding(yt,It,X.__bindingPointIndex),l.set(yt,It))}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},V=null,j={},m={},u=new WeakMap,d=[],g=null,_=!1,f=null,h=null,E=null,x=null,M=null,v=null,y=null,A=new Xt(0,0,0),C=0,T=!1,S=null,b=null,R=null,P=null,U=null,K.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:tt,bindFramebuffer:lt,drawBuffers:it,useProgram:gt,setBlending:Lt,setMaterial:F,setFlipSided:G,setCullFace:B,setLineWidth:st,setPolygonOffset:H,setScissorTest:W,activeTexture:pt,bindTexture:vt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:Ut,texImage3D:mt,updateUBOMapping:Pt,uniformBlockBinding:_t,texStorage2D:xt,texStorage3D:At,texSubImage2D:rt,texSubImage3D:dt,compressedTexSubImage2D:ot,compressedTexSubImage3D:wt,scissor:Et,viewport:Ft,reset:Nt}}function CM(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,p=new WeakMap;let m;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return d?new OffscreenCanvas(L,w):Jc("canvas")}function _(L,w,Z){let rt=1;const dt=vt(L);if((dt.width>Z||dt.height>Z)&&(rt=Z/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ot=Math.floor(rt*dt.width),wt=Math.floor(rt*dt.height);m===void 0&&(m=g(ot,wt));const xt=w?g(ot,wt):m;return xt.width=ot,xt.height=wt,xt.getContext("2d").drawImage(L,0,0,ot,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+wt+")."),xt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function f(L){return L.generateMipmaps}function h(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,w,Z,rt,dt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ot=w;if(w===n.RED&&(Z===n.FLOAT&&(ot=n.R32F),Z===n.HALF_FLOAT&&(ot=n.R16F),Z===n.UNSIGNED_BYTE&&(ot=n.R8)),w===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.R8UI),Z===n.UNSIGNED_SHORT&&(ot=n.R16UI),Z===n.UNSIGNED_INT&&(ot=n.R32UI),Z===n.BYTE&&(ot=n.R8I),Z===n.SHORT&&(ot=n.R16I),Z===n.INT&&(ot=n.R32I)),w===n.RG&&(Z===n.FLOAT&&(ot=n.RG32F),Z===n.HALF_FLOAT&&(ot=n.RG16F),Z===n.UNSIGNED_BYTE&&(ot=n.RG8)),w===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Z===n.UNSIGNED_INT&&(ot=n.RG32UI),Z===n.BYTE&&(ot=n.RG8I),Z===n.SHORT&&(ot=n.RG16I),Z===n.INT&&(ot=n.RG32I)),w===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Z===n.UNSIGNED_INT&&(ot=n.RGB32UI),Z===n.BYTE&&(ot=n.RGB8I),Z===n.SHORT&&(ot=n.RGB16I),Z===n.INT&&(ot=n.RGB32I)),w===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Z===n.BYTE&&(ot=n.RGBA8I),Z===n.SHORT&&(ot=n.RGBA16I),Z===n.INT&&(ot=n.RGBA32I)),w===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),w===n.RGBA){const wt=dt?jc:ae.getTransfer(rt);Z===n.FLOAT&&(ot=n.RGBA32F),Z===n.HALF_FLOAT&&(ot=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ot=wt===de?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function M(L,w){let Z;return L?w===null||w===Er||w===La?Z=n.DEPTH24_STENCIL8:w===Ui?Z=n.DEPTH32F_STENCIL8:w===Da&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Er||w===La?Z=n.DEPTH_COMPONENT24:w===Ui?Z=n.DEPTH_COMPONENT32F:w===Da&&(Z=n.DEPTH_COMPONENT16),Z}function v(L,w){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==Mn&&L.minFilter!==pi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function y(L){const w=L.target;w.removeEventListener("dispose",y),C(w),w.isVideoTexture&&p.delete(w)}function A(L){const w=L.target;w.removeEventListener("dispose",A),S(w)}function C(L){const w=i.get(L);if(w.__webglInit===void 0)return;const Z=L.source,rt=u.get(Z);if(rt){const dt=rt[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&T(L),Object.keys(rt).length===0&&u.delete(Z)}i.remove(L)}function T(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const Z=L.source,rt=u.get(Z);delete rt[w.__cacheKey],o.memory.textures--}function S(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let dt=0;dt<w.__webglFramebuffer[rt].length;dt++)n.deleteFramebuffer(w.__webglFramebuffer[rt][dt]);else n.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)n.deleteFramebuffer(w.__webglFramebuffer[rt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Z=L.textures;for(let rt=0,dt=Z.length;rt<dt;rt++){const ot=i.get(Z[rt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(Z[rt])}i.remove(L)}let b=0;function R(){b=0}function P(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function U(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function D(L,w){const Z=i.get(L);if(L.isVideoTexture&&W(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){const rt=L.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Z,L,w);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+w)}function O(L,w){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){q(Z,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+w)}function z(L,w){const Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){q(Z,L,w);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+w)}function N(L,w){const Z=i.get(L);if(L.version>0&&Z.__version!==L.version){$(Z,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+w)}const V={[Lh]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[Ih]:n.MIRRORED_REPEAT},j={[Mn]:n.NEAREST,[Gm]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[El]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},Q={[qm]:n.NEVER,[Qm]:n.ALWAYS,[Ym]:n.LESS,[Pp]:n.LEQUAL,[jm]:n.EQUAL,[Jm]:n.GEQUAL,[Zm]:n.GREATER,[Km]:n.NOTEQUAL};function Y(L,w){if(w.type===Ui&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===pi||w.magFilter===El||w.magFilter===ua||w.magFilter===xr||w.minFilter===pi||w.minFilter===El||w.minFilter===ua||w.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,V[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,V[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,V[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,j[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==ua&&w.minFilter!==xr||w.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function K(L,w){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",y));const rt=w.source;let dt=u.get(rt);dt===void 0&&(dt={},u.set(rt,dt));const ot=U(w);if(ot!==L.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[ot].usedTimes++;const wt=dt[L.__cacheKey];wt!==void 0&&(dt[L.__cacheKey].usedTimes--,wt.usedTimes===0&&T(w)),L.__cacheKey=ot,L.__webglTexture=dt[ot].texture}return Z}function ut(L,w,Z){return Math.floor(Math.floor(L/Z)/w)}function ht(L,w,Z,rt){const ot=L.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Z,rt,w.data);else{ot.sort((mt,Et)=>mt.start-Et.start);let wt=0;for(let mt=1;mt<ot.length;mt++){const Et=ot[wt],Ft=ot[mt],Pt=Et.start+Et.count,_t=ut(Ft.start,w.width,4),Nt=ut(Et.start,w.width,4);Ft.start<=Pt+1&&_t===Nt&&ut(Ft.start+Ft.count-1,w.width,4)===_t?Et.count=Math.max(Et.count,Ft.start+Ft.count-Et.start):(++wt,ot[wt]=Ft)}ot.length=wt+1;const xt=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Ut=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let mt=0,Et=ot.length;mt<Et;mt++){const Ft=ot[mt],Pt=Math.floor(Ft.start/4),_t=Math.ceil(Ft.count/4),Nt=Pt%w.width,X=Math.floor(Pt/w.width),yt=_t,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,Nt,X,yt,St,Z,rt,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function q(L,w,Z){let rt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=n.TEXTURE_3D);const dt=K(L,w),ot=w.source;e.bindTexture(rt,L.__webglTexture,n.TEXTURE0+Z);const wt=i.get(ot);if(ot.version!==wt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);const xt=ae.getPrimaries(ae.workingColorSpace),At=w.colorSpace===Ts?null:ae.getPrimaries(w.colorSpace),Ut=w.colorSpace===Ts||xt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let mt=_(w.image,!1,s.maxTextureSize);mt=pt(w,mt);const Et=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type);let Pt=x(w.internalFormat,Et,Ft,w.colorSpace,w.isVideoTexture);Y(rt,w);let _t;const Nt=w.mipmaps,X=w.isVideoTexture!==!0,yt=wt.__version===void 0||dt===!0,St=ot.dataReady,It=v(w,mt);if(w.isDepthTexture)Pt=M(w.format===Ua,w.type),yt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Pt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Et,Ft,null));else if(w.isDataTexture)if(Nt.length>0){X&&yt&&e.texStorage2D(n.TEXTURE_2D,It,Pt,Nt[0].width,Nt[0].height);for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)_t=Nt[Mt],X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,Ft,_t.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,Et,Ft,_t.data);w.generateMipmaps=!1}else X?(yt&&e.texStorage2D(n.TEXTURE_2D,It,Pt,mt.width,mt.height),St&&ht(w,mt,Et,Ft)):e.texImage2D(n.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Et,Ft,mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){X&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Pt,Nt[0].width,Nt[0].height,mt.depth);for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)if(_t=Nt[Mt],w.format!==mi)if(Et!==null)if(X){if(St)if(w.layerUpdates.size>0){const Rt=nf(_t.width,_t.height,w.format,w.type);for(const Ht of w.layerUpdates){const ne=_t.data.subarray(Ht*Rt/_t.data.BYTES_PER_ELEMENT,(Ht+1)*Rt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ht,_t.width,_t.height,1,Et,ne)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,_t.width,_t.height,mt.depth,Et,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,_t.width,_t.height,mt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,_t.width,_t.height,mt.depth,Et,Ft,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,_t.width,_t.height,mt.depth,0,Et,Ft,_t.data)}else{X&&yt&&e.texStorage2D(n.TEXTURE_2D,It,Pt,Nt[0].width,Nt[0].height);for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)_t=Nt[Mt],w.format!==mi?Et!==null?X?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,Ft,_t.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,Et,Ft,_t.data)}else if(w.isDataArrayTexture)if(X){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Pt,mt.width,mt.height,mt.depth),St)if(w.layerUpdates.size>0){const Mt=nf(mt.width,mt.height,w.format,w.type);for(const ft of w.layerUpdates){const Rt=mt.data.subarray(ft*Mt/mt.data.BYTES_PER_ELEMENT,(ft+1)*Mt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,mt.width,mt.height,1,Et,Ft,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,Ft,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,mt.width,mt.height,mt.depth,0,Et,Ft,mt.data);else if(w.isData3DTexture)X?(yt&&e.texStorage3D(n.TEXTURE_3D,It,Pt,mt.width,mt.height,mt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,Ft,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,mt.width,mt.height,mt.depth,0,Et,Ft,mt.data);else if(w.isFramebufferTexture){if(yt)if(X)e.texStorage2D(n.TEXTURE_2D,It,Pt,mt.width,mt.height);else{let Mt=mt.width,ft=mt.height;for(let Rt=0;Rt<It;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Pt,Mt,ft,0,Et,Ft,null),Mt>>=1,ft>>=1}}else if(Nt.length>0){if(X&&yt){const Mt=vt(Nt[0]);e.texStorage2D(n.TEXTURE_2D,It,Pt,Mt.width,Mt.height)}for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)_t=Nt[Mt],X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Et,Ft,_t):e.texImage2D(n.TEXTURE_2D,Mt,Pt,Et,Ft,_t);w.generateMipmaps=!1}else if(X){if(yt){const Mt=vt(mt);e.texStorage2D(n.TEXTURE_2D,It,Pt,Mt.width,Mt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Ft,mt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Et,Ft,mt);f(w)&&h(rt),wt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function $(L,w,Z){if(w.image.length!==6)return;const rt=K(L,w),dt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);const ot=i.get(dt);if(dt.version!==ot.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);const wt=ae.getPrimaries(ae.workingColorSpace),xt=w.colorSpace===Ts?null:ae.getPrimaries(w.colorSpace),At=w.colorSpace===Ts||wt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ut=w.isCompressedTexture||w.image[0].isCompressedTexture,mt=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let ft=0;ft<6;ft++)!Ut&&!mt?Et[ft]=_(w.image[ft],!0,s.maxCubemapSize):Et[ft]=mt?w.image[ft].image:w.image[ft],Et[ft]=pt(w,Et[ft]);const Ft=Et[0],Pt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Nt=x(w.internalFormat,Pt,_t,w.colorSpace),X=w.isVideoTexture!==!0,yt=ot.__version===void 0||rt===!0,St=dt.dataReady;let It=v(w,Ft);Y(n.TEXTURE_CUBE_MAP,w);let Mt;if(Ut){X&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Nt,Ft.width,Ft.height);for(let ft=0;ft<6;ft++){Mt=Et[ft].mipmaps;for(let Rt=0;Rt<Mt.length;Rt++){const Ht=Mt[Rt];w.format!==mi?Pt!==null?X?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ht.width,Ht.height,Pt,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,Nt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ht.width,Ht.height,Pt,_t,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,Nt,Ht.width,Ht.height,0,Pt,_t,Ht.data)}}}else{if(Mt=w.mipmaps,X&&yt){Mt.length>0&&It++;const ft=vt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Nt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(mt){X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Et[ft].width,Et[ft].height,Pt,_t,Et[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Nt,Et[ft].width,Et[ft].height,0,Pt,_t,Et[ft].data);for(let Rt=0;Rt<Mt.length;Rt++){const ne=Mt[Rt].image[ft].image;X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,ne.width,ne.height,Pt,_t,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,Nt,ne.width,ne.height,0,Pt,_t,ne.data)}}else{X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Pt,_t,Et[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Nt,Pt,_t,Et[ft]);for(let Rt=0;Rt<Mt.length;Rt++){const Ht=Mt[Rt];X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,Pt,_t,Ht.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,Nt,Pt,_t,Ht.image[ft])}}}f(w)&&h(n.TEXTURE_CUBE_MAP),ot.__version=dt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function tt(L,w,Z,rt,dt,ot){const wt=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),At=x(Z.internalFormat,wt,xt,Z.colorSpace),Ut=i.get(w),mt=i.get(Z);if(mt.__renderTarget=w,!Ut.__hasExternalTextures){const Et=Math.max(1,w.width>>ot),Ft=Math.max(1,w.height>>ot);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,At,Et,Ft,w.depth,0,wt,xt,null):e.texImage2D(dt,ot,At,Et,Ft,0,wt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,dt,mt.__webglTexture,0,st(w)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,dt,mt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(L,w,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const rt=w.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,ot=M(w.stencilBuffer,dt),wt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=st(w);H(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,ot,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,ot,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ot,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,L)}else{const rt=w.textures;for(let dt=0;dt<rt.length;dt++){const ot=rt[dt],wt=r.convert(ot.format,ot.colorSpace),xt=r.convert(ot.type),At=x(ot.internalFormat,wt,xt,ot.colorSpace),Ut=st(w);Z&&H(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,At,w.width,w.height):H(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,At,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,At,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=i.get(w.depthTexture);rt.__renderTarget=w,(!rt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),D(w.depthTexture,0);const dt=rt.__webglTexture,ot=st(w);if(w.depthTexture.format===Ia)H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(w.depthTexture.format===Ua)H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function gt(L){const w=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const rt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){const dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=rt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const rt=L.texture.mipmaps;rt&&rt.length>0?it(w.__webglFramebuffer[0],L):it(w.__webglFramebuffer,L)}else if(Z){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=n.createRenderbuffer(),lt(w.__webglDepthbuffer[rt],L,!1);else{const dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ot)}}else{const rt=L.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),lt(w.__webglDepthbuffer,L,!1);else{const dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ot)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(L,w,Z){const rt=i.get(L);w!==void 0&&tt(rt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&gt(L)}function k(L){const w=L.texture,Z=i.get(L),rt=i.get(w);L.addEventListener("dispose",A);const dt=L.textures,ot=L.isWebGLCubeRenderTarget===!0,wt=dt.length>1;if(wt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=w.version,o.memory.textures++),ot){Z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[xt]=[];for(let At=0;At<w.mipmaps.length;At++)Z.__webglFramebuffer[xt][At]=n.createFramebuffer()}else Z.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)Z.__webglFramebuffer[xt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(wt)for(let xt=0,At=dt.length;xt<At;xt++){const Ut=i.get(dt[xt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&H(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){const At=dt[xt];Z.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt]);const Ut=r.convert(At.format,At.colorSpace),mt=r.convert(At.type),Et=x(At.internalFormat,Ut,mt,At.colorSpace,L.isXRRenderTarget===!0),Ft=st(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Et,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Y(n.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)tt(Z.__webglFramebuffer[xt][At],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At);else tt(Z.__webglFramebuffer[xt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);f(w)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let xt=0,At=dt.length;xt<At;xt++){const Ut=dt[xt],mt=i.get(Ut);let Et=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),Y(Et,Ut),tt(Z.__webglFramebuffer,L,Ut,n.COLOR_ATTACHMENT0+xt,Et,0),f(Ut)&&h(Et)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),Y(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)tt(Z.__webglFramebuffer[At],L,w,n.COLOR_ATTACHMENT0,xt,At);else tt(Z.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,xt,0);f(w)&&h(xt),e.unbindTexture()}L.depthBuffer&&gt(L)}function Lt(L){const w=L.textures;for(let Z=0,rt=w.length;Z<rt;Z++){const dt=w[Z];if(f(dt)){const ot=E(L),wt=i.get(dt).__webglTexture;e.bindTexture(ot,wt),h(ot),e.unbindTexture()}}}const F=[],G=[];function B(L){if(L.samples>0){if(H(L)===!1){const w=L.textures,Z=L.width,rt=L.height;let dt=n.COLOR_BUFFER_BIT;const ot=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(L),xt=w.length>1;if(xt)for(let Ut=0;Ut<w.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const At=L.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ut=0;Ut<w.length;Ut++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Ut]);const mt=i.get(w[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,dt,n.NEAREST),l===!0&&(F.length=0,G.length=0,F.push(n.COLOR_ATTACHMENT0+Ut),L.depthBuffer&&L.resolveDepthBuffer===!1&&(F.push(ot),G.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Ut=0;Ut<w.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Ut]);const mt=i.get(w[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function st(L){return Math.min(s.maxSamples,L.samples)}function H(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function W(L){const w=o.render.frame;p.get(L)!==w&&(p.set(L,w),L.update())}function pt(L,w){const Z=L.colorSpace,rt=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Po&&Z!==Ts&&(ae.getTransfer(Z)===de?(rt!==mi||dt!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=Dt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=H}function PM(n,t){function e(i,s=Ts){let r;const o=ae.getTransfer(s);if(i===ki)return n.UNSIGNED_BYTE;if(i===Au)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ep)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bp)return n.BYTE;if(i===Sp)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===Tu)return n.INT;if(i===Er)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===za)return n.HALF_FLOAT;if(i===Tp)return n.ALPHA;if(i===Ap)return n.RGB;if(i===mi)return n.RGBA;if(i===Ia)return n.DEPTH_COMPONENT;if(i===Ua)return n.DEPTH_STENCIL;if(i===Cu)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===Rp)return n.RG;if(i===Du)return n.RG_INTEGER;if(i===Lu)return n.RGBA_INTEGER;if(i===kc||i===Fc||i===Oc||i===Bc)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uh||i===Nh||i===kh||i===Fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oh||i===Bh||i===zh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oh||i===Bh)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hh||i===Vh||i===Gh||i===Wh||i===Xh||i===$h||i===qh||i===Yh||i===jh||i===Zh||i===Kh||i===Jh||i===Qh||i===tu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tu)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===nu||i===iu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eu)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ru||i===ou||i===au)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===La?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const DM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LM=`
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

}`;class IM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Xp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Fs({vertexShader:DM,fragmentShader:LM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new Ha(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class UM extends Ar{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,m=null,u=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",f=new IM,h={},E=e.getContextAttributes();let x=null,M=null;const v=[],y=[],A=new Gt;let C=null;const T=new $n;T.viewport=new ke;const S=new $n;S.viewport=new ke;const b=[T,S],R=new tg;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=v[q];return $===void 0&&($=new Xl,v[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=v[q];return $===void 0&&($=new Xl,v[q]=$),$.getGripSpace()},this.getHand=function(q){let $=v[q];return $===void 0&&($=new Xl,v[q]=$),$.getHandSpace()};function D(q){const $=y.indexOf(q.inputSource);if($===-1)return;const tt=v[$];tt!==void 0&&(tt.update(q.inputSource,q.frame,c||o),tt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let q=0;q<v.length;q++){const $=y[q];$!==null&&(y[q]=null,v[q].disconnect($))}P=null,U=null,f.reset();for(const q in h)delete h[q];t.setRenderTarget(x),d=null,u=null,m=null,s=null,M=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),E.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,lt=null,it=null;E.depth&&(it=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=E.stencil?Ua:Ia,lt=E.stencil?La:Er);const gt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Tr(u.textureWidth,u.textureHeight,{format:mi,type:ki,depthTexture:new Wp(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const tt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Tr(d.framebufferWidth,d.framebufferHeight,{format:mi,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function z(q){for(let $=0;$<q.removed.length;$++){const tt=q.removed[$],lt=y.indexOf(tt);lt>=0&&(y[lt]=null,v[lt].disconnect(tt))}for(let $=0;$<q.added.length;$++){const tt=q.added[$];let lt=y.indexOf(tt);if(lt===-1){for(let gt=0;gt<v.length;gt++)if(gt>=y.length){y.push(tt),lt=gt;break}else if(y[gt]===null){y[gt]=tt,lt=gt;break}if(lt===-1)break}const it=v[lt];it&&it.connect(tt)}}const N=new nt,V=new nt;function j(q,$,tt){N.setFromMatrixPosition($.matrixWorld),V.setFromMatrixPosition(tt.matrixWorld);const lt=N.distanceTo(V),it=$.projectionMatrix.elements,gt=tt.projectionMatrix.elements,Dt=it[14]/(it[10]-1),k=it[14]/(it[10]+1),Lt=(it[9]+1)/it[5],F=(it[9]-1)/it[5],G=(it[8]-1)/it[0],B=(gt[8]+1)/gt[0],st=Dt*G,H=Dt*B,W=lt/(-G+B),pt=W*-G;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pt),q.translateZ(W),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),it[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const vt=Dt+W,L=k+W,w=st-pt,Z=H+(lt-pt),rt=Lt*k/L*vt,dt=F*k/L*vt;q.projectionMatrix.makePerspective(w,Z,rt,dt,vt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Q(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,tt=q.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(tt=f.depthFar)),R.near=S.near=T.near=$,R.far=S.far=T.far=tt,(P!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,U=R.far),R.layers.mask=q.layers.mask|6,T.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;const lt=q.parent,it=R.cameras;Q(R,lt);for(let gt=0;gt<it.length;gt++)Q(it[gt],lt);it.length===2?j(R,T,S):R.projectionMatrix.copy(T.projectionMatrix),Y(q,R,lt)};function Y(q,$,tt){tt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(tt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(R)},this.getCameraTexture=function(q){return h[q]};let K=null;function ut(q,$){if(p=$.getViewerPose(c||o),g=$,p!==null){const tt=p.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let lt=!1;tt.length!==R.cameras.length&&(R.cameras.length=0,lt=!0);for(let k=0;k<tt.length;k++){const Lt=tt[k];let F=null;if(d!==null)F=d.getViewport(Lt);else{const B=m.getViewSubImage(u,Lt);F=B.viewport,k===0&&(t.setRenderTargetTextures(M,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(M))}let G=b[k];G===void 0&&(G=new $n,G.layers.enable(k),G.viewport=new ke,b[k]=G),G.matrix.fromArray(Lt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Lt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(F.x,F.y,F.width,F.height),k===0&&(R.matrix.copy(G.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),lt===!0&&R.cameras.push(G)}const it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();const k=m.getDepthInformation(tt[0]);k&&k.isValid&&k.texture&&f.init(k,s.renderState)}if(it&&it.includes("camera-access")&&_){t.state.unbindTexture(),m=i.getBinding();for(let k=0;k<tt.length;k++){const Lt=tt[k].camera;if(Lt){let F=h[Lt];F||(F=new Xp,h[Lt]=F);const G=m.getCameraImage(Lt);F.sourceTexture=G}}}}for(let tt=0;tt<v.length;tt++){const lt=y[tt],it=v[tt];lt!==null&&it!==void 0&&it.update(lt,$,c||o)}K&&K(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const ht=new Yp;ht.setAnimationLoop(ut),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const Ys=new Fi,NM=new Me;function kM(n,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function i(f,h){h.color.getRGB(f.fogColor.value,Fp(n)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function s(f,h,E,x,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(f,h):h.isMeshToonMaterial?(r(f,h),m(f,h)):h.isMeshPhongMaterial?(r(f,h),p(f,h)):h.isMeshStandardMaterial?(r(f,h),u(f,h),h.isMeshPhysicalMaterial&&d(f,h,M)):h.isMeshMatcapMaterial?(r(f,h),g(f,h)):h.isMeshDepthMaterial?r(f,h):h.isMeshDistanceMaterial?(r(f,h),_(f,h)):h.isMeshNormalMaterial?r(f,h):h.isLineBasicMaterial?(o(f,h),h.isLineDashedMaterial&&a(f,h)):h.isPointsMaterial?l(f,h,E,x):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===An&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===An&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);const E=t.get(h),x=E.envMap,M=E.envMapRotation;x&&(f.envMap.value=x,Ys.copy(M),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),f.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(Ys)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function o(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function a(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,E,x){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*E,f.scale.value=x*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function p(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function m(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function u(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function d(f,h,E){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===An&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,h){h.matcap&&(f.matcap.value=h.matcap)}function _(f,h){const E=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){const M=x.program;i.uniformBlockBinding(E,M)}function c(E,x){let M=s[E.id];M===void 0&&(g(E),M=p(E),s[E.id]=M,E.addEventListener("dispose",f));const v=x.program;i.updateUBOMapping(E,v);const y=t.render.frame;r[E.id]!==y&&(u(E),r[E.id]=y)}function p(E){const x=m();E.__bindingPointIndex=x;const M=n.createBuffer(),v=E.__size,y=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function m(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const x=s[E.id],M=E.uniforms,v=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let y=0,A=M.length;y<A;y++){const C=Array.isArray(M[y])?M[y]:[M[y]];for(let T=0,S=C.length;T<S;T++){const b=C[T];if(d(b,y,T,v)===!0){const R=b.__offset,P=Array.isArray(b.value)?b.value:[b.value];let U=0;for(let D=0;D<P.length;D++){const O=P[D],z=_(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+U,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,x,M,v){const y=E.value,A=x+"_"+M;if(v[A]===void 0)return typeof y=="number"||typeof y=="boolean"?v[A]=y:v[A]=y.clone(),!0;{const C=v[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return v[A]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function g(E){const x=E.uniforms;let M=0;const v=16;for(let A=0,C=x.length;A<C;A++){const T=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,b=T.length;S<b;S++){const R=T[S],P=Array.isArray(R.value)?R.value:[R.value];for(let U=0,D=P.length;U<D;U++){const O=P[U],z=_(O),N=M%v,V=N%z.boundary,j=N+V;M+=V,j!==0&&v-j<z.storage&&(M+=v-j),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=z.storage}}}const y=M%v;return y>0&&(M+=v-y),E.__size=M,E.__cache={},this}function _(E){const x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function f(E){const x=E.target;x.removeEventListener("dispose",f);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function h(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class OM{constructor(t={}){const{canvas:e=g1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,h=null;const E=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let v=!1;this._outputColorSpace=_n;let y=0,A=0,C=null,T=-1,S=null;const b=new ke,R=new ke;let P=null;const U=new Xt(0);let D=0,O=e.width,z=e.height,N=1,V=null,j=null;const Q=new ke(0,0,O,z),Y=new ke(0,0,O,z);let K=!1;const ut=new Fu;let ht=!1,q=!1;const $=new Me,tt=new nt,lt=new ke,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Dt(){return C===null?N:1}let k=i;function Lt(I,J){return e.getContext(I,J)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Su}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){const J="webgl2";if(k=Lt(J,I),k===null)throw Lt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let F,G,B,st,H,W,pt,vt,L,w,Z,rt,dt,ot,wt,xt,At,Ut,mt,Et,Ft,Pt,_t,Nt;function X(){F=new Y2(k),F.init(),Pt=new PM(k,F),G=new H2(k,F,t,Pt),B=new RM(k,F),G.reversedDepthBuffer&&u&&B.buffers.depth.setReversed(!0),st=new K2(k),H=new mM,W=new CM(k,F,B,H,G,Pt,st),pt=new G2(M),vt=new q2(M),L=new ig(k),_t=new B2(k,L),w=new j2(k,L,st,_t),Z=new Q2(k,w,L,st),mt=new J2(k,G,W),xt=new V2(H),rt=new pM(M,pt,vt,F,G,_t,xt),dt=new kM(M,H),ot=new _M,wt=new SM(F),Ut=new O2(M,pt,vt,B,Z,d,l),At=new TM(M,Z,G),Nt=new FM(k,st,G,B),Et=new z2(k,F,st),Ft=new Z2(k,F,st),st.programs=rt.programs,M.capabilities=G,M.extensions=F,M.properties=H,M.renderLists=ot,M.shadowMap=At,M.state=B,M.info=st}X();const yt=new UM(M,k);this.xr=yt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const I=F.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=F.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(O,z,!1))},this.getSize=function(I){return I.set(O,z)},this.setSize=function(I,J,at=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,z=J,e.width=Math.floor(I*N),e.height=Math.floor(J*N),at===!0&&(e.style.width=I+"px",e.style.height=J+"px"),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(O*N,z*N).floor()},this.setDrawingBufferSize=function(I,J,at){O=I,z=J,N=at,e.width=Math.floor(I*at),e.height=Math.floor(J*at),this.setViewport(0,0,I,J)},this.getCurrentViewport=function(I){return I.copy(b)},this.getViewport=function(I){return I.copy(Q)},this.setViewport=function(I,J,at,ct){I.isVector4?Q.set(I.x,I.y,I.z,I.w):Q.set(I,J,at,ct),B.viewport(b.copy(Q).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(Y)},this.setScissor=function(I,J,at,ct){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,J,at,ct),B.scissor(R.copy(Y).multiplyScalar(N).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(I){B.setScissorTest(K=I)},this.setOpaqueSort=function(I){V=I},this.setTransparentSort=function(I){j=I},this.getClearColor=function(I){return I.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(I=!0,J=!0,at=!0){let ct=0;if(I){let et=!1;if(C!==null){const bt=C.texture.format;et=bt===Lu||bt===Du||bt===Pu}if(et){const bt=C.texture.type,Ct=bt===ki||bt===Er||bt===Da||bt===La||bt===Au||bt===Ru,Ot=Ut.getClearColor(),kt=Ut.getClearAlpha(),Wt=Ot.r,$t=Ot.g,zt=Ot.b;Ct?(g[0]=Wt,g[1]=$t,g[2]=zt,g[3]=kt,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Wt,_[1]=$t,_[2]=zt,_[3]=kt,k.clearBufferiv(k.COLOR,0,_))}else ct|=k.COLOR_BUFFER_BIT}J&&(ct|=k.DEPTH_BUFFER_BIT),at&&(ct|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ut.dispose(),ot.dispose(),wt.dispose(),H.dispose(),pt.dispose(),vt.dispose(),Z.dispose(),_t.dispose(),Nt.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",qt),yt.removeEventListener("sessionend",se),Le.stop()};function St(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const I=st.autoReset,J=At.enabled,at=At.autoUpdate,ct=At.needsUpdate,et=At.type;X(),st.autoReset=I,At.enabled=J,At.autoUpdate=at,At.needsUpdate=ct,At.type=et}function Mt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ft(I){const J=I.target;J.removeEventListener("dispose",ft),Rt(J)}function Rt(I){Ht(I),H.remove(I)}function Ht(I){const J=H.get(I).programs;J!==void 0&&(J.forEach(function(at){rt.releaseProgram(at)}),I.isShaderMaterial&&rt.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,at,ct,et,bt){J===null&&(J=it);const Ct=et.isMesh&&et.matrixWorld.determinant()<0,Ot=Hs(I,J,at,ct,et);B.setMaterial(ct,Ct);let kt=at.index,Wt=1;if(ct.wireframe===!0){if(kt=w.getWireframeAttribute(at),kt===void 0)return;Wt=2}const $t=at.drawRange,zt=at.attributes.position;let ee=$t.start*Wt,he=($t.start+$t.count)*Wt;bt!==null&&(ee=Math.max(ee,bt.start*Wt),he=Math.min(he,(bt.start+bt.count)*Wt)),kt!==null?(ee=Math.max(ee,0),he=Math.min(he,kt.count)):zt!=null&&(ee=Math.max(ee,0),he=Math.min(he,zt.count));const Ie=he-ee;if(Ie<0||Ie===1/0)return;_t.setup(et,ct,Ot,at,kt);let ve,pe=Et;if(kt!==null&&(ve=L.get(kt),pe=Ft,pe.setIndex(ve)),et.isMesh)ct.wireframe===!0?(B.setLineWidth(ct.wireframeLinewidth*Dt()),pe.setMode(k.LINES)):pe.setMode(k.TRIANGLES);else if(et.isLine){let Vt=ct.linewidth;Vt===void 0&&(Vt=1),B.setLineWidth(Vt*Dt()),et.isLineSegments?pe.setMode(k.LINES):et.isLineLoop?pe.setMode(k.LINE_LOOP):pe.setMode(k.LINE_STRIP)}else et.isPoints?pe.setMode(k.POINTS):et.isSprite&&pe.setMode(k.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)ka("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Vt=et._multiDrawStarts,Re=et._multiDrawCounts,re=et._multiDrawCount,Rn=kt?L.get(kt).bytesPerElement:1,Nr=H.get(ct).currentProgram.getUniforms();for(let Cn=0;Cn<re;Cn++)Nr.setValue(k,"_gl_DrawID",Cn),pe.render(Vt[Cn]/Rn,Re[Cn])}else if(et.isInstancedMesh)pe.renderInstances(ee,Ie,et.count);else if(at.isInstancedBufferGeometry){const Vt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Re=Math.min(at.instanceCount,Vt);pe.renderInstances(ee,Ie,Re)}else pe.render(ee,Ie)};function ne(I,J,at){I.transparent===!0&&I.side===hi&&I.forceSinglePass===!1?(I.side=An,I.needsUpdate=!0,rs(I,J,at),I.side=ks,I.needsUpdate=!0,rs(I,J,at),I.side=hi):rs(I,J,at)}this.compile=function(I,J,at=null){at===null&&(at=I),h=wt.get(at),h.init(J),x.push(h),at.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(h.pushLight(et),et.castShadow&&h.pushShadow(et))}),I!==at&&I.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(h.pushLight(et),et.castShadow&&h.pushShadow(et))}),h.setupLights();const ct=new Set;return I.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const bt=et.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){const Ot=bt[Ct];ne(Ot,at,et),ct.add(Ot)}else ne(bt,at,et),ct.add(bt)}),h=x.pop(),ct},this.compileAsync=function(I,J,at=null){const ct=this.compile(I,J,at);return new Promise(et=>{function bt(){if(ct.forEach(function(Ct){H.get(Ct).currentProgram.isReady()&&ct.delete(Ct)}),ct.size===0){et(I);return}setTimeout(bt,10)}F.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Kt=null;function Xe(I){Kt&&Kt(I)}function qt(){Le.stop()}function se(){Le.start()}const Le=new Yp;Le.setAnimationLoop(Xe),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(I){Kt=I,yt.setAnimationLoop(I),I===null?Le.stop():Le.start()},yt.addEventListener("sessionstart",qt),yt.addEventListener("sessionend",se),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(J),J=yt.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,J,C),h=wt.get(I,x.length),h.init(J),x.push(h),$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ut.setFromProjectionMatrix($,Ni,J.reversedDepth),q=this.localClippingEnabled,ht=xt.init(this.clippingPlanes,q),f=ot.get(I,E.length),f.init(),E.push(f),yt.enabled===!0&&yt.isPresenting===!0){const bt=M.xr.getDepthSensingMesh();bt!==null&&Kn(bt,J,-1/0,M.sortObjects)}Kn(I,J,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(V,j),gt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,gt&&Ut.addToRenderList(f,I),this.info.render.frame++,ht===!0&&xt.beginShadows();const at=h.state.shadowsArray;At.render(at,I,J),ht===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=f.opaque,et=f.transmissive;if(h.setupLights(),J.isArrayCamera){const bt=J.cameras;if(et.length>0)for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){const kt=bt[Ct];Jn(ct,et,I,kt)}gt&&Ut.render(I);for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){const kt=bt[Ct];yn(f,I,kt,kt.viewport)}}else et.length>0&&Jn(ct,et,I,J),gt&&Ut.render(I),yn(f,I,J);C!==null&&A===0&&(W.updateMultisampleRenderTarget(C),W.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(M,I,J),_t.resetDefaultState(),T=-1,S=null,x.pop(),x.length>0?(h=x[x.length-1],ht===!0&&xt.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function Kn(I,J,at,ct){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)h.pushLight(I),I.castShadow&&h.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ut.intersectsSprite(I)){ct&&lt.setFromMatrixPosition(I.matrixWorld).applyMatrix4($);const Ct=Z.update(I),Ot=I.material;Ot.visible&&f.push(I,Ct,Ot,at,lt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ut.intersectsObject(I))){const Ct=Z.update(I),Ot=I.material;if(ct&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),lt.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),lt.copy(Ct.boundingSphere.center)),lt.applyMatrix4(I.matrixWorld).applyMatrix4($)),Array.isArray(Ot)){const kt=Ct.groups;for(let Wt=0,$t=kt.length;Wt<$t;Wt++){const zt=kt[Wt],ee=Ot[zt.materialIndex];ee&&ee.visible&&f.push(I,Ct,ee,at,lt.z,zt)}}else Ot.visible&&f.push(I,Ct,Ot,at,lt.z,null)}}const bt=I.children;for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++)Kn(bt[Ct],J,at,ct)}function yn(I,J,at,ct){const et=I.opaque,bt=I.transmissive,Ct=I.transparent;h.setupLightsView(at),ht===!0&&xt.setGlobalState(M.clippingPlanes,at),ct&&B.viewport(b.copy(ct)),et.length>0&&xi(et,J,at),bt.length>0&&xi(bt,J,at),Ct.length>0&&xi(Ct,J,at),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Jn(I,J,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ct.id]===void 0&&(h.state.transmissionRenderTarget[ct.id]=new Tr(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?za:ki,minFilter:xr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const bt=h.state.transmissionRenderTarget[ct.id],Ct=ct.viewport||b;bt.setSize(Ct.z*M.transmissionResolutionScale,Ct.w*M.transmissionResolutionScale);const Ot=M.getRenderTarget(),kt=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(bt),M.getClearColor(U),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear(),gt&&Ut.render(at);const $t=M.toneMapping;M.toneMapping=Ls;const zt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),h.setupLightsView(ct),ht===!0&&xt.setGlobalState(M.clippingPlanes,ct),xi(I,at,ct),W.updateMultisampleRenderTarget(bt),W.updateRenderTargetMipmap(bt),F.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Ie=J.length;he<Ie;he++){const ve=J[he],pe=ve.object,Vt=ve.geometry,Re=ve.material,re=ve.group;if(Re.side===hi&&pe.layers.test(ct.layers)){const Rn=Re.side;Re.side=An,Re.needsUpdate=!0,Dr(pe,at,ct,Vt,Re,re),Re.side=Rn,Re.needsUpdate=!0,ee=!0}}ee===!0&&(W.updateMultisampleRenderTarget(bt),W.updateRenderTargetMipmap(bt))}M.setRenderTarget(Ot,kt,Wt),M.setClearColor(U,D),zt!==void 0&&(ct.viewport=zt),M.toneMapping=$t}function xi(I,J,at){const ct=J.isScene===!0?J.overrideMaterial:null;for(let et=0,bt=I.length;et<bt;et++){const Ct=I[et],Ot=Ct.object,kt=Ct.geometry,Wt=Ct.group;let $t=Ct.material;$t.allowOverride===!0&&ct!==null&&($t=ct),Ot.layers.test(at.layers)&&Dr(Ot,J,at,kt,$t,Wt)}}function Dr(I,J,at,ct,et,bt){I.onBeforeRender(M,J,at,ct,et,bt),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),et.onBeforeRender(M,J,at,ct,I,bt),et.transparent===!0&&et.side===hi&&et.forceSinglePass===!1?(et.side=An,et.needsUpdate=!0,M.renderBufferDirect(at,J,ct,et,I,bt),et.side=ks,et.needsUpdate=!0,M.renderBufferDirect(at,J,ct,et,I,bt),et.side=hi):M.renderBufferDirect(at,J,ct,et,I,bt),I.onAfterRender(M,J,at,ct,et,bt)}function rs(I,J,at){J.isScene!==!0&&(J=it);const ct=H.get(I),et=h.state.lights,bt=h.state.shadowsArray,Ct=et.state.version,Ot=rt.getParameters(I,et.state,bt,J,at),kt=rt.getProgramCacheKey(Ot);let Wt=ct.programs;ct.environment=I.isMeshStandardMaterial?J.environment:null,ct.fog=J.fog,ct.envMap=(I.isMeshStandardMaterial?vt:pt).get(I.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,Wt===void 0&&(I.addEventListener("dispose",ft),Wt=new Map,ct.programs=Wt);let $t=Wt.get(kt);if($t!==void 0){if(ct.currentProgram===$t&&ct.lightsStateVersion===Ct)return Va(I,Ot),$t}else Ot.uniforms=rt.getUniforms(I),I.onBeforeCompile(Ot,M),$t=rt.acquireProgram(Ot,kt),Wt.set(kt,$t),ct.uniforms=Ot.uniforms;const zt=ct.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=xt.uniform),Va(I,Ot),ct.needsLights=Ir(I),ct.lightsStateVersion=Ct,ct.needsLights&&(zt.ambientLightColor.value=et.state.ambient,zt.lightProbe.value=et.state.probe,zt.directionalLights.value=et.state.directional,zt.directionalLightShadows.value=et.state.directionalShadow,zt.spotLights.value=et.state.spot,zt.spotLightShadows.value=et.state.spotShadow,zt.rectAreaLights.value=et.state.rectArea,zt.ltc_1.value=et.state.rectAreaLTC1,zt.ltc_2.value=et.state.rectAreaLTC2,zt.pointLights.value=et.state.point,zt.pointLightShadows.value=et.state.pointShadow,zt.hemisphereLights.value=et.state.hemi,zt.directionalShadowMap.value=et.state.directionalShadowMap,zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,zt.spotShadowMap.value=et.state.spotShadowMap,zt.spotLightMatrix.value=et.state.spotLightMatrix,zt.spotLightMap.value=et.state.spotLightMap,zt.pointShadowMap.value=et.state.pointShadowMap,zt.pointShadowMatrix.value=et.state.pointShadowMatrix),ct.currentProgram=$t,ct.uniformsList=null,$t}function Oo(I){if(I.uniformsList===null){const J=I.currentProgram.getUniforms();I.uniformsList=zc.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function Va(I,J){const at=H.get(I);at.outputColorSpace=J.outputColorSpace,at.batching=J.batching,at.batchingColor=J.batchingColor,at.instancing=J.instancing,at.instancingColor=J.instancingColor,at.instancingMorph=J.instancingMorph,at.skinning=J.skinning,at.morphTargets=J.morphTargets,at.morphNormals=J.morphNormals,at.morphColors=J.morphColors,at.morphTargetsCount=J.morphTargetsCount,at.numClippingPlanes=J.numClippingPlanes,at.numIntersection=J.numClipIntersection,at.vertexAlphas=J.vertexAlphas,at.vertexTangents=J.vertexTangents,at.toneMapping=J.toneMapping}function Hs(I,J,at,ct,et){J.isScene!==!0&&(J=it),W.resetTextureUnits();const bt=J.fog,Ct=ct.isMeshStandardMaterial?J.environment:null,Ot=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Po,kt=(ct.isMeshStandardMaterial?vt:pt).get(ct.envMap||Ct),Wt=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,$t=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),zt=!!at.morphAttributes.position,ee=!!at.morphAttributes.normal,he=!!at.morphAttributes.color;let Ie=Ls;ct.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ie=M.toneMapping);const ve=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,pe=ve!==void 0?ve.length:0,Vt=H.get(ct),Re=h.state.lights;if(ht===!0&&(q===!0||I!==S)){const un=I===S&&ct.id===T;xt.setState(ct,I,un)}let re=!1;ct.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Re.state.version||Vt.outputColorSpace!==Ot||et.isBatchedMesh&&Vt.batching===!1||!et.isBatchedMesh&&Vt.batching===!0||et.isBatchedMesh&&Vt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Vt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Vt.instancing===!1||!et.isInstancedMesh&&Vt.instancing===!0||et.isSkinnedMesh&&Vt.skinning===!1||!et.isSkinnedMesh&&Vt.skinning===!0||et.isInstancedMesh&&Vt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Vt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Vt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Vt.instancingMorph===!1&&et.morphTexture!==null||Vt.envMap!==kt||ct.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==xt.numPlanes||Vt.numIntersection!==xt.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==$t||Vt.morphTargets!==zt||Vt.morphNormals!==ee||Vt.morphColors!==he||Vt.toneMapping!==Ie||Vt.morphTargetsCount!==pe)&&(re=!0):(re=!0,Vt.__version=ct.version);let Rn=Vt.currentProgram;re===!0&&(Rn=rs(ct,J,et));let Nr=!1,Cn=!1,zo=!1;const Ce=Rn.getUniforms(),zn=Vt.uniforms;if(B.useProgram(Rn.program)&&(Nr=!0,Cn=!0,zo=!0),ct.id!==T&&(T=ct.id,Cn=!0),Nr||S!==I){B.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ce.setValue(k,"projectionMatrix",I.projectionMatrix),Ce.setValue(k,"viewMatrix",I.matrixWorldInverse);const bn=Ce.map.cameraPosition;bn!==void 0&&bn.setValue(k,tt.setFromMatrixPosition(I.matrixWorld)),G.logarithmicDepthBuffer&&Ce.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ce.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,Cn=!0,zo=!0)}if(et.isSkinnedMesh){Ce.setOptional(k,et,"bindMatrix"),Ce.setOptional(k,et,"bindMatrixInverse");const un=et.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ce.setValue(k,"boneTexture",un.boneTexture,W))}et.isBatchedMesh&&(Ce.setOptional(k,et,"batchingTexture"),Ce.setValue(k,"batchingTexture",et._matricesTexture,W),Ce.setOptional(k,et,"batchingIdTexture"),Ce.setValue(k,"batchingIdTexture",et._indirectTexture,W),Ce.setOptional(k,et,"batchingColorTexture"),et._colorsTexture!==null&&Ce.setValue(k,"batchingColorTexture",et._colorsTexture,W));const Hn=at.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&mt.update(et,at,Rn),(Cn||Vt.receiveShadow!==et.receiveShadow)&&(Vt.receiveShadow=et.receiveShadow,Ce.setValue(k,"receiveShadow",et.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(zn.envMap.value=kt,zn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&J.environment!==null&&(zn.envMapIntensity.value=J.environmentIntensity),Cn&&(Ce.setValue(k,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&Lr(zn,zo),bt&&ct.fog===!0&&dt.refreshFogUniforms(zn,bt),dt.refreshMaterialUniforms(zn,ct,N,z,h.state.transmissionRenderTarget[I.id]),zc.upload(k,Oo(Vt),zn,W)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(zc.upload(k,Oo(Vt),zn,W),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ce.setValue(k,"center",et.center),Ce.setValue(k,"modelViewMatrix",et.modelViewMatrix),Ce.setValue(k,"normalMatrix",et.normalMatrix),Ce.setValue(k,"modelMatrix",et.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const un=ct.uniformsGroups;for(let bn=0,vl=un.length;bn<vl;bn++){const Vs=un[bn];Nt.update(Vs,Rn),Nt.bind(Vs,Rn)}}return Rn}function Lr(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function Ir(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,J,at){const ct=H.get(I);ct.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),H.get(I.texture).__webglTexture=J,H.get(I.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:at,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,J){const at=H.get(I);at.__webglFramebuffer=J,at.__useDefaultFramebuffer=J===void 0};const Bo=k.createFramebuffer();this.setRenderTarget=function(I,J=0,at=0){C=I,y=J,A=at;let ct=!0,et=null,bt=!1,Ct=!1;if(I){const kt=H.get(I);if(kt.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(k.FRAMEBUFFER,null),ct=!1;else if(kt.__webglFramebuffer===void 0)W.setupRenderTarget(I);else if(kt.__hasExternalTextures)W.rebindTextures(I,H.get(I.texture).__webglTexture,H.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const zt=I.depthTexture;if(kt.__boundDepthTexture!==zt){if(zt!==null&&H.has(zt)&&(I.width!==zt.image.width||I.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(I)}}const Wt=I.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);const $t=H.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($t[J])?et=$t[J][at]:et=$t[J],bt=!0):I.samples>0&&W.useMultisampledRTT(I)===!1?et=H.get(I).__webglMultisampledFramebuffer:Array.isArray($t)?et=$t[at]:et=$t,b.copy(I.viewport),R.copy(I.scissor),P=I.scissorTest}else b.copy(Q).multiplyScalar(N).floor(),R.copy(Y).multiplyScalar(N).floor(),P=K;if(at!==0&&(et=Bo),B.bindFramebuffer(k.FRAMEBUFFER,et)&&ct&&B.drawBuffers(I,et),B.viewport(b),B.scissor(R),B.setScissorTest(P),bt){const kt=H.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+J,kt.__webglTexture,at)}else if(Ct){const kt=J;for(let Wt=0;Wt<I.textures.length;Wt++){const $t=H.get(I.textures[Wt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,at,kt)}}else if(I!==null&&at!==0){const kt=H.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,at)}T=-1},this.readRenderTargetPixels=function(I,J,at,ct,et,bt,Ct,Ot=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(kt=kt[Ct]),kt){B.bindFramebuffer(k.FRAMEBUFFER,kt);try{const Wt=I.textures[Ot],$t=Wt.format,zt=Wt.type;if(!G.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-ct&&at>=0&&at<=I.height-et&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ot),k.readPixels(J,at,ct,et,Pt.convert($t),Pt.convert(zt),bt))}finally{const Wt=C!==null?H.get(C).__webglFramebuffer:null;B.bindFramebuffer(k.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(I,J,at,ct,et,bt,Ct,Ot=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=H.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(kt=kt[Ct]),kt)if(J>=0&&J<=I.width-ct&&at>=0&&at<=I.height-et){B.bindFramebuffer(k.FRAMEBUFFER,kt);const Wt=I.textures[Ot],$t=Wt.format,zt=Wt.type;if(!G.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ot),k.readPixels(J,at,ct,et,Pt.convert($t),Pt.convert(zt),0);const he=C!==null?H.get(C).__webglFramebuffer:null;B.bindFramebuffer(k.FRAMEBUFFER,he);const Ie=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _1(k,Ie,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.deleteBuffer(ee),k.deleteSync(Ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,J=null,at=0){const ct=Math.pow(2,-at),et=Math.floor(I.image.width*ct),bt=Math.floor(I.image.height*ct),Ct=J!==null?J.x:0,Ot=J!==null?J.y:0;W.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,at,0,0,Ct,Ot,et,bt),B.unbindTexture()};const Ur=k.createFramebuffer(),Ga=k.createFramebuffer();this.copyTextureToTexture=function(I,J,at=null,ct=null,et=0,bt=null){bt===null&&(et!==0?(ka("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=et,et=0):bt=0);let Ct,Ot,kt,Wt,$t,zt,ee,he,Ie;const ve=I.isCompressedTexture?I.mipmaps[bt]:I.image;if(at!==null)Ct=at.max.x-at.min.x,Ot=at.max.y-at.min.y,kt=at.isBox3?at.max.z-at.min.z:1,Wt=at.min.x,$t=at.min.y,zt=at.isBox3?at.min.z:0;else{const Hn=Math.pow(2,-et);Ct=Math.floor(ve.width*Hn),Ot=Math.floor(ve.height*Hn),I.isDataArrayTexture?kt=ve.depth:I.isData3DTexture?kt=Math.floor(ve.depth*Hn):kt=1,Wt=0,$t=0,zt=0}ct!==null?(ee=ct.x,he=ct.y,Ie=ct.z):(ee=0,he=0,Ie=0);const pe=Pt.convert(J.format),Vt=Pt.convert(J.type);let Re;J.isData3DTexture?(W.setTexture3D(J,0),Re=k.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(W.setTexture2DArray(J,0),Re=k.TEXTURE_2D_ARRAY):(W.setTexture2D(J,0),Re=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,J.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,J.unpackAlignment);const re=k.getParameter(k.UNPACK_ROW_LENGTH),Rn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Nr=k.getParameter(k.UNPACK_SKIP_PIXELS),Cn=k.getParameter(k.UNPACK_SKIP_ROWS),zo=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ve.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Wt),k.pixelStorei(k.UNPACK_SKIP_ROWS,$t),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zt);const Ce=I.isDataArrayTexture||I.isData3DTexture,zn=J.isDataArrayTexture||J.isData3DTexture;if(I.isDepthTexture){const Hn=H.get(I),un=H.get(J),bn=H.get(Hn.__renderTarget),vl=H.get(un.__renderTarget);B.bindFramebuffer(k.READ_FRAMEBUFFER,bn.__webglFramebuffer),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let Vs=0;Vs<kt;Vs++)Ce&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(I).__webglTexture,et,zt+Vs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(J).__webglTexture,bt,Ie+Vs)),k.blitFramebuffer(Wt,$t,Ct,Ot,ee,he,Ct,Ot,k.DEPTH_BUFFER_BIT,k.NEAREST);B.bindFramebuffer(k.READ_FRAMEBUFFER,null),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(et!==0||I.isRenderTargetTexture||H.has(I)){const Hn=H.get(I),un=H.get(J);B.bindFramebuffer(k.READ_FRAMEBUFFER,Ur),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ga);for(let bn=0;bn<kt;bn++)Ce?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Hn.__webglTexture,et,zt+bn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Hn.__webglTexture,et),zn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,bt,Ie+bn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,bt),et!==0?k.blitFramebuffer(Wt,$t,Ct,Ot,ee,he,Ct,Ot,k.COLOR_BUFFER_BIT,k.NEAREST):zn?k.copyTexSubImage3D(Re,bt,ee,he,Ie+bn,Wt,$t,Ct,Ot):k.copyTexSubImage2D(Re,bt,ee,he,Wt,$t,Ct,Ot);B.bindFramebuffer(k.READ_FRAMEBUFFER,null),B.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else zn?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Re,bt,ee,he,Ie,Ct,Ot,kt,pe,Vt,ve.data):J.isCompressedArrayTexture?k.compressedTexSubImage3D(Re,bt,ee,he,Ie,Ct,Ot,kt,pe,ve.data):k.texSubImage3D(Re,bt,ee,he,Ie,Ct,Ot,kt,pe,Vt,ve):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,ee,he,Ct,Ot,pe,Vt,ve.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,ee,he,ve.width,ve.height,pe,ve.data):k.texSubImage2D(k.TEXTURE_2D,bt,ee,he,Ct,Ot,pe,Vt,ve);k.pixelStorei(k.UNPACK_ROW_LENGTH,re),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Nr),k.pixelStorei(k.UNPACK_SKIP_ROWS,Cn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zo),bt===0&&J.generateMipmaps&&k.generateMipmap(Re),B.unbindTexture()},this.initRenderTarget=function(I){H.get(I).__webglFramebuffer===void 0&&W.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?W.setTextureCube(I,0):I.isData3DTexture?W.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?W.setTexture2DArray(I,0):W.setTexture2D(I,0),B.unbindTexture()},this.resetState=function(){y=0,A=0,C=null,B.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Rf={type:"change"},zu={type:"start"},Qp={type:"end"},bc=new Nu,Cf=new vs,BM=Math.cos(70*Ae.DEG2RAD),$e=new nt,Sn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eh=1e-6;class zM extends eg{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_o.ROTATE,MIDDLE:_o.DOLLY,RIGHT:_o.PAN},this.touches={ONE:po.ROTATE,TWO:po.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new wr,this._lastTargetPosition=new nt,this._quat=new wr().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ef,this._sphericalDelta=new ef,this._scale=1,this._panOffset=new nt,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new nt,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VM.bind(this),this._onPointerDown=HM.bind(this),this._onPointerUp=GM.bind(this),this._onContextMenu=ZM.bind(this),this._onMouseWheel=$M.bind(this),this._onKeyDown=qM.bind(this),this._onTouchStart=YM.bind(this),this._onTouchMove=jM.bind(this),this._onMouseDown=WM.bind(this),this._onMouseMove=XM.bind(this),this._interceptControlDown=KM.bind(this),this._interceptControlUp=JM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rf),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=$e.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bc.origin.copy(this.object.position),bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bc.direction))<BM?this.object.lookAt(this.target):(Cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),bc.intersectPlane(Cf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eh||this._lastTargetPosition.distanceToSquared(this.target)>eh?(this.dispatchEvent(Rf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;$e.copy(s).sub(this.target);let r=$e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function HM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function VM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function GM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qp),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function WM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _o.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case _o.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case _o.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(zu)}function XM(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $M(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(zu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qp))}function qM(n){this.enabled!==!1&&this._handleKeyDown(n)}function YM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case po.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case po.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case po.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case po.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(zu)}function jM(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function ZM(n){this.enabled!==!1&&n.preventDefault()}function KM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Bt=[-1,1],{hypot:QM,atan2:tv,acos:Pf,max:fr,min:xa,abs:io}=Math,Os=n=>n|16777216,Mo=n=>xa(1,fr(0,n));function Ye(n){return n=Mo(n),n*n*(3-2*n)}function Jt(n,t,e,i){return Ye((n-t)/(e-t))*Ye((i-n)/(i-e))}function _l(n,t,e=.5){const i=n-Math.floor(n);if(i<=e)return{x:(.5*e-i)*t,lift:0,pitch:0};const s=(i-e)/(1-e),r=Math.sin(Math.PI*s);return{x:(Ye(s)-.5)*t*e,lift:r*r,pitch:r*(.78*s-.54)}}function xl(n){return Ye((n-.035)/.81)-.028*Jt(n,.835,.913,1)}function ev(n){const t=n.children[0],e=[];function i(s){if(!s.userData.flexible){s instanceof We&&e.push(s);for(const r of s.children)i(r)}}return i(t),s=>{if(t.position.y=0,s<=0)return;n.updateWorldMatrix(!0,!0);let r=1/0;for(const o of e){const a=o.matrixWorld.elements,l=o.geometry.attributes.position.array;for(let c=0;c<l.length;c+=3){const p=l[c]*a[1]+l[c+1]*a[5]+l[c+2]*a[9]+a[13];p<r&&(r=p)}}t.position.y=(n.matrixWorld.elements[13]-r)/n.scale.y*Ye(s*7)}}function Qt(n,t=0,e=0,i=0){const s=new gi;return s.position.set(t,e,i),n.add(s),s}const Df=(n,t,e)=>(n+128<<16)+(t+128<<8)+e+128,nh=[65536,256,1],Lf=new Map,nv=new uu({vertexColors:!0});class iv{cells=new Map;box(t,e,i,s,r=e,o=i,a=s){for(let l=Math.round(xa(e,r));l<=Math.round(fr(e,r));l++)for(let c=Math.round(xa(i,o));c<=Math.round(fr(i,o));c++)for(let p=Math.round(xa(s,a));p<=Math.round(fr(s,a));p++)this.cells.set(Df(l,c,p),t)}oval(t,e,i,s,r,o,a,l=2.35){for(let c=Math.ceil(e-r);c<=e+r;c++){const p=(io(c-e)/r)**l;for(let m=Math.ceil(i-o);m<=i+o;m++){const u=p+(io(m-i)/o)**l;if(!(u>1.001))for(let d=Math.ceil(s-a);d<=s+a;d++)u+(io(d-s)/a)**l<=1.001&&this.cells.set(Df(c,m,d),t)}}}stroke(t,e,i,s=0,r=s){const o=i[0]-e[0],a=i[1]-e[1],l=i[2]-e[2],c=fr(1,Math.ceil(fr(io(o),io(a),io(l))*1.35));for(let p=0;p<=c;p++){const m=p/c,u=s+m*(r-s),d=Math.round(e[0]+m*o),g=Math.round(e[1]+m*a),_=Math.round(e[2]+m*l);u<1?this.box(t,d,g,_):this.oval(t,d,g,_,u,u,u)}}repaint(t){for(const[e,i]of this.cells){const s=t((e>>16)-128,(e>>8&255)-128,(e&255)-128,i);s!==void 0&&this.cells.set(e,s)}}finish(t){const e=[],i=[],s=[],r=[];for(const[l,c]of this.cells){const p=(l>>16)-128,m=(l>>8&255)-128,u=(l&255)-128;let d=Lf.get(c);d||(d=new Xt(c&16777215),Lf.set(c,d));const g=Math.imul(p*991+m*30103+u*107,1597334677)>>>27,_=c>16777215?2.5:g<2?.86:g>29?1.11:1;for(let f=0;f<3;f++){const h=(f+1)%3,E=(f+2)%3;for(const x of Bt){const M=l+nh[f]*x;if(this.cells.has(M))continue;const v=e.length/3;for(let y=0;y<4;y++){const A=y===1||y===2?1:-1,C=y>1?1:-1,T=nh[h]*A,S=nh[E]*C,b=+this.cells.has(M+T)+ +this.cells.has(M+S)+ +this.cells.has(M+T+S),R=_*(1-.105*b),P=.5*A,U=.5*C,D=.5*x;f===0&&e.push(p+D,m+P,u+U),f===1&&e.push(p+U,m+D,u+P),f===2&&e.push(p+P,m+U,u+D),i.push(f===0?x:0,f===1?x:0,f===2?x:0),s.push(d.r*R,d.g*R,d.b*R)}x===1?r.push(v,v+1,v+2,v,v+2,v+3):r.push(v,v+2,v+1,v,v+3,v+2)}}}const o=new vn;o.setAttribute("position",new nn(e,3)),o.setAttribute("normal",new nn(i,3)),o.setAttribute("color",new nn(s,3)),o.setIndex(r);const a=new We(o,nv);return a.castShadow=a.receiveShadow=!0,t.add(a),a}}function ce(n,t){const e=new iv;return t(e),e.finish(n)}function Hu(n,t,e,i,s,r,o,a,l=0){const c=xa(r+o-.001,fr(.1,QM(i,s))),p=tv(i,s),m=Pf(Ae.clamp((r*r+c*c-o*o)/(2*r*c),-1,1)),u=Pf(Ae.clamp((o*o+c*c-r*r)/(2*o*c),-1,1));n.rotation.z=p+a*m,t.rotation.z=-a*(m+u),e.rotation.z=l-n.rotation.z-t.rotation.z}const{sin:cn,cos:Ma,PI:va,abs:fu,sqrt:t0}=Math,As=2301221,fa=3482922,vo=16772029,pu=15385737,Vu=12486212,ds=5399862,js=7833674,so=3097394,Ko=3558966,ih=11250266,Jo=12167778;function fs(n,t,e,i,s){for(let r=1;r<e.length;r++){const o=(s-i)/(e.length-1);n.stroke(t,e[r-1],e[r],i+(r-1)*o,i+r*o)}}function sv(n,t){const e=new gi,i=Qt(e),s=Qt(i);i.rotation.y=-va/2;const r=_i.croc.front*n/41;i.scale.set(r,t*n/14.5,r),ce(s,u=>{u.oval(Jo,0,-1.3,0,19.5,4.6,7.6),u.oval(ds,0,0,0,19.8,5,8.1),u.oval(js,-1,1.5,0,17.8,4.3,7.2),u.oval(ds,13,.5,0,7.8,4.4,6.3);for(let d=-16;d<=14;d+=3){const g=1-(d/21)**2,_=Math.round(4.7*g+.6),f=Math.round(2+g*3.3);for(const h of Bt)u.box(so,d,f-1,h,d+1,f+1,h*2),u.box(js,d+1,f+1,h,d+1,f+1,h*2),u.box(Ko,d,f-2,h*_,d+1,f,h*(_-1)),u.box(ih,d+1,f,h*_,d+1,f,h*(_-1)),u.stroke(d%2?so:ds,[d,f-3,h*(_+1)],[d+1,-2,h*(_+2)]),u.box(Jo,d,-3,h*(_+1),d+1,-3,h*(_+1))}});const o=Qt(s,15,.35),a=Qt(o,2,-1.22);ce(o,u=>{u.oval(ds,3,1,0,8.2,3.8,6.4),u.oval(js,9,1,0,7.5,2.7,4.5),u.oval(ds,15,.65,0,6.1,2.2,3.55,3.6),u.oval(js,19,1,0,3.1,2.6,3.3),u.oval(6565673,10,-1,0,11.6,1,3.6,3.4);for(const d of Bt){u.oval(so,5,3.25,d*4.2,3.1,2.1,2.2),u.oval(js,5,4.05,d*4.2,3.4,1.5,2.3),u.box(As,5,2,d*6,7,4,d*6),u.box(15644218,5,3,d*6,7,3,d*6),u.box(As,6,3,d*6),u.box(16770422,7,4,d*6),u.stroke(ih,[4,5,d*6],[8,4,d*5],1,0),u.stroke(Ko,[7,2,d*5],[14,1,d*3],1,.5),u.stroke(ih,[10,3,d*2],[17,2,d*2]),u.box(so,19,3,2*d,20,3,2*d),u.box(As,20,3,2*d),u.stroke(Jo,[5,0,d*6],[13,0,d*4]),u.box(Jo,14,0,d*3,21,0,d*3);for(let g=7;g<=21;g+=2){const _=g<10?5:g<13?4:3;u.box(vo,g,-1,d*_,g,g===11||g===19?-3:-2,d*_)}}}),ce(a,u=>{u.oval(Jo,8,-1.5,0,11,1.6,4,3.2),u.oval(7418158,8,-.5,0,10.8,1,3.8,3.2),u.oval(13457989,8,0,0,8.4,.65,2.5);for(const d of Bt){u.stroke(pu,[4,-2,d*4],[17,-2,d*3],1,1);for(let g=6;g<19;g+=2)u.box(vo,g,-1,d*3,g,g===14?1:0,d*3)}});const l=[];let c=s;for(let u=0;u<3;u++){const d=Qt(c,u?-13:-15,u?-.42:0,0),g=[5.2,3.7,2.3,.45];ce(d,_=>{_.stroke(ds,[0,0,0],[-14,-.5,0],g[u],g[u+1]);for(let f=0;f<=12;f+=3){const h=Math.round(g[u]+f*(g[u+1]-g[u])/13);for(const E of Bt){const x=Math.floor(h*.51)*E;_.box(so,-f,h-2,x,-f-1,h,x),_.box(js,-f,h,x),_.box(Ko,-f,-1,h*E,-f-1,0,h*E)}}}),c=d,l.push(d)}const p=Bt.flatMap(u=>Bt.map(d=>{const g=Qt(s,10.5*d,-.1,5*u),_=Qt(g,-2.5*d,-2.4,5*u),f=Qt(_,1.5,-2.57,u);return ce(g,h=>{h.stroke(ds,[0,0,0],[-2.5*d,-2.4,u*5],3.2,2.35),h.stroke(js,[0,1,u],[-2.5*d,-1,u*6],1,.6),h.box(so,-2*d,-2,6*u,-2*d,-1,7*u)}),ce(_,h=>h.stroke(Ko,[0,0,0],[1.5,-2.6,u],2.24,1.55)),ce(f,h=>{h.oval(ds,1,-.46,0,2.5,1,2.1);for(let E=-1;E<=1;E++)h.stroke(Ko,[1,-1,0],[4-fu(E),-1,E*2],1,.7),h.box(Vu,5-fu(E),-1,E*2)}),{s:u,end:d,arm:g,wrist:_,foot:f}})),m=(u,d,g,_,f)=>{const h=1/t0(n*e.scale.y),E=f==null?g*1.84*h:f/(i.scale.x*e.scale.x*14),x=E*2*va,M=u==="dodge"?Jt(d,0,.5,.98):0,v=_==null?.8:Mo(_/(i.scale.y*e.scale.y*18)-.3),y=(u==="walk"?.78:u==="run"||u==="charge"?1:0)*Ye(d*8)*Ye((1-d)*6),A=u==="bite"||u==="charge"||u==="pounce",C=A?Jt(d,.32,.6,.92):0,T=A?Jt(d,.6,.755,1):0,S=A?Jt(d,0,.29,.52):0,b=A?Jt(d,.05,.43,.6):0,R=u==="swipe"?Jt(d,.05,.56,.92):0,P=u==="hit"?Jt(d,0,.28,1):0,U=u==="down"?1:u==="fall"?xl(d):0,D=cn(g*2.4)*(1-U);s.position.set(4+4*C-2.2*P-1.6*S-1.8*T,7.57+.1*D+y*(.72+.22*cn(x*2))+1.5*C+.91*U+6.85*cn(va*U),1.8*M),s.rotation.set(U*2.93+.05*y*cn(x),y*.105*cn(x)+R*.52+.18*T-.09*S+.13*M,.06*C+.11*P),o.rotation.set(-.14*R+.28*T,.155*(1-U)*(1-C)-.15*y*cn(x)+.26*R+.21*P,.097+.019*D+.35*b+(.16*v-.084)*C+.12*P-.065*S),a.rotation.z=-.165-.028*D-.51*b+.16*C-.12*P;for(let O=0;O<3;O++){const z=l[O];z.rotation.y=(.13+cn(g*1.85-O*.65)*.12+.24*y*cn(x-O*.69)+.34*R-.13*M-.13*T)*(1-U),z.rotation.z=(O===0?.105:O===1?.012:-.062)*(1-U)-.044*C}for(const{arm:O,wrist:z,foot:N,s:V,end:j}of p){const Q=_l(E+(V===j?0:.5),14),Y=y*Q.x/3.5,K=Q.lift*y+(V===1?.5:0)*M;O.rotation.y=.58*V*Y,O.rotation.x=V*(.28*K-.6*U)-s.rotation.x*(1-U)**7,z.rotation.z=.35*Y+.42*K+.41*U,N.rotation.z=-.38*Y-.23*K}};return m("idle",0,0),{root:e,pose:m}}const rv={muskox:[5256755,2891814,8410428,13080156],ibex:[11630918,5911851,13539679,15586720],elk:[12544309,5910566,14651714,16767893]};function ov(n,t){for(const e of Bt)if(t==="muskox")n.oval(pu,2,5,3*e,4.6,2.6,3.6,3),n.stroke(vo,[4,6,e],[3,6,6*e],1.7,1.5),fs(n,pu,[[2,5,5*e],[0,4,8*e],[-1,0,9*e],[1,-4,10*e]],2.6,1.6),fs(n,vo,[[1,-4,10*e],[4,-5,11*e],[7,-3,12*e],[8,1,12*e]],1.85,.65),n.stroke(fa,[8,0,12*e],[8,2,12*e]);else if(t==="ibex"){let i=[0,4,e*2.5];for(let s=1;s<=22;s++){const r=s*1.95/22,o=[-.24-15*(1-Ma(r)),4+15*cn(r),e*(2.5+.38*s)],a=2.44-.075*s;n.stroke(s<4?6899762:9265725,i,o,a+.08,a),s%2===0&&s<18&&n.oval(12817499,o[0]+Ma(r)*a*.74,o[1]+cn(r)*a*.74,o[2],1.01,1.14,a+.11),i=o}n.stroke(5585456,i,[-22,16,11*e])}else fs(n,7817521,[[0,4,2*e],[1,7,4*e],[-1,10,6*e],[-5,13,8*e],[-11,16,10*e]],1.95,1.45),fs(n,11301437,[[-11,16,10*e],[-16,19,11*e],[-18,22,11*e]],1.45,.61),fs(n,11102780,[[1,7,4*e],[6,8,5*e],[8,11,6*e]],1.55,.69),fs(n,12288073,[[-3,11,7*e],[-1,15,8*e],[-1,18,8*e]],1.54,.69),fs(n,11301437,[[-8,14,9*e],[-6,19,11*e],[-7,22,11*e]],1.66,.69),fs(n,12944452,[[-13,17,10*e],[-12,20,10*e],[-13,23,10*e]],1.5,.62),n.stroke(vo,[-16,19,11*e],[-20,19,13*e],1.05,.49),n.stroke(Vu,[1,5,3*e],[-1,9,5*e],1.26,1.06)}function av(n,t,e){const i=n==="muskox",s=n==="elk",[r,o,a,l]=rv[n],c=new gi,p=Qt(c),m=Qt(p);p.rotation.y=-va/2;const u=i?20.5:s?26:22.5,d=i?34:s?34.5:31;p.scale.setScalar(e*t/d);const g=Qt(m,i?11:10,i?2:3),_=Qt(g,i?10:s?11:8,i?1:s?10.2:7.75),f=Qt(m,i?-19:-16,3);ce(m,v=>{if(i){v.oval(o,-1,-1,0,20.8,11.3,9.9,2.66),v.oval(r,6,1,0,14.5,12,10.6,2.52),v.oval(a,-4,5,0,14.9,5.6,9.2),v.oval(l,-6,7.3,0,10.1,3.7,6.7);for(const y of Bt)for(let A=0;A<18;A++){const C=-18+A*2,T=y*(10.35-3.2*(fu(C)/19)**4),S=4.8+2.7*cn(A*.62)+.17*C,b=-13+1.95*Ma(A*2.7);v.stroke(A%3?r:o,[C,S,T-1*y],[C-.35,b,T],2.38,.61),v.stroke(A%4===0?4730668:6833462,[C,S,T],[C-1,S-5-A%4,T+1*y],1.53,.56),A<13&&v.stroke(a,[C,6,T-y*3],[C-1,2+2.1*Ma(A*1.5),T],1.51,.7)}}else{v.oval(r,-1,0,0,17.2,7.3,6.6,2.45),v.oval(a,-4,2,0,14.1,5.8,6.4),v.oval(l,-1,-4.6,0,12.4,3.5,5.6),v.oval(r,-10,0,0,8.7,7.6,6.55),v.oval(l,-15,1.2,0,4.2,5.3,5.55),v.oval(r,9,0,0,8,8.45,6.5),v.stroke(s?o:7684135,[9,7,0],[-13,7.5,0],1.2,.58);for(const y of Bt)v.stroke(a,[-12,5,y*4],[-2,5,y*5],1.21,.59),v.stroke(9327151,[8,-5,y*5],[-5,-5,y*5],1,.8),v.stroke(l,[-10,-3,y*5],[-12,2,6*y],1.21,.6)}}),ce(g,v=>{const y=_.position.x,A=_.position.y;v.stroke(s||i?o:r,[0,0,0],[y,A,0],i?9:6.4,i?6:3.6),v.stroke(i?r:s?7815211:a,[2,1,0],[y,A+1,0],i?7:5,i?5:3);for(const C of Bt)for(let T=0;T<5;T++){const S=T/5,b=i?11:s?6.8:4.9,R=C*((i?8:5)-S*2);v.stroke(T%2?s?7618088:r:o,[y*S,A*S+1,R],[y*S-2,A*S-b,R],i?2.95:1.96,.51)}}),ce(_,v=>{const y=i?6:4,A=i?3810600:s?8995621:r;v.oval(A,1,0,0,i?7:5.4,y+1,y),v.stroke(i?r:12023617,[3,-.5,0],[8,-3,0],i?5.4:3.25,i?3.8:2.35),v.oval(i?9593668:l,8,-3,0,3.65,i?3.55:2.46,i?4.5:2.85),v.oval(As,10,-2.3,0,1.95,i?2.3:1.4,i?3.5:2.18,2.8),v.box(fa,9,-4,i?-3:-2,11,-4,i?3:2),n==="ibex"&&(v.stroke(o,[5,-4,0],[4,-10,0],2.3,.61),v.stroke(fa,[6,-5,1],[4,-9,1],1.21,.64));for(const C of Bt)v.stroke(i?r:o,[-2,2,C*(y-1)],[-5,i?2:5,C*(y+4)],2.65,1),v.stroke(i?a:l,[-2,3,C*y],[-4,i?3:5,C*(y+3)],1.34,.49),v.stroke(i?a:l,[3,3,C*(y-1)],[7,0,C*(y-2)],1,.69),v.stroke(i?10251592:l,[3,-1,C*y],[7,-3,C*(y-2)]),v.box(As,2,0,C*y,4,1,C*y),v.box(16491316,3,0,C*y),v.box(16768923,2,1,C*y),i&&(v.box(As,3,0,6*C,5,2,6*C),v.box(Vu,4,1,6*C),v.box(vo,5,1,6*C)),v.box(1381147,11,-2,C*(i?3:1));ov(v,n)}),ce(f,v=>{v.stroke(i?o:l,[0,0,0],[-4,i?-7:s?-3:2,0],2.5,1.16),v.stroke(i?As:o,[-1,1,0],[-5,i?-9:s?-2:3,0],1.38,.63)});const h=(u-1.95)*.49,E=(u-1.95)*.51,x=Bt.flatMap(v=>Bt.map(y=>{const A=y===1,C=(A?1:-1)*(i?11.5:10),T=Qt(m,C,0,v*(i?6.2:4.1)),S=Qt(T,0,-h),b=Qt(S,0,-E),R=i?4.45:A?2.96:3.75;return ce(T,P=>{P.oval(r,0,-1,0,R+1,h*.77,R),P.stroke(i?o:r,[0,-1,0],[0,-h,0],R,R*.5),P.stroke(i?r:a,[-.3,2,R*v*.65],[.3,-h*.65,R*.67*v],R*.53,.45),P.oval(o,0,-h,0,R*.57,2.2,R*.56)}),ce(S,P=>{const U=i?2.3:1.6;P.stroke(i?l:o,[0,0,0],[0,-E,0],U+.24,U-.3),P.stroke(i?a:r,[.5,-1,v],[.5,-E*.57,v],U*.67,.65),P.oval(fa,0,-E+1,0,U+.1,1.64,U)}),ce(b,P=>{for(const U of Bt)P.oval(As,.76,-.9,U*.84,i?2.57:2.16,1.31,i?1.3:1.04,3.3);P.box(5718074,0,0,-1,2,0,1),P.box(fa,2,-1,0)}),{s:v,end:y,x:C,thigh:T,shin:S,foot:b}})),M=(v,y,A,C,T)=>{const S=u*(v==="walk"?1.1:i?1.47:1.86),b=T==null?A*(i?1.63:2.21)/t0(t*c.scale.y):T/(S*p.scale.x*c.scale.x),R=b*2*va,P=v==="dodge"?Jt(y,.03,.5,.96):0,U=C==null?0:Mo(C/((u+10)*p.scale.y*c.scale.y))-.72,D=(v==="walk"?.78:v==="run"||v==="charge"?1:0)*Ye(y*8)*Ye((1-y)*6),O=v==="charge"||v==="bite",z=O?Jt(y,.19,.6,.94):0,N=O?Jt(y,.6,.74,.98):0,V=O?Jt(y,0,.28,.58):0,j=v==="swipe"||v==="kick"?Jt(y,.07,.6,.98):0,Q=v==="hit"?Jt(y,0,.21,.94):0,Y=v==="hit"?Jt(y,.14,.5,1):0,K=v==="down"?1:v==="fall"?xl(y):0,ut=cn(A*2.4)*(1-K),ht=.028*D*cn(2*R)-.067*z+.14*Q+.25*j,q=u+.18*ut-D*(.96+.97*Ma(2*R))-(i?2.1:2.7)*V-1.1*z-2.4*P-2*Y;m.position.set(1.72*z+2.3*j-1.7*Q-1.4*V+.9*N,q*(1-K)+(i?14.42:7.9)*K+(i?13:19)*K*(1-K),2*P),m.rotation.set(1.53*K+.105*P,.115*Q+.17*P-.08*N,ht),g.rotation.z=.021*ut-.035*D-(i?.16:.48)*z-.12*V+.14*Q+.105*j-.19*K+.13*N+.14*U*z-.14*P,_.rotation.z=.02*ut-(i?.22:s?.37:.43)*z-.16*V+.09*j-.17*K+.19*N+.17*U*z-.09*Y,_.rotation.y=(i?.34:s?.13:.2)*(1-K)*(1-z)*(1-D)+.039*cn(A*1.4)*(1-K)+.12*Q,_.rotation.x=K*(i?-.5:-.73),f.rotation.y=.21*cn(3*A)*(1-K),f.rotation.z=-.17*D-.06*ut+.12*K;for(const{s:$,end:tt,x:lt,thigh:it,shin:gt,foot:Dt}of x){const k=_l(b+($===tt?0:.5),S,v==="walk"?.54:.4),Lt=k.lift*D,F=(tt*1.55+$*(tt>0?1.8:2.3))*(1-D)+k.x*D+1.4*V,G=q-2.5+lt*cn(ht)-Lt*(i?3.9:6);if(Hu(it,gt,Dt,F,G,h,E,-tt,k.pitch*D),it.rotation.z-=ht,tt===1){const B=j*($<0?1:.52);it.rotation.z+=(1.39-it.rotation.z)*B,gt.rotation.z+=(-.08-gt.rotation.z)*B,Dt.rotation.z+=(-1.13-Dt.rotation.z)*B}it.rotation.z+=K*(tt*.47+.16*$-it.rotation.z),gt.rotation.z+=K*(tt*.39-gt.rotation.z),Dt.rotation.z+=K*(-tt*.53-Dt.rotation.z)}};return M("idle",0,0),{root:c,pose:M}}function cv(n,t){const e=_i[n].shoulder/100;return n==="croc"?sv(t,e):av(n,t,e)}const vi=2431268,fn=4797242,ni=8463653,En=12468263,Sc=15029799,Oe=14584102,Qo=16763217,Ec=Os(16759861),ps=Os(16730891),Zs=1519426,yi=3624291,ro=6124676,If=10399674,ms=7845571,ta=11196630,bi=4685457,uo=15793407,ji=12836587,Zi=1275264,hr=1756354,fo=Os(5439474),sh=5389363;function rh(n,t,e,i,s,r,o){n.stroke(Zi,[t,e,i],[t+s,e+r,i+o],2.2,.4),n.stroke(hr,[t+1,e+1,i],[t+s,e+r,i+o],1.35,.4),n.stroke(fo,[t+1,e+2,i],[t+s,e+r,i+o])}const lv={head(n){n.oval(vi,0,0,0,4.7,5.3,4.3,3.5),n.oval(ni,-1,1,0,4.7,4.9,4.5,3.1),n.oval(En,0,3,0,4.7,3.3,4.1,3.6),n.oval(vi,3,0,0,2.3,2.7,4,3.3),n.stroke(fn,[4,3,0],[-6,5,0],2,.9),n.stroke(Sc,[3,5,0],[-5,6,0],1,.4);for(const t of Bt)n.stroke(Oe,[5,1,t],[1,3,4*t],1,1),n.stroke(Qo,[5,2,t],[2,3,4*t]),n.stroke(Os(16772488),[5,0,t],[5,0,t*3]),n.box(ps,4,0,4*t,3,0,4*t),n.stroke(En,[1,0,4*t],[4,-4,2*t],1.6,1),n.stroke(Qo,[2,-1,4*t],[4,-4,t]),n.stroke(fn,[0,1,4*t],[-4,4,5*t],1.3,.6),n.stroke(Oe,[0,1,5*t],[-6,4,5*t],1,.5),n.box(ps,0,1,5*t);n.oval(fn,4,-3,0,1.6,1.6,2.3),n.box(Oe,5,-4,-1,5,-3,1),n.box(vi,5,-3,0),n.box(Qo,5,1,0,5,4,0)},ribbon(n){n.stroke(ni,[1,0,0],[-4,2,0],2,1.6),n.stroke(En,[-3,2,0],[-9,1,0],1.7,.5),n.stroke(Sc,[-2,3,0],[-7,3,0],1,.5),n.stroke(Oe,[-2,0,0],[-7,-1,0])},chest(n){n.oval(fn,0,16,0,3.3,4.7,3.6),n.oval(vi,0,9,0,4.2,9.1,6,3),n.oval(ni,-.7,12,0,4.2,5,7.5,3);for(const t of Bt){n.oval(En,2.8,13,3.5*t,2.6,3.4,3.5,3.4),n.stroke(Sc,[5,13,2*t],[4,15,6*t],1.1,.4),n.stroke(Oe,[5,11,t],[4,13,6*t],1,.7),n.stroke(Qo,[5,10,t],[4,12,6*t]),n.stroke(ps,[5,12,2*t],[5,14,5*t]),n.stroke(Ec,[5,13,2*t],[4,15,4*t]);for(let e=0;e<3;e++){const i=4+e*2;n.stroke(e===2?En:ni,[4,i,t],[3,i+1,5*t],1,1),n.stroke(Oe,[4,i,2*t],[3,i+1,5*t]),n.stroke(fn,[-4,i,0],[-3,i+1,t*5],1,1)}n.stroke(En,[-4,15,2*t],[-5,9,5*t],1.2,.8),n.stroke(Oe,[-4,15,2*t],[-5,10,5*t])}n.stroke(vi,[5,9,0],[5,15,0],1.5,1),n.stroke(ps,[6,10,0],[6,14,1],1,.7),n.stroke(Ec,[6,10,0],[6,12,0]),n.oval(fn,0,17,0,4.2,1.4,5.9,3),n.box(Oe,3,17,-3,4,17,3)},belt(n){n.oval(vi,0,-1,0,4.5,4.2,5.6,3);for(const t of Bt)n.box(ni,-3,-5,4*t,3,0,5*t),n.box(En,-2,-3,5*t,2,-1,6*t),n.box(Oe,-2,-4,5*t,2,-4,6*t),n.stroke(fn,[-3,0,t*3],[-5,-7,4*t],1.9,1.1);n.box(fn,4,-5,-2,5,1,2),n.box(Oe,5,-5,-2,5,-5,2),n.oval(fn,0,1,0,5.5,1.7,6.4,4),n.box(Oe,5,0,-2,5,2,2),n.box(ni,6,1,-1,6,1,1),n.box(Ec,6,1,0)},scarf(n){n.stroke(ni,[0,0,0],[-6,-6,1],1.7,1.1),n.stroke(En,[-5,-6,1],[-10,-8,1],1,.5),n.stroke(Oe,[-3,-3,2],[-8,-7,2])},arm(n,t){n.oval(vi,0,-5,0,2.6,5.4,2.5),n.oval(fn,0,-1,0,3.8,4.4,3.4,3),n.oval(Oe,0,-1,0,4.1,3.1,3.7,3),n.oval(ni,0,.4,0,4.2,3,3.9,3),n.oval(En,0,1,t,3.8,2.6,3.3,3),n.stroke(Sc,[2,2,3*t],[-2,2,3*t],1,.4),n.stroke(Oe,[2,-1,4*t],[-3,1,4*t]),n.stroke(ps,[2,0,4*t],[-2,2,4*t]),n.oval(ni,0,-5,0,2.8,1.6,2.6,3.5),n.box(Oe,-1,-6,2*t,1,-6,2*t)},fist(n,t){n.oval(fn,0,-3,0,3.1,5,3,3.5),n.oval(ni,0,-4,0,3.3,3.4,3.2,3),n.oval(En,0,-3,0,3.2,2.2,3.3,3),n.oval(Oe,0,-6,0,3.3,1.2,3.2,4),n.stroke(ps,[-1,-5,3*t],[1,-3,3*t],1,.5),n.stroke(Ec,[0,-4,4*t],[-1,-2,3*t]),n.oval(vi,0,-9,0,2.9,2.8,2.8,4),n.box(En,-2,-10,-2,2,-8,2),n.box(fn,2,-9,-2*t,3,-8,-t);for(let e=-2;e<=2;e+=2)n.box(Oe,-2,-11,e,1,-10,e),n.box(Qo,1,-11,e);n.box(ps,-1,-8,2*t,1,-8,2*t)},thigh(n,t){n.oval(vi,0,-6,0,3,6.7,2.8,3.1),n.oval(fn,.5,-6,1*t,2.8,4.5,2.3,3),n.stroke(En,[1,-4,3*t],[2,-8,2*t],1,.6),n.box(Oe,2,-8,2*t)},shin(n,t){n.oval(fn,0,-6,0,2.5,6.4,2.5,3.5),n.oval(ni,.5,-5,0,2.6,4.3,2.8,3.5),n.oval(En,1,-.3,0,2.5,2.8,2.8,3),n.stroke(Oe,[3,-1,0],[2,-8,0],1.2,.6),n.stroke(ps,[1,-2,2*t],[1,-7,2*t]),n.oval(Oe,0,-9,0,2.6,1.2,2.4,3.4)},foot(n){n.oval(fn,1,-.4,0,4.7,2.1,2.5,3.8),n.box(vi,-2,-2,-2,5,-2,2),n.box(En,3,-1,-2,5,0,2),n.box(Oe,5,-1,-2,5,-1,2)}},hv={head(n){n.oval(bi,0,0,0,4.9,5.1,4.7,3.2),n.oval(ms,2,0,0,3,4.3,4.4,3.6),n.oval(ta,3,-2,0,2.2,2.6,3.1,3),n.box(bi,5,-3,-2,5,-3,2),n.box(ta,5,-1,-1,6,0,1);for(const t of Bt){n.box(Zs,4,0,t,5,1,3*t),n.box(fo,5,0,2*t,5,0,3*t),n.stroke(ji,[5,1,t],[3,2,4*t],1.2,.6),n.box(bi,0,-1,4*t,1,1,5*t),n.stroke(uo,[1,1,4*t],[2,-3,4*t],1.4,1.2),n.stroke(ji,[2,-3,4*t],[4,-6,2*t],1.7,.7),n.stroke(uo,[4,-4,2*t],[4,-6,0],1.6,.6),n.stroke(ji,[-2,3,4*t],[-4,-1,4*t],1.6,1.2),n.box(Zi,-4,-2,4*t,-3,-2,5*t);for(let e=0;e<4;e++)n.oval(oh(e),4+e%2,-3-e*2,3*t,1.35,1.65,1.35);n.box(Zi,4,-8,2*t,5,-8,4*t),n.box(hr,5,-8,4*t)}n.oval(ji,-2,2,0,4.3,4,4.7,3);for(let t=-2;t<=2;t++)n.stroke(oh(t),[2,4,t*2],[-5,5-Math.abs(t),t*2],1.6,1);n.oval(uo,-2,5,0,4,1.7,2.3),n.stroke(uo,[1,4,2],[4,2,3],1.4,.6)},ribbon(n){for(const t of Bt){for(let e=0;e<8;e++){const i=-1-Math.round(e*1.1),s=1-2*e,r=t*(2+e%2)+1;n.oval(oh(e),i,s,r,1.8,1.7,1.7),(e===1||e===4||e===6)&&n.oval(Zi,i,s-.8,r,1.9,.9,1.6,3)}n.stroke(uo,[-9,-13,3*t+1],[-10,-16,4*t+1],1.7,.6)}},chest(n){n.oval(bi,0,16,0,3.8,4.6,3.8),n.oval(bi,0,9,0,4.8,8.1,6.5),n.oval(ms,0,12,0,4.9,5.7,8.4),n.oval(ms,1,5,0,3.2,5.8,4.9);for(const t of Bt){n.oval(ta,3,12,3.6*t,2.7,3.3,3.7,3),n.stroke(ji,[5,14,t],[3,15,t*6]),n.oval(ms,-2,10,5*t,2.7,5,2.9);for(let e=4;e<=8;e+=2)n.oval(ms,4,e,1.5*t,1.3,1.1,1.6);n.stroke(yi,[-4,8,3*t],[-4,15,6*t],2,2.5),rh(n,-4,14,5*t,-1,5,2*t)}for(let t=3;t<17;t++){const e=Math.round(-5+(t-3)*.81),i=t<10?5:t<15?6:4;n.box(Zs,i-1,t,e-2,i,t,e+1),n.box(yi,i,t,e-1,i,t,e),n.box(ro,i,t,e+1)}n.oval(yi,5,13,4,2,3,3,3),n.oval(Zi,7,13,4,1.1,2,2),n.box(fo,8,12,4,8,14,4),n.box(hr,8,13,3,8,13,5)},belt(n){n.oval(Zs,0,-1,0,4.9,4.3,6.4,3),n.oval(sh,0,1,0,5.1,2.6,6.6,3.8),n.box(Zi,4,-6,-3,5,1,3);for(const t of Bt)n.stroke(ro,[3,0,5*t],[2,-5,6*t],2,1.6),n.stroke(yi,[0,0,6*t],[-1,-4,6*t],1.6,1.4),n.stroke(hr,[5,-4,3*t],[5,-7,t]),n.box(ji,-2,1,6*t,2,1,6*t);n.oval(yi,5,1,0,1.8,2.1,2.6,3),n.box(hr,7,0,0,7,2,0),n.box(fo,7,1,0)},scarf(n){n.stroke(Zi,[0,0,0],[-3,-8,0],1.9,.7),n.stroke(bi,[-1,0,-2],[-6,-7,-2],1.5,.5),n.stroke(ji,[-3,-5,1],[-4,-8,0])},arm(n,t){n.oval(ms,0,-4,0,3.6,5.9,3.2),n.oval(ta,1,-5,t,2.5,3.7,2.2),n.oval(Zs,0,-.8,0,4.7,4.1,4.6,3),n.oval(yi,0,.6,0,4.8,4.1,4.3,3.1),n.oval(ro,-1,2,t,3.6,2.4,3.4,3),n.stroke(If,[3,1,3*t],[0,3,4*t],1,.5),n.stroke(hr,[2,0,4*t],[-2,-2,4*t]),rh(n,-1,2,t*2,-3,t>0?6:4,2*t),rh(n,1,2,3*t,0,4,2*t),n.oval(sh,0,-7,0,3.1,1.3,2.8,3)},fist(n,t){n.oval(bi,0,-.5,0,2.8,3.4,2.8),n.oval(Zs,0,-4,0,3.5,3.7,3.6,3),n.oval(yi,0,-4,0,3.7,2.6,3.6,3.5),n.oval(ro,0,-4,3*t,2,2.4,1.3,3),n.stroke(hr,[0,-6,t*4],[1,-4,t*4]),n.stroke(fo,[1,-4,t*4],[0,-2,t*4]),n.oval(ms,.3,-9,0,3.1,2.7,2.9,3.5),n.box(ta,-2,-11,-2,1,-10,2);for(const e of[-1,1])n.box(bi,1,-11,e,1,-10,e);n.box(bi,2,-9,-2*t,3,-8,-t),n.box(ji,-1,-11,0,1,-11,1)},thigh(n,t){n.oval(yi,0,-4,0,3.5,5.3,3.5),n.oval(bi,0,-8,0,3.1,4.7,2.9),n.stroke(ms,[2,-5,t*2],[2,-10,t],1.4,.6)},shin(n,t){n.oval(Zs,0,-6,0,3.1,6,3,3.5),n.oval(yi,0,-5,0,3.1,4.4,3.3,3.4),n.oval(ro,1,0,0,3.2,2.7,3.1,3),n.stroke(If,[3,1,0],[3,-7,0],1,.6),n.stroke(Zi,[1,-2,t*3],[0,-6,t*3],1,.5),n.box(fo,1,-4,3*t),n.oval(sh,0,-9,0,2.8,1.6,2.9,3.5)},foot(n){n.oval(yi,1,-.5,0,5,2.2,2.9,3.4),n.box(Zs,-3,-2,-2,5,-2,2),n.box(ro,3,-1,-2,5,0,2),n.box(Zi,2,0,-2,2,0,2)}};function oh(n){return n%2?uo:ji}const oo=2103076,Si=4268340,gs=7746359,ah=11947571,uv=11820094,ea=14123601,ch=15902827,Uf=16763020,dv=10239801,ao=1384501,wc=2372690,Nf=3556707,Tc=4859441,on=553084,ii=1415322,Ks=5231550,_s=1196882,Ei=13073458,wn=16764256,kf=16772552,fv=14991255,pv={head(n){n.oval(uv,0,0,0,4,4.65,3.95,3),n.oval(ea,1,.4,0,3.75,4.45,3.6,3.3),n.box(ch,3,-2,-3,4,2,3),n.box(ch,3,-3,-2,4,-3,2),n.box(ea,3,-4,-1,4,-4,1),n.box(dv,4,-3,-1,4,-3,1),n.box(Uf,5,-1,0),n.box(ea,4,-2,0);for(const t of Bt)n.box(oo,4,0,t,4,1,3*t),n.box(kf,4,0,t),n.box(_s,4,0,2*t),n.box(oo,3,1,4*t),n.box(gs,4,2,2*t,4,2,3*t),n.box(Uf,4,-1,2*t),n.box(ea,4,-1,3*t),n.box(ch,1,-1,4*t,1,0,4*t),n.box(wn,1,-2,4*t),n.box(ii,1,-3,4*t);n.oval(Si,-1,2.6,0,4.7,3.7,4.45,2.9),n.oval(oo,-2,.3,0,3.45,3.5,4.15,3),n.oval(gs,-.8,4,0,4.4,2.1,3.95);for(const t of Bt)n.stroke(Si,[3,4,t],[1,3,4*t],1.65,1.15),n.stroke(gs,[3,5,t],[-3,5,3*t],1.3,.6),n.stroke(ah,[1,5,3*t],[-2,5,3*t]),n.stroke(Si,[2,3,4*t],[3,-1,4*t],1,.65),n.stroke(gs,[3,2,4*t],[3,-2,4*t]),n.box(Si,3,-3,4*t),n.stroke(on,[3,3,4*t],[-3,3,4*t]),n.box(wn,2,3,4*t),n.stroke(Si,[-4,3,3*t],[-3,-2,3*t],1.8,.7),n.box(on,3,3,3*t,4,3,3*t);n.box(ii,4,3,-2,4,3,2),n.box(wn,4,3,0,4,4,0),n.box(Si,3,4,-3,4,5,-1),n.box(gs,2,5,-2,3,6,1),n.box(ah,2,6,0)},ribbon(n){n.stroke(Si,[0,0,0],[-4,0,0],2.1,2.6),n.stroke(Si,[-4,0,0],[-7,-4,0],2.55,2.2),n.stroke(oo,[-7,-4,0],[-9,-10,0],2.1,1.6),n.stroke(Si,[-9,-10,0],[-12,-12,1],1.7,.5),n.stroke(gs,[-4,1,1],[-7,-4,2],1.75,1),n.stroke(gs,[-7,-4,2],[-9,-9,2]),n.stroke(ah,[-4,2,1],[-6,0,2]),n.stroke(gs,[-3,1,-2],[-6,-3,-2]),n.stroke(Si,[-5,-1,-1],[-5,-7,-2],1.1,.7),n.box(Ei,-2,-2,-2,-1,2,2),n.box(wn,-2,1,-2,-1,2,2),n.box(ii,-1,-1,-2,-1,0,2)},chest(n){n.oval(ea,0,16,0,2.5,3.9,2.4),n.oval(wc,-.3,10,0,3.8,7.25,5.35,3),n.oval(_s,0,6,0,3.15,6,4.45,3),n.oval(on,0,12.5,0,4.22,4.5,6.4,3.2),n.oval(ii,1,13,0,3.35,3.9,5.9,3);for(const t of Bt)n.stroke(ii,[2,5,3*t],[3,11,5*t],1,1.15),n.stroke(Ks,[4,14,3*t],[3,15,5*t]),n.stroke(wn,[3,16,4*t],[4,12,t]),n.stroke(Ei,[-3,16,4*t],[-4,12,t]),n.stroke(on,[2,15,5*t],[-3,14,5*t],1.75,1),n.box(_s,-2,15,6*t,2,16,6*t),n.box(wn,-2,16,6*t,2,16,6*t);n.stroke(_s,[3,16,3],[4,9,-3],1.3,1),n.stroke(wn,[4,16,3],[5,11,-2]),n.stroke(Ks,[4,10,-2],[3,7,-4]),n.oval(ao,0,16.65,0,3.45,1.25,3.7,3.5),n.box(ii,3,16,-2,3,17,2),n.box(wn,4,16,0);for(const t of[4,6,8])n.box(ao,3,t,-2,3,t,2),n.box(Ei,3,t,0)},belt(n){n.oval(wc,0,-1.1,0,4.25,3.8,5.9,3.15);for(const t of Bt)n.oval(_s,0,-2,4*t,3.65,3.55,2,3.3),n.box(on,-2,-5,6*t,2,-2,6*t),n.box(Ei,-2,-5,6*t,2,-5,6*t),n.box(wn,0,-4,6*t),n.stroke(ii,[3,-1,4*t],[2,-5,5*t]);n.oval(Tc,0,1,0,4.5,2.05,5.85,3.9),n.oval(on,0,2.55,0,4.1,1.35,5.65,3.9),n.box(Ei,4,0,-4,4,0,4),n.box(wn,5,0,-1,5,2,1),n.box(on,5,1,0),n.box(Ks,4,3,-2,4,3,2)},scarf(n){n.stroke(_s,[0,0,0],[-3,-3,1],1.65,1.5),n.stroke(ii,[-3,-3,1],[-7,-7,1],1.55,1.35),n.stroke(Ks,[-2,-1,2],[-6,-6,2]),n.stroke(wn,[-7,-6,2],[-6,-8,2]),n.stroke(on,[-2,-1,0],[-8,-4,-1],1.2,.6)},arm(n,t){n.oval(ao,0,-4,0,2.28,5.7,2.14),n.oval(Nf,.35,-4,0,1.9,3.65,2),n.oval(on,0,0,0,2.88,2.9,2.7),n.oval(ii,0,.8,.35*t,2.74,2.12,2.7),n.oval(Ei,0,-1.4,0,2.89,.79,2.74,4),n.box(Ks,-1,2,2*t,1,2,2*t),n.box(wn,1,-1,2*t),n.box(_s,-1,-6,2*t,1,-5,2*t)},fist(n,t){n.oval(wc,0,-.8,0,2.05,2.9,2),n.oval(Tc,0,-4,0,2.2,3.3,2.12,3.5),n.oval(Ei,0,-2,0,2.3,1.1,2.15,4),n.box(wn,-1,-2,2*t,1,-2,2*t),n.stroke(ii,[-1,-3,2*t],[1,-5,2*t]),n.oval(fv,0,-6,0,2.15,1.75,2.15,3),n.oval(oo,.2,-8.5,0,2.2,2.1,2,3.6),n.box(kf,-1,-7,-2,1,-6,2),n.box(ii,-1,-10,-1,1,-8,2),n.box(Ks,-1,-10,-1,0,-10,1),n.box(on,1,-9,-2*t,2,-8,-t)},thigh(n,t){n.oval(ao,0,-5,0,2.85,6.9,2.82,2.8),n.oval(wc,.6,-6,0,2.3,5.45,2.65),n.stroke(Nf,[0,-3,3*t],[0,-7,2*t]),n.stroke(on,[1,-5,2*t],[1,-10,2*t]),n.oval(_s,0,-10,0,2.08,1.6,2.04,3)},shin(n,t){n.oval(ao,0,-5.5,0,2,6.7,1.97),n.oval(Tc,-.42,-6.1,0,2.18,4.8,2.05,3),n.oval(on,1,0,0,1.7,2.2,2.05),n.oval(Ei,0,-2.45,0,2.16,.93,2.15,3.4),n.stroke(Ei,[2,-2,0],[2,-8,0]),n.box(on,-1,-9,2*t,1,-9,2*t),n.box(Ks,1,-9,2*t),n.stroke(on,[-1,-4,2*t],[1,-6,2*t]),n.stroke(on,[-1,-6,2*t],[1,-8,2*t])},foot(n){n.oval(Tc,1,-1,0,3.8,1.5,2,3.5),n.box(oo,-2,-2,-2,4,-2,2),n.box(ao,3,-1,-1,5,-1,1),n.box(Ei,3,-1,-2,3,0,2),n.box(on,-1,-1,-2,0,0,2),n.box(wn,3,0,0)}},Tn=9868442,ci=6841714,gn=12632779,Un=16183521,mn=3420732,nl=11768695,mv=5326663,Js=2235428,gv=[Tn,ci,gn,Un,mn];function _v(n){n.oval(ci,-2,-1,0,20,10.3,9.4),n.oval(Tn,-2,.3,0,20.2,10.5,10.3),n.oval(Tn,-13,-.2,0,9.6,10.3,9.4),n.oval(Tn,11,-.3,0,9.5,10.3,10),n.oval(gn,-2,4.7,0,18.3,5.95,9.55),n.oval(Tn,12,3,0,10.5,7.6,10.1),n.oval(gn,11,6,0,8,4.27,9),n.oval(Un,15,-1,0,6.4,8.9,8),n.oval(nl,-3,-7,0,16,4.5,8.6);for(const t of Bt){for(let e=-16;e<=13;e+=3){const i=(e<-11?8:9)*t;n.stroke(e%2?Tn:nl,[e,-3,i],[e-2,-9+Math.sin(e),i-t],2.1,.5),n.stroke(e%2?gn:Tn,[e,3,i],[e-2,-2,i+t],1.65,.5)}for(const e of[-15,-10,-5,0])n.stroke(ci,[e,8,6*t],[e-2,4,9*t],1,.4),n.stroke(ci,[e-2,4,9*t],[e-3,0,(e<-12?9:10)*t]);n.stroke(Un,[16,2,7*t],[13,-6,9*t],3,.5),n.stroke(gn,[13,5,8*t],[8,0,11*t],2.5,.5),n.stroke(gn,[8,6,8*t],[4,2,10*t],1.6,.5),n.stroke(ci,[-4,4,10*t],[-7,2,10*t]),n.stroke(gn,[-12,6,t*8],[-19,2,t*8],1.8,.6),n.stroke(Tn,[-14,4,t*8],[-19,-2,t*9],2.2,.6),n.stroke(ci,[-13,5,t*9],[-16,2,t*10],1,.4),n.stroke(ci,[0,5,t*10],[-4,0,t*11],1,.4),n.stroke(gn,[-1,4,t*10],[-6,0,t*11],1.1,.4),n.stroke(gn,[3,3,t*10],[0,-1,t*11],1,.5)}}function xv(n){n.oval(Tn,1,.3,0,8,7.4,8.7),n.oval(gn,3,2,0,6.4,5.6,8),n.oval(Tn,6,1,0,4,5.7,7.1,2.8),n.oval(gn,6,3,0,3.6,4,6.6),n.oval(Un,6,-3,0,3.6,3.3,7.2);for(const t of Bt)n.oval(mn,.2,4.5,t*8.5,2.45,2.95,3),n.oval(gn,1,4.8,t*8.5,2.1,2.55,2.6),n.oval(mv,2.2,4.6,t*9,1.2,1.75,1.7),n.box(nl,3,4,t*9,3,5,t*9),n.stroke(Tn,[3,1,t*6],[-1,-2,t*11],3.8,.6),n.stroke(gn,[5,0,t*7],[1,-5,t*10],3.2,.7),n.stroke(Un,[6,-2,t*6],[2,-6,t*8],2.9,.55),n.stroke(Un,[8,0,t*5],[3,-2,t*10],2.45,.7),n.stroke(Un,[7,0,t*7],[4,-4,t*11],2.2,1.2),n.stroke(gn,[5,-2,t*8],[2,-6,t*10],2.25,.7),n.stroke(mn,[9,1,t*6],[5,0,t*11],1.15,1),n.stroke(mn,[5,0,t*11],[1,-1,t*11],1.1,.4),n.stroke(mn,[9,-1,t*5],[6,-3,t*11],1.15,1.1),n.stroke(mn,[6,-3,t*11],[3,-4,t*11],1.12,.55),n.stroke(Un,[8,-3,t*6],[4,-5,t*9],1.2,.35),n.stroke(Un,[9,1,t*3],[9,0,t*6],1.2,.6),n.box(Js,9,1,t*2,10,3,t*6),n.box(Js,9,2,t*7,9,3,t*7),n.box(Os(16363067),10,2,t*3,10,2,t*6),n.box(Os(16764770),10,1,t*3,10,1,t*5),n.box(Js,10,2,t*4),n.box(Un,10,2,t*6),n.box(Un,10,0,t*3,10,0,t*5),n.stroke(Un,[10,3,t*2],[8,5,t*6],1,.65),n.stroke(mn,[10,3,t*3],[9,4,t*6]),n.box(ci,9,5,t*2),n.box(mn,8,6,t*4),n.box(mn,6,7,t*2),n.box(mn,4,7,t*4),n.box(mn,4,6,t*6),n.box(mn,7,5,t*6);n.oval(nl,9,1,0,1.6,3.1,2.15),n.oval(Js,9,-3,0,2.5,1.25,4,3);for(const t of Bt)n.oval(Un,9.7,-1.6,2*t,2.15,1.7,2.4,2.8),n.box(ci,11,-2,t*3),n.box(ci,11,-1,t*4),n.box(16775131,11,-3,t*3,11,-4,t*3);n.box(Js,11,0,-2,12,0,2),n.box(Js,12,-1,-1,12,-1,1),n.box(Js,12,-2,0),n.box(9988960,12,0,-1,12,0,1)}function Mv(n,t){if(!t){n.stroke(Tn,[0,0,0],[-8,-4,0],3.5,3.85),n.repaint(e=>e===-6||e===-5?mn:void 0);return}n.stroke(Tn,[0,0,0],[-6,-4,0],3.8,4),n.stroke(Tn,[-6,-4,0],[-14,-4,1],4,3.6),n.repaint((e,i)=>{if(e<=-14||e<=-1&&(1-e)%4===0)return mn;if(i<-5)return ci;if(i>-2)return gn})}const{abs:Ac,sin:wi,cos:Ff,floor:vv,round:na}=Math,si=2169375,lh=2497310,hh=16774093,yv={tiger:[16024101,12801305,16755782,16772550,2365724],leopard:[14587699,11232803,16105311,16771764,3416092],jaguar:[12679715,8798749,15376445,16044946,2431256],cheetah:[15381075,11367213,16700535,16772547,3547680],cougar:[12814930,9917236,15314021,16768686,4533028],snow:[13093327,9673902,15198175,16775916,4409432],manul:gv,lynx:[12420182,8999484,14855536,16770760,3810594],wolf:[8421250,5065556,10855843,15655108,3551805],hyena:[11896654,7620913,13409374,15319685,4993061],jackal:[13859380,9717025,15247182,16768929,4798777],blackbear:[3025718,1710113,4735820,16770999,1512474],polar:[15657433,12699598,16775393,14739439,2500142],wolverine:[5519404,3417642,7753784,13802339,2563619]},bv={tiger:[20,30.5,19,4.5,1.1,7.6,3.8],leopard:[20,29.5,19,4,.95,6.3,3.1],jaguar:[18,28.5,17,4,1.12,7.7,3.9],cheetah:[24,32.5,20,4,.8,5.1,2.5],cougar:[21,30.5,19,4,.96,6.3,3.25],snow:[18,28.5,18,4,1.02,7.4,3.65],manul:[15.5,26.5,18,5.6,1.03,10,3.35],lynx:[22,31.5,17,5,.97,6.2,3.1],wolf:[22,32.5,18,5,.96,6.6,3.15],hyena:[21,32.5,17,2,1.01,7.2,3.55],jackal:[22,31.5,18,5,.91,5.7,2.65],blackbear:[19,30.5,17,3,1.04,9.3,4.35],polar:[19,30.5,21,3,.98,9.7,4.65],wolverine:[14,23.5,17,2,.93,7.3,3.35]};class Sv{constructor(t){this.id=t;const e=_i[t];this.height=e.shoulder/100,this.colors=yv[t],this.dimensions=bv[t],this.headScale=this.dimensions[4],this.width=this.dimensions[5],this.radius=this.dimensions[6],this.cat=e.family==="cat",this.hound=e.family==="canine",this.ursine=e.family==="bear",this.narrow=t==="jackal"||t==="cheetah",this.deepFur=t==="manul"||t==="snow"||t==="lynx"||t==="wolf",this.longJaw=this.hound||t==="polar",this.rump=t==="hyena"?-3.5:t==="cougar"||t==="cheetah"?1.5:0,this.snout=t==="manul"?12.5:this.cat?13.5:this.longJaw?16.5:14.5,this.forward=e.front/(this.dimensions[2]+this.headScale*(this.snout+(this.cat?.33:-.08)))}id;colors;height;dimensions;cat;hound;ursine;narrow;deepFur;longJaw;headScale;width;radius;rump;forward;snout;markings(t,e=0,i=!1){const{id:s}=this,[,r,,o,a]=this.colors;if(s==="manul"){i&&t.repaint((l,c,p,m)=>{if(c===-4||c===-7&&l<1)return r;if(m===this.colors[2]&&Ac(p)>=2&&c<=1)return this.colors[0]});return}s==="cougar"||s==="wolf"||s==="jackal"||this.ursine||s==="wolverine"||t.repaint((l,c,p,m)=>{const u=p>0?1:-1;if(m===o||!i&&c<-5||i&&c<-9)return;if(s==="tiger"){const A=l+e+.33*u,C=A+.42*wi(A*.47+c*.67)+.26*c*wi(A*.27),T=(C+72)%5.65,S=-4+2.5*wi(vv((C+72)/5.65)*2.7);return i?Ac(l)<2.7&&Ac(p)>1&&(c+15+.5*l+u*.4)%4.5<1.5?a:void 0:c>=S&&(T<.85+(c-S)*.13||T>3.8&&T<4.85&&c>3.1+wi(A*1.5))?a:void 0}const d=s==="leopard"||s==="jaguar"||s==="snow",g=(s==="jaguar"?6.2:s==="snow"?5.6:d?5:s==="lynx"?5.2:3.9)*(i?.85:1),_=l+e+.24*c+.4*wi(c*1.4+p*.4),f=c+(i?.1:-.42)*Ac(p)+.35*Ff(l*.8),h=na(f/(g*.86)),E=na((_+h%2*g*.5)/g),x=h*17+E*31+u*5,M=_-(E-h%2*.5)*g+wi(x)*g*.1,v=f-h*g*.86+Ff(x*7)*g*.09,y=(M*M+v*v*1.16)/(g*g);if(!(s==="lynx"&&wi(x)<.25)&&!(s==="hyena"&&c>5)){if(!d||i&&c<-4)return y<(s==="lynx"?.032:.064)?a:void 0;if(!(y>.154+.023*wi(x+v))){if(s==="jaguar"&&y<.013)return a;if(y<(s==="jaguar"?.06:.039))return s==="snow"?r:this.colors[0];if(!(s!=="jaguar"&&wi(x)>.45&&M>0&&v<0))return a}}})}body(t){if(this.id==="manul")return _v(t);const{id:e,width:i,rump:s,narrow:r,ursine:o}=this,[a,l,c,p,m]=this.colors,u=this.dimensions[1]-this.dimensions[0]-.5,g=o||e==="jaguar"||e==="wolverine"?10:r?5.5:7.5;t.oval(l,-2,s*.5,0,18.5,g,i*.89),t.oval(a,-5,1.9+s*.5,0,15.5,u-2.6,i*.92),t.oval(a,-13,s,0,8.5,7.5+i*.12,i),t.oval(c,-12,3+s,0,7.5,5,i*.82),t.oval(a,7,.1,0,12,u,i*1.05),t.oval(c,7,4,0,11,u-4,i*.96),t.oval(a,10,-2,0,8.5,g-.3,i),(this.cat||this.hound)&&(t.oval(p,6,-g+.6,0,10.4,2.5,i*.69),t.oval(p,14,-2,0,5.3,6,i*.75),t.oval(a,14,2,0,7.4,6.9,i));const _=this.dimensions[2],f=this.dimensions[3];if(t.stroke(a,[10,1,0],[_,f,0],i+.3,i*.91),e==="cheetah"&&(t.oval(a,8,-3,0,7.7,6.4,5.6),t.oval(p,10,-7,0,5,2.6,4.5)),e==="wolf"||e==="jackal"||e==="hyena"){const h=e==="hyena",E=e==="jackal";t.oval(m,-3,4+s*.5,0,15.5,4,i*.82);for(let x=-15;x<=11;x+=2){const M=na(5+(x+14)*.13+(h?x*.15:.1));t.stroke(h?l:m,[x,M,0],[x-3,M+(h?4:1.5)+wi(x),0],2,.5);for(const v of Bt){const y=M-(E?3:2.4),A=na(i*.72)*v;t.stroke(x%4===1?l:m,[x,y+1,A],[x-3,y-2,A+v],1.7,.35)}}if(!h)for(const x of Bt)t.stroke(p,[15,2,4*x],[12,-8,3*x],3,.8),t.stroke(c,[12,5,5*x],[6,0,7*x],2.5,.5),t.stroke(a,[10,1,5*x],[7,-3,6*x],2,.4)}if(this.deepFur||e==="tiger")for(const h of Bt)t.stroke(a,[16,4,5*h],[11,-3,7*h],3,.5),t.stroke(c,[14,6,5*h],[10,3,7*h],2,.5),t.stroke(p,[17,-2,4*h],[14,-7,5*h],2,.7);if(o)if(t.oval(a,-7,0,0,16,10,i),t.oval(l,0,-4,0,17,7.5,i*.9),t.oval(a,8,1,0,11,10.3,i*1.04),t.oval(c,-4,5,0,16,5.2,i*.82),e==="blackbear"){t.oval(a,12,1,0,7,9.3,8);for(const h of Bt)t.stroke(p,[17,3,6*h],[19,-3,0],1.5,1.1),t.stroke(c,[11,7,h*6],[7,4,9*h],1.6,.6)}else t.stroke(a,[9,1,0],[22,3,0],9,6.5),t.stroke(c,[9,7,0],[22,7,0],3.7,2.9),t.stroke(l,[13,-5,0],[21,-2,0],3,2.5);if(e==="wolverine"){t.oval(a,0,-1,0,19,8.7,7.5);for(const h of Bt)t.stroke(p,[14,4,5*h],[-3,1,7*h],1.4,2),t.stroke(p,[-3,1,7*h],[-17,5,5*h],2,1.6),t.stroke(l,[12,-2,6*h],[-11,-3,6*h],2.3,2.7)}this.markings(t)}face(t){if(this.id==="manul")return xv(t);const{id:e,cat:i,hound:s,ursine:r}=this,[o,a,l,c,p]=this.colors,m=e==="lynx",u=e==="hyena",d=e==="polar",g=e==="wolverine",_=e==="jaguar"||e==="tiger"||e==="snow"||u,f=_?7:6;if(t.oval(o,2,1,0,8,7.3,f+.35,2.55),t.oval(l,4,2,0,6.6,5.6,f,2.5),(s||d)&&t.oval(o,-1,1,0,6.2,6.7,6.6),i){t.oval(o,6,1,0,5.4,5.7,f-.2,2.7),t.oval(l,8,1,0,3.8,5,4.4);for(const x of Bt){if(t.oval(c,7,-.9,x*(f-2),3.8,2.8,2.6),(m||e==="snow"||e==="tiger")&&(t.stroke(c,[6,0,x*5],[1,-4,x*(m?10:8)],2.8,.4),t.stroke(c,[5,-1,5*x],[3,-6,7*x],2.3,.6),t.stroke(l,[5,2,6*x],[1,1,8*x],1.6,.4)),m?(t.stroke(p,[1,5,5*x],[0,12,6*x],3,.5),t.stroke(si,[0,11,x*6],[-2,16,7*x],1,.4),t.stroke(c,[3,5,5*x],[1,10,6*x],1.5,.5)):(t.oval(p,1,7,5*x,2.3,2.9,2.6),t.oval(e==="snow"?c:l,2.5,7,5*x,1.5,2.3,2),t.oval(a,3.5,7,5*x,1.2,1.7,1.4),t.box(c,-1,7,5*x,-1,8,5*x)),e==="tiger")t.stroke(p,[6,5,5*x],[1,3,7*x],1.3,.4),t.stroke(p,[7,2,6*x],[2,0,8*x],1,.4),t.stroke(p,[7,0,6*x],[3,-2,8*x]),t.stroke(p,[5,7,2*x],[8,5,x],1,.4),t.stroke(p,[1,6,3*x],[3,7,x]);else if(e!=="cougar"){for(let y=0;y<4;y++)t.box(p,3+y,4+y%2,x*(f-1)),t.box(p,2+y,6+y%2,3*x);t.box(p,5,1,f*x,6,1,f*x)}t.stroke(c,[10,4,x*2],[7,5,5*x],1,.5);const M=_?6:5,v=Os(e==="snow"?8121082:e==="jaguar"?13362491:16761642);t.stroke(si,[11,3,2*x],[8,4,M*x],1,.65),t.box(si,9,1,(M-1)*x,10,3,M*x),t.box(si,11,2,2*x,11,3,(M-1)*x),t.box(v,10,2,M*x),t.box(v,11,2,(M-1)*x),t.box(c,9,0,x*M,10,0,x*M),t.box(p,8,3,x*M),e==="tiger"&&(t.stroke(p,[4,8,x*2],[9,6,x],1,.45),t.stroke(p,[4,7,x*5],[9,5,x*2]),t.stroke(p,[6,4,x*7],[3,5,x*7]),t.stroke(c,[8,4,x*6],[10,4,x*3])),e==="cheetah"?t.stroke(si,[10,2,4*x],[11,-2,4*x],1,.6):t.stroke(a,[11,1,3*x],[11,-1,4*x])}t.oval(si,10,-3,0,3.5,1.5,4,3);for(const x of Bt)t.oval(c,10.5,-1.5,2*x,2.7,2.2,2.4,2.6),t.box(a,10,-1,4*x),t.box(a,11,-2,4*x),e==="cougar"&&t.stroke(p,[12,0,2*x],[12,-2,4*x]),t.box(hh,12,-3,3*x,12,-5,3*x);t.oval(lh,12.5,0,0,1.25,1.05,2.3,3),t.box(lh,13,-2,0),(e==="tiger"||e==="snow")&&t.box(11364704,13,1,-1,13,1,1);return}const h=this.longJaw?16:14,E=g?9461824:u?p:e==="blackbear"?12027224:c;for(const x of Bt){if(s&&!u){const M=e==="jackal"?14:12;t.stroke(p,[1,5,4*x],[0,M,6*x],3.5,.5),t.stroke(l,[2,5,4*x],[1,M-2,6*x],2,.5),t.stroke(a,[3,6,4*x],[2,M-3,6*x],1.4,.4),t.stroke(c,[6,1,5*x],[0,-2,8*x],2.6,.6),t.stroke(c,[4,-1,5*x],[1,-6,6*x],2.4,.5),t.stroke(p,[4,6,4*x],[8,2,4*x],1.7,.7)}else{const M=u||e==="blackbear"?3.1:2.35;t.oval(p,0,7,5*x,2.2,M+1,M),t.oval(o,1,7,5*x,2,M,M),t.oval(a,2,7,5*x,1.2,M-.6,M-.8),u&&t.oval(p,3,8,5*x,1,2,1.9)}g&&t.stroke(c,[0,4,5*x],[7,4,4*x],1,1.6),u&&t.stroke(p,[5,0,6*x],[9,-1,4*x],1.5,1.7),t.stroke(si,[7,3,5*x],[10,2,3*x],1.2,.6),t.box(si,8,1,5*x,9,2,5*x),t.box(Os(r?16759108:16768357),9,2,5*x),t.box(si,9,2,4*x),t.stroke(l,[6,4,x*5],[9,3,x*4])}t.oval(E,9,-1.3,0,h-9,3.3,4.1,2.9),t.stroke(u?p:o,[7,1,0],[h-2,.1,0],3.2,2.45),t.oval(lh,h-1,0,0,1.9,1.7,2.8,3),t.box(5324872,h,1,-1,h,1,1),t.box(si,10,-3,-3,h-2,-3,3);for(const x of Bt)t.box(hh,h-3,-3,3*x,h-3,-5,3*x)}jaw(t){const[e,,,i]=this.colors,s=this.snout-6;t.oval(this.cat||this.longJaw?i:e,s*.47,-1.2,0,s*.51,2,3.45,2.8),t.oval(si,s*.5,0,0,s*.53,1.1,3.3,3),t.oval(12342089,s*.58,.5,0,s*.39,.9,2.3);for(const r of Bt)t.box(hh,s-3,0,2*r,s-3,1,2*r)}tail(t,e){if(this.id==="manul")return Mv(t,e);const{id:i,cat:s,ursine:r}=this,[o,a,l,c,p]=this.colors;if(r||i==="lynx"){if(e)return;r?t.oval(o,-4,-2,0,3,3.4,2.6):(t.stroke(o,[0,0,0],[-7,-3,0],2.4,1.8),t.stroke(p,[-7,-3,0],[-9,-4,0],2.1,1.5));return}if(!s){if(e)return;const f=i==="wolf",h=i==="hyena",E=i==="wolverine",x=h?[-12,-13,0]:E?[-18,-10,0]:[-20,-15,0];t.stroke(o,[0,0,0],[-9,-5,0],3.2,f?4.2:3.1),t.stroke(l,[-6,-6,0],[-12,-11,0],3.3,2.6),t.stroke(h||E?a:o,[-8,-5,0],x,f||E?4.7:3.8,.7),t.stroke(p,[x[0]+4,x[1]+3,0],x,2.8,1),t.stroke(f?c:a,[-7,-9,0],[x[0]+1,x[1]-1,0],2,.5);return}const m=i==="snow",u=i==="jaguar",d=m?3.3:i==="tiger"?2:1.65;if(!e){t.stroke(o,[0,0,0],[-5,-2,0],d+.6,d),t.stroke(o,[-5,-2,0],[-8,-4,0],d),i==="tiger"&&t.stroke(p,[-5,-2,0],[-6,-2,0],d+.15);return}const g=m?[[0,0,0],[-7,-6,0],[-15,-7,1],[-21,-4,2],[-24,2,3],[-22,6,2]]:u?[[0,0,0],[-6,-5,0],[-12,-5,1],[-15,-2,1]]:i==="cheetah"?[[0,0,0],[-10,-4,0],[-21,-6,2],[-27,-2,2],[-28,3,2]]:[[0,0,0],[-6,-7,0],[-12,-10,1],[-19,-9,2],[-22,-4,2],[-21,0,2]];for(let f=1;f<g.length;f++)t.stroke(o,g[f-1],g[f],d,d);const _=g[g.length-1];t.repaint((f,h)=>{const E=Math.hypot(f-_[0],h-_[1]);if(i==="cougar")return E<5?p:h<-9?c:void 0;if(E<2.5&&(m||i==="cheetah"||i==="leopard"))return c;const x=na((f>-16?-f:16+h+8)*.43);if((i!=="cheetah"||f<-16)&&x%2===1)return p;if(h<-9||i==="cheetah"&&f<-16)return c})}}const{sin:oe,cos:yo,PI:ya,acos:Ev,max:pr,min:wv,abs:Fa}=Math,Be=2431008,Qs=5516323,Rc=9785389,tr=7419167,Gn=14981946,go=16766571,Bs=16772543,er=7344930,Xi=12394021,co=15746087,Ln=13202243,ri=15309406,Ti=14189644,Of=10373419,uh=16760184,xs=2693660,lo=4663585,di=13140528,yr=14918210,Is=16039256,Ps=16767629,Di=5448987,Pi=7811093,Ri=10962198,nr=13197342,Bf=14778920;function Tv(n,t){const e=t==="human"&&n.appearance==="female",i=e?pv:t==="flare"?lv:t==="titan"?hv:void 0,s=new gi,r=Qt(s);r.rotation.y=-ya/2;const o=n.height/100,a=n.weight/(23.5*o*o),l=a<1?.47+.53*a**.7:1+.59*Math.log(a),c=l**.82,p=l**1.08,m=Mo((l-1)*.95),u=Ae.clamp((n.reach/n.height*52-13*c)/39,.68,1.37);r.scale.setScalar(o/(t==="flare"?51.45:51));const d=Qt(r),g=Qt(d),_=Qt(g);_.scale.set(p,1,c);const f=Qt(g,t==="titan"?1.5:.5,21,0);ce(f,y=>{if(i)return i.head(y);y.oval(Ln,0,0,0,4.2,5,4.1,3.5),y.oval(Ti,1,0,0,3.7,4.4,3.6,3.8),y.box(ri,3,-2,-3,4,2,3),y.box(Ln,3,-3,-2,4,-2,2),y.box(xs,4,-3,-2,4,-3,2),y.box(lo,4,-4,-1,4,-4,1),y.box(uh,5,-1,0,5,0,0),y.box(Ln,5,-1,0);for(const A of Bt)y.box(Be,4,0,A,4,1,3*A),y.box(Bs,4,0,3*A),y.box(Be,4,0,2*A),y.box(Bs,3,0,3*A),y.box(xs,4,1,A,4,1,2*A),y.box(lo,3,1,3*A,4,2,3*A),y.box(ri,0,-1,4*A,1,0,4*A),y.box(Ln,1,-1,4*A),y.stroke(lo,[2,-1,A*3],[4,-3,2*A]),y.box(xs,1,1,4*A,2,2,4*A);y.oval(xs,-1,3,0,4.8,3.3,4.4,3),y.oval(xs,-2.5,.5,0,2.5,3.2,3.8),y.box(xs,-3,3,-3,3,5,3),y.box(lo,1,5,-2,3,6,2),y.box(xs,3,4,-3,4,5,0),y.box(lo,-4,4,3,-1,5,3),y.box(lo,-4,4,-3,-2,5,-3),y.box(Xi,-4,2,-4,3,2,4),y.box(co,4,2,-2,4,2,2),y.box(er,-5,2,-3,-5,2,3);for(const A of Bt)y.box(Gn,3,2,4*A),y.box(ri,2,-1,3*A,3,-1,3*A),y.box(xs,3,1,3*A,4,1,3*A)});const h=e?Qt(f,-4,3.65,0):Qt(f,t==="titan"?-4:-5,2,-1);ce(h,y=>{if(i)return i.ribbon(y);y.box(er,-1,-1,-1,0,0,1),y.stroke(Xi,[-1,0,0],[-4,-2,0],1.1,1),y.stroke(co,[-4,-2,0],[-7,-2,1]),y.stroke(er,[-1,-1,-1],[-5,-5,-2],1.3,.8)}),ce(_,y=>{if(i)return i.chest(y);y.oval(Of,0,16,0,2.7,4.4,3.1),y.oval(Ln,-.3,9,0,3.9,7.8,5.7),y.oval(Ti,0,12,0,4,5.3,7.1),y.oval(Ln,0,5,0,3.3,6.1,4.6);for(const A of Bt){y.oval(ri,2.6,12.5,3*A,2,2.9,3,2.9),y.box(Ti,4,10,A,4,10,4*A),y.stroke(uh,[4,15,2*A],[3,15,5*A]),y.oval(Ti,-2,11,4*A,2.2,4,2);for(let C=0;C<3;C++)y.oval(C===2?ri:Ti,2.75,4+C*2,A*1.5,1.35,1.1,1.45,3)}m>.1&&(y.oval(Ln,.25,7,0,3.7+m,5.7,4.9+1.2*m),y.oval(Ti,1.5,6.5,0,2.5+1.1*m,4.5,4.4+m));for(let A=0;A<14;A++){const C=Math.round(-4+A*.72),T=A+3,S=A>11?3:A>5?4:3+Math.round(1.6*m);y.box(er,S,T,C-1,S+1,T,C+1),y.box(A%4===0?Xi:13969948,S+1,T,C,S+1,T,C+1);const b=A>11?3:4;y.box(Xi,-b,T,C-1,1-b,T,C+1)}y.box(Xi,-3,16,3,3,17,6),y.box(co,0,17,4,3,17,5),y.oval(Gn,5,13,3,1.1,1.6,1.6),y.box(go,6,14,3),y.box(tr,6,13,3)});const E=Qt(d);E.scale.set(l,1,l**.95),ce(E,y=>{if(i)return i.belt(y);y.oval(Be,0,-1,0,4.3,3.8,5.5,3);for(const A of Bt){for(let C=-2;C<=2;C++){const T=C*2,S=-6+Fa(C)%2,b=(4-Math.floor(Fa(C)*.5))*A;y.box(C%2?Rc:tr,b,S,T-1,b-A,-1,T),y.box(Qs,b+A,S+1,T-1,b+A,-2,T-1),y.box(Gn,b+A,S+1,T-1)}y.box(tr,-2,-4,A*5,2,-1,A*5),y.box(Gn,1,-3,A*5)}y.box(er,4,-7,-1,5,0,1),y.box(Xi,5,-6,0,5,-1,1),y.box(Gn,5,-6,-1,5,-6,1),y.oval(Qs,0,.6,0,4.8,2.2,5.8,4),y.box(tr,4,0,-4,4,2,4),y.box(Gn,5,0,-1,5,2,1),y.box(go,5,2,-1,5,2,1),y.box(Qs,5,1,0),y.box(Xi,-4,2,-5,3,3,5),y.box(co,3,3,1,4,3,4)});const x=Qt(d,-3*l,2,4*c);ce(x,y=>{if(i)return i.scarf(y);y.box(er,-2,-2,0,0,0,1),y.stroke(Xi,[-1,-1,0],[-5,-5,1],1.4,1.1),y.stroke(co,[-3,-3,2],[-6,-7,1]),y.stroke(er,[-1,-1,0],[-3,-7,0],1.2,.5)});const M=Bt.map(y=>{const A=Qt(g,0,14,y*6.8*c),C=Qt(A,0,-8.4,0),T=ce(A,N=>{if(i)return i.arm(N,y);N.oval(Ti,0,0,0,3,3.1,2.7),N.oval(ri,.6,-.5,.3*y,2.4,2.7,2.4),N.oval(Ln,-.5,-4.8,0,2.2,4.3,2.2),N.oval(ri,.7,-4,0,2,3,2.1),N.oval(y===1?Xi:Qs,0,-2,0,2.9,1.2,2.6,4),N.box(y===1?co:Gn,-1,-2,2*y,1,-2,2*y)});A.scale.setScalar(u);const S=ce(C,N=>{if(i)return i.fist(N,y);N.oval(Ln,0,-.8,0,2.1,2.9,2.1),N.oval(Qs,0,-4,0,2.2,3.4,2.2,3.5),N.box(tr,-1,-6,-2,1,-2,2);for(const V of Bt)N.box(Gn,-1,-2,V*2,1,-2,V*2),N.stroke(Rc,[-1,-3,V*2],[1,-5,V*2]);N.box(Gn,-2,-6,-1,2,-6,1),N.box(go,-1,-6,-2,1,-6,2),N.oval(Ti,.2,-8.5,0,2.2,2.1,2,3.6),N.box(ri,-1,-10,-1,1,-9,1),N.box(Ln,1,-9,-2*y,2,-8,-y),N.box(uh,-1,-10,0,0,-10,1)}),b=l**.86/u;T.scale.set(b,1,b),S.scale.copy(T.scale);const R=Qt(d,0,0,3.1*y*c),P=Qt(R,0,-11.4,0),U=Qt(P,0,-11.6,0);return ce(R,N=>{if(i)return i.thigh(N,y);N.oval(Of,0,-3,0,2.9,5,2.9),N.oval(Ti,.4,-6,0,2.8,5.4,2.5),N.oval(ri,1,-7,0,2,4,2),N.oval(Ln,0,-10,0,2.2,2.6,2)}).scale.set(l**.93,1,c),ce(P,N=>{if(i)return i.shin(N,y);N.oval(Ti,0,0,0,2,2.2,2.1),N.oval(ri,1,0,0,1.5,1.6,1.6),N.oval(Ln,-.5,-5.6,0,2.1,5.9,1.9),N.oval(tr,-.3,-6,0,2.15,4.6,2.1,3),N.oval(Gn,0,-3,0,2.2,1.1,2.1,4),N.oval(Qs,0,-9,0,2.1,1.2,2,4),N.stroke(Rc,[-1,-4,2*y],[1,-8,2*y]),N.stroke(Rc,[1,-4,2*y],[-1,-8,2*y]),N.box(Gn,2,-8,-1,2,-4,1),N.box(go,2,-7,0,2,-4,0)}).scale.set(l**.71,1,l**.71),ce(U,N=>{if(i)return i.foot(N);N.oval(Ln,1,-1,0,3.8,1.5,2,3.5),N.box(Be,-2,-2,-2,4,-2,2),N.box(Qs,-1,-1,-2,0,0,2),N.box(ri,3,-1,-1,5,-1,1),N.box(tr,3,-1,-2,3,0,2),N.box(Gn,3,0,0)}).scale.set(l**.31,1,l**.57),{s:y,arm:A,elbow:C,leg:R,knee:P,foot:U}});h.userData.flexible=x.userData.flexible=!0;const v=(y,A,C,T=o*.62,S)=>{const b=y==="down"?1:y==="fall"?xl(A):0,R=1-b,P=y==="run",U=P||y==="walk",D=oe(C*(t==="titan"?2.12:2.8))*R,O=P?40:22,z=S==null?C*(P?2.28:1.36):S/(O*r.scale.x*s.scale.x),N=U?Ye(A*8)*Ye((1-A)*9):0,V=N*(P?1:.48),j=2*ya*z,Q=y==="punch"?Jt(A,t==="flare"?.38:e?.345:.3,.6,e?.87:.96):0,Y=y==="kick"?Jt(A,e?.32:.27,.6,e?.88:.91):0,K=y==="punch"||y==="kick"?Jt(A,0,.315,.56):0,ut=y==="punch"||y==="kick"?Jt(A,.6,.73,1):0,ht=y==="dodge"?Jt(A,.05,.49,.98):0,q=y==="guard"?Ye(A/.36)*Ye((1-A)/.24):0,$=y==="guard"?Jt(A,.57,.66,.9):0,tt=y==="hit"?Jt(A,0,.21,.88):0,lt=y==="hit"?Jt(A,.08,.47,1):0,it=y==="fall"?Jt(A,0,.22,.64):0,gt=T/r.scale.y,Dt=Ae.clamp(gt*.76-.8,3.65,34),k=Mo((21-Dt)/16),Lt=Mo((Dt-25)/9),F=Ae.clamp(35.5-gt*.88,-5,24)*Q,G=Q*(t==="human"?1.5:.42)+Y*(4.2+3.8*k+2.4*Lt)-K*1.92-2.4*ht-1.6*lt-$+.78*ut,B=23.3+.32*D-V*(2.14+1.02*yo(2*j))-5.4*ht-1.55*q-1.7*K-1.84*lt-$-6.5*k*Y-pr(0,F)*.44,st=y==="fall"?Jt(A,.78,.89,1):0;d.position.set(G-b*6,B*R+(t==="human"?5.3:6.65)*b+22.6*b*R,1.3*V*oe(j)+2.4*ht-2.1*Y+.8*tt),d.rotation.z=b*(ya/2-.025),g.rotation.z=-.1+D*.014-.26*V-.21*Q-.015*F+.32*Y+.18*K+.35*tt-.145*lt-.36*ht+.12*b+.12*$+.23*it-.04*st,g.rotation.y=(-.33-.21*V*yo(j)+.8*Q-K*.41+.06*oe(C*1.6)+.19*ut+.31*ht-.25*Y-.31*tt+.16*q)*R,g.rotation.x=.15*ht-.11*tt+.09*V*oe(j)+.13*Y+.08*it,_.scale.set(p*(1+.025*D+.035*K),1+.007*D,c*(1+.018*D)),f.rotation.z=.02+.025*oe(C*2.4)*R+.18*V-.14*Y-q*.18+tt*.34-.2*lt+.13*ht-.12*K+.08*it-.14*st,f.rotation.y=-g.rotation.y*.68+.045*oe(C*1.5)*R-.21*b-.22*tt,f.rotation.x=-.24*ht+.16*tt,h.rotation.z=-.1+.18*oe(C*4)*R-.42*V-.44*Q+.28*ut+.32*tt+b*(t==="flare"?-2.32:1.62);const H=e?(1-pr(Q,Y,q,ht,N,tt,lt,K))*R:0;if(e){const W=oe(C*3.8)*H;g.rotation.y-=.16*H+.045*W,g.rotation.z+=.045*H,d.position.z+=.7*W,f.rotation.y+=.11*H,h.rotation.z=.07+.077*oe(C*3.2)*R-.62*V-.54*Q-.35*Y+.32*ut+.46*tt-.46*ht+.22*K+1.55*b,h.rotation.y=.12*oe(C*4.2)*R+.36*ht-.24*Y+.13*ut}x.rotation.z=-.2+.14*oe(5*C)*R-.63*V-.56*Y-.36*Q+.21*ut+1.09*b,x.rotation.y=.18*oe(6*C)*R+.32*ht-.25*tt;for(const{s:W,arm:pt,elbow:vt,leg:L,knee:w,foot:Z}of M){const rt=_l(z+(W===1?.5:0),O,P?.43:.5),dt=N*rt.lift,ot=W===1?Q:0,wt=W===-1?Q:0;pt.position.set(m*2.6*(1-ot)+q*.7+.72*wt,14+q*1.9+.78*wt+.3*D,W*6.8*c);const xt=-W*5.5*(1-N)+rt.x*N-(W===1&&y==="kick"?0:G),At=ht*(W===1?3.5:.55);if(Hu(L,w,Z,xt*R,B-2.5-dt*(P?8.1:4.2)-At,11.4,11.6,1,rt.pitch*N),L.rotation.x=W*.13*ht+.08*V*oe(j)+.11*Y,W===1&&y==="kick"){const Ut=Ev(Ae.clamp((B-Dt)/22.9,-1,1)),mt=2.25*Y*(1-Y)+K*.94+.37*ut;L.rotation.z+=Y*(Ut+.09-L.rotation.z)+mt,w.rotation.z+=Y*(-.18-w.rotation.z)-mt*1.16,Z.rotation.z+=Y*(1.44-Ut-Z.rotation.z)-.27*K}L.rotation.z+=b*(.26+W*.15-L.rotation.z)+.24*it+.11*st,w.rotation.z+=b*(-.7-W*.3-w.rotation.z)-.37*it,Z.rotation.z+=b*(.24-Z.rotation.z),pt.rotation.z=(W===1?.54:.87)+.05*oe(C*3+W)+.79*V*W*yo(j)+ot*(1.16-.009*F)-K*W*.51+q*.32-.42*Y-tt*.66+.24*lt+.16*wt-.17*$-.34*it-.16*ut*W,t==="titan"&&(pt.rotation.z-=.13*(1-ot)*(1-q)),e&&(pt.rotation.z+=(W===1?.18:.08)*H+.18*wt),pt.rotation.z+=b*(.06-pt.rotation.z),pt.rotation.x=-W*(.17+.23*Y+.33*tt+.57*b-.22*q+.17*K),pt.rotation.y=W*(.15*K-.26*ot-.08*tt),vt.rotation.z=(W===1?2.22:1.62)-ot*2.02-.74*V+.12*q+.11*wt-.55*tt,e&&(vt.rotation.z+=(W===1?-.03:.26)*H+.15*wt),vt.rotation.z+=b*(.08-vt.rotation.z),vt.rotation.x=W*(.06-q*.68-.19*wt+.16*ut)}};return v("idle",0,0),{root:s,pose:v}}const bo=4598309,So=7159848,Eo=8999988,wo=12026194,ts=3089701,Lo=5322294,il=7424318,zf=10840151,ba=2432813,sl=4404554,rl=6836324,Nn=16733207,Mr=16758826;function Av(n){n.oval(Di,-3,-1,0,9,11.8,10.5),n.oval(Pi,0,1,0,8,11,10),n.oval(Ri,1,4,0,7.6,8,9.6),n.stroke(Di,[1,-4,0],[-1,-15,0],6,1);for(const t of Bt){for(let e=0;e<7;e++){const i=-9+e*2.4,s=5.7+3.5*oe(e*.55),r=(6+1.3*oe(e*.6))*t;n.stroke([Pi,Ri,Pi,nr][e%4],[i,s-3,r],[i-3,-5+oe(e*2.4)*3,r+2*t],3,.7),n.stroke(e%2?Ri:nr,[i,s-1,r],[i-3,s-3,r+2*t],1.6,.7)}n.stroke(Di,[4,-1,t*6],[2,-12,t*5],3,.5),n.stroke(Pi,[5,0,t*5],[4,-9,t*6],3.3,.8),n.stroke(Ri,[6,2,t*6],[6,-6,t*7],2.5,.8),n.stroke(nr,[6,5,t*5],[5,-1,t*8],2.2,.7),n.stroke(Bf,[5,7,t*5],[2,3,t*9],1.8,.6),n.stroke(Di,[-7,4,7*t],[-14,-2,8*t],2.5,.6),n.stroke(Pi,[-6,5,8*t],[-11,-5,9*t],2.4,.7),n.stroke(Ri,[-3,5,9*t],[-7,-3,11*t],2.1,.6),n.stroke(Pi,[0,3,9*t],[-3,-6,10*t],2.4,.7),n.stroke(nr,[2,4,9*t],[1,-1,11*t],1.5,.4),n.stroke(Ri,[-2,-3,9*t],[-5,-9,8*t],2,.5),n.stroke(Pi,[1,-5,8*t],[-2,-13,6*t],2.2,.5),n.stroke(Ri,[4,-5,6*t],[2,-10,6*t],1.5,.5),n.stroke(nr,[5,3,7*t],[4,-3,9*t],1.6,.5),n.oval(Di,2,8,t*8,2.7,3.7,3),n.oval(yr,3.6,8,t*8,1.8,3.1,2.5),n.oval(Di,5,8,t*8,1.1,2,1.6),n.box(Ri,5,7,8*t)}for(let t=-3;t<=3;t++){const e=11-Fa(t)*.6;n.stroke(t%2===0?Bf:nr,[3,e-1,t*2],[-4,e+t%2,t*2],1.8,1),n.stroke(t%2===0?nr:Ri,[4,e-2,t*2],[6,6,t*2],1.6,.6)}n.oval(di,5,2,0,5.7,6.8,6.2,2.75),n.oval(yr,6.5,2,0,4.6,5.6,5.8,2.7),n.oval(Is,8.5,2,0,3.4,4.7,4.2);for(const t of Bt)n.oval(Is,8,-.3,t*4,3.6,2.9,2.1),n.stroke(Ps,[8,.5,t*5],[6,-2,t*7],1.5,.4),n.stroke(di,[9,3.5,t*4],[6,5,t*6],1.2,.5),n.stroke(Di,[11,3,t*2],[9,4,t*5],1,1),n.box(Be,10,2,t*2,11,3,t*4),n.box(Be,9,2,t*5,10,3,t*5),n.box(Be,10,1,t*4,11,1,t*4),n.box(Ps,9,1,t*5,10,1,t*5),n.stroke(Pi,[11,1,t*3],[12,-1,t*3]),n.stroke(Is,[11,4,t*2],[8,5,t*5]),n.box(Be,9,1,t*5,11,3,t*5),n.box(16768317,10,2,t*5),n.box(16775351,9,2,t*5),n.box(16763416,11,2,t*4),n.box(Be,11,2,t*3),n.box(Ps,9,0,t*5,10,0,t*5);n.oval(yr,11,.5,0,2.5,3.6,2.1),n.oval(Be,10,-3.5,0,4.1,1.6,4.1,3);for(const t of Bt)n.oval(Ps,12,-1.5,t*2,2.8,2.1,2.4),n.oval(Bs,13,-2,t*2,2,1.6,2),n.box(di,12,-1,t*4),n.box(di,13,-2,t*4),n.box(di,11,-2,t*4),n.stroke(Bs,[13,-3,t*3],[13,-5,t*3],1,.4);n.oval(Be,14,0,0,1.4,1.7,2.5,3.5),n.box(6502186,15,1,-1,15,1,1),n.box(Be,15,-2,0)}function Rv(n,t){if(t==="lion")return Av(n);if(t==="boar"){n.oval(Lo,0,1,0,8.4,8.4,7.2),n.oval(il,3,-.5,0,7.4,6.2,6.6),n.stroke(Lo,[5,1,0],[12,-3,0],5.5,3),n.oval(il,9,-1,0,5,3.3,3.8),n.oval(zf,13,-2.5,0,2.1,3.6,4,3),n.oval(12945264,14.5,-2.4,0,1.1,2.7,3.5);for(const e of Bt)n.box(ts,15,-3,e,15,-2,e*2),n.stroke(ts,[-1,4,5*e],[0,10,9*e],3,.5),n.stroke(zf,[1,5,6*e],[1,8,8*e],1,.5),n.stroke(ts,[4,3,6*e],[8,1,5*e],1.4,1),n.box(Be,6,1,6*e,7,2,6*e),n.box(16755508,7,1,e*6),n.stroke(wo,[4,-.5,e*6],[7,-1,e*5]),n.stroke(Ps,[7,-5,e*4],[11,-4,e*6],1.7,1.5),n.stroke(Bs,[11,-4,e*6],[13,-1,e*7],1.5,1),n.stroke(Bs,[13,-1,e*7],[12,2,e*8]);return}if(t==="bear"){n.oval(So,0,0,0,8.7,8,8.1),n.oval(Eo,3,1,0,6.6,6.6,7.1),n.oval(wo,8,-1,0,6.3,4.4,4.3),n.oval(13935474,10,-.4,0,4.3,2.6,3.7);for(const e of Bt)n.oval(bo,-.4,8,6*e,2.8,3.8,3.2),n.oval(Eo,1,8,6*e,1.8,3,2.4),n.oval(bo,2,8,6*e,1.1,2.2,1.6),n.stroke(bo,[6,4,6*e],[9,2,3*e],1.4,1),n.box(Be,7,2,5*e,8,3,5*e),n.box(go,8,2,e*5),n.box(Be,7,2,6*e,8,3,6*e),n.box(16764791,7,2,6*e),n.stroke(wo,[3,3,7*e],[5,4,6*e]),n.stroke(So,[4,-1,6*e],[1,-5,7*e],2,.6);n.oval(Be,13,.4,0,2.3,2,3,3.4),n.box(5587786,14,2,-1,14,2,1),n.box(Be,12,-3,-3,13,-3,3);return}n.oval(ba,0,0,0,8,7,7.5,3),n.oval(sl,5,1,0,6,5.4,6,3),n.oval(ba,10,-.5,0,5.4,3.8,4.5,3);for(const e of Bt){const i=6*e;n.stroke(rl,[3,4,i],[0,8,i+e],2.8,2),n.stroke(Nn,[0,8,i+e],[-3,12,i+2*e],2.5,1.5),n.stroke(Mr,[-3,12,i+2*e],[-7,15,i+e],1.5,.7),n.stroke(ba,[7,2,i],[3,4,i+e],1.6,2),n.stroke(Nn,[9,1,4*e],[5,2,i+e],1,1),n.box(16774574,8,1,6*e,7,2,6*e),n.stroke(Nn,[0,-1,i+e],[3,-3,i]),n.stroke(Nn,[3,-3,i],[7,-2,5*e]),n.box(Nn,14,0,e*2,15,1,e*2),n.stroke(go,[10,-2,4*e],[11,-5,4*e],1.2,.5)}n.stroke(rl,[10,2,0],[14,5,0],3,2),n.stroke(Nn,[14,5,0],[17,9,0],2,1.2),n.stroke(Mr,[17,9,0],[19,12,0])}function Cv(n,t){if(t==="lion"){n.oval(di,-4,-.5,0,17,7.5,6.4),n.oval(yr,-3,1,0,18,7,6.3),n.oval(Is,-5,4,0,15,4.2,5),n.oval(Ps,3,-4,0,13,4.6,5),n.oval(yr,-13,1,0,8.4,8,7),n.oval(di,8,-.6,0,10,9.5,7.4),n.oval(yr,9,2,0,9,8,7.6),n.oval(Pi,13,4,0,10,10,8.5);for(const e of Bt)n.stroke(Is,[-17,6,4*e],[-9,7,3*e],1,.5),n.stroke(di,[-10,-1,6*e],[-6,-5,5*e]),n.stroke(Ri,[9,9,4*e],[3,5,6*e],2.6,.7),n.stroke(Di,[12,3,6*e],[7,-6,7*e],3,.5)}else if(t==="boar"){n.oval(Lo,-2,-1,0,19,9.7,8.1,2.5),n.oval(il,5,1,0,14.5,9.5,8.9),n.oval(ts,2,5,0,15,5.9,6.5);for(let e=-13;e<15;e+=2){const i=9+e*.2+2*yo(e*.2);n.stroke(ts,[e,6,0],[e-4,i+e%3,0],3,.6);for(const s of Bt)n.stroke(Lo,[e,6,5*s],[e-3,3+oe(e)*2,7*s],2,.5)}}else if(t==="bear"){n.oval(bo,-2,-2,0,20,11,9.5),n.oval(So,-5,0,0,17.6,10,9.8),n.oval(Eo,6,2,0,14,10,10.2),n.oval(So,11,-1,0,9.6,10.4,9.2),n.oval(Eo,4,6,0,10,7,8);for(const e of Bt){for(let i=0;i<6;i++)n.stroke(i%2?So:Eo,[i*4-12,4,8*e],[i*4-15,-3,9*e],2,.7);n.stroke(wo,[10,8,6*e],[5,9,6*e],1.3,.5)}}else{n.oval(ba,-1,0,0,19,8.5,7.7,2.7);for(let e=-4;e<=3;e++){const i=e*4;n.stroke(e%2?Nn:Mr,[i,5,0],[i-3,11+e*.9,0],2.4,.4);for(const s of Bt)n.stroke(sl,[i,5,4*s],[i-2,1,7*s],3,1),n.stroke(Nn,[i,4,7*s],[i-3,0,8*s],1,.5)}n.oval(sl,10,2,0,9.6,8.2,8);for(const e of Bt)n.stroke(rl,[10,6,6*e],[3,13,8*e],2.4,.3),n.stroke(Nn,[9,5,7*e],[7,0,8*e],1.4,.8)}}function Pv(n,t){const e=n==="lion"||n==="boar"||n==="bear"||n==="ember",i=e?null:new Sv(n),s=n==="manul",r=n==="lion",o=n==="boar",a=n==="bear",l=n==="ember",[c,p,m,u,d]=e?{lion:[1.1,30.5,20,16.5,5.5],boar:[.8,27,16,16,-.5],bear:[1.1,33.5,20,17,2],ember:[1,28.5,18,15,3]}[n]:[i.height,i.dimensions[1],i.dimensions[0],i.dimensions[2],i.dimensions[3]],[g,_,f]=e?{lion:[yr,di,Is],boar:[Lo,ts,il],bear:[So,bo,Eo],ember:[sl,ba,rl]}[n]:i.colors,h=new gi,E=Qt(h);E.rotation.y=-ya/2,E.scale.setScalar(c*t/p),i&&(E.scale.x=i.forward*t);const x=Qt(E),M=Qt(x,u,d,0);i&&M.scale.setScalar(i.headScale);const v=ce(x,D=>i?i.body(D):Cv(D,n));ce(M,D=>i?i.face(D):Rv(D,n));const y=Qt(M,6,o?-4.65:-3.5,0);ce(y,D=>{if(i)return i.jaw(D);if(D.oval(r?Ps:a?wo:g,3,-1.5,0,4.8,2.1,3.8),D.oval(Be,4,0,0,4.5,1.3,3.6),D.oval(l?Nn:11353144,5,.3,0,3.2,1,2.5),!o){D.box(r?Bs:f,6,-2,-2,8,-1,2);for(const O of Bt)D.box(Bs,5,0,3*O,5,1,3*O)}});const A=Qt(x,-18,3+(i?.rump??0),0),C=Qt(A,-8,-4,0);ce(A,D=>{if(i)return i.tail(D,!1);a?D.oval(bo,-3,-1,0,2.7,3,2):o?(D.stroke(Lo,[0,0,0],[-6,-2,0],1.3,.6),D.stroke(ts,[-6,-2,0],[-6,-8,0],.6,1.1),D.stroke(ts,[-6,-8,0],[-8,-10,0],1.6,.5)):(D.stroke(g,[0,0,0],[-6,-2,0],l?3.4:1.8,1.4),D.stroke(g,[-6,-2,0],[-8,-4,0],1.4))}),(r||l||i?.cat&&n!=="lynx")&&ce(C,D=>{if(i)return i.tail(D,!0);D.stroke(g,[0,0,0],[-5,-7,0],1.2,1.1),D.stroke(g,[-5,-7,0],[-9,-9,1],1.1),D.stroke(g,[-9,-9,1],[-13,-8,2],1.1),D.stroke(l?Nn:Di,[-13,-8,2],[-16,-5,2],1.6,2.4),D.stroke(l?Mr:Pi,[-16,-5,2],[-17,-2,1],1.8,.6),D.stroke(l?Mr:Di,[-17,-5,2],[-19,-3,2],1.3,.6)});const T=Bt.flatMap(D=>Bt.map(O=>{const z=O===1,N=z?r?9.5:10.5:-12.5,V=D*(i?i.width*.72:a?6.7:o?5.3:z&&r?4:4.8),j=z?0:i?.rump??0,Q=(m+j)*.45,Y=(m+j)*.48,K=Qt(x,N,j,V),ut=Qt(K,0,-Q,0),ht=Qt(ut,0,-Y,0),q=i?.radius??(a?4.6:o?3:l?3.8:3.35);return ce(K,$=>{const tt=q+(z?.7:1.4);$.oval(g,0,-.8,0,tt+.8,Q*.86,tt),$.oval(g,.1,-Q*.56,0,tt*.82,Q*.75,tt*.76),$.oval(f,.3,.5,D*1.7,tt-.2,Q*.6,tt-1.5),$.oval(_,-.6,-Q+.5,0,q*.85,q*1.1,q*.8),i&&(n==="wolverine"&&!z&&$.stroke(i.colors[3],[-4,2,3*D],[3,0,4*D],1.45,1.3),(n==="wolf"||n==="jackal")&&$.oval(i.colors[3],.2,-Q*.8,0,q*.85,Q*.48,q*.84),i.markings($,N,!0)),r&&($.stroke(di,[-2,-2,D*3],[-1,-6,D*2],1,.5),z&&$.oval(di,.5,1,D*1.8,3.8,4.2,2.8)),l&&($.stroke(Nn,[-3,2,D*4],[0,-2,D*5],1,.5),$.stroke(Mr,[0,-2,D*5],[2,-2,D*4]))}),ce(ut,$=>{const tt=q*(o?.61:.75);$.stroke(o?_:g,[0,0,0],[z?0:-1,-Y*.52,0],tt+.35,tt),$.stroke(a||o?_:g,[z?0:-1,-Y*.52,0],[0,-Y+1,0],tt,tt*.69),i&&((n==="wolf"||n==="jackal"||n==="cheetah")&&$.stroke(i.colors[3],[0,-Y*.33,0],[0,-Y+1,0],tt+.35,tt*.73),(n==="lynx"||n==="snow")&&$.stroke(i.colors[3],[0,-Y*.62,0],[0,-Y,0],tt+.4,tt*.75),(n==="hyena"||n==="wolverine"||n==="blackbear")&&$.stroke(_,[0,-1,0],[0,-Y+1,0],tt+.2,tt*.77),(n==="tiger"||n==="leopard"||n==="snow")&&i.markings($,N+4,!0)),r&&$.stroke(Is,[1,-3,D],[1,-Y+1,D],1.25,1.2),l&&$.stroke(Nn,[-1,-4,D*2],[1,-6,D*2])}),ce(ht,$=>{if(i){const tt=i.ursine||n==="wolverine",lt=s?g:n==="wolverine"||n==="blackbear"||n==="hyena"?_:i.deepFur||i.narrow?i.colors[3]:f,it=s?3.05:i.ursine||i.deepFur?3.65:i.narrow?2.25:3;$.oval(lt,.75,-.35,0,it+1.4,2.15,it,3.3);for(let gt=-1;gt<=1;gt++){const Dt=(tt?5:4)-Fa(gt);$.oval(lt,Dt,-.8,gt*1.8,1.6,1.6,1.2),$.box(tt?Be:_,Dt+1,-2,gt*2),tt&&$.box(n==="polar"?Be:12098161,Dt+2,-1,gt*2)}}else if(o){$.oval(ts,.5,0,0,2.5,1.9,1.9);for(const tt of Bt)$.oval(Be,1.5,-1,tt,2.4,1.6,1.1,3)}else{const tt=a?3.5:2.8;$.oval(a?_:g,.8,-.2,0,tt+1.4,2.3,tt,3);for(let lt=-1;lt<=1;lt++){const it=(a?5:4)-Fa(lt);$.oval(r?Is:_,it,-.7,lt*2,1.8,1.6,1.2),r?($.box(Ps,it+1,-1,lt*2),$.box(10510635,it,-2,lt*2,it+1,-2,lt*2)):$.box(l?Mr:wo,it+2,-1,lt*2)}}}),{s:D,end:O,front:z,x:N,y:j,a:Q,b:Y,thigh:K,shin:ut,foot:ht}}));A.userData.flexible=!0;const S=a||i?.ursine,b=r||i?.cat,R=i?.hound,P=Ae.clamp((_i[n].front+.3)*t/E.scale.x-(10+m*.93+5),4.15,11.5),U=(D,O,z,N,V)=>{const j=t*h.scale.y,Q=D==="fall"?xl(O):D==="down"?1:0,Y=1-Q,K=oe(z*(S?2.14:R?3.65:3))*Y,ut=D==="run"||D==="charge"||D==="walk",ht=D!=="walk",q=D==="charge",$=m*(ht?S?1.72:2.08:1.25),tt=V==null?z*(S?1.85:i?.narrow?2.9:2.35)/Math.sqrt(j):V/(E.scale.x*h.scale.x*$),lt=tt*2*ya,it=ut?Ye(O*(q?4:8))*Ye((1-O)*(q?3.3:8)):0,gt=it*(ht?1:.57),Dt=Jt(O,R?.37:S?.24:.3,.6,.963),k=D==="pounce"?Jt(O,.245,.48,.825):0,Lt=D==="pounce"?Ye((O-.3)/.21)*Ye((.824-O)/.208):0,F=D==="bite"?Dt:0,G=D==="swipe"?Dt:0,B=q?Jt(O,.15,.6,.91):0,st=D==="fire"?Jt(O,.13,.46,.93):0,H=["bite","swipe","pounce","charge","fire"].includes(D)?Jt(O,0,S?.33:.25,.49):0,W=s&&D==="pounce"?Ye(O/.14)*Ye((.37-O)/.1):0,pt=D==="swipe"?Jt(O,.58,.71,.95):0,vt=D==="pounce"?Jt(O,.693,.823,.995):0,L=D==="bite"?Jt(O,.6,.715,.94):0,w=D==="hit"?Jt(O,0,.21,.86):0,Z=D==="hit"?Jt(O,.09,.5,1):0,rt=D==="dodge"?Jt(O,.05,.48,.98):0,dt=D==="guard"?Jt(O,0,.5,1):0,ot=D==="fall"?Jt(O,0,.26,.64):0,wt=(N??c*j)/(E.scale.y*h.scale.y),xt=Ae.clamp((wt*.84-m-d+2)/m,-.68,.55),At=pr(0,-xt)*pr(F,G,B,k),Ut=Ae.clamp(wt/p,.28,1.5),mt=(7.4*Ut+5*pr(0,1/j-1)*wv(1,Ut))*k,Et=oe(lt*2)*.036*gt-.045*H+.115*k+(S?.34:.19)*G-(o?.04:.078)*B+.046*st+.13*w-.048*Z-.09*vt-.105*At,Ft=m+.28*K-(o?1.35:b?3.63:2.8)*H-gt*(1.7+.9*yo(lt*2))-.6*F-3.15*vt-2.1*Z-2.35*rt-dt-4.2*At,Pt=(R?3.4:2.65)*F+3.3*B+P*(G+Lt)-1.8*w-2.2*H-1.9*L-1.7*rt+.72*vt,_t=(i?m:a?24:o?16.5:20)*Q*Y;x.position.set(Pt,(Ft+mt)*Y+(i?i.width+2.45:a?12.4:r?11:o?9.45:10)*Q+_t,1.65*rt+.54*oe(lt)*it+.85*w),x.rotation.z=Et-Q*.04,x.rotation.x=Q*1.52+.09*rt+.1*w-.1*G+.08*pt,x.rotation.y=.042*oe(lt)*gt+.12*rt+.12*Z-.18*pt+(D==="swipe"?.16*H:0),v.scale.set(1-.016*H,1+.014*K-.025*vt,1+.029*K+.036*H+.044*st),M.position.x=u+1.5*F-.83*H-.8*w,M.position.y=d+.37*K-(o?.4:1.5)*H-3.5*W+.64*yo(lt*2)*gt-(o?.65:1.6)*B+xt*(F*2+B)-vt+.94*w,M.rotation.z=-.055+.03*oe(z*2)*Y-(o?.01:.08)*gt-(o?.06:.16)*H-.11*k+.21*w+.09*F+.135*st-.1*Q-.12*vt+.25*xt*(F+B)+.1*ot,M.rotation.y=((s?.56:.345)+oe(z*1.7)*.041)*(1-pr(it,F,G,B,k,st,Q))-.08*G+.29*w+.21*L-.16*rt-.14*pt,M.rotation.x=-.14*w+.14*L+.22*ot-.12*Q,y.rotation.z=(s?.075:-.09)-.043*K-.13*gt-.53*k-.65*st-.24*w-.22*G+.08*Q-(D==="bite"?.73*Jt(O,.058,.43,.606):0),A.rotation.y=((i?.21:.33)*oe(z*2.2)+.17*gt*oe(lt)-.24*G+.28*rt)*Y+(i?.09:.21)*Q,A.rotation.z=.09*oe(z*2)*Y-.48*gt-.31*H-.33*k-.48*G-.29*w-.28*At,C.rotation.z=(.18*oe(z*2.7+.4)-.12*gt-.23*k-.24*pt)*Y,C.rotation.y=(.44*oe(z*2.2+1)+.27*rt-.38*G)*Y,W&&(M.rotation.y*=1-.84*W,M.rotation.z+=.23*W,A.rotation.z-=.19*W,C.rotation.y+=.28*W*oe(O*22));for(const{s:Nt,end:X,front:yt,x:St,y:It,a:Mt,b:ft,thigh:Rt,shin:Ht,foot:ne}of T){const Kt=ht&&!S?(yt?0:.45)+(Nt===1?.19:0):Nt===X?0:.5,Xe=_l(tt+Kt,$,ht?.39:.56),qt=Xe.lift*it,Le=(yt?1.5+Nt*2.15:-2.3+Nt*3.1)*(1-it*.8)+Xe.x*it-Pt*(1-pr(k,G,B))+.75*vt,Kn=Ft+It+St*oe(Et)-2.5-qt*(ht?6.8:3.8)-(Nt===1?3:1)*rt;if(Hu(Rt,Ht,ne,Le,Kn,Mt,ft,-X,Xe.pitch*it),Rt.rotation.z-=Et,Rt.rotation.x=-Nt*.13*rt,yt){const yn=Nt===-1&&D==="swipe",Jn=Lt+(yn?G:0);s&&(Rt.position.x=St+2.5*Jn);const xi=1.61+.46*xt-Et-.15*k;Rt.rotation.z+=(xi-Rt.rotation.z)*Jn+(yn?.66*H+.23*pt:0),Ht.rotation.z+=(-.08-Ht.rotation.z)*Jn+(yn?.49*H+.42*pt:0),ne.rotation.z+=(-1.13-ne.rotation.z)*Jn+1.2*Jn*(1-Jn)-.18*vt,Rt.rotation.x+=-Nt*k*.12+(yn?.54*H-.29*G-.34*pt:0)}else Rt.rotation.z-=k*1.04-.11*W,Ht.rotation.z+=k*.36;Rt.rotation.z+=Q*((yt?.57:-.34)+Nt*.15)+ot*Nt*.15,Ht.rotation.z-=Q*X*.6}};return U("idle",0,0),{root:h,pose:U}}function Dv(n,t,e){const i=ie(n),s=i?Tv(t,n):n==="ibex"||n==="croc"||n==="muskox"||n==="elk"?cv(n,e):Pv(n,e),r=s.pose,o=ev(s.root);let a=!1;return s.pose=(...l)=>{!a&&s.root.rotation.y!==0&&(oe(s.root.rotation.y)<0===i&&(s.root.children[0].scale.z*=-1),a=!0),r(...l),o(l[0]==="down"?1:l[0]==="fall"?l[1]:0)},s}const{clamp:mu,lerp:e0}=Ae;function Lv(n){const t=n.frames,e=n.config.live?3601:t.length,i={left:new Float32Array(e),right:new Float32Array(e)};function s(a){for(const l of["left","right"])for(let c=Math.max(1,a);c<t.length;c++){const p=t[c][l],m=t[c-1][l];(p.action==="walk"||p.action==="run"||p.action==="charge")&&(i[l][c]=(p.action===m.action?i[l][c-1]:0)+(p.x-m.x)*Math.sin(p.yaw)+(p.z-m.z)*Math.cos(p.yaw))}}if(s(1),n.config.live){const a=[],l=()=>{const c=a.length;c&&s(c);for(let p=c;p<t.length;p++){const{left:m,right:u}=t[p],d=a[p-1],g=[m.x,m.z,u.x,u.z];if(d)for(let _=0;_<4;_++)g[_]=e0(d[_],g[_],.34);a.push(g)}};return l(),{replay:n,smooth:a,stride:i,extend:l}}const r=t.map(({left:a,right:l})=>[a.x,a.z,l.x,l.z]),o=r.map((a,l)=>{const c=[0,0,0,0];for(let p=-12;p<=12;p++){const m=r[mu(l+p,0,r.length-1)];for(let u=0;u<4;u++)c[u]+=m[u]*(13-Math.abs(p))/169}return c});return{replay:n,smooth:o,stride:i,extend:()=>{}}}function Iv(n,t,e,i,s,r,o,a,l=1){const{replay:c,smooth:p}=n,[m,u,d,g]=p[t],_=Math.max(.01,Math.hypot(m-d,u-g)),f=(m+d)/2,h=(u+g)/2,E=!c.config.live&&c.winner!=="draw"?Ae.smoothstep(e,c.duration-1.52,c.duration-.2):0,x=1-Ae.smoothstep(e,0,1.32);let M=0;if(a)for(const V of c.events){if(c.config.live&&V.t>e||V.t>e+.55)break;if(!V.damage||V.t<e-.7)continue;const j=Ae.smoothstep(e,V.t-.52,V.t+.05)*(1-Ae.smoothstep(e,V.t+.05,V.t+.68));M=Math.max(M,j*mu((V.damage+(V.counter?15:0))/33,.18,1))}const v=c.config.live?.1*Math.sin(e*.53):a?.34*Math.sin(.83*e)+x*.45-E*.38:.19*Math.sin(.45*e),y=Math.atan2(u-g,d-m)+v,A=Math.max(1.72,r*(c.config.live?2.27:a?1.96:2.18)),C=c.config.live?.9-.08*M:a?1-.25*M-.13*E:1,T=_+(o.left+o.right)*C+Math.max(.79,.48*r),S=Math.max(A,T/(s*l))*(c.config.live?1.02-.032*M:a?1-.105*M+.022*x-.043*E:1),b=Math.max(2.4,Math.min(7.7-Math.hypot(f,h)*.46,S*1.36)),R=.225*Math.sin(v)*(T-.8)**2/b,P=mu((.44*(o.right-o.left)*C+R)/_,-.45,.45),U=f+(d-m)*P,D=h+(g-u)*P,O=i.left.hp===0||i.right.hp===0,z=e0(c.config.live&&s<1?.43:.49,.4,O?E:0)*r,N=c.config.live?.346+.025*Math.cos(e*.83):a?.195+.072*Math.cos(e*.93)-.134*x+.15*E-.06*M:.22;return{targetX:U,targetZ:D,d:b,angle:y,span:S,focus:Math.max(.29,z),rise:N}}const{sin:Ms,cos:Ai,max:Uv,min:ia,PI:Cc}=Math,{clamp:ir}=Ae,Pc=new Xt(4462113),sr=new Xt(16760115),$i=new Xt(16774056),Dc=new Xt(15935009),sa=new Xt(16740902),rr=new Xt(8454143),Nv=new Xt(1208756),Hf=new Xt(1497769),kv=new Xt(16746534),ra=512;function Fv(n){const t=new vn,e=new hn(new Float32Array(ra*12),3).setUsage(Zc),i=new hn(new Float32Array(ra*16),4).setUsage(Zc),s=new Uint16Array(ra*6);for(let S=0;S<ra;S++){const b=4*S;s.set([b,b+1,b+2,b,b+2,b+3],S*6)}t.setAttribute("position",e),t.setAttribute("color",i),t.setIndex(new hn(s,1));const r=new Cr({vertexColors:!0,transparent:!0,depthWrite:!1,side:hi,fog:!1});r.forceSinglePass=!0;const o=new We(t,r);o.frustumCulled=!1,o.renderOrder=2,o.visible=!1,n.add(o);let a=0,l=0,c=0,p=1,m=0,u=sr,d=1;function g(S){l=S.x,c=S.z,p=Ms(S.yaw),m=Ai(S.yaw)}function _(S,b){u=S,d=b}function f(S,b,R){a>=ra*4||(e.setXYZ(a,l+p*S-m*R,b,c+m*S+p*R),i.setXYZW(a++,u.r,u.g,u.b,d))}function h(S,b,R,P,U=.019){f(S,U,b),f(S+R,U,b),f(S+R,U,b+P),f(S,U,b+P)}function E(S,b,R,P,U,D,O,z=.02){const N=Ai(D),V=Ms(D),j=Ai(O),Q=Ms(O);f(S+R*N,z,b+P*V),f(S+R*j,z,b+P*Q),f(S+(R-U)*j,z,b+(P-U)*Q),f(S+(R-U)*N,z,b+(P-U)*V)}function x(S,b,R,P,U,D=0){f(S-P,b-U,R),f(S+P,b-U,R),f(S+P+D,b+U,R),f(S-P+D,b+U,R)}function M(S,b,R,P,U){const D=.5+.5*Ai(R*4);for(let N=0;N<32;N++){const V=N*Cc/16,j=V+Cc/16;N%8===3||N%8===4||(_(Pc,U?.66:.49),E(0,0,S+.021,b+.021,.087,V,j),_(P?$i:sr,.8+.17*D),E(0,0,S,b,.048,V,j),(N%8===0||N%8===7)&&(_($i,.94),E(0,0,S,b,.078,V,j)))}const O=ir(S*.092,.042,.074),z=.042+O*.26*D;for(let N=0;N<3;N++){const V=(N+1)*O;_(Pc,.96),x(0,z+N*O,b+.069,V+.025,O*.5+.016)}for(let N=0;N<3;N++)_(N===2?$i:sr,1),x(0,z+N*O,b+.07,(N+1)*O,O*.5)}function v(S,b){if(S.phase==="recover"||S.range<=0||S.width<=0)return;const R=S.phase==="windup"?ir(S.progress,0,1):1,P=S.range,U=S.width/2,D=ia(.08,U*.24),O=ir(Math.ceil(P/.25),4,30),z=R>.78;_(Dc,(b?.26:.19)+.12*R),h(0,-U,P,S.width),_(z?sa:Dc,.14+.16*R),h(0,-U,P*R,S.width);for(let j=0;j<2;j++){const Q=j===0?-U:U-D;_(Pc,.65),h(0,Q-.018,P,D+.036);for(let Y=0;Y<O;Y++){const K=P/O;_(Y/O<R?z?$i:sa:Dc,.98),h(K*Y,Q,K*.84,D)}}_(Pc,.8),h(P-D-.02,-U,D+.02,S.width),_(z?$i:sa,.99),h(P-D,-U,D,S.width);const N=ir(Math.round(P/.65),1,5);for(let j=0;j<N;j++){const Q=P*(.8+R*.11+j)/N,Y=ia(U*.73,P/N*.45);for(let K=0;K<2;K++){const ut=K===0?Y:-Y;_(z?$i:sr,(S.heavy?.81:.62)+R*.18),f(Q,.025,0),f(Q-Y*.68,.025,ut),f(Q-Y*.98,.025,ut),f(Q-Y*.3,.025,0)}}const V=(S.heavy?.125:.077)*(.5+R*.5);_(Dc,.65),f(P,.022,-U),f(P,.022,U),_(sa,.06),f(P,V+.022,U),f(P,V+.022,-U)}function y(S,b,R){const P=b*.39;for(let U=0;U<10;U++){const D=(U-5)*.232,O=D+.204,z=S+Ai(D)*P*.45,N=S+Ai(O)*P*.45,V=b*.57+Ms(D)*P,j=b*.57+Ms(O)*P,Q=b*.125;_(Nv,.8),f(z-.05,V,Q),f(z+.03,V,Q),f(N+.03,j,Q),f(N-.05,j,Q),_(rr,.77+.23*R),f(z-.025,V,Q),f(z+.014,V,Q),f(N+.014,j,Q),f(N-.025,j,Q),_(rr,.13+.22*R),f(z,V,Q),f(N,j,Q),f(N,j,-Q),f(z,V,-Q)}}function A(S,b,R,P){for(let U=0;U<15;U++){const D=2*Cc*U/15+b*3.7,O=(U*.382+b*1.9)%1,z=S*(.63-.26*O);if(_(U%3===0?$i:P?rr:sr,1-O),x(Ai(D)*z,(.085+O*.94)*S,Ms(D)*z,.025*S,.094*S*(1-O),.04*Ms(D)),U%3===0)continue;const N=S*(.5+.35*(1-R));_(P?rr:kv,.85),E(0,0,N,N,.045*S,D,D+.39)}}function C(){a=0,o.visible=!1,t.setDrawRange(0,0)}function T(S,b,R){if(C(),!R.live)return;const P=S.config.venue==="snow",U=R.live.right.attack;U&&R.right.hp>0&&(g(R.right),v(U,P));for(const D of De){const O=R[D],z=R.live[D],N=S.config[D],V=ie(N.kind)?void 0:_i[N.kind],j=!V,Q=V?Math.cbrt(N.mass/V.mass):1,Y=V?V.shoulder*Q/100:N.profile.height/100,K=ir(Y*(j?.64:1),.47,1.75),ut=V?V.front*Q*.86:Y*.18,ht=V?ir(ut,.38,1.65):.44*K,q=ir(Uv(ht*.58,.32*K),.34,1.1);if(g(O),D==="left"&&O.hp>0&&M(ht,q,b,z.focus>=100,P),O.action==="dodge"){const lt=ia(S.frames.length-1,Math.floor(b*60+1e-4));for(let it=1;it<=ia(9,lt);it++){const gt=S.frames[lt-it][D],Dt=S.frames[lt-it+1][D];if(gt.action!=="dodge")break;const k=(gt.x-O.x)*p+(gt.z-O.z)*m,Lt=(gt.z-O.z)*p-(gt.x-O.x)*m,F=(Dt.x-O.x)*p+(Dt.z-O.z)*m,G=(Dt.z-O.z)*p-(Dt.x-O.x)*m;for(let B=0;B<3;B++){const st=Y*(.23+B*.157),H=.034*K*(1-it*.08);_(B===0?Hf:rr,.69-it*.07),f(k,st,Lt),f(F,st,G),f(F,st+H,G),f(k,st+H,Lt)}}}const $=z.attack;$?.special&&$.phase!=="recover"&&A(K,b,$.progress,N.kind==="titan"||N.kind==="manul");let tt=0;for(let lt=S.events.length-1;lt>=0;lt--){const it=S.events[lt],gt=b-it.t;if(gt>.48)break;if(gt<0||it.from!==D||it.kind!=="block"&&it.kind!=="break"&&it.kind!=="perfect"&&it.kind!=="special")continue;const Dt=it.kind==="break",k=it.kind==="perfect",Lt=it.kind==="special",F=gt/(Dt?.47:Lt?.44:.35);if(F>=1)continue;const G=S.frames[ia(S.frames.length-1,Math.round(it.t*60))][D];if(g(G),it.kind==="block"&&(tt=1-F),k||Lt){const H=K*(.35+1*Math.sqrt(F));_(k?rr:$i,(1-F)*.92);for(let W=0;W<24;W++){const pt=W*Cc/12+b;E(0,0,H,H,.078*K*(1-F),pt,pt+.222)}}const B=k||Lt?0:ut+.12*K,st=Lt?16:12;for(let H=0;H<st;H++){const W=H*2.39996,pt=(.08+F*(.52+H%4*.14))*K,vt=Y*.54+Ms(W)*pt+(Dt?.34*F-.68*F*F:.13*F);vt<.03||(_(Dt?H%2?sa:sr:Lt?H%2?$i:sr:H%2?rr:Hf,1-F*F),x(B+Ai(W)*pt,vt,Ai(H*4)*pt*.54,K*(Dt?.044:.027)*(1-F),K*(Dt?.088:.049)*(1-F),Ai(W)*.058*K))}g(O)}O.hp>0&&(z.guarding||tt>.45)&&y(ut,Y,tt)}if(a){t.setDrawRange(0,a/4*6);for(const D of[e,i])D.clearUpdateRanges(),D.addUpdateRange(0,a*D.itemSize),D.needsUpdate=!0;o.visible=!0}}return{clear:C,draw:T}}const{clamp:dh}=Ae,Ov={sunset:[8999217,16768146],moon:[4864872,10670335],snow:[7968699,15989759]},gu=n=>new Cr({color:n,transparent:!0,depthWrite:!1,side:hi}),Vf=n=>{const t=new We(new Ou(.942,1,40),gu(n));return t.rotation.x=-Math.PI/2,t};function Bv(n){const t=new el(new ml(1,8),gu(16777215),120);t.frustumCulled=!1,t.material.opacity=.38,t.renderOrder=1;const e=new Fe,i=Vf(16764788),s=Vf(16773036),r=new gi;for(let l=0;l<3;l++){const c=[],p=[];for(let d=0;d<=18;d++){const g=d/18,_=.045*Math.sin(g*Math.PI),f=(g-.5)*1.42,h=Math.sin(Math.PI*g)*.24+(l-1)*.15;c.push(f,h+_,0,f,h-_,0),d<18&&p.push(2*d,2*d+1,2*d+2,2*d+1,2*d+3,2*d+2)}const m=new vn;m.setAttribute("position",new nn(c,3)),m.setIndex(p);const u=new We(m,gu(16773043));u.material.blending=Pa,r.add(u)}n.add(t,i,s,r);function o(){t.count=0,i.visible=s.visible=r.visible=!1}o();function a(l,c,p,m,u){o();const d=l.config.venue??"sunset",[g,_]=Ov[d];t.material.color.setHex(g);for(const f of De){const h=ie(l.config[f].kind),E=dh(Math.cbrt(l.config[f].mass/(h?70:140)),.45,1.8),x=Math.min(Math.floor(c*60),l.frames.length-1);for(let M=x-x%9;M>Math.max(0,x-190);M-=9){const v=l.frames[M][f],y=l.frames[M-1][f];if(Math.hypot(v.x-y.x,v.z-y.z)<.006||!["run","walk","charge","dodge"].includes(v.action))continue;const A=(M%18?1:-1)*.137*E,C=Math.sin(v.yaw),T=Math.cos(v.yaw),S=E*Math.min(1,(190-x+M)/75);for(let b=0;b<(h?1:2);b++){const R=h?0:(b===0?.32:-.32)*E;e.position.set(v.x+A*T+R*C,.014,v.z-A*C+R*T),e.rotation.set(-Math.PI/2,v.yaw,0,"YXZ"),e.scale.set((h?.067:.089)*S,(h?.145:.116)*S,1),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix)}}}t.instanceMatrix.needsUpdate=!0;for(let f=l.events.length-1;f>=0;f--){const h=l.events[f],E=c-h.t;if(E<0)continue;if(E>.78)break;if(h.kind!=="hit"&&h.kind!=="block"&&h.kind!=="dodge")continue;const x=h.kind==="hit"?h.from:ln(h.from),M=ln(x),v=l.frames[Math.min(l.frames.length-1,Math.round(h.t*60))],y=v[x],A=v[M],C=!!h.counter||h.damage>=24||A.hp===0,T=Math.atan2(A.x-y.x,A.z-y.z),S=dh(.42+h.damage/65,.46,1.22);if((C||y.action==="charge"||y.action==="pounce")&&E<.54&&h.kind!=="dodge")for(const[b,R]of[i,s].entries()){const P=(E-.07*b)/.47;P<0||P>1||(R.visible=!0,R.material.color.setHex(b?_:h.counter?8781813:_),R.material.opacity=(1-P)**2*(b?.64:.94),R.position.set(A.x,.022+.004*b,A.z),R.scale.setScalar((.13+1.56*Math.sqrt(P))*S))}if((y.action==="swipe"||y.action==="pounce"||y.action==="kick"||y.action==="punch")&&E<.235){const b=E/.235,R=Math.min(u[M]*.76,Math.hypot(A.x-y.x,A.z-y.z)*.47);r.visible=!0,r.position.set(A.x-Math.sin(T)*R,Math.min(m[x],m[M])*.92+.18*(1-b),A.z-Math.cos(T)*R),r.quaternion.copy(p.quaternion),r.translateZ(Math.min(.48,u[M]*.58+.12));const P=x==="left"?1:-1;r.rotateZ(P*((y.action==="kick"?.53:-.72)+b*.28));const U=dh(m[x]*.72,.38,1.16);r.scale.set(P*U*(.58+b*.68),U*(1-b),U),r.children.forEach((D,O)=>{const z=D;z.visible=O===1||y.action==="swipe",z.material.color.setHex(h.kind==="block"?9691135:h.counter?8256493:16768145),z.material.opacity=(1-b)*(h.kind==="dodge"?.37:.87)})}break}}return{draw:a,clear:o}}const Ve=Math.PI*2,{cos:Ci,sin:ue,sqrt:Rs,abs:Pe,max:Qi,floor:ai}=Math;function Hc(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function zv(n="sunset"){return{sunset:{fog:16622185,density:.029,key:16768931,fill:16767932,hemi:16774375,ground:11559538,keyPower:2.35,fillPower:1.35,hemiPower:1.61},moon:{fog:4800390,density:.027,key:10406655,fill:16762538,hemi:12965631,ground:8540292,keyPower:2.68,fillPower:1.25,hemiPower:1.45},snow:{fog:11852271,density:.024,key:16772038,fill:14939135,hemi:15202047,ground:9743826,keyPower:2.13,fillPower:1.38,hemiPower:1.48}}[n]}function Hv(n){const t=n==="moon",e=n==="snow",i=768,s=23/i,r=Hc(73453),o=new Uint8ClampedArray(i*i*4),a=Float32Array.from({length:16384},()=>r()-.5),l=(m,u)=>a[(m&127)+((u&127)<<7)];function c(m,u){const d=ai(m),g=ai(u),_=m-d,f=u-g;return(l(d,g)*(1-_)+l(d+1,g)*_)*(1-f)+(l(d,g+1)*(1-_)+l(d+1,g+1)*_)*f}for(let m=0,u=0;m<i;++m){const d=(m-i/2)*s;for(let g=0;g<i;++g,u+=4){const _=(g-i/2)*s,f=Rs(_*_+d*d),h=l(g,m),E=c(g/23,m/14),x=E*24+c(g/6,m/3)*10+c(g/59,m/64)*16,M=ai(x*.16)*6+h*11,v=f+E*.026+h*.038,y=v>9.12&&v<9.39,A=Pe(v-9.02)<.036||Pe(v-9.5)<.05,C=Pe(v-3.27)<.047||Pe(v-3.43)<.021;let T=0;(y||A||C||v>3.46&&v<3.7&&Pe(ue(Math.atan2(_,d)*16))<.11)&&h+E*.4>-.39&&(T=y?-.85:C?.71:.87);const S=Math.atan2(_,d);if(v>8.39&&v<8.98&&Pe(Pe(v-8.68)+.26*Pe(ue(S*32))-.25)<.044&&(T=.71),v>2.67&&v<3.22&&Pe(v-2.71-Pe(ue(S*4))*2.09)<.078&&(T=.58),t){const j=S*12/Math.PI,Q=Pe(j-Math.round(j));v>3.79&&(Q<.044/v||Pe(v%1.6)<.027)&&(T=-.41),v<2.93&&Pe(v*(1.84-Pe(Ci(S*4)))-2.4)<.043&&(T=.29),Pe(v-2.86)<.036&&Pe(ue(S*4))<.43&&(T=.57)}const b=d*.781-_*.625,R=_*.781+d*.625+Rs(Qi(0,15.23**2-b*b)),P=Math.atan2(_-R*.781,R*.625-d),U=R<7?28:32,D=Pe(P*U/Ve-Math.round(P*U/Ve)),O=(U===28?4.38:7.83)+Rs(Qi(0,1.5-D**2*11)),z=D<.35&&R<O&&R>(U===28?3.7:6.98),N=Qi(0,f-8.7)*.19+Qi(0,f-10.1)*.32,V=Math.min(.68,N+(z?.025:.17)*Ae.clamp((10.54-R)*3,0,1));if(t){const j=M*.65+Math.floor(c(g/76,m/76)*5)*3;o[u]=(67+j+T*67)*(1-V),o[u+1]=(71+j+T*130)*(1-V),o[u+2]=(109+j+T*147)*(1-V*.72)}else if(e){const j=Pe(E*2.2+c(g/78,m/88))<.05&&v>3.7?14:0,Q=M*.75+j;o[u]=(183+Q-T*74)*(1-V*.9),o[u+1]=(209+Q-T*61)*(1-V*.65),o[u+2]=(228+Q-T*35)*(1-V*.47)}else o[u]=(201+M+T*51)*(1-V),o[u+1]=(143+M+T*73)*(1-V),o[u+2]=(88+M*.8+T*78)*(1-V*.32);o[u+3]=255}}for(let m=0;m<6600;m++){const u=ai(r()*i),d=ai(r()*i),g=1+ai(r()**2*7),_=1+ai(r()*1.6),f=(r()<.49?1:-1)*(7+r()*22);for(let h=0;h<g;h++)for(let E=0;E<_;E++){if(r()<.2||u+h>=i||d+E>=i)continue;const x=(u+h+(d+E)*i)*4;for(let M=0;M<3;M++)o[x+M]=Ae.clamp(o[x+M]+f,0,255)}}const p=new ku(new Uint8Array(o.buffer),i,i);return p.colorSpace=_n,p.magFilter=Mn,p.minFilter=ua,p.generateMipmaps=!0,p.needsUpdate=!0,p}const oi=()=>({matrices:[],colors:[]});function Gf(n="sunset"){const t=n==="moon",e=n==="snow",i=new gi;i.name="Flavian amphitheatre";const s=Hc(726273),r=F=>F[ai(s()*F.length)],o=oi(),a=oi(),l=oi(),c=oi(),p=[oi(),oi(),oi(),oi()],m=[oi(),oi(),oi()],u=[12682331,13207901,13867113,14329461,14722675,12419158],d=[9592136,11695440,12157279,10051144,11036490,10184522],g=[15383427,14722673,15644803,15779983,14855292],_=3745323,f=16038993,h=new Fe,E=new Map;function x(F){const G=E.get(F);if(G)return G;const B=new Xt(F);if(t||e){const st=B.r*.43+B.g*.42+B.b*.15;t?B.setRGB(st*.38+.012,st*.39+.016,st*.81+.043):B.setRGB(st*.72+.058,st*.88+.085,st+.132)}return E.set(F,B),B}function M(F,G,B,st,H,W,pt,vt,L=0,w=o){h.position.set(G*ue(F)+B*Ci(F),st,-G*Ci(F)+B*ue(F)),h.rotation.set(0,-F,L,"YXZ"),h.scale.set(H,W,pt),h.updateMatrix(),w.matrices.push(h.matrix.clone()),w.colors.push(w===o?x(vt):new Xt(vt))}function v(F,G,B,st,H,W=48,pt=!1){const vt=2*(F+st*.5)*Math.tan(Math.PI/W);for(let L=0;L<W;L++)pt&&Math.min(L%(W/4),W/4-L%(W/4))*vt<1.7||M(L*Ve/W,F,0,G,vt+.01,B,st,H)}const y=new We(new Ha(23,23),new uu({map:Hv(n)}));y.rotation.x=-Math.PI/2,y.receiveShadow=!0,i.add(y);for(let F=0;F<580;F++){const G=s()*Ve,B=2.85+Rs(s())*7.45,st=(.018+s()**3*.115)*(B<5?.55:1);M(G,B,0,.13*st,st,.39*st,.75*st,r([10709822,12352589,14920564,15776637]),s()*.31)}v(10.9,.8,1.6,.44,6503989,48,!0);for(let F=0;F<80;F++){if(Math.min(F%20,20-F%20)<2)continue;const G=F*Ve/80;for(let B=0;B<4;++B){const st=s()*.018;M(G,10.735+st,0,.29+B*.351,.845,.338,.38,r(B<2?d:u))}}v(10.66,.103,.206,.43,7553071,48,!0),v(10.63,.244,.082,.38,11298888,48,!0),v(10.69,1.42,.091,.42,8145465,48,!0),v(10.65,1.54,.16,.59,14919794,48,!0),v(10.78,1.664,.09,.59,16763528,48,!0);for(let F=0;F<24;F++){if(F%6===0)continue;const G=F*Ve/24;M(G,10.43,0,.84,.405,1.38,.39,10181443),M(G,10.38,0,.19,.58,.38,.58,8934207),M(G,10.36,0,1.44,.53,.16,.53,13930336),M(G,10.36,0,1.59,.66,.16,.59,15579508)}function A(F){M(F,10.75+.43,0,1.37,3.76,2.74,.28,_);for(let H of[-1,1]){M(F,10.75+.13,H*1.56,1.12,.86,2.24,.83,8737082);for(let W=0;W<5;W++)M(F,10.75-.17,H*1.435,.18+W*.35,.564,.343,.49,r(u));M(F,10.75-.2,H*1.45,.16,.71,.32,.72,10380101),M(F,10.75-.16,H*1.46,1.48,.76,.16,.78,15777153)}for(let H=-8;H<=8;H++){const W=H*.14,pt=1.48+Rs(Qi(0,1.18*1.18-W*W));M(F,10.75+.018,W,pt*.5,.137,pt,.23,r([6305831,7158821,5189671,5713950])),H%2===0&&M(F,10.75-.168,W,pt*.5,.058,pt,.13,3154986)}for(const H of[.24,.95,1.72,2.25]){const W=H>1.48?Rs(1.3923999999999999-(H-1.48)**2):1.18;M(F,10.75-.24,0,H,2*W,.093,.09,3548971);for(let pt=-3;pt<=3;pt++)M(F,10.75-.295,pt*W/3.3,H,.038,.038,.042,12944711)}for(let H=0;H<15;H++){const W=(H+.5)*Math.PI/15,pt=H===7;M(F,10.75-.17,Ci(W)*1.451,1.48+ue(W)*1.451,pt?.72:.55,.342,pt?.83:.59,pt?16040832:r(g),W),M(F,10.75-.127,Ci(W)*1.765,1.48+ue(W)*1.765,.092,.383,.39,11036231,W)}M(F,10.75-.63,0,2.92,.16,.16,.06,10115890,Math.PI/4),M(F,10.75-.67,0,2.92,.085,.085,.04,f,Math.PI/4)}for(let F=0;F<4;F++)A(F*Ve/4);for(let F=0;F<4;F++){const G=F*Ve/4;for(const B of[-1,1]){const st=t?7856127:e?12577535:14917698;M(G,10.395,.237*B,1.34,.102,.12,.09,st,Math.PI/4,l);for(let H=0;H<8;H++){const W=H*Math.PI/4;M(G,10.34,.237*B+.073*Ci(W),1.236+.085*ue(W),.035,.073,.035,st,W,l)}}if(e)for(let B=-10;B<=10;B++){const st=B*.145,H=1.48+Rs(1.8**2-st*st);M(G,10.46,st,H+.01,.215,.128+.07*ue(B),.56,15793151,0,l),B%3===0&&M(G,10.115,st,H-.122,.048,.32+.105*Ci(B),.062,11592445,0,l)}}const C=t?[5852037,3363727,8410512,10974833,4015466,6516907,9135759]:e?[2376022,6256251,2976888,10369335,10183504,6842500,5651542]:[8531764,12804409,13867353,13206867,10127196,10306112,6051157,6505299,3433577,7956054,5781058,5522768,12951672,13476719],T=[8930609,11623734,13400400,15114604,15903344,9916727],S=[2498086,4925733,3745330,3416370,7426114,5518384];for(let F=0;F<4;F++){const G=11.43+F*.805,B=1.435+F*.416;v(G,B*.5,B,.88,F%2?7160380:7883064),v(G,B,.08,.93,12810833);const st=124+F*10;for(let H=0;H<st;H++){const W=(H+F*.29+s()*.14)*Ve/st;if(Pe(ue(W*2))<.14||s()<.115)continue;const pt=p[ai(s()*p.length)],vt=.41+s()*.19,L=r(T),w=r(C),Z=s()<.19;if(M(W,G,0,B+vt*.49,.353,vt,.25,w,0,pt),M(W,G,0,B+vt+.105,.212,.23,.229,L,0,pt),M(W,G+.016,0,B+vt+.217,.23,.112,.25,r(S),0,pt),e&&M(W,G,0,B+vt+.279,.27,.086,.27,w,0,pt),Z){const rt=s()<.5?-1:1;M(W,G-.02,.224*rt,B+vt+.026,.086,.335,.11,L,-rt*.43,pt),M(W,G-.02,.298*rt,B+vt+.188,.109,.111,.116,L,0,pt)}else s()<.32&&M(W,G-.135,0,B+vt*.57,.105,vt*.85,.041,14727048,.44,pt)}for(let H=0;H<4;H++){const W=H*Ve/4;M(W,G-.24,0,B+.106,1.36,.2,.46,r(u)),M(W,G+.16,0,B+.304,1.36,.2,.46,r(u))}}function b(F,G,B,st,H){const W=Math.tan(Math.PI/G)*2*F,pt=W*.368,vt=.94;B<4&&v(F,B*.5,B,vt,7554363,G);for(let L=0;L<G;L++){const w=L*Ve/G,Z=w+Math.PI/G,rt=(st+B)*.5;if(M(Z,F,0,rt,W*.285,st-B,vt,r(u)),M(Z,F-.5,0,rt,W*.146,st-B,.39,r(g)),M(Z,F-.515,0,B+.15,W*.24,.29,.56,14062940),M(Z,F-.54,0,B+.323,W*.18,.131,.44,15775355),M(Z,F-.53,0,st-.12,W*.206,.195,.54,14261356),M(Z,F-.52,0,st+.025,W*.266,.14,.61,15778186),e){M(Z,F-.36,0,st+.157,W*.326,.165,.98,16187391,0,l);for(let dt=-2;dt<=2;dt++)M(Z,F-.893,dt*.173,st-.05,.052,.21+.22*(1+ue(dt*3.7+L)),.074,12969727,0,l);if(L%7!==3&&L%7!==4)continue}for(let dt=0;dt<11;dt++){const ot=(dt+.5)*Math.PI/11,wt=pt+.154,xt=Ci(ot)*wt,At=st+ue(ot)*wt;M(w,F-.045,xt,At,.415,wt*.305,vt+.12,r(u),ot),M(w,F-.585,xt,At,dt===5?.478:.3,wt*.296,.136,r(g),ot)}for(let dt=0;dt<14;dt++){const ot=(dt-6.5)*W/14,wt=st+Rs(Qi(0,(pt+.16)**2-ot*ot));M(w,F,ot,(wt+H)*.5,W/13.47,H-wt,vt,r(d))}M(Z,F-.54,0,(st+H)/2,W*.129,H-st,.31,13669220),M(Z,F-.61,0,H-.22,W*.217,.27,.5,15248500)}e||(v(F,H-.1,.19,1.22,8669495,G),v(F,H+.026,.17,1.46,14852720,G),v(F,H+.19,.2,1.19,10378818,G),v(F,H+.34,.145,1.47,15840887,G))}if(b(15.23,28,3,4.385,6.275),!e)b(16.58,32,6.585,7.83,9.63),v(16.58,10.18,.287,1.12,11825485,32),v(16.58,10.36,.124,1.36,15905649,32);else{const F=Hc(7830);for(let G=0;G<70;G++){const B=Ve*(G+F()*.58)/70,st=17.6+F()*4.2,H=1.55+2.46*F(),W=2.15;M(B,st,0,W+H*.36,.19,H*.75,.19,4535864,0,l);for(let pt=0;pt<5;pt++){const vt=H*(.51-pt*.089),L=W+H*(.27+pt*.163);M(B,st,0,L,vt,H*.168,vt,1983827,0,l),M(B,st,0,L+.067*H,vt*.87,H*.103,vt*.87,13034484,0,l)}}for(let G=0;G<104;G++){const B=Ve*G/104;Pe(ue(2*B))<.32||(M(B,10.53,0,1.733,.76,.114+F()*.083,.64,15399423,0,l),M(B,10.08,0,.035,.76,.05+F()*.27,.48+F()*.45,14019829,0,l))}}if(t)for(let F=0;F<28;F++){if(F===27||F===1)continue;const G=Ve*F/28,B=F%2?4.88:5.18;M(G,14.87,0,(B+5.75)/2,.039,5.75-B,.046,10134748,0,l),M(G,14.87,0,B,.375,.375,.22,2235468,Math.PI/4,l),M(G,14.71,0,B,.242,.242,.19,F%2?6022655:12553727,Math.PI/4,c),M(G,14.66,0,B,.09,.09,.19,15007743,Math.PI/4,c);for(const st of[-1,1])M(G,14.71,.17*st,B-.13,.051,.225,.12,13608048,-st*.48,l)}const R=t?[".....xxx.....","...xxx.......","..xxx.....x..",".xxx.....xxx.",".xxx......x..",".xxx.........",".xxxx.......x","..xxxx.....xx","...xxxxxxxxx.","....xxxxxxx..","......xxx...."]:e?["....x.x.x....",".x...xxx...x.","..x...x...x..","xxx.x.x.x.xxx","...xxxxxxx...",".xxxxxxxxxxx.","...xxxxxxx...","xxx.x.x.x.xxx","..x...x...x..",".x...xxx...x.","....x.x.x...."]:["......x......",".....xxx.....","......x......",".x....x....x.","x.x...x...x.x",".xx...x...xx.","x.x...x...x.x",".xx.xxxxx.xx.","..xx..x..xx..","...xx.x.xx...",".....xxx....."];function P(F,G,B,st){const H=[8528690,9772331,12988720,12527153,11344940,9378601,11280944,13446705,12263981,9771301,12199207,13120050,11280425,9708336,8526120],W=st*.078,pt=t?8380410:e?15204351:16760136,vt=B-1.1*st;M(F,G+.212,0,vt,.088,2.9*st,.09,5844776),M(F,G,0,B,1.59*st,.073,.09,9917478);for(const L of[-1,1])M(F,G,L*.76*st,B,.088,.135,.142,f),M(F,G,L*.822*st,B,.09,.09,.09,f,Math.PI/4);for(let L=-7;L<=7;L++){const w=2.6*st-Pe(L)*.086*st,Z=G+.029*(1+ue(L*1.36)),rt=H[L+7]>>>16,dt=t?(rt>>1<<16)+8960+rt:e?1245184+(rt>>1<<8)+ai(rt*.72):H[L+7];M(F,Z,L*W,B-w/2-.045,W+.002,w,.041,dt,0,a),M(F,Z-.033,L*W,B-w+.035,W+.002,.045,.04,pt,0,a),Pe(L)===7&&M(F,Z-.034,L*W,B-w/2-.072,W*.38,w-.042,.039,pt,0,a)}M(F,G-.049,0,B-.19*st,1.08*st,.035,.029,pt,0,a),M(F,G-.049,0,B-1.94*st,1.08*st,.035,.029,pt,0,a);for(const L of[-1,1])M(F,G-.036,.39*L,B-.4*st,.077,.077,.04,pt,Math.PI/4,a);for(let L=0;L<R.length;L++)for(let w=0;w<R[L].length;w++)R[L][w]==="x"&&M(F,G-.049,(w-6)*W,B-(.66+.081*L)*st,W+.002,W+.003,.041,(w+L)%5===1?pt:t?13956095:e?16777215:16764507,0,a)}for(let F=0;F<4;F++){for(const G of[-1,1]){const B=F*Ve/4+G*Math.PI/7;P(B,10.07,3.944,1.12)}P(F*Ve/4+Math.PI/4,14.28,6.318,1.27)}const U=[];function D(F,G,B){const st=1.71*B;M(F,G,0,.148*B,.494*B,.298*B,.488*B,6898490),M(F,G,0,.34*B,.384*B,.133*B,.38*B,10774081),M(F,G,0,.91*B,.153*B,1.089*B,.165*B,4795434);for(const H of[.47,1.24,1.35])M(F,G,0,H*B,.19*B,.064*B,.19*B,14192702);M(F,G,0,1.424*B,.319*B,.166*B,.325*B,5977904),M(F,G,0,1.54*B,.473*B,.157*B,.467*B,3941929),M(F,G,0,1.636*B,.561*B,.076*B,.55*B,14910510);for(let H=-2;H<=2;H++){const W=[.09,.23,.32,.19,.124][H+2]*B,pt=m[(H+2+U.length)%3];M(F,G,H*.093*B,st+W/2-.05,.124*B,W+.08,.216*B,t?7885567:16737816,-.08,pt),M(F,G-.06,H*.087*B,st+W*.36-.08,.093*B,W+.05,.18*B,t?4382719:16764198,-.09,pt),Pe(H)<2&&M(F,G-.128,H*.073*B,st+W*.32-.089,.084*B,W*.67,.106*B,t?15072767:16774050,-.125,pt)}U.push(new nt(ue(F)*G,st+.12,-Ci(F)*G))}for(let F=0;F<4;F++){for(const G of[-1,1])D(F*Ve/4+G*.227,9.941,1.03);D(F*Ve/4+Math.PI/4,10.03,.92)}const O=new Pr(1,1,1),z=new uu,N=new Cr({toneMapped:!1,fog:!1});function V(F,G){const B=new el(O,G,F.matrices.length);return F.matrices.forEach((st,H)=>{B.setMatrixAt(H,st),B.setColorAt(H,F.colors[H])}),B.computeBoundingSphere(),i.add(B),B}V(o,z),V(l,z),t&&V(c,N);const j=V(a,z);j.instanceMatrix.setUsage(Zc);const Q=j.instanceMatrix.array.slice(),Y=p.map(F=>V(F,z)),K=m.map(F=>V(F,N)),ut=32,ht=new Uint8Array(ut*ut*4);for(let F=0;F<ut;F++)for(let G=0;G<ut;G++){const B=Math.sqrt((G-15.5)**2+(F-15.5)**2)/16,st=(G+F*ut)*4;ht[st]=t?92:255,ht[st+1]=t?155:134,ht[st+2]=t?255:28,ht[st+3]=230*Qi(0,1-B)**2}const q=new ku(ht,ut,ut);q.colorSpace=_n,q.magFilter=pi,q.needsUpdate=!0;const $=new zp({map:q,blending:Pa,depthWrite:!1,transparent:!0}),tt=U.map(F=>{const G=new lu($);return G.position.copy(F).multiplyScalar(.981),G.position.y=F.y,i.add(G),G}),lt=e?970:t?180:120,it=Float32Array.from({length:lt*4},Hc(1958)),gt=new vn,Dt=new hn(new Float32Array(lt*3),3);Dt.setUsage(Zc),gt.setAttribute("position",Dt);const k=new Gp(gt,new Vp({color:e?16777215:t?8445951:16763242,size:e?.057:.043,transparent:!0,depthWrite:!1,opacity:e?.81:t?.72:.76,blending:e?vr:Pa}));k.frustumCulled=!1,i.add(k);function Lt(F){for(let G=0;G<lt;G++){const B=G*4,st=it[B],H=it[B+1],W=it[B+2],pt=it[B+3];if(e){const vt=H-F*(.075+pt*.064);Dt.setXYZ(G,st*21-10.5+ue(F*.9+W*9)*.52,(vt-ai(vt))*8,W*20-10)}else if(t){const vt=5.1+4.59*W;Dt.setXYZ(G,vt*Ci(st*Ve)+.36*ue(F+pt*31),.48+H*3.65+.38*ue(F*1.89+W*23),vt*ue(st*Ve))}else{const vt=U[G%U.length],L=(H+F*(.34+pt*.35))%1;Dt.setXYZ(G,vt.x+(st-.5)*(.28+.4*L)+.28*L,vt.y+L*L+.08,vt.z+(W-.5)*.52)}}Dt.needsUpdate=!0}return Lt(0),{root:i,update(F,G=0){const B=Math.max(0,Math.min(1,G));Lt(F);const st=j.instanceMatrix.array;for(let H=12;H<st.length;H+=16){const W=Q[H],pt=Q[H+1],vt=Q[H+2],L=Math.max(0,(W*W+vt*vt>155?6.318:3.944)-pt),w=ue(W*1.62+vt*1.36-pt*.76+F*2.8)*L*.018;st[H]=W+w,st[H+2]=vt+w*.79}j.instanceMatrix.needsUpdate=!0,Y.forEach((H,W)=>{H.position.y=.025*ue(3.6*F+4*W)+.068*Qi(0,ue(1.62*F+W*1.14))**8+B*(.09+.17*Qi(0,ue(10.24*F+W*1.42)))}),K.forEach((H,W)=>{H.position.y=.048*ue(17.5*F+2.23*W)+.018*ue(29.1*F+1.37*W)}),tt.forEach((H,W)=>H.scale.setScalar((t?2.97:2.21)+.27*ue(F*11.6+W*3.8)+.18*ue(F*7.48+W*2.4)))}}}function Wf(n,t="sunset"){const e=document.createElement("canvas");e.width=640,e.height=360;const i=e.getContext("2d");let s=34791;const r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=t==="moon",a=t==="snow",l=i.createLinearGradient(0,0,0,168);(o?["#100f34","#1d2157","#384286","#625db4","#9c73c1","#df99c8"]:a?["#5389bd","#80b6d7","#c6e7f9","#ffded0","#fff4dc","#d9eafb"]:["#8c4761","#d96261","#f18256","#ffaf59","#ffe895","#ffe7a2"]).forEach((E,x)=>l.addColorStop(x/5,E)),i.fillStyle=l,i.fillRect(0,0,640,360);const p=213,m=n<1?51:65,u=n<1?15:o?24:26,d=640/(n*360),g=(E,x,M,v,y)=>{i.fillStyle=y,i.fillRect(Math.round(E),Math.round(x),Math.round(M),Math.round(v))};if(o){for(let E=0;E<365;E++){const x=r()*640,M=r()*143,v=r();g(x,M,v>.87?2:1,v>.87?2:1,v>.8?"#d4f7ff":"#a39eda"),v>.952&&(g(x-2,M,5,1,"#cbeafa"),g(x,M-2,1,5,"#cbeafa"),g(x,M,1,1,"#ffffff"))}for(let E=0;E<640;E+=2){const x=78+21*Math.sin(E*.014)+9*Math.sin(E*.031),M=20+Math.sin(E*.026)*9+r()*7;for(let v=0;v<10;v++)g(E,x-M+v*M*.1,2,M*.1+1,"rgba(82,218,230,"+.009*v+")")}}i.save(),i.translate(p,m),i.scale(d,1),i.translate(-p,-m);const _=i.createRadialGradient(p,m,12,p,m,o?95:165);_.addColorStop(0,o?"#dbfaff":a?"#fffbeb":"#ffef99"),_.addColorStop(.32,o?"#79b9ed87":a?"#fff3c698":"#ffb532a8"),_.addColorStop(1,o?"#546cf100":a?"#eefcff00":"#ff9f2700"),i.fillStyle=_,i.fillRect(p-172,m-172,344,344);for(let E=-u;E<=u;E++){const x=Math.round(Math.sqrt(u*u-E*E));g(p-x,m+E,2*x,1,o?"#edfbff":"#fffbd0"),o&&x>4&&g(p-x,m+E,Math.floor((x*.19+1)*(1+E/u)),1,"#b4dbff")}if(o)for(const[E,x,M,v]of[[-9,-6,7,3],[-6,-8,4,2],[9,4,6,4],[6,7,5,2],[-3,10,3,2]]){const y=u/24;g(p+E*y,m+x*y,M*y,v*y,"#c8e5ff")}i.restore();const f=o?19:a?34:55;for(let E=0;E<f;E++){const x=Math.round(r()*660-50),M=Math.round(r()*98+(o?22:0)),v=r()*13+4;if(!(Math.abs(x-p)<u*d+27&&Math.abs(M-m)<u)){for(let y=0;y<v;y++){const A=Math.round(x+y*4),C=Math.round(Math.sin(y/v*Math.PI)*r()*(o?4:9));g(A,M-C-1,7,2+C,o?"#737bc7":a?"#fffbeb":M<40?"#f89c69":"#ffcf7c"),g(A,M-C-1,7,Math.max(1,C-1),o?"#444988":a?"#e1f1fb":M<40?"#bb5358":"#f58452")}g(x+6,M+4,Math.round(30*r()),1,o?"#7278bc":a?"#fff9ef":"#ffd590")}}if(a){const E=(M,v,y,A,C,T,S)=>{for(let b=0;b<640;b+=2){let R=0,P=500;for(let j=0;j<M.length;j++){const Q=v[j]+Math.abs(M[j]-b)*(n<1?.46:.81+.035*(j%4));Q<P&&(P=Q,R=j)}const U=M[R],D=b-U,O=P+Math.sin(b*.21)*2.2+Math.sin(b*.08)*3.2+r()*2,z=Math.max(0,y-O-Math.abs(D)*.13+Math.sin(b*.21)*4+Math.sin(b*.72)*3),N=Math.max(0,D*2.1+Math.sin(b*.175)*3);g(b,O,2,230,D<0?A:C),g(b,O,2,z,S),g(b,O+Math.min(z,N),2,Math.max(0,z-N),T);const V=Math.min(z,Math.abs(D)*.54+Math.sin(b*.34)*4);V>4&&g(b,O+z-V,2,V+1,D<0?A:C),z>4&&r()<.43&&g(b,O+z-2,2,3+r()*6,D<0?T:S)}},x=n<1;E([12,111,177,288,409,492,594],x?[73,51,98,78,42,84,54]:[55,24,93,41,17,65,31],x?112:76,"#749abd","#42658e","#fff3e7","#96bedc"),E([41,140,245,337,465,570,660],x?[97,116,103,91,87,118,92]:[68,91,78,64,58,85,67],x?113:83,"#679bb8","#426e96","#d7ecf5","#87b1db")}if(t==="sunset")for(const[E,x]of[[365,61],[380,55],[397,54],[374,70],[410,58]])g(E,x,3,1,"#8e4c46"),g(E+3,x+1,2,1,"#8e4c46"),g(E+5,x,3,1,"#8e4c46");const h=new Y1(e);return h.magFilter=h.minFilter=Mn,h.colorSpace=_n,h}const Xf=Ae.lerp,Vv=De,or=n=>document.getElementById(n),ar=Ae.clamp,oa=new Fe,Wn=n=>{const t=Math.sin(n*1201+723)*58551;return t-Math.floor(t)},$f=n=>ie(n.kind)?[n.kind,n.profile.height,n.mass,n.profile.reach,n.profile.appearance??"male"].join():n.kind;function fh(n,t){const e=Dv(n.kind,n.profile,1);e.root.rotation.y=(t==="left"?1:-1)*Math.PI*(ie(n.kind)?.415:.432),e.pose("idle",0,0);const i=new zs().setFromObject(e.root,!0),s=t==="left"?i.max.x:-i.min.x,r=t==="left"?-i.min.x:i.max.x;return{...e,front:s,back:r,height:i.max.y,width:i.max.z-i.min.z}}function ph(n){return ie(n.kind)?1:ul(n.kind,n.mass).scale}function aa(n){return ie(n.kind)?n.profile.height*.007:ul(n.kind,n.mass).shoulder/100}function Gv(n){n.traverse(t=>{t instanceof We&&t.geometry.dispose()}),n.removeFromParent()}function qf(){const n=new ml(1,40),t=new We(n,new Cr({color:4396839,transparent:!0,opacity:.35,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t}function Wv(n){const t=or("world"),e=new OM({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),i=new V1,s=new $n(41,1,.045,60),r=new zM(s,t);r.enabled=!1,r.minDistance=2.25,r.maxDistance=8.9,r.minPolarAngle=.22,r.maxPolarAngle=Math.PI/2-.045,r.enablePan=!1;const o=Bv(i),a=Fv(i);let l,c=n.venue??"sunset",p=Gf(c);i.add(p.root);let m=0;i.fog=new Qc(16622185,.029);const u=new tf(16768931,2.35);u.position.set(-5,7,-4),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.012,u.shadow.bias=-3e-4;const d=new tf(16767932,1.35);d.position.set(3,4,5);const g=new K1;i.add(g,u,d);function _(){const Y=zv(c);u.color.setHex(Y.key),u.intensity=Y.keyPower,d.color.setHex(Y.fill),d.intensity=Y.fillPower,g.color.setHex(Y.hemi),g.groundColor.setHex(Y.ground),g.intensity=Y.hemiPower,i.fog=new Qc(Y.fog,Y.density),document.body.dataset.venue=c}_();function f(Y){const K=new Set,ut=new Set;p.root.traverse(ht=>{if(ht instanceof We||ht instanceof Gp||ht instanceof lu){ht instanceof el&&ht.dispose(),ht instanceof lu||ht.geometry.dispose();for(const q of Array.isArray(ht.material)?ht.material:[ht.material])ut.add(q)}});for(const ht of ut){for(const q of Object.values(ht))q instanceof je&&K.add(q);ht.dispose()}for(const ht of K)ht.dispose();p.root.removeFromParent(),c=Y,p=Gf(c),i.add(p.root),_(),i.background instanceof je&&i.background.dispose(),i.background=Wf(s.aspect,c)}e.shadowMap.enabled=!0,e.shadowMap.type=Eu;const h={left:fh(n.left,"left"),right:fh(n.right,"right")};let E=structuredClone(n);const x={left:ph(E.left),right:ph(E.right)},M={left:qf(),right:qf()};for(const Y of De)h[Y].root.scale.setScalar(x[Y]),i.add(h[Y].root,M[Y]);const v=new el(new Pr(1,1,1),new Cr({transparent:!0,opacity:.83,depthWrite:!1}),260);v.frustumCulled=!1,i.add(v);const y=new Xt;let A=0,C=1.45,T=1,S=1;const b=(Y,K,ut,ht,q,$=1)=>{A>=260||ht<=0||(oa.position.set(Y,K,ut),oa.scale.set(ht,ht*$,ht),oa.rotation.z=10*K+ut*7,oa.updateMatrix(),v.setMatrixAt(A,oa.matrix),v.setColorAt(A++,y.setHex(q)))};function R(Y){(Y.venue??"sunset")!==c&&f(Y.venue??"sunset");for(const K of De)$f(Y[K])!==$f(E[K])&&(Gv(h[K].root),h[K]=fh(Y[K],K),i.add(h[K].root)),x[K]=ph(Y[K]),h[K].root.scale.setScalar(x[K]);E=structuredClone(Y),D()}function P(Y=C){C=Y,T=t.clientWidth,S=t.clientHeight;const K=Math.max(C,T/1260);e.setSize(Math.round(T/K),Math.round(S/K),!1),s.aspect=T/S,Math.abs(m-s.aspect)>.01&&(i.background instanceof je&&i.background.dispose(),m=s.aspect,i.background=Wf(m,c)),s.updateProjectionMatrix(),r.enabled||D()}function U(Y,K,ut=0){const ht=new nt(Y,K,ut).project(s);return[(ht.x+1)*T*.5,(1-ht.y)*S*.5]}function D(){const Y=T/S,K=T<=760&&S>T,ut=or("dock").getBoundingClientRect(),ht=ut.top>0?Math.min(.747,(ut.top-Math.max(19,S*.038))/S):.68,q=K?Math.max(122,or("modes").getBoundingClientRect().bottom+50):S<500?100:145,$=Math.max(.225,(q+20)/S),tt=_t=>({h:h[_t].height*x[_t],nose:h[_t].front*x[_t],tail:h[_t].back*x[_t]}),lt=tt("left"),it=tt("right"),gt=lt.nose+lt.tail,Dt=it.nose+it.tail,k=(gt+Dt)*(K?1.22:1.39),Lt=Math.max(lt.h,it.h),F=ar(Lt/1.45,.43,1),G=Math.max(Lt*1.035/Math.max(.2,ht-$),Math.max(k,(K?5.34:6.1)*F)/Y,3.9*F),B=Math.min(7.5,G/(2*Math.tan(Ae.degToRad(41)/2))),st=G*(ht-.5);s.fov=Ae.radToDeg(2*Math.atan(G/(2*B))),s.updateProjectionMatrix(),s.position.set(0,st+.51,B),s.lookAt(0,st,0),s.updateMatrixWorld();const H=G*Y,W=H*(K?.048:.065),pt=Math.max(-H*(K?.29:.255),-H/2+W+lt.tail),vt=Math.min(H*(K?.194:.223),H/2-W-it.tail),L=Math.max(0,(K?.115:.19)*H-(vt-it.nose-pt-lt.nose)),w=Math.max(-H/2+W+lt.tail,pt-L/2),Z=Math.min(H/2-W-it.tail,vt+(L-(pt-w)));h.left.root.position.set(w,0,0),h.right.root.position.set(Z,0,0);for(const _t of De)h[_t].root.rotation.y=(_t==="left"?1:-1)*Math.PI*(ie(E[_t].kind)?.415:.432);const[rt,dt]=U(w,0),[ot]=U(Z,0),wt=U(0,Lt)[1],xt=Math.max(q,wt-Math.max(18,S*.032)),At=(_t,Nt,X)=>{_t.style.left=Nt+"px",_t.style.top=X+"px"};At(or("myself"),K?T*.24:ar(rt,T*.215,T*.31),xt),At(or("opponent"),K?T*.745:ar(ot,T*.69,T*.785),xt);const Ut=U((w+lt.nose+Z-it.nose)*.5,0)[0];At(or("versus"),K?T*.49:Ut,K?xt-27:wt*.44+dt*.56);const mt=or("ruler"),Et=dt-U(w,1)[1],Ft=Math.min(4,Math.max(1,Math.round(Lt))),Pt=Et*Ft;At(mt,K?T*.083:Math.max(46,rt-Et*(lt.tail+.34)),dt-Pt),mt.style.height=Pt+"px",mt.hidden=!ie(E.left.kind)||Pt<58,mt.dataset.size!==String(Ft)&&(mt.dataset.size=String(Ft),mt.innerHTML=Array.from({length:Ft*10+1},(_t,Nt)=>'<div class="'+(Nt%10===0?"big":Nt%5===0?"mid":"")+'">'+(Nt%10===0?"<span>"+(Ft*10-Nt)*10+"</span>":"")+"</div>").join(""))}function O(Y){const{root:K,front:ut,back:ht}=h[Y],q=M[Y],$=ie(E[Y].kind),tt=$?E[Y].profile.height/175:x[Y];q.position.set(K.position.x,.009,K.position.z),q.scale.set(($?.34:Math.min(.65,(ut+ht)*.21))*tt,($?.52:(ut+ht)*.39)*tt,1),q.rotation.set(-Math.PI/2,K.rotation.y,0,"YXZ")}function z(Y,K,ut,ht){let q=0;for(let $=Y.events.length-1;$>=0;$--){const tt=Y.events[$],lt=K-tt.t;if(lt<0)continue;if(lt>.65)break;const it=Y.frames[Math.min(Y.frames.length-1,Math.round(tt.t*60))],gt=tt.kind==="block"?ln(tt.from):tt.from,Dt=x[gt],k=it[ln(gt)],Lt=it[gt];if(tt.kind==="hit"||tt.kind==="block"){const F=tt.kind==="hit"?1:.52;ht&&lt<.19&&(q+=F*(1-lt/.19)*Math.min(1,tt.damage/34));const G=Math.min(aa(E[gt]),aa(E[ln(gt)]))*.92;for(let B=0;B<15;B++){const st=B*2.4+$,H=(.55+Wn(B+$)*1.8)*lt,W=ar(h[ln(gt)].front*x[ln(gt)]/Math.max(.01,Math.hypot(k.x-Lt.x,k.z-Lt.z)),.12,.8),pt=Xf(k.x,Lt.x,W),vt=Xf(k.z,Lt.z,W);b(pt+Math.sin(st)*H,G+Math.cos(st)*H-2*lt**2,vt+.25+Math.sin(3*B)*H,.063*(1-lt/.37)*F,[16765517,16775853,16742194][B%3],2)}}if(tt.kind==="fire")for(let F=0;F<66;F++){const G=ar(lt*3.1-Wn(F)*.84,0,1),B=Wn(F+331),st=(.9+G*2.08)*Dt;b(Lt.x+Math.sin(Lt.yaw)*st+(B-.5)*G,1.07*Dt+(Wn(F+71)-.41)*(.3+G*.9),Lt.z+Math.cos(Lt.yaw)*st+(Wn(5*F)-.5)*G,(1-lt/.65)*(.09+.14*B),[16733201,16761640,16775072][F%3])}}for(const $ of Vv){const tt=ut[$];if(["run","dodge","charge","pounce","fall","walk"].includes(tt.action))for(let lt=0;lt<18;lt++){const it=(K*2.43+Wn(lt))%1,gt=Y.frames[Math.max(0,Math.floor((K-it*.32)*60))][$];b(gt.x+(Wn(lt+3)-.5)*.82,it*.31,gt.z+(Wn(lt+51)-.5)*.55,.084*(1-it),c==="snow"?lt%2?15597055:12969471:c==="moon"?lt%2?11838939:14073007:lt%2?16368759:16767886)}}return q}function N(Y,K,ut,ht=!0){A=0;let q=0;if(K)for(const tt of K.events){const lt=Y-tt.t;lt>=0&&lt<1.18&&(q=Math.max(q,(1-lt/1.18)*(tt.kind==="finish"?1:tt.kind==="dodge"?.4:Math.min(1,tt.damage/28))))}p.update(Y,q);let $;if(K){const tt=Math.min(Math.floor(Y*60+1e-4),K.frames.length-1);$=K.frames[tt],l?.replay!==K?l=Lv(K):l.extend();for(const G of De){const B=h[G],st=$[G];B.root.position.set(st.x,0,st.z),B.root.rotation.y=st.yaw,B.pose(st.action,st.phase,Y,aa(E[ln(G)]),l.stride[G][tt]);const H=E[G].kind;if((H==="flare"||H==="titan")&&["punch","kick","run"].includes(st.action)){const W=E[G].profile.height/175;for(let pt=0;pt<12;pt++){const vt=(Y*2.25+Wn(pt))%1;b(st.x+(.45*Math.cos(pt*3)+.27*Math.sin(st.yaw))*W,(.22+vt*1.4)*W,st.z+.33*Math.sin(pt*3)*W,.042*(1-vt)*W,H==="flare"?pt%2?16748850:16772198:8256493,2)}}}const lt=z(K,Y,$,ut),{left:it,right:gt}=$,Dt=(it.x+gt.x)*.5,k=(it.z+gt.z)*.5,Lt=Math.max(h.left.height*x.left,h.right.height*x.right),F=Math.max(.34,.48*Lt);if(r.enabled){const G=new nt(Dt,F,k).sub(r.target);s.position.add(G),r.target.add(G),r.maxDistance=Math.max(2.6,9.4-Math.hypot(Dt,k)),r.update()}else{const G=$.live&&T>S?ar(1-2*ar(S*.39,138,206)/T,.52,.87):1,{targetX:B,targetZ:st,d:H,angle:W,span:pt,focus:vt,rise:L}=Iv(l,tt,Y,$,s.aspect,Lt,{left:h.left.back*x.left,right:h.right.back*x.right},ht,G);s.fov=Ae.radToDeg(2*Math.atan(pt/(2*H))),s.updateProjectionMatrix(),s.position.set(B+Math.sin(W)*H+.063*lt*Math.sin(111*Y),vt+L*H+.048*lt*Math.sin(169*Y),st+Math.cos(W)*H),s.lookAt(B,vt,st)}$.live?a.draw(K,Y,$):a.clear(),o.draw(K,Y,s,{left:aa(E.left),right:aa(E.right)},{left:h.left.front*x.left,right:h.right.front*x.right})}else{o.clear(),a.clear(),l=void 0;for(const tt of De)h[tt].pose("idle",0,Y/Math.sqrt(x[tt]));for(let tt=0;tt<(c==="snow"?0:48);tt++){const lt=(Y*.096+Wn(tt*3))%1;b((Wn(tt+612)-.5)*10+lt*1.2,lt*3.5,Wn(tt+21)*7-4,.018*Math.sin(Math.PI*lt),c==="moon"?8643583:16767617)}}return O("left"),O("right"),v.count=A,v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),e.render(i,s),$}function V(Y){r.enabled=Y,Y&&(s.fov=Math.min(80,s.fov),s.updateProjectionMatrix(),r.target.set((h.left.root.position.x+h.right.root.position.x)/2,.83,(h.left.root.position.z+h.right.root.position.z)/2))}P();function j(Y,K){const ut=Y.getContext("2d"),[ht,q]=U(h[K].root.position.x,0),$=q-U(h[K].root.position.x,Math.max(2.04,E[K].profile.height/100+.14))[1],tt=$*Y.width/Y.height,lt=t.width/T,it=t.height/S;ut.imageSmoothingEnabled=!1,ut.drawImage(t,(ht-tt*(K==="left"?.47:.53))*lt,(q-.94*$)*it,tt*lt,$*it,0,0,Y.width,Y.height)}function Q(Y){const K=h[Y],ut=K.root.position;return U(ut.x,K.height*x[Y]+.17,ut.z)}return{resize:P,render:N,update:R,orbit:V,arrange:D,preview:j,anchor:Q,get free(){return r.enabled}}}const _e=n=>document.getElementById(n),_u=n=>_e(n),be=(n,t)=>_e(n).onclick=t,Fn=(n,t)=>_e(n).textContent=t,Ii=()=>dm({icons:{Crown:F0,Gamepad2:V0,Target:am,SlidersHorizontal:im,Trophy:cm,ChevronRight:N0,Sunset:rm,Moon:q0,Snowflake:sm,Scale:Q0,Compass:k0,Flame:H0,Shield:em,Pawprint:Md,Rotateccw:vd,Volumex:yd,Logout:xd,Eyeoff:_d,Circleplay:gd,History:G0,Volume2:lm,VolumeX:yd,Settings:tm,Maximize:X0,Pencil:Z0,PawPrint:Md,Weight:hm,Plus:J0,Minus:$0,Equal:B0,RotateCcw:vd,Dices:O0,Swords:om,Play:K0,Pause:j0,LogOut:xd,Orbit:Y0,EyeOff:_d,Eye:z0,X:um,LayoutGrid:W0,Shuffle:nm,CirclePlay:gd},nameAttr:"data-icon"}),Ml=(n,t)=>{_e(n).innerHTML=t},Oa=r0();op(Oa.current().tag);const qe=lp();let Io,ys,kn,Vc,n0="left";const ol=n=>Ge(n.kind)+" · "+n.mass+" kg";function xu(n){return n.winner==="draw"?"战成平局":(n.config.left.kind===n.config.right.kind?mr(n.winner):"")+Ge(n.config[n.winner].kind)+"获胜"}const Yf=!matchMedia("(prefers-reduced-motion: reduce)").matches,jf={sound:!0,shake:Yf,cinema:Yf,slow:!0,low:innerWidth<760},en={...jf,...ze.get("prefs",jf)},xe=_e("dialog"),Us=_u("seek"),Zf=[...document.querySelectorAll("meter")],Kf=[...document.querySelectorAll("progress")];let On,Te=null,we=0,To=1,xn=!0,Uo=!1,ss=!1,Yt=null,is,al=0,Jf=0,ca=0,cl=!1;const Gc=n=>{Fn("toast",n),clearTimeout(Jf),Jf=window.setTimeout(()=>Fn("toast",""),2300)};function Yn(n,t,e){Ml("content",'<div class="dialogTitle"><h2>'+n+'</h2><button id="close" class="square" aria-label="关闭">'+ge("X")+"</button></div>"+t),be("close",()=>xe.close()),xe.onclose=()=>{xe.onclose=null,e?e():Te&&ss&&!Uo&&br()},Ii(),xe.open||xe.showModal(),xe.scrollTop=0}xe.addEventListener("click",n=>{if(n.target!==xe)return;const t=xe.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&xe.close()});function Qf(n){n0=n;const{kind:t,profile:e}=qe[n];if(!ie(t))return;const i=t==="titan";Yn(mr(n)+" · "+Ge(t),`<form id="form">
    ${t==="human"?`<div class="appearance" role="group" aria-label="人类外观">
      ${["male","female"].map(o=>`<label><input type="radio" name="appearance" value="${o}" ${(e.appearance??"male")===o?"checked":""}>
        <img src="${fi("human",{...e,appearance:o})}" alt=""><span>${o==="female"?"女性":"男性"}<small>${o==="female"?"高位抱架":"前手试探"}</small></span></label>`).join("")}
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
    <div class="row"><label>格斗经验<select name="training">${["无训练经验","入门训练","长期训练","专业选手"].map((o,a)=>'<option value="'+a+'" '+(a===e.training?"selected":"")+">"+o+"</option>").join("")}</select></label></div>
    <p class="notes">${qc(t)?"原创幻想角色，能力超出真实人类范围。":"体重 25–500 kg。男女外观的站姿和收招不同，相同体测下战力一致。"}</p>
    <button class="primary" type="submit">保存分身</button>
    <p class="notes">回放会在本机保存体测数据。只有加入共享榜后才会向服务器提交对战数据。</p></form>`);const s=_e("form"),r=()=>{const o=new FormData(s),a=Number(o.get("height"));return{...t==="human"?{appearance:o.get("appearance")}:{},height:a,weight:Number(o.get("weight")),reach:Number(o.get("reach"))||a,sprint:Number(o.get("sprint"))||16,training:Number(o.get("training"))}};s.oninput=()=>{clearTimeout(ca),s.checkValidity()&&(ca=window.setTimeout(()=>{ca=0,xe.open&&On.update({...qe,[n]:Bn(t,r())})},140))},s.onsubmit=o=>{o.preventDefault();const a=r();cp(n,t,a),qe[n]=Bn(t,a),ys(),xe.close()},xe.onclose=()=>{clearTimeout(ca),ca=0,On.update(qe)}}function Mu(){me.toggle(en.sound),Ml("audio",ge(en.sound?"Volume2":"VolumeX")),Ii(),_e("audio").title=en.sound?"关闭声音":"开启声音",_e("audio").setAttribute("aria-label",_e("audio").title)}function Xv(){const n=["sound","slow","shake","cinema","low"];Yn("设置",n.map((t,e)=>'<label class="choice">'+["现场音效","关键命中慢放","撞击震屏","电影跟拍","省电画质"][e]+'<input id="pref-'+t+'" type="checkbox" '+(en[t]?"checked":"")+"></label>").join("")+'<p>点击场地名切换日落、月夜和雪山。战术可分别设置，还能试算均势体重。点「训练」可先练习操作。点击头像选角，点击人类姓名牌切换男女外观或编辑体测。红条为生命，黄条为体力。</p><p class="notes">动物按体重比的立方根缩放。模拟考虑爪牙、体型、惯性与训练，幻想角色另有特殊能力。60 秒内未分胜负则为平局。游戏仅供娱乐，不能预测真实对抗。</p>'),n.forEach(t=>_u("pref-"+t).onchange=()=>{en[t]=_u("pref-"+t).checked,ze.put("prefs",en),t==="sound"&&Mu(),t==="low"&&Ea()})}function $v(){const n=Oa.history(),t=ze.get("scores",[]),e=n.map((s,r)=>{const o=s.config;return`<button class="historyEntry" data-id="${r}">
      <img src="${fi(o.left.kind,o.left.profile)}" alt=""><b>${Ge(o.left.kind)} vs ${Ge(o.right.kind)}
      <small>${o.left.mass} kg / ${o.right.mass} kg · ${s.duration.toFixed(1)} 秒</small>${s.time?"<small>"+new Date(s.time).toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})+"</small>":""}
      <small>${Cs[o.venue??"sunset"].name} · ${o.live?s.practice?"训练":s.trial?"挑战赛":"手操":Zn[li(o,"left")].name} / ${Zn[li(o,"right")].name}</small><span>${xu(s)}</span></b><img src="${fi(o.right.kind,o.right.profile)}" alt="">${ge("circle-play")}</button>`}).join(""),i=t.length?"<details><summary>旧版战绩 · 仅查看</summary>"+t.map(s=>'<p class="notes">'+ol(s.config.left)+" 对 "+ol(s.config.right)+" · "+xu(s)+"</p>").join("")+"</details>":"";Yn("对战记录",'<button id="historyRanks" class="rankLink">'+ge("crown")+'<span id="historyName"></span> · 查看排行</button>'+(e?e+'<p class="notes">此玩家在本机最近 50 场，点击任一场回看。</p>':i?"":"<p>还没有对战记录。完成第一场对决后，就能在这里比较不同体重下的结果。</p>")+i),Fn("historyName",Xc(Oa.current())),be("historyRanks",()=>Io.open()),document.querySelectorAll(".historyEntry").forEach(s=>s.onclick=()=>{const r=n[Number(s.dataset.id)];xe.close(),No(!0,r.inputs?_0(r.config,r.inputs):fl(structuredClone(r.config)))})}function qv(){const n=[1,1.5,2,.25,.5];To=n[(n.indexOf(To)+1)%n.length],Fn("rate",To+"×")}function Gu(n){On.orbit(n),_e("orbit").classList.toggle("on",n),_e("orbit").setAttribute("aria-pressed",String(n)),_e("orbit").title=n?"切回跟拍":"自由视角",Ml("orbit",ge("Orbit")+"<span>"+(n?"切回跟拍":"自由视角")+"</span>"),Ii(),n&&Gc("拖动环视，双指或滚轮缩放")}function Sa(n){_e("show").hidden=n,_e("playback").hidden=!n}function Wc(){if(Te||xe.open||document.body.dataset.mode!=="setup")return;const n=location.hash;if(!n.startsWith("#trial=")&&!n.startsWith("#score="))return;if(window.history.replaceState(window.history.state,"",location.pathname+location.search),n.startsWith("#score=")){Io.invitation(n);return}const t=R0(n);t===void 0?Yn("无法读取挑战","<p>这条邀请不完整，请让好友重新分享挑战路线。</p>"):kn.invitation(t)}function br(){kn.clear(),Yt=null,is.controls.reset(),xe.onclose=null,xe.close(),document.body.dataset.mode="setup",Te=null,xn=!0,_e("header").hidden=_e("setup").hidden=!1,_e("show").hidden=_e("playback").hidden=!0,Gu(!1),me.stop(),ys(),Ea(),Fn("toast",""),window.setTimeout(Wc,0)}function Sr(n){Te&&(xn=n,n?me.stop():(!Yt&&we>=Te.duration&&(we=0,ss=!1,Uo=!0),me.play("crowd")),Ml("pause",ge(xn?"Play":"Pause")),Ii(),_e("pause").title=xn?"播放":"暂停")}function Ns(n,t=!1,e){if(kn.entry&&n.left.kind==="human"&&(n.left.profile.appearance=Aa("left")),!n.live){No(!1,fl(n));return}const i=structuredClone(n),s=fp(i);No(!1,s.replay,0,{battle:s,tape:g0(),countdown:2,lag:0,practice:t,rematch:e})}function i0(n){kn.clear();const t=Bn("human"),e=Bn("lion");t.profile.appearance=Aa("left"),e.mass=e.profile.weight=30,Ns({left:t,right:e,seed:71,venue:qe.venue,live:!0},!0,n)}function Yv(){Yn("训练场",`<div class="trainingPair"><img src="${fi("human",{...qe.left.profile,appearance:Aa("left")})}" alt="">人类 70 kg <b>VS</b> 雄狮 30 kg<img src="${fi("lion")}" alt=""></div>
    ${mp()}${pp("human")}
    <button id="startTraining" class="primary">${ge("gamepad-2")}开始训练</button>
    <p class="notes">三颗星可分多场点亮，保留到标签页关闭。训练不会改变自由对决配置。</p>`),be("startTraining",()=>i0())}function mh(){if(!Yt||xn||ss||xe.open)return;const n=Yt;is.controls.reset(),Sr(!0),Yn("对战暂停",pp(n.battle.replay.config.left.kind)+'<button class="primary" id="resume">'+ge("play")+'继续对战</button><div class="split"><button class="ghost" id="restartLive">'+ge("rotate-ccw")+'重新开始</button><button class="ghost" id="leaveLive">'+ge("log-out")+"退出对战</button></div>",()=>{Yt===n&&!ss&&(ll=performance.now(),Sr(!1))}),be("resume",()=>xe.close()),be("restartLive",()=>Ns(n.battle.replay.config,n.practice,n.rematch)),be("leaveLive",br)}function No(n=!1,t,e=0,i=null){xe.onclose=null,xe.close(),is.controls.reset(),Yt=i,document.body.dataset.mode=n?"replay":Yt?"live":"battle",Te=t??fl(structuredClone(qe)),Vc=C0(Te,kn.entry),Yt&&(is.begin(Te,Yt.practice),is.draw(Te,Te.frames[0],Yt.countdown)),Uo=n,we=e,To=e>0?.5:1,ss=!1,Fn("rate",To+"×"),Fn("comment",""),Fn("toast",""),me.stop(),_e("header").hidden=_e("setup").hidden=!0,On.update(Te.config),Sa(!0),Gu(!1),Sr(!1),Us.max=String(Te.duration),Us.value=String(we),dl(Us),Fn("ally",ol(Te.config.left)),Fn("foe",ol(Te.config.right));const s=Te;me.unlock().then(()=>{if(Te!==s||xn||(me.play("crowd"),e>0))return;me.play("bell",1,1.35);const r=De.find(o=>["lion","bear","tiger","ember","polar","blackbear"].includes(s.config[o].kind));if(r){const o=s.config[r].kind;me.play("roar",o==="lion"?1:o==="ember"?1.34:o==="tiger"?.91:.74,.66,r==="left"?-.35:.35)}}),al=-1,ll=performance.now()}function jv(){if(!Te||ss)return;const n=Te;if(ss=!0,Sr(!0),Sa(!0),Uo)return;is.controls.reset();const t=Io.save({id:wa(16),time:Date.now(),config:n.config,duration:n.duration,winner:n.winner,...kn.entry?{trial:{league:kn.entry.league,stage:kn.entry.stage}}:{},...Yt?{inputs:Yt.tape.inputs,practice:Yt.practice}:{}});me.play("bell",.9,2.3);const e=w0(n),i=kn.finished(n),s=Yt?.rematch,r=kn.entry?.league,o=i?.title??(Yt&&n.winner!=="draw"?n.winner==="left"?"你获胜了":"你落败了":xu(n));Yn(o,`<div class="versusLine"><span>${Ge(n.config.left.kind)}<small>${n.config.left.mass} kg</small></span>对阵<span>${Ge(n.config.right.kind)}<small>${n.config.right.mass} kg</small></span></div>
    <div class="results"><div><b>${n.duration.toFixed(1)}s</b>对战时长</div><div><b>${n.hits} / ${n.rightHits}</b>命中 左/右</div><div><b>${n.dodges} / ${n.rightDodges}</b>闪避 左/右</div></div>
    ${Yt?S0(n,Yt.practice,!i):""}
    ${t?'<button id="resultRanks" class="rankLink">'+ge("crown")+t+" · 看排行</button>":""}
    ${r===void 0?"":_p(r)}
    <div class="recap">${Cs[n.config.venue??"sunset"].name} · ${Yt?Yt.practice?"训练":"手操":Zn[li(n.config,"left")].name} 对 ${Zn[li(n.config,"right")].name}<small>点击精彩瞬间慢放</small></div>
    ${e.map((a,l)=>'<button class="event" data-index="'+l+'">'+ge("circle-play")+"<time>"+a.t.toFixed(1)+"s</time><span>"+a.text+"</span>"+(a.damage?"<b>−"+a.damage+"</b>":"")+"</button>").join("")}
    <div class="split"><button class="ghost" id="replay">${ge("CirclePlay")}观看回放</button><button class="ghost" id="retry">${ge("RotateCcw")}${Yt?.practice?"再练一次":"重新挑战"}</button></div>
    <button class="primary" id="again">${i?.next??(s?"再战原对手":Yt?.practice?"返回自由对决":"调整体重再战")}</button>
    <p class="notes">${i?"点击关闭返回自由对决。已通过的关卡可随时再战。":s?"训练不计分。再战时恢复原阵容和初始站位。":Yt?.practice?"训练星星可以分多场点亮。":"调重再战会保留初始站位与随机种子，方便比较。重新挑战会开启一场新的遭遇。"}</p>`,br),be("again",i?i.action:s?()=>Ns(s):br),r!==void 0&&xp(r),t&&be("resultRanks",()=>{br(),Io.open(i?"trial":"free")}),_e("tryTraining")&&be("tryTraining",()=>i0(n.config)),xe.querySelectorAll(".event").forEach(a=>a.onclick=()=>No(!0,n,Math.max(.01,e[Number(a.dataset.index)].t-.82))),be("replay",()=>No(!0,n)),be("retry",()=>{if(Yt?.practice){Ns(n.config,!0,s);return}const a=gp();kn.entry||(qe.seed=a,ze.put("match",qe)),Ns({...n.config,seed:a})})}function Ea(){On.resize(en.low?innerWidth<600?1.22:2.15:innerWidth<600?.94:1.42)}function s0(n){const t=Math.max(0,Math.min(.2,(n-ll)/1e3));if(ll=n,Te){const e=Te;if(!xn&&Yt){const s=we;if(Yt.countdown>0)Yt.countdown=Math.max(0,Yt.countdown-t),Yt.countdown||me.play("bell",1.36,.92);else{for(Yt.lag+=Math.min(.125,t);Yt.lag+1e-8>=1/60&&!Yt.battle.done;)Yt.battle.step(Yt.tape.capture(e.frames.length,is.controls.read())),Yt.lag-=1/60;we=e.duration,Vc.play(s,we)}}else if(!xn){const s=!Uo&&en.slow&&e.events.some(o=>(o.damage>=26||o.counter)&&we>o.t-.103&&we<o.t+.155),r=we;we=Math.min(e.duration,we+t*To*(s?.39:1)),Vc.play(r,we)}const i=On.render(we,e,en.shake&&!xn,en.cinema);if(Vc.draw(we,i,Uo,On.anchor),Yt&&is.draw(e,i,Yt.countdown),!xn&&we-al>.295){const s=De.find(r=>["walk","run","charge"].includes(i[r].action));if(s){const r=Math.sqrt(e.config[s].mass);me.play("step",Math.max(.71,1.25-r/44),.55+r/12,i[s].x*.1)}al=we}Zf[0].value=i.left.hp,Zf[1].value=i.right.hp,Kf[0].value=i.left.stamina,Kf[1].value=i.right.stamina,Yt||(Us.value=String(we),dl(Us)),Fn("clock",String(Math.max(0,Math.ceil(60-we))).padStart(2,"0")),Fn("time",we.toFixed(1)+" / "+e.duration.toFixed(1)+"s"),(Yt?Yt.battle.done:we>=e.duration)&&jv()}else if(n-tp>(en.low?48:31)){cl&&(On.update(qe),cl=!1),tp=n,On.render(n/1e3,null,!1);const e=_e("avatarPreview");xe.open&&e&&On.preview(e,n0)}requestAnimationFrame(s0)}let ll=performance.now(),tp=-1e3;function Zv(){is=b0(()=>!!Yt&&!xn&&!ss&&!xe.open,mh),Ii();try{On=Wv(qe)}catch(n){console.error(n),Fn("wait","无法启动 3D 场地，请开启浏览器硬件加速后刷新。");return}me.enabled=en.sound,en.sound||Mu(),ys=Ju(qe,{render:()=>{cl=!0},edit:Qf,show:Yn,icons:Ii,flash:Gc}),kn=fd(qe,Yn,ys,Ii,Ns),Io=h0(Oa,Yn,()=>{op(Oa.current().tag),delete qe.venue,delete qe.tactics,Object.assign(qe,lp()),ys=Ju(qe,{render:()=>{cl=!0},edit:Qf,show:Yn,icons:Ii,flash:Gc}),kn=fd(qe,Yn,ys,Ii,Ns),ys(),Ii()}),be("ranking",()=>Io.open()),be("gear",Xv),be("history",$v),be("audio",()=>{en.sound=!en.sound,ze.put("prefs",en),Mu(),en.sound&&me.unlock().then(()=>me.play("bell",1.3,1.45))}),document.fullscreenEnabled||(_e("full").hidden=!0),_e("history").setAttribute("aria-label","对战记录"),be("full",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Gc("浏览器暂不支持全屏"))}),be("manual",()=>Ns({...qe,live:!0})),be("practice",Yv),be("begin",()=>No()),be("exit",br),be("rate",qv),be("pause",()=>Sr(!xn)),be("orbit",()=>Gu(!On.free)),be("hide",()=>Sa(!1)),be("show",()=>Sa(!0)),Us.oninput=()=>{we=Number(Us.value),al=we-.3,Te&&we<Te.duration&&(ss=!1),dl(Us)},window.addEventListener("resize",Ea),window.addEventListener("blur",()=>{Yt&&!xn&&mh()}),document.addEventListener("visibilitychange",()=>{document.hidden&&Te&&!xn&&(Yt?mh():Sr(!0))}),document.addEventListener("keydown",n=>{Yt||!Te||xe.open||n.target instanceof HTMLInputElement||(n.code==="Space"&&(n.preventDefault(),Sr(!xn)),n.code==="Escape"&&(_e("playback").hidden?Sa(!0):br()))}),ys(),Ea(),document.fonts.ready.then(Ea),On.render(0,null,!1),_e("wait").hidden=!0,window.addEventListener("hashchange",Wc),xe.addEventListener("close",()=>window.setTimeout(Wc,0)),Wc(),requestAnimationFrame(s0)}Zv();
