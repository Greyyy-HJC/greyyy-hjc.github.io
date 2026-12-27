(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function wa(n){return Array.from(crypto.getRandomValues(new Uint8Array(n)),t=>t.toString(16).padStart(2,"0")).join("")}function Mu(n){const t=n.normalize("NFC").trim();if(!/^[\p{L}\p{N} _-]{0,12}$/u.test(t))throw Error("ID 最多 12 个字，可用文字、数字、空格、短横线或下划线。");return t}function Xc(n){return n.name||"匿名 · "+n.tag.slice(-5).toUpperCase()}const Gu=()=>({wins:0,losses:0,draws:0,time:0}),Wu=(n="")=>({name:Mu(n),tag:wa(4),token:wa(32),free:Gu(),trial:Gu()}),an=n=>n.wins+n.draws+n.losses,pa=n=>n.wins*3+n.draws;function tp(n,t,e){const i=n.filter(s=>an(s[t])).sort((s,r)=>{const o=s[t],a=r[t];return pa(a)-pa(o)||a.wins*an(o)-o.wins*an(a)||a.wins-o.wins||o.time-a.time}).map(({name:s,tag:r,[t]:o},a)=>({tag:r,name:s,wins:o.wins,losses:o.losses,draws:o.draws,rank:a+1,points:pa(o)}));return{rows:i,me:i.find(s=>s.tag===e)??null}}function $c(n){return n.config.live&&n.inputs&&!n.practice?n.trial?"trial":"free":void 0}function Xu(n,t){const e=$c(t);if(!e)return;const i=n[e];i[t.winner==="left"?"wins":t.winner==="right"?"losses":"draws"]++,i.time=t.time}const $u="arena.v3.players",qu=n=>"arena.v3.history."+n;function e0(){let n=!0;const t=new Map;function e(l,S){try{const _=t.get(l)??localStorage.getItem(l);return _===null?S:JSON.parse(_)??S}catch{return S}}function i(l,S,_=!1){let M=JSON.stringify(S);for(;;)try{localStorage.setItem(l,M),t.delete(l);return}catch(y){if(_&&Array.isArray(S)&&S.length>1&&y instanceof DOMException&&y.name==="QuotaExceededError"){S.pop(),M=JSON.stringify(S);continue}n=!1,t.set(l,M);return}}function s(){const l=e($u,[]);return Array.isArray(l)?l.filter(S=>S&&typeof S.name=="string"&&/^[a-f0-9]{8}$/.test(S.tag)&&/^[a-f0-9]{64}$/.test(S.token)&&[S.free,S.trial].every(_=>_&&Number.isSafeInteger(an(_)))):[]}let r=s();const o=()=>{const l=s();l.some(S=>S.tag===p)&&(r=l)},a=()=>i($u,r),h=(l=p)=>{const S=e(qu(l),[]);return Array.isArray(S)?S.filter(_=>_?.config?.left&&_.config.right&&typeof _.duration=="number"):[]};function c(l,S){if(i(qu(l),S,!0),l===p)try{sessionStorage.setItem("arena.v2.fights",JSON.stringify(S))}catch{}}let p=e("arena.v3.current","");if(!r.length){const l=Wu();p=l.tag,r=[l];let S=[];try{S=JSON.parse(sessionStorage.getItem("arena.v2.fights")||"[]")}catch{}if(Array.isArray(S)){const _=S.slice(0,50).filter(M=>M?.config?.left&&M.config.right).map(M=>({...M,id:wa(16),time:0,pending:void 0}));for(const M of _)Xu(l,M);c(p,_)}a()}r.some(l=>l.tag===p)||(p=r[0].tag),i("arena.v3.current",p);function m(){return o(),r.find(l=>l.tag===p)}function u(l){o(),r.some(S=>S.tag===l)&&(p=l,i("arena.v3.current",l),c(p,h()))}function d(l){const S=Wu(l);o(),r.push(S),a(),u(S.tag)}function g(l,S){o();const _=r.find(M=>M.tag===l);_&&(Object.assign(_,S),a())}function x(l){const S=m(),_=h();_.some(M=>M.id===l.id)||(Xu(S,l),a(),c(p,[l,..._].slice(0,50)))}function f(l,S){const _=h(l);for(const M of _)(!S||M.id===S)&&delete M.pending;c(l,_)}return{current:m,change:u,create:d,history:h,record:x,synced:f,update:g,list:()=>(o(),r),board:l=>(o(),tp(r,l,p)),get persistent(){return n}}}function ep(n){const t=r=>[r.wins,r.losses,r.draws],e=JSON.stringify([n.tag,n.name,...t(n.free),...t(n.trial)]),i=new TextEncoder().encode(e),s=btoa(String.fromCharCode(...i)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return location.origin+location.pathname+"#score="+s}function np(n){if(!/^#score=[A-Za-z0-9_-]{1,300}$/.test(n))throw Error();const t=atob(n.slice(7).replaceAll("-","+").replaceAll("_","/")),e=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(Uint8Array.from(t,a=>a.charCodeAt(0))));if(!Array.isArray(e)||e.length!==8)throw Error();const[i,s,...r]=e;if(typeof i!="string"||!/^[a-f0-9]{8}$/.test(i)||typeof s!="string"||s.length>24||!r.every(a=>Number.isInteger(a)&&a>=0&&a<=9999999)||!r.some(Boolean))throw Error();const o=a=>({wins:r[a],losses:r[a+1],draws:r[a+2],time:0});return{tag:i,name:Mu(s),free:o(0),trial:o(3)}}function vl(n){const t="arena.v3.friends."+n.tag,e=new Map;let i=[];try{i=JSON.parse(localStorage.getItem(t)??"[]")}catch{}if(Array.isArray(i))for(const o of i)try{const a=np(o);e.set(a.tag,a)}catch{}function s(){localStorage.setItem(t,JSON.stringify([...e.values()].map(o=>"#"+ep(o).split("#")[1])))}function r(o){if(o.tag===n.tag)throw Error("这是你自己的战绩。");const a=e.get(o.tag);if(a&&["free","trial"].some(h=>an(a[h])>an(o[h])))throw Error("已保存更新的战绩。");e.set(o.tag,o),s()}return{add:r,all:[...e.values()],remove:o=>{e.delete(o),s()},board:o=>tp([n,...e.values()],o,n.tag)}}function n0(n){let t="";const e=new Set;async function i(){if(!t)try{const d=await fetch("./leaderboard.json",{cache:"no-store",redirect:"error"}),g=d.ok?await d.json():null;if(!g?.base||typeof g.base!="string")return;const x=new URL(g.base,location.href);(x.origin===location.origin||x.protocol==="https:")&&(t=x.href.replace(/\/$/,""))}catch{}}const s=i(),r=d=>!!t&&d.joined===t&&!e.has(d.tag);async function o(d,g,x="GET",f){if(!t)throw Error("未连接共享服务");const l=new AbortController,S=setTimeout(()=>l.abort(),12e3);try{const _=await fetch(t+d,{method:x,signal:l.signal,cache:"no-store",credentials:"omit",redirect:"error",headers:{...g?{Authorization:"Bearer "+g.token}:{},...f?{"Content-Type":"application/json"}:{}},body:f?JSON.stringify(f):void 0});if(!_.ok)throw Error(_.status===429?"请求频繁，稍后再试":"排行榜暂不可用");return await _.json()}finally{clearTimeout(S)}}const a=new Map;function h(d,g){if(!r(d)||g.pending!==t||!$c(g))return Promise.resolve(!1);const x=a.get(g.id);if(x)return x;const f=o("/fight",d,"POST",{id:g.id,name:d.name,mode:$c(g),trial:g.trial,config:g.config,inputs:g.inputs,consent:!0}).then(()=>(n.synced(d.tag,g.id),!0)).catch(()=>!1).finally(()=>a.delete(g.id));return a.set(g.id,f),f}async function c(d){for(const g of n.history(d.tag).reverse()){if(g.pending!==t)continue;const x=n.list().find(f=>f.tag===d.tag);if(!x||x.token!==d.token||!r(x)||!await h(x,g))break}}async function p(d,g){const x=await o("/name",d,"POST",{name:g,consent:!0});n.update(d.tag,{name:g,joined:t,sharedTag:x.tag})}async function m(d){e.add(d.tag);try{await Promise.allSettled(a.values()),await o("/player",d,"DELETE"),n.update(d.tag,{joined:void 0,sharedTag:void 0,token:wa(32)}),n.synced(d.tag)}finally{e.delete(d.tag)}}async function u(d,g){return o("/board?mode="+g,r(d)?d:void 0)}return{ready:s,connect:i,member:r,upload:h,sync:c,join:p,leave:m,board:u,get enabled(){return!!t}}}const Ue=(n,t,e,i,s,r,o)=>({id:n,name:t,mass:e,shoulder:i,front:s,family:r,trait:o}),gi={lion:Ue("lion","非洲雄狮",200,110,1.15,"cat","飞扑压制"),manul:Ue("manul","兔狲",4,30,.34,"cat","伏地突袭"),tiger:Ue("tiger","东北虎",220,105,1.23,"cat","伏击猛扑"),bear:Ue("bear","棕熊",250,110,1.07,"bear","强力掌击"),boar:Ue("boar","野猪",90,80,.93,"boar","獠牙冲撞"),wolf:Ue("wolf","灰狼",45,80,.83,"canine","游走撕咬"),leopard:Ue("leopard","花豹",60,70,.82,"cat","灵活突袭"),jaguar:Ue("jaguar","美洲豹",95,76,.91,"cat","重咬压制"),cheetah:Ue("cheetah","猎豹",52,83,.87,"cat","高速追击"),cougar:Ue("cougar","美洲狮",72,75,.9,"cat","跃击反扑"),snow:Ue("snow","雪豹",48,60,.76,"cat","轻跃扑击"),lynx:Ue("lynx","欧亚猞猁",24,62,.61,"cat","灵巧闪避"),hyena:Ue("hyena","斑鬣狗",62,82,.84,"canine","强颚撕咬"),jackal:Ue("jackal","金豺",12,45,.51,"canine","迅捷试探"),blackbear:Ue("blackbear","亚洲黑熊",130,89,.95,"bear","站立挥击"),polar:Ue("polar","北极熊",450,140,1.34,"bear","重掌压制"),wolverine:Ue("wolverine","狼獾",16,41,.55,"mustelid","近身缠斗"),croc:Ue("croc","尼罗鳄",350,42,1.85,"reptile","伏地咬合"),muskox:Ue("muskox","麝牛",320,135,1.32,"horn","低头冲锋"),ibex:Ue("ibex","羱羊",95,90,.91,"horn","顶角冲撞"),elk:Ue("elk","马鹿",280,143,1.43,"horn","鹿角突进"),ember:Ue("ember","熔角兽",150,100,1.3,"fantasy","烈焰吐息")},Oa={human:{name:"人类",trait:"徒手格斗",profile:{height:175,weight:70,reach:175,sprint:16,training:0}},flare:{name:"烈阳战士",trait:"能量爆发",profile:{height:185,weight:95,reach:192,sprint:10,training:3}},titan:{name:"苍岭巨人",trait:"高大敏捷",profile:{height:300,weight:230,reach:324,sprint:12,training:2}}},ie=n=>Object.hasOwn(Oa,n),Qe=n=>ie(n)?Oa[n].name:gi[n].name,Yu=n=>ie(n)?Oa[n].trait:gi[n].trait,qc=n=>n==="flare"||n==="titan"||n==="ember",De=["left","right"],ln=n=>n==="left"?"right":"left",hl=n=>ie(n)?25:n==="manul"?2:5,Ta=n=>ie(n)?Oa[n].profile.weight:gi[n].mass,On=(n,t)=>{const e=t?.weight??Ta(n);return{kind:n,mass:e,profile:{...t??Oa[ie(n)?n:"human"].profile,weight:e}}};function ul(n,t){const e=gi[n];t=Number.isFinite(t)?Math.min(500,Math.max(hl(n),t)):e.mass;const i=Math.cbrt(t/e.mass);return{...e,mass:t,shoulder:e.shoulder*i,front:e.front*i,scale:i,strength:i**2,speed:Math.sqrt(i)}}const mr=n=>n==="left"?"左方":"右方",Lc=n=>String(Math.round(n*10)/10),di=(n,t)=>"./faces/"+(n==="human"&&t?.appearance==="female"?"human-female":n)+".png",Ki=n=>document.getElementById(n),Wa=n=>Ki(n),xi=n=>Ki(n),ge=n=>'<i data-icon="'+n+'"></i>';function dl(n){n.style.setProperty("--amount",100*(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))+"%")}const Be={get(n,t){try{return JSON.parse(sessionStorage.getItem("arena.v2."+n)||"null")??t}catch{return t}},put(n,t){try{sessionStorage.setItem("arena.v2."+n,JSON.stringify(t))}catch{}}};let qn={left:{},right:{}};const Aa=n=>qn[n].human?.appearance??"male";let ip="";const sp=n=>"arena.v3.look."+ip+"."+n;function rp(n){const t=Be.get("profile-owner","");if(t&&t!==n)for(const e of["profiles","wins","drills","match","scores"])Be.put("saved."+t+"."+e,Be.get(e,null)),Be.put(e,Be.get("saved."+n+"."+e,null));ip=n,Be.put("profile-owner",n),qn=Be.get("profiles",{left:{},right:{}});for(const e of["left","right"]){let i=qn[e].human?.appearance;try{i??=localStorage.getItem(sp(e))==="female"?"female":"male"}catch{}(i==="female"||i==="male")&&(qn[e].human={...qn[e].human??On("human").profile,appearance:i})}}const op=Object.keys(gi).filter(n=>n!=="ember"),ju=["human","flare","titan","ember",...op],Zu=[{name:"全部",includes:n=>!0},{name:"猛兽",includes:n=>!ie(n)&&!qc(n)},{name:"人形",includes:ie},{name:"幻想",includes:qc}],ho=n=>hl(n.kind),i0=n=>ie(n.kind)?n.profile.height+" cm":"肩高 "+Lc(ul(n.kind,n.mass).shoulder)+" cm",s0=(n,t)=>n.kind==="human"&&t==="left"?"我的分身":Qe(n.kind);function la(n,t){n.mass=Math.max(ho(n),Math.min(500,Math.round(t*10)/10)),n.profile.weight=n.mass}function ap(n,t,e){if(qn[n][t]={...e},Be.put("profiles",qn),t==="human")try{localStorage.setItem(sp(n),e.appearance??"male")}catch{}}function cp(){const n={left:On("human",qn.left.human),right:On("lion"),seed:42};try{const t=JSON.parse(sessionStorage.getItem("arena.v1.match")??"null");t&&!Be.get("migrated",!1)&&Object.hasOwn(gi,t.species)&&Number.isFinite(t.human?.weight)&&(Be.put("migrated",!0),n.left=On("human",t.human),n.right=On(t.species),la(n.right,t.mass),n.seed=t.seed,ap("left","human",n.left.profile))}catch{}return Be.get("match",n)}function Ku(n,{render:t,edit:e,show:i,icons:s,flash:r}){function o(c,p){n[c].kind!==p&&(n[c]=On(p,ie(p)?qn[c][p]:void 0)),h()}function a(c){const p=n[c],m=x=>`<button type="button" class="candidate" data-kind="${x}" data-category="${qc(x)?"fantasy":ie(x)?"people":"animals"}" aria-pressed="${p.kind===x}" aria-label="${Qe(x)}，${Yu(x)}，${Ta(x)} 公斤">
      <img src="${di(x,ie(x)?qn[c][x]:void 0)}" alt=""><strong>${Qe(x)}</strong><small>${Yu(x)}</small>
    </button>`,u=(x,f)=>`<section class="rosterGroup"><h3>${x}</h3><div class="rosterGrid">${f.map(m).join("")}</div></section>`;i("选择"+mr(c)+"角色",`<div class="catalog">
      <div class="filters">${Zu.map(({name:x,includes:f},l)=>'<button data-filter="'+l+'" aria-pressed="'+(l===0)+'">'+x+" "+ju.filter(f).length+"</button>").join("")}</div>
      <div class="scrollList">
        ${u("人类与原创幻想角色",["human","flare","titan","ember"])}
        ${u("现实猛兽",op)}
      </div></div>`);const d=Ki("dialog"),g=[...d.querySelectorAll(".candidate")];for(const x of g)x.onclick=()=>{const f=x.dataset.kind;d.close(),o(c,f),ie(f)&&r(f==="human"?"点击姓名牌，选择男女外观和体测数据":"点击场上姓名牌，编辑身体数据")};for(const x of d.querySelectorAll("[data-filter]"))x.onclick=()=>{const f=Number(x.dataset.filter);d.querySelectorAll("[data-filter]").forEach(l=>l.setAttribute("aria-pressed",String(l===x))),g.forEach(l=>l.hidden=!Zu[f].includes(l.dataset.kind)),d.querySelectorAll(".rosterGroup").forEach(l=>{l.hidden=!l.querySelector(".candidate:not([hidden])");const S=l.querySelector("h3");l===d.querySelector(".rosterGroup")&&(S.textContent=["人类与原创幻想角色","","人形角色","原创幻想角色"][f])}),d.querySelector(".scrollList").scrollTop=0}}function h(c){let p=!1;for(const m of De){const u=n[m],d=m==="left",g=s0(u,m),x=Wa("mass-"+m),f=Wa("scale-"+m),l=i0(u)+" · "+Lc(u.mass)+" kg";Ki(d?"mySize":"theirSize").textContent=l;const S=xi(d?"myself":"opponent");S.title=u.kind==="human"?"选择男女外观和体测数据":ie(u.kind)?"编辑身体数据":"更换角色",S.setAttribute("aria-label",mr(m)+g+"，"+l+"，"+S.title),Ki("card-name-"+m).textContent=Qe(u.kind);const _=Ki("face-"+m),M=di(u.kind,u.profile);(_.dataset.kind!==u.kind||_.getAttribute("src")!==M)&&(Ki(d?"me":"name").innerHTML=g+ge(ie(u.kind)?"pencil":"layout-grid"),_.src=M,_.dataset.kind=u.kind,p=!0),Ki("pick-"+m).setAttribute("aria-label",mr(m)+"更换角色，当前为"+g),c!==m&&(x.value=Lc(u.mass)),x.classList.toggle("decimal",x.value.length>3),x.min=f.min=String(ho(u)),f.value=String(u.mass),dl(f),f.setAttribute("aria-valuetext",u.mass+" 千克"),xi("minus-"+m).disabled=u.mass<=ho(u),xi("plus-"+m).disabled=u.mass>=500}p&&s(),t(),Be.put("match",n)}for(const c of De){const p=mr(c);Ki(c+"-panel").innerHTML=`<button id="pick-${c}" class="change">
      <img id="face-${c}" alt=""><span><strong id="card-name-${c}"></strong><small>${ge("layout-grid")}换角色</small></span>
    </button>
    <div class="weightControl">
      <div class="stepper"><button id="minus-${c}" aria-label="${p}减少一公斤">${ge("minus")}</button><label class="readout"><input id="mass-${c}" aria-label="${p}体重（公斤）" type="number" inputmode="decimal" min="5" max="500" step=".1"><span>kg</span></label><button id="plus-${c}" aria-label="${p}增加一公斤">${ge("plus")}</button></div>
      <input type="range" class="massRange" id="scale-${c}" min="5" max="500" step="1" aria-label="滑动调整${p}体重">
    </div>`,xi("pick-"+c).onclick=()=>a(c),xi(c==="left"?"myself":"opponent").onclick=()=>ie(n[c].kind)?e(c):a(c);const m=Wa("mass-"+c),u=Wa("scale-"+c),d=(g,x=!1)=>{la(n[c],g),h(x?c:void 0)};u.oninput=()=>d(u.valueAsNumber),m.oninput=()=>{const g=m.valueAsNumber;g>=ho(n[c])&&g<=500&&d(g,!0)},m.onblur=m.onchange=()=>d(Number.isFinite(m.valueAsNumber)?m.valueAsNumber:n[c].mass),m.onfocus=()=>m.select(),m.onkeydown=g=>{g.key==="Enter"&&m.blur()};for(const[g,x]of[["minus",-1],["plus",1]]){const f=xi(g+"-"+c);let l=0,S=!1;const _=()=>clearTimeout(l);f.onpointerdown=M=>{if(M.button!==0)return;S=!1,f.setPointerCapture(M.pointerId);const y=()=>{f.disabled||(S=!0,d(n[c].mass+x),l=window.setTimeout(y,90))};l=window.setTimeout(y,410)},f.onpointerup=f.onpointercancel=f.onlostpointercapture=_,f.onclick=M=>{(!S||M.detail===0)&&d(n[c].mass+x),S=!1},f.oncontextmenu=M=>M.preventDefault()}}return xi("equal").onclick=()=>{const c=Math.max(n.left.mass,ho(n.right));for(const p of De)la(n[p],c);h(),r("双方均为 "+Lc(c)+" kg")},xi("reset").onclick=()=>{for(const c of De){const p=n[c].kind;la(n[c],ie(p)&&qn[c][p]?.weight||Ta(p))}h()},xi("random").onclick=()=>{for(const c of De){const p=ho(n[c]);la(n[c],p+Math.floor(Math.random()*(501-p)))}h()},xi("shuffle").onclick=()=>{const c=ju.slice();for(const p of De){const[m]=c.splice(Math.floor(Math.random()*c.length),1);n[p]=On(m,ie(m)?qn[p][m]:void 0)}h()},h}const $e=n=>document.getElementById(n),Se=(n,t)=>{$e(n)&&($e(n).onclick=t)},vu=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),qi=n=>vu(Xc(n)),Ho=(n,t,e)=>'<button id="'+n+'" aria-pressed="'+e+'">'+t+"</button>",lp='<svg viewBox="0 0 22 18" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffca5a" d="M1 3h2v2h2v2h2V5h2V2h1V0h2v2h1v3h2v2h2V5h2V3h2v5h-1v5H2V8H1zm2 12h16v2H3z"/><path fill="#fff2ae" d="M1 3h2v2H1zm9-3h2v3h-2zm9 3h2v2h-2zM3 15h16v1H3z"/><path fill="#bc542c" d="M10 7h2v1h1v2h-1v1h-2v-1H9V8h1z"/></svg>';function Ju(n,t){return`<div class="rankRow rankGrid" data-wins="${n.wins}" data-losses="${n.losses}" data-draws="${n.draws}" data-points="${n.points}" data-tag="${vu(n.tag)}" data-rank="${n.rank}" aria-current="${t}">
    <b class="place">${n.rank}</b><strong>${qi(n)}${t?"<small>我</small>":""}</strong>
    <span>${n.wins} / ${n.losses} / ${n.draws}</span><span>${Math.round(100*n.wins/Math.max(1,an(n)))}%</span><b>${n.points}</b></div>`}function r0(n){if(!n.rows.length)return'<div class="noRanks">'+lp+"<strong>还没有人上榜</strong><span>亲自上场，完成一场对决就能上榜。</span></div>";const t=n.me;return'<div class="rankGrid rankHead"><span>名次</span><span>玩家 ID</span><span>胜 / 负 / 平</span><span>胜率</span><span>积分</span></div>'+n.rows.map(e=>Ju(e,e.tag===t?.tag)).join("")+(t&&!n.rows.some(e=>e.tag===t.tag)?Ju(t,!0):"")}function o0(n,t,e){const i=n0(n);let s="free",r="local";const o=()=>{const f=n.current();$e("ranking").title="排行榜 · "+Xc(f)};o();const a=()=>{const f=n.current();i.member(f)&&i.sync(f)};i.ready.then(a),window.addEventListener("online",()=>{i.connect().then(a)});function h(f){f&&(s=f);const l=n.current(),S=n.board(s),_=i.member(l),M=r==="online",y=r==="friends",v=vl(l),T='<div class="rankTabs scope">'+Ho("boardLocal","本机榜",r==="local")+Ho("boardFriends","好友榜",y)+(i.enabled?Ho("boardOnline","共享榜",M):"")+"</div>",C=y?'<p class="scoreNote">好友榜只显示你和好友分享时的战绩。打开对方的新链接即可更新，成绩未经服务器核验。</p><button id="shareScore" class="ghost join" '+(an(l.free)+an(l.trial)?">分享我的战绩":"disabled>亲自上场后可分享战绩")+"</button>"+(v.all.length?'<button id="manageFriends" class="rankLink">管理好友 · '+v.all.length+"</button>":""):i.enabled?_?'<button id="syncBoard" class="rankLink">'+(A()?"有战绩待同步 · 点击重试":"已参加共享榜 · 刷新")+"</button>":'<button id="joinBoard" class="ghost join">参加共享榜</button>':'<div class="scoreNote">本机榜可在「玩家管理」中新增玩家，轮流对战。想和其他手机上的玩家比一比，可以到好友榜分享战绩。</div>';function A(){return n.history().some(U=>!!U.pending&&U.pending===l.joined)}t("排行榜",`<section class="board">
      <div class="rankProfile">${lp}<div><strong id="rankName">${qi(M&&_&&l.sharedTag?{name:l.name,tag:l.sharedTag}:l)}</strong><small id="myRank"></small></div>
        <button class="ghost" id="switchPlayer">${ge("pencil")}玩家管理</button></div>
      <div class="rankBar">${T}<div class="rankTabs kinds">${Ho("boardFree","自由对决",s==="free")}${Ho("boardTrial","挑战赛",s==="trial")}</div></div>
      <div id="standings"></div>
      <div class="scoreNote">亲自上场才计分。胜 3 分，平 1 分，负 0 分。同分先比胜率，再比胜场。训练和自动对决不计分。</div>
      ${C}
      ${n.persistent?"":'<p class="syncError">浏览器存储空间不足或不可用。请在关闭页面前检查存储设置。</p>'}
    </section>`);const E=$e("standings"),b=$e("myRank"),R=$e("rankName");function I(U){const P=U.me;P&&(R.textContent=Xc(P)),b.textContent=P?"第 "+P.rank+" 名 · "+an(P)+" 场 · "+P.points+" 积分":M&&!_?"尚未参加共享榜":"暂无排名",E.innerHTML=r0(U)}M?(E.textContent="正在获取战绩…",i.board(l,s).then(I).catch(()=>{E.textContent="共享榜暂时无法连接，请稍后重试。"})):I(y?v.board(s):S),Se("boardLocal",()=>{r="local",h()}),Se("boardFriends",()=>{r="friends",h()}),Se("shareScore",c),Se("manageFriends",p),Se("boardOnline",()=>{r="online",h()}),Se("boardFree",()=>h("free")),Se("boardTrial",()=>h("trial")),Se("switchPlayer",d),Se("joinBoard",g),Se("syncBoard",async()=>{const U=$e("syncBoard");U.disabled=!0,U.textContent="同步中…",await i.sync(l),U.isConnected&&(r="online",h())})}function c(){const f=n.current(),l=ep(f);t("分享战绩",`<p>链接里包含「${qi(f)}」的名称、短编号和两项赛事的胜负平局数。好友打开后可将你加入自己的好友榜。</p>
      <p class="notes">链接不含体测、回放或 IP。打完新比赛后可重新分享。</p>
      <div class="row"><label>战绩链接<input id="scoreLink" type="text" readonly></label></div>
      <div class="split"><button id="copyScore" class="ghost">复制链接</button>${typeof navigator.share=="function"?'<button id="sendScore" class="ghost">分享给好友</button>':""}</div>
      <p id="copyStatus" class="notes" role="status"></p><button class="rankLink" id="backToRanks">返回好友榜</button>`);const S=$e("scoreLink"),_=$e("copyStatus");S.value=l,S.onclick=()=>S.select(),Se("copyScore",async()=>{try{await navigator.clipboard.writeText(l),_.textContent="已复制，发给好友即可。"}catch{S.select(),_.textContent="请长按上方链接，选择复制。"}}),Se("sendScore",()=>{navigator.share({title:"斗兽场 · 我的战绩",url:l}).catch(()=>{})}),Se("backToRanks",()=>h())}function p(){const f=vl(n.current());t("管理好友",'<div class="board">'+f.all.map(l=>`<button class="playerOption" data-remove="${l.tag}"><strong>${qi(l)}</strong><small>${an(l.free)+an(l.trial)} 场</small><b>移除</b></button>`).join("")+'<p class="notes">移除后，仍可通过对方的链接重新添加。</p><button class="rankLink" id="backToRanks">返回好友榜</button></div>'),Se("backToRanks",()=>h());for(const l of document.querySelectorAll("[data-remove]"))l.onclick=()=>{try{f.remove(l.dataset.remove),h()}catch{l.textContent="无法保存，请检查浏览器存储。"}}}function m(){if(!location.hash.startsWith("#score="))return;const f=location.hash;history.replaceState(history.state,"",location.pathname+location.search);try{const l=np(f),S=n.current(),_=y=>y==="free"?"自由对决":"挑战赛",M=["free","trial"].map(y=>{const v=l[y];return an(v)?`<p>${_(y)} · ${v.wins} 胜 ${v.losses} 负 ${v.draws} 平 · ${pa(v)} 分</p>`:""}).join("");t("好友的战绩",`<p>「${qi(l)}」分享了战绩</p>${M}
        <p class="notes">加入「${qi(S)}」的好友榜后，战绩只保存在此浏览器。重复添加会更新成绩。</p>
        <div class="split"><button class="ghost" id="skipFriend">暂不添加</button><button class="ghost" id="addFriend">加入好友榜</button></div>
        <p id="friendError" class="syncError" role="alert"></p>`),Se("skipFriend",()=>$e("close").click()),Se("addFriend",()=>{try{vl(S).add(l),r="friends",h(an(l.free)?"free":"trial")}catch(y){$e("friendError").textContent=y instanceof Error&&!(y instanceof DOMException)?y.message:"无法添加，请检查浏览器存储。"}})}catch{t("无法读取战绩","<p>链接不完整或已损坏，请让好友重新分享。</p>")}}function u(){document.body.dataset.mode==="setup"&&!$e("dialog").hasAttribute("open")&&m()}window.addEventListener("hashchange",u),$e("dialog").addEventListener("close",()=>queueMicrotask(u)),u();function d(){const f=n.current(),l=i.member(f);t("玩家管理",`<div class="board">
      <div class="row"><label>玩家 ID · 选填<input type="text" id="playerName" autocomplete="off" placeholder="留空使用匿名 ID" value="${vu(f.name)}"></label></div>
      <p class="notes">可用 1–12 个文字、数字、空格、短横线或下划线。更改 ID 会保留战绩${l?"并更新共享榜上的名称":""}。</p>
      <div class="split"><button class="primary" id="savePlayer">保存 ID</button><button class="ghost" id="newPlayer">${ge("plus")}新建玩家</button></div>
      <div id="playerError" class="syncError" role="alert"></div>
      <h3>切换本机玩家</h3>
      ${n.list().map(v=>`<button class="playerOption" data-player="${v.tag}" aria-pressed="${v.tag===f.tag}"><strong>${qi(v)}</strong><small>#${v.tag.slice(-5).toUpperCase()} · ${an(v.free)+an(v.trial)} 场</small>${v.tag===f.tag?"<b>当前</b>":ge("chevron-right")}</button>`).join("")}
      <p class="notes">每个玩家有独立的战绩和最近 50 场回放。ID 是显示名称，不能用于在其他设备登录。清除网站数据会移除本机身份。</p>
      ${l?'<button id="quitBoard" class="rankLink">退出共享榜并删除我的服务器记录</button>':""}
      <button id="backToRanks" class="rankLink">返回排行榜</button></div>`);const S=$e("playerName"),_=$e("playerError"),M=()=>{r="local",o(),e(),a(),h()};async function y(v){try{const T=Mu(S.value);if(v){n.create(T),M();return}l?await i.join(f,T):n.update(f.tag,{name:T}),S.isConnected&&(o(),h())}catch(T){_.textContent=T instanceof Error?T.message:"无法保存，请稍后重试。"}}Se("savePlayer",()=>{y(!1)}),S.onkeydown=v=>{v.key==="Enter"&&!v.isComposing&&y(!1)},Se("newPlayer",()=>{y(!0)}),Se("backToRanks",()=>h());for(const v of document.querySelectorAll(".playerOption"))v.onclick=()=>{n.change(v.dataset.player),M()};Se("quitBoard",()=>{t("退出共享榜",'<p>将删除此玩家在服务器上的战绩、ID 和 IP 记录，并停止上传。保留本机战绩和回放。删除后无法恢复共享榜积分。</p><div class="split"><button class="ghost" id="cancelLeave">取消</button><button class="ghost" id="confirmLeave">确认删除</button></div><div class="syncError" id="leaveError"></div>'),Se("cancelLeave",d),Se("confirmLeave",async()=>{const v=$e("confirmLeave");v.disabled=!0;try{await i.leave(f),v.isConnected&&(r="local",h())}catch{v.isConnected&&($e("leaveError").textContent="未能删除，请稍后重试。",v.disabled=!1)}})})}function g(){const f=n.current();t("参加共享榜",`<p>以「${qi(f)}」参加。其他玩家可看到你的显示名称、名次、胜负和积分。留空 ID 即为匿名。</p>
      <p>从下一场手操对决起，服务器会接收对阵参数（含体测）和操作记录来核验胜负，核验后只保存战绩和玩家标识。</p>
      <p>为限制刷榜，服务器会记录最近一次提交战绩的 IP，保留 30 天，仅管理员可查。在玩家管理中可退出并删除服务器记录。</p>
      <div class="split"><button id="skipJoin" class="ghost">仅用本机榜</button><button id="confirmJoin" class="ghost">同意并参加</button></div>
      <p id="joinError" class="syncError" role="alert"></p>`),Se("skipJoin",()=>{r="local",h()}),Se("confirmJoin",async()=>{const l=$e("confirmJoin");l.disabled=!0;try{await i.join(f,f.name),l.isConnected&&(r="online",h())}catch{l.isConnected&&($e("joinError").textContent="连接失败，请稍后重试。",l.disabled=!1)}})}function x(f){const l=n.current(),S=$c(f);return S&&l.joined&&(f.pending=l.joined),n.record(f),f.pending&&i.upload(l,f),S?qi(l)+" · "+(S==="free"?"自由对决":"挑战赛")+" "+pa(n.current()[S])+" 积分":""}return{open:h,save:x,checkInvitation:u}}const be=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),bs=n=>{const t=be(n);return t*t*(3-2*t)},Wn=60,kr=60*Wn,a0=Math.round(.95*Wn),Ne=(n,t,e,i,s)=>({power:n,resilience:t,pace:e,agility:i,tempo:s}),c0={lion:Ne(25.5,1.32,5.7,.16,1.31),tiger:Ne(26.5,1.33,5.8,.16,1.33),bear:Ne(27.5,1.49,4.3,.08,1.13),boar:Ne(22,1.19,4.8,.07,1.03),wolf:Ne(20,1.02,5.6,.16,1.21),leopard:Ne(23,1.1,5.8,.21,1.34),jaguar:Ne(26,1.26,5.6,.15,1.25),cheetah:Ne(18,.94,7.2,.23,1.4),cougar:Ne(23,1.1,5.7,.19,1.27),snow:Ne(22,1.09,5.4,.22,1.29),manul:Ne(16.5,.88,3.45,.22,1.23),lynx:Ne(19,.98,5.2,.25,1.28),hyena:Ne(23,1.18,5.3,.12,1.15),jackal:Ne(17,.92,4.8,.19,1.22),blackbear:Ne(25,1.35,4.5,.1,1.15),polar:Ne(28,1.51,4.4,.07,1.12),wolverine:Ne(23,1.28,4.1,.13,1.14),croc:Ne(29,1.43,3.3,.03,.88),muskox:Ne(23,1.34,4.3,.05,.98),ibex:Ne(19,1.08,4.9,.17,1.14),elk:Ne(21,1.12,5.4,.1,1.07),ember:Ne(27,1.24,5.1,.14,1.22)},Ic={punch:{name:"直拳",time:.55,power:.88,cost:10},kick:{name:"踢击",time:.78,power:1.18,cost:16},bite:{name:"撕咬",time:.58,power:.92,cost:11},swipe:{name:"爪击",time:.74,power:1,cost:13},pounce:{name:"飞扑",time:.95,power:1.21,cost:20},charge:{name:"冲撞",time:.91,power:1.26,cost:21},fire:{name:"喷焰",time:1.12,power:1.09,cost:18}};function ar(n,t,e){let i=(n|0)^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822507);return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),((i^i>>>16)>>>0)/4294967296}function Yc(n){const t=Number.isFinite(n.mass)?be(n.mass,hl(n.kind),500):Ta(n.kind);return{kind:n.kind,mass:t,profile:{...n.profile,weight:t}}}function Ra(n){const{kind:t,mass:e,profile:i}=n;if(!ie(t)){const x=ul(t,e),f=c0[t];return{kind:t,mass:e,family:x.family,scale:x.scale,height:x.shoulder/100,front:x.front,width:x.shoulder*.0025,punch:0,kick:0,vitality:f.resilience*(e/70)**.68,power:f.power*(Ta(t)/70)**(2/3)*x.strength,speed:f.pace*x.speed,tempo:f.tempo/x.speed**.25,duration:be(x.speed,.58,1.55),evasion:f.agility/x.speed**.25,guard:0,coverage:0,recovery:6}}const s=t==="flare",r=t==="titan",o=i.height/175,a=be(16/i.sprint,.55,1.55),h=90*o**2*(1+.035*i.training),c=Math.max(0,e/h-1),p=1/(1+.53*c),m=Math.min(e,h)*(1+.1*Math.min(1,c)),u=(m/70)**(2/3),d=i.training,g=be(i.reach/175,.65,1.6);return{kind:t,mass:e,family:"humanoid",height:i.height/100,scale:o,front:.17*o,width:.18*o,punch:i.reach*.005,kick:i.height*.0058,vitality:(m/70)**.59*(1+.012*d)*(r?1.57:s?1.28:1),power:14*u*a**.15*(1+.029*d)*Math.sqrt(p)*(s?2.2:r?1.82:1),speed:3.55*a*p*(s?1.36:r?1.18:1),tempo:(.89+.021*d)*a**.19*g**.21*p**.62*(s?1.33:r?1.2:1),duration:be((s?.78:r?.92:1)/Math.sqrt(a*p),.65,1.65),evasion:(.115+d*.012+(s?.09:r?.045:0))*a**.45*p,guard:.15+d*.028,coverage:.5+d*.041,recovery:(5.2+d*.43)*p}}function Qu(n,t,e,i,s){switch(n.family){case"humanoid":return t.height<.42*n.height||s<.4?"kick":"punch";case"cat":return e>1.1||e>.5&&s<.24?"pounce":s<(n.kind==="jaguar"?.76:.46)?"bite":"swipe";case"canine":return e>1.05&&s<.6?"pounce":"bite";case"bear":return s<.76?"swipe":"bite";case"boar":return e>.55||s<.66?"charge":"bite";case"horn":return"charge";case"mustelid":return s<.66?"bite":"swipe";case"reptile":return"bite";case"fantasy":return i%3===0?"fire":s<.62?"charge":"swipe"}}function hp(n,t,e){return e?{name:"烈阳突击",power:1.38}:n.kind==="manul"?t==="pounce"?{name:"伏地突袭",power:1.08}:{name:t==="bite"?"扑咬":"探爪",power:1}:t==="bite"&&["jaguar","hyena","croc"].includes(n.kind)?{name:"强颚咬合",power:1.22}:t==="swipe"&&n.family==="bear"?{name:"重掌",power:1.13}:t==="charge"&&n.family==="horn"?{name:"顶角冲锋",power:1.04}:t==="charge"&&n.family==="boar"?{name:"獠牙冲撞",power:1.05}:n.kind==="titan"?{name:t==="kick"?"裂地踢":"巨拳",power:1.1}:{name:Ic[t].name,power:1}}function ma(n,t){if(t==="punch")return n.punch;if(t==="kick")return n.kick;if(n.kind==="manul")return n.front+(t==="bite"?.07:.14)*n.scale;const e=t==="fire"?2.65:t==="pounce"||t==="swipe"?.3:.12;return n.front+e*n.scale}function td(n,t){return n.kind==="manul"?(t==="pounce"?.88:.15)*n.scale:t==="pounce"||t==="charge"?1.65*n.scale:.31}function mh(n){return{x:n,z:0,yaw:n<0?Math.PI/2:-Math.PI/2,hp:100,stamina:100,phase:0,action:"idle"}}function Ss(n,t){const e=t.x-n.x,i=t.z-n.z,s=Math.hypot(e,i);return{x:e/(s||1),z:i/(s||1),d:s}}function Xa(n,t,e,i,s=0){n.x=t.x+e.x*i-e.z*s,n.z=t.z+e.z*i+e.x*s}function ve(n,t,e){n.action=t,n.phase=be(e)}function gr(n,t){const e=Math.atan2(t.x-n.x,t.z-n.z);n.yaw+=Math.atan2(Math.sin(e-n.yaw),Math.cos(e-n.yaw))}function ed(n){const t=n.profile;return[n.kind,n.mass,...ie(n.kind)?[t.height,t.reach,t.sprint,t.training]:[]].join("/")}function za(n){const t={left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"},e={...n,left:Yc(n.left),right:Yc(n.right),tactics:t},i={left:Ra(e.left),right:Ra(e.right)},s=ed(e.left)+t.left<=ed(e.right)+t.right?"left":"right",r=ln(s),o=[s,r],a=i.left.front+i.right.front,h=Math.max(3.35,a/2+.65),c={left:mh(-h),right:mh(h)},p=[],m=[],u={left:{hits:0,dodges:0,attacks:0},right:{hits:0,dodges:0,attacks:0}},d=T=>(e.left.kind===e.right.kind?T==="left"?"左侧":"右侧":"")+Qe(e[T].kind);function g(T,C,A,E=0,b=!1){m.push({t:p.length/Wn,kind:T,from:C,text:A,damage:E,...b?{counter:!0}:{}})}function x(){for(const T of o){const C=c[T],A=Math.hypot(C.x,C.z),E=9.55-i[T].front;if(A>E){const b=C.x*(E/A-1),R=C.z*(E/A-1);c.left.x+=b,c.left.z+=R,c.right.x+=b,c.right.z+=R}}p.push({left:{...c.left},right:{...c.right}})}function f(){for(const T of De){const C=c[T],A=C.action==="idle"?1.65:C.action==="walk"?1.28:C.action==="run"||C.action==="guard"?.35:C.action==="hit"?.6:C.phase>.75?.3:0;C.stamina=Math.min(100,C.stamina+i[T].recovery*A/Wn)}x()}for(let T=0;T<=Wn;T++)ve(c.left,"idle",T/Wn),ve(c.right,"idle",T/Wn),x();let l,S=0,_,M="draw";t:for(let T=0;p.length<kr;T++){const C=Yt=>ar(e.seed,T,Yt),A=Yt=>{const se=c[Yt].stamina,Le=t[Yt],jn=Le==="pressure"?1.27:Le==="counter"?.87:1,yn=se<10?.16:.48+.52*Math.min(1,se/55);return i[Yt].tempo*yn*jn*(l===Yt?.88**S*.66**Math.max(0,S-2):1)},E=A(s),b=_?.side??(C(0)<E/(E+A(r))?s:r),R=ln(b),I=Ss(c.left,c.right).d-a,U=(Yt,se)=>Qu(i[Yt],i[ln(Yt)],I,u[Yt].attacks,C(se)),P=_?.move??U(b,1),O=U(R,10),B=(Yt,se)=>{const Le=i[Yt],jn=td(Le,se),yn=Math.max(0,I-(ma(Le,se)-Le.front)-jn);return .6*Ic[se].time*Le.duration+yn/Le.speed},N=!_&&c[R].stamina>18&&I<1.65&&C(9)<(t[R]==="pressure"?.38:t[R]==="counter"?.07:.19),V=N&&B(R,O)+.095<B(b,P),j=V?R:b,Q=ln(j),Y=V?P:O;S=j===l?S+1:1,l=j;const K=c[j],ut=c[Q],ht=i[j],q=i[Q],$=Ss(K,ut),tt=u[j].attacks++,lt=!_&&t[j]==="pressure"&&K.stamina>15,it=V?O:P,gt=Ic[it],Dt=!_&&ht.kind==="flare"&&tt%3===0&&K.stamina>=20,k=hp(ht,it,Dt),Lt=it==="pounce"||it==="charge"||Dt,F=ma(ht,it)+q.front,G=it==="fire"?Math.min(F-.1,$.d):F-Math.min(.11,(F-a)*.38),z=Dt?2.2:it==="fire"?0:td(ht,it),st=$.d-be($.d,G,G+z),H=t[Q]==="counter"&&ut.stamina>12,W=ht.speed+q.speed*(H?.13:.38),vt=!_&&K.stamina<(t[j]==="pressure"?10:18)?.52+C(2)*.32:_?.045:lt?.09+C(2)*.11:.14+C(2)*.25,D=Math.max(vt,Math.abs(st)/W),w=Math.ceil(D*Wn),Z={...K},rt={...ut},dt=ht.speed/W,ot=ht.family==="cat"||ht.family==="canine",wt=be((ot?.54:.28)+(H?.17:0)+st*.08,.12,.94),xt=(C(3)<.5?-1:1)*(.48+.52*C(8))*Math.min(wt,D*Math.min(ht.speed,q.speed)*.54)*(lt||_||it==="charge"?.34:1);for(let Yt=1;Yt<=w;Yt++){if(p.length>=kr)break t;const se=Yt/w;Xa(K,Z,$,st*dt*se,xt*bs(se)),Xa(ut,rt,$,-st*(1-dt)*se,-xt*bs(se)),_?ve(K,it,_.windupPhase):ve(K,st>.75?"run":"walk",se),ve(ut,st>3.25?"run":"walk",se),gr(K,ut),gr(ut,K),f()}if(p.length>=kr)break;const At={...K},Ut={...ut},mt=Ss(K,ut),Et=be(1-K.stamina/36),Ft=gt.time*ht.duration*(Dt?.86:1)*(1+.42*Et),Pt=Math.max(15,Math.round(Ft*Wn/5)*5),_t=Pt*3/5,Nt=Math.min(Math.round((_?.windupPhase??0)*Pt),_t-6),X=!!_&&p.length+_t-Nt-1<=_.deadline;_=void 0;const yt=(X?.44:N?.38:H?1.22:1)*be(ut.stamina/32,.12,1),St=be(q.evasion+(Ft-.76)*.11,.02,.45)*yt,It=C(4),Mt=ut.stamina>=9&&It<St,ft=!Mt&&q.guard>0&&ut.stamina>=5&&it!=="fire"&&It<St+q.guard*yt,Rt=(C(5)<.5?-1:1)*Math.min(q.speed*Ft*.55,1.15*q.scale),Ht=1-.39*Et;K.stamina=Math.max(0,K.stamina-gt.cost-(Dt?12:lt?1:0)),ut.stamina=Math.max(0,ut.stamina-(Mt?12:ft?7:N?2:0));let ne=!1,Kt=0,We=!1;for(let Yt=Nt+1;Yt<=Pt;Yt++){if(p.length>=kr)break t;const se=Yt/Pt,Le=(Yt-Nt)/(_t-Nt),jn=bs((Le-.15)/.85),yn=Mt?bs((Le-.08)/.92):0,Zn=bs((se-.6)/.4);if(Xa(K,At,mt,Math.max(0,mt.d-G)*jn),Xa(ut,Ut,mt,.18*yn+Kt*Zn,Rt*yn),ve(K,it,se),Mt||ft?ve(ut,Mt?"dodge":"guard",se):N&&Yt<_t?ve(ut,Y,.32*Le):ve(ut,"idle",se),gr(ut,K),it==="fire"&&Yt===Pt*2/5&&g("fire",j,d(j)+"喷出烈焰"),Yt===_t){const _i=ut.x-K.x,Dr=ut.z-K.z,rs=_i*mt.x+Dr*mt.z,Oo=Math.abs(_i*mt.z-Dr*mt.x),Va=q.width+(it==="fire"?.48:it==="swipe"?.37:.17);if(ne=rs>=0&&Math.hypot(rs,Oo)<=F+1e-6&&Oo<=Va,!ne)u[Q].dodges++,g("dodge",Q,d(Q)+"避开"+k.name);else{const Bs=it==="bite"||it==="swipe"||ht.family==="horn"||ht.family==="boar",Lr=ht.mass/q.mass,Ir=ft?q.coverage*(Bs?.51:1)/Math.max(1,Math.sqrt(Lr)):0,zo=ht.power*k.power*gt.power*Ht*(.86+.28*C(6)),Ur=Math.min(ut.hp,Math.max(1,Math.round(zo*(1-Ir)/q.vitality)));if(ut.hp-=Ur,ft?g("block",Q,d(Q)+"格挡了"+k.name,Ur):(u[j].hits++,g("hit",j,d(j)+(X?"反击，":"的")+k.name+"命中",Ur,X)),Kt=.36*Math.sqrt(Lr),Lt){const Ga=Math.min(9,_t-Nt),L=p[p.length-Ga],J=L[Q].x-L[j].x,at=L[Q].z-L[j].z,ct=Math.max(0,J*mt.x+at*mt.z-rs)*Wn/Ga;Kt+=.32*ct*ht.mass/(ht.mass+q.mass)}Kt=be(Kt*(1-Ir),.09,1.75),We=ut.hp===0||!ft&&Ur>29&&C(7)<.24,We&&g("fall",Q,d(Q)+(ut.hp===0?"倒地":"失去平衡")),ut.hp||(M=j)}if((!ne||ft)&&!We&&ut.stamina>18&&!X){const Bs=Qu(q,ht,0,u[Q].attacks,C(11)),Lr=ma(q,Bs)+ht.front,Ir=Math.hypot(_i,Dr)+Kt<=Lr+.62*q.speed,zo=(H?.78:t[Q]==="pressure"?.34:.47)+(Lt?.12:0);Ir&&C(12)<zo&&Bs!=="fire"&&(_={side:Q,move:Bs,deadline:p.length+a0,windupPhase:0})}}ne&&Yt>=_t&&(We?ve(ut,"fall",(Yt-_t)/32):ft||ve(ut,"hit",(se-.6)/.4)),_&&Yt>_t+5&&(_.windupPhase=Math.min(.23,(Yt-_t-5)/(Wn*Ic[_.move].time*q.duration)),ve(ut,_.move,_.windupPhase)),f()}if(We){const Yt=Pt-_t;for(let se=Yt+1;se<=(ut.hp===0?32:58);se++){if(p.length>=kr)break t;ve(K,"idle",se/60),ve(ut,"fall",se<32?se/32:(58-se)/26),f()}}if(M!=="draw")break}g("finish",M==="draw"?s:M,M==="draw"?"双方战平":d(M)+"获胜");for(let T=0;T<=54&&p.length<=kr;T++){for(const C of[c.left,c.right])ve(C,C.hp===0?"down":"idle",C.hp===0?1:T/54);x()}const{hits:y,dodges:v}=u.left;return{config:e,frames:p,events:m,duration:(p.length-1)/Wn,winner:M,hits:y,dodges:v,rightHits:u.right.hits,rightDodges:u.right.dodges}}const Es=60,yl=Es*60,l0=48,h0=14,$a=4,u0=50,Ji={light:9,heavy:21,dodge:16,special:0},up={human:["punch","直拳","kick","侧踢","kick","回旋重踢"],titan:["punch","巨拳","kick","重踢","kick","裂地踢"],flare:["punch","快拳","kick","烈踢","punch","烈阳突击"],lion:["swipe","挥爪","pounce","飞扑","pounce","狮王猛扑"],tiger:["swipe","虎爪","pounce","伏扑","pounce","猛虎下山"],leopard:["bite","撕咬","pounce","跃扑","pounce","猎影突袭"],jaguar:["swipe","横扫","bite","重咬","bite","锁喉猛咬"],cougar:["swipe","挥爪","pounce","跃击","pounce","翻山扑击"],snow:["swipe","挥爪","pounce","跃击","pounce","雪崩飞扑"],cheetah:["bite","快咬","pounce","追扑","pounce","疾风追击"],manul:["swipe","探爪","bite","扑咬","pounce","雪原伏击"],lynx:["swipe","挥爪","bite","撕咬","pounce","飞身突袭"],bear:["swipe","熊掌","bite","重咬","swipe","震地重掌"],polar:["bite","撕咬","swipe","重掌","swipe","冰原震击"],blackbear:["bite","撕咬","swipe","重掌","swipe","裂木重掌"],wolf:["bite","快咬","pounce","扑袭","pounce","奔狼飞扑"],hyena:["bite","撕咬","pounce","扑袭","bite","碎骨重咬"],jackal:["bite","快咬","pounce","突袭","pounce","疾扑追猎"],wolverine:["swipe","挥爪","bite","重咬","bite","狂怒撕咬"],boar:["bite","突刺","charge","冲撞","charge","獠牙冲锋"],croc:["bite","快咬","charge","突进","bite","巨颚钳击"],muskox:["swipe","横顶","charge","冲撞","charge","摧城冲锋"],ibex:["swipe","角扫","charge","冲撞","charge","破阵角击"],elk:["swipe","角扫","charge","顶撞","charge","鹿角突进"],ember:["swipe","热爪","charge","冲撞","fire","烈焰吐息"]};function yu(n){const[,t,,e,,i]=up[n];return{light:t,heavy:e,special:i}}const nd=()=>({x:0,z:0,guard:!1}),id=(n,t,e)=>({side:n,stat:t,body:mh(e),vx:0,vz:0,pushX:0,pushZ:0,focus:0,combo:0,comboEnd:0,counterUntil:0,dodgeReady:0,guarding:!1,guardStart:-100,parryReady:0,guardImpact:-100,regeneration:0,swings:0}),Fr=(n,t)=>{n.focus=Math.min(100,n.focus+t)},gh=(n,t)=>up[n.stat.kind][t==="light"?0:t==="heavy"?2:4],sd=(n,t)=>{const e=gh(n,t);if(e==="fire")return 0;if(n.stat.kind==="manul")return(t==="light"?.22:t==="heavy"?.53:1.26)*n.stat.scale;const i=be(n.stat.scale,.58,1.6);return((t==="light"?.49:t==="heavy"?1.04:1.63)+(e==="pounce"||e==="charge"?.65:0))*i*be(n.stat.speed/3.55,.5,1.18)};function Uc(n,t){const e=n.crouch?.45:.12;return n.lunge*(1-bs((t/n.wind-e)/(1-e)))}function rd(n,t){const e=n.state,i={focus:n.focus,combo:n.combo,counterTime:Math.max(0,n.counterUntil-t)/Es,dodgeCooldown:Math.max(0,n.dodgeReady-t)/Es,stunned:e?.type==="stun",guarding:n.guarding};if(e?.type==="attack"){const s=t-e.start,r=s<e.wind?"windup":s<e.wind+$a?"active":"recover",o=r==="windup"?s/e.wind:r==="active"?(s-e.wind)/$a:(s-e.wind-$a)/(e.end-e.start-e.wind-$a);i.attack={name:e.name,phase:r,progress:be(o),range:e.range+Uc(e,s),width:e.width,special:e.key==="special",heavy:e.key!=="light"}}return i}function dp(n){const t={...n,live:!0,left:Yc(n.left),right:Yc(n.right),tactics:{left:n.tactics?.left??"adaptive",right:n.tactics?.right??"adaptive"}},e=Ra(t.left),i=Ra(t.right),s=e.front+i.front+.01,r=Math.max(4.65,s+2.45),o=id("left",e,-r/2),a=id("right",i,r/2),h={left:o,right:a},c=b=>e.kind===i.kind?b===o?"左方":"右方":Qe(b.stat.kind),p={config:t,frames:[],events:[],winner:"draw",duration:0,hits:0,dodges:0,rightHits:0,rightDodges:0},m=(b,R,I,U=0,P=!1)=>{p.events.push({t:u/Es,kind:b,from:R.side,text:I,damage:U,...P?{counter:!0}:{}})};let u=0,d=!1,g=-1;function x(){p.frames.push({left:{...o.body},right:{...a.body},live:{left:rd(o,u),right:rd(a,u)}}),p.duration=u/Es}x();const f=b=>{const R=b.body,I=Math.hypot(R.x,R.z),U=8.15-Math.min(2.8,b.stat.front);I>U&&(R.x*=U/I,R.z*=U/I)};function l(){f(o),f(a);const b=o.body,R=a.body,I=Ss(b,R),U=s-I.d;if(U<=0)return;const P=i.mass/(i.mass+e.mass),O=I.d?I.x:Math.sin(b.yaw),B=I.d?I.z:Math.cos(b.yaw);b.x-=U*O*P,b.z-=U*B*P,R.x+=U*O*(1-P),R.z+=U*B*(1-P);for(const N of[o,a]){const V=N===o?R:b,j=N.body.x,Q=N.body.z;f(N),V.x+=N.body.x-j,V.z+=N.body.z-Q}}const S=t.tactics.right,_=S==="pressure",M=S==="counter",y={think:0,guardUntil:0,read:-1,serial:0,ready:_?32:M?57:45,angle:1,until:0,advance:0,strafe:0,key:"heavy"};function v(){const b=a.focus===100?"special":y.key,R=Ss(a.body,o.body),I=R.d,U=nd();if(a.state)return U;if(y.guardUntil>=u)return U.guard=!0,U;const P=o.state;if(P?.type==="attack"&&P.start!==y.read){const O=u-P.start,B=P.key==="light"&&o.combo>=2,N=Math.round((B?4:8)+ar(t.seed,o.swings,13)*(B?4:8));if(O>=N&&O<P.wind&&I<=P.range+i.front+Uc(P,O)+.14){y.read=P.start;const V=ar(t.seed,o.swings,14);if(a.body.stamina>12&&V<(B?.82:M?.67:_?.24:.42))return a.dodgeReady<=u&&a.body.stamina>=24&&V<.2?(U.press="dodge",U.z=y.angle,y.ready=u+22):(U.guard=!0,y.guardUntil=u+P.wind-O+4,y.ready=y.guardUntil+2),U}}if(u>=y.think){const O=y.serial++,B=Y=>ar(t.seed,O,30+Y);y.think=u+7+Math.floor(B(0)*5),u>=y.until&&(y.until=u+34+Math.floor(B(1)*40),y.angle=B(2)<.5?-1:1);const N=a.body.stamina>=Ji[b],V=ma(i,gh(a,b))+e.front+sd(a,b)*.8;if(u>=y.ready&&N&&I<=V)return U.press=b,y.key=B(3)<(_?.58:M?.3:.44)?"heavy":"light",U;const j=!N&&I<V+.42,Q=y.ready-u>20;y.advance=j?-.49:I>V-.04?_?.92:M?.63:.78:Q&&M?-.22:.13,y.strafe=y.angle*(I>V+.6?.11:(_?.12:.26)+B(4)*.2)}return U.x=y.advance,U.z=y.strafe,U}function T(b,R,I,U){if(b.body.stamina<Ji[I]||I==="special"&&b.focus<100||I==="dodge"&&b.dodgeReady>u)return!1;const P=b.stat;if(b.body.stamina-=Ji[I],b.regeneration=u+23,b.guarding=!1,gr(b.body,R.body),I==="dodge"){const it=Ss(b.body,R.body),gt=Math.hypot(U.x,U.z),Dt=b.body.x*it.z-b.body.z*it.x>=0?1:-1,k=gt>.15?U.x/gt:-.22,Lt=gt>.15?U.z/gt:Dt*.97,F=be(P.speed*.3,.45,1.48);return b.state={type:"dodge",start:u,end:u+23,dx:F*(it.x*k-it.z*Lt),dz:F*(it.z*k+it.x*Lt)},b.dodgeReady=u+l0,!0}b.swings++;const O=gh(b,I),B=u<=b.counterUntil,N=I==="heavy"&&b.combo>=2,V=I!=="light",j=I==="special",Q=1+.35*be(1-b.body.stamina/27),Y=P.duration**.6*Q*(B?.79:N?.84:1),ut=Math.max(b===a?V?28:18:9,Math.round((b===a?j?43:V?34:23:j?29:V?24:13)*Y)),ht=Math.round((j?27:V?23:16)*be(Y,.8,1.55)),q=yu(P.kind)[I],$=P.kind==="manul",lt=$?(O==="swipe"?.32:.24)*P.scale:O==="fire"?1.12:(O==="swipe"?.87:O==="pounce"||O==="charge"?.69:.52)*be(P.scale,.72,1.7)*(j?1.25:1);if(b.state={type:"attack",key:I,action:O,name:q,start:u,wind:ut,end:u+ut+ht,range:ma(P,O),lunge:sd(b,I),crouch:$&&j,width:lt,counter:B,finisher:N,connected:!1},b.counterUntil=0,j&&(b.focus=0,m("special",b,c(b)+"发动"+q)),b===a){const it=(_?6:M?25:15)+ar(t.seed,b.swings,50)*12;y.ready=b.state.end+Math.round(it/i.tempo),y.think=b.state.end}return!0}function C(b,R,I){const U=b.body,P=b.stat;b.comboEnd<u&&(b.combo=0),b.state&&u>=b.state.end&&(b.state=void 0),I.press&&(b.buffered={button:I.press,until:u+h0,x:I.x,z:I.z}),b.buffered&&b.buffered.until<u&&(b.buffered=void 0);const O=b.state,B=O?.type==="attack"&&O.connected&&O.key==="light"&&u>=O.start+O.wind+8,N=O?.type==="dodge"&&b.counterUntil>=u&&u>=O.start+13;b.buffered&&(!O||B||N)&&T(b,R,b.buffered.button,b.buffered)&&(b.buffered=void 0);const V=b.state;if(V){const j=u-V.start;if(b.vx*=.7,b.vz*=.7,b.guarding=!1,V.type==="attack"){j<V.wind*.36&&gr(U,R.body);const Q=j>0?Uc(V,j-1)-Uc(V,j):0,Y=Math.max(0,Ss(U,R.body).d-s);U.x+=Math.sin(U.yaw)*Math.min(Y,Q),U.z+=Math.cos(U.yaw)*Math.min(Y,Q);const K=j<V.wind?.6*j/V.wind:.6+.4*(j-V.wind)/(V.end-V.start-V.wind);ve(U,V.action,K),V.action==="fire"&&j===Math.round(V.wind*2/3)&&m("fire",b,c(b)+"喷出烈焰")}else if(V.type==="dodge"){const Q=bs((j+1)/17)-bs(j/17);U.x+=V.dx*Q,U.z+=V.dz*Q,gr(U,R.body),ve(U,"dodge",j/23)}else ve(U,"hit",j/(V.end-V.start))}else{I.guard&&U.stamina>=1?(b.guarding||(b.guardStart=u),b.guarding=!0,U.stamina=Math.max(0,U.stamina-.043),b.regeneration=u+12):(b.guarding=!1,u>=b.regeneration&&(U.stamina=Math.min(100,U.stamina+P.recovery*3.25/Es)));const j=Ss(U,R.body),Q=Math.max(1,Math.hypot(I.x,I.z)),Y=P.speed*(b.guarding?.31:1)*(I.x<0?.75:1)*(.57+.43*be(U.stamina/35))/Q,K=I.x*Y,ut=I.z*Math.min(Y*.84,j.d*1.76),ht=be(.37/Math.sqrt(P.mass/70),.18,.54);b.vx+=(j.x*K-j.z*ut-b.vx)*ht,b.vz+=(j.z*K+j.x*ut-b.vz)*ht,U.x+=b.vx/Es,U.z+=b.vz/Es;const q=Math.hypot(b.vx,b.vz);b.guarding?ve(U,"guard",u-b.guardImpact<8?.68:be((u-b.guardStart+2)/12,0,.48)):q>.11?ve(U,q>P.speed*.64?"run":"walk",.45):ve(U,"idle",0)}U.x+=b.pushX,U.z+=b.pushZ,b.pushX*=.81,b.pushZ*=.81}function A(b,R){const I=b.state;if(I?.type!=="attack"||u!==I.start+I.wind)return;const U=b.stat,P=R.stat,O=b.body,B=R.body,N=B.x-O.x,V=B.z-O.z,j=Math.sin(O.yaw),Q=Math.cos(O.yaw),Y=N*j+V*Q,K=Math.abs(N*Q-V*j),ut=Y>=0&&Y<=I.range+P.front&&K<=I.width*.5+P.width,ht=R.state?.type==="dodge"?u-R.state.start:1/0,q=Y>=-.15&&Y<I.range+P.front+1.25&&K<1.8+P.width;if(!ut||ht>=1&&ht<=12){b.combo=0,q&&(ht<=20||K>I.width*.5+P.width)?(R===o?p.dodges++:p.rightDodges++,m("dodge",R,c(R)+"避开"+I.name),ht>=1&&ht<=8?(Fr(R,38),R.counterUntil=u+52,m("perfect",R,R===o?"完美闪避 · 可反击":c(R)+"完美闪避")):ht<=20&&(Fr(R,18),R.counterUntil=u+29)):m("miss",b,I.name+"落空"+(b===o?" · 再靠近":""));return}const $=I.key==="special",tt=I.key==="heavy",lt=hp(U,I.action,U.kind==="flare"&&$),it=U.mass/P.mass,gt=I.key==="light"&&b.combo>=2,Dt=$?1.51:tt?1.02:gt?.45:.69,k=U.power*Dt*lt.power*(I.finisher?1.25:1)*(I.counter?1.19:1)*(.91+.18*ar(t.seed,b.swings,b===o?62:63)),Lt=!ie(U.kind)&&I.action!=="charge",F=R.guarding&&u-R.guardStart<=6&&u>=R.parryReady,G=Math.ceil(($?43:tt?28:14)*be(Math.sqrt(it),.68,1.8)*(F?.46:1)),z=R.guarding&&B.stamina<G,st=R.guarding&&!z,H=st?(F?.916:.73)*(Lt&&ie(P.kind)?.62:1)/Math.max(1,it**.28):0,W=Math.min(B.hp,Math.max(1,Math.round(k*(1-H)/P.vitality)));if(B.hp-=W,R.guarding&&(B.stamina=Math.max(0,B.stamina-G),R.regeneration=u+24,R.guardImpact=u,R.parryReady=u+24),st)b.combo=0,Fr(R,F?30:10),Fr(b,6),m("block",R,c(R)+"挡下"+I.name,W),R.counterUntil=u+(F?48:20),F&&B.hp>0&&m("perfect",R,R===o?"精准格挡 · 可反击":c(R)+"精准格挡");else{b===o?p.hits++:p.rightHits++,I.connected=!0,b.combo++,b.comboEnd=u+84,R.combo=0,R.counterUntil=0,$||Fr(b,tt?30:gt?9:25),Fr(R,Math.min(20,Math.ceil(W*.63))),m("hit",b,c(b)+(I.counter?"反击 · ":I.finisher?"连招 · ":"的")+I.name+"命中",W,I.counter),z&&m("break",R,c(R)+"破防");const vt=R.state?.type==="attack"&&R.state.key!=="light"&&u-R.state.start>=R.state.wind*.34;if((z||$||!gt&&W>=(vt?24:tt?8:11))&&B.hp>0){const w=z?36:$?28:tt?20:11;R.guarding=!1,R.state={type:"stun",start:u,end:u+w},ve(B,"hit",0),R===a&&(y.guardUntil=0,y.ready=u+w,y.think=y.ready)}}const pt=be(($?1.38:tt?.78:.22)*Math.sqrt(it)*(1-H),.04,1.72);R.pushX=j*pt*.19,R.pushZ=Q*pt*.19,B.hp===0&&(p.winner=b.side,g=u,R.state=void 0,R.guarding=!1,u===yl?ve(B,"down",1):ve(B,"fall",0),m("fall",R,c(R)+"倒地"))}function E(b){if(!d){if(u++,g<0){const R=v();C(o,a,b),C(a,o,R),l();for(const P of De){const O=h[P];O.state||gr(O.body,h[ln(P)].body)}const I=ar(t.seed,u,70)<.5?o:a,U=I===o?a:o;A(I,U),g<0&&A(U,I)}else{const R=p.winner==="left"?o:a,I=R===o?a:o,U=u-g;R.buffered=void 0,C(R,I,nd()),I.body.x+=I.pushX,I.body.z+=I.pushZ,I.pushX*=.81,I.pushZ*=.81,f(I);const P=Math.min(31,yl-g);ve(I.body,U<P?"fall":"down",U/P)}if(u>=yl||g>=0&&u-g>=u0){const R=p.winner==="right"?a:o;m("finish",R,p.winner==="draw"?"双方战平":c(R)+"获胜"),d=!0}x()}}return{replay:p,step:E,get done(){return d}}}function d0(){const n=[];let t=0,e=0,i=0;function s(r,o){const a=Math.round(o.x*100),h=Math.round(o.z*100),c=Number(o.guard);if(o.press||a!==t||h!==e||i!==c){t=a,e=h,i=c;const p=[r,t,e,i];o.press&&p.push(o.press),n.push(p)}return{x:t/100,z:e/100,guard:!!i,press:o.press}}return{inputs:n,capture:s}}function f0(n,t){const e=dp(structuredClone(n));let i=0,s=0,r=0,o=!1;for(let a=1;a<=3600&&!e.done;a++){const h=t[i];let c;h?.[0]===a&&(s=h[1]/100,r=h[2]/100,o=!!h[3],c=h[4],i++),e.step({x:s,z:r,guard:o,press:c})}return e.replay}const od=["light","heavy","dodge","guard","special"],qa={KeyJ:"light",KeyK:"heavy",KeyL:"dodge",KeyI:"guard",KeyU:"special",ShiftLeft:"guard",Space:"dodge"},ad={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down"},Ya=n=>document.getElementById(n);function p0(n,t,e){const i=new Set,s=new Map,r=Ya("stick"),o=Ya("thumb");let a=null,h=0,c=0,p=0,m=0,u,d=!1;const g=y=>[...s.values()].includes(y)||[...i].some(v=>qa[v]===y);function x(){for(const A of od)Ya(A).classList.toggle("held",g(A));const y=[...i].map(A=>ad[A]),v=h+Number(y.includes("right"))-Number(y.includes("left")),T=c+Number(y.includes("down"))-Number(y.includes("up")),C=Math.max(1,Math.hypot(v,T));p=v/C,m=T/C,r.classList.toggle("held",a!==null||!!p||!!m),o.style.transform="translate("+(-50+p*72)+"%,"+(-50+m*72)+"%)"}function f(y){if(y==="guard"){d=!0;return}e(y)||(u=y)}function l(y){if(y.pointerId!==a)return;const v=r.getBoundingClientRect(),T=(y.clientX-v.left-v.width/2)/(.345*v.width),C=(y.clientY-v.top-v.height/2)/(.345*v.height),A=Math.hypot(T,C),E=Math.max(0,Math.min(1,(A-.11)/.89))/(A||1);h=T*E,c=C*E,x()}function S(y){a===y.pointerId&&(h=c=0,a=null),s.delete(y.pointerId),x()}for(const y of[...od,"stick"]){const v=Ya(y);v.oncontextmenu=T=>T.preventDefault(),v.onpointerdown=T=>{!n()||T.button!==0||(T.preventDefault(),!(y==="stick"&&a!==null)&&(v.setPointerCapture(T.pointerId),y==="stick"?(a=T.pointerId,l(T)):(s.set(T.pointerId,y),f(y),x())))},v.onpointerup=v.onpointercancel=v.onlostpointercapture=S,y!=="stick"&&(v.onclick=T=>{T.detail===0&&n()&&f(y)})}r.onpointermove=l,document.addEventListener("keydown",y=>{if(!(!n()||y.altKey||y.metaKey||y.ctrlKey)){if(y.code==="Escape"||y.code==="KeyP"){y.preventDefault(),y.repeat||t();return}(qa[y.code]||ad[y.code])&&(y.preventDefault(),!(y.repeat||i.has(y.code))&&(i.add(y.code),qa[y.code]&&f(qa[y.code]),x()))}}),document.addEventListener("keyup",y=>{i.delete(y.code)&&x()});function _(){i.clear(),s.clear(),a=null,h=c=0,u=void 0,d=!1,x()}function M(){const y={x:p,z:m,guard:g("guard")||d,press:u};return u=void 0,d=!1,y}return{reset:_,read:M}}const m0={crowd:[1.9,4.55,1.19],roar:[6.7,2.65,.48],step:[11.64,.66,.11],impact:[11.02,.57,.52],bell:[13.38,2.57,2.25],swish:[.115,.62,2.38],punch:[1.436,.54,1.36],slam:[3.165,.79,1.46],guard:[5.065,.52,1.05],cheer:[5.785,2.83,.55]};class g0{enabled=!0;ctx;buffers=[];loading;crowd;playing=new Set;async unlock(){if(!(!this.enabled||!window.AudioContext))try{const t=this.ctx??=new AudioContext;await t.resume(),this.loading??=Promise.all(["arena","impacts"].map(async(e,i)=>{if(this.buffers[i])return;const s=await fetch("./"+e+".wav");this.buffers[i]=await t.decodeAudioData(await s.arrayBuffer())})).then(()=>{}),await this.loading}catch{this.loading=void 0}}toggle(t){this.enabled=t,t?this.unlock():(this.stop(),this.ctx?.suspend())}play(t,e=1,i=1,s=0){const r=this.buffers[["swish","punch","slam","guard","cheer"].includes(t)?1:0];if(!this.enabled||!this.ctx||!r)return;const o=this.ctx,a=o.createBufferSource(),h=o.createGain(),c=o.createStereoPanner(),[p,m,u]=m0[t];a.buffer=r,a.playbackRate.value=e;const d=u*i;h.gain.value=d,c.pan.value=Math.max(-1,Math.min(1,s)),a.connect(h).connect(c).connect(o.destination),this.playing.add(a),a.onended=()=>this.playing.delete(a),t==="crowd"?(this.crowd?.stop(),a.loop=!0,a.loopStart=p,a.loopEnd=p+m,this.crowd=a,a.start(0,p)):(h.gain.setValueAtTime(0,o.currentTime),h.gain.linearRampToValueAtTime(d,o.currentTime+.004),h.gain.setValueAtTime(d,o.currentTime+m/e*.71),h.gain.linearRampToValueAtTime(0,o.currentTime+m/e),a.start(0,p,m))}stop(){for(const t of this.playing)t.stop();this.playing.clear(),this.crowd=void 0}}const me=new g0,tn=n=>document.getElementById(n),Oi=(n,t)=>{const e=tn(n);e.textContent!==t&&(e.textContent=t)},_h={guard:"I",light:"J",heavy:"K",dodge:"L",special:"U"},_0={light:'<path d="M2 6h3V4h3V3h4v1h3v3h2v6h-2v2h-2v3H6v-3H4v-2H2z"/><path fill="#ea8235" d="M4 7h2V5h2v4h1V4h2v5h1V5h2v5h-4v2H5v-2H4z"/><path fill="#fff6bc" d="M5 5h2v2H5zm4-1h2v2H9zm3 1h2v2h-2z"/><path fill="#ffbd5f" d="M10 11h5v2h-2v1H9v2H7v-3h3z"/>',heavy:'<path d="M3 3h2v2h3V2h2v5h2V4h3V2h3v3h-2v3h-3v2h5v2h-4v2h2v3h-3v-2h-2v3H9v-4H7v2H5v2H2v-3h2v-2h2v-2H1V9h4V7H3z"/><path fill="#ff873b" d="M5 5h2v2h3v2h2v3h-2v2H7v-2H5V9h1z"/><path fill="#fff7b7" d="M8 7h2v2h2v2h-2v2H8v-2H6V9h2z"/>',guard:'<path d="M2 4h3V3h3V2h4v1h3v1h3v7h-1v2h-2v2h-2v2h-2v1H9v-1H7v-2H5v-2H3v-2H2z"/><path fill="#4074a8" d="M4 6h3V5h2V4h2v1h2v1h3v5h-2v2h-2v2h-2v1H9v-2H7v-2H5v-2H4z"/><path fill="#86dffe" d="M4 6h3V5h2V4h1v10H8v-2H6v-2H4z"/><path fill="#fff" d="M6 6h3v2H6z"/>',dodge:'<path d="M10 2h8v4h-2v3h-2v2h-2v2h-2v2H8v2H1v-2h2v-2h3v-2h2V8h2zM1 4h7v2H1zM3 8h4v2H3zM1 11h3v1H1zM12 15h3v-2h2v-2h2v3h-2v2h-2v1h-3z"/><path fill="#44c9c3" d="M11 4h5v2h-2v3h-2V7h-1zM8 11h4v2h-2v1H8z"/>',special:'<path d="M10 1h7v2h-2v2h-2v2h-2v1h6v2h-2v2h-2v2h-2v2H9v2H6v-3h1v-3H3v-2h2V8h1V6h2V4h2z"/><path fill="#ffb83b" d="M11 3h3v1h-2v2h-2v3h4v1h-2v2h-2v2H8v-3H6v-1h2V8h1V6h2z"/>'},hr=n=>'<svg viewBox="0 0 20 20" shape-rendering="crispEdges" aria-hidden="true" fill="currentColor">'+_0[n]+"</svg>",xh={light:"轻击",heavy:"重击",guard:"格挡",dodge:"闪避",special:"绝招"},ja=n=>`<button id="${n}" class="skill" aria-label="${xh[n]}" aria-keyshortcuts="${_h[n]}"><kbd>${_h[n]}</kbd>${hr(n)}<strong>${xh[n]}</strong>${n==="dodge"?'<span id="cooldown"></span>':""}</button>`;function x0(n,t){const e=tn("handpad");e.innerHTML=`
    <button class="tool" id="livePause" aria-label="暂停与操作说明"><i data-icon="pause"></i></button>
    <div id="countdown"><strong id="countNum"></strong><span id="controlLabel"></span></div>
    <div id="warning" hidden><strong id="dangerText"></strong><i></i></div>
    <div id="chain" hidden></div>
    <div id="stickZone"><div id="stick" role="group" aria-label="移动摇杆">
      <i></i><i></i><i></i><i></i><div id="thumb"></div></div>
      <div class="stickCaption"><span class="touchHint">拖动移动</span><span class="desktopHint">W A S D　移动</span></div>
    </div>
    <div id="handKeys">
      <button id="special" class="skill" aria-label="绝招" aria-keyshortcuts="U"><kbd>U</kbd>${hr("special")}<strong id="specialName"></strong><small id="focusNum"></small><i id="focusMeter"></i></button>
      ${ja("dodge")}${ja("heavy")}${ja("guard")}${ja("light")}
    </div>`;let i=0,s=0,r=0,o=!1;const a=d=>{Oi("comment",d),i=performance.now()+660};let h;const c=p0(n,t,d=>{if(!h?.live||d==="guard")return!1;const g=h.live.left;return d==="special"&&g.focus<100?(a("命中或精准防御，积满能量释放绝招"),!0):d==="dodge"&&g.dodgeCooldown>.21?(a("闪避恢复中"),!0):(d!=="special"&&h.left.stamina<Ji[d]&&a("体力不足，后退喘息"),!1)});function p(d,g){h=d.frames[0],i=0,m=!1,o=g;const x=Ra(d.config.left);s=x.front,r=x.width,tn("warning").hidden=tn("chain").hidden=!0,tn("countdown").hidden=!1;const f=d.config.left.kind,l=yu(f);for(const S of["light","heavy","special"])tn(S).title=xh[S]+" · "+l[S]+" ("+_h[S]+")";Oi("specialName",l.special),Oi("controlLabel","你控制左方 · "+Qe(f)),c.reset()}let m=!1;function u(d,g,x){if(h=g,!g.live)return;const{left:f,right:l}=g.live,S=x>1?"2":x>0?"1":"";tn("countdown").hidden=!S,Oi("countNum",S);const _=f.focus>=100;!m&&_&&me.play("bell",1.95,.61),m=_,tn("special").classList.toggle("ready",_),tn("special").setAttribute("aria-disabled",String(!_)),Oi("focusNum",_?"释放":Math.floor(f.focus)+"%"),tn("focusMeter").style.setProperty("--charge",f.focus+"%");for(const I of["light","heavy","dodge"]){const U=g.left.stamina<Ji[I];tn(I).classList.toggle("spent",U||I==="dodge"&&f.dodgeCooldown>0)}tn("guard").classList.toggle("braced",f.guarding),Oi("cooldown",f.dodgeCooldown>0?f.dodgeCooldown.toFixed(1):"");const M=l.attack,y=tn("warning"),v=g.left.hp===0||g.right.hp===0;y.hidden=M?.phase!=="windup"||!!S||v;let T=!1;if(!y.hidden&&M){const I=g.left.x-g.right.x,U=g.left.z-g.right.z,P=Math.sin(g.right.yaw),O=Math.cos(g.right.yaw),B=I*P+U*O,N=Math.abs(I*O-U*P);T=B>=0&&B<=M.range+s+.15&&N<=M.width*.5+r+.06,y.classList.toggle("danger",T);const V=f.guarding?"格挡中":f.dodgeCooldown>.12||g.left.stamina<Ji.dodge?"快格挡":"快闪避";Oi("dangerText",M.name+" · "+(T?V:"蓄力")),y.style.setProperty("--wind",M.progress*100+"%")}const C=d.events.at(-1),A=tn("chain"),E=C?.kind==="perfect"&&C.from==="left"&&d.duration-C.t<.76;A.hidden=!E&&f.combo<2,A.hidden||Oi("chain",E?"完美防御":f.combo+" 连击");const b=f.combo>=2&&g.left.stamina>=Ji.heavy&&!f.attack?.heavy,R=f.counterTime>0&&!f.stunned;if(tn("light").classList.toggle("opportunity",R&&!b&&g.left.stamina>=Ji.light&&!v),tn("heavy").classList.toggle("opportunity",b&&!v),performance.now()>i){const I=C&&d.duration-C.t<.85?C.text:"";let U="";o&&!v&&(T?U=f.guarding?"挡下后松手，按轻击反击":"看红条，在命中前闪避或格挡":_?U="能量已满，靠近后点回旋重踢":g.left.stamina<Ji.dodge?U="向左后退，松开格挡恢复体力":b?U="连击成功！现在接重击":R?U="出现破绽！用轻击反击":f.combo===1?U="再命中一次轻击，准备接重击":!I&&!f.attack&&(U="向右靠近，连续轻击")),Oi("comment",S?"向右靠近 · 按住格挡":U||I||(f.guarding?"格挡中":f.stunned?"失去平衡":f.attack?.name??(d.duration<2.25&&!T?"轻击连打，接重击收招":"")))}}return tn("livePause").onclick=t,{begin:p,draw:u,controls:c}}function fp(n){const t=yu(n);return`<div class="howto">
    <p>你控制左方。右移靠近，左移后退，上下绕到侧面。<span class="desktopHint">用 WASD 移动，P 暂停。</span></p>
    <div>${hr("light")}<b>轻击 J</b><span>${t.light}起手，连续命中两次。</span></div>
    <div>${hr("heavy")}<b>重击 K</b><span>${t.heavy}收招，接在连击后更强。</span></div>
    <div>${hr("guard")}<b>格挡 I</b><span>按住减伤，体力耗尽会破防。</span></div>
    <div>${hr("dodge")}<b>闪避 L</b><span>红条快满时闪开，再反击。</span></div>
    <div>${hr("special")}<b>绝招 U</b><span>命中或精准防御，蓄满释放${t.special}。</span></div>
    </div>`}const cd=["二连击","精准防御","释放绝招"];function pp(n=[]){const t=Be.get("drills",[]),e=cd.map((i,s)=>!!(t[s]||n[s]));return n.length&&Be.put("drills",e),'<div class="drills" aria-label="本次会话的训练目标">'+cd.map((i,s)=>'<span class="'+(e[s]?"achieved":"")+'">'+(e[s]?"★":"☆")+" "+i+"</span>").join("")+"</div>"}function M0(n,t){let e=0;for(const s of n.frames)e=Math.max(e,s.live?.left.combo??0);const i=s=>n.events.filter(r=>r.from==="left"&&r.kind===s).length;return'<div class="report"><span>最高连击 <b>'+e+"</b></span><span>精准防御 <b>"+i("perfect")+"</b></span><span>绝招 <b>"+i("special")+"</b></span></div>"+(t?pp([e>=2,i("perfect")>0,i("special")>0]):"")}const Yn={adaptive:{name:"应变",icon:"compass",tip:"随距离和体力调整出手节奏。"},pressure:{name:"猛攻",icon:"flame",tip:"更主动地抢攻，连打会加快体力消耗。"},counter:{name:"反击",icon:"shield",tip:"等待破绽，闪开攻击后更容易反击。"}},Rs={sunset:{name:"落日沙场",icon:"sunset"},moon:{name:"月夜星城",icon:"moon"},snow:{name:"雪山古堡",icon:"snowflake"}},Nc=Object.keys(Rs),v0=Object.keys(Yn),Ii=(n,t)=>n.tactics?.[t]??"adaptive",Mh=[{name:"徒手试炼",hero:"human",stages:[["wolf",40,"pressure"],["boar",41,"adaptive"],["lion",34,"counter"]]},{name:"猛兽之王",hero:"tiger",stages:[["hyena",185,"pressure"],["lion",220,"counter"],["bear",220,"adaptive"]]},{name:"传说之战",hero:"flare",stages:[["polar",130,"counter"],["ember",173,"pressure"],["titan",110,"adaptive"]]}];function ld({league:n,stage:t,tactic:e},i){const s=Mh[n],[r,o,a]=s.stages[t],h=On(s.hero),c=On(r);return c.mass=c.profile.weight=o,{left:h,right:c,seed:i,tactics:{left:e,right:a},venue:Nc[t]}}const kc=()=>crypto.getRandomValues(new Uint32Array(1))[0];function y0(n){const t=n.events.filter(s=>s.kind==="hit"||s.kind==="block"||s.kind==="dodge");if(!n.config.live)return t.slice(-3);const e=t.slice(-1),i=s=>{e.length<3&&!e.some(r=>Math.abs(s.t-r.t)<.2)&&e.push(s)};for(const s of n.events.slice().reverse())s.from==="left"&&(s.kind==="perfect"||s.kind==="special"||s.counter)&&i(s);for(const s of t.reverse())i(s);return e.sort((s,r)=>s.t-r.t)}async function b0(n,t,e){if(ie(n.right.kind))return;const i=structuredClone(n);let s=performance.now();async function r(m,u,d){i.right.mass=i.right.profile.weight=m;let g=0,x=0;for(let f=0;f<u;f++){if(!t())return;i.seed=d+f;const l=za(i);l.winner==="left"&&g++,l.winner==="draw"&&x++,performance.now()-s>11&&(await new Promise(S=>requestAnimationFrame(()=>S())),s=performance.now())}return{wins:g,draws:x,rate:(g+x/2)/u}}let o=hl(n.right.kind),a=500,h=o,c=1/0;for(let m=0;m<10&&o<=a;m++){const u=Math.round((o+a)/2),d=await r(u,48,5177);if(!d)return;const g=Math.abs(d.rate-.5);(g<c||g===c&&(d.rate>.5?u>h:u<h))&&(c=g,h=u),d.rate>.5?o=u+1:a=u-1,e((m+1)*9)}const p=await r(h,120,8643);if(p&&t())return{kg:h,...p}}const In=n=>document.getElementById(n),zi=n=>In(n),ha=()=>In("dialog"),hd=(n,t)=>`<div class="planSet" data-side="${n}">${v0.map(e=>`<button data-plan="${e}" aria-pressed="${e===t}">${ge(Yn[e].icon)}${Yn[e].name}</button>`).join("")}</div><p class="tip" id="tip-${n}">${Yn[t].tip}</p>`;function ud(n){ha().querySelectorAll("[data-plan]").forEach(t=>t.onclick=()=>{const e=t.parentElement,i=e.dataset.side,s=t.dataset.plan;e.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",String(t===r))),In("tip-"+i).textContent=Yn[s].tip,n(i,s)})}function dd(n,t,e,i,s){const r=Be.get("wins",[0,0,0]);let o;function a(){const d=n.venue??"sunset";In("venue").innerHTML=ge(Rs[d].icon)+Rs[d].name+ge("chevron-right"),In("venue").setAttribute("aria-label",Rs[d].name+"，切换场地"),In("planDot").hidden=De.every(g=>Ii(n,g)==="adaptive"),i()}function h(){n.venue=Nc[(Nc.indexOf(n.venue??"sunset")+1)%Nc.length],a(),e()}function c(){const d=structuredClone(n),g=d.tactics={left:Ii(n,"left"),right:Ii(n,"right")},x=S=>`<h3 class="planTitle"><img src="${di(n[S].kind,n[S].profile)}" alt="">${mr(S)} · ${Qe(n[S].kind)}<small>${n[S].mass} kg</small></h3>${hd(S,g[S])}`;t("对战战术",'<p class="notes">亲自上场时，你控制左方，右方按选定战术行动。均势试算以自动对决为准。</p>'+De.map(x).join("")+(ie(n.right.kind)?'<p class="notes">把右方换成猛兽，即可试算双方实力接近时的体重。</p>':`<button id="balance" class="ghost">${ge("scale")}寻找均势体重</button><p id="estimate" class="notes">固定左方体重和双方战术，通过多场模拟试算右方体重。</p>`)+'<button class="primary" id="savePlan">应用战术</button>');let f=0;const l=()=>{f++,d.right.mass=n.right.mass,In("balance")&&(zi("balance").disabled=!1,In("estimate").textContent="战术已调整，可重新试算。",In("savePlan").textContent="应用战术")};ud((S,_)=>{g[S]=_,l()}),In("balance")&&(zi("balance").onclick=async()=>{const S=++f,_=In("estimate"),M=()=>f===S&&ha().open&&_===In("estimate");zi("balance").disabled=!0,_.textContent="正在模拟对决…";const y=await b0(d,M,E=>{M()&&(_.textContent="正在模拟对决… "+E+"%")});if(!y||!M())return;const{kg:v,wins:T,draws:C,rate:A}=y;d.right.mass=v,_.textContent=`右方 ${v} kg，另测 120 场，左胜 ${T}、右胜 ${120-T-C}、平局 ${C}。${Math.abs(A-.5)>.15?"在可选范围内仍有明显差距。":"仅供游戏内比较。"}`,In("savePlan").textContent="应用战术和体重"}),zi("savePlan").onclick=()=>{n.tactics=g,n.right.mass=n.right.profile.weight=d.right.mass,ha().close(),a(),e()}}function p(){t("三关挑战赛",'<p class="notes">选择一条路线，用固定阵容连续闯三关。战胜对手即可解锁下一关，失利后可换战术重试。</p>'+Mh.map((d,g)=>`<button class="series" data-league="${g}"><img src="${di(d.hero,{...n.left.profile,appearance:Aa("left")})}" alt=""><span><strong>${d.name}</strong><small>${Qe(d.hero)}出战 · ${r[g]===3?"已通关":r[g]+" / 3"}</small></span><span class="rivals">${d.stages.map(([x],f)=>`<img class="${f<r[g]?"won":""}" src="${di(x)}" alt="${Qe(x)}">`).join("")}</span>${ge("chevron-right")}</button>`).join("")+'<p class="notes">闯关进度保留在本次会话中，自由对决的配置会保留。</p>'),ha().querySelectorAll(".series").forEach(d=>d.onclick=()=>{const g=Number(d.dataset.league);m({league:g,stage:Math.min(r[g],2),tactic:Ii(n,"left")})})}function m(d){const{league:g,stage:x,tactic:f}=d,l=Mh[g],S=ld(d,kc());S.left.kind==="human"&&(S.left.profile.appearance=Aa("left"));const _=M=>`<span><img src="${di(S[M].kind,S[M].profile)}" alt=""><b>${Qe(S[M].kind)}</b><small>${S[M].mass} kg</small></span>`;t(l.name,`<div class="planSet stages">${l.stages.map((M,y)=>`<button data-stage="${y}" aria-pressed="${y===x}" ${y>r[g]?"disabled":""}>${y<r[g]?"✓ ":""}第 ${y+1} 关</button>`).join("")}</div>
      <div class="duelCard">${_("left")}<b>VS</b>${_("right")}</div>
      <p class="arenaName">${Rs[S.venue].name} · 对手战术「${Yn[S.tactics.right].name}」</p>
      <h3 class="planTitle">自动对决战术</h3>${hd("left",f)}
      <div class="trialActions"><button class="primary" id="trialPlay">${ge("gamepad-2")}亲自上场</button><button class="ghost" id="trialStart">自动挑战</button></div><button id="backSeries">返回挑战列表</button>`),ud((M,y)=>d.tactic=y),ha().querySelectorAll("[data-stage]").forEach(M=>M.onclick=()=>m({...d,stage:Number(M.dataset.stage)})),zi("backSeries").onclick=p;for(const M of["trialPlay","trialStart"])zi(M).onclick=()=>{o={...d};const y=ld(d,S.seed);M==="trialPlay"&&(y.live=!0),s(y)}}function u(d){if(!o)return;const{league:g,stage:x}=o,f=d.winner==="left";return f&&(r[g]=Math.max(r[g],x+1),Be.put("wins",r)),{title:f?x===2?"挑战赛通关":"第 "+(x+1)+" 关获胜":d.winner==="draw"?"本关战平":"挑战未通过",next:f?x===2?"返回挑战列表":"挑战下一关":d.config.live?"再次备战":"调整战术再战",action:()=>{f&&x===2?p():m({...o,stage:f?x+1:x})}}}return zi("venue").onclick=h,zi("challenge").onclick=p,zi("strategy").onclick=c,a(),{finished:u,clear:()=>{o=void 0},get entry(){return o}}}const bl=n=>document.getElementById(n),fd=(n,t,e)=>Math.max(t,Math.min(e,n));function S0(n,t){const e=bl("bout"),i=bl("comment"),s=d=>bl("impact-"+d),r=n.config.live===!0,o=Array.from(document.querySelectorAll("#bars>div")),a=t?"挑战赛 · 第 "+(t.stage+1)+" 关":Rs[n.config.venue??"sunset"].name;e.textContent=a;for(const d of De)s(d).hidden=!0;const h=n.events.find(d=>d.kind==="finish");let c="";const p=n.events.flatMap(d=>{const g=d.kind==="hit"?d.from:ln(d.from),x=n.frames[Math.min(n.frames.length-1,Math.round(d.t*60))][g],f=["kick","punch","pounce","swipe","charge"].includes(x.action);return(d.kind==="hit"||d.kind==="block"||d.kind==="dodge")&&f?[{t:d.t-.24,side:g}]:[]});function m(d,g){if(r&&!h){const x=n.frames.at(-1),f=De.find(S=>x.live?.[S].attack?.phase==="windup"),l=f?x.live?.[f].attack?.name+f:"";f&&l!==c&&me.play("swish",x.live?.[f].attack?.heavy?.83:1.4,.76,f==="left"?-.27:.27),c=l}for(const x of p)x.t>d&&x.t<=g&&me.play("swish",1.22-Math.min(.47,n.config[x.side].mass/540),.65,x.side==="left"?-.26:.26);for(const x of n.events)if(x.t>d&&x.t<=g){if(x.kind==="hit"||x.kind==="block"){const f=x.kind==="block"?ln(x.from):x.from,l=n.config[f],S=ie(l.kind)?1.11:Math.max(.71,1.22-Math.sqrt(l.mass)/44),_=x.kind==="block"?"guard":x.damage>29?"slam":"punch";me.play(_,S,x.kind==="block"?.6:Math.min(1.12,.57+x.damage/57),f==="left"?.28:-.28),(x.counter||x.damage>31)&&me.play("impact",S*.8,.47)}x.kind==="perfect"&&me.play("bell",2.1,.67),x.kind==="special"&&me.play("roar",1.54,.59),x.kind==="break"&&me.play("guard",.69,1.12),x.kind==="fire"&&me.play("roar",1.52,.55),x.kind==="fall"&&me.play("cheer",1,.82),x.kind==="dodge"&&me.play("swish",1.44,.85)}for(const x of n.events)x.kind==="fall"&&x.t+.4>d&&x.t+.4<=g&&me.play("slam",.74,.79)}function u(d,g,x,f){const l=r?g.left.hp<=0||g.right.hp<=0:!!h&&d>h.t-.04&&n.winner!=="draw",S=d<1.16&&(!r||x);e.hidden=!(S||l),e.hidden||(e.dataset.ending=String(l),e.textContent=l?"决胜一击":x?"对战回放":a);const _=n.events.filter(y=>y.t<=d&&d-y.t<1.15).at(-1),M=S?(r?"亲自上场":Yn[Ii(n.config,"left")].name)+"  VS  "+Yn[Ii(n.config,"right")].name:_?.text??"";(!r||x)&&i.textContent!==M&&(i.textContent=M);for(let y=0;y<2;y++){const v=De[y],T=s(v);let C;for(let U=n.events.length-1;U>=0;U--){const P=n.events[U];if(d-P.t>.71)break;if(!(P.t>d||!["hit","block","dodge","perfect","break"].includes(P.kind))&&(P.kind==="hit"?ln(P.from):P.from)===v){C=P;break}}if(o[y].classList.toggle("tired",g[v].stamina<22),o[y].classList.toggle("hurt",!!C&&C.damage>0&&d-C.t<.24),T.hidden=!C,!C)continue;const[A,E]=f(v),b=(d-C.t)/.71,R=C.kind==="perfect"?"perfect":C.kind==="break"?"break":C.kind==="dodge"?"evade":C.kind==="block"?"block":C.counter?"counter":C.damage>26?"critical":"hit";T.dataset.type=R;const I=R==="perfect"?"精准！":R==="break"?"破防！":R==="evade"?"闪避":(R==="block"?"格挡 ":R==="counter"?"反击 ":R==="critical"?"重击 ":"")+"−"+C.damage;T.textContent!==I&&(T.textContent=I),T.style.left=fd(A,56,innerWidth-56)+"px",T.style.top=fd(E-8-30*b,innerHeight<490?81:113,innerHeight*.7)+"px",T.style.opacity=String(Math.min(1,3.6*(1-b))),T.style.transform="translate(-50%,-100%) scale("+(1+.21*Math.sin(Math.min(1,b*3)*Math.PI))+")"}}return{draw:u,play:m}}const mp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const gp=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=gp(s);i.appendChild(r)}),i},E0=(n,t={})=>{const i={...mp,...t};return gp(["svg",i,n])};const w0=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),T0=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",A0=n=>n.flatMap(T0).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),R0=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),pd=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=R0(s),o=e[r];if(!o)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const a=w0(n),h={...mp,"data-lucide":s,...i,...a},c=A0(["lucide",`lucide-${s}`,a,i]);c&&Object.assign(h,{class:c});const p=E0(o,h);return n.parentNode?.replaceChild(p,n)};const C0=[["path",{d:"m9 18 6-6-6-6"}]];const md=[["path",{d:"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const P0=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];const D0=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];const L0=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];const I0=[["line",{x1:"5",x2:"19",y1:"9",y2:"9"}],["line",{x1:"5",x2:"19",y1:"15",y2:"15"}]];const gd=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const U0=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const N0=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const k0=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]];const F0=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];const O0=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const _d=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];const z0=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const B0=[["path",{d:"M5 12h14"}]];const H0=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const V0=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const G0=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const xd=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"}]];const W0=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const X0=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const $0=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Md=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const q0=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]];const Y0=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const j0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];const Z0=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const K0=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const J0=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Q0=[["path",{d:"M12 10V2"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m16 6-4 4-4-4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];const tm=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21"}]];const em=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];const nm=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6"}]];const im=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const vd=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const sm=[["circle",{cx:"12",cy:"5",r:"3"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z"}]];const rm=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const om=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(r=>pd(r,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const r=i.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(o=>pd(o,{nameAttr:"icon-name",icons:n,attrs:e})))}};const bu="180",_o={ROTATE:0,DOLLY:1,PAN:2},po={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},am=0,yd=1,cm=2,Su=1,lm=2,Yi=3,Ns=0,An=1,ai=2,Ds=0,vr=1,Ca=2,bd=3,Sd=4,hm=5,ur=100,um=101,dm=102,fm=103,pm=104,mm=200,gm=201,_m=202,xm=203,vh=204,yh=205,Mm=206,vm=207,ym=208,bm=209,Sm=210,Em=211,wm=212,Tm=213,Am=214,bh=0,Sh=1,Eh=2,Ro=3,wh=4,Th=5,Ah=6,Rh=7,Eu=0,Rm=1,Cm=2,Ls=0,Pm=1,Dm=2,Lm=3,Im=4,Um=5,Nm=6,km=7,_p=300,Co=301,Po=302,Ch=303,Ph=304,fl=306,Dh=1e3,_r=1001,Lh=1002,Mn=1003,Fm=1004,ua=1005,fi=1006,Sl=1007,xr=1008,ki=1009,xp=1010,Mp=1011,Pa=1012,wu=1013,Er=1014,Ui=1015,Ba=1016,Tu=1017,Au=1018,Da=1020,vp=35902,yp=35899,bp=1021,Sp=1022,pi=1023,La=1026,Ia=1027,Ru=1028,Cu=1029,Ep=1030,Pu=1031,Du=1033,Fc=33776,Oc=33777,zc=33778,Bc=33779,Ih=35840,Uh=35841,Nh=35842,kh=35843,Fh=36196,Oh=37492,zh=37496,Bh=37808,Hh=37809,Vh=37810,Gh=37811,Wh=37812,Xh=37813,$h=37814,qh=37815,Yh=37816,jh=37817,Zh=37818,Kh=37819,Jh=37820,Qh=37821,tu=36492,eu=36494,nu=36495,iu=36283,su=36284,ru=36285,ou=36286,Om=3200,zm=3201,wp=0,Bm=1,ws="",_n="srgb",Do="srgb-linear",jc="linear",de="srgb",Or=7680,Ed=519,Hm=512,Vm=513,Gm=514,Tp=515,Wm=516,Xm=517,$m=518,qm=519,au=35044,Zc=35048,wd="300 es",Ni=2e3,Kc=2001;class Ar{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Td=1234567;const ga=Math.PI/180,Ua=180/Math.PI;function es(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Lu(n,t){return(n%t+t)%t}function Ym(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function jm(n,t,e){return n!==t?(e-n)/(t-n):0}function _a(n,t,e){return(1-e)*n+e*t}function Zm(n,t,e,i){return _a(n,t,1-Math.exp(-e*i))}function Km(n,t=1){return t-Math.abs(Lu(n,t*2)-t)}function Jm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function t1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function e1(n,t){return n+Math.random()*(t-n)}function n1(n){return n*(.5-Math.random())}function i1(n){n!==void 0&&(Td=n);let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function s1(n){return n*ga}function r1(n){return n*Ua}function o1(n){return(n&n-1)===0&&n!==0}function a1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function c1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function l1(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),c=r((t+i)/2),p=o((t+i)/2),m=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*p,h*m,h*u,a*c);break;case"YZY":n.set(h*u,a*p,h*m,a*c);break;case"ZXZ":n.set(h*m,h*u,a*p,a*c);break;case"XZX":n.set(a*p,h*g,h*d,a*c);break;case"YXY":n.set(h*d,a*p,h*g,a*c);break;case"ZYZ":n.set(h*g,h*d,a*p,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Te={DEG2RAD:ga,RAD2DEG:Ua,generateUUID:es,clamp:te,euclideanModulo:Lu,mapLinear:Ym,inverseLerp:jm,lerp:_a,damp:Zm,pingpong:Km,smoothstep:Jm,smootherstep:Qm,randInt:t1,randFloat:e1,randFloatSpread:n1,seededRandom:i1,degToRad:s1,radToDeg:r1,isPowerOfTwo:o1,ceilPowerOfTwo:a1,floorPowerOfTwo:c1,setQuaternionFromProperEuler:l1,normalize:le,denormalize:ci};class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let h=i[s+0],c=i[s+1],p=i[s+2],m=i[s+3];const u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=p,t[e+3]=m;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(m!==x||h!==u||c!==d||p!==g){let f=1-a;const l=h*u+c*d+p*g+m*x,S=l>=0?1:-1,_=1-l*l;if(_>Number.EPSILON){const y=Math.sqrt(_),v=Math.atan2(y,l*S);f=Math.sin(f*v)/y,a=Math.sin(a*v)/y}const M=a*S;if(h=h*f+u*M,c=c*f+d*M,p=p*f+g*M,m=m*f+x*M,f===1-a){const y=1/Math.sqrt(h*h+c*c+p*p+m*m);h*=y,c*=y,p*=y,m*=y}}t[e]=h,t[e+1]=c,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],h=i[s+1],c=i[s+2],p=i[s+3],m=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+p*m+h*d-c*u,t[e+1]=h*g+p*u+c*m-a*d,t[e+2]=c*g+p*d+a*u-h*m,t[e+3]=p*g-a*m-h*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(i/2),p=a(s/2),m=a(r/2),u=h(i/2),d=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=u*p*m+c*d*g,this._y=c*d*m-u*p*g,this._z=c*p*g+u*d*m,this._w=c*p*m-u*d*g;break;case"YXZ":this._x=u*p*m+c*d*g,this._y=c*d*m-u*p*g,this._z=c*p*g-u*d*m,this._w=c*p*m+u*d*g;break;case"ZXY":this._x=u*p*m-c*d*g,this._y=c*d*m+u*p*g,this._z=c*p*g+u*d*m,this._w=c*p*m-u*d*g;break;case"ZYX":this._x=u*p*m-c*d*g,this._y=c*d*m+u*p*g,this._z=c*p*g-u*d*m,this._w=c*p*m+u*d*g;break;case"YZX":this._x=u*p*m+c*d*g,this._y=c*d*m+u*p*g,this._z=c*p*g-u*d*m,this._w=c*p*m-u*d*g;break;case"XZY":this._x=u*p*m-c*d*g,this._y=c*d*m-u*p*g,this._z=c*p*g+u*d*m,this._w=c*p*m+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],p=e[6],m=e[10],u=i+a+m;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(p-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>m){const d=2*Math.sqrt(1+i-a-m);this._w=(p-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>m){const d=2*Math.sqrt(1+a-i-m);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+p)/d}else{const d=2*Math.sqrt(1+m-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+s*c-r*h,this._y=s*p+o*h+r*a-i*c,this._z=r*p+o*c+i*h-s*a,this._w=o*p-i*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const h=1-a*a;if(h<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(h),p=Math.atan2(c,a),m=Math.sin((1-e)*p)/c,u=Math.sin(e*p)/c;return this._w=o*m+this._w*u,this._x=i*m+this._x*u,this._y=s*m+this._y*u,this._z=r*m+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(t=0,e=0,i=0){nt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*i),p=2*(a*e-r*s),m=2*(r*i-o*e);return this.x=e+h*c+o*m-a*p,this.y=i+h*p+a*c-r*m,this.z=s+h*m+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const El=new nt,Ad=new wr;class jt{constructor(t,e,i,s,r,o,a,h,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c)}set(t,e,i,s,r,o,a,h,c){const p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=h,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],h=i[6],c=i[1],p=i[4],m=i[7],u=i[2],d=i[5],g=i[8],x=s[0],f=s[3],l=s[6],S=s[1],_=s[4],M=s[7],y=s[2],v=s[5],T=s[8];return r[0]=o*x+a*S+h*y,r[3]=o*f+a*_+h*v,r[6]=o*l+a*M+h*T,r[1]=c*x+p*S+m*y,r[4]=c*f+p*_+m*v,r[7]=c*l+p*M+m*T,r[2]=u*x+d*S+g*y,r[5]=u*f+d*_+g*v,r[8]=u*l+d*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*r*p+i*a*h+s*r*c-s*o*h}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],m=p*o-a*c,u=a*h-p*r,d=c*r-o*h,g=e*m+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=m*x,t[1]=(s*c-p*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(p*e-s*h)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*h-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const h=Math.cos(r),c=Math.sin(r);return this.set(i*h,i*c,-i*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wl.makeScale(t,e)),this}rotate(t){return this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const wl=new jt;function Ap(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h1(){const n=Jc("canvas");return n.style.display="block",n}const Rd={};function Na(n){n in Rd||(Rd[n]=!0,console.warn(n))}function u1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Cd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d1(){const n={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ws?jc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Na("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Na("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Do]:{primaries:t,whitePoint:i,transfer:jc,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}const ae=d1();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zr;class f1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zr===void 0&&(zr=Jc("canvas")),zr.width=t.width,zr.height=t.height;const s=zr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=zr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jc("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let p1=0;class Iu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tl(s[o].image)):r.push(Tl(s[o]))}else r=Tl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Tl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?f1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let m1=0;const Al=new nt;class je extends Ar{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,i=_r,s=_r,r=fi,o=xr,a=pi,h=ki,c=je.DEFAULT_ANISOTROPY,p=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=es(),this.name="",this.source=new Iu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dh:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case Lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dh:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case Lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=_p;je.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const h=t.elements,c=h[0],p=h[4],m=h[8],u=h[1],d=h[5],g=h[9],x=h[2],f=h[6],l=h[10];if(Math.abs(p-u)<.01&&Math.abs(m-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(p+u)<.1&&Math.abs(m+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+d+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(d+1)/2,y=(l+1)/2,v=(p+u)/4,T=(m+x)/4,C=(g+f)/4;return _>M&&_>y?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=v/i,r=T/i):M>y?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=v/s,r=C/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=T/r,s=C/r),this.set(i,s,r,e),this}let S=Math.sqrt((f-g)*(f-g)+(m-x)*(m-x)+(u-p)*(u-p));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(m-x)/S,this.z=(u-p)/S,this.w=Math.acos((c+d+l-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class g1 extends Ar{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Iu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tr extends g1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rp extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _1 extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),Ka.subVectors(this.max,Vo),Br.subVectors(t.a,Vo),Hr.subVectors(t.b,Vo),Vr.subVectors(t.c,Vo),os.subVectors(Hr,Br),as.subVectors(Vr,Hr),Vs.subVectors(Br,Vr);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Vs.z,Vs.y,os.z,0,-os.x,as.z,0,-as.x,Vs.z,0,-Vs.x,-os.y,os.x,0,-as.y,as.x,0,-Vs.y,Vs.x,0];return!Rl(e,Br,Hr,Vr,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,Br,Hr,Vr,Ka))?!1:(Ja.crossVectors(os,as),e=[Ja.x,Ja.y,Ja.z],Rl(e,Br,Hr,Vr,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Kn=new nt,Za=new zs,Br=new nt,Hr=new nt,Vr=new nt,os=new nt,as=new nt,Vs=new nt,Vo=new nt,Ka=new nt,Ja=new nt,Gs=new nt;function Rl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);const a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),h=t.dot(Gs),c=e.dot(Gs),p=i.dot(Gs);if(Math.max(-Math.max(h,c,p),Math.min(h,c,p))>a)return!1}return!0}const x1=new zs,Go=new nt,Cl=new nt;class ko{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):x1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);const e=Go.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(Cl)),this.expandByPoint(Go.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Hi=new nt,Pl=new nt,Qa=new nt,cs=new nt,Dl=new nt,tc=new nt,Ll=new nt;class Uu{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Pl.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(Pl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=cs.dot(this.direction),h=-cs.dot(Qa),c=cs.lengthSq(),p=Math.abs(1-o*o);let m,u,d,g;if(p>0)if(m=o*h-a,u=o*a-h,g=r*p,m>=0)if(u>=-g)if(u<=g){const x=1/p;m*=x,u*=x,d=m*(m+o*u+2*a)+u*(o*m+u+2*h)+c}else u=r,m=Math.max(0,-(o*u+a)),d=-m*m+u*(u+2*h)+c;else u=-r,m=Math.max(0,-(o*u+a)),d=-m*m+u*(u+2*h)+c;else u<=-g?(m=Math.max(0,-(-o*r+a)),u=m>0?-r:Math.min(Math.max(-r,-h),r),d=-m*m+u*(u+2*h)+c):u<=g?(m=0,u=Math.min(Math.max(-r,-h),r),d=u*(u+2*h)+c):(m=Math.max(0,-(o*r+a)),u=m>0?r:Math.min(Math.max(-r,-h),r),d=-m*m+u*(u+2*h)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+a)),d=-m*m+u*(u+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Pl).addScaledVector(Qa,u),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);const i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,h;const c=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),p>=0?(r=(t.min.y-u.y)*p,o=(t.max.y-u.y)*p):(r=(t.max.y-u.y)*p,o=(t.min.y-u.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-u.z)*m,h=(t.max.z-u.z)*m):(a=(t.max.z-u.z)*m,h=(t.min.z-u.z)*m),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,s,r){Dl.subVectors(e,t),tc.subVectors(i,t),Ll.crossVectors(Dl,tc);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,t);const h=a*this.direction.dot(tc.crossVectors(cs,tc));if(h<0)return null;const c=a*this.direction.dot(Dl.cross(cs));if(c<0||h+c>o)return null;const p=-a*cs.dot(Ll);return p<0?null:this.at(p/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,i,s,r,o,a,h,c,p,m,u,d,g,x,f){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,h,c,p,m,u,d,g,x,f)}set(t,e,i,s,r,o,a,h,c,p,m,u,d,g,x,f){const l=this.elements;return l[0]=t,l[4]=e,l[8]=i,l[12]=s,l[1]=r,l[5]=o,l[9]=a,l[13]=h,l[2]=c,l[6]=p,l[10]=m,l[14]=u,l[3]=d,l[7]=g,l[11]=x,l[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),c=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){const u=o*p,d=o*m,g=a*p,x=a*m;e[0]=h*p,e[4]=-h*m,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*h,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*h}else if(t.order==="YXZ"){const u=h*p,d=h*m,g=c*p,x=c*m;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*m,e[5]=o*p,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*h}else if(t.order==="ZXY"){const u=h*p,d=h*m,g=c*p,x=c*m;e[0]=u-x*a,e[4]=-o*m,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*p,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){const u=o*p,d=o*m,g=a*p,x=a*m;e[0]=h*p,e[4]=g*c-d,e[8]=u*c+x,e[1]=h*m,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){const u=o*h,d=o*c,g=a*h,x=a*c;e[0]=h*p,e[4]=x-u*m,e[8]=g*m+d,e[1]=m,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=d*m+g,e[10]=u-x*m}else if(t.order==="XZY"){const u=o*h,d=o*c,g=a*h,x=a*c;e[0]=h*p,e[4]=-m,e[8]=c*p,e[1]=u*m+x,e[5]=o*p,e[9]=d*m-g,e[2]=g*m-d,e[6]=a*p,e[10]=x*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M1,t,v1)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ls.crossVectors(i,Pn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ls.crossVectors(i,Pn)),ls.normalize(),ec.crossVectors(Pn,ls),s[0]=ls.x,s[4]=ec.x,s[8]=Pn.x,s[1]=ls.y,s[5]=ec.y,s[9]=Pn.y,s[2]=ls.z,s[6]=ec.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],h=i[8],c=i[12],p=i[1],m=i[5],u=i[9],d=i[13],g=i[2],x=i[6],f=i[10],l=i[14],S=i[3],_=i[7],M=i[11],y=i[15],v=s[0],T=s[4],C=s[8],A=s[12],E=s[1],b=s[5],R=s[9],I=s[13],U=s[2],P=s[6],O=s[10],B=s[14],N=s[3],V=s[7],j=s[11],Q=s[15];return r[0]=o*v+a*E+h*U+c*N,r[4]=o*T+a*b+h*P+c*V,r[8]=o*C+a*R+h*O+c*j,r[12]=o*A+a*I+h*B+c*Q,r[1]=p*v+m*E+u*U+d*N,r[5]=p*T+m*b+u*P+d*V,r[9]=p*C+m*R+u*O+d*j,r[13]=p*A+m*I+u*B+d*Q,r[2]=g*v+x*E+f*U+l*N,r[6]=g*T+x*b+f*P+l*V,r[10]=g*C+x*R+f*O+l*j,r[14]=g*A+x*I+f*B+l*Q,r[3]=S*v+_*E+M*U+y*N,r[7]=S*T+_*b+M*P+y*V,r[11]=S*C+_*R+M*O+y*j,r[15]=S*A+_*I+M*B+y*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],p=t[2],m=t[6],u=t[10],d=t[14],g=t[3],x=t[7],f=t[11],l=t[15];return g*(+r*h*m-s*c*m-r*a*u+i*c*u+s*a*d-i*h*d)+x*(+e*h*d-e*c*u+r*o*u-s*o*d+s*c*p-r*h*p)+f*(+e*c*m-e*a*d-r*o*m+i*o*d+r*a*p-i*c*p)+l*(-s*a*p-e*h*m+e*a*u+s*o*m-i*o*u+i*h*p)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],p=t[8],m=t[9],u=t[10],d=t[11],g=t[12],x=t[13],f=t[14],l=t[15],S=m*f*c-x*u*c+x*h*d-a*f*d-m*h*l+a*u*l,_=g*u*c-p*f*c-g*h*d+o*f*d+p*h*l-o*u*l,M=p*x*c-g*m*c+g*a*d-o*x*d-p*a*l+o*m*l,y=g*m*h-p*x*h-g*a*u+o*x*u+p*a*f-o*m*f,v=e*S+i*_+s*M+r*y;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/v;return t[0]=S*T,t[1]=(x*u*r-m*f*r-x*s*d+i*f*d+m*s*l-i*u*l)*T,t[2]=(a*f*r-x*h*r+x*s*c-i*f*c-a*s*l+i*h*l)*T,t[3]=(m*h*r-a*u*r-m*s*c+i*u*c+a*s*d-i*h*d)*T,t[4]=_*T,t[5]=(p*f*r-g*u*r+g*s*d-e*f*d-p*s*l+e*u*l)*T,t[6]=(g*h*r-o*f*r-g*s*c+e*f*c+o*s*l-e*h*l)*T,t[7]=(o*u*r-p*h*r+p*s*c-e*u*c-o*s*d+e*h*d)*T,t[8]=M*T,t[9]=(g*m*r-p*x*r-g*i*d+e*x*d+p*i*l-e*m*l)*T,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*l+e*a*l)*T,t[11]=(p*a*r-o*m*r-p*i*c+e*m*c+o*i*d-e*a*d)*T,t[12]=y*T,t[13]=(p*x*s-g*m*s+g*i*u-e*x*u-p*i*f+e*m*f)*T,t[14]=(g*a*s-o*x*s-g*i*h+e*x*h+o*i*f-e*a*f)*T,t[15]=(o*m*s-p*a*s+p*i*h-e*m*h-o*i*u+e*a*u)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,h=t.z,c=r*o,p=r*a;return this.set(c*o+i,c*a-s*h,c*h+s*a,0,c*a+s*h,p*a+i,p*h-s*o,0,c*h-s*a,p*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,p=o+o,m=a+a,u=r*c,d=r*p,g=r*m,x=o*p,f=o*m,l=a*m,S=h*c,_=h*p,M=h*m,y=i.x,v=i.y,T=i.z;return s[0]=(1-(x+l))*y,s[1]=(d+M)*y,s[2]=(g-_)*y,s[3]=0,s[4]=(d-M)*v,s[5]=(1-(u+l))*v,s[6]=(f+S)*v,s[7]=0,s[8]=(g+_)*T,s[9]=(f-S)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Gr.set(s[0],s[1],s[2]).length();const o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);const c=1/r,p=1/o,m=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=p,Jn.elements[5]*=p,Jn.elements[6]*=p,Jn.elements[8]*=m,Jn.elements[9]*=m,Jn.elements[10]*=m,e.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ni,h=!1){const c=this.elements,p=2*r/(e-t),m=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let g,x;if(h)g=r/(o-r),x=o*r/(o-r);else if(a===Ni)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Kc)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ni,h=!1){const c=this.elements,p=2/(e-t),m=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,x;if(h)g=1/(o-r),x=o/(o-r);else if(a===Ni)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Kc)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Gr=new nt,Jn=new xe,M1=new nt(0,0,0),v1=new nt(1,1,1),ls=new nt,ec=new nt,Pn=new nt,Dd=new xe,Ld=new wr;class Fi{constructor(t=0,e=0,i=0,s=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],p=s[9],m=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Cp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let y1=0;const Id=new nt,Wr=new wr,Vi=new xe,nc=new nt,Wo=new nt,b1=new nt,S1=new wr,Ud=new nt(1,0,0),Nd=new nt(0,1,0),kd=new nt(0,0,1),Fd={type:"added"},E1={type:"removed"},Xr={type:"childadded",child:null},Il={type:"childremoved",child:null};class Fe extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new nt,e=new Fi,i=new wr,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new jt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?nc.copy(t):nc.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Wo,nc,this.up):Vi.lookAt(nc,Wo,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Vi),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E1),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,t,b1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,S1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const h=a.shapes;if(Array.isArray(h))for(let c=0,p=h.length;c<p;c++){const m=h[c];r(t.shapes,m)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){const a=o(t.geometries),h=o(t.materials),c=o(t.textures),p=o(t.images),m=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const h=[];for(const c in a){const p=a[c];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new nt(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new nt,Gi=new nt,Ul=new nt,Wi=new nt,$r=new nt,qr=new nt,Od=new nt,Nl=new nt,kl=new nt,Fl=new nt,Ol=new ke,zl=new ke,Bl=new ke;class $n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Gi.subVectors(i,e),Ul.subVectors(t,e);const o=Qn.dot(Qn),a=Qn.dot(Gi),h=Qn.dot(Ul),c=Gi.dot(Gi),p=Gi.dot(Ul),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;const u=1/m,d=(c*h-a*p)*u,g=(o*p-a*h)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,s,r,o,a,h){return this.getBarycoord(t,e,i,s,Wi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Wi.x),h.addScaledVector(o,Wi.y),h.addScaledVector(a,Wi.z),h)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ol.setScalar(0),zl.setScalar(0),Bl.setScalar(0),Ol.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,i),Bl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ol,r.x),o.addScaledVector(zl,r.y),o.addScaledVector(Bl,r.z),o}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Gi.subVectors(t,e),Qn.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),Qn.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return $n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;$r.subVectors(s,i),qr.subVectors(r,i),Nl.subVectors(t,i);const h=$r.dot(Nl),c=qr.dot(Nl);if(h<=0&&c<=0)return e.copy(i);kl.subVectors(t,s);const p=$r.dot(kl),m=qr.dot(kl);if(p>=0&&m<=p)return e.copy(s);const u=h*m-p*c;if(u<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector($r,o);Fl.subVectors(t,r);const d=$r.dot(Fl),g=qr.dot(Fl);if(g>=0&&d<=g)return e.copy(r);const x=d*c-h*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(qr,a);const f=p*g-d*m;if(f<=0&&m-p>=0&&d-g>=0)return Od.subVectors(r,s),a=(m-p)/(m-p+(d-g)),e.copy(s).addScaledVector(Od,a);const l=1/(f+x+u);return o=x*l,a=u*l,e.copy(i).addScaledVector($r,o).addScaledVector(qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Lu(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hl(o,r,t+1/3),this.g=Hl(o,r,t),this.b=Hl(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const i=Pp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ae.workingToColorSpace(rn.copy(this),t),Math.round(te(rn.r*255,0,255))*65536+Math.round(te(rn.g*255,0,255))*256+Math.round(te(rn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(rn.copy(this),e);const i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let h,c;const p=(a+o)/2;if(a===o)h=0,c=0;else{const m=o-a;switch(c=p<=.5?m/(o+a):m/(2-o-a),o){case i:h=(s-r)/m+(s<r?6:0);break;case s:h=(r-i)/m+2;break;case r:h=(i-s)/m+4;break}h/=6}return t.h=h,t.s=c,t.l=p,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=_n){ae.workingToColorSpace(rn.copy(this),t);const e=rn.r,i=rn.g,s=rn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(ic);const i=_a(hs.h,ic.h,e),s=_a(hs.s,ic.s,e),r=_a(hs.l,ic.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Xt;Xt.NAMES=Pp;let w1=0;class Rr extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=es(),this.name="",this.type="Material",this.blending=vr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(i.blending=this.blending),this.side!==Ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vh&&(i.blendSrc=this.blendSrc),this.blendDst!==yh&&(i.blendDst=this.blendDst),this.blendEquation!==ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ed&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const h=r[a];delete h.metadata,o.push(h)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Cr extends Rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new nt,sc=new Gt;let T1=0;class hn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=au,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sc.fromBufferAttribute(this,e),sc.applyMatrix3(t),this.setXY(e,sc.x,sc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==au&&(t.usage=this.usage),t}}class Dp extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Lp extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class nn extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let A1=0;const Hn=new xe,Vl=new Fe,Yr=new nt,Dn=new zs,Xo=new zs,Je=new nt;class vn extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?Lp:Dp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nn(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ko);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Dn.min,Xo.min),Dn.expandByPoint(Je),Je.addVectors(Dn.max,Xo.max),Dn.expandByPoint(Je)):(Dn.expandByPoint(Xo.min),Dn.expandByPoint(Xo.max))}Dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],h=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Je.fromBufferAttribute(a,c),h&&(Yr.fromBufferAttribute(t,c),Je.add(Yr)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],h=[];for(let C=0;C<i.count;C++)a[C]=new nt,h[C]=new nt;const c=new nt,p=new nt,m=new nt,u=new Gt,d=new Gt,g=new Gt,x=new nt,f=new nt;function l(C,A,E){c.fromBufferAttribute(i,C),p.fromBufferAttribute(i,A),m.fromBufferAttribute(i,E),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,E),p.sub(c),m.sub(c),d.sub(u),g.sub(u);const b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(x.copy(p).multiplyScalar(g.y).addScaledVector(m,-d.y).multiplyScalar(b),f.copy(m).multiplyScalar(d.x).addScaledVector(p,-g.x).multiplyScalar(b),a[C].add(x),a[A].add(x),a[E].add(x),h[C].add(f),h[A].add(f),h[E].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,A=S.length;C<A;++C){const E=S[C],b=E.start,R=E.count;for(let I=b,U=b+R;I<U;I+=3)l(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new nt,M=new nt,y=new nt,v=new nt;function T(C){y.fromBufferAttribute(s,C),v.copy(y);const A=a[C];_.copy(A),_.sub(y.multiplyScalar(y.dot(A))).normalize(),M.crossVectors(v,A);const b=M.dot(h[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,b)}for(let C=0,A=S.length;C<A;++C){const E=S[C],b=E.start,R=E.count;for(let I=b,U=b+R;I<U;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new nt,r=new nt,o=new nt,a=new nt,h=new nt,c=new nt,p=new nt,m=new nt;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),a.fromBufferAttribute(i,g),h.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),a.add(p),h.add(p),c.add(p),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,h.x,h.y,h.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),i.setXYZ(u+0,p.x,p.y,p.z),i.setXYZ(u+1,p.x,p.y,p.z),i.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,h){const c=a.array,p=a.itemSize,m=a.normalized,u=new c.constructor(h.length*p);let d=0,g=0;for(let x=0,f=h.length;x<f;x++){a.isInterleavedBufferAttribute?d=h[x]*a.data.stride+a.offset:d=h[x]*p;for(let l=0;l<p;l++)u[g++]=c[d++]}return new hn(u,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new vn,i=this.index.array,s=this.attributes;for(const a in s){const h=s[a],c=t(h,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const h=[],c=r[a];for(let p=0,m=c.length;p<m;p++){const u=c[p],d=t(u,i);h.push(d)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,h=o.length;a<h;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const h in i){const c=i[h];t.data.attributes[h]=c.toJSON(t.data)}const s={};let r=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],p=[];for(let m=0,u=c.length;m<u;m++){const d=c[m];p.push(d.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const p=s[c];this.setAttribute(c,p.clone(e))}const r=t.morphAttributes;for(const c in r){const p=[],m=r[c];for(let u=0,d=m.length;u<d;u++)p.push(m[u].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,p=o.length;c<p;c++){const m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zd=new xe,Ws=new Uu,rc=new ko,Bd=new nt,oc=new nt,ac=new nt,cc=new nt,Gl=new nt,lc=new nt,Hd=new nt,hc=new nt;class Ge extends Fe{constructor(t=new vn,e=new Cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){lc.set(0,0,0);for(let h=0,c=r.length;h<c;h++){const p=a[h],m=r[h];p!==0&&(Gl.fromBufferAttribute(m,t),o?lc.addScaledVector(Gl,p):lc.addScaledVector(Gl.sub(e),p))}e.add(lc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(rc.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(rc,Bd)===null||Ws.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const f=u[g],l=o[f.materialIndex],S=Math.max(f.start,d.start),_=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let M=S,y=_;M<y;M+=3){const v=a.getX(M),T=a.getX(M+1),C=a.getX(M+2);s=uc(this,l,t,i,c,p,m,v,T,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let f=g,l=x;f<l;f+=3){const S=a.getX(f),_=a.getX(f+1),M=a.getX(f+2);s=uc(this,o,t,i,c,p,m,S,_,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const f=u[g],l=o[f.materialIndex],S=Math.max(f.start,d.start),_=Math.min(h.count,Math.min(f.start+f.count,d.start+d.count));for(let M=S,y=_;M<y;M+=3){const v=M,T=M+1,C=M+2;s=uc(this,l,t,i,c,p,m,v,T,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(h.count,d.start+d.count);for(let f=g,l=x;f<l;f+=3){const S=f,_=f+1,M=f+2;s=uc(this,o,t,i,c,p,m,S,_,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function R1(n,t,e,i,s,r,o,a){let h;if(t.side===An?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,t.side===Ns,a),h===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(hc);return c<e.near||c>e.far?null:{distance:c,point:hc.clone(),object:n}}function uc(n,t,e,i,s,r,o,a,h,c){n.getVertexPosition(a,oc),n.getVertexPosition(h,ac),n.getVertexPosition(c,cc);const p=R1(n,t,e,i,oc,ac,cc,Hd);if(p){const m=new nt;$n.getBarycoord(Hd,oc,ac,cc,m),s&&(p.uv=$n.getInterpolatedAttribute(s,a,h,c,m,new Gt)),r&&(p.uv1=$n.getInterpolatedAttribute(r,a,h,c,m,new Gt)),o&&(p.normal=$n.getInterpolatedAttribute(o,a,h,c,m,new nt),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const u={a,b:h,c,normal:new nt,materialIndex:0};$n.getNormal(oc,ac,cc,u.normal),p.face=u,p.barycoord=m}return p}class Pr extends vn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const h=[],c=[],p=[],m=[];let u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(p,3)),this.setAttribute("uv",new nn(m,2));function g(x,f,l,S,_,M,y,v,T,C,A){const E=M/T,b=y/C,R=M/2,I=y/2,U=v/2,P=T+1,O=C+1;let B=0,N=0;const V=new nt;for(let j=0;j<O;j++){const Q=j*b-I;for(let Y=0;Y<P;Y++){const K=Y*E-R;V[x]=K*S,V[f]=Q*_,V[l]=U,c.push(V.x,V.y,V.z),V[x]=0,V[f]=0,V[l]=v>0?1:-1,p.push(V.x,V.y,V.z),m.push(Y/T),m.push(1-j/C),B+=1}}for(let j=0;j<C;j++)for(let Q=0;Q<T;Q++){const Y=u+Q+P*j,K=u+Q+P*(j+1),ut=u+(Q+1)+P*(j+1),ht=u+(Q+1)+P*j;h.push(Y,K,ht),h.push(K,ut,ht),N+=6}a.addGroup(d,N,A),d+=N,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){const t={};for(let e=0;e<n.length;e++){const i=Lo(n[e]);for(const s in i)t[s]=i[s]}return t}function C1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ip(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const P1={clone:Lo,merge:pn};var D1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ks extends Rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lo(t.uniforms),this.uniformsGroups=C1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Up extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new nt,Vd=new Gt,Gd=new Gt;class Xn extends Up{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Gd),e.subVectors(Gd,Vd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ga*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*i/c,s*=o.width/h,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const jr=-90,Zr=1;class I1 extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xn(jr,Zr,t,e);s.layers=this.layers,this.add(s);const r=new Xn(jr,Zr,t,e);r.layers=this.layers,this.add(r);const o=new Xn(jr,Zr,t,e);o.layers=this.layers,this.add(o);const a=new Xn(jr,Zr,t,e);a.layers=this.layers,this.add(a);const h=new Xn(jr,Zr,t,e);h.layers=this.layers,this.add(h);const c=new Xn(jr,Zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,h]=e;for(const c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Kc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,h,c,p]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,h),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,p),t.setRenderTarget(m,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Np extends je{constructor(t=[],e=Co,i,s,r,o,a,h,c,p){super(t,e,i,s,r,o,a,h,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class U1 extends Tr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Np(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new ks({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ds});r.uniforms.tEquirect.value=e;const o=new Ge(s,r),a=e.minFilter;return e.minFilter===xr&&(e.minFilter=fi),new I1(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class mi extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N1={type:"move"};class Wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,i),l=this._getHandJoint(c,x);f!==null&&(l.matrix.fromArray(f.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=f.radius),l.visible=f!==null}const p=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=p.position.distanceTo(m.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new mi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Qc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new Qc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class k1 extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class F1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new nt;class tl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class kp extends Rr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Kr;const $o=new nt,Jr=new nt,Qr=new nt,to=new Gt,qo=new Gt,Fp=new xe,dc=new nt,Yo=new nt,fc=new nt,Wd=new Gt,Xl=new Gt,Xd=new Gt;class cu extends Fe{constructor(t=new kp){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new vn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new F1(e,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new tl(i,3,0,!1)),Kr.setAttribute("uv",new tl(i,2,3,!1))}this.geometry=Kr,this.material=t,this.center=new Gt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),Fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Qr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;pc(dc.set(-.5,-.5,0),Qr,o,Jr,s,r),pc(Yo.set(.5,-.5,0),Qr,o,Jr,s,r),pc(fc.set(.5,.5,0),Qr,o,Jr,s,r),Wd.set(0,0),Xl.set(1,0),Xd.set(1,1);let a=t.ray.intersectTriangle(dc,Yo,fc,!1,$o);if(a===null&&(pc(Yo.set(-.5,.5,0),Qr,o,Jr,s,r),Xl.set(0,1),a=t.ray.intersectTriangle(dc,fc,Yo,!1,$o),a===null))return;const h=t.ray.origin.distanceTo($o);h<t.near||h>t.far||e.push({distance:h,point:$o.clone(),uv:$n.getInterpolation($o,dc,Yo,fc,Wd,Xl,Xd,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pc(n,t,e,i,s,r){to.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(qo.x=r*to.x-s*to.y,qo.y=s*to.x+r*to.y):qo.copy(to),n.copy(t),n.x+=qo.x,n.y+=qo.y,n.applyMatrix4(Fp)}class Nu extends je{constructor(t=null,e=1,i=1,s,r,o,a,h,c=Mn,p=Mn,m,u){super(null,o,a,h,c,p,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $d extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const eo=new xe,qd=new xe,mc=[],Yd=new zs,O1=new xe,jo=new Ge,Zo=new ko;class el extends Ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $d(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,O1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),Yd.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(Yd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ko),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),Zo.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),t.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),qd.multiplyMatrices(i,eo),jo.matrixWorld=qd,jo.raycast(t,mc);for(let o=0,a=mc.length;o<a;o++){const h=mc[o];h.instanceId=r,h.object=this,e.push(h)}mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $d(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nu(new Float32Array(s*this.count),s,this.count,Ru,Ui));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,h=s*t;r[h]=a,r.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $l=new nt,z1=new nt,B1=new jt;class vs{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=$l.subVectors(i,e).cross(z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta($l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||B1.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new ko,H1=new Gt(.5,.5),gc=new nt;class ku{constructor(t=new vs,e=new vs,i=new vs,s=new vs,r=new vs,o=new vs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],p=r[4],m=r[5],u=r[6],d=r[7],g=r[8],x=r[9],f=r[10],l=r[11],S=r[12],_=r[13],M=r[14],y=r[15];if(s[0].setComponents(c-o,d-p,l-g,y-S).normalize(),s[1].setComponents(c+o,d+p,l+g,y+S).normalize(),s[2].setComponents(c+a,d+m,l+x,y+_).normalize(),s[3].setComponents(c-a,d-m,l-x,y-_).normalize(),i)s[4].setComponents(h,u,f,M).normalize(),s[5].setComponents(c-h,d-u,l-f,y-M).normalize();else if(s[4].setComponents(c-h,d-u,l-f,y-M).normalize(),e===Ni)s[5].setComponents(c+h,d+u,l+f,y+M).normalize();else if(e===Kc)s[5].setComponents(h,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);const e=H1.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Op extends Rr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const jd=new xe,lu=new Uu,_c=new ko,xc=new nt;class zp extends Fe{constructor(t=new vn,e=new Op){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;jd.copy(s).invert(),lu.copy(t.ray).applyMatrix4(jd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,c=i.index,m=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,x=d;g<x;g++){const f=c.getX(g);xc.fromBufferAttribute(m,f),Zd(xc,f,h,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let g=u,x=d;g<x;g++)xc.fromBufferAttribute(m,g),Zd(xc,g,h,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zd(n,t,e,i,s,r,o){const a=lu.distanceSqToPoint(n);if(a<e){const h=new nt;lu.closestPointToPoint(n,h),h.applyMatrix4(i);const c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class V1 extends je{constructor(t,e,i,s,r,o,a,h,c){super(t,e,i,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bp extends je{constructor(t,e,i=Er,s,r,o,a=Mn,h=Mn,c,p=La,m=1){if(p!==La&&p!==Ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:m};super(u,s,r,o,a,h,p,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Iu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Hp extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pl extends vn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],h=[],c=new nt,p=new Gt;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let m=0,u=3;m<=e;m++,u+=3){const d=i+m/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),p.x=(o[u]/t+1)/2,p.y=(o[u+1]/t+1)/2,h.push(p.x,p.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(a,3)),this.setAttribute("uv",new nn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ha extends vn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),h=Math.floor(s),c=a+1,p=h+1,m=t/a,u=e/h,d=[],g=[],x=[],f=[];for(let l=0;l<p;l++){const S=l*u-o;for(let _=0;_<c;_++){const M=_*m-r;g.push(M,-S,0),x.push(0,0,1),f.push(_/a),f.push(1-l/h)}}for(let l=0;l<h;l++)for(let S=0;S<a;S++){const _=S+c*l,M=S+c*(l+1),y=S+1+c*(l+1),v=S+1+c*l;d.push(_,M,v),d.push(M,y,v)}this.setIndex(d),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fu extends vn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],h=[],c=[],p=[];let m=t;const u=(e-t)/s,d=new nt,g=new Gt;for(let x=0;x<=s;x++){for(let f=0;f<=i;f++){const l=r+f/i*o;d.x=m*Math.cos(l),d.y=m*Math.sin(l),h.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,p.push(g.x,g.y)}m+=u}for(let x=0;x<s;x++){const f=x*(i+1);for(let l=0;l<i;l++){const S=l+f,_=S,M=S+i+1,y=S+i+2,v=S+1;a.push(_,M,v),a.push(M,y,v)}}this.setIndex(a),this.setAttribute("position",new nn(h,3)),this.setAttribute("normal",new nn(c,3)),this.setAttribute("uv",new nn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class hu extends Rr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wp,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class G1 extends Rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class W1 extends Rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Vp extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X1 extends Vp{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ql=new xe,Kd=new nt,Jd=new nt;class $1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ku,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Gp extends Up{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,h=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class q1 extends $1{constructor(){super(new Gp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qd extends Vp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new q1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Y1 extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class tf{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class j1 extends Ar{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ef(n,t,e,i){const s=Z1(i);switch(e){case bp:return n*t;case Ru:return n*t/s.components*s.byteLength;case Cu:return n*t/s.components*s.byteLength;case Ep:return n*t*2/s.components*s.byteLength;case Pu:return n*t*2/s.components*s.byteLength;case Sp:return n*t*3/s.components*s.byteLength;case pi:return n*t*4/s.components*s.byteLength;case Du:return n*t*4/s.components*s.byteLength;case Fc:case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uh:case kh:return Math.max(n,16)*Math.max(t,8)/4;case Ih:case Nh:return Math.max(n,8)*Math.max(t,8)/2;case Fh:case Oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case tu:case eu:case nu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case iu:case su:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ru:case ou:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z1(n){switch(n){case ki:case xp:return{byteLength:1,components:1};case Pa:case Mp:case Ba:return{byteLength:2,components:1};case Tu:case Au:return{byteLength:2,components:4};case Er:case wu:case Ui:return{byteLength:4,components:1};case vp:case yp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bu);function Wp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function K1(n){const t=new WeakMap;function e(a,h){const c=a.array,p=a.usage,m=c.byteLength,u=n.createBuffer();n.bindBuffer(h,u),n.bufferData(h,c,p),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,h,c){const p=h.array,m=h.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,p);else{m.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<m.length;d++){const g=m[u],x=m[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,m[u]=x)}m.length=u+1;for(let d=0,g=m.length;d<g;d++){const x=m[d];n.bufferSubData(c,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const h=t.get(a);h&&(n.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,h),c.version=a.version}}return{get:s,remove:r,update:o}}var J1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q1=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,Zg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`#ifdef USE_MORPHTARGETS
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
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v_=`#ifdef USE_NORMALMAP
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
#endif`,y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,r2=`#define DISTANCE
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
}`,o2=`#define DISTANCE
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
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,d2=`uniform vec3 diffuse;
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
}`,f2=`#define LAMBERT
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define MATCAP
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
}`,g2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,x2=`#define NORMAL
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
}`,M2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,y2=`#define STANDARD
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
}`,b2=`#define STANDARD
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
}`,S2=`#define TOON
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
}`,E2=`#define TOON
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
}`,w2=`uniform float size;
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
}`,T2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,R2=`uniform vec3 color;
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
}`,C2=`uniform float rotation;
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
}`,P2=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:J1,alphahash_pars_fragment:Q1,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:cg,beginnormal_vertex:lg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:_g,color_pars_fragment:xg,color_pars_vertex:Mg,color_vertex:vg,common:yg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Eg,displacementmap_vertex:wg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Lg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Wg,envmap_vertex:Ug,fog_vertex:Ng,fog_pars_vertex:kg,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Bg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Gg,lights_toon_fragment:Xg,lights_toon_pars_fragment:$g,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:jg,lights_physical_pars_fragment:Zg,lights_fragment_begin:Kg,lights_fragment_maps:Jg,lights_fragment_end:Qg,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:i_,map_fragment:s_,map_pars_fragment:r_,map_particle_fragment:o_,map_particle_pars_fragment:a_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:l_,morphinstance_vertex:h_,morphcolor_vertex:u_,morphnormal_vertex:d_,morphtarget_pars_vertex:f_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:g_,normal_pars_fragment:__,normal_pars_vertex:x_,normal_vertex:M_,normalmap_pars_fragment:v_,clearcoat_normal_fragment_begin:y_,clearcoat_normal_fragment_maps:b_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:E_,opaque_fragment:w_,packing:T_,premultiplied_alpha_fragment:A_,project_vertex:R_,dithering_fragment:C_,dithering_pars_fragment:P_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:U_,shadowmap_vertex:N_,shadowmask_pars_fragment:k_,skinbase_vertex:F_,skinning_pars_vertex:O_,skinning_vertex:z_,skinnormal_vertex:B_,specularmap_fragment:H_,specularmap_pars_fragment:V_,tonemapping_fragment:G_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:$_,uv_pars_fragment:q_,uv_pars_vertex:Y_,uv_vertex:j_,worldpos_vertex:Z_,background_vert:K_,background_frag:J_,backgroundCube_vert:Q_,backgroundCube_frag:t2,cube_vert:e2,cube_frag:n2,depth_vert:i2,depth_frag:s2,distanceRGBA_vert:r2,distanceRGBA_frag:o2,equirect_vert:a2,equirect_frag:c2,linedashed_vert:l2,linedashed_frag:h2,meshbasic_vert:u2,meshbasic_frag:d2,meshlambert_vert:f2,meshlambert_frag:p2,meshmatcap_vert:m2,meshmatcap_frag:g2,meshnormal_vert:_2,meshnormal_frag:x2,meshphong_vert:M2,meshphong_frag:v2,meshphysical_vert:y2,meshphysical_frag:b2,meshtoon_vert:S2,meshtoon_frag:E2,points_vert:w2,points_frag:T2,shadow_vert:A2,shadow_frag:R2,sprite_vert:C2,sprite_frag:P2},Tt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Di={basic:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:pn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:pn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:pn([Tt.points,Tt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:pn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:pn([Tt.common,Tt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:pn([Tt.sprite,Tt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:pn([Tt.common,Tt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:pn([Tt.lights,Tt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Di.physical={uniforms:pn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Mc={r:0,b:0,g:0},$s=new Fi,D2=new xe;function L2(n,t,e,i,s,r,o){const a=new Xt(0);let h=r===!0?0:1,c,p,m=null,u=0,d=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function x(_){let M=!1;const y=g(_);y===null?l(a,h):y&&y.isColor&&(l(y,1),M=!0);const v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(_,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===fl)?(p===void 0&&(p=new Ge(new Pr(1,1,1),new ks({name:"BackgroundCubeMaterial",uniforms:Lo(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(v,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),$s.copy(M.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),p.material.uniforms.envMap.value=y,p.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler($s)),p.material.toneMapped=ae.getTransfer(y.colorSpace)!==de,(m!==y||u!==y.version||d!==n.toneMapping)&&(p.material.needsUpdate=!0,m=y,u=y.version,d=n.toneMapping),p.layers.enableAll(),_.unshift(p,p.geometry,p.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ge(new Ha(2,2),new ks({name:"BackgroundMaterial",uniforms:Lo(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(y.colorSpace)!==de,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(m!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,m=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function l(_,M){_.getRGB(Mc,Ip(n)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,M,o)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),h=M,l(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,l(a,h)},render:x,addToRenderList:f,dispose:S}}function I2(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(E,b,R,I,U){let P=!1;const O=m(I,R,b);r!==O&&(r=O,c(r.object)),P=d(E,I,R,U),P&&g(E,I,R,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(E,b,R,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function h(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function p(E){return n.deleteVertexArray(E)}function m(E,b,R){const I=R.wireframe===!0;let U=i[E.id];U===void 0&&(U={},i[E.id]=U);let P=U[b.id];P===void 0&&(P={},U[b.id]=P);let O=P[I];return O===void 0&&(O=u(h()),P[I]=O),O}function u(E){const b=[],R=[],I=[];for(let U=0;U<e;U++)b[U]=0,R[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:R,attributeDivisors:I,object:E,attributes:{},index:null}}function d(E,b,R,I){const U=r.attributes,P=b.attributes;let O=0;const B=R.getAttributes();for(const N in B)if(B[N].location>=0){const j=U[N];let Q=P[N];if(Q===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),j===void 0||j.attribute!==Q||Q&&j.data!==Q.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(E,b,R,I){const U={},P=b.attributes;let O=0;const B=R.getAttributes();for(const N in B)if(B[N].location>=0){let j=P[N];j===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));const Q={};Q.attribute=j,j&&j.data&&(Q.data=j.data),U[N]=Q,O++}r.attributes=U,r.attributesNum=O,r.index=I}function x(){const E=r.newAttributes;for(let b=0,R=E.length;b<R;b++)E[b]=0}function f(E){l(E,0)}function l(E,b){const R=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;R[E]=1,I[E]===0&&(n.enableVertexAttribArray(E),I[E]=1),U[E]!==b&&(n.vertexAttribDivisor(E,b),U[E]=b)}function S(){const E=r.newAttributes,b=r.enabledAttributes;for(let R=0,I=b.length;R<I;R++)b[R]!==E[R]&&(n.disableVertexAttribArray(R),b[R]=0)}function _(E,b,R,I,U,P,O){O===!0?n.vertexAttribIPointer(E,b,R,U,P):n.vertexAttribPointer(E,b,R,I,U,P)}function M(E,b,R,I){x();const U=I.attributes,P=R.getAttributes(),O=b.defaultAttributeValues;for(const B in P){const N=P[B];if(N.location>=0){let V=U[B];if(V===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(V=E.instanceColor)),V!==void 0){const j=V.normalized,Q=V.itemSize,Y=t.get(V);if(Y===void 0)continue;const K=Y.buffer,ut=Y.type,ht=Y.bytesPerElement,q=ut===n.INT||ut===n.UNSIGNED_INT||V.gpuType===wu;if(V.isInterleavedBufferAttribute){const $=V.data,tt=$.stride,lt=V.offset;if($.isInstancedInterleavedBuffer){for(let it=0;it<N.locationSize;it++)l(N.location+it,$.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let it=0;it<N.locationSize;it++)f(N.location+it);n.bindBuffer(n.ARRAY_BUFFER,K);for(let it=0;it<N.locationSize;it++)_(N.location+it,Q/N.locationSize,ut,j,tt*ht,(lt+Q/N.locationSize*it)*ht,q)}else{if(V.isInstancedBufferAttribute){for(let $=0;$<N.locationSize;$++)l(N.location+$,V.meshPerAttribute);E.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let $=0;$<N.locationSize;$++)f(N.location+$);n.bindBuffer(n.ARRAY_BUFFER,K);for(let $=0;$<N.locationSize;$++)_(N.location+$,Q/N.locationSize,ut,j,Q*ht,Q/N.locationSize*$*ht,q)}}else if(O!==void 0){const j=O[B];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(N.location,j);break;case 3:n.vertexAttrib3fv(N.location,j);break;case 4:n.vertexAttrib4fv(N.location,j);break;default:n.vertexAttrib1fv(N.location,j)}}}}S()}function y(){C();for(const E in i){const b=i[E];for(const R in b){const I=b[R];for(const U in I)p(I[U].object),delete I[U];delete b[R]}delete i[E]}}function v(E){if(i[E.id]===void 0)return;const b=i[E.id];for(const R in b){const I=b[R];for(const U in I)p(I[U].object),delete I[U];delete b[R]}delete i[E.id]}function T(E){for(const b in i){const R=i[b];if(R[E.id]===void 0)continue;const I=R[E.id];for(const U in I)p(I[U].object),delete I[U];delete R[E.id]}}function C(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:f,disableUnusedAttributes:S}}function U2(n,t,e){let i;function s(c){i=c}function r(c,p){n.drawArrays(i,c,p),e.update(p,i,1)}function o(c,p,m){m!==0&&(n.drawArraysInstanced(i,c,p,m),e.update(p,i,m))}function a(c,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,m);let d=0;for(let g=0;g<m;g++)d+=p[g];e.update(d,i,1)}function h(c,p,m,u){if(m===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],p[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,p,0,u,0,m);let g=0;for(let x=0;x<m;x++)g+=p[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function N2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==pi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===Ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ki&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ui&&!C)}function h(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const p=h(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const m=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),l=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:l,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:y,maxSamples:v}}function k2(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new vs,a=new jt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const d=m.length!==0||u||i!==0||s;return s=u,i=m.length,d},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=p(m,u,0)},this.setState=function(m,u,d){const g=m.clippingPlanes,x=m.clipIntersection,f=m.clipShadows,l=n.get(m);if(!s||g===null||g.length===0||r&&!f)r?p(null):c();else{const S=r?0:i,_=S*4;let M=l.clippingState||null;h.value=M,M=p(g,u,_,d);for(let y=0;y!==_;++y)M[y]=e[y];l.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,u,d,g){const x=m!==null?m.length:0;let f=null;if(x!==0){if(f=h.value,g!==!0||f===null){const l=d+x*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<l)&&(f=new Float32Array(l));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(m[_]).applyMatrix4(S,a),o.normal.toArray(f,M),f[M+3]=o.constant}h.value=f,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function F2(n){let t=new WeakMap;function e(o,a){return a===Ch?o.mapping=Co:a===Ph&&(o.mapping=Po),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ch||a===Ph)if(t.has(o)){const h=t.get(o).texture;return e(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const c=new U1(h.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const mo=4,nf=[.125,.215,.35,.446,.526,.582],dr=20,Yl=new Gp,sf=new Xt;let jl=null,Zl=0,Kl=0,Jl=!1;const cr=(1+Math.sqrt(5))/2,no=1/cr,rf=[new nt(-cr,no,0),new nt(cr,no,0),new nt(-no,0,cr),new nt(no,0,cr),new nt(0,cr,-no),new nt(0,cr,no),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],O2=new nt;class of{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=O2}=r;jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,i,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jl,Zl,Kl),this._renderer.xr.enabled=Jl,t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Co||t.mapping===Po?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Ba,format:pi,colorSpace:Do,depthBuffer:!1},s=af(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z2(r)),this._blurMaterial=B2(r,t,e)}return s}_compileMaterial(t){const e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,i,s,r){const h=new Xn(90,1,e,i),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,d=m.toneMapping;m.getClearColor(sf),m.toneMapping=Ls,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));const x=new Cr({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),f=new Ge(new Pr,x);let l=!1;const S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,l=!0):(x.color.copy(sf),l=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(h.up.set(0,c[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[_],r.y,r.z)):M===1?(h.up.set(0,0,c[_]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[_],r.z)):(h.up.set(0,c[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[_]));const y=this._cubeSize;vc(s,M*y,_>2?y:0,y,y),m.setRenderTarget(s),l&&m.render(f,h),m.render(t,h)}f.geometry.dispose(),f.material.dispose(),m.toneMapping=d,m.autoClear=u,t.background=S}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Co||t.mapping===Po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const h=this._cubeSize;vc(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(o,Yl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rf[(s-r-1)%rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,m=new Ge(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*dr-1),x=r/g,f=isFinite(r)?1+Math.floor(p*x):dr;f>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${dr}`);const l=[];let S=0;for(let T=0;T<dr;++T){const C=T/x,A=Math.exp(-C*C/2);l.push(A),T===0?S+=A:T<f&&(S+=2*A)}for(let T=0;T<l.length;T++)l[T]=l[T]/S;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=l,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;const M=this._sizeLods[s],y=3*M*(s>_-mo?s-_+mo:0),v=4*(this._cubeSize-M);vc(e,y,v,3*M,2*M),h.setRenderTarget(e),h.render(m,Yl)}}function z2(n){const t=[],e=[],i=[];let s=n;const r=n-mo+1+nf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let h=1/a;o>n-mo?h=nf[o-n+mo-1]:o===0&&(h=0),i.push(h);const c=1/(a-2),p=-c,m=1+c,u=[p,p,m,p,m,m,p,p,m,m,p,m],d=6,g=6,x=3,f=2,l=1,S=new Float32Array(x*g*d),_=new Float32Array(f*g*d),M=new Float32Array(l*g*d);for(let v=0;v<d;v++){const T=v%3*2/3-1,C=v>2?0:-1,A=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];S.set(A,x*g*v),_.set(u,f*g*v);const E=[v,v,v,v,v,v];M.set(E,l*g*v)}const y=new vn;y.setAttribute("position",new hn(S,x)),y.setAttribute("uv",new hn(_,f)),y.setAttribute("faceIndex",new hn(M,l)),t.push(y),s>mo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function af(n,t,e){const i=new Tr(n,t,e);return i.texture.mapping=fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function B2(n,t,e){const i=new Float32Array(dr),s=new nt(0,1,0);return new ks({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function cf(){return new ks({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function lf(){return new ks({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Ou(){return`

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
	`}function H2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const h=a.mapping,c=h===Ch||h===Ph,p=h===Co||h===Po;if(c||p){let m=t.get(a);const u=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new of(n)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{const d=a.image;return c&&d&&d.height>0||p&&d&&s(d)?(e===null&&(e=new of(n)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let h=0;const c=6;for(let p=0;p<c;p++)a[p]!==void 0&&h++;return h===c}function r(a){const h=a.target;h.removeEventListener("dispose",r);const c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function V2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Na("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function G2(n,t,e,i){const s={},r=new WeakMap;function o(m){const u=m.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(m,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function h(m){const u=m.attributes;for(const d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(m){const u=[],d=m.index,g=m.attributes.position;let x=0;if(d!==null){const S=d.array;x=d.version;for(let _=0,M=S.length;_<M;_+=3){const y=S[_+0],v=S[_+1],T=S[_+2];u.push(y,v,v,T,T,y)}}else if(g!==void 0){const S=g.array;x=g.version;for(let _=0,M=S.length/3-1;_<M;_+=3){const y=_+0,v=_+1,T=_+2;u.push(y,v,v,T,T,y)}}else return;const f=new(Ap(u)?Lp:Dp)(u,1);f.version=x;const l=r.get(m);l&&t.remove(l),r.set(m,f)}function p(m){const u=r.get(m);if(u){const d=m.index;d!==null&&u.version<d.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:h,getWireframeAttribute:p}}function W2(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function h(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),e.update(d,i,g))}function p(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let f=0;for(let l=0;l<g;l++)f+=d[l];e.update(f,i,1)}function m(u,d,g,x){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let l=0;l<u.length;l++)c(u[l]/o,d[l],x[l]);else{f.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,g);let l=0;for(let S=0;S<g;S++)l+=d[S]*x[S];e.update(l,i,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function X2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $2(n,t,e){const i=new WeakMap,s=new ke;function r(o,a,h){const c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=p!==void 0?p.length:0;let u=i.get(a);if(u===void 0||u.count!==m){let E=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var d=E;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,l=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),f===!0&&(M=3);let y=a.attributes.position.count*M,v=1;y>t.maxTextureSize&&(v=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*v*4*m),C=new Rp(T,y,v,m);C.type=Ui,C.needsUpdate=!0;const A=M*4;for(let b=0;b<m;b++){const R=l[b],I=S[b],U=_[b],P=y*v*4*b;for(let O=0;O<R.count;O++){const B=O*A;g===!0&&(s.fromBufferAttribute(R,O),T[P+B+0]=s.x,T[P+B+1]=s.y,T[P+B+2]=s.z,T[P+B+3]=0),x===!0&&(s.fromBufferAttribute(I,O),T[P+B+4]=s.x,T[P+B+5]=s.y,T[P+B+6]=s.z,T[P+B+7]=0),f===!0&&(s.fromBufferAttribute(U,O),T[P+B+8]=s.x,T[P+B+9]=s.y,T[P+B+10]=s.z,T[P+B+11]=U.itemSize===4?s.w:1)}}u={count:m,texture:C,size:new Gt(y,v)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const x=a.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",x),h.getUniforms().setValue(n,"morphTargetInfluences",c)}h.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function q2(n,t,e,i){let s=new WeakMap;function r(h){const c=i.render.frame,p=h.geometry,m=t.get(h,p);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const u=h.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return m}function o(){s=new WeakMap}function a(h){const c=h.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Xp=new je,hf=new Bp(1,1),$p=new Rp,qp=new _1,Yp=new Np,uf=[],df=[],ff=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function Fo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ml(n,t){let e=df[t];e===void 0&&(e=new Int32Array(t),df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function Z2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function K2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function J2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),Ke(e,i)}}function Q2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),Ke(e,i)}}function tx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;ff.set(i),n.uniformMatrix4fv(this.addr,!1,ff),Ke(e,i)}}function ex(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function nx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function ix(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function rx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function cx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function lx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hf.compareFunction=Tp,r=hf):r=Xp,e.setTexture2D(t||r,s)}function hx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qp,s)}function ux(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Yp,s)}function dx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$p,s)}function fx(n){switch(n){case 5126:return Y2;case 35664:return j2;case 35665:return Z2;case 35666:return K2;case 35674:return J2;case 35675:return Q2;case 35676:return tx;case 5124:case 35670:return ex;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}function px(n,t){n.uniform1fv(this.addr,t)}function mx(n,t){const e=Fo(t,this.size,2);n.uniform2fv(this.addr,e)}function gx(n,t){const e=Fo(t,this.size,3);n.uniform3fv(this.addr,e)}function _x(n,t){const e=Fo(t,this.size,4);n.uniform4fv(this.addr,e)}function xx(n,t){const e=Fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Mx(n,t){const e=Fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vx(n,t){const e=Fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yx(n,t){n.uniform1iv(this.addr,t)}function bx(n,t){n.uniform2iv(this.addr,t)}function Sx(n,t){n.uniform3iv(this.addr,t)}function Ex(n,t){n.uniform4iv(this.addr,t)}function wx(n,t){n.uniform1uiv(this.addr,t)}function Tx(n,t){n.uniform2uiv(this.addr,t)}function Ax(n,t){n.uniform3uiv(this.addr,t)}function Rx(n,t){n.uniform4uiv(this.addr,t)}function Cx(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xp,r[o])}function Px(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qp,r[o])}function Dx(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yp,r[o])}function Lx(n,t,e){const i=this.cache,s=t.length,r=ml(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$p,r[o])}function Ix(n){switch(n){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return _x;case 35674:return xx;case 35675:return Mx;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Ex;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Lx}}class Ux{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}}class Nx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}}class kx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ql=/(\w+)(\])?(\[|\.)?/g;function gf(n,t){n.seq.push(t),n.map[t.id]=t}function Fx(n,t,e){const i=n.name,s=i.length;for(Ql.lastIndex=0;;){const r=Ql.exec(i),o=Ql.lastIndex;let a=r[1];const h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){gf(e,c===void 0?new Ux(a,n,t):new Nx(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new kx(a),gf(e,m)),e=m}}}class Hc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Fx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function _f(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ox=37297;let zx=0;function Bx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const xf=new jt;function Hx(n){ae._getMatrix(xf,ae.workingColorSpace,n);const t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case jc:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bx(n.getShaderSource(t),a)}else return r}function Vx(n,t){const e=Hx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gx(n,t){let e;switch(t){case Pm:e="Linear";break;case Dm:e="Reinhard";break;case Lm:e="Cineon";break;case Im:e="ACESFilmic";break;case Nm:e="AgX";break;case km:e="Neutral";break;case Um:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yc=new nt;function Wx(){ae.getLuminanceCoefficients(yc);const n=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function $x(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function qx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function da(n){return n!==""}function vf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(n){return n.replace(Yx,Zx)}const jx=new Map;function Zx(n,t){let e=Zt[t];if(e===void 0){const i=jx.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uu(e)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(Kx,Jx)}function Jx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Qx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===lm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function tM(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Co:case Po:t="ENVMAP_TYPE_CUBE";break;case fl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function eM(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Po&&(t="ENVMAP_MODE_REFRACTION"),t}function nM(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Rm:t="ENVMAP_BLENDING_MIX";break;case Cm:t="ENVMAP_BLENDING_ADD";break}return t}function iM(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function sM(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const h=Qx(e),c=tM(e),p=eM(e),m=nM(e),u=iM(e),d=Xx(e),g=$x(r),x=s.createProgram();let f,l,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(da).join(`
`),f.length>0&&(f+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(da).join(`
`),l.length>0&&(l+=`
`)):(f=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),l=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ls?Gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Vx("linearToOutputTexel",e.outputColorSpace),Wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),o=uu(o),o=vf(o,e),o=yf(o,e),a=uu(a),a=vf(a,e),a=yf(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,l=["#define varying in",e.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const _=S+f+o,M=S+l+a,y=_f(s,s.VERTEX_SHADER,_),v=_f(s,s.FRAGMENT_SHADER,M);s.attachShader(x,y),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(b){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(v)||"",P=R.trim(),O=I.trim(),B=U.trim();let N=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,y,v);else{const j=Mf(s,y,"vertex"),Q=Mf(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+j+`
`+Q)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(O===""||B==="")&&(V=!1);V&&(b.diagnostics={runnable:N,programLog:P,vertexShader:{log:O,prefix:f},fragmentShader:{log:B,prefix:l}})}s.deleteShader(y),s.deleteShader(v),C=new Hc(s,x),A=qx(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Ox)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=v,this}let rM=0;class oM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new aM(t),e.set(t,i)),i}}class aM{constructor(t){this.id=rM++,this.code=t,this.usedTimes=0}}function cM(n,t,e,i,s,r,o){const a=new Cp,h=new oM,c=new Set,p=[],m=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function f(A,E,b,R,I){const U=R.fog,P=I.geometry,O=A.isMeshStandardMaterial?R.environment:null,B=(A.isMeshStandardMaterial?e:t).get(A.envMap||O),N=B&&B.mapping===fl?B.image.height:null,V=g[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=j!==void 0?j.length:0;let Y=0;P.morphAttributes.position!==void 0&&(Y=1),P.morphAttributes.normal!==void 0&&(Y=2),P.morphAttributes.color!==void 0&&(Y=3);let K,ut,ht,q;if(V){const Kt=Di[V];K=Kt.vertexShader,ut=Kt.fragmentShader}else K=A.vertexShader,ut=A.fragmentShader,h.update(A),ht=h.getVertexShaderID(A),q=h.getFragmentShaderID(A);const $=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),lt=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,gt=!!A.map,Dt=!!A.matcap,k=!!B,Lt=!!A.aoMap,F=!!A.lightMap,G=!!A.bumpMap,z=!!A.normalMap,st=!!A.displacementMap,H=!!A.emissiveMap,W=!!A.metalnessMap,pt=!!A.roughnessMap,vt=A.anisotropy>0,D=A.clearcoat>0,w=A.dispersion>0,Z=A.iridescence>0,rt=A.sheen>0,dt=A.transmission>0,ot=vt&&!!A.anisotropyMap,wt=D&&!!A.clearcoatMap,xt=D&&!!A.clearcoatNormalMap,At=D&&!!A.clearcoatRoughnessMap,Ut=Z&&!!A.iridescenceMap,mt=Z&&!!A.iridescenceThicknessMap,Et=rt&&!!A.sheenColorMap,Ft=rt&&!!A.sheenRoughnessMap,Pt=!!A.specularMap,_t=!!A.specularColorMap,Nt=!!A.specularIntensityMap,X=dt&&!!A.transmissionMap,yt=dt&&!!A.thicknessMap,St=!!A.gradientMap,It=!!A.alphaMap,Mt=A.alphaTest>0,ft=!!A.alphaHash,Rt=!!A.extensions;let Ht=Ls;A.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ht=n.toneMapping);const ne={shaderID:V,shaderType:A.type,shaderName:A.name,vertexShader:K,fragmentShader:ut,defines:A.defines,customVertexShaderID:ht,customFragmentShaderID:q,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:lt,instancingColor:lt&&I.instanceColor!==null,instancingMorph:lt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Do,alphaToCoverage:!!A.alphaToCoverage,map:gt,matcap:Dt,envMap:k,envMapMode:k&&B.mapping,envMapCubeUVHeight:N,aoMap:Lt,lightMap:F,bumpMap:G,normalMap:z,displacementMap:u&&st,emissiveMap:H,normalMapObjectSpace:z&&A.normalMapType===Bm,normalMapTangentSpace:z&&A.normalMapType===wp,metalnessMap:W,roughnessMap:pt,anisotropy:vt,anisotropyMap:ot,clearcoat:D,clearcoatMap:wt,clearcoatNormalMap:xt,clearcoatRoughnessMap:At,dispersion:w,iridescence:Z,iridescenceMap:Ut,iridescenceThicknessMap:mt,sheen:rt,sheenColorMap:Et,sheenRoughnessMap:Ft,specularMap:Pt,specularColorMap:_t,specularIntensityMap:Nt,transmission:dt,transmissionMap:X,thicknessMap:yt,gradientMap:St,opaque:A.transparent===!1&&A.blending===vr&&A.alphaToCoverage===!1,alphaMap:It,alphaTest:Mt,alphaHash:ft,combine:A.combine,mapUv:gt&&x(A.map.channel),aoMapUv:Lt&&x(A.aoMap.channel),lightMapUv:F&&x(A.lightMap.channel),bumpMapUv:G&&x(A.bumpMap.channel),normalMapUv:z&&x(A.normalMap.channel),displacementMapUv:st&&x(A.displacementMap.channel),emissiveMapUv:H&&x(A.emissiveMap.channel),metalnessMapUv:W&&x(A.metalnessMap.channel),roughnessMapUv:pt&&x(A.roughnessMap.channel),anisotropyMapUv:ot&&x(A.anisotropyMap.channel),clearcoatMapUv:wt&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(A.sheenRoughnessMap.channel),specularMapUv:Pt&&x(A.specularMap.channel),specularColorMapUv:_t&&x(A.specularColorMap.channel),specularIntensityMapUv:Nt&&x(A.specularIntensityMap.channel),transmissionMapUv:X&&x(A.transmissionMap.channel),thicknessMapUv:yt&&x(A.thicknessMap.channel),alphaMapUv:It&&x(A.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(z||vt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(gt||It),fog:!!U,useFog:A.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:tt,skinning:I.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Y,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:gt&&A.map.isVideoTexture===!0&&ae.getTransfer(A.map.colorSpace)===de,decodeVideoTextureEmissive:H&&A.emissiveMap.isVideoTexture===!0&&ae.getTransfer(A.emissiveMap.colorSpace)===de,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===ai,flipSided:A.side===An,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Rt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&A.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function l(A){const E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(const b in A.defines)E.push(b),E.push(A.defines[b]);return A.isRawShaderMaterial===!1&&(S(E,A),_(E,A),E.push(n.outputColorSpace)),E.push(A.customProgramCacheKey),E.join()}function S(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapCubeUVHeight),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.morphAttributeCount),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbes),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function _(A,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),A.push(a.mask)}function M(A){const E=g[A.type];let b;if(E){const R=Di[E];b=P1.clone(R.uniforms)}else b=A.uniforms;return b}function y(A,E){let b;for(let R=0,I=p.length;R<I;R++){const U=p[R];if(U.cacheKey===E){b=U,++b.usedTimes;break}}return b===void 0&&(b=new sM(n,E,A,r),p.push(b)),b}function v(A){if(--A.usedTimes===0){const E=p.indexOf(A);p[E]=p[p.length-1],p.pop(),A.destroy()}}function T(A){h.remove(A)}function C(){h.dispose()}return{getParameters:f,getProgramCacheKey:l,getUniforms:M,acquireProgram:y,releaseProgram:v,releaseShaderCache:T,programs:p,dispose:C}}function lM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ef(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m,u,d,g,x,f){let l=n[t];return l===void 0?(l={id:m.id,object:m,geometry:u,material:d,groupOrder:g,renderOrder:m.renderOrder,z:x,group:f},n[t]=l):(l.id=m.id,l.object=m,l.geometry=u,l.material=d,l.groupOrder=g,l.renderOrder=m.renderOrder,l.z=x,l.group=f),t++,l}function a(m,u,d,g,x,f){const l=o(m,u,d,g,x,f);d.transmission>0?i.push(l):d.transparent===!0?s.push(l):e.push(l)}function h(m,u,d,g,x,f){const l=o(m,u,d,g,x,f);d.transmission>0?i.unshift(l):d.transparent===!0?s.unshift(l):e.unshift(l)}function c(m,u){e.length>1&&e.sort(m||hM),i.length>1&&i.sort(u||Ef),s.length>1&&s.sort(u||Ef)}function p(){for(let m=t,u=n.length;m<u;m++){const d=n[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:h,finish:p,sort:c}}function uM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new wf,n.set(i,[o])):s>=r.length?(o=new wf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function dM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new Xt};break;case"SpotLight":e={position:new nt,direction:new nt,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function fM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let pM=0;function mM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gM(n){const t=new dM,e=fM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new nt);const s=new nt,r=new xe,o=new xe;function a(c){let p=0,m=0,u=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,g=0,x=0,f=0,l=0,S=0,_=0,M=0,y=0,v=0,T=0;c.sort(mM);for(let A=0,E=c.length;A<E;A++){const b=c[A],R=b.color,I=b.intensity,U=b.distance,P=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)p+=R.r*I,m+=R.g*I,u+=R.b*I;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],I);T++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const B=b.shadow,N=e.get(b);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=P,i.directionalShadowMatrix[d]=b.shadow.matrix,S++}i.directional[d]=O,d++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(R).multiplyScalar(I),O.distance=U,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[x]=O;const B=b.shadow;if(b.map&&(i.spotLightMap[y]=b.map,y++,B.updateMatrices(b),b.castShadow&&v++),i.spotLightMatrix[x]=B.matrix,b.castShadow){const N=e.get(b);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=P,M++}x++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(R).multiplyScalar(I),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[f]=O,f++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const B=b.shadow,N=e.get(b);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=b.shadow.matrix,_++}i.point[g]=O,g++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(I),O.groundColor.copy(b.groundColor).multiplyScalar(I),i.hemi[l]=O,l++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=u;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==f||C.hemiLength!==l||C.numDirectionalShadows!==S||C.numPointShadows!==_||C.numSpotShadows!==M||C.numSpotMaps!==y||C.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=f,i.point.length=g,i.hemi.length=l,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+y-v,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=f,C.hemiLength=l,C.numDirectionalShadows=S,C.numPointShadows=_,C.numSpotShadows=M,C.numSpotMaps=y,C.numLightProbes=T,i.version=pM++)}function h(c,p){let m=0,u=0,d=0,g=0,x=0;const f=p.matrixWorldInverse;for(let l=0,S=c.length;l<S;l++){const _=c[l];if(_.isDirectionalLight){const M=i.directional[m];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),m++}else if(_.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),d++}else if(_.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),u++}else if(_.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(f),x++}}}return{setup:a,setupView:h,state:i}}function Tf(n){const t=new gM(n),e=[],i=[];function s(p){c.camera=p,e.length=0,i.length=0}function r(p){e.push(p)}function o(p){i.push(p)}function a(){t.setup(e)}function h(p){t.setupView(e,p)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function _M(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Tf(n),t.set(s,[a])):r>=o.length?(a=new Tf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MM=`uniform sampler2D shadow_pass;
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
}`;function vM(n,t,e){let i=new ku;const s=new Gt,r=new Gt,o=new ke,a=new G1({depthPacking:zm}),h=new W1,c={},p=e.maxTextureSize,m={[Ns]:An,[An]:Ns,[ai]:ai},u=new ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:xM,fragmentShader:MM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ge(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let l=this.type;this.render=function(v,T,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||v.length===0)return;const A=n.getRenderTarget(),E=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ds),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=l!==Yi&&this.type===Yi,U=l===Yi&&this.type!==Yi;for(let P=0,O=v.length;P<O;P++){const B=v[P],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const V=N.getFrameExtents();if(s.multiply(V),r.copy(N.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/V.y),s.y=r.y*V.y,N.mapSize.y=r.y)),N.map===null||I===!0||U===!0){const Q=this.type!==Yi?{minFilter:Mn,magFilter:Mn}:{};N.map!==null&&N.map.dispose(),N.map=new Tr(s.x,s.y,Q),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const j=N.getViewportCount();for(let Q=0;Q<j;Q++){const Y=N.getViewport(Q);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),R.viewport(o),N.updateMatrices(B,Q),i=N.getFrustum(),M(T,C,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===Yi&&S(N,C),N.needsUpdate=!1}l=this.type,f.needsUpdate=!1,n.setRenderTarget(A,E,b)};function S(v,T){const C=t.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Tr(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(T,null,C,u,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(T,null,C,d,x,null)}function _(v,T,C,A){let E=null;const b=C.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(b!==void 0)E=b;else if(E=C.isPointLight===!0?h:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const R=E.uuid,I=T.uuid;let U=c[R];U===void 0&&(U={},c[R]=U);let P=U[I];P===void 0&&(P=E.clone(),U[I]=P,T.addEventListener("dispose",y)),E=P}if(E.visible=T.visible,E.wireframe=T.wireframe,A===Yi?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:m[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const R=n.properties.get(E);R.light=C}return E}function M(v,T,C,A,E){if(v.visible===!1)return;if(v.layers.test(T.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&E===Yi)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,v.matrixWorld);const I=t.update(v),U=v.material;if(Array.isArray(U)){const P=I.groups;for(let O=0,B=P.length;O<B;O++){const N=P[O],V=U[N.materialIndex];if(V&&V.visible){const j=_(v,V,A,E);v.onBeforeShadow(n,v,T,C,I,j,N),n.renderBufferDirect(C,null,I,j,v,N),v.onAfterShadow(n,v,T,C,I,j,N)}}}else if(U.visible){const P=_(v,U,A,E);v.onBeforeShadow(n,v,T,C,I,P,null),n.renderBufferDirect(C,null,I,P,v,null),v.onAfterShadow(n,v,T,C,I,P,null)}}const R=v.children;for(let I=0,U=R.length;I<U;I++)M(R[I],T,C,A,E)}function y(v){v.target.removeEventListener("dispose",y);for(const C in c){const A=c[C],E=v.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}const yM={[bh]:Sh,[Eh]:Ah,[wh]:Rh,[Ro]:Th,[Sh]:bh,[Ah]:Eh,[Rh]:wh,[Th]:Ro};function bM(n,t){function e(){let X=!1;const yt=new ke;let St=null;const It=new ke(0,0,0,0);return{setMask:function(Mt){St!==Mt&&!X&&(n.colorMask(Mt,Mt,Mt,Mt),St=Mt)},setLocked:function(Mt){X=Mt},setClear:function(Mt,ft,Rt,Ht,ne){ne===!0&&(Mt*=Ht,ft*=Ht,Rt*=Ht),yt.set(Mt,ft,Rt,Ht),It.equals(yt)===!1&&(n.clearColor(Mt,ft,Rt,Ht),It.copy(yt))},reset:function(){X=!1,St=null,It.set(-1,0,0,0)}}}function i(){let X=!1,yt=!1,St=null,It=null,Mt=null;return{setReversed:function(ft){if(yt!==ft){const Rt=t.get("EXT_clip_control");ft?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),yt=ft;const Ht=Mt;Mt=null,this.setClear(Ht)}},getReversed:function(){return yt},setTest:function(ft){ft?$(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(ft){St!==ft&&!X&&(n.depthMask(ft),St=ft)},setFunc:function(ft){if(yt&&(ft=yM[ft]),It!==ft){switch(ft){case bh:n.depthFunc(n.NEVER);break;case Sh:n.depthFunc(n.ALWAYS);break;case Eh:n.depthFunc(n.LESS);break;case Ro:n.depthFunc(n.LEQUAL);break;case wh:n.depthFunc(n.EQUAL);break;case Th:n.depthFunc(n.GEQUAL);break;case Ah:n.depthFunc(n.GREATER);break;case Rh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=ft}},setLocked:function(ft){X=ft},setClear:function(ft){Mt!==ft&&(yt&&(ft=1-ft),n.clearDepth(ft),Mt=ft)},reset:function(){X=!1,St=null,It=null,Mt=null,yt=!1}}}function s(){let X=!1,yt=null,St=null,It=null,Mt=null,ft=null,Rt=null,Ht=null,ne=null;return{setTest:function(Kt){X||(Kt?$(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(Kt){yt!==Kt&&!X&&(n.stencilMask(Kt),yt=Kt)},setFunc:function(Kt,We,Yt){(St!==Kt||It!==We||Mt!==Yt)&&(n.stencilFunc(Kt,We,Yt),St=Kt,It=We,Mt=Yt)},setOp:function(Kt,We,Yt){(ft!==Kt||Rt!==We||Ht!==Yt)&&(n.stencilOp(Kt,We,Yt),ft=Kt,Rt=We,Ht=Yt)},setLocked:function(Kt){X=Kt},setClear:function(Kt){ne!==Kt&&(n.clearStencil(Kt),ne=Kt)},reset:function(){X=!1,yt=null,St=null,It=null,Mt=null,ft=null,Rt=null,Ht=null,ne=null}}}const r=new e,o=new i,a=new s,h=new WeakMap,c=new WeakMap;let p={},m={},u=new WeakMap,d=[],g=null,x=!1,f=null,l=null,S=null,_=null,M=null,y=null,v=null,T=new Xt(0,0,0),C=0,A=!1,E=null,b=null,R=null,I=null,U=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=B>=2);let V=null,j={};const Q=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),K=new ke().fromArray(Q),ut=new ke().fromArray(Y);function ht(X,yt,St,It){const Mt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(X,ft),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<St;Rt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(yt+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return ft}const q={};q[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Ro),G(!1),z(yd),$(n.CULL_FACE),Lt(Ds);function $(X){p[X]!==!0&&(n.enable(X),p[X]=!0)}function tt(X){p[X]!==!1&&(n.disable(X),p[X]=!1)}function lt(X,yt){return m[X]!==yt?(n.bindFramebuffer(X,yt),m[X]=yt,X===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=yt),X===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function it(X,yt){let St=d,It=!1;if(X){St=u.get(yt),St===void 0&&(St=[],u.set(yt,St));const Mt=X.textures;if(St.length!==Mt.length||St[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Rt=Mt.length;ft<Rt;ft++)St[ft]=n.COLOR_ATTACHMENT0+ft;St.length=Mt.length,It=!0}}else St[0]!==n.BACK&&(St[0]=n.BACK,It=!0);It&&n.drawBuffers(St)}function gt(X){return g!==X?(n.useProgram(X),g=X,!0):!1}const Dt={[ur]:n.FUNC_ADD,[um]:n.FUNC_SUBTRACT,[dm]:n.FUNC_REVERSE_SUBTRACT};Dt[fm]=n.MIN,Dt[pm]=n.MAX;const k={[mm]:n.ZERO,[gm]:n.ONE,[_m]:n.SRC_COLOR,[vh]:n.SRC_ALPHA,[Sm]:n.SRC_ALPHA_SATURATE,[ym]:n.DST_COLOR,[Mm]:n.DST_ALPHA,[xm]:n.ONE_MINUS_SRC_COLOR,[yh]:n.ONE_MINUS_SRC_ALPHA,[bm]:n.ONE_MINUS_DST_COLOR,[vm]:n.ONE_MINUS_DST_ALPHA,[Em]:n.CONSTANT_COLOR,[wm]:n.ONE_MINUS_CONSTANT_COLOR,[Tm]:n.CONSTANT_ALPHA,[Am]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(X,yt,St,It,Mt,ft,Rt,Ht,ne,Kt){if(X===Ds){x===!0&&(tt(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),X!==hm){if(X!==f||Kt!==A){if((l!==ur||M!==ur)&&(n.blendEquation(n.FUNC_ADD),l=ur,M=ur),Kt)switch(X){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ca:n.blendFunc(n.ONE,n.ONE);break;case bd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}S=null,_=null,y=null,v=null,T.set(0,0,0),C=0,f=X,A=Kt}return}Mt=Mt||yt,ft=ft||St,Rt=Rt||It,(yt!==l||Mt!==M)&&(n.blendEquationSeparate(Dt[yt],Dt[Mt]),l=yt,M=Mt),(St!==S||It!==_||ft!==y||Rt!==v)&&(n.blendFuncSeparate(k[St],k[It],k[ft],k[Rt]),S=St,_=It,y=ft,v=Rt),(Ht.equals(T)===!1||ne!==C)&&(n.blendColor(Ht.r,Ht.g,Ht.b,ne),T.copy(Ht),C=ne),f=X,A=!1}function F(X,yt){X.side===ai?tt(n.CULL_FACE):$(n.CULL_FACE);let St=X.side===An;yt&&(St=!St),G(St),X.blending===vr&&X.transparent===!1?Lt(Ds):Lt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const It=X.stencilWrite;a.setTest(It),It&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),H(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function G(X){E!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),E=X)}function z(X){X!==am?($(n.CULL_FACE),X!==b&&(X===yd?n.cullFace(n.BACK):X===cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),b=X}function st(X){X!==R&&(O&&n.lineWidth(X),R=X)}function H(X,yt,St){X?($(n.POLYGON_OFFSET_FILL),(I!==yt||U!==St)&&(n.polygonOffset(yt,St),I=yt,U=St)):tt(n.POLYGON_OFFSET_FILL)}function W(X){X?$(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function pt(X){X===void 0&&(X=n.TEXTURE0+P-1),V!==X&&(n.activeTexture(X),V=X)}function vt(X,yt,St){St===void 0&&(V===null?St=n.TEXTURE0+P-1:St=V);let It=j[St];It===void 0&&(It={type:void 0,texture:void 0},j[St]=It),(It.type!==X||It.texture!==yt)&&(V!==St&&(n.activeTexture(St),V=St),n.bindTexture(X,yt||q[X]),It.type=X,It.texture=yt)}function D(){const X=j[V];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(X){K.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),K.copy(X))}function Ft(X){ut.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ut.copy(X))}function Pt(X,yt){let St=c.get(yt);St===void 0&&(St=new WeakMap,c.set(yt,St));let It=St.get(X);It===void 0&&(It=n.getUniformBlockIndex(yt,X.name),St.set(X,It))}function _t(X,yt){const It=c.get(yt).get(X);h.get(yt)!==It&&(n.uniformBlockBinding(yt,It,X.__bindingPointIndex),h.set(yt,It))}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},V=null,j={},m={},u=new WeakMap,d=[],g=null,x=!1,f=null,l=null,S=null,_=null,M=null,y=null,v=null,T=new Xt(0,0,0),C=0,A=!1,E=null,b=null,R=null,I=null,U=null,K.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:tt,bindFramebuffer:lt,drawBuffers:it,useProgram:gt,setBlending:Lt,setMaterial:F,setFlipSided:G,setCullFace:z,setLineWidth:st,setPolygonOffset:H,setScissorTest:W,activeTexture:pt,bindTexture:vt,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:Ut,texImage3D:mt,updateUBOMapping:Pt,uniformBlockBinding:_t,texStorage2D:xt,texStorage3D:At,texSubImage2D:rt,texSubImage3D:dt,compressedTexSubImage2D:ot,compressedTexSubImage3D:wt,scissor:Et,viewport:Ft,reset:Nt}}function SM(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,p=new WeakMap;let m;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return d?new OffscreenCanvas(D,w):Jc("canvas")}function x(D,w,Z){let rt=1;const dt=vt(D);if((dt.width>Z||dt.height>Z)&&(rt=Z/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ot=Math.floor(rt*dt.width),wt=Math.floor(rt*dt.height);m===void 0&&(m=g(ot,wt));const xt=w?g(ot,wt):m;return xt.width=ot,xt.height=wt,xt.getContext("2d").drawImage(D,0,0,ot,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+wt+")."),xt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),D;return D}function f(D){return D.generateMipmaps}function l(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,w,Z,rt,dt=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ot=w;if(w===n.RED&&(Z===n.FLOAT&&(ot=n.R32F),Z===n.HALF_FLOAT&&(ot=n.R16F),Z===n.UNSIGNED_BYTE&&(ot=n.R8)),w===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.R8UI),Z===n.UNSIGNED_SHORT&&(ot=n.R16UI),Z===n.UNSIGNED_INT&&(ot=n.R32UI),Z===n.BYTE&&(ot=n.R8I),Z===n.SHORT&&(ot=n.R16I),Z===n.INT&&(ot=n.R32I)),w===n.RG&&(Z===n.FLOAT&&(ot=n.RG32F),Z===n.HALF_FLOAT&&(ot=n.RG16F),Z===n.UNSIGNED_BYTE&&(ot=n.RG8)),w===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Z===n.UNSIGNED_INT&&(ot=n.RG32UI),Z===n.BYTE&&(ot=n.RG8I),Z===n.SHORT&&(ot=n.RG16I),Z===n.INT&&(ot=n.RG32I)),w===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Z===n.UNSIGNED_INT&&(ot=n.RGB32UI),Z===n.BYTE&&(ot=n.RGB8I),Z===n.SHORT&&(ot=n.RGB16I),Z===n.INT&&(ot=n.RGB32I)),w===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Z===n.BYTE&&(ot=n.RGBA8I),Z===n.SHORT&&(ot=n.RGBA16I),Z===n.INT&&(ot=n.RGBA32I)),w===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),w===n.RGBA){const wt=dt?jc:ae.getTransfer(rt);Z===n.FLOAT&&(ot=n.RGBA32F),Z===n.HALF_FLOAT&&(ot=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ot=wt===de?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function M(D,w){let Z;return D?w===null||w===Er||w===Da?Z=n.DEPTH24_STENCIL8:w===Ui?Z=n.DEPTH32F_STENCIL8:w===Pa&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Er||w===Da?Z=n.DEPTH_COMPONENT24:w===Ui?Z=n.DEPTH_COMPONENT32F:w===Pa&&(Z=n.DEPTH_COMPONENT16),Z}function y(D,w){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==fi?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function v(D){const w=D.target;w.removeEventListener("dispose",v),C(w),w.isVideoTexture&&p.delete(w)}function T(D){const w=D.target;w.removeEventListener("dispose",T),E(w)}function C(D){const w=i.get(D);if(w.__webglInit===void 0)return;const Z=D.source,rt=u.get(Z);if(rt){const dt=rt[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&A(D),Object.keys(rt).length===0&&u.delete(Z)}i.remove(D)}function A(D){const w=i.get(D);n.deleteTexture(w.__webglTexture);const Z=D.source,rt=u.get(Z);delete rt[w.__cacheKey],o.memory.textures--}function E(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let dt=0;dt<w.__webglFramebuffer[rt].length;dt++)n.deleteFramebuffer(w.__webglFramebuffer[rt][dt]);else n.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)n.deleteFramebuffer(w.__webglFramebuffer[rt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Z=D.textures;for(let rt=0,dt=Z.length;rt<dt;rt++){const ot=i.get(Z[rt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),o.memory.textures--),i.remove(Z[rt])}i.remove(D)}let b=0;function R(){b=0}function I(){const D=b;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),b+=1,D}function U(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function P(D,w){const Z=i.get(D);if(D.isVideoTexture&&W(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){const rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Z,D,w);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+w)}function O(D,w){const Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){q(Z,D,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+w)}function B(D,w){const Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){q(Z,D,w);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+w)}function N(D,w){const Z=i.get(D);if(D.version>0&&Z.__version!==D.version){$(Z,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+w)}const V={[Dh]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[Lh]:n.MIRRORED_REPEAT},j={[Mn]:n.NEAREST,[Fm]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[Sl]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},Q={[Hm]:n.NEVER,[qm]:n.ALWAYS,[Vm]:n.LESS,[Tp]:n.LEQUAL,[Gm]:n.EQUAL,[$m]:n.GEQUAL,[Wm]:n.GREATER,[Xm]:n.NOTEQUAL};function Y(D,w){if(w.type===Ui&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===fi||w.magFilter===Sl||w.magFilter===ua||w.magFilter===xr||w.minFilter===fi||w.minFilter===Sl||w.minFilter===ua||w.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,V[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,V[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,V[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,j[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==ua&&w.minFilter!==xr||w.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function K(D,w){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",v));const rt=w.source;let dt=u.get(rt);dt===void 0&&(dt={},u.set(rt,dt));const ot=U(w);if(ot!==D.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[ot].usedTimes++;const wt=dt[D.__cacheKey];wt!==void 0&&(dt[D.__cacheKey].usedTimes--,wt.usedTimes===0&&A(w)),D.__cacheKey=ot,D.__webglTexture=dt[ot].texture}return Z}function ut(D,w,Z){return Math.floor(Math.floor(D/Z)/w)}function ht(D,w,Z,rt){const ot=D.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Z,rt,w.data);else{ot.sort((mt,Et)=>mt.start-Et.start);let wt=0;for(let mt=1;mt<ot.length;mt++){const Et=ot[wt],Ft=ot[mt],Pt=Et.start+Et.count,_t=ut(Ft.start,w.width,4),Nt=ut(Et.start,w.width,4);Ft.start<=Pt+1&&_t===Nt&&ut(Ft.start+Ft.count-1,w.width,4)===_t?Et.count=Math.max(Et.count,Ft.start+Ft.count-Et.start):(++wt,ot[wt]=Ft)}ot.length=wt+1;const xt=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Ut=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let mt=0,Et=ot.length;mt<Et;mt++){const Ft=ot[mt],Pt=Math.floor(Ft.start/4),_t=Math.ceil(Ft.count/4),Nt=Pt%w.width,X=Math.floor(Pt/w.width),yt=_t,St=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,Nt,X,yt,St,Z,rt,w.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function q(D,w,Z){let rt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=n.TEXTURE_3D);const dt=K(D,w),ot=w.source;e.bindTexture(rt,D.__webglTexture,n.TEXTURE0+Z);const wt=i.get(ot);if(ot.version!==wt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);const xt=ae.getPrimaries(ae.workingColorSpace),At=w.colorSpace===ws?null:ae.getPrimaries(w.colorSpace),Ut=w.colorSpace===ws||xt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let mt=x(w.image,!1,s.maxTextureSize);mt=pt(w,mt);const Et=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type);let Pt=_(w.internalFormat,Et,Ft,w.colorSpace,w.isVideoTexture);Y(rt,w);let _t;const Nt=w.mipmaps,X=w.isVideoTexture!==!0,yt=wt.__version===void 0||dt===!0,St=ot.dataReady,It=y(w,mt);if(w.isDepthTexture)Pt=M(w.format===Ia,w.type),yt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Pt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Et,Ft,null));else if(w.isDataTexture)if(Nt.length>0){X&&yt&&e.texStorage2D(n.TEXTURE_2D,It,Pt,Nt[0].width,Nt[0].height);for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)_t=Nt[Mt],X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,Ft,_t.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,Et,Ft,_t.data);w.generateMipmaps=!1}else X?(yt&&e.texStorage2D(n.TEXTURE_2D,It,Pt,mt.width,mt.height),St&&ht(w,mt,Et,Ft)):e.texImage2D(n.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Et,Ft,mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){X&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Pt,Nt[0].width,Nt[0].height,mt.depth);for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)if(_t=Nt[Mt],w.format!==pi)if(Et!==null)if(X){if(St)if(w.layerUpdates.size>0){const Rt=ef(_t.width,_t.height,w.format,w.type);for(const Ht of w.layerUpdates){const ne=_t.data.subarray(Ht*Rt/_t.data.BYTES_PER_ELEMENT,(Ht+1)*Rt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ht,_t.width,_t.height,1,Et,ne)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,_t.width,_t.height,mt.depth,Et,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,_t.width,_t.height,mt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,_t.width,_t.height,mt.depth,Et,Ft,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,_t.width,_t.height,mt.depth,0,Et,Ft,_t.data)}else{X&&yt&&e.texStorage2D(n.TEXTURE_2D,It,Pt,Nt[0].width,Nt[0].height);for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)_t=Nt[Mt],w.format!==pi?Et!==null?X?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,_t.width,_t.height,Et,Ft,_t.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,_t.width,_t.height,0,Et,Ft,_t.data)}else if(w.isDataArrayTexture)if(X){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Pt,mt.width,mt.height,mt.depth),St)if(w.layerUpdates.size>0){const Mt=ef(mt.width,mt.height,w.format,w.type);for(const ft of w.layerUpdates){const Rt=mt.data.subarray(ft*Mt/mt.data.BYTES_PER_ELEMENT,(ft+1)*Mt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,mt.width,mt.height,1,Et,Ft,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Et,Ft,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,mt.width,mt.height,mt.depth,0,Et,Ft,mt.data);else if(w.isData3DTexture)X?(yt&&e.texStorage3D(n.TEXTURE_3D,It,Pt,mt.width,mt.height,mt.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Et,Ft,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,mt.width,mt.height,mt.depth,0,Et,Ft,mt.data);else if(w.isFramebufferTexture){if(yt)if(X)e.texStorage2D(n.TEXTURE_2D,It,Pt,mt.width,mt.height);else{let Mt=mt.width,ft=mt.height;for(let Rt=0;Rt<It;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Pt,Mt,ft,0,Et,Ft,null),Mt>>=1,ft>>=1}}else if(Nt.length>0){if(X&&yt){const Mt=vt(Nt[0]);e.texStorage2D(n.TEXTURE_2D,It,Pt,Mt.width,Mt.height)}for(let Mt=0,ft=Nt.length;Mt<ft;Mt++)_t=Nt[Mt],X?St&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Et,Ft,_t):e.texImage2D(n.TEXTURE_2D,Mt,Pt,Et,Ft,_t);w.generateMipmaps=!1}else if(X){if(yt){const Mt=vt(mt);e.texStorage2D(n.TEXTURE_2D,It,Pt,Mt.width,Mt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Ft,mt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Et,Ft,mt);f(w)&&l(rt),wt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function $(D,w,Z){if(w.image.length!==6)return;const rt=K(D,w),dt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Z);const ot=i.get(dt);if(dt.version!==ot.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);const wt=ae.getPrimaries(ae.workingColorSpace),xt=w.colorSpace===ws?null:ae.getPrimaries(w.colorSpace),At=w.colorSpace===ws||wt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ut=w.isCompressedTexture||w.image[0].isCompressedTexture,mt=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let ft=0;ft<6;ft++)!Ut&&!mt?Et[ft]=x(w.image[ft],!0,s.maxCubemapSize):Et[ft]=mt?w.image[ft].image:w.image[ft],Et[ft]=pt(w,Et[ft]);const Ft=Et[0],Pt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Nt=_(w.internalFormat,Pt,_t,w.colorSpace),X=w.isVideoTexture!==!0,yt=ot.__version===void 0||rt===!0,St=dt.dataReady;let It=y(w,Ft);Y(n.TEXTURE_CUBE_MAP,w);let Mt;if(Ut){X&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Nt,Ft.width,Ft.height);for(let ft=0;ft<6;ft++){Mt=Et[ft].mipmaps;for(let Rt=0;Rt<Mt.length;Rt++){const Ht=Mt[Rt];w.format!==pi?Pt!==null?X?St&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ht.width,Ht.height,Pt,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,Nt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,0,0,Ht.width,Ht.height,Pt,_t,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt,Nt,Ht.width,Ht.height,0,Pt,_t,Ht.data)}}}else{if(Mt=w.mipmaps,X&&yt){Mt.length>0&&It++;const ft=vt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Nt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(mt){X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Et[ft].width,Et[ft].height,Pt,_t,Et[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Nt,Et[ft].width,Et[ft].height,0,Pt,_t,Et[ft].data);for(let Rt=0;Rt<Mt.length;Rt++){const ne=Mt[Rt].image[ft].image;X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,ne.width,ne.height,Pt,_t,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,Nt,ne.width,ne.height,0,Pt,_t,ne.data)}}else{X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Pt,_t,Et[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Nt,Pt,_t,Et[ft]);for(let Rt=0;Rt<Mt.length;Rt++){const Ht=Mt[Rt];X?St&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,0,0,Pt,_t,Ht.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt+1,Nt,Pt,_t,Ht.image[ft])}}}f(w)&&l(n.TEXTURE_CUBE_MAP),ot.__version=dt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function tt(D,w,Z,rt,dt,ot){const wt=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),At=_(Z.internalFormat,wt,xt,Z.colorSpace),Ut=i.get(w),mt=i.get(Z);if(mt.__renderTarget=w,!Ut.__hasExternalTextures){const Et=Math.max(1,w.width>>ot),Ft=Math.max(1,w.height>>ot);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,At,Et,Ft,w.depth,0,wt,xt,null):e.texImage2D(dt,ot,At,Et,Ft,0,wt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,dt,mt.__webglTexture,0,st(w)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,dt,mt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(D,w,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){const rt=w.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,ot=M(w.stencilBuffer,dt),wt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=st(w);H(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,ot,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,ot,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ot,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,D)}else{const rt=w.textures;for(let dt=0;dt<rt.length;dt++){const ot=rt[dt],wt=r.convert(ot.format,ot.colorSpace),xt=r.convert(ot.type),At=_(ot.internalFormat,wt,xt,ot.colorSpace),Ut=st(w);Z&&H(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,At,w.width,w.height):H(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,At,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,At,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=i.get(w.depthTexture);rt.__renderTarget=w,(!rt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),P(w.depthTexture,0);const dt=rt.__webglTexture,ot=st(w);if(w.depthTexture.format===La)H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(w.depthTexture.format===Ia)H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function gt(D){const w=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const rt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){const dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=rt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const rt=D.texture.mipmaps;rt&&rt.length>0?it(w.__webglFramebuffer[0],D):it(w.__webglFramebuffer,D)}else if(Z){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=n.createRenderbuffer(),lt(w.__webglDepthbuffer[rt],D,!1);else{const dt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ot)}}else{const rt=D.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),lt(w.__webglDepthbuffer,D,!1);else{const dt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ot)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(D,w,Z){const rt=i.get(D);w!==void 0&&tt(rt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&gt(D)}function k(D){const w=D.texture,Z=i.get(D),rt=i.get(w);D.addEventListener("dispose",T);const dt=D.textures,ot=D.isWebGLCubeRenderTarget===!0,wt=dt.length>1;if(wt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=w.version,o.memory.textures++),ot){Z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[xt]=[];for(let At=0;At<w.mipmaps.length;At++)Z.__webglFramebuffer[xt][At]=n.createFramebuffer()}else Z.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)Z.__webglFramebuffer[xt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(wt)for(let xt=0,At=dt.length;xt<At;xt++){const Ut=i.get(dt[xt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&H(D)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){const At=dt[xt];Z.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt]);const Ut=r.convert(At.format,At.colorSpace),mt=r.convert(At.type),Et=_(At.internalFormat,Ut,mt,At.colorSpace,D.isXRRenderTarget===!0),Ft=st(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Et,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Y(n.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)tt(Z.__webglFramebuffer[xt][At],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,At);else tt(Z.__webglFramebuffer[xt],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);f(w)&&l(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let xt=0,At=dt.length;xt<At;xt++){const Ut=dt[xt],mt=i.get(Ut);let Et=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Et=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,mt.__webglTexture),Y(Et,Ut),tt(Z.__webglFramebuffer,D,Ut,n.COLOR_ATTACHMENT0+xt,Et,0),f(Ut)&&l(Et)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),Y(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)tt(Z.__webglFramebuffer[At],D,w,n.COLOR_ATTACHMENT0,xt,At);else tt(Z.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,xt,0);f(w)&&l(xt),e.unbindTexture()}D.depthBuffer&&gt(D)}function Lt(D){const w=D.textures;for(let Z=0,rt=w.length;Z<rt;Z++){const dt=w[Z];if(f(dt)){const ot=S(D),wt=i.get(dt).__webglTexture;e.bindTexture(ot,wt),l(ot),e.unbindTexture()}}}const F=[],G=[];function z(D){if(D.samples>0){if(H(D)===!1){const w=D.textures,Z=D.width,rt=D.height;let dt=n.COLOR_BUFFER_BIT;const ot=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(D),xt=w.length>1;if(xt)for(let Ut=0;Ut<w.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const At=D.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ut=0;Ut<w.length;Ut++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Ut]);const mt=i.get(w[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,dt,n.NEAREST),h===!0&&(F.length=0,G.length=0,F.push(n.COLOR_ATTACHMENT0+Ut),D.depthBuffer&&D.resolveDepthBuffer===!1&&(F.push(ot),G.push(ot),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Ut=0;Ut<w.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Ut]);const mt=i.get(w[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function H(D){const w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function W(D){const w=o.render.frame;p.get(D)!==w&&(p.set(D,w),D.update())}function pt(D,w){const Z=D.colorSpace,rt=D.format,dt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Do&&Z!==ws&&(ae.getTransfer(Z)===de?(rt!==pi||dt!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=Dt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=H}function EM(n,t){function e(i,s=ws){let r;const o=ae.getTransfer(s);if(i===ki)return n.UNSIGNED_BYTE;if(i===Tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Au)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xp)return n.BYTE;if(i===Mp)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===wu)return n.INT;if(i===Er)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Ba)return n.HALF_FLOAT;if(i===bp)return n.ALPHA;if(i===Sp)return n.RGB;if(i===pi)return n.RGBA;if(i===La)return n.DEPTH_COMPONENT;if(i===Ia)return n.DEPTH_STENCIL;if(i===Ru)return n.RED;if(i===Cu)return n.RED_INTEGER;if(i===Ep)return n.RG;if(i===Pu)return n.RG_INTEGER;if(i===Du)return n.RGBA_INTEGER;if(i===Fc||i===Oc||i===zc||i===Bc)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Uh||i===Nh||i===kh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fh||i===Oh||i===zh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fh||i===Oh)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bh||i===Hh||i===Vh||i===Gh||i===Wh||i===Xh||i===$h||i===qh||i===Yh||i===jh||i===Zh||i===Kh||i===Jh||i===Qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tu||i===eu||i===nu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tu)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===su||i===ru||i===ou)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Da?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const wM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`;class AM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Hp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ks({vertexShader:wM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Ha(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RM extends Ar{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",h=1,c=null,p=null,m=null,u=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",f=new AM,l={},S=e.getContextAttributes();let _=null,M=null;const y=[],v=[],T=new Gt;let C=null;const A=new Xn;A.viewport=new ke;const E=new Xn;E.viewport=new ke;const b=[A,E],R=new Y1;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=y[q];return $===void 0&&($=new Wl,y[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=y[q];return $===void 0&&($=new Wl,y[q]=$),$.getGripSpace()},this.getHand=function(q){let $=y[q];return $===void 0&&($=new Wl,y[q]=$),$.getHandSpace()};function P(q){const $=v.indexOf(q.inputSource);if($===-1)return;const tt=y[$];tt!==void 0&&(tt.update(q.inputSource,q.frame,c||o),tt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",B);for(let q=0;q<y.length;q++){const $=v[q];$!==null&&(v[q]=null,y[q].disconnect($))}I=null,U=null,f.reset();for(const q in l)delete l[q];t.setRenderTarget(_),d=null,u=null,m=null,s=null,M=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",O),s.addEventListener("inputsourceschange",B),S.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,lt=null,it=null;S.depth&&(it=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=S.stencil?Ia:La,lt=S.stencil?Da:Er);const gt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Tr(u.textureWidth,u.textureHeight,{format:pi,type:ki,depthTexture:new Bp(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const tt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Tr(d.framebufferWidth,d.framebufferHeight,{format:pi,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function B(q){for(let $=0;$<q.removed.length;$++){const tt=q.removed[$],lt=v.indexOf(tt);lt>=0&&(v[lt]=null,y[lt].disconnect(tt))}for(let $=0;$<q.added.length;$++){const tt=q.added[$];let lt=v.indexOf(tt);if(lt===-1){for(let gt=0;gt<y.length;gt++)if(gt>=v.length){v.push(tt),lt=gt;break}else if(v[gt]===null){v[gt]=tt,lt=gt;break}if(lt===-1)break}const it=y[lt];it&&it.connect(tt)}}const N=new nt,V=new nt;function j(q,$,tt){N.setFromMatrixPosition($.matrixWorld),V.setFromMatrixPosition(tt.matrixWorld);const lt=N.distanceTo(V),it=$.projectionMatrix.elements,gt=tt.projectionMatrix.elements,Dt=it[14]/(it[10]-1),k=it[14]/(it[10]+1),Lt=(it[9]+1)/it[5],F=(it[9]-1)/it[5],G=(it[8]-1)/it[0],z=(gt[8]+1)/gt[0],st=Dt*G,H=Dt*z,W=lt/(-G+z),pt=W*-G;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pt),q.translateZ(W),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),it[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const vt=Dt+W,D=k+W,w=st-pt,Z=H+(lt-pt),rt=Lt*k/D*vt,dt=F*k/D*vt;q.projectionMatrix.makePerspective(w,Z,rt,dt,vt,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Q(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,tt=q.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(tt=f.depthFar)),R.near=E.near=A.near=$,R.far=E.far=A.far=tt,(I!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,U=R.far),R.layers.mask=q.layers.mask|6,A.layers.mask=R.layers.mask&3,E.layers.mask=R.layers.mask&5;const lt=q.parent,it=R.cameras;Q(R,lt);for(let gt=0;gt<it.length;gt++)Q(it[gt],lt);it.length===2?j(R,A,E):R.projectionMatrix.copy(A.projectionMatrix),Y(q,R,lt)};function Y(q,$,tt){tt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(tt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ua*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return h},this.setFoveation=function(q){h=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(R)},this.getCameraTexture=function(q){return l[q]};let K=null;function ut(q,$){if(p=$.getViewerPose(c||o),g=$,p!==null){const tt=p.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let lt=!1;tt.length!==R.cameras.length&&(R.cameras.length=0,lt=!0);for(let k=0;k<tt.length;k++){const Lt=tt[k];let F=null;if(d!==null)F=d.getViewport(Lt);else{const z=m.getViewSubImage(u,Lt);F=z.viewport,k===0&&(t.setRenderTargetTextures(M,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(M))}let G=b[k];G===void 0&&(G=new Xn,G.layers.enable(k),G.viewport=new ke,b[k]=G),G.matrix.fromArray(Lt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Lt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(F.x,F.y,F.width,F.height),k===0&&(R.matrix.copy(G.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),lt===!0&&R.cameras.push(G)}const it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=i.getBinding();const k=m.getDepthInformation(tt[0]);k&&k.isValid&&k.texture&&f.init(k,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),m=i.getBinding();for(let k=0;k<tt.length;k++){const Lt=tt[k].camera;if(Lt){let F=l[Lt];F||(F=new Hp,l[Lt]=F);const G=m.getCameraImage(Lt);F.sourceTexture=G}}}}for(let tt=0;tt<y.length;tt++){const lt=v[tt],it=y[tt];lt!==null&&it!==void 0&&it.update(lt,$,c||o)}K&&K(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const ht=new Wp;ht.setAnimationLoop(ut),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const qs=new Fi,CM=new xe;function PM(n,t){function e(f,l){f.matrixAutoUpdate===!0&&f.updateMatrix(),l.value.copy(f.matrix)}function i(f,l){l.color.getRGB(f.fogColor.value,Ip(n)),l.isFog?(f.fogNear.value=l.near,f.fogFar.value=l.far):l.isFogExp2&&(f.fogDensity.value=l.density)}function s(f,l,S,_,M){l.isMeshBasicMaterial||l.isMeshLambertMaterial?r(f,l):l.isMeshToonMaterial?(r(f,l),m(f,l)):l.isMeshPhongMaterial?(r(f,l),p(f,l)):l.isMeshStandardMaterial?(r(f,l),u(f,l),l.isMeshPhysicalMaterial&&d(f,l,M)):l.isMeshMatcapMaterial?(r(f,l),g(f,l)):l.isMeshDepthMaterial?r(f,l):l.isMeshDistanceMaterial?(r(f,l),x(f,l)):l.isMeshNormalMaterial?r(f,l):l.isLineBasicMaterial?(o(f,l),l.isLineDashedMaterial&&a(f,l)):l.isPointsMaterial?h(f,l,S,_):l.isSpriteMaterial?c(f,l):l.isShadowMaterial?(f.color.value.copy(l.color),f.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(f,l){f.opacity.value=l.opacity,l.color&&f.diffuse.value.copy(l.color),l.emissive&&f.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(f.map.value=l.map,e(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,e(l.alphaMap,f.alphaMapTransform)),l.bumpMap&&(f.bumpMap.value=l.bumpMap,e(l.bumpMap,f.bumpMapTransform),f.bumpScale.value=l.bumpScale,l.side===An&&(f.bumpScale.value*=-1)),l.normalMap&&(f.normalMap.value=l.normalMap,e(l.normalMap,f.normalMapTransform),f.normalScale.value.copy(l.normalScale),l.side===An&&f.normalScale.value.negate()),l.displacementMap&&(f.displacementMap.value=l.displacementMap,e(l.displacementMap,f.displacementMapTransform),f.displacementScale.value=l.displacementScale,f.displacementBias.value=l.displacementBias),l.emissiveMap&&(f.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,f.emissiveMapTransform)),l.specularMap&&(f.specularMap.value=l.specularMap,e(l.specularMap,f.specularMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest);const S=t.get(l),_=S.envMap,M=S.envMapRotation;_&&(f.envMap.value=_,qs.copy(M),qs.x*=-1,qs.y*=-1,qs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),f.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(qs)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=l.reflectivity,f.ior.value=l.ior,f.refractionRatio.value=l.refractionRatio),l.lightMap&&(f.lightMap.value=l.lightMap,f.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,f.lightMapTransform)),l.aoMap&&(f.aoMap.value=l.aoMap,f.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,f.aoMapTransform))}function o(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,l.map&&(f.map.value=l.map,e(l.map,f.mapTransform))}function a(f,l){f.dashSize.value=l.dashSize,f.totalSize.value=l.dashSize+l.gapSize,f.scale.value=l.scale}function h(f,l,S,_){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.size.value=l.size*S,f.scale.value=_*.5,l.map&&(f.map.value=l.map,e(l.map,f.uvTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,e(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function c(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.rotation.value=l.rotation,l.map&&(f.map.value=l.map,e(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,e(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function p(f,l){f.specular.value.copy(l.specular),f.shininess.value=Math.max(l.shininess,1e-4)}function m(f,l){l.gradientMap&&(f.gradientMap.value=l.gradientMap)}function u(f,l){f.metalness.value=l.metalness,l.metalnessMap&&(f.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,f.metalnessMapTransform)),f.roughness.value=l.roughness,l.roughnessMap&&(f.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,f.roughnessMapTransform)),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)}function d(f,l,S){f.ior.value=l.ior,l.sheen>0&&(f.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),f.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(f.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,f.sheenColorMapTransform)),l.sheenRoughnessMap&&(f.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,f.sheenRoughnessMapTransform))),l.clearcoat>0&&(f.clearcoat.value=l.clearcoat,f.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(f.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,f.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(f.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===An&&f.clearcoatNormalScale.value.negate())),l.dispersion>0&&(f.dispersion.value=l.dispersion),l.iridescence>0&&(f.iridescence.value=l.iridescence,f.iridescenceIOR.value=l.iridescenceIOR,f.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(f.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,f.iridescenceMapTransform)),l.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),l.transmission>0&&(f.transmission.value=l.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),l.transmissionMap&&(f.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,f.transmissionMapTransform)),f.thickness.value=l.thickness,l.thicknessMap&&(f.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=l.attenuationDistance,f.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(f.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(f.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=l.specularIntensity,f.specularColor.value.copy(l.specularColor),l.specularColorMap&&(f.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,f.specularColorMapTransform)),l.specularIntensityMap&&(f.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,l){l.matcap&&(f.matcap.value=l.matcap)}function x(f,l){const S=t.get(l).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(S,_){const M=_.program;i.uniformBlockBinding(S,M)}function c(S,_){let M=s[S.id];M===void 0&&(g(S),M=p(S),s[S.id]=M,S.addEventListener("dispose",f));const y=_.program;i.updateUBOMapping(S,y);const v=t.render.frame;r[S.id]!==v&&(u(S),r[S.id]=v)}function p(S){const _=m();S.__bindingPointIndex=_;const M=n.createBuffer(),y=S.__size,v=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function m(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const _=s[S.id],M=S.uniforms,y=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let v=0,T=M.length;v<T;v++){const C=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,E=C.length;A<E;A++){const b=C[A];if(d(b,v,A,y)===!0){const R=b.__offset,I=Array.isArray(b.value)?b.value:[b.value];let U=0;for(let P=0;P<I.length;P++){const O=I[P],B=x(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+U,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,U),U+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,_,M,y){const v=S.value,T=_+"_"+M;if(y[T]===void 0)return typeof v=="number"||typeof v=="boolean"?y[T]=v:y[T]=v.clone(),!0;{const C=y[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return y[T]=v,!0}else if(C.equals(v)===!1)return C.copy(v),!0}return!1}function g(S){const _=S.uniforms;let M=0;const y=16;for(let T=0,C=_.length;T<C;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let E=0,b=A.length;E<b;E++){const R=A[E],I=Array.isArray(R.value)?R.value:[R.value];for(let U=0,P=I.length;U<P;U++){const O=I[U],B=x(O),N=M%y,V=N%B.boundary,j=N+V;M+=V,j!==0&&y-j<B.storage&&(M+=y-j),R.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=B.storage}}}const v=M%y;return v>0&&(M+=y-v),S.__size=M,S.__cache={},this}function x(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function f(S){const _=S.target;_.removeEventListener("dispose",f);const M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function l(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:h,update:c,dispose:l}}class LM{constructor(t={}){const{canvas:e=h1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let f=null,l=null;const S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let y=!1;this._outputColorSpace=_n;let v=0,T=0,C=null,A=-1,E=null;const b=new ke,R=new ke;let I=null;const U=new Xt(0);let P=0,O=e.width,B=e.height,N=1,V=null,j=null;const Q=new ke(0,0,O,B),Y=new ke(0,0,O,B);let K=!1;const ut=new ku;let ht=!1,q=!1;const $=new xe,tt=new nt,lt=new ke,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Dt(){return C===null?N:1}let k=i;function Lt(L,J){return e.getContext(L,J)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bu}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),k===null){const J="webgl2";if(k=Lt(J,L),k===null)throw Lt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let F,G,z,st,H,W,pt,vt,D,w,Z,rt,dt,ot,wt,xt,At,Ut,mt,Et,Ft,Pt,_t,Nt;function X(){F=new V2(k),F.init(),Pt=new EM(k,F),G=new N2(k,F,t,Pt),z=new bM(k,F),G.reversedDepthBuffer&&u&&z.buffers.depth.setReversed(!0),st=new X2(k),H=new lM,W=new SM(k,F,z,H,G,Pt,st),pt=new F2(M),vt=new H2(M),D=new K1(k),_t=new I2(k,D),w=new G2(k,D,st,_t),Z=new q2(k,w,D,st),mt=new $2(k,G,W),xt=new k2(H),rt=new cM(M,pt,vt,F,G,_t,xt),dt=new PM(M,H),ot=new uM,wt=new _M(F),Ut=new L2(M,pt,vt,z,Z,d,h),At=new vM(M,Z,G),Nt=new DM(k,st,G,z),Et=new U2(k,F,st),Ft=new W2(k,F,st),st.programs=rt.programs,M.capabilities=G,M.extensions=F,M.properties=H,M.renderLists=ot,M.shadowMap=At,M.state=z,M.info=st}X();const yt=new RM(M,k);this.xr=yt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const L=F.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=F.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(O,B,!1))},this.getSize=function(L){return L.set(O,B)},this.setSize=function(L,J,at=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=L,B=J,e.width=Math.floor(L*N),e.height=Math.floor(J*N),at===!0&&(e.style.width=L+"px",e.style.height=J+"px"),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(O*N,B*N).floor()},this.setDrawingBufferSize=function(L,J,at){O=L,B=J,N=at,e.width=Math.floor(L*at),e.height=Math.floor(J*at),this.setViewport(0,0,L,J)},this.getCurrentViewport=function(L){return L.copy(b)},this.getViewport=function(L){return L.copy(Q)},this.setViewport=function(L,J,at,ct){L.isVector4?Q.set(L.x,L.y,L.z,L.w):Q.set(L,J,at,ct),z.viewport(b.copy(Q).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(Y)},this.setScissor=function(L,J,at,ct){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,J,at,ct),z.scissor(R.copy(Y).multiplyScalar(N).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(L){z.setScissorTest(K=L)},this.setOpaqueSort=function(L){V=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,at=!0){let ct=0;if(L){let et=!1;if(C!==null){const bt=C.texture.format;et=bt===Du||bt===Pu||bt===Cu}if(et){const bt=C.texture.type,Ct=bt===ki||bt===Er||bt===Pa||bt===Da||bt===Tu||bt===Au,Ot=Ut.getClearColor(),kt=Ut.getClearAlpha(),Wt=Ot.r,$t=Ot.g,Bt=Ot.b;Ct?(g[0]=Wt,g[1]=$t,g[2]=Bt,g[3]=kt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Wt,x[1]=$t,x[2]=Bt,x[3]=kt,k.clearBufferiv(k.COLOR,0,x))}else ct|=k.COLOR_BUFFER_BIT}J&&(ct|=k.DEPTH_BUFFER_BIT),at&&(ct|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ut.dispose(),ot.dispose(),wt.dispose(),H.dispose(),pt.dispose(),vt.dispose(),Z.dispose(),_t.dispose(),Nt.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Yt),yt.removeEventListener("sessionend",se),Le.stop()};function St(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const L=st.autoReset,J=At.enabled,at=At.autoUpdate,ct=At.needsUpdate,et=At.type;X(),st.autoReset=L,At.enabled=J,At.autoUpdate=at,At.needsUpdate=ct,At.type=et}function Mt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ft(L){const J=L.target;J.removeEventListener("dispose",ft),Rt(J)}function Rt(L){Ht(L),H.remove(L)}function Ht(L){const J=H.get(L).programs;J!==void 0&&(J.forEach(function(at){rt.releaseProgram(at)}),L.isShaderMaterial&&rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,at,ct,et,bt){J===null&&(J=it);const Ct=et.isMesh&&et.matrixWorld.determinant()<0,Ot=Bs(L,J,at,ct,et);z.setMaterial(ct,Ct);let kt=at.index,Wt=1;if(ct.wireframe===!0){if(kt=w.getWireframeAttribute(at),kt===void 0)return;Wt=2}const $t=at.drawRange,Bt=at.attributes.position;let ee=$t.start*Wt,he=($t.start+$t.count)*Wt;bt!==null&&(ee=Math.max(ee,bt.start*Wt),he=Math.min(he,(bt.start+bt.count)*Wt)),kt!==null?(ee=Math.max(ee,0),he=Math.min(he,kt.count)):Bt!=null&&(ee=Math.max(ee,0),he=Math.min(he,Bt.count));const Ie=he-ee;if(Ie<0||Ie===1/0)return;_t.setup(et,ct,Ot,at,kt);let Me,pe=Et;if(kt!==null&&(Me=D.get(kt),pe=Ft,pe.setIndex(Me)),et.isMesh)ct.wireframe===!0?(z.setLineWidth(ct.wireframeLinewidth*Dt()),pe.setMode(k.LINES)):pe.setMode(k.TRIANGLES);else if(et.isLine){let Vt=ct.linewidth;Vt===void 0&&(Vt=1),z.setLineWidth(Vt*Dt()),et.isLineSegments?pe.setMode(k.LINES):et.isLineLoop?pe.setMode(k.LINE_LOOP):pe.setMode(k.LINE_STRIP)}else et.isPoints?pe.setMode(k.POINTS):et.isSprite&&pe.setMode(k.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Na("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Vt=et._multiDrawStarts,Ae=et._multiDrawCounts,re=et._multiDrawCount,Rn=kt?D.get(kt).bytesPerElement:1,Nr=H.get(ct).currentProgram.getUniforms();for(let Cn=0;Cn<re;Cn++)Nr.setValue(k,"_gl_DrawID",Cn),pe.render(Vt[Cn]/Rn,Ae[Cn])}else if(et.isInstancedMesh)pe.renderInstances(ee,Ie,et.count);else if(at.isInstancedBufferGeometry){const Vt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ae=Math.min(at.instanceCount,Vt);pe.renderInstances(ee,Ie,Ae)}else pe.render(ee,Ie)};function ne(L,J,at){L.transparent===!0&&L.side===ai&&L.forceSinglePass===!1?(L.side=An,L.needsUpdate=!0,rs(L,J,at),L.side=Ns,L.needsUpdate=!0,rs(L,J,at),L.side=ai):rs(L,J,at)}this.compile=function(L,J,at=null){at===null&&(at=L),l=wt.get(at),l.init(J),_.push(l),at.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(l.pushLight(et),et.castShadow&&l.pushShadow(et))}),L!==at&&L.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(l.pushLight(et),et.castShadow&&l.pushShadow(et))}),l.setupLights();const ct=new Set;return L.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const bt=et.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){const Ot=bt[Ct];ne(Ot,at,et),ct.add(Ot)}else ne(bt,at,et),ct.add(bt)}),l=_.pop(),ct},this.compileAsync=function(L,J,at=null){const ct=this.compile(L,J,at);return new Promise(et=>{function bt(){if(ct.forEach(function(Ct){H.get(Ct).currentProgram.isReady()&&ct.delete(Ct)}),ct.size===0){et(L);return}setTimeout(bt,10)}F.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Kt=null;function We(L){Kt&&Kt(L)}function Yt(){Le.stop()}function se(){Le.start()}const Le=new Wp;Le.setAnimationLoop(We),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(L){Kt=L,yt.setAnimationLoop(L),L===null?Le.stop():Le.start()},yt.addEventListener("sessionstart",Yt),yt.addEventListener("sessionend",se),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(J),J=yt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,J,C),l=wt.get(L,_.length),l.init(J),_.push(l),$.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ut.setFromProjectionMatrix($,Ni,J.reversedDepth),q=this.localClippingEnabled,ht=xt.init(this.clippingPlanes,q),f=ot.get(L,S.length),f.init(),S.push(f),yt.enabled===!0&&yt.isPresenting===!0){const bt=M.xr.getDepthSensingMesh();bt!==null&&jn(bt,J,-1/0,M.sortObjects)}jn(L,J,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(V,j),gt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,gt&&Ut.addToRenderList(f,L),this.info.render.frame++,ht===!0&&xt.beginShadows();const at=l.state.shadowsArray;At.render(at,L,J),ht===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=f.opaque,et=f.transmissive;if(l.setupLights(),J.isArrayCamera){const bt=J.cameras;if(et.length>0)for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){const kt=bt[Ct];Zn(ct,et,L,kt)}gt&&Ut.render(L);for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){const kt=bt[Ct];yn(f,L,kt,kt.viewport)}}else et.length>0&&Zn(ct,et,L,J),gt&&Ut.render(L),yn(f,L,J);C!==null&&T===0&&(W.updateMultisampleRenderTarget(C),W.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(M,L,J),_t.resetDefaultState(),A=-1,E=null,_.pop(),_.length>0?(l=_[_.length-1],ht===!0&&xt.setGlobalState(M.clippingPlanes,l.state.camera)):l=null,S.pop(),S.length>0?f=S[S.length-1]:f=null};function jn(L,J,at,ct){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)at=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)l.pushLight(L),L.castShadow&&l.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ut.intersectsSprite(L)){ct&&lt.setFromMatrixPosition(L.matrixWorld).applyMatrix4($);const Ct=Z.update(L),Ot=L.material;Ot.visible&&f.push(L,Ct,Ot,at,lt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ut.intersectsObject(L))){const Ct=Z.update(L),Ot=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),lt.copy(L.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),lt.copy(Ct.boundingSphere.center)),lt.applyMatrix4(L.matrixWorld).applyMatrix4($)),Array.isArray(Ot)){const kt=Ct.groups;for(let Wt=0,$t=kt.length;Wt<$t;Wt++){const Bt=kt[Wt],ee=Ot[Bt.materialIndex];ee&&ee.visible&&f.push(L,Ct,ee,at,lt.z,Bt)}}else Ot.visible&&f.push(L,Ct,Ot,at,lt.z,null)}}const bt=L.children;for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++)jn(bt[Ct],J,at,ct)}function yn(L,J,at,ct){const et=L.opaque,bt=L.transmissive,Ct=L.transparent;l.setupLightsView(at),ht===!0&&xt.setGlobalState(M.clippingPlanes,at),ct&&z.viewport(b.copy(ct)),et.length>0&&_i(et,J,at),bt.length>0&&_i(bt,J,at),Ct.length>0&&_i(Ct,J,at),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Zn(L,J,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[ct.id]===void 0&&(l.state.transmissionRenderTarget[ct.id]=new Tr(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?Ba:ki,minFilter:xr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const bt=l.state.transmissionRenderTarget[ct.id],Ct=ct.viewport||b;bt.setSize(Ct.z*M.transmissionResolutionScale,Ct.w*M.transmissionResolutionScale);const Ot=M.getRenderTarget(),kt=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(bt),M.getClearColor(U),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),gt&&Ut.render(at);const $t=M.toneMapping;M.toneMapping=Ls;const Bt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),l.setupLightsView(ct),ht===!0&&xt.setGlobalState(M.clippingPlanes,ct),_i(L,at,ct),W.updateMultisampleRenderTarget(bt),W.updateRenderTargetMipmap(bt),F.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let he=0,Ie=J.length;he<Ie;he++){const Me=J[he],pe=Me.object,Vt=Me.geometry,Ae=Me.material,re=Me.group;if(Ae.side===ai&&pe.layers.test(ct.layers)){const Rn=Ae.side;Ae.side=An,Ae.needsUpdate=!0,Dr(pe,at,ct,Vt,Ae,re),Ae.side=Rn,Ae.needsUpdate=!0,ee=!0}}ee===!0&&(W.updateMultisampleRenderTarget(bt),W.updateRenderTargetMipmap(bt))}M.setRenderTarget(Ot,kt,Wt),M.setClearColor(U,P),Bt!==void 0&&(ct.viewport=Bt),M.toneMapping=$t}function _i(L,J,at){const ct=J.isScene===!0?J.overrideMaterial:null;for(let et=0,bt=L.length;et<bt;et++){const Ct=L[et],Ot=Ct.object,kt=Ct.geometry,Wt=Ct.group;let $t=Ct.material;$t.allowOverride===!0&&ct!==null&&($t=ct),Ot.layers.test(at.layers)&&Dr(Ot,J,at,kt,$t,Wt)}}function Dr(L,J,at,ct,et,bt){L.onBeforeRender(M,J,at,ct,et,bt),L.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),et.onBeforeRender(M,J,at,ct,L,bt),et.transparent===!0&&et.side===ai&&et.forceSinglePass===!1?(et.side=An,et.needsUpdate=!0,M.renderBufferDirect(at,J,ct,et,L,bt),et.side=Ns,et.needsUpdate=!0,M.renderBufferDirect(at,J,ct,et,L,bt),et.side=ai):M.renderBufferDirect(at,J,ct,et,L,bt),L.onAfterRender(M,J,at,ct,et,bt)}function rs(L,J,at){J.isScene!==!0&&(J=it);const ct=H.get(L),et=l.state.lights,bt=l.state.shadowsArray,Ct=et.state.version,Ot=rt.getParameters(L,et.state,bt,J,at),kt=rt.getProgramCacheKey(Ot);let Wt=ct.programs;ct.environment=L.isMeshStandardMaterial?J.environment:null,ct.fog=J.fog,ct.envMap=(L.isMeshStandardMaterial?vt:pt).get(L.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",ft),Wt=new Map,ct.programs=Wt);let $t=Wt.get(kt);if($t!==void 0){if(ct.currentProgram===$t&&ct.lightsStateVersion===Ct)return Va(L,Ot),$t}else Ot.uniforms=rt.getUniforms(L),L.onBeforeCompile(Ot,M),$t=rt.acquireProgram(Ot,kt),Wt.set(kt,$t),ct.uniforms=Ot.uniforms;const Bt=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Bt.clippingPlanes=xt.uniform),Va(L,Ot),ct.needsLights=Ir(L),ct.lightsStateVersion=Ct,ct.needsLights&&(Bt.ambientLightColor.value=et.state.ambient,Bt.lightProbe.value=et.state.probe,Bt.directionalLights.value=et.state.directional,Bt.directionalLightShadows.value=et.state.directionalShadow,Bt.spotLights.value=et.state.spot,Bt.spotLightShadows.value=et.state.spotShadow,Bt.rectAreaLights.value=et.state.rectArea,Bt.ltc_1.value=et.state.rectAreaLTC1,Bt.ltc_2.value=et.state.rectAreaLTC2,Bt.pointLights.value=et.state.point,Bt.pointLightShadows.value=et.state.pointShadow,Bt.hemisphereLights.value=et.state.hemi,Bt.directionalShadowMap.value=et.state.directionalShadowMap,Bt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Bt.spotShadowMap.value=et.state.spotShadowMap,Bt.spotLightMatrix.value=et.state.spotLightMatrix,Bt.spotLightMap.value=et.state.spotLightMap,Bt.pointShadowMap.value=et.state.pointShadowMap,Bt.pointShadowMatrix.value=et.state.pointShadowMatrix),ct.currentProgram=$t,ct.uniformsList=null,$t}function Oo(L){if(L.uniformsList===null){const J=L.currentProgram.getUniforms();L.uniformsList=Hc.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function Va(L,J){const at=H.get(L);at.outputColorSpace=J.outputColorSpace,at.batching=J.batching,at.batchingColor=J.batchingColor,at.instancing=J.instancing,at.instancingColor=J.instancingColor,at.instancingMorph=J.instancingMorph,at.skinning=J.skinning,at.morphTargets=J.morphTargets,at.morphNormals=J.morphNormals,at.morphColors=J.morphColors,at.morphTargetsCount=J.morphTargetsCount,at.numClippingPlanes=J.numClippingPlanes,at.numIntersection=J.numClipIntersection,at.vertexAlphas=J.vertexAlphas,at.vertexTangents=J.vertexTangents,at.toneMapping=J.toneMapping}function Bs(L,J,at,ct,et){J.isScene!==!0&&(J=it),W.resetTextureUnits();const bt=J.fog,Ct=ct.isMeshStandardMaterial?J.environment:null,Ot=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Do,kt=(ct.isMeshStandardMaterial?vt:pt).get(ct.envMap||Ct),Wt=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,$t=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Bt=!!at.morphAttributes.position,ee=!!at.morphAttributes.normal,he=!!at.morphAttributes.color;let Ie=Ls;ct.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ie=M.toneMapping);const Me=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,pe=Me!==void 0?Me.length:0,Vt=H.get(ct),Ae=l.state.lights;if(ht===!0&&(q===!0||L!==E)){const un=L===E&&ct.id===A;xt.setState(ct,L,un)}let re=!1;ct.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ae.state.version||Vt.outputColorSpace!==Ot||et.isBatchedMesh&&Vt.batching===!1||!et.isBatchedMesh&&Vt.batching===!0||et.isBatchedMesh&&Vt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Vt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Vt.instancing===!1||!et.isInstancedMesh&&Vt.instancing===!0||et.isSkinnedMesh&&Vt.skinning===!1||!et.isSkinnedMesh&&Vt.skinning===!0||et.isInstancedMesh&&Vt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Vt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Vt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Vt.instancingMorph===!1&&et.morphTexture!==null||Vt.envMap!==kt||ct.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==xt.numPlanes||Vt.numIntersection!==xt.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==$t||Vt.morphTargets!==Bt||Vt.morphNormals!==ee||Vt.morphColors!==he||Vt.toneMapping!==Ie||Vt.morphTargetsCount!==pe)&&(re=!0):(re=!0,Vt.__version=ct.version);let Rn=Vt.currentProgram;re===!0&&(Rn=rs(ct,J,et));let Nr=!1,Cn=!1,Bo=!1;const Re=Rn.getUniforms(),zn=Vt.uniforms;if(z.useProgram(Rn.program)&&(Nr=!0,Cn=!0,Bo=!0),ct.id!==A&&(A=ct.id,Cn=!0),Nr||E!==L){z.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Re.setValue(k,"projectionMatrix",L.projectionMatrix),Re.setValue(k,"viewMatrix",L.matrixWorldInverse);const bn=Re.map.cameraPosition;bn!==void 0&&bn.setValue(k,tt.setFromMatrixPosition(L.matrixWorld)),G.logarithmicDepthBuffer&&Re.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Re.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,Cn=!0,Bo=!0)}if(et.isSkinnedMesh){Re.setOptional(k,et,"bindMatrix"),Re.setOptional(k,et,"bindMatrixInverse");const un=et.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Re.setValue(k,"boneTexture",un.boneTexture,W))}et.isBatchedMesh&&(Re.setOptional(k,et,"batchingTexture"),Re.setValue(k,"batchingTexture",et._matricesTexture,W),Re.setOptional(k,et,"batchingIdTexture"),Re.setValue(k,"batchingIdTexture",et._indirectTexture,W),Re.setOptional(k,et,"batchingColorTexture"),et._colorsTexture!==null&&Re.setValue(k,"batchingColorTexture",et._colorsTexture,W));const Bn=at.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&mt.update(et,at,Rn),(Cn||Vt.receiveShadow!==et.receiveShadow)&&(Vt.receiveShadow=et.receiveShadow,Re.setValue(k,"receiveShadow",et.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(zn.envMap.value=kt,zn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&J.environment!==null&&(zn.envMapIntensity.value=J.environmentIntensity),Cn&&(Re.setValue(k,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&Lr(zn,Bo),bt&&ct.fog===!0&&dt.refreshFogUniforms(zn,bt),dt.refreshMaterialUniforms(zn,ct,N,B,l.state.transmissionRenderTarget[L.id]),Hc.upload(k,Oo(Vt),zn,W)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Hc.upload(k,Oo(Vt),zn,W),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Re.setValue(k,"center",et.center),Re.setValue(k,"modelViewMatrix",et.modelViewMatrix),Re.setValue(k,"normalMatrix",et.normalMatrix),Re.setValue(k,"modelMatrix",et.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const un=ct.uniformsGroups;for(let bn=0,Ml=un.length;bn<Ml;bn++){const Hs=un[bn];Nt.update(Hs,Rn),Nt.bind(Hs,Rn)}}return Rn}function Lr(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Ir(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,J,at){const ct=H.get(L);ct.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),H.get(L.texture).__webglTexture=J,H.get(L.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:at,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){const at=H.get(L);at.__webglFramebuffer=J,at.__useDefaultFramebuffer=J===void 0};const zo=k.createFramebuffer();this.setRenderTarget=function(L,J=0,at=0){C=L,v=J,T=at;let ct=!0,et=null,bt=!1,Ct=!1;if(L){const kt=H.get(L);if(kt.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(k.FRAMEBUFFER,null),ct=!1;else if(kt.__webglFramebuffer===void 0)W.setupRenderTarget(L);else if(kt.__hasExternalTextures)W.rebindTextures(L,H.get(L.texture).__webglTexture,H.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Bt=L.depthTexture;if(kt.__boundDepthTexture!==Bt){if(Bt!==null&&H.has(Bt)&&(L.width!==Bt.image.width||L.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(L)}}const Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);const $t=H.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[J])?et=$t[J][at]:et=$t[J],bt=!0):L.samples>0&&W.useMultisampledRTT(L)===!1?et=H.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?et=$t[at]:et=$t,b.copy(L.viewport),R.copy(L.scissor),I=L.scissorTest}else b.copy(Q).multiplyScalar(N).floor(),R.copy(Y).multiplyScalar(N).floor(),I=K;if(at!==0&&(et=zo),z.bindFramebuffer(k.FRAMEBUFFER,et)&&ct&&z.drawBuffers(L,et),z.viewport(b),z.scissor(R),z.setScissorTest(I),bt){const kt=H.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+J,kt.__webglTexture,at)}else if(Ct){const kt=J;for(let Wt=0;Wt<L.textures.length;Wt++){const $t=H.get(L.textures[Wt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,at,kt)}}else if(L!==null&&at!==0){const kt=H.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,at)}A=-1},this.readRenderTargetPixels=function(L,J,at,ct,et,bt,Ct,Ot=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=H.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(kt=kt[Ct]),kt){z.bindFramebuffer(k.FRAMEBUFFER,kt);try{const Wt=L.textures[Ot],$t=Wt.format,Bt=Wt.type;if(!G.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-ct&&at>=0&&at<=L.height-et&&(L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ot),k.readPixels(J,at,ct,et,Pt.convert($t),Pt.convert(Bt),bt))}finally{const Wt=C!==null?H.get(C).__webglFramebuffer:null;z.bindFramebuffer(k.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(L,J,at,ct,et,bt,Ct,Ot=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=H.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(kt=kt[Ct]),kt)if(J>=0&&J<=L.width-ct&&at>=0&&at<=L.height-et){z.bindFramebuffer(k.FRAMEBUFFER,kt);const Wt=L.textures[Ot],$t=Wt.format,Bt=Wt.type;if(!G.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ot),k.readPixels(J,at,ct,et,Pt.convert($t),Pt.convert(Bt),0);const he=C!==null?H.get(C).__webglFramebuffer:null;z.bindFramebuffer(k.FRAMEBUFFER,he);const Ie=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await u1(k,Ie,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.deleteBuffer(ee),k.deleteSync(Ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,at=0){const ct=Math.pow(2,-at),et=Math.floor(L.image.width*ct),bt=Math.floor(L.image.height*ct),Ct=J!==null?J.x:0,Ot=J!==null?J.y:0;W.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,at,0,0,Ct,Ot,et,bt),z.unbindTexture()};const Ur=k.createFramebuffer(),Ga=k.createFramebuffer();this.copyTextureToTexture=function(L,J,at=null,ct=null,et=0,bt=null){bt===null&&(et!==0?(Na("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=et,et=0):bt=0);let Ct,Ot,kt,Wt,$t,Bt,ee,he,Ie;const Me=L.isCompressedTexture?L.mipmaps[bt]:L.image;if(at!==null)Ct=at.max.x-at.min.x,Ot=at.max.y-at.min.y,kt=at.isBox3?at.max.z-at.min.z:1,Wt=at.min.x,$t=at.min.y,Bt=at.isBox3?at.min.z:0;else{const Bn=Math.pow(2,-et);Ct=Math.floor(Me.width*Bn),Ot=Math.floor(Me.height*Bn),L.isDataArrayTexture?kt=Me.depth:L.isData3DTexture?kt=Math.floor(Me.depth*Bn):kt=1,Wt=0,$t=0,Bt=0}ct!==null?(ee=ct.x,he=ct.y,Ie=ct.z):(ee=0,he=0,Ie=0);const pe=Pt.convert(J.format),Vt=Pt.convert(J.type);let Ae;J.isData3DTexture?(W.setTexture3D(J,0),Ae=k.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(W.setTexture2DArray(J,0),Ae=k.TEXTURE_2D_ARRAY):(W.setTexture2D(J,0),Ae=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,J.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,J.unpackAlignment);const re=k.getParameter(k.UNPACK_ROW_LENGTH),Rn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Nr=k.getParameter(k.UNPACK_SKIP_PIXELS),Cn=k.getParameter(k.UNPACK_SKIP_ROWS),Bo=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Me.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Wt),k.pixelStorei(k.UNPACK_SKIP_ROWS,$t),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Bt);const Re=L.isDataArrayTexture||L.isData3DTexture,zn=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){const Bn=H.get(L),un=H.get(J),bn=H.get(Bn.__renderTarget),Ml=H.get(un.__renderTarget);z.bindFramebuffer(k.READ_FRAMEBUFFER,bn.__webglFramebuffer),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Hs=0;Hs<kt;Hs++)Re&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(L).__webglTexture,et,Bt+Hs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.get(J).__webglTexture,bt,Ie+Hs)),k.blitFramebuffer(Wt,$t,Ct,Ot,ee,he,Ct,Ot,k.DEPTH_BUFFER_BIT,k.NEAREST);z.bindFramebuffer(k.READ_FRAMEBUFFER,null),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(et!==0||L.isRenderTargetTexture||H.has(L)){const Bn=H.get(L),un=H.get(J);z.bindFramebuffer(k.READ_FRAMEBUFFER,Ur),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ga);for(let bn=0;bn<kt;bn++)Re?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bn.__webglTexture,et,Bt+bn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bn.__webglTexture,et),zn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,bt,Ie+bn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,bt),et!==0?k.blitFramebuffer(Wt,$t,Ct,Ot,ee,he,Ct,Ot,k.COLOR_BUFFER_BIT,k.NEAREST):zn?k.copyTexSubImage3D(Ae,bt,ee,he,Ie+bn,Wt,$t,Ct,Ot):k.copyTexSubImage2D(Ae,bt,ee,he,Wt,$t,Ct,Ot);z.bindFramebuffer(k.READ_FRAMEBUFFER,null),z.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else zn?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Ae,bt,ee,he,Ie,Ct,Ot,kt,pe,Vt,Me.data):J.isCompressedArrayTexture?k.compressedTexSubImage3D(Ae,bt,ee,he,Ie,Ct,Ot,kt,pe,Me.data):k.texSubImage3D(Ae,bt,ee,he,Ie,Ct,Ot,kt,pe,Vt,Me):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,ee,he,Ct,Ot,pe,Vt,Me.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,ee,he,Me.width,Me.height,pe,Me.data):k.texSubImage2D(k.TEXTURE_2D,bt,ee,he,Ct,Ot,pe,Vt,Me);k.pixelStorei(k.UNPACK_ROW_LENGTH,re),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Nr),k.pixelStorei(k.UNPACK_SKIP_ROWS,Cn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Bo),bt===0&&J.generateMipmaps&&k.generateMipmap(Ae),z.unbindTexture()},this.initRenderTarget=function(L){H.get(L).__webglFramebuffer===void 0&&W.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?W.setTextureCube(L,0):L.isData3DTexture?W.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?W.setTexture2DArray(L,0):W.setTexture2D(L,0),z.unbindTexture()},this.resetState=function(){v=0,T=0,C=null,z.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Af={type:"change"},zu={type:"start"},jp={type:"end"},bc=new Uu,Rf=new vs,IM=Math.cos(70*Te.DEG2RAD),Xe=new nt,Sn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},th=1e-6;class UM extends j1{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_o.ROTATE,MIDDLE:_o.DOLLY,RIGHT:_o.PAN},this.touches={ONE:po.ROTATE,TWO:po.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new wr,this._lastTargetPosition=new nt,this._quat=new wr().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tf,this._sphericalDelta=new tf,this._scale=1,this._panOffset=new nt,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new nt,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kM.bind(this),this._onPointerDown=NM.bind(this),this._onPointerUp=FM.bind(this),this._onContextMenu=WM.bind(this),this._onMouseWheel=BM.bind(this),this._onKeyDown=HM.bind(this),this._onTouchStart=VM.bind(this),this._onTouchMove=GM.bind(this),this._onMouseDown=OM.bind(this),this._onMouseMove=zM.bind(this),this._interceptControlDown=XM.bind(this),this._interceptControlUp=$M.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Af),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Xe.length();o=this._clampDistance(a*this._scale);const h=a-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){const a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;const c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(bc.origin.copy(this.object.position),bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bc.direction))<IM?this.object.lookAt(this.target):(Rf.setFromNormalAndCoplanarPoint(this.object.up,this.target),bc.intersectPlane(Rf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>th||this._lastTargetPosition.distanceToSquared(this.target)>th?(this.dispatchEvent(Af),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function NM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function kM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function FM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jp),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function OM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _o.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case _o.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case _o.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(zu)}function zM(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function BM(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(zu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(jp))}function HM(n){this.enabled!==!1&&this._handleKeyDown(n)}function VM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case po.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case po.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case po.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case po.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(zu)}function GM(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function WM(n){this.enabled!==!1&&n.preventDefault()}function XM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $M(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const zt=[-1,1],{hypot:qM,atan2:YM,acos:Cf,max:fr,min:xa,abs:io}=Math,Fs=n=>n|16777216,Mo=n=>xa(1,fr(0,n));function Ye(n){return n=Mo(n),n*n*(3-2*n)}function Jt(n,t,e,i){return Ye((n-t)/(e-t))*Ye((i-n)/(i-e))}function gl(n,t,e=.5){const i=n-Math.floor(n);if(i<=e)return{x:(.5*e-i)*t,lift:0,pitch:0};const s=(i-e)/(1-e),r=Math.sin(Math.PI*s);return{x:(Ye(s)-.5)*t*e,lift:r*r,pitch:r*(.78*s-.54)}}function _l(n){return Ye((n-.035)/.81)-.028*Jt(n,.835,.913,1)}function jM(n){const t=n.children[0],e=[];function i(s){if(!s.userData.flexible){s instanceof Ge&&e.push(s);for(const r of s.children)i(r)}}return i(t),s=>{if(t.position.y=0,s<=0)return;n.updateWorldMatrix(!0,!0);let r=1/0;for(const o of e){const a=o.matrixWorld.elements,h=o.geometry.attributes.position.array;for(let c=0;c<h.length;c+=3){const p=h[c]*a[1]+h[c+1]*a[5]+h[c+2]*a[9]+a[13];p<r&&(r=p)}}t.position.y=(n.matrixWorld.elements[13]-r)/n.scale.y*Ye(s*7)}}function Qt(n,t=0,e=0,i=0){const s=new mi;return s.position.set(t,e,i),n.add(s),s}const Pf=(n,t,e)=>(n+128<<16)+(t+128<<8)+e+128,eh=[65536,256,1],Df=new Map,ZM=new hu({vertexColors:!0});class KM{cells=new Map;box(t,e,i,s,r=e,o=i,a=s){for(let h=Math.round(xa(e,r));h<=Math.round(fr(e,r));h++)for(let c=Math.round(xa(i,o));c<=Math.round(fr(i,o));c++)for(let p=Math.round(xa(s,a));p<=Math.round(fr(s,a));p++)this.cells.set(Pf(h,c,p),t)}oval(t,e,i,s,r,o,a,h=2.35){for(let c=Math.ceil(e-r);c<=e+r;c++){const p=(io(c-e)/r)**h;for(let m=Math.ceil(i-o);m<=i+o;m++){const u=p+(io(m-i)/o)**h;if(!(u>1.001))for(let d=Math.ceil(s-a);d<=s+a;d++)u+(io(d-s)/a)**h<=1.001&&this.cells.set(Pf(c,m,d),t)}}}stroke(t,e,i,s=0,r=s){const o=i[0]-e[0],a=i[1]-e[1],h=i[2]-e[2],c=fr(1,Math.ceil(fr(io(o),io(a),io(h))*1.35));for(let p=0;p<=c;p++){const m=p/c,u=s+m*(r-s),d=Math.round(e[0]+m*o),g=Math.round(e[1]+m*a),x=Math.round(e[2]+m*h);u<1?this.box(t,d,g,x):this.oval(t,d,g,x,u,u,u)}}repaint(t){for(const[e,i]of this.cells){const s=t((e>>16)-128,(e>>8&255)-128,(e&255)-128,i);s!==void 0&&this.cells.set(e,s)}}finish(t){const e=[],i=[],s=[],r=[];for(const[h,c]of this.cells){const p=(h>>16)-128,m=(h>>8&255)-128,u=(h&255)-128;let d=Df.get(c);d||(d=new Xt(c&16777215),Df.set(c,d));const g=Math.imul(p*991+m*30103+u*107,1597334677)>>>27,x=c>16777215?2.5:g<2?.86:g>29?1.11:1;for(let f=0;f<3;f++){const l=(f+1)%3,S=(f+2)%3;for(const _ of zt){const M=h+eh[f]*_;if(this.cells.has(M))continue;const y=e.length/3;for(let v=0;v<4;v++){const T=v===1||v===2?1:-1,C=v>1?1:-1,A=eh[l]*T,E=eh[S]*C,b=+this.cells.has(M+A)+ +this.cells.has(M+E)+ +this.cells.has(M+A+E),R=x*(1-.105*b),I=.5*T,U=.5*C,P=.5*_;f===0&&e.push(p+P,m+I,u+U),f===1&&e.push(p+U,m+P,u+I),f===2&&e.push(p+I,m+U,u+P),i.push(f===0?_:0,f===1?_:0,f===2?_:0),s.push(d.r*R,d.g*R,d.b*R)}_===1?r.push(y,y+1,y+2,y,y+2,y+3):r.push(y,y+2,y+1,y,y+3,y+2)}}}const o=new vn;o.setAttribute("position",new nn(e,3)),o.setAttribute("normal",new nn(i,3)),o.setAttribute("color",new nn(s,3)),o.setIndex(r);const a=new Ge(o,ZM);return a.castShadow=a.receiveShadow=!0,t.add(a),a}}function ce(n,t){const e=new KM;return t(e),e.finish(n)}function Bu(n,t,e,i,s,r,o,a,h=0){const c=xa(r+o-.001,fr(.1,qM(i,s))),p=YM(i,s),m=Cf(Te.clamp((r*r+c*c-o*o)/(2*r*c),-1,1)),u=Cf(Te.clamp((o*o+c*c-r*r)/(2*o*c),-1,1));n.rotation.z=p+a*m,t.rotation.z=-a*(m+u),e.rotation.z=h-n.rotation.z-t.rotation.z}const{sin:cn,cos:Ma,PI:va,abs:du,sqrt:Zp}=Math,Ts=2301221,fa=3482922,vo=16772029,fu=15385737,Hu=12486212,ds=5399862,Ys=7833674,so=3097394,Ko=3558966,nh=11250266,Jo=12167778;function fs(n,t,e,i,s){for(let r=1;r<e.length;r++){const o=(s-i)/(e.length-1);n.stroke(t,e[r-1],e[r],i+(r-1)*o,i+r*o)}}function JM(n,t){const e=new mi,i=Qt(e),s=Qt(i);i.rotation.y=-va/2;const r=gi.croc.front*n/41;i.scale.set(r,t*n/14.5,r),ce(s,u=>{u.oval(Jo,0,-1.3,0,19.5,4.6,7.6),u.oval(ds,0,0,0,19.8,5,8.1),u.oval(Ys,-1,1.5,0,17.8,4.3,7.2),u.oval(ds,13,.5,0,7.8,4.4,6.3);for(let d=-16;d<=14;d+=3){const g=1-(d/21)**2,x=Math.round(4.7*g+.6),f=Math.round(2+g*3.3);for(const l of zt)u.box(so,d,f-1,l,d+1,f+1,l*2),u.box(Ys,d+1,f+1,l,d+1,f+1,l*2),u.box(Ko,d,f-2,l*x,d+1,f,l*(x-1)),u.box(nh,d+1,f,l*x,d+1,f,l*(x-1)),u.stroke(d%2?so:ds,[d,f-3,l*(x+1)],[d+1,-2,l*(x+2)]),u.box(Jo,d,-3,l*(x+1),d+1,-3,l*(x+1))}});const o=Qt(s,15,.35),a=Qt(o,2,-1.22);ce(o,u=>{u.oval(ds,3,1,0,8.2,3.8,6.4),u.oval(Ys,9,1,0,7.5,2.7,4.5),u.oval(ds,15,.65,0,6.1,2.2,3.55,3.6),u.oval(Ys,19,1,0,3.1,2.6,3.3),u.oval(6565673,10,-1,0,11.6,1,3.6,3.4);for(const d of zt){u.oval(so,5,3.25,d*4.2,3.1,2.1,2.2),u.oval(Ys,5,4.05,d*4.2,3.4,1.5,2.3),u.box(Ts,5,2,d*6,7,4,d*6),u.box(15644218,5,3,d*6,7,3,d*6),u.box(Ts,6,3,d*6),u.box(16770422,7,4,d*6),u.stroke(nh,[4,5,d*6],[8,4,d*5],1,0),u.stroke(Ko,[7,2,d*5],[14,1,d*3],1,.5),u.stroke(nh,[10,3,d*2],[17,2,d*2]),u.box(so,19,3,2*d,20,3,2*d),u.box(Ts,20,3,2*d),u.stroke(Jo,[5,0,d*6],[13,0,d*4]),u.box(Jo,14,0,d*3,21,0,d*3);for(let g=7;g<=21;g+=2){const x=g<10?5:g<13?4:3;u.box(vo,g,-1,d*x,g,g===11||g===19?-3:-2,d*x)}}}),ce(a,u=>{u.oval(Jo,8,-1.5,0,11,1.6,4,3.2),u.oval(7418158,8,-.5,0,10.8,1,3.8,3.2),u.oval(13457989,8,0,0,8.4,.65,2.5);for(const d of zt){u.stroke(fu,[4,-2,d*4],[17,-2,d*3],1,1);for(let g=6;g<19;g+=2)u.box(vo,g,-1,d*3,g,g===14?1:0,d*3)}});const h=[];let c=s;for(let u=0;u<3;u++){const d=Qt(c,u?-13:-15,u?-.42:0,0),g=[5.2,3.7,2.3,.45];ce(d,x=>{x.stroke(ds,[0,0,0],[-14,-.5,0],g[u],g[u+1]);for(let f=0;f<=12;f+=3){const l=Math.round(g[u]+f*(g[u+1]-g[u])/13);for(const S of zt){const _=Math.floor(l*.51)*S;x.box(so,-f,l-2,_,-f-1,l,_),x.box(Ys,-f,l,_),x.box(Ko,-f,-1,l*S,-f-1,0,l*S)}}}),c=d,h.push(d)}const p=zt.flatMap(u=>zt.map(d=>{const g=Qt(s,10.5*d,-.1,5*u),x=Qt(g,-2.5*d,-2.4,5*u),f=Qt(x,1.5,-2.57,u);return ce(g,l=>{l.stroke(ds,[0,0,0],[-2.5*d,-2.4,u*5],3.2,2.35),l.stroke(Ys,[0,1,u],[-2.5*d,-1,u*6],1,.6),l.box(so,-2*d,-2,6*u,-2*d,-1,7*u)}),ce(x,l=>l.stroke(Ko,[0,0,0],[1.5,-2.6,u],2.24,1.55)),ce(f,l=>{l.oval(ds,1,-.46,0,2.5,1,2.1);for(let S=-1;S<=1;S++)l.stroke(Ko,[1,-1,0],[4-du(S),-1,S*2],1,.7),l.box(Hu,5-du(S),-1,S*2)}),{s:u,end:d,arm:g,wrist:x,foot:f}})),m=(u,d,g,x,f)=>{const l=1/Zp(n*e.scale.y),S=f==null?g*1.84*l:f/(i.scale.x*e.scale.x*14),_=S*2*va,M=u==="dodge"?Jt(d,0,.5,.98):0,y=x==null?.8:Mo(x/(i.scale.y*e.scale.y*18)-.3),v=(u==="walk"?.78:u==="run"||u==="charge"?1:0)*Ye(d*8)*Ye((1-d)*6),T=u==="bite"||u==="charge"||u==="pounce",C=T?Jt(d,.32,.6,.92):0,A=T?Jt(d,.6,.755,1):0,E=T?Jt(d,0,.29,.52):0,b=T?Jt(d,.05,.43,.6):0,R=u==="swipe"?Jt(d,.05,.56,.92):0,I=u==="hit"?Jt(d,0,.28,1):0,U=u==="down"?1:u==="fall"?_l(d):0,P=cn(g*2.4)*(1-U);s.position.set(4+4*C-2.2*I-1.6*E-1.8*A,7.57+.1*P+v*(.72+.22*cn(_*2))+1.5*C+.91*U+6.85*cn(va*U),1.8*M),s.rotation.set(U*2.93+.05*v*cn(_),v*.105*cn(_)+R*.52+.18*A-.09*E+.13*M,.06*C+.11*I),o.rotation.set(-.14*R+.28*A,.155*(1-U)*(1-C)-.15*v*cn(_)+.26*R+.21*I,.097+.019*P+.35*b+(.16*y-.084)*C+.12*I-.065*E),a.rotation.z=-.165-.028*P-.51*b+.16*C-.12*I;for(let O=0;O<3;O++){const B=h[O];B.rotation.y=(.13+cn(g*1.85-O*.65)*.12+.24*v*cn(_-O*.69)+.34*R-.13*M-.13*A)*(1-U),B.rotation.z=(O===0?.105:O===1?.012:-.062)*(1-U)-.044*C}for(const{arm:O,wrist:B,foot:N,s:V,end:j}of p){const Q=gl(S+(V===j?0:.5),14),Y=v*Q.x/3.5,K=Q.lift*v+(V===1?.5:0)*M;O.rotation.y=.58*V*Y,O.rotation.x=V*(.28*K-.6*U)-s.rotation.x*(1-U)**7,B.rotation.z=.35*Y+.42*K+.41*U,N.rotation.z=-.38*Y-.23*K}};return m("idle",0,0),{root:e,pose:m}}const QM={muskox:[5256755,2891814,8410428,13080156],ibex:[11630918,5911851,13539679,15586720],elk:[12544309,5910566,14651714,16767893]};function tv(n,t){for(const e of zt)if(t==="muskox")n.oval(fu,2,5,3*e,4.6,2.6,3.6,3),n.stroke(vo,[4,6,e],[3,6,6*e],1.7,1.5),fs(n,fu,[[2,5,5*e],[0,4,8*e],[-1,0,9*e],[1,-4,10*e]],2.6,1.6),fs(n,vo,[[1,-4,10*e],[4,-5,11*e],[7,-3,12*e],[8,1,12*e]],1.85,.65),n.stroke(fa,[8,0,12*e],[8,2,12*e]);else if(t==="ibex"){let i=[0,4,e*2.5];for(let s=1;s<=22;s++){const r=s*1.95/22,o=[-.24-15*(1-Ma(r)),4+15*cn(r),e*(2.5+.38*s)],a=2.44-.075*s;n.stroke(s<4?6899762:9265725,i,o,a+.08,a),s%2===0&&s<18&&n.oval(12817499,o[0]+Ma(r)*a*.74,o[1]+cn(r)*a*.74,o[2],1.01,1.14,a+.11),i=o}n.stroke(5585456,i,[-22,16,11*e])}else fs(n,7817521,[[0,4,2*e],[1,7,4*e],[-1,10,6*e],[-5,13,8*e],[-11,16,10*e]],1.95,1.45),fs(n,11301437,[[-11,16,10*e],[-16,19,11*e],[-18,22,11*e]],1.45,.61),fs(n,11102780,[[1,7,4*e],[6,8,5*e],[8,11,6*e]],1.55,.69),fs(n,12288073,[[-3,11,7*e],[-1,15,8*e],[-1,18,8*e]],1.54,.69),fs(n,11301437,[[-8,14,9*e],[-6,19,11*e],[-7,22,11*e]],1.66,.69),fs(n,12944452,[[-13,17,10*e],[-12,20,10*e],[-13,23,10*e]],1.5,.62),n.stroke(vo,[-16,19,11*e],[-20,19,13*e],1.05,.49),n.stroke(Hu,[1,5,3*e],[-1,9,5*e],1.26,1.06)}function ev(n,t,e){const i=n==="muskox",s=n==="elk",[r,o,a,h]=QM[n],c=new mi,p=Qt(c),m=Qt(p);p.rotation.y=-va/2;const u=i?20.5:s?26:22.5,d=i?34:s?34.5:31;p.scale.setScalar(e*t/d);const g=Qt(m,i?11:10,i?2:3),x=Qt(g,i?10:s?11:8,i?1:s?10.2:7.75),f=Qt(m,i?-19:-16,3);ce(m,y=>{if(i){y.oval(o,-1,-1,0,20.8,11.3,9.9,2.66),y.oval(r,6,1,0,14.5,12,10.6,2.52),y.oval(a,-4,5,0,14.9,5.6,9.2),y.oval(h,-6,7.3,0,10.1,3.7,6.7);for(const v of zt)for(let T=0;T<18;T++){const C=-18+T*2,A=v*(10.35-3.2*(du(C)/19)**4),E=4.8+2.7*cn(T*.62)+.17*C,b=-13+1.95*Ma(T*2.7);y.stroke(T%3?r:o,[C,E,A-1*v],[C-.35,b,A],2.38,.61),y.stroke(T%4===0?4730668:6833462,[C,E,A],[C-1,E-5-T%4,A+1*v],1.53,.56),T<13&&y.stroke(a,[C,6,A-v*3],[C-1,2+2.1*Ma(T*1.5),A],1.51,.7)}}else{y.oval(r,-1,0,0,17.2,7.3,6.6,2.45),y.oval(a,-4,2,0,14.1,5.8,6.4),y.oval(h,-1,-4.6,0,12.4,3.5,5.6),y.oval(r,-10,0,0,8.7,7.6,6.55),y.oval(h,-15,1.2,0,4.2,5.3,5.55),y.oval(r,9,0,0,8,8.45,6.5),y.stroke(s?o:7684135,[9,7,0],[-13,7.5,0],1.2,.58);for(const v of zt)y.stroke(a,[-12,5,v*4],[-2,5,v*5],1.21,.59),y.stroke(9327151,[8,-5,v*5],[-5,-5,v*5],1,.8),y.stroke(h,[-10,-3,v*5],[-12,2,6*v],1.21,.6)}}),ce(g,y=>{const v=x.position.x,T=x.position.y;y.stroke(s||i?o:r,[0,0,0],[v,T,0],i?9:6.4,i?6:3.6),y.stroke(i?r:s?7815211:a,[2,1,0],[v,T+1,0],i?7:5,i?5:3);for(const C of zt)for(let A=0;A<5;A++){const E=A/5,b=i?11:s?6.8:4.9,R=C*((i?8:5)-E*2);y.stroke(A%2?s?7618088:r:o,[v*E,T*E+1,R],[v*E-2,T*E-b,R],i?2.95:1.96,.51)}}),ce(x,y=>{const v=i?6:4,T=i?3810600:s?8995621:r;y.oval(T,1,0,0,i?7:5.4,v+1,v),y.stroke(i?r:12023617,[3,-.5,0],[8,-3,0],i?5.4:3.25,i?3.8:2.35),y.oval(i?9593668:h,8,-3,0,3.65,i?3.55:2.46,i?4.5:2.85),y.oval(Ts,10,-2.3,0,1.95,i?2.3:1.4,i?3.5:2.18,2.8),y.box(fa,9,-4,i?-3:-2,11,-4,i?3:2),n==="ibex"&&(y.stroke(o,[5,-4,0],[4,-10,0],2.3,.61),y.stroke(fa,[6,-5,1],[4,-9,1],1.21,.64));for(const C of zt)y.stroke(i?r:o,[-2,2,C*(v-1)],[-5,i?2:5,C*(v+4)],2.65,1),y.stroke(i?a:h,[-2,3,C*v],[-4,i?3:5,C*(v+3)],1.34,.49),y.stroke(i?a:h,[3,3,C*(v-1)],[7,0,C*(v-2)],1,.69),y.stroke(i?10251592:h,[3,-1,C*v],[7,-3,C*(v-2)]),y.box(Ts,2,0,C*v,4,1,C*v),y.box(16491316,3,0,C*v),y.box(16768923,2,1,C*v),i&&(y.box(Ts,3,0,6*C,5,2,6*C),y.box(Hu,4,1,6*C),y.box(vo,5,1,6*C)),y.box(1381147,11,-2,C*(i?3:1));tv(y,n)}),ce(f,y=>{y.stroke(i?o:h,[0,0,0],[-4,i?-7:s?-3:2,0],2.5,1.16),y.stroke(i?Ts:o,[-1,1,0],[-5,i?-9:s?-2:3,0],1.38,.63)});const l=(u-1.95)*.49,S=(u-1.95)*.51,_=zt.flatMap(y=>zt.map(v=>{const T=v===1,C=(T?1:-1)*(i?11.5:10),A=Qt(m,C,0,y*(i?6.2:4.1)),E=Qt(A,0,-l),b=Qt(E,0,-S),R=i?4.45:T?2.96:3.75;return ce(A,I=>{I.oval(r,0,-1,0,R+1,l*.77,R),I.stroke(i?o:r,[0,-1,0],[0,-l,0],R,R*.5),I.stroke(i?r:a,[-.3,2,R*y*.65],[.3,-l*.65,R*.67*y],R*.53,.45),I.oval(o,0,-l,0,R*.57,2.2,R*.56)}),ce(E,I=>{const U=i?2.3:1.6;I.stroke(i?h:o,[0,0,0],[0,-S,0],U+.24,U-.3),I.stroke(i?a:r,[.5,-1,y],[.5,-S*.57,y],U*.67,.65),I.oval(fa,0,-S+1,0,U+.1,1.64,U)}),ce(b,I=>{for(const U of zt)I.oval(Ts,.76,-.9,U*.84,i?2.57:2.16,1.31,i?1.3:1.04,3.3);I.box(5718074,0,0,-1,2,0,1),I.box(fa,2,-1,0)}),{s:y,end:v,x:C,thigh:A,shin:E,foot:b}})),M=(y,v,T,C,A)=>{const E=u*(y==="walk"?1.1:i?1.47:1.86),b=A==null?T*(i?1.63:2.21)/Zp(t*c.scale.y):A/(E*p.scale.x*c.scale.x),R=b*2*va,I=y==="dodge"?Jt(v,.03,.5,.96):0,U=C==null?0:Mo(C/((u+10)*p.scale.y*c.scale.y))-.72,P=(y==="walk"?.78:y==="run"||y==="charge"?1:0)*Ye(v*8)*Ye((1-v)*6),O=y==="charge"||y==="bite",B=O?Jt(v,.19,.6,.94):0,N=O?Jt(v,.6,.74,.98):0,V=O?Jt(v,0,.28,.58):0,j=y==="swipe"||y==="kick"?Jt(v,.07,.6,.98):0,Q=y==="hit"?Jt(v,0,.21,.94):0,Y=y==="hit"?Jt(v,.14,.5,1):0,K=y==="down"?1:y==="fall"?_l(v):0,ut=cn(T*2.4)*(1-K),ht=.028*P*cn(2*R)-.067*B+.14*Q+.25*j,q=u+.18*ut-P*(.96+.97*Ma(2*R))-(i?2.1:2.7)*V-1.1*B-2.4*I-2*Y;m.position.set(1.72*B+2.3*j-1.7*Q-1.4*V+.9*N,q*(1-K)+(i?14.42:7.9)*K+(i?13:19)*K*(1-K),2*I),m.rotation.set(1.53*K+.105*I,.115*Q+.17*I-.08*N,ht),g.rotation.z=.021*ut-.035*P-(i?.16:.48)*B-.12*V+.14*Q+.105*j-.19*K+.13*N+.14*U*B-.14*I,x.rotation.z=.02*ut-(i?.22:s?.37:.43)*B-.16*V+.09*j-.17*K+.19*N+.17*U*B-.09*Y,x.rotation.y=(i?.34:s?.13:.2)*(1-K)*(1-B)*(1-P)+.039*cn(T*1.4)*(1-K)+.12*Q,x.rotation.x=K*(i?-.5:-.73),f.rotation.y=.21*cn(3*T)*(1-K),f.rotation.z=-.17*P-.06*ut+.12*K;for(const{s:$,end:tt,x:lt,thigh:it,shin:gt,foot:Dt}of _){const k=gl(b+($===tt?0:.5),E,y==="walk"?.54:.4),Lt=k.lift*P,F=(tt*1.55+$*(tt>0?1.8:2.3))*(1-P)+k.x*P+1.4*V,G=q-2.5+lt*cn(ht)-Lt*(i?3.9:6);if(Bu(it,gt,Dt,F,G,l,S,-tt,k.pitch*P),it.rotation.z-=ht,tt===1){const z=j*($<0?1:.52);it.rotation.z+=(1.39-it.rotation.z)*z,gt.rotation.z+=(-.08-gt.rotation.z)*z,Dt.rotation.z+=(-1.13-Dt.rotation.z)*z}it.rotation.z+=K*(tt*.47+.16*$-it.rotation.z),gt.rotation.z+=K*(tt*.39-gt.rotation.z),Dt.rotation.z+=K*(-tt*.53-Dt.rotation.z)}};return M("idle",0,0),{root:c,pose:M}}function nv(n,t){const e=gi[n].shoulder/100;return n==="croc"?JM(t,e):ev(n,t,e)}const Mi=2431268,fn=4797242,ti=8463653,En=12468263,Sc=15029799,Oe=14584102,Qo=16763217,Ec=Fs(16759861),ps=Fs(16730891),js=1519426,vi=3624291,ro=6124676,Lf=10399674,ms=7845571,ta=11196630,yi=4685457,uo=15793407,ji=12836587,Zi=1275264,lr=1756354,fo=Fs(5439474),ih=5389363;function sh(n,t,e,i,s,r,o){n.stroke(Zi,[t,e,i],[t+s,e+r,i+o],2.2,.4),n.stroke(lr,[t+1,e+1,i],[t+s,e+r,i+o],1.35,.4),n.stroke(fo,[t+1,e+2,i],[t+s,e+r,i+o])}const iv={head(n){n.oval(Mi,0,0,0,4.7,5.3,4.3,3.5),n.oval(ti,-1,1,0,4.7,4.9,4.5,3.1),n.oval(En,0,3,0,4.7,3.3,4.1,3.6),n.oval(Mi,3,0,0,2.3,2.7,4,3.3),n.stroke(fn,[4,3,0],[-6,5,0],2,.9),n.stroke(Sc,[3,5,0],[-5,6,0],1,.4);for(const t of zt)n.stroke(Oe,[5,1,t],[1,3,4*t],1,1),n.stroke(Qo,[5,2,t],[2,3,4*t]),n.stroke(Fs(16772488),[5,0,t],[5,0,t*3]),n.box(ps,4,0,4*t,3,0,4*t),n.stroke(En,[1,0,4*t],[4,-4,2*t],1.6,1),n.stroke(Qo,[2,-1,4*t],[4,-4,t]),n.stroke(fn,[0,1,4*t],[-4,4,5*t],1.3,.6),n.stroke(Oe,[0,1,5*t],[-6,4,5*t],1,.5),n.box(ps,0,1,5*t);n.oval(fn,4,-3,0,1.6,1.6,2.3),n.box(Oe,5,-4,-1,5,-3,1),n.box(Mi,5,-3,0),n.box(Qo,5,1,0,5,4,0)},ribbon(n){n.stroke(ti,[1,0,0],[-4,2,0],2,1.6),n.stroke(En,[-3,2,0],[-9,1,0],1.7,.5),n.stroke(Sc,[-2,3,0],[-7,3,0],1,.5),n.stroke(Oe,[-2,0,0],[-7,-1,0])},chest(n){n.oval(fn,0,16,0,3.3,4.7,3.6),n.oval(Mi,0,9,0,4.2,9.1,6,3),n.oval(ti,-.7,12,0,4.2,5,7.5,3);for(const t of zt){n.oval(En,2.8,13,3.5*t,2.6,3.4,3.5,3.4),n.stroke(Sc,[5,13,2*t],[4,15,6*t],1.1,.4),n.stroke(Oe,[5,11,t],[4,13,6*t],1,.7),n.stroke(Qo,[5,10,t],[4,12,6*t]),n.stroke(ps,[5,12,2*t],[5,14,5*t]),n.stroke(Ec,[5,13,2*t],[4,15,4*t]);for(let e=0;e<3;e++){const i=4+e*2;n.stroke(e===2?En:ti,[4,i,t],[3,i+1,5*t],1,1),n.stroke(Oe,[4,i,2*t],[3,i+1,5*t]),n.stroke(fn,[-4,i,0],[-3,i+1,t*5],1,1)}n.stroke(En,[-4,15,2*t],[-5,9,5*t],1.2,.8),n.stroke(Oe,[-4,15,2*t],[-5,10,5*t])}n.stroke(Mi,[5,9,0],[5,15,0],1.5,1),n.stroke(ps,[6,10,0],[6,14,1],1,.7),n.stroke(Ec,[6,10,0],[6,12,0]),n.oval(fn,0,17,0,4.2,1.4,5.9,3),n.box(Oe,3,17,-3,4,17,3)},belt(n){n.oval(Mi,0,-1,0,4.5,4.2,5.6,3);for(const t of zt)n.box(ti,-3,-5,4*t,3,0,5*t),n.box(En,-2,-3,5*t,2,-1,6*t),n.box(Oe,-2,-4,5*t,2,-4,6*t),n.stroke(fn,[-3,0,t*3],[-5,-7,4*t],1.9,1.1);n.box(fn,4,-5,-2,5,1,2),n.box(Oe,5,-5,-2,5,-5,2),n.oval(fn,0,1,0,5.5,1.7,6.4,4),n.box(Oe,5,0,-2,5,2,2),n.box(ti,6,1,-1,6,1,1),n.box(Ec,6,1,0)},scarf(n){n.stroke(ti,[0,0,0],[-6,-6,1],1.7,1.1),n.stroke(En,[-5,-6,1],[-10,-8,1],1,.5),n.stroke(Oe,[-3,-3,2],[-8,-7,2])},arm(n,t){n.oval(Mi,0,-5,0,2.6,5.4,2.5),n.oval(fn,0,-1,0,3.8,4.4,3.4,3),n.oval(Oe,0,-1,0,4.1,3.1,3.7,3),n.oval(ti,0,.4,0,4.2,3,3.9,3),n.oval(En,0,1,t,3.8,2.6,3.3,3),n.stroke(Sc,[2,2,3*t],[-2,2,3*t],1,.4),n.stroke(Oe,[2,-1,4*t],[-3,1,4*t]),n.stroke(ps,[2,0,4*t],[-2,2,4*t]),n.oval(ti,0,-5,0,2.8,1.6,2.6,3.5),n.box(Oe,-1,-6,2*t,1,-6,2*t)},fist(n,t){n.oval(fn,0,-3,0,3.1,5,3,3.5),n.oval(ti,0,-4,0,3.3,3.4,3.2,3),n.oval(En,0,-3,0,3.2,2.2,3.3,3),n.oval(Oe,0,-6,0,3.3,1.2,3.2,4),n.stroke(ps,[-1,-5,3*t],[1,-3,3*t],1,.5),n.stroke(Ec,[0,-4,4*t],[-1,-2,3*t]),n.oval(Mi,0,-9,0,2.9,2.8,2.8,4),n.box(En,-2,-10,-2,2,-8,2),n.box(fn,2,-9,-2*t,3,-8,-t);for(let e=-2;e<=2;e+=2)n.box(Oe,-2,-11,e,1,-10,e),n.box(Qo,1,-11,e);n.box(ps,-1,-8,2*t,1,-8,2*t)},thigh(n,t){n.oval(Mi,0,-6,0,3,6.7,2.8,3.1),n.oval(fn,.5,-6,1*t,2.8,4.5,2.3,3),n.stroke(En,[1,-4,3*t],[2,-8,2*t],1,.6),n.box(Oe,2,-8,2*t)},shin(n,t){n.oval(fn,0,-6,0,2.5,6.4,2.5,3.5),n.oval(ti,.5,-5,0,2.6,4.3,2.8,3.5),n.oval(En,1,-.3,0,2.5,2.8,2.8,3),n.stroke(Oe,[3,-1,0],[2,-8,0],1.2,.6),n.stroke(ps,[1,-2,2*t],[1,-7,2*t]),n.oval(Oe,0,-9,0,2.6,1.2,2.4,3.4)},foot(n){n.oval(fn,1,-.4,0,4.7,2.1,2.5,3.8),n.box(Mi,-2,-2,-2,5,-2,2),n.box(En,3,-1,-2,5,0,2),n.box(Oe,5,-1,-2,5,-1,2)}},sv={head(n){n.oval(yi,0,0,0,4.9,5.1,4.7,3.2),n.oval(ms,2,0,0,3,4.3,4.4,3.6),n.oval(ta,3,-2,0,2.2,2.6,3.1,3),n.box(yi,5,-3,-2,5,-3,2),n.box(ta,5,-1,-1,6,0,1);for(const t of zt){n.box(js,4,0,t,5,1,3*t),n.box(fo,5,0,2*t,5,0,3*t),n.stroke(ji,[5,1,t],[3,2,4*t],1.2,.6),n.box(yi,0,-1,4*t,1,1,5*t),n.stroke(uo,[1,1,4*t],[2,-3,4*t],1.4,1.2),n.stroke(ji,[2,-3,4*t],[4,-6,2*t],1.7,.7),n.stroke(uo,[4,-4,2*t],[4,-6,0],1.6,.6),n.stroke(ji,[-2,3,4*t],[-4,-1,4*t],1.6,1.2),n.box(Zi,-4,-2,4*t,-3,-2,5*t);for(let e=0;e<4;e++)n.oval(rh(e),4+e%2,-3-e*2,3*t,1.35,1.65,1.35);n.box(Zi,4,-8,2*t,5,-8,4*t),n.box(lr,5,-8,4*t)}n.oval(ji,-2,2,0,4.3,4,4.7,3);for(let t=-2;t<=2;t++)n.stroke(rh(t),[2,4,t*2],[-5,5-Math.abs(t),t*2],1.6,1);n.oval(uo,-2,5,0,4,1.7,2.3),n.stroke(uo,[1,4,2],[4,2,3],1.4,.6)},ribbon(n){for(const t of zt){for(let e=0;e<8;e++){const i=-1-Math.round(e*1.1),s=1-2*e,r=t*(2+e%2)+1;n.oval(rh(e),i,s,r,1.8,1.7,1.7),(e===1||e===4||e===6)&&n.oval(Zi,i,s-.8,r,1.9,.9,1.6,3)}n.stroke(uo,[-9,-13,3*t+1],[-10,-16,4*t+1],1.7,.6)}},chest(n){n.oval(yi,0,16,0,3.8,4.6,3.8),n.oval(yi,0,9,0,4.8,8.1,6.5),n.oval(ms,0,12,0,4.9,5.7,8.4),n.oval(ms,1,5,0,3.2,5.8,4.9);for(const t of zt){n.oval(ta,3,12,3.6*t,2.7,3.3,3.7,3),n.stroke(ji,[5,14,t],[3,15,t*6]),n.oval(ms,-2,10,5*t,2.7,5,2.9);for(let e=4;e<=8;e+=2)n.oval(ms,4,e,1.5*t,1.3,1.1,1.6);n.stroke(vi,[-4,8,3*t],[-4,15,6*t],2,2.5),sh(n,-4,14,5*t,-1,5,2*t)}for(let t=3;t<17;t++){const e=Math.round(-5+(t-3)*.81),i=t<10?5:t<15?6:4;n.box(js,i-1,t,e-2,i,t,e+1),n.box(vi,i,t,e-1,i,t,e),n.box(ro,i,t,e+1)}n.oval(vi,5,13,4,2,3,3,3),n.oval(Zi,7,13,4,1.1,2,2),n.box(fo,8,12,4,8,14,4),n.box(lr,8,13,3,8,13,5)},belt(n){n.oval(js,0,-1,0,4.9,4.3,6.4,3),n.oval(ih,0,1,0,5.1,2.6,6.6,3.8),n.box(Zi,4,-6,-3,5,1,3);for(const t of zt)n.stroke(ro,[3,0,5*t],[2,-5,6*t],2,1.6),n.stroke(vi,[0,0,6*t],[-1,-4,6*t],1.6,1.4),n.stroke(lr,[5,-4,3*t],[5,-7,t]),n.box(ji,-2,1,6*t,2,1,6*t);n.oval(vi,5,1,0,1.8,2.1,2.6,3),n.box(lr,7,0,0,7,2,0),n.box(fo,7,1,0)},scarf(n){n.stroke(Zi,[0,0,0],[-3,-8,0],1.9,.7),n.stroke(yi,[-1,0,-2],[-6,-7,-2],1.5,.5),n.stroke(ji,[-3,-5,1],[-4,-8,0])},arm(n,t){n.oval(ms,0,-4,0,3.6,5.9,3.2),n.oval(ta,1,-5,t,2.5,3.7,2.2),n.oval(js,0,-.8,0,4.7,4.1,4.6,3),n.oval(vi,0,.6,0,4.8,4.1,4.3,3.1),n.oval(ro,-1,2,t,3.6,2.4,3.4,3),n.stroke(Lf,[3,1,3*t],[0,3,4*t],1,.5),n.stroke(lr,[2,0,4*t],[-2,-2,4*t]),sh(n,-1,2,t*2,-3,t>0?6:4,2*t),sh(n,1,2,3*t,0,4,2*t),n.oval(ih,0,-7,0,3.1,1.3,2.8,3)},fist(n,t){n.oval(yi,0,-.5,0,2.8,3.4,2.8),n.oval(js,0,-4,0,3.5,3.7,3.6,3),n.oval(vi,0,-4,0,3.7,2.6,3.6,3.5),n.oval(ro,0,-4,3*t,2,2.4,1.3,3),n.stroke(lr,[0,-6,t*4],[1,-4,t*4]),n.stroke(fo,[1,-4,t*4],[0,-2,t*4]),n.oval(ms,.3,-9,0,3.1,2.7,2.9,3.5),n.box(ta,-2,-11,-2,1,-10,2);for(const e of[-1,1])n.box(yi,1,-11,e,1,-10,e);n.box(yi,2,-9,-2*t,3,-8,-t),n.box(ji,-1,-11,0,1,-11,1)},thigh(n,t){n.oval(vi,0,-4,0,3.5,5.3,3.5),n.oval(yi,0,-8,0,3.1,4.7,2.9),n.stroke(ms,[2,-5,t*2],[2,-10,t],1.4,.6)},shin(n,t){n.oval(js,0,-6,0,3.1,6,3,3.5),n.oval(vi,0,-5,0,3.1,4.4,3.3,3.4),n.oval(ro,1,0,0,3.2,2.7,3.1,3),n.stroke(Lf,[3,1,0],[3,-7,0],1,.6),n.stroke(Zi,[1,-2,t*3],[0,-6,t*3],1,.5),n.box(fo,1,-4,3*t),n.oval(ih,0,-9,0,2.8,1.6,2.9,3.5)},foot(n){n.oval(vi,1,-.5,0,5,2.2,2.9,3.4),n.box(js,-3,-2,-2,5,-2,2),n.box(ro,3,-1,-2,5,0,2),n.box(Zi,2,0,-2,2,0,2)}};function rh(n){return n%2?uo:ji}const oo=2103076,bi=4268340,gs=7746359,oh=11947571,rv=11820094,ea=14123601,ah=15902827,If=16763020,ov=10239801,ao=1384501,wc=2372690,Uf=3556707,Tc=4859441,on=553084,ei=1415322,Zs=5231550,_s=1196882,Si=13073458,wn=16764256,Nf=16772552,av=14991255,cv={head(n){n.oval(rv,0,0,0,4,4.65,3.95,3),n.oval(ea,1,.4,0,3.75,4.45,3.6,3.3),n.box(ah,3,-2,-3,4,2,3),n.box(ah,3,-3,-2,4,-3,2),n.box(ea,3,-4,-1,4,-4,1),n.box(ov,4,-3,-1,4,-3,1),n.box(If,5,-1,0),n.box(ea,4,-2,0);for(const t of zt)n.box(oo,4,0,t,4,1,3*t),n.box(Nf,4,0,t),n.box(_s,4,0,2*t),n.box(oo,3,1,4*t),n.box(gs,4,2,2*t,4,2,3*t),n.box(If,4,-1,2*t),n.box(ea,4,-1,3*t),n.box(ah,1,-1,4*t,1,0,4*t),n.box(wn,1,-2,4*t),n.box(ei,1,-3,4*t);n.oval(bi,-1,2.6,0,4.7,3.7,4.45,2.9),n.oval(oo,-2,.3,0,3.45,3.5,4.15,3),n.oval(gs,-.8,4,0,4.4,2.1,3.95);for(const t of zt)n.stroke(bi,[3,4,t],[1,3,4*t],1.65,1.15),n.stroke(gs,[3,5,t],[-3,5,3*t],1.3,.6),n.stroke(oh,[1,5,3*t],[-2,5,3*t]),n.stroke(bi,[2,3,4*t],[3,-1,4*t],1,.65),n.stroke(gs,[3,2,4*t],[3,-2,4*t]),n.box(bi,3,-3,4*t),n.stroke(on,[3,3,4*t],[-3,3,4*t]),n.box(wn,2,3,4*t),n.stroke(bi,[-4,3,3*t],[-3,-2,3*t],1.8,.7),n.box(on,3,3,3*t,4,3,3*t);n.box(ei,4,3,-2,4,3,2),n.box(wn,4,3,0,4,4,0),n.box(bi,3,4,-3,4,5,-1),n.box(gs,2,5,-2,3,6,1),n.box(oh,2,6,0)},ribbon(n){n.stroke(bi,[0,0,0],[-4,0,0],2.1,2.6),n.stroke(bi,[-4,0,0],[-7,-4,0],2.55,2.2),n.stroke(oo,[-7,-4,0],[-9,-10,0],2.1,1.6),n.stroke(bi,[-9,-10,0],[-12,-12,1],1.7,.5),n.stroke(gs,[-4,1,1],[-7,-4,2],1.75,1),n.stroke(gs,[-7,-4,2],[-9,-9,2]),n.stroke(oh,[-4,2,1],[-6,0,2]),n.stroke(gs,[-3,1,-2],[-6,-3,-2]),n.stroke(bi,[-5,-1,-1],[-5,-7,-2],1.1,.7),n.box(Si,-2,-2,-2,-1,2,2),n.box(wn,-2,1,-2,-1,2,2),n.box(ei,-1,-1,-2,-1,0,2)},chest(n){n.oval(ea,0,16,0,2.5,3.9,2.4),n.oval(wc,-.3,10,0,3.8,7.25,5.35,3),n.oval(_s,0,6,0,3.15,6,4.45,3),n.oval(on,0,12.5,0,4.22,4.5,6.4,3.2),n.oval(ei,1,13,0,3.35,3.9,5.9,3);for(const t of zt)n.stroke(ei,[2,5,3*t],[3,11,5*t],1,1.15),n.stroke(Zs,[4,14,3*t],[3,15,5*t]),n.stroke(wn,[3,16,4*t],[4,12,t]),n.stroke(Si,[-3,16,4*t],[-4,12,t]),n.stroke(on,[2,15,5*t],[-3,14,5*t],1.75,1),n.box(_s,-2,15,6*t,2,16,6*t),n.box(wn,-2,16,6*t,2,16,6*t);n.stroke(_s,[3,16,3],[4,9,-3],1.3,1),n.stroke(wn,[4,16,3],[5,11,-2]),n.stroke(Zs,[4,10,-2],[3,7,-4]),n.oval(ao,0,16.65,0,3.45,1.25,3.7,3.5),n.box(ei,3,16,-2,3,17,2),n.box(wn,4,16,0);for(const t of[4,6,8])n.box(ao,3,t,-2,3,t,2),n.box(Si,3,t,0)},belt(n){n.oval(wc,0,-1.1,0,4.25,3.8,5.9,3.15);for(const t of zt)n.oval(_s,0,-2,4*t,3.65,3.55,2,3.3),n.box(on,-2,-5,6*t,2,-2,6*t),n.box(Si,-2,-5,6*t,2,-5,6*t),n.box(wn,0,-4,6*t),n.stroke(ei,[3,-1,4*t],[2,-5,5*t]);n.oval(Tc,0,1,0,4.5,2.05,5.85,3.9),n.oval(on,0,2.55,0,4.1,1.35,5.65,3.9),n.box(Si,4,0,-4,4,0,4),n.box(wn,5,0,-1,5,2,1),n.box(on,5,1,0),n.box(Zs,4,3,-2,4,3,2)},scarf(n){n.stroke(_s,[0,0,0],[-3,-3,1],1.65,1.5),n.stroke(ei,[-3,-3,1],[-7,-7,1],1.55,1.35),n.stroke(Zs,[-2,-1,2],[-6,-6,2]),n.stroke(wn,[-7,-6,2],[-6,-8,2]),n.stroke(on,[-2,-1,0],[-8,-4,-1],1.2,.6)},arm(n,t){n.oval(ao,0,-4,0,2.28,5.7,2.14),n.oval(Uf,.35,-4,0,1.9,3.65,2),n.oval(on,0,0,0,2.88,2.9,2.7),n.oval(ei,0,.8,.35*t,2.74,2.12,2.7),n.oval(Si,0,-1.4,0,2.89,.79,2.74,4),n.box(Zs,-1,2,2*t,1,2,2*t),n.box(wn,1,-1,2*t),n.box(_s,-1,-6,2*t,1,-5,2*t)},fist(n,t){n.oval(wc,0,-.8,0,2.05,2.9,2),n.oval(Tc,0,-4,0,2.2,3.3,2.12,3.5),n.oval(Si,0,-2,0,2.3,1.1,2.15,4),n.box(wn,-1,-2,2*t,1,-2,2*t),n.stroke(ei,[-1,-3,2*t],[1,-5,2*t]),n.oval(av,0,-6,0,2.15,1.75,2.15,3),n.oval(oo,.2,-8.5,0,2.2,2.1,2,3.6),n.box(Nf,-1,-7,-2,1,-6,2),n.box(ei,-1,-10,-1,1,-8,2),n.box(Zs,-1,-10,-1,0,-10,1),n.box(on,1,-9,-2*t,2,-8,-t)},thigh(n,t){n.oval(ao,0,-5,0,2.85,6.9,2.82,2.8),n.oval(wc,.6,-6,0,2.3,5.45,2.65),n.stroke(Uf,[0,-3,3*t],[0,-7,2*t]),n.stroke(on,[1,-5,2*t],[1,-10,2*t]),n.oval(_s,0,-10,0,2.08,1.6,2.04,3)},shin(n,t){n.oval(ao,0,-5.5,0,2,6.7,1.97),n.oval(Tc,-.42,-6.1,0,2.18,4.8,2.05,3),n.oval(on,1,0,0,1.7,2.2,2.05),n.oval(Si,0,-2.45,0,2.16,.93,2.15,3.4),n.stroke(Si,[2,-2,0],[2,-8,0]),n.box(on,-1,-9,2*t,1,-9,2*t),n.box(Zs,1,-9,2*t),n.stroke(on,[-1,-4,2*t],[1,-6,2*t]),n.stroke(on,[-1,-6,2*t],[1,-8,2*t])},foot(n){n.oval(Tc,1,-1,0,3.8,1.5,2,3.5),n.box(oo,-2,-2,-2,4,-2,2),n.box(ao,3,-1,-1,5,-1,1),n.box(Si,3,-1,-2,3,0,2),n.box(on,-1,-1,-2,0,0,2),n.box(wn,3,0,0)}},Tn=9868442,oi=6841714,gn=12632779,Un=16183521,mn=3420732,nl=11768695,lv=5326663,Ks=2235428,hv=[Tn,oi,gn,Un,mn];function uv(n){n.oval(oi,-2,-1,0,20,10.3,9.4),n.oval(Tn,-2,.3,0,20.2,10.5,10.3),n.oval(Tn,-13,-.2,0,9.6,10.3,9.4),n.oval(Tn,11,-.3,0,9.5,10.3,10),n.oval(gn,-2,4.7,0,18.3,5.95,9.55),n.oval(Tn,12,3,0,10.5,7.6,10.1),n.oval(gn,11,6,0,8,4.27,9),n.oval(Un,15,-1,0,6.4,8.9,8),n.oval(nl,-3,-7,0,16,4.5,8.6);for(const t of zt){for(let e=-16;e<=13;e+=3){const i=(e<-11?8:9)*t;n.stroke(e%2?Tn:nl,[e,-3,i],[e-2,-9+Math.sin(e),i-t],2.1,.5),n.stroke(e%2?gn:Tn,[e,3,i],[e-2,-2,i+t],1.65,.5)}for(const e of[-15,-10,-5,0])n.stroke(oi,[e,8,6*t],[e-2,4,9*t],1,.4),n.stroke(oi,[e-2,4,9*t],[e-3,0,(e<-12?9:10)*t]);n.stroke(Un,[16,2,7*t],[13,-6,9*t],3,.5),n.stroke(gn,[13,5,8*t],[8,0,11*t],2.5,.5),n.stroke(gn,[8,6,8*t],[4,2,10*t],1.6,.5),n.stroke(oi,[-4,4,10*t],[-7,2,10*t]),n.stroke(gn,[-12,6,t*8],[-19,2,t*8],1.8,.6),n.stroke(Tn,[-14,4,t*8],[-19,-2,t*9],2.2,.6),n.stroke(oi,[-13,5,t*9],[-16,2,t*10],1,.4),n.stroke(oi,[0,5,t*10],[-4,0,t*11],1,.4),n.stroke(gn,[-1,4,t*10],[-6,0,t*11],1.1,.4),n.stroke(gn,[3,3,t*10],[0,-1,t*11],1,.5)}}function dv(n){n.oval(Tn,1,.3,0,8,7.4,8.7),n.oval(gn,3,2,0,6.4,5.6,8),n.oval(Tn,6,1,0,4,5.7,7.1,2.8),n.oval(gn,6,3,0,3.6,4,6.6),n.oval(Un,6,-3,0,3.6,3.3,7.2);for(const t of zt)n.oval(mn,.2,4.5,t*8.5,2.45,2.95,3),n.oval(gn,1,4.8,t*8.5,2.1,2.55,2.6),n.oval(lv,2.2,4.6,t*9,1.2,1.75,1.7),n.box(nl,3,4,t*9,3,5,t*9),n.stroke(Tn,[3,1,t*6],[-1,-2,t*11],3.8,.6),n.stroke(gn,[5,0,t*7],[1,-5,t*10],3.2,.7),n.stroke(Un,[6,-2,t*6],[2,-6,t*8],2.9,.55),n.stroke(Un,[8,0,t*5],[3,-2,t*10],2.45,.7),n.stroke(Un,[7,0,t*7],[4,-4,t*11],2.2,1.2),n.stroke(gn,[5,-2,t*8],[2,-6,t*10],2.25,.7),n.stroke(mn,[9,1,t*6],[5,0,t*11],1.15,1),n.stroke(mn,[5,0,t*11],[1,-1,t*11],1.1,.4),n.stroke(mn,[9,-1,t*5],[6,-3,t*11],1.15,1.1),n.stroke(mn,[6,-3,t*11],[3,-4,t*11],1.12,.55),n.stroke(Un,[8,-3,t*6],[4,-5,t*9],1.2,.35),n.stroke(Un,[9,1,t*3],[9,0,t*6],1.2,.6),n.box(Ks,9,1,t*2,10,3,t*6),n.box(Ks,9,2,t*7,9,3,t*7),n.box(Fs(16363067),10,2,t*3,10,2,t*6),n.box(Fs(16764770),10,1,t*3,10,1,t*5),n.box(Ks,10,2,t*4),n.box(Un,10,2,t*6),n.box(Un,10,0,t*3,10,0,t*5),n.stroke(Un,[10,3,t*2],[8,5,t*6],1,.65),n.stroke(mn,[10,3,t*3],[9,4,t*6]),n.box(oi,9,5,t*2),n.box(mn,8,6,t*4),n.box(mn,6,7,t*2),n.box(mn,4,7,t*4),n.box(mn,4,6,t*6),n.box(mn,7,5,t*6);n.oval(nl,9,1,0,1.6,3.1,2.15),n.oval(Ks,9,-3,0,2.5,1.25,4,3);for(const t of zt)n.oval(Un,9.7,-1.6,2*t,2.15,1.7,2.4,2.8),n.box(oi,11,-2,t*3),n.box(oi,11,-1,t*4),n.box(16775131,11,-3,t*3,11,-4,t*3);n.box(Ks,11,0,-2,12,0,2),n.box(Ks,12,-1,-1,12,-1,1),n.box(Ks,12,-2,0),n.box(9988960,12,0,-1,12,0,1)}function fv(n,t){if(!t){n.stroke(Tn,[0,0,0],[-8,-4,0],3.5,3.85),n.repaint(e=>e===-6||e===-5?mn:void 0);return}n.stroke(Tn,[0,0,0],[-6,-4,0],3.8,4),n.stroke(Tn,[-6,-4,0],[-14,-4,1],4,3.6),n.repaint((e,i)=>{if(e<=-14||e<=-1&&(1-e)%4===0)return mn;if(i<-5)return oi;if(i>-2)return gn})}const{abs:Ac,sin:Ei,cos:kf,floor:pv,round:na}=Math,ni=2169375,ch=2497310,lh=16774093,mv={tiger:[16024101,12801305,16755782,16772550,2365724],leopard:[14587699,11232803,16105311,16771764,3416092],jaguar:[12679715,8798749,15376445,16044946,2431256],cheetah:[15381075,11367213,16700535,16772547,3547680],cougar:[12814930,9917236,15314021,16768686,4533028],snow:[13093327,9673902,15198175,16775916,4409432],manul:hv,lynx:[12420182,8999484,14855536,16770760,3810594],wolf:[8421250,5065556,10855843,15655108,3551805],hyena:[11896654,7620913,13409374,15319685,4993061],jackal:[13859380,9717025,15247182,16768929,4798777],blackbear:[3025718,1710113,4735820,16770999,1512474],polar:[15657433,12699598,16775393,14739439,2500142],wolverine:[5519404,3417642,7753784,13802339,2563619]},gv={tiger:[20,30.5,19,4.5,1.1,7.6,3.8],leopard:[20,29.5,19,4,.95,6.3,3.1],jaguar:[18,28.5,17,4,1.12,7.7,3.9],cheetah:[24,32.5,20,4,.8,5.1,2.5],cougar:[21,30.5,19,4,.96,6.3,3.25],snow:[18,28.5,18,4,1.02,7.4,3.65],manul:[15.5,26.5,18,5.6,1.03,10,3.35],lynx:[22,31.5,17,5,.97,6.2,3.1],wolf:[22,32.5,18,5,.96,6.6,3.15],hyena:[21,32.5,17,2,1.01,7.2,3.55],jackal:[22,31.5,18,5,.91,5.7,2.65],blackbear:[19,30.5,17,3,1.04,9.3,4.35],polar:[19,30.5,21,3,.98,9.7,4.65],wolverine:[14,23.5,17,2,.93,7.3,3.35]};class _v{constructor(t){this.id=t;const e=gi[t];this.height=e.shoulder/100,this.colors=mv[t],this.dimensions=gv[t],this.headScale=this.dimensions[4],this.width=this.dimensions[5],this.radius=this.dimensions[6],this.cat=e.family==="cat",this.hound=e.family==="canine",this.ursine=e.family==="bear",this.narrow=t==="jackal"||t==="cheetah",this.deepFur=t==="manul"||t==="snow"||t==="lynx"||t==="wolf",this.longJaw=this.hound||t==="polar",this.rump=t==="hyena"?-3.5:t==="cougar"||t==="cheetah"?1.5:0,this.snout=t==="manul"?12.5:this.cat?13.5:this.longJaw?16.5:14.5,this.forward=e.front/(this.dimensions[2]+this.headScale*(this.snout+(this.cat?.33:-.08)))}id;colors;height;dimensions;cat;hound;ursine;narrow;deepFur;longJaw;headScale;width;radius;rump;forward;snout;markings(t,e=0,i=!1){const{id:s}=this,[,r,,o,a]=this.colors;if(s==="manul"){i&&t.repaint((h,c,p,m)=>{if(c===-4||c===-7&&h<1)return r;if(m===this.colors[2]&&Ac(p)>=2&&c<=1)return this.colors[0]});return}s==="cougar"||s==="wolf"||s==="jackal"||this.ursine||s==="wolverine"||t.repaint((h,c,p,m)=>{const u=p>0?1:-1;if(m===o||!i&&c<-5||i&&c<-9)return;if(s==="tiger"){const T=h+e+.33*u,C=T+.42*Ei(T*.47+c*.67)+.26*c*Ei(T*.27),A=(C+72)%5.65,E=-4+2.5*Ei(pv((C+72)/5.65)*2.7);return i?Ac(h)<2.7&&Ac(p)>1&&(c+15+.5*h+u*.4)%4.5<1.5?a:void 0:c>=E&&(A<.85+(c-E)*.13||A>3.8&&A<4.85&&c>3.1+Ei(T*1.5))?a:void 0}const d=s==="leopard"||s==="jaguar"||s==="snow",g=(s==="jaguar"?6.2:s==="snow"?5.6:d?5:s==="lynx"?5.2:3.9)*(i?.85:1),x=h+e+.24*c+.4*Ei(c*1.4+p*.4),f=c+(i?.1:-.42)*Ac(p)+.35*kf(h*.8),l=na(f/(g*.86)),S=na((x+l%2*g*.5)/g),_=l*17+S*31+u*5,M=x-(S-l%2*.5)*g+Ei(_)*g*.1,y=f-l*g*.86+kf(_*7)*g*.09,v=(M*M+y*y*1.16)/(g*g);if(!(s==="lynx"&&Ei(_)<.25)&&!(s==="hyena"&&c>5)){if(!d||i&&c<-4)return v<(s==="lynx"?.032:.064)?a:void 0;if(!(v>.154+.023*Ei(_+y))){if(s==="jaguar"&&v<.013)return a;if(v<(s==="jaguar"?.06:.039))return s==="snow"?r:this.colors[0];if(!(s!=="jaguar"&&Ei(_)>.45&&M>0&&y<0))return a}}})}body(t){if(this.id==="manul")return uv(t);const{id:e,width:i,rump:s,narrow:r,ursine:o}=this,[a,h,c,p,m]=this.colors,u=this.dimensions[1]-this.dimensions[0]-.5,g=o||e==="jaguar"||e==="wolverine"?10:r?5.5:7.5;t.oval(h,-2,s*.5,0,18.5,g,i*.89),t.oval(a,-5,1.9+s*.5,0,15.5,u-2.6,i*.92),t.oval(a,-13,s,0,8.5,7.5+i*.12,i),t.oval(c,-12,3+s,0,7.5,5,i*.82),t.oval(a,7,.1,0,12,u,i*1.05),t.oval(c,7,4,0,11,u-4,i*.96),t.oval(a,10,-2,0,8.5,g-.3,i),(this.cat||this.hound)&&(t.oval(p,6,-g+.6,0,10.4,2.5,i*.69),t.oval(p,14,-2,0,5.3,6,i*.75),t.oval(a,14,2,0,7.4,6.9,i));const x=this.dimensions[2],f=this.dimensions[3];if(t.stroke(a,[10,1,0],[x,f,0],i+.3,i*.91),e==="cheetah"&&(t.oval(a,8,-3,0,7.7,6.4,5.6),t.oval(p,10,-7,0,5,2.6,4.5)),e==="wolf"||e==="jackal"||e==="hyena"){const l=e==="hyena",S=e==="jackal";t.oval(m,-3,4+s*.5,0,15.5,4,i*.82);for(let _=-15;_<=11;_+=2){const M=na(5+(_+14)*.13+(l?_*.15:.1));t.stroke(l?h:m,[_,M,0],[_-3,M+(l?4:1.5)+Ei(_),0],2,.5);for(const y of zt){const v=M-(S?3:2.4),T=na(i*.72)*y;t.stroke(_%4===1?h:m,[_,v+1,T],[_-3,v-2,T+y],1.7,.35)}}if(!l)for(const _ of zt)t.stroke(p,[15,2,4*_],[12,-8,3*_],3,.8),t.stroke(c,[12,5,5*_],[6,0,7*_],2.5,.5),t.stroke(a,[10,1,5*_],[7,-3,6*_],2,.4)}if(this.deepFur||e==="tiger")for(const l of zt)t.stroke(a,[16,4,5*l],[11,-3,7*l],3,.5),t.stroke(c,[14,6,5*l],[10,3,7*l],2,.5),t.stroke(p,[17,-2,4*l],[14,-7,5*l],2,.7);if(o)if(t.oval(a,-7,0,0,16,10,i),t.oval(h,0,-4,0,17,7.5,i*.9),t.oval(a,8,1,0,11,10.3,i*1.04),t.oval(c,-4,5,0,16,5.2,i*.82),e==="blackbear"){t.oval(a,12,1,0,7,9.3,8);for(const l of zt)t.stroke(p,[17,3,6*l],[19,-3,0],1.5,1.1),t.stroke(c,[11,7,l*6],[7,4,9*l],1.6,.6)}else t.stroke(a,[9,1,0],[22,3,0],9,6.5),t.stroke(c,[9,7,0],[22,7,0],3.7,2.9),t.stroke(h,[13,-5,0],[21,-2,0],3,2.5);if(e==="wolverine"){t.oval(a,0,-1,0,19,8.7,7.5);for(const l of zt)t.stroke(p,[14,4,5*l],[-3,1,7*l],1.4,2),t.stroke(p,[-3,1,7*l],[-17,5,5*l],2,1.6),t.stroke(h,[12,-2,6*l],[-11,-3,6*l],2.3,2.7)}this.markings(t)}face(t){if(this.id==="manul")return dv(t);const{id:e,cat:i,hound:s,ursine:r}=this,[o,a,h,c,p]=this.colors,m=e==="lynx",u=e==="hyena",d=e==="polar",g=e==="wolverine",x=e==="jaguar"||e==="tiger"||e==="snow"||u,f=x?7:6;if(t.oval(o,2,1,0,8,7.3,f+.35,2.55),t.oval(h,4,2,0,6.6,5.6,f,2.5),(s||d)&&t.oval(o,-1,1,0,6.2,6.7,6.6),i){t.oval(o,6,1,0,5.4,5.7,f-.2,2.7),t.oval(h,8,1,0,3.8,5,4.4);for(const _ of zt){if(t.oval(c,7,-.9,_*(f-2),3.8,2.8,2.6),(m||e==="snow"||e==="tiger")&&(t.stroke(c,[6,0,_*5],[1,-4,_*(m?10:8)],2.8,.4),t.stroke(c,[5,-1,5*_],[3,-6,7*_],2.3,.6),t.stroke(h,[5,2,6*_],[1,1,8*_],1.6,.4)),m?(t.stroke(p,[1,5,5*_],[0,12,6*_],3,.5),t.stroke(ni,[0,11,_*6],[-2,16,7*_],1,.4),t.stroke(c,[3,5,5*_],[1,10,6*_],1.5,.5)):(t.oval(p,1,7,5*_,2.3,2.9,2.6),t.oval(e==="snow"?c:h,2.5,7,5*_,1.5,2.3,2),t.oval(a,3.5,7,5*_,1.2,1.7,1.4),t.box(c,-1,7,5*_,-1,8,5*_)),e==="tiger")t.stroke(p,[6,5,5*_],[1,3,7*_],1.3,.4),t.stroke(p,[7,2,6*_],[2,0,8*_],1,.4),t.stroke(p,[7,0,6*_],[3,-2,8*_]),t.stroke(p,[5,7,2*_],[8,5,_],1,.4),t.stroke(p,[1,6,3*_],[3,7,_]);else if(e!=="cougar"){for(let v=0;v<4;v++)t.box(p,3+v,4+v%2,_*(f-1)),t.box(p,2+v,6+v%2,3*_);t.box(p,5,1,f*_,6,1,f*_)}t.stroke(c,[10,4,_*2],[7,5,5*_],1,.5);const M=x?6:5,y=Fs(e==="snow"?8121082:e==="jaguar"?13362491:16761642);t.stroke(ni,[11,3,2*_],[8,4,M*_],1,.65),t.box(ni,9,1,(M-1)*_,10,3,M*_),t.box(ni,11,2,2*_,11,3,(M-1)*_),t.box(y,10,2,M*_),t.box(y,11,2,(M-1)*_),t.box(c,9,0,_*M,10,0,_*M),t.box(p,8,3,_*M),e==="tiger"&&(t.stroke(p,[4,8,_*2],[9,6,_],1,.45),t.stroke(p,[4,7,_*5],[9,5,_*2]),t.stroke(p,[6,4,_*7],[3,5,_*7]),t.stroke(c,[8,4,_*6],[10,4,_*3])),e==="cheetah"?t.stroke(ni,[10,2,4*_],[11,-2,4*_],1,.6):t.stroke(a,[11,1,3*_],[11,-1,4*_])}t.oval(ni,10,-3,0,3.5,1.5,4,3);for(const _ of zt)t.oval(c,10.5,-1.5,2*_,2.7,2.2,2.4,2.6),t.box(a,10,-1,4*_),t.box(a,11,-2,4*_),e==="cougar"&&t.stroke(p,[12,0,2*_],[12,-2,4*_]),t.box(lh,12,-3,3*_,12,-5,3*_);t.oval(ch,12.5,0,0,1.25,1.05,2.3,3),t.box(ch,13,-2,0),(e==="tiger"||e==="snow")&&t.box(11364704,13,1,-1,13,1,1);return}const l=this.longJaw?16:14,S=g?9461824:u?p:e==="blackbear"?12027224:c;for(const _ of zt){if(s&&!u){const M=e==="jackal"?14:12;t.stroke(p,[1,5,4*_],[0,M,6*_],3.5,.5),t.stroke(h,[2,5,4*_],[1,M-2,6*_],2,.5),t.stroke(a,[3,6,4*_],[2,M-3,6*_],1.4,.4),t.stroke(c,[6,1,5*_],[0,-2,8*_],2.6,.6),t.stroke(c,[4,-1,5*_],[1,-6,6*_],2.4,.5),t.stroke(p,[4,6,4*_],[8,2,4*_],1.7,.7)}else{const M=u||e==="blackbear"?3.1:2.35;t.oval(p,0,7,5*_,2.2,M+1,M),t.oval(o,1,7,5*_,2,M,M),t.oval(a,2,7,5*_,1.2,M-.6,M-.8),u&&t.oval(p,3,8,5*_,1,2,1.9)}g&&t.stroke(c,[0,4,5*_],[7,4,4*_],1,1.6),u&&t.stroke(p,[5,0,6*_],[9,-1,4*_],1.5,1.7),t.stroke(ni,[7,3,5*_],[10,2,3*_],1.2,.6),t.box(ni,8,1,5*_,9,2,5*_),t.box(Fs(r?16759108:16768357),9,2,5*_),t.box(ni,9,2,4*_),t.stroke(h,[6,4,_*5],[9,3,_*4])}t.oval(S,9,-1.3,0,l-9,3.3,4.1,2.9),t.stroke(u?p:o,[7,1,0],[l-2,.1,0],3.2,2.45),t.oval(ch,l-1,0,0,1.9,1.7,2.8,3),t.box(5324872,l,1,-1,l,1,1),t.box(ni,10,-3,-3,l-2,-3,3);for(const _ of zt)t.box(lh,l-3,-3,3*_,l-3,-5,3*_)}jaw(t){const[e,,,i]=this.colors,s=this.snout-6;t.oval(this.cat||this.longJaw?i:e,s*.47,-1.2,0,s*.51,2,3.45,2.8),t.oval(ni,s*.5,0,0,s*.53,1.1,3.3,3),t.oval(12342089,s*.58,.5,0,s*.39,.9,2.3);for(const r of zt)t.box(lh,s-3,0,2*r,s-3,1,2*r)}tail(t,e){if(this.id==="manul")return fv(t,e);const{id:i,cat:s,ursine:r}=this,[o,a,h,c,p]=this.colors;if(r||i==="lynx"){if(e)return;r?t.oval(o,-4,-2,0,3,3.4,2.6):(t.stroke(o,[0,0,0],[-7,-3,0],2.4,1.8),t.stroke(p,[-7,-3,0],[-9,-4,0],2.1,1.5));return}if(!s){if(e)return;const f=i==="wolf",l=i==="hyena",S=i==="wolverine",_=l?[-12,-13,0]:S?[-18,-10,0]:[-20,-15,0];t.stroke(o,[0,0,0],[-9,-5,0],3.2,f?4.2:3.1),t.stroke(h,[-6,-6,0],[-12,-11,0],3.3,2.6),t.stroke(l||S?a:o,[-8,-5,0],_,f||S?4.7:3.8,.7),t.stroke(p,[_[0]+4,_[1]+3,0],_,2.8,1),t.stroke(f?c:a,[-7,-9,0],[_[0]+1,_[1]-1,0],2,.5);return}const m=i==="snow",u=i==="jaguar",d=m?3.3:i==="tiger"?2:1.65;if(!e){t.stroke(o,[0,0,0],[-5,-2,0],d+.6,d),t.stroke(o,[-5,-2,0],[-8,-4,0],d),i==="tiger"&&t.stroke(p,[-5,-2,0],[-6,-2,0],d+.15);return}const g=m?[[0,0,0],[-7,-6,0],[-15,-7,1],[-21,-4,2],[-24,2,3],[-22,6,2]]:u?[[0,0,0],[-6,-5,0],[-12,-5,1],[-15,-2,1]]:i==="cheetah"?[[0,0,0],[-10,-4,0],[-21,-6,2],[-27,-2,2],[-28,3,2]]:[[0,0,0],[-6,-7,0],[-12,-10,1],[-19,-9,2],[-22,-4,2],[-21,0,2]];for(let f=1;f<g.length;f++)t.stroke(o,g[f-1],g[f],d,d);const x=g[g.length-1];t.repaint((f,l)=>{const S=Math.hypot(f-x[0],l-x[1]);if(i==="cougar")return S<5?p:l<-9?c:void 0;if(S<2.5&&(m||i==="cheetah"||i==="leopard"))return c;const _=na((f>-16?-f:16+l+8)*.43);if((i!=="cheetah"||f<-16)&&_%2===1)return p;if(l<-9||i==="cheetah"&&f<-16)return c})}}const{sin:oe,cos:yo,PI:ya,acos:xv,max:pr,min:Mv,abs:ka}=Math,ze=2431008,Js=5516323,Rc=9785389,Qs=7419167,Vn=14981946,go=16766571,Os=16772543,tr=7344930,Xi=12394021,co=15746087,Ln=13202243,ii=15309406,wi=14189644,Ff=10373419,hh=16760184,xs=2693660,lo=4663585,li=13140528,yr=14918210,Is=16039256,Cs=16767629,Pi=5448987,Ci=7811093,Ai=10962198,er=13197342,Of=14778920;function vv(n,t){const e=t==="human"&&n.appearance==="female",i=e?cv:t==="flare"?iv:t==="titan"?sv:void 0,s=new mi,r=Qt(s);r.rotation.y=-ya/2;const o=n.height/100,a=n.weight/(23.5*o*o),h=a<1?.47+.53*a**.7:1+.59*Math.log(a),c=h**.82,p=h**1.08,m=Mo((h-1)*.95),u=Te.clamp((n.reach/n.height*52-13*c)/39,.68,1.37);r.scale.setScalar(o/(t==="flare"?51.45:51));const d=Qt(r),g=Qt(d),x=Qt(g);x.scale.set(p,1,c);const f=Qt(g,t==="titan"?1.5:.5,21,0);ce(f,v=>{if(i)return i.head(v);v.oval(Ln,0,0,0,4.2,5,4.1,3.5),v.oval(wi,1,0,0,3.7,4.4,3.6,3.8),v.box(ii,3,-2,-3,4,2,3),v.box(Ln,3,-3,-2,4,-2,2),v.box(xs,4,-3,-2,4,-3,2),v.box(lo,4,-4,-1,4,-4,1),v.box(hh,5,-1,0,5,0,0),v.box(Ln,5,-1,0);for(const T of zt)v.box(ze,4,0,T,4,1,3*T),v.box(Os,4,0,3*T),v.box(ze,4,0,2*T),v.box(Os,3,0,3*T),v.box(xs,4,1,T,4,1,2*T),v.box(lo,3,1,3*T,4,2,3*T),v.box(ii,0,-1,4*T,1,0,4*T),v.box(Ln,1,-1,4*T),v.stroke(lo,[2,-1,T*3],[4,-3,2*T]),v.box(xs,1,1,4*T,2,2,4*T);v.oval(xs,-1,3,0,4.8,3.3,4.4,3),v.oval(xs,-2.5,.5,0,2.5,3.2,3.8),v.box(xs,-3,3,-3,3,5,3),v.box(lo,1,5,-2,3,6,2),v.box(xs,3,4,-3,4,5,0),v.box(lo,-4,4,3,-1,5,3),v.box(lo,-4,4,-3,-2,5,-3),v.box(Xi,-4,2,-4,3,2,4),v.box(co,4,2,-2,4,2,2),v.box(tr,-5,2,-3,-5,2,3);for(const T of zt)v.box(Vn,3,2,4*T),v.box(ii,2,-1,3*T,3,-1,3*T),v.box(xs,3,1,3*T,4,1,3*T)});const l=e?Qt(f,-4,3.65,0):Qt(f,t==="titan"?-4:-5,2,-1);ce(l,v=>{if(i)return i.ribbon(v);v.box(tr,-1,-1,-1,0,0,1),v.stroke(Xi,[-1,0,0],[-4,-2,0],1.1,1),v.stroke(co,[-4,-2,0],[-7,-2,1]),v.stroke(tr,[-1,-1,-1],[-5,-5,-2],1.3,.8)}),ce(x,v=>{if(i)return i.chest(v);v.oval(Ff,0,16,0,2.7,4.4,3.1),v.oval(Ln,-.3,9,0,3.9,7.8,5.7),v.oval(wi,0,12,0,4,5.3,7.1),v.oval(Ln,0,5,0,3.3,6.1,4.6);for(const T of zt){v.oval(ii,2.6,12.5,3*T,2,2.9,3,2.9),v.box(wi,4,10,T,4,10,4*T),v.stroke(hh,[4,15,2*T],[3,15,5*T]),v.oval(wi,-2,11,4*T,2.2,4,2);for(let C=0;C<3;C++)v.oval(C===2?ii:wi,2.75,4+C*2,T*1.5,1.35,1.1,1.45,3)}m>.1&&(v.oval(Ln,.25,7,0,3.7+m,5.7,4.9+1.2*m),v.oval(wi,1.5,6.5,0,2.5+1.1*m,4.5,4.4+m));for(let T=0;T<14;T++){const C=Math.round(-4+T*.72),A=T+3,E=T>11?3:T>5?4:3+Math.round(1.6*m);v.box(tr,E,A,C-1,E+1,A,C+1),v.box(T%4===0?Xi:13969948,E+1,A,C,E+1,A,C+1);const b=T>11?3:4;v.box(Xi,-b,A,C-1,1-b,A,C+1)}v.box(Xi,-3,16,3,3,17,6),v.box(co,0,17,4,3,17,5),v.oval(Vn,5,13,3,1.1,1.6,1.6),v.box(go,6,14,3),v.box(Qs,6,13,3)});const S=Qt(d);S.scale.set(h,1,h**.95),ce(S,v=>{if(i)return i.belt(v);v.oval(ze,0,-1,0,4.3,3.8,5.5,3);for(const T of zt){for(let C=-2;C<=2;C++){const A=C*2,E=-6+ka(C)%2,b=(4-Math.floor(ka(C)*.5))*T;v.box(C%2?Rc:Qs,b,E,A-1,b-T,-1,A),v.box(Js,b+T,E+1,A-1,b+T,-2,A-1),v.box(Vn,b+T,E+1,A-1)}v.box(Qs,-2,-4,T*5,2,-1,T*5),v.box(Vn,1,-3,T*5)}v.box(tr,4,-7,-1,5,0,1),v.box(Xi,5,-6,0,5,-1,1),v.box(Vn,5,-6,-1,5,-6,1),v.oval(Js,0,.6,0,4.8,2.2,5.8,4),v.box(Qs,4,0,-4,4,2,4),v.box(Vn,5,0,-1,5,2,1),v.box(go,5,2,-1,5,2,1),v.box(Js,5,1,0),v.box(Xi,-4,2,-5,3,3,5),v.box(co,3,3,1,4,3,4)});const _=Qt(d,-3*h,2,4*c);ce(_,v=>{if(i)return i.scarf(v);v.box(tr,-2,-2,0,0,0,1),v.stroke(Xi,[-1,-1,0],[-5,-5,1],1.4,1.1),v.stroke(co,[-3,-3,2],[-6,-7,1]),v.stroke(tr,[-1,-1,0],[-3,-7,0],1.2,.5)});const M=zt.map(v=>{const T=Qt(g,0,14,v*6.8*c),C=Qt(T,0,-8.4,0),A=ce(T,N=>{if(i)return i.arm(N,v);N.oval(wi,0,0,0,3,3.1,2.7),N.oval(ii,.6,-.5,.3*v,2.4,2.7,2.4),N.oval(Ln,-.5,-4.8,0,2.2,4.3,2.2),N.oval(ii,.7,-4,0,2,3,2.1),N.oval(v===1?Xi:Js,0,-2,0,2.9,1.2,2.6,4),N.box(v===1?co:Vn,-1,-2,2*v,1,-2,2*v)});T.scale.setScalar(u);const E=ce(C,N=>{if(i)return i.fist(N,v);N.oval(Ln,0,-.8,0,2.1,2.9,2.1),N.oval(Js,0,-4,0,2.2,3.4,2.2,3.5),N.box(Qs,-1,-6,-2,1,-2,2);for(const V of zt)N.box(Vn,-1,-2,V*2,1,-2,V*2),N.stroke(Rc,[-1,-3,V*2],[1,-5,V*2]);N.box(Vn,-2,-6,-1,2,-6,1),N.box(go,-1,-6,-2,1,-6,2),N.oval(wi,.2,-8.5,0,2.2,2.1,2,3.6),N.box(ii,-1,-10,-1,1,-9,1),N.box(Ln,1,-9,-2*v,2,-8,-v),N.box(hh,-1,-10,0,0,-10,1)}),b=h**.86/u;A.scale.set(b,1,b),E.scale.copy(A.scale);const R=Qt(d,0,0,3.1*v*c),I=Qt(R,0,-11.4,0),U=Qt(I,0,-11.6,0);return ce(R,N=>{if(i)return i.thigh(N,v);N.oval(Ff,0,-3,0,2.9,5,2.9),N.oval(wi,.4,-6,0,2.8,5.4,2.5),N.oval(ii,1,-7,0,2,4,2),N.oval(Ln,0,-10,0,2.2,2.6,2)}).scale.set(h**.93,1,c),ce(I,N=>{if(i)return i.shin(N,v);N.oval(wi,0,0,0,2,2.2,2.1),N.oval(ii,1,0,0,1.5,1.6,1.6),N.oval(Ln,-.5,-5.6,0,2.1,5.9,1.9),N.oval(Qs,-.3,-6,0,2.15,4.6,2.1,3),N.oval(Vn,0,-3,0,2.2,1.1,2.1,4),N.oval(Js,0,-9,0,2.1,1.2,2,4),N.stroke(Rc,[-1,-4,2*v],[1,-8,2*v]),N.stroke(Rc,[1,-4,2*v],[-1,-8,2*v]),N.box(Vn,2,-8,-1,2,-4,1),N.box(go,2,-7,0,2,-4,0)}).scale.set(h**.71,1,h**.71),ce(U,N=>{if(i)return i.foot(N);N.oval(Ln,1,-1,0,3.8,1.5,2,3.5),N.box(ze,-2,-2,-2,4,-2,2),N.box(Js,-1,-1,-2,0,0,2),N.box(ii,3,-1,-1,5,-1,1),N.box(Qs,3,-1,-2,3,0,2),N.box(Vn,3,0,0)}).scale.set(h**.31,1,h**.57),{s:v,arm:T,elbow:C,leg:R,knee:I,foot:U}});l.userData.flexible=_.userData.flexible=!0;const y=(v,T,C,A=o*.62,E)=>{const b=v==="down"?1:v==="fall"?_l(T):0,R=1-b,I=v==="run",U=I||v==="walk",P=oe(C*(t==="titan"?2.12:2.8))*R,O=I?40:22,B=E==null?C*(I?2.28:1.36):E/(O*r.scale.x*s.scale.x),N=U?Ye(T*8)*Ye((1-T)*9):0,V=N*(I?1:.48),j=2*ya*B,Q=v==="punch"?Jt(T,t==="flare"?.38:e?.345:.3,.6,e?.87:.96):0,Y=v==="kick"?Jt(T,e?.32:.27,.6,e?.88:.91):0,K=v==="punch"||v==="kick"?Jt(T,0,.315,.56):0,ut=v==="punch"||v==="kick"?Jt(T,.6,.73,1):0,ht=v==="dodge"?Jt(T,.05,.49,.98):0,q=v==="guard"?Ye(T/.36)*Ye((1-T)/.24):0,$=v==="guard"?Jt(T,.57,.66,.9):0,tt=v==="hit"?Jt(T,0,.21,.88):0,lt=v==="hit"?Jt(T,.08,.47,1):0,it=v==="fall"?Jt(T,0,.22,.64):0,gt=A/r.scale.y,Dt=Te.clamp(gt*.76-.8,3.65,34),k=Mo((21-Dt)/16),Lt=Mo((Dt-25)/9),F=Te.clamp(35.5-gt*.88,-5,24)*Q,G=Q*(t==="human"?1.5:.42)+Y*(4.2+3.8*k+2.4*Lt)-K*1.92-2.4*ht-1.6*lt-$+.78*ut,z=23.3+.32*P-V*(2.14+1.02*yo(2*j))-5.4*ht-1.55*q-1.7*K-1.84*lt-$-6.5*k*Y-pr(0,F)*.44,st=v==="fall"?Jt(T,.78,.89,1):0;d.position.set(G-b*6,z*R+(t==="human"?5.3:6.65)*b+22.6*b*R,1.3*V*oe(j)+2.4*ht-2.1*Y+.8*tt),d.rotation.z=b*(ya/2-.025),g.rotation.z=-.1+P*.014-.26*V-.21*Q-.015*F+.32*Y+.18*K+.35*tt-.145*lt-.36*ht+.12*b+.12*$+.23*it-.04*st,g.rotation.y=(-.33-.21*V*yo(j)+.8*Q-K*.41+.06*oe(C*1.6)+.19*ut+.31*ht-.25*Y-.31*tt+.16*q)*R,g.rotation.x=.15*ht-.11*tt+.09*V*oe(j)+.13*Y+.08*it,x.scale.set(p*(1+.025*P+.035*K),1+.007*P,c*(1+.018*P)),f.rotation.z=.02+.025*oe(C*2.4)*R+.18*V-.14*Y-q*.18+tt*.34-.2*lt+.13*ht-.12*K+.08*it-.14*st,f.rotation.y=-g.rotation.y*.68+.045*oe(C*1.5)*R-.21*b-.22*tt,f.rotation.x=-.24*ht+.16*tt,l.rotation.z=-.1+.18*oe(C*4)*R-.42*V-.44*Q+.28*ut+.32*tt+b*(t==="flare"?-2.32:1.62);const H=e?(1-pr(Q,Y,q,ht,N,tt,lt,K))*R:0;if(e){const W=oe(C*3.8)*H;g.rotation.y-=.16*H+.045*W,g.rotation.z+=.045*H,d.position.z+=.7*W,f.rotation.y+=.11*H,l.rotation.z=.07+.077*oe(C*3.2)*R-.62*V-.54*Q-.35*Y+.32*ut+.46*tt-.46*ht+.22*K+1.55*b,l.rotation.y=.12*oe(C*4.2)*R+.36*ht-.24*Y+.13*ut}_.rotation.z=-.2+.14*oe(5*C)*R-.63*V-.56*Y-.36*Q+.21*ut+1.09*b,_.rotation.y=.18*oe(6*C)*R+.32*ht-.25*tt;for(const{s:W,arm:pt,elbow:vt,leg:D,knee:w,foot:Z}of M){const rt=gl(B+(W===1?.5:0),O,I?.43:.5),dt=N*rt.lift,ot=W===1?Q:0,wt=W===-1?Q:0;pt.position.set(m*2.6*(1-ot)+q*.7+.72*wt,14+q*1.9+.78*wt+.3*P,W*6.8*c);const xt=-W*5.5*(1-N)+rt.x*N-(W===1&&v==="kick"?0:G),At=ht*(W===1?3.5:.55);if(Bu(D,w,Z,xt*R,z-2.5-dt*(I?8.1:4.2)-At,11.4,11.6,1,rt.pitch*N),D.rotation.x=W*.13*ht+.08*V*oe(j)+.11*Y,W===1&&v==="kick"){const Ut=xv(Te.clamp((z-Dt)/22.9,-1,1)),mt=2.25*Y*(1-Y)+K*.94+.37*ut;D.rotation.z+=Y*(Ut+.09-D.rotation.z)+mt,w.rotation.z+=Y*(-.18-w.rotation.z)-mt*1.16,Z.rotation.z+=Y*(1.44-Ut-Z.rotation.z)-.27*K}D.rotation.z+=b*(.26+W*.15-D.rotation.z)+.24*it+.11*st,w.rotation.z+=b*(-.7-W*.3-w.rotation.z)-.37*it,Z.rotation.z+=b*(.24-Z.rotation.z),pt.rotation.z=(W===1?.54:.87)+.05*oe(C*3+W)+.79*V*W*yo(j)+ot*(1.16-.009*F)-K*W*.51+q*.32-.42*Y-tt*.66+.24*lt+.16*wt-.17*$-.34*it-.16*ut*W,t==="titan"&&(pt.rotation.z-=.13*(1-ot)*(1-q)),e&&(pt.rotation.z+=(W===1?.18:.08)*H+.18*wt),pt.rotation.z+=b*(.06-pt.rotation.z),pt.rotation.x=-W*(.17+.23*Y+.33*tt+.57*b-.22*q+.17*K),pt.rotation.y=W*(.15*K-.26*ot-.08*tt),vt.rotation.z=(W===1?2.22:1.62)-ot*2.02-.74*V+.12*q+.11*wt-.55*tt,e&&(vt.rotation.z+=(W===1?-.03:.26)*H+.15*wt),vt.rotation.z+=b*(.08-vt.rotation.z),vt.rotation.x=W*(.06-q*.68-.19*wt+.16*ut)}};return y("idle",0,0),{root:s,pose:y}}const bo=4598309,So=7159848,Eo=8999988,wo=12026194,ts=3089701,Io=5322294,il=7424318,zf=10840151,ba=2432813,sl=4404554,rl=6836324,Nn=16733207,Mr=16758826;function yv(n){n.oval(Pi,-3,-1,0,9,11.8,10.5),n.oval(Ci,0,1,0,8,11,10),n.oval(Ai,1,4,0,7.6,8,9.6),n.stroke(Pi,[1,-4,0],[-1,-15,0],6,1);for(const t of zt){for(let e=0;e<7;e++){const i=-9+e*2.4,s=5.7+3.5*oe(e*.55),r=(6+1.3*oe(e*.6))*t;n.stroke([Ci,Ai,Ci,er][e%4],[i,s-3,r],[i-3,-5+oe(e*2.4)*3,r+2*t],3,.7),n.stroke(e%2?Ai:er,[i,s-1,r],[i-3,s-3,r+2*t],1.6,.7)}n.stroke(Pi,[4,-1,t*6],[2,-12,t*5],3,.5),n.stroke(Ci,[5,0,t*5],[4,-9,t*6],3.3,.8),n.stroke(Ai,[6,2,t*6],[6,-6,t*7],2.5,.8),n.stroke(er,[6,5,t*5],[5,-1,t*8],2.2,.7),n.stroke(Of,[5,7,t*5],[2,3,t*9],1.8,.6),n.stroke(Pi,[-7,4,7*t],[-14,-2,8*t],2.5,.6),n.stroke(Ci,[-6,5,8*t],[-11,-5,9*t],2.4,.7),n.stroke(Ai,[-3,5,9*t],[-7,-3,11*t],2.1,.6),n.stroke(Ci,[0,3,9*t],[-3,-6,10*t],2.4,.7),n.stroke(er,[2,4,9*t],[1,-1,11*t],1.5,.4),n.stroke(Ai,[-2,-3,9*t],[-5,-9,8*t],2,.5),n.stroke(Ci,[1,-5,8*t],[-2,-13,6*t],2.2,.5),n.stroke(Ai,[4,-5,6*t],[2,-10,6*t],1.5,.5),n.stroke(er,[5,3,7*t],[4,-3,9*t],1.6,.5),n.oval(Pi,2,8,t*8,2.7,3.7,3),n.oval(yr,3.6,8,t*8,1.8,3.1,2.5),n.oval(Pi,5,8,t*8,1.1,2,1.6),n.box(Ai,5,7,8*t)}for(let t=-3;t<=3;t++){const e=11-ka(t)*.6;n.stroke(t%2===0?Of:er,[3,e-1,t*2],[-4,e+t%2,t*2],1.8,1),n.stroke(t%2===0?er:Ai,[4,e-2,t*2],[6,6,t*2],1.6,.6)}n.oval(li,5,2,0,5.7,6.8,6.2,2.75),n.oval(yr,6.5,2,0,4.6,5.6,5.8,2.7),n.oval(Is,8.5,2,0,3.4,4.7,4.2);for(const t of zt)n.oval(Is,8,-.3,t*4,3.6,2.9,2.1),n.stroke(Cs,[8,.5,t*5],[6,-2,t*7],1.5,.4),n.stroke(li,[9,3.5,t*4],[6,5,t*6],1.2,.5),n.stroke(Pi,[11,3,t*2],[9,4,t*5],1,1),n.box(ze,10,2,t*2,11,3,t*4),n.box(ze,9,2,t*5,10,3,t*5),n.box(ze,10,1,t*4,11,1,t*4),n.box(Cs,9,1,t*5,10,1,t*5),n.stroke(Ci,[11,1,t*3],[12,-1,t*3]),n.stroke(Is,[11,4,t*2],[8,5,t*5]),n.box(ze,9,1,t*5,11,3,t*5),n.box(16768317,10,2,t*5),n.box(16775351,9,2,t*5),n.box(16763416,11,2,t*4),n.box(ze,11,2,t*3),n.box(Cs,9,0,t*5,10,0,t*5);n.oval(yr,11,.5,0,2.5,3.6,2.1),n.oval(ze,10,-3.5,0,4.1,1.6,4.1,3);for(const t of zt)n.oval(Cs,12,-1.5,t*2,2.8,2.1,2.4),n.oval(Os,13,-2,t*2,2,1.6,2),n.box(li,12,-1,t*4),n.box(li,13,-2,t*4),n.box(li,11,-2,t*4),n.stroke(Os,[13,-3,t*3],[13,-5,t*3],1,.4);n.oval(ze,14,0,0,1.4,1.7,2.5,3.5),n.box(6502186,15,1,-1,15,1,1),n.box(ze,15,-2,0)}function bv(n,t){if(t==="lion")return yv(n);if(t==="boar"){n.oval(Io,0,1,0,8.4,8.4,7.2),n.oval(il,3,-.5,0,7.4,6.2,6.6),n.stroke(Io,[5,1,0],[12,-3,0],5.5,3),n.oval(il,9,-1,0,5,3.3,3.8),n.oval(zf,13,-2.5,0,2.1,3.6,4,3),n.oval(12945264,14.5,-2.4,0,1.1,2.7,3.5);for(const e of zt)n.box(ts,15,-3,e,15,-2,e*2),n.stroke(ts,[-1,4,5*e],[0,10,9*e],3,.5),n.stroke(zf,[1,5,6*e],[1,8,8*e],1,.5),n.stroke(ts,[4,3,6*e],[8,1,5*e],1.4,1),n.box(ze,6,1,6*e,7,2,6*e),n.box(16755508,7,1,e*6),n.stroke(wo,[4,-.5,e*6],[7,-1,e*5]),n.stroke(Cs,[7,-5,e*4],[11,-4,e*6],1.7,1.5),n.stroke(Os,[11,-4,e*6],[13,-1,e*7],1.5,1),n.stroke(Os,[13,-1,e*7],[12,2,e*8]);return}if(t==="bear"){n.oval(So,0,0,0,8.7,8,8.1),n.oval(Eo,3,1,0,6.6,6.6,7.1),n.oval(wo,8,-1,0,6.3,4.4,4.3),n.oval(13935474,10,-.4,0,4.3,2.6,3.7);for(const e of zt)n.oval(bo,-.4,8,6*e,2.8,3.8,3.2),n.oval(Eo,1,8,6*e,1.8,3,2.4),n.oval(bo,2,8,6*e,1.1,2.2,1.6),n.stroke(bo,[6,4,6*e],[9,2,3*e],1.4,1),n.box(ze,7,2,5*e,8,3,5*e),n.box(go,8,2,e*5),n.box(ze,7,2,6*e,8,3,6*e),n.box(16764791,7,2,6*e),n.stroke(wo,[3,3,7*e],[5,4,6*e]),n.stroke(So,[4,-1,6*e],[1,-5,7*e],2,.6);n.oval(ze,13,.4,0,2.3,2,3,3.4),n.box(5587786,14,2,-1,14,2,1),n.box(ze,12,-3,-3,13,-3,3);return}n.oval(ba,0,0,0,8,7,7.5,3),n.oval(sl,5,1,0,6,5.4,6,3),n.oval(ba,10,-.5,0,5.4,3.8,4.5,3);for(const e of zt){const i=6*e;n.stroke(rl,[3,4,i],[0,8,i+e],2.8,2),n.stroke(Nn,[0,8,i+e],[-3,12,i+2*e],2.5,1.5),n.stroke(Mr,[-3,12,i+2*e],[-7,15,i+e],1.5,.7),n.stroke(ba,[7,2,i],[3,4,i+e],1.6,2),n.stroke(Nn,[9,1,4*e],[5,2,i+e],1,1),n.box(16774574,8,1,6*e,7,2,6*e),n.stroke(Nn,[0,-1,i+e],[3,-3,i]),n.stroke(Nn,[3,-3,i],[7,-2,5*e]),n.box(Nn,14,0,e*2,15,1,e*2),n.stroke(go,[10,-2,4*e],[11,-5,4*e],1.2,.5)}n.stroke(rl,[10,2,0],[14,5,0],3,2),n.stroke(Nn,[14,5,0],[17,9,0],2,1.2),n.stroke(Mr,[17,9,0],[19,12,0])}function Sv(n,t){if(t==="lion"){n.oval(li,-4,-.5,0,17,7.5,6.4),n.oval(yr,-3,1,0,18,7,6.3),n.oval(Is,-5,4,0,15,4.2,5),n.oval(Cs,3,-4,0,13,4.6,5),n.oval(yr,-13,1,0,8.4,8,7),n.oval(li,8,-.6,0,10,9.5,7.4),n.oval(yr,9,2,0,9,8,7.6),n.oval(Ci,13,4,0,10,10,8.5);for(const e of zt)n.stroke(Is,[-17,6,4*e],[-9,7,3*e],1,.5),n.stroke(li,[-10,-1,6*e],[-6,-5,5*e]),n.stroke(Ai,[9,9,4*e],[3,5,6*e],2.6,.7),n.stroke(Pi,[12,3,6*e],[7,-6,7*e],3,.5)}else if(t==="boar"){n.oval(Io,-2,-1,0,19,9.7,8.1,2.5),n.oval(il,5,1,0,14.5,9.5,8.9),n.oval(ts,2,5,0,15,5.9,6.5);for(let e=-13;e<15;e+=2){const i=9+e*.2+2*yo(e*.2);n.stroke(ts,[e,6,0],[e-4,i+e%3,0],3,.6);for(const s of zt)n.stroke(Io,[e,6,5*s],[e-3,3+oe(e)*2,7*s],2,.5)}}else if(t==="bear"){n.oval(bo,-2,-2,0,20,11,9.5),n.oval(So,-5,0,0,17.6,10,9.8),n.oval(Eo,6,2,0,14,10,10.2),n.oval(So,11,-1,0,9.6,10.4,9.2),n.oval(Eo,4,6,0,10,7,8);for(const e of zt){for(let i=0;i<6;i++)n.stroke(i%2?So:Eo,[i*4-12,4,8*e],[i*4-15,-3,9*e],2,.7);n.stroke(wo,[10,8,6*e],[5,9,6*e],1.3,.5)}}else{n.oval(ba,-1,0,0,19,8.5,7.7,2.7);for(let e=-4;e<=3;e++){const i=e*4;n.stroke(e%2?Nn:Mr,[i,5,0],[i-3,11+e*.9,0],2.4,.4);for(const s of zt)n.stroke(sl,[i,5,4*s],[i-2,1,7*s],3,1),n.stroke(Nn,[i,4,7*s],[i-3,0,8*s],1,.5)}n.oval(sl,10,2,0,9.6,8.2,8);for(const e of zt)n.stroke(rl,[10,6,6*e],[3,13,8*e],2.4,.3),n.stroke(Nn,[9,5,7*e],[7,0,8*e],1.4,.8)}}function Ev(n,t){const e=n==="lion"||n==="boar"||n==="bear"||n==="ember",i=e?null:new _v(n),s=n==="manul",r=n==="lion",o=n==="boar",a=n==="bear",h=n==="ember",[c,p,m,u,d]=e?{lion:[1.1,30.5,20,16.5,5.5],boar:[.8,27,16,16,-.5],bear:[1.1,33.5,20,17,2],ember:[1,28.5,18,15,3]}[n]:[i.height,i.dimensions[1],i.dimensions[0],i.dimensions[2],i.dimensions[3]],[g,x,f]=e?{lion:[yr,li,Is],boar:[Io,ts,il],bear:[So,bo,Eo],ember:[sl,ba,rl]}[n]:i.colors,l=new mi,S=Qt(l);S.rotation.y=-ya/2,S.scale.setScalar(c*t/p),i&&(S.scale.x=i.forward*t);const _=Qt(S),M=Qt(_,u,d,0);i&&M.scale.setScalar(i.headScale);const y=ce(_,P=>i?i.body(P):Sv(P,n));ce(M,P=>i?i.face(P):bv(P,n));const v=Qt(M,6,o?-4.65:-3.5,0);ce(v,P=>{if(i)return i.jaw(P);if(P.oval(r?Cs:a?wo:g,3,-1.5,0,4.8,2.1,3.8),P.oval(ze,4,0,0,4.5,1.3,3.6),P.oval(h?Nn:11353144,5,.3,0,3.2,1,2.5),!o){P.box(r?Os:f,6,-2,-2,8,-1,2);for(const O of zt)P.box(Os,5,0,3*O,5,1,3*O)}});const T=Qt(_,-18,3+(i?.rump??0),0),C=Qt(T,-8,-4,0);ce(T,P=>{if(i)return i.tail(P,!1);a?P.oval(bo,-3,-1,0,2.7,3,2):o?(P.stroke(Io,[0,0,0],[-6,-2,0],1.3,.6),P.stroke(ts,[-6,-2,0],[-6,-8,0],.6,1.1),P.stroke(ts,[-6,-8,0],[-8,-10,0],1.6,.5)):(P.stroke(g,[0,0,0],[-6,-2,0],h?3.4:1.8,1.4),P.stroke(g,[-6,-2,0],[-8,-4,0],1.4))}),(r||h||i?.cat&&n!=="lynx")&&ce(C,P=>{if(i)return i.tail(P,!0);P.stroke(g,[0,0,0],[-5,-7,0],1.2,1.1),P.stroke(g,[-5,-7,0],[-9,-9,1],1.1),P.stroke(g,[-9,-9,1],[-13,-8,2],1.1),P.stroke(h?Nn:Pi,[-13,-8,2],[-16,-5,2],1.6,2.4),P.stroke(h?Mr:Ci,[-16,-5,2],[-17,-2,1],1.8,.6),P.stroke(h?Mr:Pi,[-17,-5,2],[-19,-3,2],1.3,.6)});const A=zt.flatMap(P=>zt.map(O=>{const B=O===1,N=B?r?9.5:10.5:-12.5,V=P*(i?i.width*.72:a?6.7:o?5.3:B&&r?4:4.8),j=B?0:i?.rump??0,Q=(m+j)*.45,Y=(m+j)*.48,K=Qt(_,N,j,V),ut=Qt(K,0,-Q,0),ht=Qt(ut,0,-Y,0),q=i?.radius??(a?4.6:o?3:h?3.8:3.35);return ce(K,$=>{const tt=q+(B?.7:1.4);$.oval(g,0,-.8,0,tt+.8,Q*.86,tt),$.oval(g,.1,-Q*.56,0,tt*.82,Q*.75,tt*.76),$.oval(f,.3,.5,P*1.7,tt-.2,Q*.6,tt-1.5),$.oval(x,-.6,-Q+.5,0,q*.85,q*1.1,q*.8),i&&(n==="wolverine"&&!B&&$.stroke(i.colors[3],[-4,2,3*P],[3,0,4*P],1.45,1.3),(n==="wolf"||n==="jackal")&&$.oval(i.colors[3],.2,-Q*.8,0,q*.85,Q*.48,q*.84),i.markings($,N,!0)),r&&($.stroke(li,[-2,-2,P*3],[-1,-6,P*2],1,.5),B&&$.oval(li,.5,1,P*1.8,3.8,4.2,2.8)),h&&($.stroke(Nn,[-3,2,P*4],[0,-2,P*5],1,.5),$.stroke(Mr,[0,-2,P*5],[2,-2,P*4]))}),ce(ut,$=>{const tt=q*(o?.61:.75);$.stroke(o?x:g,[0,0,0],[B?0:-1,-Y*.52,0],tt+.35,tt),$.stroke(a||o?x:g,[B?0:-1,-Y*.52,0],[0,-Y+1,0],tt,tt*.69),i&&((n==="wolf"||n==="jackal"||n==="cheetah")&&$.stroke(i.colors[3],[0,-Y*.33,0],[0,-Y+1,0],tt+.35,tt*.73),(n==="lynx"||n==="snow")&&$.stroke(i.colors[3],[0,-Y*.62,0],[0,-Y,0],tt+.4,tt*.75),(n==="hyena"||n==="wolverine"||n==="blackbear")&&$.stroke(x,[0,-1,0],[0,-Y+1,0],tt+.2,tt*.77),(n==="tiger"||n==="leopard"||n==="snow")&&i.markings($,N+4,!0)),r&&$.stroke(Is,[1,-3,P],[1,-Y+1,P],1.25,1.2),h&&$.stroke(Nn,[-1,-4,P*2],[1,-6,P*2])}),ce(ht,$=>{if(i){const tt=i.ursine||n==="wolverine",lt=s?g:n==="wolverine"||n==="blackbear"||n==="hyena"?x:i.deepFur||i.narrow?i.colors[3]:f,it=s?3.05:i.ursine||i.deepFur?3.65:i.narrow?2.25:3;$.oval(lt,.75,-.35,0,it+1.4,2.15,it,3.3);for(let gt=-1;gt<=1;gt++){const Dt=(tt?5:4)-ka(gt);$.oval(lt,Dt,-.8,gt*1.8,1.6,1.6,1.2),$.box(tt?ze:x,Dt+1,-2,gt*2),tt&&$.box(n==="polar"?ze:12098161,Dt+2,-1,gt*2)}}else if(o){$.oval(ts,.5,0,0,2.5,1.9,1.9);for(const tt of zt)$.oval(ze,1.5,-1,tt,2.4,1.6,1.1,3)}else{const tt=a?3.5:2.8;$.oval(a?x:g,.8,-.2,0,tt+1.4,2.3,tt,3);for(let lt=-1;lt<=1;lt++){const it=(a?5:4)-ka(lt);$.oval(r?Is:x,it,-.7,lt*2,1.8,1.6,1.2),r?($.box(Cs,it+1,-1,lt*2),$.box(10510635,it,-2,lt*2,it+1,-2,lt*2)):$.box(h?Mr:wo,it+2,-1,lt*2)}}}),{s:P,end:O,front:B,x:N,y:j,a:Q,b:Y,thigh:K,shin:ut,foot:ht}}));T.userData.flexible=!0;const E=a||i?.ursine,b=r||i?.cat,R=i?.hound,I=Te.clamp((gi[n].front+.3)*t/S.scale.x-(10+m*.93+5),4.15,11.5),U=(P,O,B,N,V)=>{const j=t*l.scale.y,Q=P==="fall"?_l(O):P==="down"?1:0,Y=1-Q,K=oe(B*(E?2.14:R?3.65:3))*Y,ut=P==="run"||P==="charge"||P==="walk",ht=P!=="walk",q=P==="charge",$=m*(ht?E?1.72:2.08:1.25),tt=V==null?B*(E?1.85:i?.narrow?2.9:2.35)/Math.sqrt(j):V/(S.scale.x*l.scale.x*$),lt=tt*2*ya,it=ut?Ye(O*(q?4:8))*Ye((1-O)*(q?3.3:8)):0,gt=it*(ht?1:.57),Dt=Jt(O,R?.37:E?.24:.3,.6,.963),k=P==="pounce"?Jt(O,.245,.48,.825):0,Lt=P==="pounce"?Ye((O-.3)/.21)*Ye((.824-O)/.208):0,F=P==="bite"?Dt:0,G=P==="swipe"?Dt:0,z=q?Jt(O,.15,.6,.91):0,st=P==="fire"?Jt(O,.13,.46,.93):0,H=["bite","swipe","pounce","charge","fire"].includes(P)?Jt(O,0,E?.33:.25,.49):0,W=s&&P==="pounce"?Ye(O/.14)*Ye((.37-O)/.1):0,pt=P==="swipe"?Jt(O,.58,.71,.95):0,vt=P==="pounce"?Jt(O,.693,.823,.995):0,D=P==="bite"?Jt(O,.6,.715,.94):0,w=P==="hit"?Jt(O,0,.21,.86):0,Z=P==="hit"?Jt(O,.09,.5,1):0,rt=P==="dodge"?Jt(O,.05,.48,.98):0,dt=P==="guard"?Jt(O,0,.5,1):0,ot=P==="fall"?Jt(O,0,.26,.64):0,wt=(N??c*j)/(S.scale.y*l.scale.y),xt=Te.clamp((wt*.84-m-d+2)/m,-.68,.55),At=pr(0,-xt)*pr(F,G,z,k),Ut=Te.clamp(wt/p,.28,1.5),mt=(7.4*Ut+5*pr(0,1/j-1)*Mv(1,Ut))*k,Et=oe(lt*2)*.036*gt-.045*H+.115*k+(E?.34:.19)*G-(o?.04:.078)*z+.046*st+.13*w-.048*Z-.09*vt-.105*At,Ft=m+.28*K-(o?1.35:b?3.63:2.8)*H-gt*(1.7+.9*yo(lt*2))-.6*F-3.15*vt-2.1*Z-2.35*rt-dt-4.2*At,Pt=(R?3.4:2.65)*F+3.3*z+I*(G+Lt)-1.8*w-2.2*H-1.9*D-1.7*rt+.72*vt,_t=(i?m:a?24:o?16.5:20)*Q*Y;_.position.set(Pt,(Ft+mt)*Y+(i?i.width+2.45:a?12.4:r?11:o?9.45:10)*Q+_t,1.65*rt+.54*oe(lt)*it+.85*w),_.rotation.z=Et-Q*.04,_.rotation.x=Q*1.52+.09*rt+.1*w-.1*G+.08*pt,_.rotation.y=.042*oe(lt)*gt+.12*rt+.12*Z-.18*pt+(P==="swipe"?.16*H:0),y.scale.set(1-.016*H,1+.014*K-.025*vt,1+.029*K+.036*H+.044*st),M.position.x=u+1.5*F-.83*H-.8*w,M.position.y=d+.37*K-(o?.4:1.5)*H-3.5*W+.64*yo(lt*2)*gt-(o?.65:1.6)*z+xt*(F*2+z)-vt+.94*w,M.rotation.z=-.055+.03*oe(B*2)*Y-(o?.01:.08)*gt-(o?.06:.16)*H-.11*k+.21*w+.09*F+.135*st-.1*Q-.12*vt+.25*xt*(F+z)+.1*ot,M.rotation.y=((s?.56:.345)+oe(B*1.7)*.041)*(1-pr(it,F,G,z,k,st,Q))-.08*G+.29*w+.21*D-.16*rt-.14*pt,M.rotation.x=-.14*w+.14*D+.22*ot-.12*Q,v.rotation.z=(s?.075:-.09)-.043*K-.13*gt-.53*k-.65*st-.24*w-.22*G+.08*Q-(P==="bite"?.73*Jt(O,.058,.43,.606):0),T.rotation.y=((i?.21:.33)*oe(B*2.2)+.17*gt*oe(lt)-.24*G+.28*rt)*Y+(i?.09:.21)*Q,T.rotation.z=.09*oe(B*2)*Y-.48*gt-.31*H-.33*k-.48*G-.29*w-.28*At,C.rotation.z=(.18*oe(B*2.7+.4)-.12*gt-.23*k-.24*pt)*Y,C.rotation.y=(.44*oe(B*2.2+1)+.27*rt-.38*G)*Y,W&&(M.rotation.y*=1-.84*W,M.rotation.z+=.23*W,T.rotation.z-=.19*W,C.rotation.y+=.28*W*oe(O*22));for(const{s:Nt,end:X,front:yt,x:St,y:It,a:Mt,b:ft,thigh:Rt,shin:Ht,foot:ne}of A){const Kt=ht&&!E?(yt?0:.45)+(Nt===1?.19:0):Nt===X?0:.5,We=gl(tt+Kt,$,ht?.39:.56),Yt=We.lift*it,Le=(yt?1.5+Nt*2.15:-2.3+Nt*3.1)*(1-it*.8)+We.x*it-Pt*(1-pr(k,G,z))+.75*vt,jn=Ft+It+St*oe(Et)-2.5-Yt*(ht?6.8:3.8)-(Nt===1?3:1)*rt;if(Bu(Rt,Ht,ne,Le,jn,Mt,ft,-X,We.pitch*it),Rt.rotation.z-=Et,Rt.rotation.x=-Nt*.13*rt,yt){const yn=Nt===-1&&P==="swipe",Zn=Lt+(yn?G:0);s&&(Rt.position.x=St+2.5*Zn);const _i=1.61+.46*xt-Et-.15*k;Rt.rotation.z+=(_i-Rt.rotation.z)*Zn+(yn?.66*H+.23*pt:0),Ht.rotation.z+=(-.08-Ht.rotation.z)*Zn+(yn?.49*H+.42*pt:0),ne.rotation.z+=(-1.13-ne.rotation.z)*Zn+1.2*Zn*(1-Zn)-.18*vt,Rt.rotation.x+=-Nt*k*.12+(yn?.54*H-.29*G-.34*pt:0)}else Rt.rotation.z-=k*1.04-.11*W,Ht.rotation.z+=k*.36;Rt.rotation.z+=Q*((yt?.57:-.34)+Nt*.15)+ot*Nt*.15,Ht.rotation.z-=Q*X*.6}};return U("idle",0,0),{root:l,pose:U}}function wv(n,t,e){const i=ie(n),s=i?vv(t,n):n==="ibex"||n==="croc"||n==="muskox"||n==="elk"?nv(n,e):Ev(n,e),r=s.pose,o=jM(s.root);let a=!1;return s.pose=(...h)=>{!a&&s.root.rotation.y!==0&&(oe(s.root.rotation.y)<0===i&&(s.root.children[0].scale.z*=-1),a=!0),r(...h),o(h[0]==="down"?1:h[0]==="fall"?h[1]:0)},s}const{clamp:pu,lerp:Kp}=Te;function Tv(n){const t=n.frames,e=n.config.live?3601:t.length,i={left:new Float32Array(e),right:new Float32Array(e)};function s(a){for(const h of["left","right"])for(let c=Math.max(1,a);c<t.length;c++){const p=t[c][h],m=t[c-1][h];(p.action==="walk"||p.action==="run"||p.action==="charge")&&(i[h][c]=(p.action===m.action?i[h][c-1]:0)+(p.x-m.x)*Math.sin(p.yaw)+(p.z-m.z)*Math.cos(p.yaw))}}if(s(1),n.config.live){const a=[],h=()=>{const c=a.length;c&&s(c);for(let p=c;p<t.length;p++){const{left:m,right:u}=t[p],d=a[p-1],g=[m.x,m.z,u.x,u.z];if(d)for(let x=0;x<4;x++)g[x]=Kp(d[x],g[x],.34);a.push(g)}};return h(),{replay:n,smooth:a,stride:i,extend:h}}const r=t.map(({left:a,right:h})=>[a.x,a.z,h.x,h.z]),o=r.map((a,h)=>{const c=[0,0,0,0];for(let p=-12;p<=12;p++){const m=r[pu(h+p,0,r.length-1)];for(let u=0;u<4;u++)c[u]+=m[u]*(13-Math.abs(p))/169}return c});return{replay:n,smooth:o,stride:i,extend:()=>{}}}function Av(n,t,e,i,s,r,o,a,h=1){const{replay:c,smooth:p}=n,[m,u,d,g]=p[t],x=Math.max(.01,Math.hypot(m-d,u-g)),f=(m+d)/2,l=(u+g)/2,S=!c.config.live&&c.winner!=="draw"?Te.smoothstep(e,c.duration-1.52,c.duration-.2):0,_=1-Te.smoothstep(e,0,1.32);let M=0;if(a)for(const V of c.events){if(c.config.live&&V.t>e||V.t>e+.55)break;if(!V.damage||V.t<e-.7)continue;const j=Te.smoothstep(e,V.t-.52,V.t+.05)*(1-Te.smoothstep(e,V.t+.05,V.t+.68));M=Math.max(M,j*pu((V.damage+(V.counter?15:0))/33,.18,1))}const y=c.config.live?.1*Math.sin(e*.53):a?.34*Math.sin(.83*e)+_*.45-S*.38:.19*Math.sin(.45*e),v=Math.atan2(u-g,d-m)+y,T=Math.max(1.72,r*(c.config.live?2.27:a?1.96:2.18)),C=c.config.live?.9-.08*M:a?1-.25*M-.13*S:1,A=x+(o.left+o.right)*C+Math.max(.79,.48*r),E=Math.max(T,A/(s*h))*(c.config.live?1.02-.032*M:a?1-.105*M+.022*_-.043*S:1),b=Math.max(2.4,Math.min(7.7-Math.hypot(f,l)*.46,E*1.36)),R=.225*Math.sin(y)*(A-.8)**2/b,I=pu((.44*(o.right-o.left)*C+R)/x,-.45,.45),U=f+(d-m)*I,P=l+(g-u)*I,O=i.left.hp===0||i.right.hp===0,B=Kp(c.config.live&&s<1?.43:.49,.4,O?S:0)*r,N=c.config.live?.346+.025*Math.cos(e*.83):a?.195+.072*Math.cos(e*.93)-.134*_+.15*S-.06*M:.22;return{targetX:U,targetZ:P,d:b,angle:v,span:E,focus:Math.max(.29,B),rise:N}}const{sin:Ms,cos:Ti,max:Rv,min:ia,PI:Cc}=Math,{clamp:nr}=Te,Pc=new Xt(4462113),ir=new Xt(16760115),$i=new Xt(16774056),Dc=new Xt(15935009),sa=new Xt(16740902),sr=new Xt(8454143),Cv=new Xt(1208756),Bf=new Xt(1497769),Pv=new Xt(16746534),ra=512;function Dv(n){const t=new vn,e=new hn(new Float32Array(ra*12),3).setUsage(Zc),i=new hn(new Float32Array(ra*16),4).setUsage(Zc),s=new Uint16Array(ra*6);for(let E=0;E<ra;E++){const b=4*E;s.set([b,b+1,b+2,b,b+2,b+3],E*6)}t.setAttribute("position",e),t.setAttribute("color",i),t.setIndex(new hn(s,1));const r=new Cr({vertexColors:!0,transparent:!0,depthWrite:!1,side:ai,fog:!1});r.forceSinglePass=!0;const o=new Ge(t,r);o.frustumCulled=!1,o.renderOrder=2,o.visible=!1,n.add(o);let a=0,h=0,c=0,p=1,m=0,u=ir,d=1;function g(E){h=E.x,c=E.z,p=Ms(E.yaw),m=Ti(E.yaw)}function x(E,b){u=E,d=b}function f(E,b,R){a>=ra*4||(e.setXYZ(a,h+p*E-m*R,b,c+m*E+p*R),i.setXYZW(a++,u.r,u.g,u.b,d))}function l(E,b,R,I,U=.019){f(E,U,b),f(E+R,U,b),f(E+R,U,b+I),f(E,U,b+I)}function S(E,b,R,I,U,P,O,B=.02){const N=Ti(P),V=Ms(P),j=Ti(O),Q=Ms(O);f(E+R*N,B,b+I*V),f(E+R*j,B,b+I*Q),f(E+(R-U)*j,B,b+(I-U)*Q),f(E+(R-U)*N,B,b+(I-U)*V)}function _(E,b,R,I,U,P=0){f(E-I,b-U,R),f(E+I,b-U,R),f(E+I+P,b+U,R),f(E-I+P,b+U,R)}function M(E,b,R,I,U){const P=.5+.5*Ti(R*4);for(let N=0;N<32;N++){const V=N*Cc/16,j=V+Cc/16;N%8===3||N%8===4||(x(Pc,U?.66:.49),S(0,0,E+.021,b+.021,.087,V,j),x(I?$i:ir,.8+.17*P),S(0,0,E,b,.048,V,j),(N%8===0||N%8===7)&&(x($i,.94),S(0,0,E,b,.078,V,j)))}const O=nr(E*.092,.042,.074),B=.042+O*.26*P;for(let N=0;N<3;N++){const V=(N+1)*O;x(Pc,.96),_(0,B+N*O,b+.069,V+.025,O*.5+.016)}for(let N=0;N<3;N++)x(N===2?$i:ir,1),_(0,B+N*O,b+.07,(N+1)*O,O*.5)}function y(E,b){if(E.phase==="recover"||E.range<=0||E.width<=0)return;const R=E.phase==="windup"?nr(E.progress,0,1):1,I=E.range,U=E.width/2,P=ia(.08,U*.24),O=nr(Math.ceil(I/.25),4,30),B=R>.78;x(Dc,(b?.26:.19)+.12*R),l(0,-U,I,E.width),x(B?sa:Dc,.14+.16*R),l(0,-U,I*R,E.width);for(let j=0;j<2;j++){const Q=j===0?-U:U-P;x(Pc,.65),l(0,Q-.018,I,P+.036);for(let Y=0;Y<O;Y++){const K=I/O;x(Y/O<R?B?$i:sa:Dc,.98),l(K*Y,Q,K*.84,P)}}x(Pc,.8),l(I-P-.02,-U,P+.02,E.width),x(B?$i:sa,.99),l(I-P,-U,P,E.width);const N=nr(Math.round(I/.65),1,5);for(let j=0;j<N;j++){const Q=I*(.8+R*.11+j)/N,Y=ia(U*.73,I/N*.45);for(let K=0;K<2;K++){const ut=K===0?Y:-Y;x(B?$i:ir,(E.heavy?.81:.62)+R*.18),f(Q,.025,0),f(Q-Y*.68,.025,ut),f(Q-Y*.98,.025,ut),f(Q-Y*.3,.025,0)}}const V=(E.heavy?.125:.077)*(.5+R*.5);x(Dc,.65),f(I,.022,-U),f(I,.022,U),x(sa,.06),f(I,V+.022,U),f(I,V+.022,-U)}function v(E,b,R){const I=b*.39;for(let U=0;U<10;U++){const P=(U-5)*.232,O=P+.204,B=E+Ti(P)*I*.45,N=E+Ti(O)*I*.45,V=b*.57+Ms(P)*I,j=b*.57+Ms(O)*I,Q=b*.125;x(Cv,.8),f(B-.05,V,Q),f(B+.03,V,Q),f(N+.03,j,Q),f(N-.05,j,Q),x(sr,.77+.23*R),f(B-.025,V,Q),f(B+.014,V,Q),f(N+.014,j,Q),f(N-.025,j,Q),x(sr,.13+.22*R),f(B,V,Q),f(N,j,Q),f(N,j,-Q),f(B,V,-Q)}}function T(E,b,R,I){for(let U=0;U<15;U++){const P=2*Cc*U/15+b*3.7,O=(U*.382+b*1.9)%1,B=E*(.63-.26*O);if(x(U%3===0?$i:I?sr:ir,1-O),_(Ti(P)*B,(.085+O*.94)*E,Ms(P)*B,.025*E,.094*E*(1-O),.04*Ms(P)),U%3===0)continue;const N=E*(.5+.35*(1-R));x(I?sr:Pv,.85),S(0,0,N,N,.045*E,P,P+.39)}}function C(){a=0,o.visible=!1,t.setDrawRange(0,0)}function A(E,b,R){if(C(),!R.live)return;const I=E.config.venue==="snow",U=R.live.right.attack;U&&R.right.hp>0&&(g(R.right),y(U,I));for(const P of De){const O=R[P],B=R.live[P],N=E.config[P],V=ie(N.kind)?void 0:gi[N.kind],j=!V,Q=V?Math.cbrt(N.mass/V.mass):1,Y=V?V.shoulder*Q/100:N.profile.height/100,K=nr(Y*(j?.64:1),.47,1.75),ut=V?V.front*Q*.86:Y*.18,ht=V?nr(ut,.38,1.65):.44*K,q=nr(Rv(ht*.58,.32*K),.34,1.1);if(g(O),P==="left"&&O.hp>0&&M(ht,q,b,B.focus>=100,I),O.action==="dodge"){const lt=ia(E.frames.length-1,Math.floor(b*60+1e-4));for(let it=1;it<=ia(9,lt);it++){const gt=E.frames[lt-it][P],Dt=E.frames[lt-it+1][P];if(gt.action!=="dodge")break;const k=(gt.x-O.x)*p+(gt.z-O.z)*m,Lt=(gt.z-O.z)*p-(gt.x-O.x)*m,F=(Dt.x-O.x)*p+(Dt.z-O.z)*m,G=(Dt.z-O.z)*p-(Dt.x-O.x)*m;for(let z=0;z<3;z++){const st=Y*(.23+z*.157),H=.034*K*(1-it*.08);x(z===0?Bf:sr,.69-it*.07),f(k,st,Lt),f(F,st,G),f(F,st+H,G),f(k,st+H,Lt)}}}const $=B.attack;$?.special&&$.phase!=="recover"&&T(K,b,$.progress,N.kind==="titan"||N.kind==="manul");let tt=0;for(let lt=E.events.length-1;lt>=0;lt--){const it=E.events[lt],gt=b-it.t;if(gt>.48)break;if(gt<0||it.from!==P||it.kind!=="block"&&it.kind!=="break"&&it.kind!=="perfect"&&it.kind!=="special")continue;const Dt=it.kind==="break",k=it.kind==="perfect",Lt=it.kind==="special",F=gt/(Dt?.47:Lt?.44:.35);if(F>=1)continue;const G=E.frames[ia(E.frames.length-1,Math.round(it.t*60))][P];if(g(G),it.kind==="block"&&(tt=1-F),k||Lt){const H=K*(.35+1*Math.sqrt(F));x(k?sr:$i,(1-F)*.92);for(let W=0;W<24;W++){const pt=W*Cc/12+b;S(0,0,H,H,.078*K*(1-F),pt,pt+.222)}}const z=k||Lt?0:ut+.12*K,st=Lt?16:12;for(let H=0;H<st;H++){const W=H*2.39996,pt=(.08+F*(.52+H%4*.14))*K,vt=Y*.54+Ms(W)*pt+(Dt?.34*F-.68*F*F:.13*F);vt<.03||(x(Dt?H%2?sa:ir:Lt?H%2?$i:ir:H%2?sr:Bf,1-F*F),_(z+Ti(W)*pt,vt,Ti(H*4)*pt*.54,K*(Dt?.044:.027)*(1-F),K*(Dt?.088:.049)*(1-F),Ti(W)*.058*K))}g(O)}O.hp>0&&(B.guarding||tt>.45)&&v(ut,Y,tt)}if(a){t.setDrawRange(0,a/4*6);for(const P of[e,i])P.clearUpdateRanges(),P.addUpdateRange(0,a*P.itemSize),P.needsUpdate=!0;o.visible=!0}}return{clear:C,draw:A}}const{clamp:uh}=Te,Lv={sunset:[8999217,16768146],moon:[4864872,10670335],snow:[7968699,15989759]},mu=n=>new Cr({color:n,transparent:!0,depthWrite:!1,side:ai}),Hf=n=>{const t=new Ge(new Fu(.942,1,40),mu(n));return t.rotation.x=-Math.PI/2,t};function Iv(n){const t=new el(new pl(1,8),mu(16777215),120);t.frustumCulled=!1,t.material.opacity=.38,t.renderOrder=1;const e=new Fe,i=Hf(16764788),s=Hf(16773036),r=new mi;for(let h=0;h<3;h++){const c=[],p=[];for(let d=0;d<=18;d++){const g=d/18,x=.045*Math.sin(g*Math.PI),f=(g-.5)*1.42,l=Math.sin(Math.PI*g)*.24+(h-1)*.15;c.push(f,l+x,0,f,l-x,0),d<18&&p.push(2*d,2*d+1,2*d+2,2*d+1,2*d+3,2*d+2)}const m=new vn;m.setAttribute("position",new nn(c,3)),m.setIndex(p);const u=new Ge(m,mu(16773043));u.material.blending=Ca,r.add(u)}n.add(t,i,s,r);function o(){t.count=0,i.visible=s.visible=r.visible=!1}o();function a(h,c,p,m,u){o();const d=h.config.venue??"sunset",[g,x]=Lv[d];t.material.color.setHex(g);for(const f of De){const l=ie(h.config[f].kind),S=uh(Math.cbrt(h.config[f].mass/(l?70:140)),.45,1.8),_=Math.min(Math.floor(c*60),h.frames.length-1);for(let M=_-_%9;M>Math.max(0,_-190);M-=9){const y=h.frames[M][f],v=h.frames[M-1][f];if(Math.hypot(y.x-v.x,y.z-v.z)<.006||!["run","walk","charge","dodge"].includes(y.action))continue;const T=(M%18?1:-1)*.137*S,C=Math.sin(y.yaw),A=Math.cos(y.yaw),E=S*Math.min(1,(190-_+M)/75);for(let b=0;b<(l?1:2);b++){const R=l?0:(b===0?.32:-.32)*S;e.position.set(y.x+T*A+R*C,.014,y.z-T*C+R*A),e.rotation.set(-Math.PI/2,y.yaw,0,"YXZ"),e.scale.set((l?.067:.089)*E,(l?.145:.116)*E,1),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix)}}}t.instanceMatrix.needsUpdate=!0;for(let f=h.events.length-1;f>=0;f--){const l=h.events[f],S=c-l.t;if(S<0)continue;if(S>.78)break;if(l.kind!=="hit"&&l.kind!=="block"&&l.kind!=="dodge")continue;const _=l.kind==="hit"?l.from:ln(l.from),M=ln(_),y=h.frames[Math.min(h.frames.length-1,Math.round(l.t*60))],v=y[_],T=y[M],C=!!l.counter||l.damage>=24||T.hp===0,A=Math.atan2(T.x-v.x,T.z-v.z),E=uh(.42+l.damage/65,.46,1.22);if((C||v.action==="charge"||v.action==="pounce")&&S<.54&&l.kind!=="dodge")for(const[b,R]of[i,s].entries()){const I=(S-.07*b)/.47;I<0||I>1||(R.visible=!0,R.material.color.setHex(b?x:l.counter?8781813:x),R.material.opacity=(1-I)**2*(b?.64:.94),R.position.set(T.x,.022+.004*b,T.z),R.scale.setScalar((.13+1.56*Math.sqrt(I))*E))}if((v.action==="swipe"||v.action==="pounce"||v.action==="kick"||v.action==="punch")&&S<.235){const b=S/.235,R=Math.min(u[M]*.76,Math.hypot(T.x-v.x,T.z-v.z)*.47);r.visible=!0,r.position.set(T.x-Math.sin(A)*R,Math.min(m[_],m[M])*.92+.18*(1-b),T.z-Math.cos(A)*R),r.quaternion.copy(p.quaternion),r.translateZ(Math.min(.48,u[M]*.58+.12));const I=_==="left"?1:-1;r.rotateZ(I*((v.action==="kick"?.53:-.72)+b*.28));const U=uh(m[_]*.72,.38,1.16);r.scale.set(I*U*(.58+b*.68),U*(1-b),U),r.children.forEach((P,O)=>{const B=P;B.visible=O===1||v.action==="swipe",B.material.color.setHex(l.kind==="block"?9691135:l.counter?8256493:16768145),B.material.opacity=(1-b)*(l.kind==="dodge"?.37:.87)})}break}}return{draw:a,clear:o}}const Ve=Math.PI*2,{cos:Ri,sin:ue,sqrt:As,abs:Ce,max:Qi,floor:ri}=Math;function Vc(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}function Uv(n="sunset"){return{sunset:{fog:16622185,density:.029,key:16768931,fill:16767932,hemi:16774375,ground:11559538,keyPower:2.35,fillPower:1.35,hemiPower:1.61},moon:{fog:4800390,density:.027,key:10406655,fill:16762538,hemi:12965631,ground:8540292,keyPower:2.68,fillPower:1.25,hemiPower:1.45},snow:{fog:11852271,density:.024,key:16772038,fill:14939135,hemi:15202047,ground:9743826,keyPower:2.13,fillPower:1.38,hemiPower:1.48}}[n]}function Nv(n){const t=n==="moon",e=n==="snow",i=768,s=23/i,r=Vc(73453),o=new Uint8ClampedArray(i*i*4),a=Float32Array.from({length:16384},()=>r()-.5),h=(m,u)=>a[(m&127)+((u&127)<<7)];function c(m,u){const d=ri(m),g=ri(u),x=m-d,f=u-g;return(h(d,g)*(1-x)+h(d+1,g)*x)*(1-f)+(h(d,g+1)*(1-x)+h(d+1,g+1)*x)*f}for(let m=0,u=0;m<i;++m){const d=(m-i/2)*s;for(let g=0;g<i;++g,u+=4){const x=(g-i/2)*s,f=As(x*x+d*d),l=h(g,m),S=c(g/23,m/14),_=S*24+c(g/6,m/3)*10+c(g/59,m/64)*16,M=ri(_*.16)*6+l*11,y=f+S*.026+l*.038,v=y>9.12&&y<9.39,T=Ce(y-9.02)<.036||Ce(y-9.5)<.05,C=Ce(y-3.27)<.047||Ce(y-3.43)<.021;let A=0;(v||T||C||y>3.46&&y<3.7&&Ce(ue(Math.atan2(x,d)*16))<.11)&&l+S*.4>-.39&&(A=v?-.85:C?.71:.87);const E=Math.atan2(x,d);if(y>8.39&&y<8.98&&Ce(Ce(y-8.68)+.26*Ce(ue(E*32))-.25)<.044&&(A=.71),y>2.67&&y<3.22&&Ce(y-2.71-Ce(ue(E*4))*2.09)<.078&&(A=.58),t){const j=E*12/Math.PI,Q=Ce(j-Math.round(j));y>3.79&&(Q<.044/y||Ce(y%1.6)<.027)&&(A=-.41),y<2.93&&Ce(y*(1.84-Ce(Ri(E*4)))-2.4)<.043&&(A=.29),Ce(y-2.86)<.036&&Ce(ue(E*4))<.43&&(A=.57)}const b=d*.781-x*.625,R=x*.781+d*.625+As(Qi(0,15.23**2-b*b)),I=Math.atan2(x-R*.781,R*.625-d),U=R<7?28:32,P=Ce(I*U/Ve-Math.round(I*U/Ve)),O=(U===28?4.38:7.83)+As(Qi(0,1.5-P**2*11)),B=P<.35&&R<O&&R>(U===28?3.7:6.98),N=Qi(0,f-8.7)*.19+Qi(0,f-10.1)*.32,V=Math.min(.68,N+(B?.025:.17)*Te.clamp((10.54-R)*3,0,1));if(t){const j=M*.65+Math.floor(c(g/76,m/76)*5)*3;o[u]=(67+j+A*67)*(1-V),o[u+1]=(71+j+A*130)*(1-V),o[u+2]=(109+j+A*147)*(1-V*.72)}else if(e){const j=Ce(S*2.2+c(g/78,m/88))<.05&&y>3.7?14:0,Q=M*.75+j;o[u]=(183+Q-A*74)*(1-V*.9),o[u+1]=(209+Q-A*61)*(1-V*.65),o[u+2]=(228+Q-A*35)*(1-V*.47)}else o[u]=(201+M+A*51)*(1-V),o[u+1]=(143+M+A*73)*(1-V),o[u+2]=(88+M*.8+A*78)*(1-V*.32);o[u+3]=255}}for(let m=0;m<6600;m++){const u=ri(r()*i),d=ri(r()*i),g=1+ri(r()**2*7),x=1+ri(r()*1.6),f=(r()<.49?1:-1)*(7+r()*22);for(let l=0;l<g;l++)for(let S=0;S<x;S++){if(r()<.2||u+l>=i||d+S>=i)continue;const _=(u+l+(d+S)*i)*4;for(let M=0;M<3;M++)o[_+M]=Te.clamp(o[_+M]+f,0,255)}}const p=new Nu(new Uint8Array(o.buffer),i,i);return p.colorSpace=_n,p.magFilter=Mn,p.minFilter=ua,p.generateMipmaps=!0,p.needsUpdate=!0,p}const si=()=>({matrices:[],colors:[]});function Vf(n="sunset"){const t=n==="moon",e=n==="snow",i=new mi;i.name="Flavian amphitheatre";const s=Vc(726273),r=F=>F[ri(s()*F.length)],o=si(),a=si(),h=si(),c=si(),p=[si(),si(),si(),si()],m=[si(),si(),si()],u=[12682331,13207901,13867113,14329461,14722675,12419158],d=[9592136,11695440,12157279,10051144,11036490,10184522],g=[15383427,14722673,15644803,15779983,14855292],x=3745323,f=16038993,l=new Fe,S=new Map;function _(F){const G=S.get(F);if(G)return G;const z=new Xt(F);if(t||e){const st=z.r*.43+z.g*.42+z.b*.15;t?z.setRGB(st*.38+.012,st*.39+.016,st*.81+.043):z.setRGB(st*.72+.058,st*.88+.085,st+.132)}return S.set(F,z),z}function M(F,G,z,st,H,W,pt,vt,D=0,w=o){l.position.set(G*ue(F)+z*Ri(F),st,-G*Ri(F)+z*ue(F)),l.rotation.set(0,-F,D,"YXZ"),l.scale.set(H,W,pt),l.updateMatrix(),w.matrices.push(l.matrix.clone()),w.colors.push(w===o?_(vt):new Xt(vt))}function y(F,G,z,st,H,W=48,pt=!1){const vt=2*(F+st*.5)*Math.tan(Math.PI/W);for(let D=0;D<W;D++)pt&&Math.min(D%(W/4),W/4-D%(W/4))*vt<1.7||M(D*Ve/W,F,0,G,vt+.01,z,st,H)}const v=new Ge(new Ha(23,23),new hu({map:Nv(n)}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,i.add(v);for(let F=0;F<580;F++){const G=s()*Ve,z=2.85+As(s())*7.45,st=(.018+s()**3*.115)*(z<5?.55:1);M(G,z,0,.13*st,st,.39*st,.75*st,r([10709822,12352589,14920564,15776637]),s()*.31)}y(10.9,.8,1.6,.44,6503989,48,!0);for(let F=0;F<80;F++){if(Math.min(F%20,20-F%20)<2)continue;const G=F*Ve/80;for(let z=0;z<4;++z){const st=s()*.018;M(G,10.735+st,0,.29+z*.351,.845,.338,.38,r(z<2?d:u))}}y(10.66,.103,.206,.43,7553071,48,!0),y(10.63,.244,.082,.38,11298888,48,!0),y(10.69,1.42,.091,.42,8145465,48,!0),y(10.65,1.54,.16,.59,14919794,48,!0),y(10.78,1.664,.09,.59,16763528,48,!0);for(let F=0;F<24;F++){if(F%6===0)continue;const G=F*Ve/24;M(G,10.43,0,.84,.405,1.38,.39,10181443),M(G,10.38,0,.19,.58,.38,.58,8934207),M(G,10.36,0,1.44,.53,.16,.53,13930336),M(G,10.36,0,1.59,.66,.16,.59,15579508)}function T(F){M(F,10.75+.43,0,1.37,3.76,2.74,.28,x);for(let H of[-1,1]){M(F,10.75+.13,H*1.56,1.12,.86,2.24,.83,8737082);for(let W=0;W<5;W++)M(F,10.75-.17,H*1.435,.18+W*.35,.564,.343,.49,r(u));M(F,10.75-.2,H*1.45,.16,.71,.32,.72,10380101),M(F,10.75-.16,H*1.46,1.48,.76,.16,.78,15777153)}for(let H=-8;H<=8;H++){const W=H*.14,pt=1.48+As(Qi(0,1.18*1.18-W*W));M(F,10.75+.018,W,pt*.5,.137,pt,.23,r([6305831,7158821,5189671,5713950])),H%2===0&&M(F,10.75-.168,W,pt*.5,.058,pt,.13,3154986)}for(const H of[.24,.95,1.72,2.25]){const W=H>1.48?As(1.3923999999999999-(H-1.48)**2):1.18;M(F,10.75-.24,0,H,2*W,.093,.09,3548971);for(let pt=-3;pt<=3;pt++)M(F,10.75-.295,pt*W/3.3,H,.038,.038,.042,12944711)}for(let H=0;H<15;H++){const W=(H+.5)*Math.PI/15,pt=H===7;M(F,10.75-.17,Ri(W)*1.451,1.48+ue(W)*1.451,pt?.72:.55,.342,pt?.83:.59,pt?16040832:r(g),W),M(F,10.75-.127,Ri(W)*1.765,1.48+ue(W)*1.765,.092,.383,.39,11036231,W)}M(F,10.75-.63,0,2.92,.16,.16,.06,10115890,Math.PI/4),M(F,10.75-.67,0,2.92,.085,.085,.04,f,Math.PI/4)}for(let F=0;F<4;F++)T(F*Ve/4);for(let F=0;F<4;F++){const G=F*Ve/4;for(const z of[-1,1]){const st=t?7856127:e?12577535:14917698;M(G,10.395,.237*z,1.34,.102,.12,.09,st,Math.PI/4,h);for(let H=0;H<8;H++){const W=H*Math.PI/4;M(G,10.34,.237*z+.073*Ri(W),1.236+.085*ue(W),.035,.073,.035,st,W,h)}}if(e)for(let z=-10;z<=10;z++){const st=z*.145,H=1.48+As(1.8**2-st*st);M(G,10.46,st,H+.01,.215,.128+.07*ue(z),.56,15793151,0,h),z%3===0&&M(G,10.115,st,H-.122,.048,.32+.105*Ri(z),.062,11592445,0,h)}}const C=t?[5852037,3363727,8410512,10974833,4015466,6516907,9135759]:e?[2376022,6256251,2976888,10369335,10183504,6842500,5651542]:[8531764,12804409,13867353,13206867,10127196,10306112,6051157,6505299,3433577,7956054,5781058,5522768,12951672,13476719],A=[8930609,11623734,13400400,15114604,15903344,9916727],E=[2498086,4925733,3745330,3416370,7426114,5518384];for(let F=0;F<4;F++){const G=11.43+F*.805,z=1.435+F*.416;y(G,z*.5,z,.88,F%2?7160380:7883064),y(G,z,.08,.93,12810833);const st=124+F*10;for(let H=0;H<st;H++){const W=(H+F*.29+s()*.14)*Ve/st;if(Ce(ue(W*2))<.14||s()<.115)continue;const pt=p[ri(s()*p.length)],vt=.41+s()*.19,D=r(A),w=r(C),Z=s()<.19;if(M(W,G,0,z+vt*.49,.353,vt,.25,w,0,pt),M(W,G,0,z+vt+.105,.212,.23,.229,D,0,pt),M(W,G+.016,0,z+vt+.217,.23,.112,.25,r(E),0,pt),e&&M(W,G,0,z+vt+.279,.27,.086,.27,w,0,pt),Z){const rt=s()<.5?-1:1;M(W,G-.02,.224*rt,z+vt+.026,.086,.335,.11,D,-rt*.43,pt),M(W,G-.02,.298*rt,z+vt+.188,.109,.111,.116,D,0,pt)}else s()<.32&&M(W,G-.135,0,z+vt*.57,.105,vt*.85,.041,14727048,.44,pt)}for(let H=0;H<4;H++){const W=H*Ve/4;M(W,G-.24,0,z+.106,1.36,.2,.46,r(u)),M(W,G+.16,0,z+.304,1.36,.2,.46,r(u))}}function b(F,G,z,st,H){const W=Math.tan(Math.PI/G)*2*F,pt=W*.368,vt=.94;z<4&&y(F,z*.5,z,vt,7554363,G);for(let D=0;D<G;D++){const w=D*Ve/G,Z=w+Math.PI/G,rt=(st+z)*.5;if(M(Z,F,0,rt,W*.285,st-z,vt,r(u)),M(Z,F-.5,0,rt,W*.146,st-z,.39,r(g)),M(Z,F-.515,0,z+.15,W*.24,.29,.56,14062940),M(Z,F-.54,0,z+.323,W*.18,.131,.44,15775355),M(Z,F-.53,0,st-.12,W*.206,.195,.54,14261356),M(Z,F-.52,0,st+.025,W*.266,.14,.61,15778186),e){M(Z,F-.36,0,st+.157,W*.326,.165,.98,16187391,0,h);for(let dt=-2;dt<=2;dt++)M(Z,F-.893,dt*.173,st-.05,.052,.21+.22*(1+ue(dt*3.7+D)),.074,12969727,0,h);if(D%7!==3&&D%7!==4)continue}for(let dt=0;dt<11;dt++){const ot=(dt+.5)*Math.PI/11,wt=pt+.154,xt=Ri(ot)*wt,At=st+ue(ot)*wt;M(w,F-.045,xt,At,.415,wt*.305,vt+.12,r(u),ot),M(w,F-.585,xt,At,dt===5?.478:.3,wt*.296,.136,r(g),ot)}for(let dt=0;dt<14;dt++){const ot=(dt-6.5)*W/14,wt=st+As(Qi(0,(pt+.16)**2-ot*ot));M(w,F,ot,(wt+H)*.5,W/13.47,H-wt,vt,r(d))}M(Z,F-.54,0,(st+H)/2,W*.129,H-st,.31,13669220),M(Z,F-.61,0,H-.22,W*.217,.27,.5,15248500)}e||(y(F,H-.1,.19,1.22,8669495,G),y(F,H+.026,.17,1.46,14852720,G),y(F,H+.19,.2,1.19,10378818,G),y(F,H+.34,.145,1.47,15840887,G))}if(b(15.23,28,3,4.385,6.275),!e)b(16.58,32,6.585,7.83,9.63),y(16.58,10.18,.287,1.12,11825485,32),y(16.58,10.36,.124,1.36,15905649,32);else{const F=Vc(7830);for(let G=0;G<70;G++){const z=Ve*(G+F()*.58)/70,st=17.6+F()*4.2,H=1.55+2.46*F(),W=2.15;M(z,st,0,W+H*.36,.19,H*.75,.19,4535864,0,h);for(let pt=0;pt<5;pt++){const vt=H*(.51-pt*.089),D=W+H*(.27+pt*.163);M(z,st,0,D,vt,H*.168,vt,1983827,0,h),M(z,st,0,D+.067*H,vt*.87,H*.103,vt*.87,13034484,0,h)}}for(let G=0;G<104;G++){const z=Ve*G/104;Ce(ue(2*z))<.32||(M(z,10.53,0,1.733,.76,.114+F()*.083,.64,15399423,0,h),M(z,10.08,0,.035,.76,.05+F()*.27,.48+F()*.45,14019829,0,h))}}if(t)for(let F=0;F<28;F++){if(F===27||F===1)continue;const G=Ve*F/28,z=F%2?4.88:5.18;M(G,14.87,0,(z+5.75)/2,.039,5.75-z,.046,10134748,0,h),M(G,14.87,0,z,.375,.375,.22,2235468,Math.PI/4,h),M(G,14.71,0,z,.242,.242,.19,F%2?6022655:12553727,Math.PI/4,c),M(G,14.66,0,z,.09,.09,.19,15007743,Math.PI/4,c);for(const st of[-1,1])M(G,14.71,.17*st,z-.13,.051,.225,.12,13608048,-st*.48,h)}const R=t?[".....xxx.....","...xxx.......","..xxx.....x..",".xxx.....xxx.",".xxx......x..",".xxx.........",".xxxx.......x","..xxxx.....xx","...xxxxxxxxx.","....xxxxxxx..","......xxx...."]:e?["....x.x.x....",".x...xxx...x.","..x...x...x..","xxx.x.x.x.xxx","...xxxxxxx...",".xxxxxxxxxxx.","...xxxxxxx...","xxx.x.x.x.xxx","..x...x...x..",".x...xxx...x.","....x.x.x...."]:["......x......",".....xxx.....","......x......",".x....x....x.","x.x...x...x.x",".xx...x...xx.","x.x...x...x.x",".xx.xxxxx.xx.","..xx..x..xx..","...xx.x.xx...",".....xxx....."];function I(F,G,z,st){const H=[8528690,9772331,12988720,12527153,11344940,9378601,11280944,13446705,12263981,9771301,12199207,13120050,11280425,9708336,8526120],W=st*.078,pt=t?8380410:e?15204351:16760136,vt=z-1.1*st;M(F,G+.212,0,vt,.088,2.9*st,.09,5844776),M(F,G,0,z,1.59*st,.073,.09,9917478);for(const D of[-1,1])M(F,G,D*.76*st,z,.088,.135,.142,f),M(F,G,D*.822*st,z,.09,.09,.09,f,Math.PI/4);for(let D=-7;D<=7;D++){const w=2.6*st-Ce(D)*.086*st,Z=G+.029*(1+ue(D*1.36)),rt=H[D+7]>>>16,dt=t?(rt>>1<<16)+8960+rt:e?1245184+(rt>>1<<8)+ri(rt*.72):H[D+7];M(F,Z,D*W,z-w/2-.045,W+.002,w,.041,dt,0,a),M(F,Z-.033,D*W,z-w+.035,W+.002,.045,.04,pt,0,a),Ce(D)===7&&M(F,Z-.034,D*W,z-w/2-.072,W*.38,w-.042,.039,pt,0,a)}M(F,G-.049,0,z-.19*st,1.08*st,.035,.029,pt,0,a),M(F,G-.049,0,z-1.94*st,1.08*st,.035,.029,pt,0,a);for(const D of[-1,1])M(F,G-.036,.39*D,z-.4*st,.077,.077,.04,pt,Math.PI/4,a);for(let D=0;D<R.length;D++)for(let w=0;w<R[D].length;w++)R[D][w]==="x"&&M(F,G-.049,(w-6)*W,z-(.66+.081*D)*st,W+.002,W+.003,.041,(w+D)%5===1?pt:t?13956095:e?16777215:16764507,0,a)}for(let F=0;F<4;F++){for(const G of[-1,1]){const z=F*Ve/4+G*Math.PI/7;I(z,10.07,3.944,1.12)}I(F*Ve/4+Math.PI/4,14.28,6.318,1.27)}const U=[];function P(F,G,z){const st=1.71*z;M(F,G,0,.148*z,.494*z,.298*z,.488*z,6898490),M(F,G,0,.34*z,.384*z,.133*z,.38*z,10774081),M(F,G,0,.91*z,.153*z,1.089*z,.165*z,4795434);for(const H of[.47,1.24,1.35])M(F,G,0,H*z,.19*z,.064*z,.19*z,14192702);M(F,G,0,1.424*z,.319*z,.166*z,.325*z,5977904),M(F,G,0,1.54*z,.473*z,.157*z,.467*z,3941929),M(F,G,0,1.636*z,.561*z,.076*z,.55*z,14910510);for(let H=-2;H<=2;H++){const W=[.09,.23,.32,.19,.124][H+2]*z,pt=m[(H+2+U.length)%3];M(F,G,H*.093*z,st+W/2-.05,.124*z,W+.08,.216*z,t?7885567:16737816,-.08,pt),M(F,G-.06,H*.087*z,st+W*.36-.08,.093*z,W+.05,.18*z,t?4382719:16764198,-.09,pt),Ce(H)<2&&M(F,G-.128,H*.073*z,st+W*.32-.089,.084*z,W*.67,.106*z,t?15072767:16774050,-.125,pt)}U.push(new nt(ue(F)*G,st+.12,-Ri(F)*G))}for(let F=0;F<4;F++){for(const G of[-1,1])P(F*Ve/4+G*.227,9.941,1.03);P(F*Ve/4+Math.PI/4,10.03,.92)}const O=new Pr(1,1,1),B=new hu,N=new Cr({toneMapped:!1,fog:!1});function V(F,G){const z=new el(O,G,F.matrices.length);return F.matrices.forEach((st,H)=>{z.setMatrixAt(H,st),z.setColorAt(H,F.colors[H])}),z.computeBoundingSphere(),i.add(z),z}V(o,B),V(h,B),t&&V(c,N);const j=V(a,B);j.instanceMatrix.setUsage(Zc);const Q=j.instanceMatrix.array.slice(),Y=p.map(F=>V(F,B)),K=m.map(F=>V(F,N)),ut=32,ht=new Uint8Array(ut*ut*4);for(let F=0;F<ut;F++)for(let G=0;G<ut;G++){const z=Math.sqrt((G-15.5)**2+(F-15.5)**2)/16,st=(G+F*ut)*4;ht[st]=t?92:255,ht[st+1]=t?155:134,ht[st+2]=t?255:28,ht[st+3]=230*Qi(0,1-z)**2}const q=new Nu(ht,ut,ut);q.colorSpace=_n,q.magFilter=fi,q.needsUpdate=!0;const $=new kp({map:q,blending:Ca,depthWrite:!1,transparent:!0}),tt=U.map(F=>{const G=new cu($);return G.position.copy(F).multiplyScalar(.981),G.position.y=F.y,i.add(G),G}),lt=e?970:t?180:120,it=Float32Array.from({length:lt*4},Vc(1958)),gt=new vn,Dt=new hn(new Float32Array(lt*3),3);Dt.setUsage(Zc),gt.setAttribute("position",Dt);const k=new zp(gt,new Op({color:e?16777215:t?8445951:16763242,size:e?.057:.043,transparent:!0,depthWrite:!1,opacity:e?.81:t?.72:.76,blending:e?vr:Ca}));k.frustumCulled=!1,i.add(k);function Lt(F){for(let G=0;G<lt;G++){const z=G*4,st=it[z],H=it[z+1],W=it[z+2],pt=it[z+3];if(e){const vt=H-F*(.075+pt*.064);Dt.setXYZ(G,st*21-10.5+ue(F*.9+W*9)*.52,(vt-ri(vt))*8,W*20-10)}else if(t){const vt=5.1+4.59*W;Dt.setXYZ(G,vt*Ri(st*Ve)+.36*ue(F+pt*31),.48+H*3.65+.38*ue(F*1.89+W*23),vt*ue(st*Ve))}else{const vt=U[G%U.length],D=(H+F*(.34+pt*.35))%1;Dt.setXYZ(G,vt.x+(st-.5)*(.28+.4*D)+.28*D,vt.y+D*D+.08,vt.z+(W-.5)*.52)}}Dt.needsUpdate=!0}return Lt(0),{root:i,update(F,G=0){const z=Math.max(0,Math.min(1,G));Lt(F);const st=j.instanceMatrix.array;for(let H=12;H<st.length;H+=16){const W=Q[H],pt=Q[H+1],vt=Q[H+2],D=Math.max(0,(W*W+vt*vt>155?6.318:3.944)-pt),w=ue(W*1.62+vt*1.36-pt*.76+F*2.8)*D*.018;st[H]=W+w,st[H+2]=vt+w*.79}j.instanceMatrix.needsUpdate=!0,Y.forEach((H,W)=>{H.position.y=.025*ue(3.6*F+4*W)+.068*Qi(0,ue(1.62*F+W*1.14))**8+z*(.09+.17*Qi(0,ue(10.24*F+W*1.42)))}),K.forEach((H,W)=>{H.position.y=.048*ue(17.5*F+2.23*W)+.018*ue(29.1*F+1.37*W)}),tt.forEach((H,W)=>H.scale.setScalar((t?2.97:2.21)+.27*ue(F*11.6+W*3.8)+.18*ue(F*7.48+W*2.4)))}}}function Gf(n,t="sunset"){const e=document.createElement("canvas");e.width=640,e.height=360;const i=e.getContext("2d");let s=34791;const r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=t==="moon",a=t==="snow",h=i.createLinearGradient(0,0,0,168);(o?["#100f34","#1d2157","#384286","#625db4","#9c73c1","#df99c8"]:a?["#5389bd","#80b6d7","#c6e7f9","#ffded0","#fff4dc","#d9eafb"]:["#8c4761","#d96261","#f18256","#ffaf59","#ffe895","#ffe7a2"]).forEach((S,_)=>h.addColorStop(_/5,S)),i.fillStyle=h,i.fillRect(0,0,640,360);const p=213,m=n<1?51:65,u=n<1?15:o?24:26,d=640/(n*360),g=(S,_,M,y,v)=>{i.fillStyle=v,i.fillRect(Math.round(S),Math.round(_),Math.round(M),Math.round(y))};if(o){for(let S=0;S<365;S++){const _=r()*640,M=r()*143,y=r();g(_,M,y>.87?2:1,y>.87?2:1,y>.8?"#d4f7ff":"#a39eda"),y>.952&&(g(_-2,M,5,1,"#cbeafa"),g(_,M-2,1,5,"#cbeafa"),g(_,M,1,1,"#ffffff"))}for(let S=0;S<640;S+=2){const _=78+21*Math.sin(S*.014)+9*Math.sin(S*.031),M=20+Math.sin(S*.026)*9+r()*7;for(let y=0;y<10;y++)g(S,_-M+y*M*.1,2,M*.1+1,"rgba(82,218,230,"+.009*y+")")}}i.save(),i.translate(p,m),i.scale(d,1),i.translate(-p,-m);const x=i.createRadialGradient(p,m,12,p,m,o?95:165);x.addColorStop(0,o?"#dbfaff":a?"#fffbeb":"#ffef99"),x.addColorStop(.32,o?"#79b9ed87":a?"#fff3c698":"#ffb532a8"),x.addColorStop(1,o?"#546cf100":a?"#eefcff00":"#ff9f2700"),i.fillStyle=x,i.fillRect(p-172,m-172,344,344);for(let S=-u;S<=u;S++){const _=Math.round(Math.sqrt(u*u-S*S));g(p-_,m+S,2*_,1,o?"#edfbff":"#fffbd0"),o&&_>4&&g(p-_,m+S,Math.floor((_*.19+1)*(1+S/u)),1,"#b4dbff")}if(o)for(const[S,_,M,y]of[[-9,-6,7,3],[-6,-8,4,2],[9,4,6,4],[6,7,5,2],[-3,10,3,2]]){const v=u/24;g(p+S*v,m+_*v,M*v,y*v,"#c8e5ff")}i.restore();const f=o?19:a?34:55;for(let S=0;S<f;S++){const _=Math.round(r()*660-50),M=Math.round(r()*98+(o?22:0)),y=r()*13+4;if(!(Math.abs(_-p)<u*d+27&&Math.abs(M-m)<u)){for(let v=0;v<y;v++){const T=Math.round(_+v*4),C=Math.round(Math.sin(v/y*Math.PI)*r()*(o?4:9));g(T,M-C-1,7,2+C,o?"#737bc7":a?"#fffbeb":M<40?"#f89c69":"#ffcf7c"),g(T,M-C-1,7,Math.max(1,C-1),o?"#444988":a?"#e1f1fb":M<40?"#bb5358":"#f58452")}g(_+6,M+4,Math.round(30*r()),1,o?"#7278bc":a?"#fff9ef":"#ffd590")}}if(a){const S=(M,y,v,T,C,A,E)=>{for(let b=0;b<640;b+=2){let R=0,I=500;for(let j=0;j<M.length;j++){const Q=y[j]+Math.abs(M[j]-b)*(n<1?.46:.81+.035*(j%4));Q<I&&(I=Q,R=j)}const U=M[R],P=b-U,O=I+Math.sin(b*.21)*2.2+Math.sin(b*.08)*3.2+r()*2,B=Math.max(0,v-O-Math.abs(P)*.13+Math.sin(b*.21)*4+Math.sin(b*.72)*3),N=Math.max(0,P*2.1+Math.sin(b*.175)*3);g(b,O,2,230,P<0?T:C),g(b,O,2,B,E),g(b,O+Math.min(B,N),2,Math.max(0,B-N),A);const V=Math.min(B,Math.abs(P)*.54+Math.sin(b*.34)*4);V>4&&g(b,O+B-V,2,V+1,P<0?T:C),B>4&&r()<.43&&g(b,O+B-2,2,3+r()*6,P<0?A:E)}},_=n<1;S([12,111,177,288,409,492,594],_?[73,51,98,78,42,84,54]:[55,24,93,41,17,65,31],_?112:76,"#749abd","#42658e","#fff3e7","#96bedc"),S([41,140,245,337,465,570,660],_?[97,116,103,91,87,118,92]:[68,91,78,64,58,85,67],_?113:83,"#679bb8","#426e96","#d7ecf5","#87b1db")}if(t==="sunset")for(const[S,_]of[[365,61],[380,55],[397,54],[374,70],[410,58]])g(S,_,3,1,"#8e4c46"),g(S+3,_+1,2,1,"#8e4c46"),g(S+5,_,3,1,"#8e4c46");const l=new V1(e);return l.magFilter=l.minFilter=Mn,l.colorSpace=_n,l}const Wf=Te.lerp,kv=De,rr=n=>document.getElementById(n),or=Te.clamp,oa=new Fe,Gn=n=>{const t=Math.sin(n*1201+723)*58551;return t-Math.floor(t)},Xf=n=>ie(n.kind)?[n.kind,n.profile.height,n.mass,n.profile.reach,n.profile.appearance??"male"].join():n.kind;function dh(n,t){const e=wv(n.kind,n.profile,1);e.root.rotation.y=(t==="left"?1:-1)*Math.PI*(ie(n.kind)?.415:.432),e.pose("idle",0,0);const i=new zs().setFromObject(e.root,!0),s=t==="left"?i.max.x:-i.min.x,r=t==="left"?-i.min.x:i.max.x;return{...e,front:s,back:r,height:i.max.y,width:i.max.z-i.min.z}}function fh(n){return ie(n.kind)?1:ul(n.kind,n.mass).scale}function aa(n){return ie(n.kind)?n.profile.height*.007:ul(n.kind,n.mass).shoulder/100}function Fv(n){n.traverse(t=>{t instanceof Ge&&t.geometry.dispose()}),n.removeFromParent()}function $f(){const n=new pl(1,40),t=new Ge(n,new Cr({color:4396839,transparent:!0,opacity:.35,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t}function Ov(n){const t=rr("world"),e=new LM({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"}),i=new k1,s=new Xn(41,1,.045,60),r=new UM(s,t);r.enabled=!1,r.minDistance=2.25,r.maxDistance=8.9,r.minPolarAngle=.22,r.maxPolarAngle=Math.PI/2-.045,r.enablePan=!1;const o=Iv(i),a=Dv(i);let h,c=n.venue??"sunset",p=Vf(c);i.add(p.root);let m=0;i.fog=new Qc(16622185,.029);const u=new Qd(16768931,2.35);u.position.set(-5,7,-4),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:22}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.012,u.shadow.bias=-3e-4;const d=new Qd(16767932,1.35);d.position.set(3,4,5);const g=new X1;i.add(g,u,d);function x(){const Y=Uv(c);u.color.setHex(Y.key),u.intensity=Y.keyPower,d.color.setHex(Y.fill),d.intensity=Y.fillPower,g.color.setHex(Y.hemi),g.groundColor.setHex(Y.ground),g.intensity=Y.hemiPower,i.fog=new Qc(Y.fog,Y.density),document.body.dataset.venue=c}x();function f(Y){const K=new Set,ut=new Set;p.root.traverse(ht=>{if(ht instanceof Ge||ht instanceof zp||ht instanceof cu){ht instanceof el&&ht.dispose(),ht instanceof cu||ht.geometry.dispose();for(const q of Array.isArray(ht.material)?ht.material:[ht.material])ut.add(q)}});for(const ht of ut){for(const q of Object.values(ht))q instanceof je&&K.add(q);ht.dispose()}for(const ht of K)ht.dispose();p.root.removeFromParent(),c=Y,p=Vf(c),i.add(p.root),x(),i.background instanceof je&&i.background.dispose(),i.background=Gf(s.aspect,c)}e.shadowMap.enabled=!0,e.shadowMap.type=Su;const l={left:dh(n.left,"left"),right:dh(n.right,"right")};let S=structuredClone(n);const _={left:fh(S.left),right:fh(S.right)},M={left:$f(),right:$f()};for(const Y of De)l[Y].root.scale.setScalar(_[Y]),i.add(l[Y].root,M[Y]);const y=new el(new Pr(1,1,1),new Cr({transparent:!0,opacity:.83,depthWrite:!1}),260);y.frustumCulled=!1,i.add(y);const v=new Xt;let T=0,C=1.45,A=1,E=1;const b=(Y,K,ut,ht,q,$=1)=>{T>=260||ht<=0||(oa.position.set(Y,K,ut),oa.scale.set(ht,ht*$,ht),oa.rotation.z=10*K+ut*7,oa.updateMatrix(),y.setMatrixAt(T,oa.matrix),y.setColorAt(T++,v.setHex(q)))};function R(Y){(Y.venue??"sunset")!==c&&f(Y.venue??"sunset");for(const K of De)Xf(Y[K])!==Xf(S[K])&&(Fv(l[K].root),l[K]=dh(Y[K],K),i.add(l[K].root)),_[K]=fh(Y[K]),l[K].root.scale.setScalar(_[K]);S=structuredClone(Y),P()}function I(Y=C){C=Y,A=t.clientWidth,E=t.clientHeight;const K=Math.max(C,A/1260);e.setSize(Math.round(A/K),Math.round(E/K),!1),s.aspect=A/E,Math.abs(m-s.aspect)>.01&&(i.background instanceof je&&i.background.dispose(),m=s.aspect,i.background=Gf(m,c)),s.updateProjectionMatrix(),r.enabled||P()}function U(Y,K,ut=0){const ht=new nt(Y,K,ut).project(s);return[(ht.x+1)*A*.5,(1-ht.y)*E*.5]}function P(){const Y=A/E,K=A<=760&&E>A,ut=rr("dock").getBoundingClientRect(),ht=ut.top>0?Math.min(.747,(ut.top-Math.max(19,E*.038))/E):.68,q=K?Math.max(122,rr("modes").getBoundingClientRect().bottom+50):E<500?100:145,$=Math.max(.225,(q+20)/E),tt=_t=>({h:l[_t].height*_[_t],nose:l[_t].front*_[_t],tail:l[_t].back*_[_t]}),lt=tt("left"),it=tt("right"),gt=lt.nose+lt.tail,Dt=it.nose+it.tail,k=(gt+Dt)*(K?1.22:1.39),Lt=Math.max(lt.h,it.h),F=or(Lt/1.45,.43,1),G=Math.max(Lt*1.035/Math.max(.2,ht-$),Math.max(k,(K?5.34:6.1)*F)/Y,3.9*F),z=Math.min(7.5,G/(2*Math.tan(Te.degToRad(41)/2))),st=G*(ht-.5);s.fov=Te.radToDeg(2*Math.atan(G/(2*z))),s.updateProjectionMatrix(),s.position.set(0,st+.51,z),s.lookAt(0,st,0),s.updateMatrixWorld();const H=G*Y,W=H*(K?.048:.065),pt=Math.max(-H*(K?.29:.255),-H/2+W+lt.tail),vt=Math.min(H*(K?.194:.223),H/2-W-it.tail),D=Math.max(0,(K?.115:.19)*H-(vt-it.nose-pt-lt.nose)),w=Math.max(-H/2+W+lt.tail,pt-D/2),Z=Math.min(H/2-W-it.tail,vt+(D-(pt-w)));l.left.root.position.set(w,0,0),l.right.root.position.set(Z,0,0);for(const _t of De)l[_t].root.rotation.y=(_t==="left"?1:-1)*Math.PI*(ie(S[_t].kind)?.415:.432);const[rt,dt]=U(w,0),[ot]=U(Z,0),wt=U(0,Lt)[1],xt=Math.max(q,wt-Math.max(18,E*.032)),At=(_t,Nt,X)=>{_t.style.left=Nt+"px",_t.style.top=X+"px"};At(rr("myself"),K?A*.24:or(rt,A*.215,A*.31),xt),At(rr("opponent"),K?A*.745:or(ot,A*.69,A*.785),xt);const Ut=U((w+lt.nose+Z-it.nose)*.5,0)[0];At(rr("versus"),K?A*.49:Ut,K?xt-27:wt*.44+dt*.56);const mt=rr("ruler"),Et=dt-U(w,1)[1],Ft=Math.min(4,Math.max(1,Math.round(Lt))),Pt=Et*Ft;At(mt,K?A*.083:Math.max(46,rt-Et*(lt.tail+.34)),dt-Pt),mt.style.height=Pt+"px",mt.hidden=!ie(S.left.kind)||Pt<58,mt.dataset.size!==String(Ft)&&(mt.dataset.size=String(Ft),mt.innerHTML=Array.from({length:Ft*10+1},(_t,Nt)=>'<div class="'+(Nt%10===0?"big":Nt%5===0?"mid":"")+'">'+(Nt%10===0?"<span>"+(Ft*10-Nt)*10+"</span>":"")+"</div>").join(""))}function O(Y){const{root:K,front:ut,back:ht}=l[Y],q=M[Y],$=ie(S[Y].kind),tt=$?S[Y].profile.height/175:_[Y];q.position.set(K.position.x,.009,K.position.z),q.scale.set(($?.34:Math.min(.65,(ut+ht)*.21))*tt,($?.52:(ut+ht)*.39)*tt,1),q.rotation.set(-Math.PI/2,K.rotation.y,0,"YXZ")}function B(Y,K,ut,ht){let q=0;for(let $=Y.events.length-1;$>=0;$--){const tt=Y.events[$],lt=K-tt.t;if(lt<0)continue;if(lt>.65)break;const it=Y.frames[Math.min(Y.frames.length-1,Math.round(tt.t*60))],gt=tt.kind==="block"?ln(tt.from):tt.from,Dt=_[gt],k=it[ln(gt)],Lt=it[gt];if(tt.kind==="hit"||tt.kind==="block"){const F=tt.kind==="hit"?1:.52;ht&&lt<.19&&(q+=F*(1-lt/.19)*Math.min(1,tt.damage/34));const G=Math.min(aa(S[gt]),aa(S[ln(gt)]))*.92;for(let z=0;z<15;z++){const st=z*2.4+$,H=(.55+Gn(z+$)*1.8)*lt,W=or(l[ln(gt)].front*_[ln(gt)]/Math.max(.01,Math.hypot(k.x-Lt.x,k.z-Lt.z)),.12,.8),pt=Wf(k.x,Lt.x,W),vt=Wf(k.z,Lt.z,W);b(pt+Math.sin(st)*H,G+Math.cos(st)*H-2*lt**2,vt+.25+Math.sin(3*z)*H,.063*(1-lt/.37)*F,[16765517,16775853,16742194][z%3],2)}}if(tt.kind==="fire")for(let F=0;F<66;F++){const G=or(lt*3.1-Gn(F)*.84,0,1),z=Gn(F+331),st=(.9+G*2.08)*Dt;b(Lt.x+Math.sin(Lt.yaw)*st+(z-.5)*G,1.07*Dt+(Gn(F+71)-.41)*(.3+G*.9),Lt.z+Math.cos(Lt.yaw)*st+(Gn(5*F)-.5)*G,(1-lt/.65)*(.09+.14*z),[16733201,16761640,16775072][F%3])}}for(const $ of kv){const tt=ut[$];if(["run","dodge","charge","pounce","fall","walk"].includes(tt.action))for(let lt=0;lt<18;lt++){const it=(K*2.43+Gn(lt))%1,gt=Y.frames[Math.max(0,Math.floor((K-it*.32)*60))][$];b(gt.x+(Gn(lt+3)-.5)*.82,it*.31,gt.z+(Gn(lt+51)-.5)*.55,.084*(1-it),c==="snow"?lt%2?15597055:12969471:c==="moon"?lt%2?11838939:14073007:lt%2?16368759:16767886)}}return q}function N(Y,K,ut,ht=!0){T=0;let q=0;if(K)for(const tt of K.events){const lt=Y-tt.t;lt>=0&&lt<1.18&&(q=Math.max(q,(1-lt/1.18)*(tt.kind==="finish"?1:tt.kind==="dodge"?.4:Math.min(1,tt.damage/28))))}p.update(Y,q);let $;if(K){const tt=Math.min(Math.floor(Y*60+1e-4),K.frames.length-1);$=K.frames[tt],h?.replay!==K?h=Tv(K):h.extend();for(const G of De){const z=l[G],st=$[G];z.root.position.set(st.x,0,st.z),z.root.rotation.y=st.yaw,z.pose(st.action,st.phase,Y,aa(S[ln(G)]),h.stride[G][tt]);const H=S[G].kind;if((H==="flare"||H==="titan")&&["punch","kick","run"].includes(st.action)){const W=S[G].profile.height/175;for(let pt=0;pt<12;pt++){const vt=(Y*2.25+Gn(pt))%1;b(st.x+(.45*Math.cos(pt*3)+.27*Math.sin(st.yaw))*W,(.22+vt*1.4)*W,st.z+.33*Math.sin(pt*3)*W,.042*(1-vt)*W,H==="flare"?pt%2?16748850:16772198:8256493,2)}}}const lt=B(K,Y,$,ut),{left:it,right:gt}=$,Dt=(it.x+gt.x)*.5,k=(it.z+gt.z)*.5,Lt=Math.max(l.left.height*_.left,l.right.height*_.right),F=Math.max(.34,.48*Lt);if(r.enabled){const G=new nt(Dt,F,k).sub(r.target);s.position.add(G),r.target.add(G),r.maxDistance=Math.max(2.6,9.4-Math.hypot(Dt,k)),r.update()}else{const G=$.live&&A>E?or(1-2*or(E*.39,138,206)/A,.52,.87):1,{targetX:z,targetZ:st,d:H,angle:W,span:pt,focus:vt,rise:D}=Av(h,tt,Y,$,s.aspect,Lt,{left:l.left.back*_.left,right:l.right.back*_.right},ht,G);s.fov=Te.radToDeg(2*Math.atan(pt/(2*H))),s.updateProjectionMatrix(),s.position.set(z+Math.sin(W)*H+.063*lt*Math.sin(111*Y),vt+D*H+.048*lt*Math.sin(169*Y),st+Math.cos(W)*H),s.lookAt(z,vt,st)}$.live?a.draw(K,Y,$):a.clear(),o.draw(K,Y,s,{left:aa(S.left),right:aa(S.right)},{left:l.left.front*_.left,right:l.right.front*_.right})}else{o.clear(),a.clear(),h=void 0;for(const tt of De)l[tt].pose("idle",0,Y/Math.sqrt(_[tt]));for(let tt=0;tt<(c==="snow"?0:48);tt++){const lt=(Y*.096+Gn(tt*3))%1;b((Gn(tt+612)-.5)*10+lt*1.2,lt*3.5,Gn(tt+21)*7-4,.018*Math.sin(Math.PI*lt),c==="moon"?8643583:16767617)}}return O("left"),O("right"),y.count=T,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),e.render(i,s),$}function V(Y){r.enabled=Y,Y&&(s.fov=Math.min(80,s.fov),s.updateProjectionMatrix(),r.target.set((l.left.root.position.x+l.right.root.position.x)/2,.83,(l.left.root.position.z+l.right.root.position.z)/2))}I();function j(Y,K){const ut=Y.getContext("2d"),[ht,q]=U(l[K].root.position.x,0),$=q-U(l[K].root.position.x,Math.max(2.04,S[K].profile.height/100+.14))[1],tt=$*Y.width/Y.height,lt=t.width/A,it=t.height/E;ut.imageSmoothingEnabled=!1,ut.drawImage(t,(ht-tt*(K==="left"?.47:.53))*lt,(q-.94*$)*it,tt*lt,$*it,0,0,Y.width,Y.height)}function Q(Y){const K=l[Y],ut=K.root.position;return U(ut.x,K.height*_[Y]+.17,ut.z)}return{resize:I,render:N,update:R,orbit:V,arrange:P,preview:j,anchor:Q,get free(){return r.enabled}}}const _e=n=>document.getElementById(n),gu=n=>_e(n),ye=(n,t)=>_e(n).onclick=t,kn=(n,t)=>_e(n).textContent=t,Li=()=>om({icons:{Crown:D0,Gamepad2:k0,Target:em,SlidersHorizontal:K0,Trophy:nm,ChevronRight:C0,Sunset:Q0,Moon:H0,Snowflake:J0,Scale:q0,Compass:P0,Flame:N0,Shield:j0,Pawprint:xd,Rotateccw:Md,Volumex:vd,Logout:_d,Eyeoff:gd,Circleplay:md,History:F0,Volume2:im,VolumeX:vd,Settings:Y0,Maximize:z0,Pencil:W0,PawPrint:xd,Weight:sm,Plus:$0,Minus:B0,Equal:I0,RotateCcw:Md,Dices:L0,Swords:tm,Play:X0,Pause:G0,LogOut:_d,Orbit:V0,EyeOff:gd,Eye:U0,X:rm,LayoutGrid:O0,Shuffle:Z0,CirclePlay:md},nameAttr:"data-icon"}),xl=(n,t)=>{_e(n).innerHTML=t},Fa=e0();rp(Fa.current().tag);const qe=cp();let Uo,ys,hi,Gc,Jp="left";const ol=n=>Qe(n.kind)+" · "+n.mass+" kg";function _u(n){return n.winner==="draw"?"战成平局":(n.config.left.kind===n.config.right.kind?mr(n.winner):"")+Qe(n.config[n.winner].kind)+"获胜"}const qf=!matchMedia("(prefers-reduced-motion: reduce)").matches,Yf={sound:!0,shake:qf,cinema:qf,slow:!0,low:innerWidth<760},en={...Yf,...Be.get("prefs",Yf)},we=_e("dialog"),Us=gu("seek"),jf=[...document.querySelectorAll("meter")],Zf=[...document.querySelectorAll("progress")];let Fn,Pe=null,Ee=0,To=1,xn=!0,No=!1,ss=!1,qt=null,is,al=0,Kf=0,ca=0,cl=!1;const Wc=n=>{kn("toast",n),clearTimeout(Kf),Kf=window.setTimeout(()=>kn("toast",""),2300)};function ui(n,t,e){xl("content",'<div class="dialogTitle"><h2>'+n+'</h2><button id="close" class="square" aria-label="关闭">'+ge("X")+"</button></div>"+t),ye("close",()=>we.close()),we.onclose=()=>{we.onclose=null,e?e():Pe&&ss&&!No&&br()},Li(),we.open||we.showModal(),we.scrollTop=0}we.addEventListener("click",n=>{if(n.target!==we)return;const t=we.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&we.close()});function Jf(n){Jp=n;const{kind:t,profile:e}=qe[n];if(!ie(t))return;const i=t==="titan";ui(mr(n)+" · "+Qe(t),`<form id="form">
    ${t==="human"?`<div class="appearance" role="group" aria-label="人类外观">
      ${["male","female"].map(o=>`<label><input type="radio" name="appearance" value="${o}" ${(e.appearance??"male")===o?"checked":""}>
        <img src="${di("human",{...e,appearance:o})}" alt=""><span>${o==="female"?"女性":"男性"}<small>${o==="female"?"高位抱架":"前手试探"}</small></span></label>`).join("")}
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
    <p class="notes">回放会在本机保存体测数据。只有加入共享榜后才会向服务器提交对战数据。</p></form>`);const s=_e("form"),r=()=>{const o=new FormData(s),a=Number(o.get("height"));return{...t==="human"?{appearance:o.get("appearance")}:{},height:a,weight:Number(o.get("weight")),reach:Number(o.get("reach"))||a,sprint:Number(o.get("sprint"))||16,training:Number(o.get("training"))}};s.oninput=()=>{clearTimeout(ca),s.checkValidity()&&(ca=window.setTimeout(()=>{ca=0,we.open&&Fn.update({...qe,[n]:On(t,r())})},140))},s.onsubmit=o=>{o.preventDefault();const a=r();ap(n,t,a),qe[n]=On(t,a),ys(),we.close()},we.onclose=()=>{clearTimeout(ca),ca=0,Fn.update(qe)}}function xu(){me.toggle(en.sound),xl("audio",ge(en.sound?"Volume2":"VolumeX")),Li(),_e("audio").title=en.sound?"关闭声音":"开启声音",_e("audio").setAttribute("aria-label",_e("audio").title)}function zv(){const n=["sound","slow","shake","cinema","low"];ui("设置",n.map((t,e)=>'<label class="choice">'+["现场音效","关键命中慢放","撞击震屏","电影跟拍","省电画质"][e]+'<input id="pref-'+t+'" type="checkbox" '+(en[t]?"checked":"")+"></label>").join("")+'<p>点击场地名切换日落、月夜和雪山。战术可分别设置，还能试算均势体重。点「训练」可先练习操作。点击头像选角，点击人类姓名牌切换男女外观或编辑体测。红条为生命，黄条为体力。</p><p class="notes">动物按体重比的立方根缩放。模拟考虑爪牙、体型、惯性与训练，幻想角色另有特殊能力。60 秒内未分胜负则为平局。游戏仅供娱乐，不能预测真实对抗。</p>'),n.forEach(t=>gu("pref-"+t).onchange=()=>{en[t]=gu("pref-"+t).checked,Be.put("prefs",en),t==="sound"&&xu(),t==="low"&&Ea()})}function Bv(){const n=Fa.history(),t=Be.get("scores",[]),e=n.map((s,r)=>{const o=s.config;return`<button class="historyEntry" data-id="${r}">
      <img src="${di(o.left.kind,o.left.profile)}" alt=""><b>${Qe(o.left.kind)} vs ${Qe(o.right.kind)}
      <small>${o.left.mass} kg / ${o.right.mass} kg · ${s.duration.toFixed(1)} 秒</small>${s.time?"<small>"+new Date(s.time).toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})+"</small>":""}
      <small>${Rs[o.venue??"sunset"].name} · ${o.live?s.practice?"训练":s.trial?"挑战赛":"手操":Yn[Ii(o,"left")].name} / ${Yn[Ii(o,"right")].name}</small><span>${_u(s)}</span></b><img src="${di(o.right.kind,o.right.profile)}" alt="">${ge("circle-play")}</button>`}).join(""),i=t.length?"<details><summary>旧版战绩 · 仅查看</summary>"+t.map(s=>'<p class="notes">'+ol(s.config.left)+" 对 "+ol(s.config.right)+" · "+_u(s)+"</p>").join("")+"</details>":"";ui("对战记录",'<button id="historyRanks" class="rankLink">'+ge("crown")+'<span id="historyName"></span> · 查看排行</button>'+(e?e+'<p class="notes">此玩家在本机最近 50 场，点击任一场回看。</p>':i?"":"<p>还没有对战记录。完成第一场对决后，就能在这里比较不同体重下的结果。</p>")+i),kn("historyName",Xc(Fa.current())),ye("historyRanks",()=>Uo.open()),document.querySelectorAll(".historyEntry").forEach(s=>s.onclick=()=>{const r=n[Number(s.dataset.id)];we.close(),Ps(!0,r.inputs?f0(r.config,r.inputs):za(structuredClone(r.config)))})}function Hv(){const n=[1,1.5,2,.25,.5];To=n[(n.indexOf(To)+1)%n.length],kn("rate",To+"×")}function Vu(n){Fn.orbit(n),_e("orbit").classList.toggle("on",n),_e("orbit").setAttribute("aria-pressed",String(n)),_e("orbit").title=n?"切回跟拍":"自由视角",xl("orbit",ge("Orbit")+"<span>"+(n?"切回跟拍":"自由视角")+"</span>"),Li(),n&&Wc("拖动环视，双指或滚轮缩放")}function Sa(n){_e("show").hidden=n,_e("playback").hidden=!n}function br(){hi.clear(),qt=null,is.controls.reset(),we.onclose=null,we.close(),document.body.dataset.mode="setup",Pe=null,xn=!0,_e("header").hidden=_e("setup").hidden=!1,_e("show").hidden=_e("playback").hidden=!0,Vu(!1),me.stop(),ys(),Ea(),kn("toast",""),queueMicrotask(Uo.checkInvitation)}function Sr(n){Pe&&(xn=n,n?me.stop():(!qt&&Ee>=Pe.duration&&(Ee=0,ss=!1,No=!0),me.play("crowd")),xl("pause",ge(xn?"Play":"Pause")),Li(),_e("pause").title=xn?"播放":"暂停")}function Ao(n,t=!1){if(hi.entry&&n.left.kind==="human"&&(n.left.profile.appearance=Aa("left")),!n.live){Ps(!1,za(n));return}const e=structuredClone(n),i=dp(e);Ps(!1,i.replay,0,{battle:i,tape:d0(),countdown:2,lag:0,practice:t})}function Vv(){hi.clear();const n=On("human"),t=On("lion");n.profile.appearance=Aa("left"),t.mass=t.profile.weight=30,Ao({left:n,right:t,seed:71,venue:qe.venue,live:!0},!0)}function Qp(){ui("训练场",`<div class="trainingPair"><img src="${di("human",{...qe.left.profile,appearance:Aa("left")})}" alt="">人类 70 kg <b>VS</b> 雄狮 30 kg<img src="${di("lion")}" alt=""></div>
    ${pp()}${fp("human")}
    <button id="startTraining" class="primary">${ge("gamepad-2")}开始训练</button>
    <p class="notes">三颗星可分多场点亮，保留到标签页关闭。训练不会改变自由对决配置。</p>`),ye("startTraining",Vv)}function ph(){if(!qt||xn||ss||we.open)return;const n=qt;is.controls.reset(),Sr(!0),ui("对战暂停",fp(n.battle.replay.config.left.kind)+'<button class="primary" id="resume">'+ge("play")+'继续对战</button><div class="split"><button class="ghost" id="restartLive">'+ge("rotate-ccw")+'重新开始</button><button class="ghost" id="leaveLive">'+ge("log-out")+"退出对战</button></div>",()=>{qt===n&&!ss&&(ll=performance.now(),Sr(!1))}),ye("resume",()=>we.close()),ye("restartLive",()=>Ao(n.battle.replay.config,n.practice)),ye("leaveLive",br)}function Ps(n=!1,t,e=0,i=null){we.onclose=null,we.close(),is.controls.reset(),qt=i,document.body.dataset.mode=n?"replay":qt?"live":"battle",Pe=t??za(structuredClone(qe)),Gc=S0(Pe,hi.entry),qt&&(is.begin(Pe,qt.practice),is.draw(Pe,Pe.frames[0],qt.countdown)),No=n,Ee=e,To=e>0?.5:1,ss=!1,kn("rate",To+"×"),kn("comment",""),kn("toast",""),me.stop(),_e("header").hidden=_e("setup").hidden=!0,Fn.update(Pe.config),Sa(!0),Vu(!1),Sr(!1),Us.max=String(Pe.duration),Us.value=String(Ee),dl(Us),kn("ally",ol(Pe.config.left)),kn("foe",ol(Pe.config.right));const s=Pe;me.unlock().then(()=>{if(Pe!==s||xn||(me.play("crowd"),e>0))return;me.play("bell",1,1.35);const r=De.find(o=>["lion","bear","tiger","ember","polar","blackbear"].includes(s.config[o].kind));if(r){const o=s.config[r].kind;me.play("roar",o==="lion"?1:o==="ember"?1.34:o==="tiger"?.91:.74,.66,r==="left"?-.35:.35)}}),al=-1,ll=performance.now()}function Gv(){if(!Pe||ss)return;const n=Pe;if(ss=!0,Sr(!0),Sa(!0),No)return;is.controls.reset();const t=Uo.save({id:wa(16),time:Date.now(),config:n.config,duration:n.duration,winner:n.winner,...hi.entry?{trial:{league:hi.entry.league,stage:hi.entry.stage}}:{},...qt?{inputs:qt.tape.inputs,practice:qt.practice}:{}});me.play("bell",.9,2.3);const e=y0(n),i=hi.finished(n),s=i?.title??(qt&&n.winner!=="draw"?n.winner==="left"?"你获胜了":"你落败了":_u(n));ui(s,`<div class="versusLine"><span>${Qe(n.config.left.kind)}<small>${n.config.left.mass} kg</small></span>对阵<span>${Qe(n.config.right.kind)}<small>${n.config.right.mass} kg</small></span></div>
    <div class="results"><div><b>${n.duration.toFixed(1)}s</b>对战时长</div><div><b>${n.hits} / ${n.rightHits}</b>命中 左/右</div><div><b>${n.dodges} / ${n.rightDodges}</b>闪避 左/右</div></div>
    ${qt?M0(n,qt.practice):""}
    ${t?'<button id="resultRanks" class="rankLink">'+ge("crown")+t+" · 看排行</button>":""}
    <div class="recap">${Rs[n.config.venue??"sunset"].name} · ${qt?qt.practice?"训练":"手操":Yn[Ii(n.config,"left")].name} 对 ${Yn[Ii(n.config,"right")].name}<small>点击精彩瞬间慢放</small></div>
    ${e.map((r,o)=>'<button class="event" data-index="'+o+'">'+ge("circle-play")+"<time>"+r.t.toFixed(1)+"s</time><span>"+r.text+"</span>"+(r.damage?"<b>−"+r.damage+"</b>":"")+"</button>").join("")}
    <div class="split"><button class="ghost" id="replay">${ge("CirclePlay")}观看回放</button><button class="ghost" id="retry">${ge("RotateCcw")}重新挑战</button></div>
    <button class="primary" id="again">${i?.next??(qt?.practice?"返回自由对决":"调整体重再战")}</button>
    ${qt&&!i&&!qt.practice&&n.winner==="right"?'<button id="tryTraining">试试和 30 kg 的雄狮对练</button>':""}
    <p class="notes">${i?"点击关闭返回自由对决。已通过的关卡可随时再战。":qt?.practice?"训练星星可以分多场点亮。按「重新挑战」继续练习。":"调重再战会保留初始站位与随机种子，方便比较。重新挑战会开启一场新的遭遇。"}</p>`,br),ye("again",i?i.action:br),t&&ye("resultRanks",()=>{br(),Uo.open(i?"trial":"free")}),_e("tryTraining")&&ye("tryTraining",Qp),we.querySelectorAll(".event").forEach(r=>r.onclick=()=>Ps(!0,n,Math.max(.01,e[Number(r.dataset.index)].t-.82))),ye("replay",()=>Ps(!0,n)),ye("retry",()=>{if(qt){Ao({...n.config,seed:qt.practice?n.config.seed:kc()},qt.practice);return}if(hi.entry){Ps(!1,za({...n.config,seed:kc()}));return}qe.seed=kc(),Be.put("match",qe),Ps()})}function Ea(){Fn.resize(en.low?innerWidth<600?1.22:2.15:innerWidth<600?.94:1.42)}function t0(n){const t=Math.max(0,Math.min(.2,(n-ll)/1e3));if(ll=n,Pe){const e=Pe;if(!xn&&qt){const s=Ee;if(qt.countdown>0)qt.countdown=Math.max(0,qt.countdown-t),qt.countdown||me.play("bell",1.36,.92);else{for(qt.lag+=Math.min(.125,t);qt.lag+1e-8>=1/60&&!qt.battle.done;)qt.battle.step(qt.tape.capture(e.frames.length,is.controls.read())),qt.lag-=1/60;Ee=e.duration,Gc.play(s,Ee)}}else if(!xn){const s=!No&&en.slow&&e.events.some(o=>(o.damage>=26||o.counter)&&Ee>o.t-.103&&Ee<o.t+.155),r=Ee;Ee=Math.min(e.duration,Ee+t*To*(s?.39:1)),Gc.play(r,Ee)}const i=Fn.render(Ee,e,en.shake&&!xn,en.cinema);if(Gc.draw(Ee,i,No,Fn.anchor),qt&&is.draw(e,i,qt.countdown),!xn&&Ee-al>.295){const s=De.find(r=>["walk","run","charge"].includes(i[r].action));if(s){const r=Math.sqrt(e.config[s].mass);me.play("step",Math.max(.71,1.25-r/44),.55+r/12,i[s].x*.1)}al=Ee}jf[0].value=i.left.hp,jf[1].value=i.right.hp,Zf[0].value=i.left.stamina,Zf[1].value=i.right.stamina,qt||(Us.value=String(Ee),dl(Us)),kn("clock",String(Math.max(0,Math.ceil(60-Ee))).padStart(2,"0")),kn("time",Ee.toFixed(1)+" / "+e.duration.toFixed(1)+"s"),(qt?qt.battle.done:Ee>=e.duration)&&Gv()}else if(n-Qf>(en.low?48:31)){cl&&(Fn.update(qe),cl=!1),Qf=n,Fn.render(n/1e3,null,!1);const e=_e("avatarPreview");we.open&&e&&Fn.preview(e,Jp)}requestAnimationFrame(t0)}let ll=performance.now(),Qf=-1e3;function Wv(){is=x0(()=>!!qt&&!xn&&!ss&&!we.open,ph),Li();try{Fn=Ov(qe)}catch(n){console.error(n),kn("wait","无法启动 3D 场地，请开启浏览器硬件加速后刷新。");return}me.enabled=en.sound,en.sound||xu(),ys=Ku(qe,{render:()=>{cl=!0},edit:Jf,show:ui,icons:Li,flash:Wc}),hi=dd(qe,ui,ys,Li,Ao),Uo=o0(Fa,ui,()=>{rp(Fa.current().tag),delete qe.venue,delete qe.tactics,Object.assign(qe,cp()),ys=Ku(qe,{render:()=>{cl=!0},edit:Jf,show:ui,icons:Li,flash:Wc}),hi=dd(qe,ui,ys,Li,Ao),ys(),Li()}),ye("ranking",()=>Uo.open()),ye("gear",zv),ye("history",Bv),ye("audio",()=>{en.sound=!en.sound,Be.put("prefs",en),xu(),en.sound&&me.unlock().then(()=>me.play("bell",1.3,1.45))}),document.fullscreenEnabled||(_e("full").hidden=!0),_e("history").setAttribute("aria-label","对战记录"),ye("full",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Wc("浏览器暂不支持全屏"))}),ye("manual",()=>Ao({...qe,live:!0})),ye("practice",Qp),ye("begin",()=>Ps()),ye("exit",br),ye("rate",Hv),ye("pause",()=>Sr(!xn)),ye("orbit",()=>Vu(!Fn.free)),ye("hide",()=>Sa(!1)),ye("show",()=>Sa(!0)),Us.oninput=()=>{Ee=Number(Us.value),al=Ee-.3,Pe&&Ee<Pe.duration&&(ss=!1),dl(Us)},window.addEventListener("resize",Ea),window.addEventListener("blur",()=>{qt&&!xn&&ph()}),document.addEventListener("visibilitychange",()=>{document.hidden&&Pe&&!xn&&(qt?ph():Sr(!0))}),document.addEventListener("keydown",n=>{qt||!Pe||we.open||n.target instanceof HTMLInputElement||(n.code==="Space"&&(n.preventDefault(),Sr(!xn)),n.code==="Escape"&&(_e("playback").hidden?Sa(!0):br()))}),ys(),Ea(),document.fonts.ready.then(Ea),Fn.render(0,null,!1),_e("wait").hidden=!0,requestAnimationFrame(t0)}Wv();
