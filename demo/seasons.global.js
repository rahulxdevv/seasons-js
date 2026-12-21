"use strict";var SeasonsGlobal=(()=>{var we=Object.defineProperty;var Kn=Object.getOwnPropertyDescriptor;var Zn=Object.getOwnPropertyNames;var jn=Object.prototype.hasOwnProperty;var Jn=(e,t)=>{for(var r in t)we(e,r,{get:t[r],enumerable:!0})},es=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Zn(t))!jn.call(e,s)&&s!==r&&we(e,s,{get:()=>t[s],enumerable:!(o=Kn(t,s))||o.enumerable});return e};var ts=e=>es(we({},"__esModule",{value:!0}),e);var ba={};Jn(ba,{autumnSeason:()=>Q,christmasSeason:()=>q,halloweenSeason:()=>K,rainySeason:()=>Z,registerSeason:()=>N,seasons:()=>ve,springSeason:()=>J,summerSeason:()=>ee,winterSeason:()=>te});function se(e){if(typeof e=="number"&&Number.isFinite(e))return e>>>0||2654435769;let t=String(e??42),r=2166136261;for(let o=0;o<t.length;o++)r^=t.charCodeAt(o),r=Math.imul(r,16777619);return r>>>0||2654435769}function Te(e){let t=se(e);return()=>{t=t+1831565813>>>0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function ze(e,t){return se(`${se(e)}:${t}`)}var ns="http://www.w3.org/2000/svg",B=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"],ss=10,rs=42;function Ie(e={}){let t=Array.isArray(e.lightColors)&&e.lightColors.length>0?e.lightColors.filter(o=>typeof o=="string"&&o.trim().length>0):[...B],r=typeof e.zIndex=="number"&&Number.isFinite(e.zIndex)?Math.round(e.zIndex):ss;return{season:typeof e.season=="string"&&e.season.trim()?e.season.trim().toLowerCase():"winter",targets:e.targets?{...e.targets}:{},snowfall:!!e.snowfall,lightColors:t.length>0?t:[...B],zIndex:r,seed:se(e.seed??rs),useDataAttributes:e.useDataAttributes!==!1,root:e.root,raw:e}}function De(e){return e.trim().replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().replace(/[\s_]+/g,"-")}function as(e){if(!e)return[];let t=new Set,r=[];for(let o of e.split(/[\s,]+/)){let s=De(o);s&&!t.has(s)&&(t.add(s),r.push(s))}return r}function Ye(e,t){if(!t)return[];let r=new Set,o=[],s=n=>{n&&!r.has(n)&&(r.add(n),o.push(n))};if(typeof t=="string"){let n=t.trim();return n?(e.querySelectorAll(n).forEach(s),o):[]}if(typeof Element<"u"&&t instanceof Element)return s(t),o;if(Array.isArray(t)){for(let n of t)if(typeof n=="string"){let a=n.trim();a&&e.querySelectorAll(a).forEach(s)}else s(n);return o}if("length"in t)for(let n=0;n<t.length;n++)s(t[n]);return o}function Fe(e,t){let r=De(t),o=[];return e.querySelectorAll("[data-seasons]").forEach(n=>{as(n.getAttribute("data-seasons")).includes(r)&&o.push(n)}),o}function P(...e){let t=new Set,r=[];for(let o of e)for(let s of o)t.has(s)||(t.add(s),r.push(s));return r}function i(e,t,r={}){let o=e.createElementNS(ns,t);for(let[s,n]of Object.entries(r))o.setAttribute(s,String(n));return o}function F(e,t=0){if(!e)return t;let r=parseFloat(e);return Number.isFinite(r)&&r>=0?r:t}function $(e,t,r){return Math.min(r,Math.max(t,e))}var Ge={winter:{label:"WINTER",glowA:"#7dd3fc",glowB:"#e0f2fe",ribbonBg:"linear-gradient(135deg, #0284c7, #38bdf8)",ribbonText:"#f0f9ff",trailColors:["#ffffff","#bae6fd","#7dd3fc","#e0f2fe"],trailShape:"diamond"},spring:{label:"SPRING",glowA:"#f472b6",glowB:"#86efac",ribbonBg:"linear-gradient(135deg, #db2777, #f472b6)",ribbonText:"#fdf2f8",trailColors:["#fbcfe8","#f9a8d4","#f472b6","#fef08a"],trailShape:"circle"},summer:{label:"SUMMER",glowA:"#facc15",glowB:"#2dd4bf",ribbonBg:"linear-gradient(135deg, #ea580c, #facc15)",ribbonText:"#0f172a",trailColors:["#fde047","#fb923c","#2dd4bf","#fb7185"],trailShape:"circle"},autumn:{label:"AUTUMN",glowA:"#f97316",glowB:"#f59e0b",ribbonBg:"linear-gradient(135deg, #b91c1c, #ea580c)",ribbonText:"#fff7ed",trailColors:["#dc2626","#ea580c","#f59e0b","#fde68a"],trailShape:"square"},halloween:{label:"SPOOKY",glowA:"#a855f7",glowB:"#f97316",ribbonBg:"linear-gradient(135deg, #6b21a8, #ea580c)",ribbonText:"#faf5ff",trailColors:["#f97316","#a855f7","#84cc16","#fde047"],trailShape:"diamond"},christmas:{label:"FESTIVE",glowA:"#ef4444",glowB:"#facc15",ribbonBg:"linear-gradient(135deg, #b91c1c, #15803d)",ribbonText:"#fef9c3",trailColors:["#ef4444","#facc15","#22c55e","#ffffff"],trailShape:"diamond"},rainy:{label:"RAINY",glowA:"#38bdf8",glowB:"#5eead4",ribbonBg:"linear-gradient(135deg, #0369a1, #0f766e)",ribbonText:"#e0f2fe",trailColors:["#7dd3fc","#38bdf8","#5eead4","#e2e8f0"],trailShape:"drop"}};function xe(e){return Ge[e]??Ge.winter}var os=`
.sns-border-glow,
.sns-ribbon,
.sns-cursor-trail {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-border-glow {
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  border: 1.5px solid transparent;
  background: linear-gradient(
      125deg,
      var(--sns-glow-a, #7dd3fc),
      transparent 40%,
      transparent 60%,
      var(--sns-glow-b, #e0f2fe)
    )
    border-box;
  -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0.72;
  animation: sns-extra-glow 3.4s ease-in-out infinite;
}

.sns-still .sns-border-glow {
  animation: none !important;
  opacity: 0.55;
}

@keyframes sns-extra-glow {
  0%, 100% { opacity: 0.42; }
  50% { opacity: 0.95; }
}

.sns-ribbon-wrap {
  position: absolute;
  top: 0;
  right: 0;
  width: 78px;
  height: 78px;
  overflow: hidden;
  border-top-right-radius: inherit;
  pointer-events: none !important;
}

.sns-ribbon {
  position: absolute;
  top: 14px;
  right: -24px;
  width: 98px;
  padding: 3px 0;
  text-align: center;
  font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.12em;
  line-height: 1.25;
  text-transform: uppercase;
  transform: rotate(45deg);
  box-shadow: 0 2px 6px rgba(2, 6, 23, 0.35);
}

.sns-cursor-trail {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-cursor-trail-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .sns-border-glow {
    animation: none !important;
  }
}
`.trim();function is(e,t,r,o){let s=xe(r),n=e.ensurePositioned(t),a=e.doc.createElement("div");return a.className=e.reducedMotion?"sns-border-glow sns-still":"sns-border-glow",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o),a.style.setProperty("--sns-glow-a",s.glowA),a.style.setProperty("--sns-glow-b",s.glowB),t.appendChild(a),()=>{a.remove(),n()}}function ls(e,t,r,o,s){let n=xe(r),a=e.ensurePositioned(t),p=e.doc.createElement("div");p.className="sns-ribbon-wrap",p.setAttribute("aria-hidden","true"),p.style.zIndex=String(o+2);let u=e.doc.createElement("span");return u.className="sns-ribbon",u.setAttribute("aria-hidden","true"),u.textContent=s||n.label,u.style.background=n.ribbonBg,u.style.color=n.ribbonText,p.appendChild(u),t.appendChild(p),()=>{p.remove(),a()}}function ds(e,t,r){if(e.reducedMotion)return()=>{};let o=xe(t),s=e.doc.createElement("div");s.className="sns-cursor-trail",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(60,r+25));let n=e.doc.createElement("canvas");n.className="sns-cursor-trail-canvas",n.setAttribute("aria-hidden","true"),s.appendChild(n),e.doc.body.appendChild(s);let a=n.getContext("2d");if(!a)return s.remove(),()=>{};let p=0,u=0,c=[],x=0,w=0,b=0,l=!1,C=()=>{let d=Math.min(e.win.devicePixelRatio||1,2);p=e.win.innerWidth||1024,u=e.win.innerHeight||768,n.width=Math.round(p*d),n.height=Math.round(u*d),a.setTransform(d,0,0,d,0,0)},m=d=>{let g=performance.now();if(g-w<24)return;w=g;let f=c.length>90?1:2;for(let y=0;y<f;y++){let v=o.trailColors[Math.floor(Math.random()*o.trailColors.length)];c.push({x:d.clientX+(Math.random()-.5)*10,y:d.clientY+(Math.random()-.5)*10,vx:(Math.random()-.5)*34,vy:o.trailShape==="drop"?28+Math.random()*24:-12+Math.random()*32,size:2.8+Math.random()*3.4,life:0,maxLife:.45+Math.random()*.45,color:v,rot:Math.random()*Math.PI*2,vRot:(Math.random()-.5)*5})}c.length>140&&(c=c.slice(c.length-140))};C(),e.win.addEventListener("resize",C,{passive:!0}),e.win.addEventListener("pointermove",m,{passive:!0});let h=d=>{if(l)return;b===0&&(b=d);let g=Math.min(.05,(d-b)/1e3);b=d,a.clearRect(0,0,p,u);for(let f=c.length-1;f>=0;f--){let y=c[f];if(y.life+=g,y.life>=y.maxLife){c.splice(f,1);continue}y.x+=y.vx*g,y.y+=y.vy*g,y.rot+=y.vRot*g;let v=1-y.life/y.maxLife,M=y.size*(.5+.5*v);a.save(),a.globalAlpha=Math.max(0,v),a.fillStyle=y.color,a.translate(y.x,y.y),a.rotate(y.rot),o.trailShape==="circle"?(a.beginPath(),a.arc(0,0,M*.6,0,Math.PI*2),a.fill()):o.trailShape==="diamond"?(a.beginPath(),a.moveTo(0,-M),a.lineTo(M*.7,0),a.lineTo(0,M),a.lineTo(-M*.7,0),a.closePath(),a.fill()):o.trailShape==="drop"?a.fillRect(-1,-M,2,M*2):a.fillRect(-M*.6,-M*.6,M*1.2,M*1.2),a.restore()}x=e.win.requestAnimationFrame(h)};return x=e.win.requestAnimationFrame(h),()=>{l=!0,e.win.cancelAnimationFrame(x),e.win.removeEventListener("resize",C),e.win.removeEventListener("pointermove",m),s.remove()}}function He(e,t){let r=[],o=P(e.resolveTargets(t.targets.borderGlow??t.targets["border-glow"]),e.getDataAttributeTargets("border-glow")),s=P(e.resolveTargets(t.targets.ribbon),e.getDataAttributeTargets("ribbon")),n=!!t.raw.cursorTrail;(o.length>0||s.length>0||n)&&r.push(e.injectStyles(os)),o.forEach(p=>{r.push(is(e,p,t.season,t.zIndex))});let a=typeof t.raw.ribbonText=="string"&&t.raw.ribbonText.trim()?t.raw.ribbonText.trim():void 0;return s.forEach(p=>{r.push(ls(e,p,t.season,t.zIndex,a))}),n&&r.push(ds(e,t.season,t.zIndex)),()=>{for(let p=r.length-1;p>=0;p--)r[p]()}}var Ne="data-seasons-style",oe=new WeakMap;function Oe(){return typeof window<"u"&&typeof document<"u"}function Be(e){if(typeof e.matchMedia!="function")return!1;try{return e.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function We(e,t){let r=oe.get(e);if(!r||!r.el.isConnected){let a=e.querySelector(`style[${Ne}]`)??e.createElement("style");a.setAttribute(Ne,"true"),a.isConnected||(e.head??e.documentElement).appendChild(a),r={el:a,refCount:0,cssSet:new Set},oe.set(e,r)}let o=!r.cssSet.has(t);o&&(r.cssSet.add(t),r.el.textContent=Array.from(r.cssSet).join(`
`)),r.refCount+=1;let s=!1;return()=>{if(s)return;s=!0;let n=oe.get(e);n&&(n.refCount-=1,o&&n.refCount<=0&&n.cssSet.delete(t),n.refCount<=0?(n.el.remove(),oe.delete(e)):o&&(n.el.textContent=Array.from(n.cssSet).join(`
`)))}}function _e(e,t){let r=t;if(!r.style)return()=>{};let o=e.getComputedStyle(t);if(o.position&&o.position!=="static")return()=>{};let s=r.style.getPropertyValue("position"),n=r.style.getPropertyPriority("position");r.style.setProperty("position","relative");let a=!1;return()=>{a||(a=!0,s?r.style.setProperty("position",s,n):r.style.removeProperty("position"))}}function Ve(){let e=[],t=!1;return{add(r){if(t){r();return}e.push(r)},flush(){if(!t){t=!0;for(let r=e.length-1;r>=0;r--)try{e[r]()}catch{}e.length=0}}}}function ie(e){return e.getBoundingClientRect()}function Ue(e,t,r){let o=!0,s=-1,n=-1,a=c=>{if(!o)return;let x=Math.round(c.width*100)/100,w=Math.round(c.height*100)/100;x===s&&w===n||(s=x,n=w,r(c))},p=e.ResizeObserver;if(typeof p=="function"){let c=new p(x=>{for(let w of x)if(w.target===t){let b=ie(t);a(b.width>0||b.height>0?b:w.contentRect)}});return c.observe(t),a(ie(t)),()=>{o=!1,c.disconnect()}}let u=()=>a(ie(t));return e.addEventListener("resize",u,{passive:!0}),a(ie(t)),()=>{o=!1,e.removeEventListener("resize",u)}}var Ce=new Map;function N(e){if(!e||typeof e.name!="string"||!e.name.trim())throw new Error("[seasons] Season plugin must have a non-empty string `name`.");if(typeof e.mount!="function")throw new Error(`[seasons] Season "${e.name}" must implement a \`mount\` function.`);Ce.set(e.name.trim().toLowerCase(),e)}function le(e){return Ce.get(e.trim().toLowerCase())}function de(){return Array.from(Ce.keys())}function hs(e){return{season:e,active:!1,stop(){}}}function Qe(e={}){let t=Ie(e);if(!Oe())return hs(t.season);let r=le(t.season);if(!r)throw new Error(`[seasons] Unknown season "${t.season}". Registered seasons: ${de().join(", ")||"(none)"}`);let o=document,s=window,n=t.root??o,a=Ve(),p=!0,u={doc:o,win:s,root:n,reducedMotion:Be(s),injectStyles(c){let x=We(o,c);return a.add(x),x},addCleanup(c){a.add(c)},resolveTargets(c){return Ye(n,c)},getDataAttributeTargets(c){return t.useDataAttributes?Fe(n,c):[]},ensurePositioned(c){let x=_e(s,c);return a.add(x),x},observeResize(c,x){let w=Ue(s,c,x);return a.add(w),w},createRng(c){return Te(c===void 0?t.seed:ze(t.seed,c))}};try{let c=r.mount(u,t);typeof c=="function"&&a.add(c),a.add(He(u,t))}catch(c){throw a.flush(),p=!1,c}return{season:r.name,get active(){return p},stop(){p&&(p=!1,a.flush())}}}var ve={start:Qe,registerSeason:N,getSeason:le,listSeasons:de};function Xe(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-aut-amber sns-still":"sns-aut-amber",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-aut-amber-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}function Me(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function qe(e,t,r){let o=i(e,"svg",{class:`sns-aut-edge-bough sns-aut-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 100 80",width:"100",height:"80",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(100 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-aut-sway"});return Me(e,n,[[0,0,14,6,"#451a03"],[12,4,14,4,"#451a03"],[24,6,16,4,"#78350f"],[38,8,14,4,"#78350f"],[50,10,12,4,"#92400e"],[12,8,4,14,"#451a03"],[14,20,4,12,"#78350f"]]),Me(e,n,[[0,6,26,10,"#991b1b"],[2,14,22,6,"#b91c1c"],[6,18,14,6,"#dc2626"],[10,8,10,4,"#ef4444"],[20,2,24,12,"#c2410c"],[24,10,24,8,"#ea580c"],[28,16,18,6,"#f97316"],[32,6,10,4,"#fb923c"],[42,4,22,10,"#d97706"],[48,10,22,8,"#f59e0b"],[56,14,18,6,"#fbbf24"],[66,16,12,4,"#fde68a"],[74,18,6,4,"#f97316"],[2,22,20,10,"#b91c1c"],[4,28,18,8,"#ea580c"],[8,34,12,8,"#f59e0b"],[10,40,8,6,"#fbbf24"],[12,44,4,4,"#dc2626"],[20,6,4,4,"#65a30d"],[40,12,4,4,"#65a30d"]]),Me(e,n,[[28,22,8,4,"#451a03"],[29,26,6,6,"#92400e"],[30,26,2,4,"#d97706"],[31,32,2,2,"#78350f"],[52,20,8,4,"#451a03"],[53,24,6,6,"#78350f"],[54,24,2,4,"#b45309"],[55,30,2,2,"#451a03"]]),s.appendChild(n),o.appendChild(s),o}function Ke(e,t,r){let o=t===e.doc.body||t===e.doc.documentElement,s=o?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=o?"sns-aut-edge-nature sns-aut-edge-nature-fixed":"sns-aut-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(qe(e.doc,"left",e.reducedMotion)),n.appendChild(qe(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}var Ze=[{main:"#dc2626",shade:"#991b1b",hi:"#ef4444"},{main:"#ea580c",shade:"#c2410c",hi:"#fb923c"},{main:"#f97316",shade:"#ea580c",hi:"#fbbf24"},{main:"#f59e0b",shade:"#d97706",hi:"#fde68a"},{main:"#b91c1c",shade:"#7f1d1d",hi:"#f97316"}];function je(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-aut-falling-leaves",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let o=e.doc.createElement("canvas");o.className="sns-aut-falling-leaves-canvas",o.setAttribute("aria-hidden","true"),r.appendChild(o),e.doc.body.appendChild(r);let s=o.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("aut-falling-leaves"),a=0,p=0,u=[],c=0,x=0,w=!1,b=h=>{let d=2+Math.floor(n()*3),g=Ze[Math.floor(n()*Ze.length)];return{x:n()*a,y:h?-16-n()*32:n()*p,size:d,speedY:28+n()*34+(d-2)*8,drift:18+n()*24,phase:n()*Math.PI*2,rotation:n()*Math.PI*2,rotSpeed:(n()<.5?-1:1)*(.6+n()*1.1),alpha:.72+n()*.25,palette:g,shape:n()<.55?"maple":"oval"}},l=()=>{let h=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,p=e.win.innerHeight||768,o.width=Math.round(a*h),o.height=Math.round(p*h),s.setTransform(h,0,0,h,0,0);let d=Math.max(24,Math.min(70,Math.round(a*p/22e3)));if(u.length<d)for(;u.length<d;)u.push(b(!1));else u.length>d&&(u=u.slice(0,d))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=h=>{let d=h.size;s.save(),s.translate(h.x,h.y),s.rotate(h.rotation),s.globalAlpha=h.alpha;let g=.55+.45*Math.abs(Math.cos(h.phase*1.3));s.scale(g,1),h.shape==="maple"?(s.fillStyle=h.palette.main,s.fillRect(-d*1.5,-d*.5,d*3,d),s.fillRect(-d*.5,-d*1.5,d,d*3),s.fillStyle=h.palette.hi,s.fillRect(-d*.5,-d*1.5,d,d*.7),s.fillStyle=h.palette.shade,s.fillRect(-d*.5,d*.8,d*.6,d*.8)):(s.fillStyle=h.palette.main,s.fillRect(-d,-d,d*2,d*2),s.fillStyle=h.palette.hi,s.fillRect(-d,-d,d,d),s.fillStyle=h.palette.shade,s.fillRect(0,d,d*.6,d*.8)),s.restore()},m=h=>{if(w)return;x===0&&(x=h);let d=Math.min(.05,(h-x)/1e3);x=h;let g=Math.sin(h*38e-5)*22+Math.sin(h*9e-4)*8;s.clearRect(0,0,a,p);for(let f=0;f<u.length;f++){let y=u[f];if(y.y+=y.speedY*d,y.phase+=d*1.3,y.rotation+=y.rotSpeed*d,y.x+=(Math.sin(y.phase)*y.drift+g*.55)*d,y.y>p+20){u[f]=b(!0);continue}y.x<-20?y.x=a+20:y.x>a+20&&(y.x=-20),C(y)}c=e.win.requestAnimationFrame(m)};return c=e.win.requestAnimationFrame(m),()=>{w=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}var he=["#b91c1c","#dc2626","#c2410c","#ea580c","#f97316","#d97706","#f59e0b"],pe=["#ef4444","#fb923c","#fbbf24","#fde68a"],ue=["#78350f","#991b1b","#92400e","#451a03"];function ps(e,t,r,o){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,o/2)),a=$(F(s.borderTopLeftRadius,0),0,n),p=$(F(s.borderTopRightRadius,0),0,n);return[a,p]}function us(e,t,r,o){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-o&&o>0){let s=e-(t-o);return o-Math.sqrt(Math.max(0,o*o-s*s))}return 0}function fs(e,t,r,o,s){let a=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),u=a<=p+16,c=Math.min(u?p*.28:Math.max(r,o)*.72,10),x=u?a*.12:r>2?Math.max(0,r*.16):0,w=u?a*.12:o>2?Math.max(0,o*.16):0,b=Math.floor(x/2)*2,l=Math.ceil((a-w)/2)*2,C=Math.max(8,l-b),m=Math.max(4,Math.floor(C/2)),h=u||p<=48?4:5,d=u?.5:Math.max(1.5,Math.round(C/80)+.5),g=u?0:s()*Math.PI*2,f=s()*Math.PI*2,y=[];for(let T=0;T<m;T++){let z=(T+.5)/m,I=Math.pow(Math.sin(z*Math.PI),.4);if(u)y.push($(Math.round(I*h),1,h));else{let Y=.5+.5*Math.sin(z*Math.PI*2*d+g),G=.5+.5*Math.sin(z*Math.PI*2*(d*.65)+f),H=.32+.46*Y+.22*G;y.push($(Math.round(H*h*(.48+.52*I)),1,h))}}let v=[...y];for(let T=1;T<m;T++)v[T]>v[T-1]+1&&(v[T]=v[T-1]+1);for(let T=m-2;T>=0;T--)v[T]>v[T+1]+1&&(v[T]=v[T+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let M=[],E=0,k=2,A=he[Math.floor(s()*he.length)],L=ue[Math.floor(s()*ue.length)],S=0;for(let T=0;T<m;T++){S<=0&&(A=he[Math.floor(s()*he.length)],L=ue[Math.floor(s()*ue.length)],S=2+Math.floor(s()*3)),S--;let z=b+T*2,I=z+2/2,Y=us($(I,0,a),a,r,o),G=Math.round(Math.min(Y,c)/2)*2,H=G-v[T]*2,ne=G+2;H<E&&(E=H),ne>k&&(k=ne),M.push({x:z,topY:H,bottomY:ne,color:A,shade:L})}let R=Math.ceil(Math.abs(E))+4,D=Math.ceil(k+R+2);return{cols:M,px:2,overhangTop:R,viewHeight:D}}function Je(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-leaf-cap sns-still":"sns-aut-leaf-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-aut-leaf-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g");a.appendChild(p),a.appendChild(u),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0,C=w.height||b.offsetHeight||0;if(l<20||C<14)return;let[m,h]=ps(e.win,t,l,C),d=e.createRng(`aut-leaf-cap:${o}`),{cols:g,px:f,overhangTop:y,viewHeight:v}=fs(l,C,m,h,d);for(a.setAttribute("viewBox",`0 ${-y} ${l} ${v}`),a.style.left="0px",a.style.top=`${-y}px`,a.style.width=`${l}px`,a.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let E=0;E<g.length;E++){let k=g[E];if(p.appendChild(i(e.doc,"rect",{x:k.x,y:k.topY,width:f,height:k.bottomY-k.topY,fill:k.color})),u.appendChild(i(e.doc,"rect",{x:k.x,y:k.bottomY-f,width:f,height:f,fill:k.shade})),E%3===0||d()<.28){let A=pe[Math.floor(d()*pe.length)];u.appendChild(i(e.doc,"rect",{x:k.x,y:k.topY,width:f,height:f,fill:A}))}}let M=$(Math.floor(l/68),1,6);for(let E=0;E<M;E++){let k=Math.floor((E+.5)/M*g.length),A=g[$(k,1,g.length-2)];if(!A)continue;let L=pe[E%pe.length];u.appendChild(i(e.doc,"rect",{x:A.x-f,y:A.topY-f,width:f,height:f,fill:L})),u.appendChild(i(e.doc,"rect",{x:A.x+f,y:A.topY-f,width:f,height:f,fill:A.color})),E%2===0&&u.appendChild(i(e.doc,"rect",{x:A.x,y:A.topY-f*2,width:f,height:f,fill:"#78350f"}))}if(!e.reducedMotion&&l>=110){let E=Math.min(2,Math.max(1,Math.floor(l/220)));for(let k=0;k<E;k++){let A=g[Math.floor((.2+d()*.6)*g.length)];if(!A)continue;let L=i(e.doc,"g",{class:"sns-aut-leaf-drip"});L.style.setProperty("--sns-dur",`${(3.4+d()*2.2).toFixed(2)}s`),L.style.setProperty("--sns-delay",`${(-d()*4.5).toFixed(2)}s`);let S=k%2===0?"#f97316":"#fbbf24";L.appendChild(i(e.doc,"rect",{x:A.x,y:A.bottomY,width:4,height:2,fill:S})),L.appendChild(i(e.doc,"rect",{x:A.x+2,y:A.bottomY+2,width:2,height:2,fill:"#c2410c"})),u.appendChild(L)}}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}var et=["#dc2626","#ea580c","#f97316","#f59e0b","#d97706","#b91c1c"];function cs(e,t){let r=Math.max(40,Math.round(e)),o=Math.min(16,Math.round(r*.06)),s=Math.max(24,r-o*2),n=$(Math.round(s/26),3,28),a=s/n,p=[],u=18;for(let c=0;c<n;c++){if(t()<.14)continue;let w=t()>.55?16+Math.round(t()*14):8+Math.round(t()*10);u=Math.max(u,w);let b=t(),l=b<.5?"leaf":b<.8?"berry":"double";p.push({x:Math.round(o+c*a+a*(.2+t()*.6)),length:w,kind:l,color:et[Math.floor(t()*et.length)],duration:3.4+t()*2.2,delay:-(t()*4)})}return{width:r,height:u+10,items:p}}function tt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-garland sns-still":"sns-aut-garland",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-aut-garland-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||0;if(w<40)return;let b=e.createRng(`aut-garland:${o}`),l=cs(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=Math.min(14,l.width*.05);a.appendChild(i(e.doc,"rect",{x:C,y:0,width:l.width-C*2,height:2,fill:"#78350f"}));for(let m of l.items){let h=i(e.doc,"g",{class:"sns-aut-garland-sway"});h.style.setProperty("--sns-dur",`${m.duration.toFixed(2)}s`),h.style.setProperty("--sns-delay",`${m.delay.toFixed(2)}s`),h.appendChild(i(e.doc,"rect",{x:m.x,y:0,width:2,height:m.length,fill:"#92400e"})),m.kind==="berry"?(h.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:4,height:4,fill:"#b91c1c"})),h.appendChild(i(e.doc,"rect",{x:m.x+1,y:m.length+2,width:4,height:4,fill:"#dc2626"})),h.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:2,height:2,fill:"#fca5a5"}))):m.kind==="double"?(h.appendChild(i(e.doc,"rect",{x:m.x-4,y:Math.max(4,Math.floor(m.length*.5)),width:4,height:4,fill:"#fbbf24"})),h.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:6,height:4,fill:m.color})),h.appendChild(i(e.doc,"rect",{x:m.x,y:m.length+4,width:2,height:2,fill:"#78350f"}))):(h.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:6,height:4,fill:m.color})),h.appendChild(i(e.doc,"rect",{x:m.x,y:m.length-2,width:2,height:2,fill:"#fbbf24"})),h.appendChild(i(e.doc,"rect",{x:m.x,y:m.length+4,width:2,height:2,fill:"#991b1b"}))),a.appendChild(h)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var Se=["#f59e0b","#ea580c","#fde68a","#dc2626"],nt=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function ms(e){return e.length!==nt.length?!1:e.every((t,r)=>t.trim().toLowerCase()===nt[r])}function gs(e,t=.48){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#451a03";let o=parseInt(r[1],16),s=Math.max(0,Math.round((o>>16&255)*t)),n=Math.max(0,Math.round((o>>8&255)*t)),a=Math.max(0,Math.round((o&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function bs(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),a=Math.max(40,s-n*2),p=Math.max(1,Math.round(a/120)),u=a/p,c=4,x=[];for(let h=n;h<s-n;h+=2){let d=(h-n)%u/u,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2;x.push({x:h,y:f})}let w=ms(t)||t.length===0?Se:t,b=$(s<360?34:40,30,46),l=Math.max(3,Math.floor(a/b)),C=a/l,m=[];for(let h=0;h<l;h++){let d=Math.round((n+C*(h+.5))/2)*2,g=(d-n)%u/u,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,y=w[h%w.length];m.push({x:d,y:f,color:y,outline:gs(y,.45),duration:2+r()*1.6,delay:-(r()*3.5)})}return{width:s,height:26,wirePixels:x,bulbs:m}}function st(e,t,r,o,s){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-aut-lights sns-still":"sns-aut-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o);let p=i(e.doc,"svg",{class:"sns-aut-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(u),p.appendChild(c),a.appendChild(p),t.appendChild(a);let x=b=>{let l=t,C=b.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`aut-lights:${s}`),h=bs(C,r,m);for(p.setAttribute("viewBox",`0 0 ${h.width} ${h.height}`),p.style.width=`${h.width}px`,p.style.height=`${h.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d of h.wirePixels)u.appendChild(i(e.doc,"rect",{x:d.x,y:d.y,width:2,height:2,fill:"#451a03"}));h.bulbs.forEach((d,g)=>{g%3===1&&u.appendChild(i(e.doc,"rect",{x:d.x+6,y:d.y+2,width:4,height:2,fill:"#65a30d"}));let f=i(e.doc,"g",{class:"sns-aut-bulb-group",transform:`translate(${d.x} ${d.y})`});f.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),f.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),f.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:4,fill:"#78350f"})),f.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#451a03"})),f.appendChild(i(e.doc,"rect",{class:"sns-aut-bulb-glow",x:-7,y:4,width:14,height:14,rx:7,fill:d.color,opacity:"0.32"})),f.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:8,fill:d.outline})),f.appendChild(i(e.doc,"rect",{x:-6,y:8,width:12,height:4,fill:d.outline})),f.appendChild(i(e.doc,"rect",{x:-2,y:14,width:4,height:2,fill:d.outline}));let y=i(e.doc,"g",{class:"sns-aut-bulb"});y.appendChild(i(e.doc,"rect",{x:-2,y:6,width:4,height:8,fill:d.color})),y.appendChild(i(e.doc,"rect",{x:-4,y:8,width:8,height:4,fill:d.color})),y.appendChild(i(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"#fef3c7"})),y.appendChild(i(e.doc,"rect",{x:0,y:10,width:2,height:2,fill:"rgba(255,255,255,0.75)"})),f.appendChild(y),c.appendChild(f)})},w=e.observeResize(t,x);return()=>{w(),a.remove(),n()}}function rt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-aut-pumpkin",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-aut-pumpkin-svg",viewBox:"0 0 36 30",width:"26",height:"22",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"path",{d:"M 18 9 C 22 4, 29 4, 28 9 C 27 11, 24 11, 25 8.5",fill:"none",stroke:"#65a30d","stroke-width":"1.6","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 16 10 L 17.5 3.5 C 18 2.5, 20.5 2.5, 20.5 4 L 20 10 Z",fill:"#78350f"})),n.appendChild(i(e.doc,"path",{d:"M 17 9 L 18 4",stroke:"#92400e","stroke-width":"1.1","stroke-linecap":"round"})),n.appendChild(i(e.doc,"ellipse",{cx:"11.5",cy:"18.5",rx:"7.5",ry:"8.5",fill:"#ea580c"})),n.appendChild(i(e.doc,"ellipse",{cx:"24.5",cy:"18.5",rx:"7.5",ry:"8.5",fill:"#c2410c"})),n.appendChild(i(e.doc,"ellipse",{cx:"18",cy:"18.5",rx:"6.5",ry:"9.2",fill:"#f97316"})),n.appendChild(i(e.doc,"ellipse",{cx:"15.5",cy:"15",rx:"2.2",ry:"4",fill:"#fbbf24",opacity:"0.55"})),n.appendChild(i(e.doc,"ellipse",{cx:"9",cy:"16",rx:"1.6",ry:"3.2",fill:"#fb923c",opacity:"0.65"})),n.appendChild(i(e.doc,"path",{d:"M 16 10 C 12 7, 9 9, 10 12 C 12.5 12, 15 11.5, 16 10 Z",fill:"#65a30d"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}var at=["#b91c1c","#dc2626","#ea580c","#f97316","#d97706","#f59e0b","#fbbf24"],fe=[{deep:"#7f1d1d",dark:"#991b1b",mid:"#dc2626",light:"#ef4444"},{deep:"#7c2d12",dark:"#c2410c",mid:"#ea580c",light:"#fb923c"},{deep:"#78350f",dark:"#b45309",mid:"#f59e0b",light:"#fbbf24"},{deep:"#7c2d12",dark:"#b91c1c",mid:"#f97316",light:"#fde68a"}];function ys(e,t){let r=Math.max(320,Math.round(e)),o=20,s=92,n=s-o,a=8,p=Math.ceil(r/a)+1,u=[],c=2;for(let d=0;d<p;d++){let g=t();g<.25?c=Math.max(0,c-1):g>.72&&(c=Math.min(4,c+1)),u.push({x:d*a,w:a,h:c*2})}let x=$(Math.floor(r/22),14,72),w=[];for(let d=0;d<x;d++)w.push({x:Math.round(t()*r),y:n+2+Math.floor(t()*6)*2,color:at[Math.floor(t()*at.length)]});let b=$(Math.floor(r/74),5,22),l=r/b,C=[],m=!1,h=!1;for(let d=0;d<b;d++){let g=l*d+l*(.24+t()*.52),y=Math.abs(g/r-.5)*2>.76,v;if(!m&&d===Math.floor(b*.5))v="lantern",m=!0;else if(!h&&d===Math.floor(b*.35))v="hayBale",h=!0;else{let E=t();E<.26?v="mapleTree":E<.42?v="oakTree":E<.56?v="fence":E<.74?v="pumpkin":E<.86?v="mushroom":v="hayBale"}let M=v==="mapleTree"||v==="oakTree"?.92+t()*.24:v==="lantern"?1:.9+t()*.2;C.push({kind:v,x:Math.round(g),scale:Number(M.toFixed(2)),variant:Math.floor(t()*4),far:y})}return{width:r,height:s,groundY:n,groundSteps:u,scatteredLeaves:w,props:C}}function O(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function ws(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=fe[s%fe.length];return O(e,a,[[-14,-2,28,2,"rgba(69, 26, 3, 0.22)"],[-6,-4,12,4,"#451a03"],[-4,-18,8,16,"#78350f"],[-2,-18,2,14,"#92400e"],[2,-14,2,12,"#451a03"],[-18,-28,36,10,p.deep],[-22,-36,44,10,p.dark],[-18,-44,36,10,p.mid],[-12,-52,24,8,p.mid],[-6,-56,12,4,p.light],[-18,-38,8,4,p.light],[8,-40,8,4,p.light],[-10,-48,8,4,p.light],[-14,-28,6,4,p.mid],[10,-30,8,4,p.mid],[0,-36,6,4,p.light]]),a}function xs(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=fe[(s+2)%fe.length];return O(e,a,[[-12,-2,24,2,"rgba(69, 26, 3, 0.2)"],[-5,-14,10,14,"#451a03"],[-3,-14,4,12,"#78350f"],[-20,-24,40,10,p.deep],[-22,-32,44,8,p.dark],[-18,-40,36,8,p.mid],[-10,-44,20,4,p.light],[-16,-32,6,4,p.light],[6,-34,8,4,p.light],[-4,-26,6,4,p.mid]]),a}function Cs(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return O(e,n,[[-18,-2,36,2,"rgba(69, 26, 3, 0.16)"],[-16,-18,4,18,"#78350f"],[-16,-18,2,16,"#92400e"],[0,-18,4,18,"#78350f"],[0,-18,2,16,"#92400e"],[14,-18,4,18,"#78350f"],[14,-18,2,16,"#92400e"],[-18,-14,38,3,"#92400e"],[-18,-14,38,1,"#b45309"],[-18,-8,38,3,"#78350f"],[-10,-16,4,2,"#ea580c"],[8,-16,4,2,"#f59e0b"]]),n}function vs(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=s%2===0?"#ea580c":"#f97316",u=s%2===0?"#c2410c":"#ea580c";return O(e,a,[[-10,-2,20,2,"rgba(69, 26, 3, 0.2)"],[-8,-12,16,10,p],[-10,-10,20,6,p],[-4,-12,2,10,u],[2,-12,2,10,u],[-6,-10,2,4,"#fb923c"],[-2,-10,2,4,"#fbbf24"],[-2,-16,4,4,"#65a30d"],[2,-16,2,2,"#451a03"]]),s===1&&O(e,a,[[8,-6,8,6,"#f59e0b"],[10,-8,2,2,"#65a30d"],[12,-5,2,2,"#fde68a"]]),a}function Ms(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return O(e,n,[[-14,-2,28,2,"rgba(69, 26, 3, 0.2)"],[-12,-14,24,14,"#d97706"],[-12,-14,24,4,"#f59e0b"],[-10,-12,8,2,"#fde68a"],[2,-8,8,2,"#fbbf24"],[-8,-6,6,2,"#fbbf24"],[-6,-14,2,14,"#78350f"],[4,-14,2,14,"#78350f"]]),n}function Ss(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});O(e,n,[[-6,-2,12,2,"rgba(69, 26, 3, 0.22)"],[-2,-38,4,38,"#451a03"],[0,-38,2,36,"#78350f"],[-2,-38,14,4,"#451a03"],[10,-34,2,4,"#78350f"]]);let a=i(e,"circle",{class:"sns-aut-lantern-glow",cx:"11",cy:"-25",r:"12",fill:"#f59e0b",opacity:"0.24"});return n.appendChild(a),O(e,n,[[7,-30,8,2,"#451a03"],[7,-28,8,8,"#f59e0b"],[9,-26,4,4,"#fde68a"],[7,-20,8,2,"#451a03"],[7,-28,1,8,"#451a03"],[14,-28,1,8,"#451a03"]]),n}function Es(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return O(e,n,[[-2,-6,4,6,"#fde68a"],[-6,-10,12,4,"#dc2626"],[-4,-12,8,2,"#b91c1c"],[-4,-10,2,2,"#fef3c7"],[2,-9,2,2,"#fef3c7"],[7,-4,2,4,"#fde68a"],[5,-7,6,3,"#ea580c"],[7,-6,1,1,"#fef3c7"]]),n}function ot(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-scene sns-aut-scene-overlay sns-still":"sns-aut-scene sns-aut-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-aut-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||800;if(w<80)return;let b=e.createRng(`aut-scene:${o}`),l=ys(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=i(e.doc,"g");for(let h of l.props)h.kind==="mapleTree"?C.appendChild(ws(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="oakTree"?C.appendChild(xs(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="fence"?C.appendChild(Cs(e.doc,h.x,l.groundY+2,h.scale,h.far)):h.kind==="pumpkin"?C.appendChild(vs(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="hayBale"?C.appendChild(Ms(e.doc,h.x,l.groundY+2,h.scale,h.far)):h.kind==="lantern"?C.appendChild(Ss(e.doc,h.x,l.groundY+2,h.scale,h.far)):C.appendChild(Es(e.doc,h.x,l.groundY+2,h.scale,h.far));a.appendChild(C);let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#78350f"}));for(let h of l.groundSteps)h.h>0&&(m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h,width:h.w,height:h.h+2,fill:"#92400e"})),m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h,width:h.w,height:2,fill:"#b45309"})));for(let h of l.scatteredLeaves)m.appendChild(i(e.doc,"rect",{x:h.x,y:h.y,width:4,height:2,fill:h.color}));m.appendChild(i(e.doc,"rect",{x:0,y:l.height-4,width:l.width,height:4,fill:"#451a03"})),a.appendChild(m)},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var it=["#fde68a","#fbbf24","#f59e0b","#fb923c"];function lt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-sparkles sns-still":"sns-aut-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let a=i(e.doc,"svg",{class:"sns-aut-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||0,b=c.height||x.offsetHeight||0;if(w<40||b<24)return;let l=e.createRng(`aut-sparkles:${o}`),C=$(Math.round(w*b/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${w} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let m=0;m<C;m++){let h=l(),d,g;h<.35?(d=18+l()*(w-36),g=10+l()*Math.min(48,b*.25)):h<.68?(d=14+l()*Math.min(90,w*.16),g=18+l()*(b-36)):(d=w-14-l()*Math.min(90,w*.16),g=18+l()*(b-36));let f=3+l()*3.8,y=2.4+l()*2.6,v=-(l()*4.5),M=it[Math.floor(l()*it.length)],E=i(e.doc,"path",{class:"sns-aut-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:M,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${y.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),a.appendChild(E)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var dt=`
.sns-aut-leaf-cap,
.sns-aut-lights,
.sns-aut-scene,
.sns-aut-falling-leaves,
.sns-aut-garland,
.sns-aut-warmth,
.sns-aut-amber,
.sns-aut-pumpkin,
.sns-aut-sparkles,
.sns-aut-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-aut-leaf-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-aut-leaf-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(69, 26, 3, 0.35));
}

.sns-aut-leaf-drip {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-aut-leaf-drip var(--sns-dur, 3.6s) ease-in var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-leaf-drip {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-aut-leaf-drip {
  0%, 16% {
    opacity: 0;
    transform: translate(0px, 0px) rotate(0deg);
  }
  26% {
    opacity: 0.95;
    transform: translate(2px, 3px) rotate(12deg);
  }
  58% {
    opacity: 0.85;
    transform: translate(-3px, 14px) rotate(-18deg);
  }
  84% {
    opacity: 0.5;
    transform: translate(3px, 24px) rotate(16deg);
  }
  100% {
    opacity: 0;
    transform: translate(0px, 30px) rotate(28deg);
  }
}

.sns-aut-garland {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-aut-garland-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(69, 26, 3, 0.3));
}

.sns-aut-garland-sway {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-aut-garland-sway var(--sns-dur, 4.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-garland-sway {
  animation: none !important;
}

@keyframes sns-aut-garland-sway {
  0%, 100% {
    transform: rotate(-1.6deg);
  }
  50% {
    transform: rotate(1.6deg);
  }
}

.sns-aut-warmth {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 22px rgba(217, 119, 6, 0.22),
    inset 0 1px 0 rgba(253, 230, 138, 0.35),
    inset 0 -1px 0 rgba(120, 53, 15, 0.25);
}

.sns-aut-warmth-corner {
  position: absolute;
  width: 36px;
  height: 36px;
  opacity: 0.85;
  shape-rendering: crispEdges;
}

.sns-aut-warmth-tl { top: 0; left: 0; }
.sns-aut-warmth-tr { top: 0; right: 0; }
.sns-aut-warmth-bl { bottom: 0; left: 0; }
.sns-aut-warmth-br { bottom: 0; right: 0; }

.sns-aut-amber {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(245, 158, 11, 0.48);
  background: linear-gradient(
    180deg,
    rgba(253, 230, 138, 0.16) 0%,
    rgba(245, 158, 11, 0.05) 48%,
    rgba(194, 65, 12, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(253, 230, 138, 0.5),
    inset 0 0 14px rgba(217, 119, 6, 0.24);
}

.sns-aut-amber-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(253, 230, 138, 0.32) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-aut-amber-sweep 5.2s ease-in-out infinite;
}

.sns-still .sns-aut-amber-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-aut-amber-sweep {
  0%, 58% {
    left: -65%;
  }
  88%, 100% {
    left: 135%;
  }
}

.sns-aut-pumpkin {
  position: absolute;
  top: -13px;
  right: -10px;
  transform: rotate(14deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(69, 26, 3, 0.42));
}

.sns-aut-pumpkin-svg {
  display: block;
}

.sns-aut-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-aut-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-aut-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-aut-ember-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-sparkle {
  animation: none !important;
  opacity: 0.72;
}

@keyframes sns-aut-ember-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.96;
    transform: scale(1.12);
  }
}

.sns-aut-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-aut-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-aut-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-aut-bulb {
  animation: sns-aut-twinkle var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-aut-bulb-glow {
  animation: sns-aut-glow var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-aut-bulb,
.sns-still .sns-aut-bulb-glow {
  animation: none !important;
}

@keyframes sns-aut-twinkle {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.62;
  }
}

@keyframes sns-aut-glow {
  0%, 100% {
    opacity: 0.38;
  }
  50% {
    opacity: 0.12;
  }
}

.sns-aut-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-aut-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-aut-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-aut-scene-far {
  transition: opacity 0.2s ease;
}

.sns-aut-lantern-glow {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-aut-lantern-flicker 2.6s ease-in-out infinite;
}

.sns-still .sns-aut-lantern-glow {
  animation: none !important;
}

@keyframes sns-aut-lantern-flicker {
  0%, 100% {
    opacity: 0.92;
  }
  35% {
    opacity: 1;
  }
  68% {
    opacity: 0.68;
  }
}

@media (max-width: 639px) {
  .sns-aut-scene-far {
    display: none;
  }
}

.sns-aut-falling-leaves {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-aut-falling-leaves-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-aut-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-aut-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-aut-edge-bough {
  position: absolute;
  top: 0;
  width: 100px;
  height: 80px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(69, 26, 3, 0.38));
}

.sns-aut-edge-left {
  left: 0;
}

.sns-aut-edge-right {
  right: 0;
}

.sns-aut-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-aut-sway 4.6s ease-in-out infinite;
}

.sns-still .sns-aut-sway {
  animation: none !important;
}

@keyframes sns-aut-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(2.1deg);
  }
}

@media (max-width: 639px) {
  .sns-aut-edge-bough {
    width: 72px;
    height: 58px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-aut-bulb,
  .sns-aut-bulb-glow,
  .sns-aut-sparkle,
  .sns-aut-sway,
  .sns-aut-leaf-drip,
  .sns-aut-garland-sway,
  .sns-aut-lantern-glow,
  .sns-aut-amber-sheen {
    animation: none !important;
  }
}
`.trim();function ks(e,t,r,o,s,n){let a=i(e,"g",{transform:`translate(${r} ${o})`,"shape-rendering":"crispEdges"}),p=[[-2,-6,4,2,n],[-4,-4,8,4,s],[-6,-2,12,2,s],[-4,0,8,2,s],[-2,2,4,2,"#991b1b"],[0,4,2,4,"#78350f"],[-2,-4,2,2,n]];for(let[u,c,x,w,b]of p)a.appendChild(i(e,"rect",{x:u,y:c,width:x,height:w,fill:b}));t.appendChild(a)}function ht(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-aut-warmth",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(a,p,u,c,x)=>{let w=i(e.doc,"svg",{class:`sns-aut-warmth-corner sns-aut-warmth-${a}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});return ks(e.doc,w,p,u,c,x),w};return s.appendChild(n("tr",24,13,"#ea580c","#fbbf24")),s.appendChild(n("bl",12,23,"#dc2626","#fb923c")),s.appendChild(n("br",24,23,"#d97706","#fde68a")),t.appendChild(s),()=>{s.remove(),o()}}var pt=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function $s(e){return e.length!==pt.length?!1:e.every((t,r)=>t.trim().toLowerCase()===pt[r])}var Q={name:"autumn",mount(e,t){let r=[];r.push(e.injectStyles(dt));let o=P(e.resolveTargets(t.targets.leafCap??t.targets["leaf-cap"]),e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("leaf-cap"),e.getDataAttributeTargets("snow-cap")),s=P(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=P(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=P(e.resolveTargets(t.targets.leafGarland??t.targets["leaf-garland"]),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("leaf-garland"),e.getDataAttributeTargets("icicles")),p=P(e.resolveTargets(t.targets.warmth),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("warmth"),e.getDataAttributeTargets("frost")),u=P(e.resolveTargets(t.targets.amber),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("amber"),e.getDataAttributeTargets("frozen")),c=P(e.resolveTargets(t.targets.pumpkin),e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("pumpkin"),e.getDataAttributeTargets("santa-hat")),x=P(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),w=P(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),b=$s(t.lightColors)?Se:t.lightColors;return o.forEach((l,C)=>{r.push(Je(e,l,t.zIndex,C))}),s.forEach((l,C)=>{r.push(st(e,l,b,t.zIndex,C))}),n.forEach((l,C)=>{r.push(ot(e,l,t.zIndex,C))}),a.forEach((l,C)=>{r.push(tt(e,l,t.zIndex,C))}),p.forEach(l=>{r.push(ht(e,l,t.zIndex))}),u.forEach(l=>{r.push(Xe(e,l,t.zIndex))}),c.forEach(l=>{r.push(rt(e,l,t.zIndex))}),x.forEach((l,C)=>{r.push(lt(e,l,t.zIndex,C))}),w.forEach(l=>{r.push(Ke(e,l,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.leaves)&&r.push(je(e,t.zIndex)),()=>{for(let l=r.length-1;l>=0;l--)r[l]();r.length=0}}};function Ls(e,t,r,o){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,o/2)),a=$(F(s.borderTopLeftRadius,0),0,n),p=$(F(s.borderTopRightRadius,0),0,n);return[a,p]}function As(e,t,r,o){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-o&&o>0){let s=e-(t-o);return o-Math.sqrt(Math.max(0,o*o-s*s))}return 0}function Ps(e,t,r,o,s){let a=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),u=a<=p+16,c=Math.min(u?p*.28:Math.max(r,o)*.72,10),x=u?a*.12:r>2?Math.max(0,r*.16):0,w=u?a*.12:o>2?Math.max(0,o*.16):0,b=Math.floor(x/2)*2,l=Math.ceil((a-w)/2)*2,C=Math.max(8,l-b),m=Math.max(4,Math.floor(C/2)),h=u?2:3,d=u?.5:Math.max(1.5,Math.round(C/92)+.5),g=u?0:s()*Math.PI*2,f=[];for(let L=0;L<m;L++){let S=(L+.5)/m,R=Math.pow(Math.sin(S*Math.PI),.5),D=.5+.5*Math.sin(S*Math.PI*2*d+g),T=Math.round((.35+.65*D)*h*R);f.push($(T,0,h))}for(let L=1;L<m;L++)f[L]>f[L-1]+1&&(f[L]=f[L-1]+1);for(let L=m-2;L>=0;L--)f[L]>f[L+1]+1&&(f[L]=f[L+1]+1);let y=["#dc2626","#dc2626","#ef4444","#ffffff","#f1f5f9","#ffffff"],v=[],M=-4,E=4;for(let L=0;L<m;L++){let S=b+L*2,R=S+2/2,D=As($(R,0,a),a,r,o),T=Math.round(Math.min(D,c)/2)*2,z=f[L],I=T-2-z*2,Y=T+2;I<M&&(M=I),Y>E&&(E=Y),v.push({x:S,topY:T-2,stripeColor:y[L%y.length],snowRows:z})}let k=Math.ceil(Math.abs(M))+2,A=Math.ceil(E+k+2);return{segments:v,px:2,overhangTop:k,viewHeight:A}}function ut(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-candy-cap sns-still":"sns-xmas-candy-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-xmas-candy-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g");a.appendChild(p),a.appendChild(u),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0,C=w.height||b.offsetHeight||0;if(l<20||C<14)return;let[m,h]=Ls(e.win,t,l,C),d=e.createRng(`xmas-candy-cap:${o}`),{segments:g,px:f,overhangTop:y,viewHeight:v}=Ps(l,C,m,h,d);for(a.setAttribute("viewBox",`0 ${-y} ${l} ${v}`),a.style.left="0px",a.style.top=`${-y}px`,a.style.width=`${l}px`,a.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let M=0;M<g.length;M++){let E=g[M];p.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY,width:f,height:f,fill:E.stripeColor}));let k=g[(M+1)%g.length]?.stripeColor??E.stripeColor;p.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY+f,width:f,height:f,fill:k})),p.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY+f*2,width:f,height:1,fill:E.stripeColor==="#ffffff"||E.stripeColor==="#f1f5f9"?"#fca5a5":"#991b1b"})),E.snowRows>0&&(u.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY-E.snowRows*f,width:f,height:E.snowRows*f,fill:"#ffffff"})),u.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY-f,width:f,height:f,fill:"#f1f5f9"})))}if(!e.reducedMotion&&l>=110){let M=Math.min(2,Math.max(1,Math.floor(l/220)));for(let E=0;E<M;E++){let k=g[Math.floor((.2+d()*.6)*g.length)];if(!k)continue;let A=i(e.doc,"rect",{class:"sns-xmas-snow-drop",x:k.x,y:k.topY+f*2,width:2,height:2,fill:"#ffffff"});A.style.setProperty("--sns-xmas-dur",`${(3+d()*2.2).toFixed(2)}s`),A.style.setProperty("--sns-xmas-delay",`${(-d()*4).toFixed(2)}s`),u.appendChild(A)}}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}function X(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function ft(e,t,r){let o=i(e,"svg",{class:`sns-xmas-edge-bough sns-xmas-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 104 82",width:"104",height:"82",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(104 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-xmas-sway"});return X(e,n,[[0,0,34,12,"#14532d"],[0,10,28,10,"#15803d"],[4,18,20,8,"#16a34a"],[28,4,28,10,"#14532d"],[32,10,26,8,"#15803d"],[38,16,20,6,"#16a34a"],[52,6,24,8,"#14532d"],[58,12,22,6,"#15803d"],[66,16,18,4,"#16a34a"],[78,18,14,4,"#22c55e"],[86,20,6,2,"#22c55e"],[4,22,18,14,"#14532d"],[6,32,16,12,"#15803d"],[8,42,12,10,"#16a34a"],[10,50,8,6,"#22c55e"],[12,54,4,4,"#22c55e"]]),X(e,n,[[0,0,24,3,"#ffffff"],[28,4,16,3,"#ffffff"],[30,7,10,1,"#f1f5f9"],[54,6,14,3,"#ffffff"],[68,12,10,2,"#f1f5f9"]]),X(e,n,[[10,6,10,8,"#dc2626"],[12,8,6,4,"#ef4444"],[12,6,2,2,"#fca5a5"],[24,6,10,8,"#dc2626"],[26,8,6,4,"#ef4444"],[26,6,2,2,"#fca5a5"],[20,8,4,6,"#991b1b"],[20,8,2,2,"#ef4444"],[16,14,4,12,"#dc2626"],[14,24,4,6,"#991b1b"],[24,14,4,12,"#dc2626"],[26,24,4,6,"#991b1b"],[16,26,2,2,"#facc15"],[26,26,2,2,"#facc15"]]),X(e,n,[[38,12,5,5,"#dc2626"],[38,12,2,2,"#fca5a5"],[43,15,5,5,"#991b1b"],[43,15,2,2,"#ef4444"],[8,36,5,5,"#dc2626"],[8,36,2,2,"#fca5a5"],[14,40,5,5,"#ef4444"],[14,40,2,2,"#ffffff"]]),X(e,n,[[56,20,2,6,"#ca8a04"],[54,26,6,2,"#fde047"],[52,28,10,8,"#facc15"],[54,26,6,12,"#facc15"],[54,28,2,2,"#ffffff"],[58,34,4,2,"#ca8a04"],[72,20,2,4,"#ca8a04"],[68,24,10,6,"#dc2626"],[70,22,6,10,"#ef4444"],[70,24,2,2,"#fca5a5"],[68,26,10,2,"#fde047"]]),X(e,n,[[44,22,8,4,"#dc2626"],[46,22,4,4,"#ffffff"],[42,24,4,6,"#ef4444"],[48,26,4,4,"#ffffff"],[46,30,4,4,"#dc2626"],[44,34,4,4,"#ffffff"],[42,38,4,4,"#dc2626"],[40,42,4,4,"#ffffff"]]),s.appendChild(n),o.appendChild(s),o}function ct(e,t,r){let o=t===e.doc.body||t===e.doc.documentElement,s=o?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=o?"sns-xmas-edge-nature sns-xmas-edge-nature-fixed":"sns-xmas-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(ft(e.doc,"left",e.reducedMotion)),n.appendChild(ft(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}function mt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-xmas-festive sns-still":"sns-xmas-festive",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-xmas-festive-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}function ce(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function Ee(e,t){let r=i(e,"svg",{class:`sns-xmas-holly-corner sns-xmas-holly-${t}`,viewBox:"0 0 40 40",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",{transform:{tr:"translate(40 0) scale(-1 1)",bl:"translate(0 40) scale(1 -1)",br:"translate(40 40) scale(-1 -1)"}[t]});return ce(e,s,[[8,6,14,6,"#14532d"],[10,4,10,10,"#15803d"],[14,6,8,4,"#16a34a"],[20,6,4,4,"#14532d"],[24,8,4,2,"#15803d"],[12,8,10,2,"#22c55e"]]),ce(e,s,[[6,10,6,14,"#14532d"],[4,12,10,10,"#15803d"],[6,14,4,8,"#16a34a"],[6,22,4,4,"#14532d"],[8,26,2,4,"#15803d"],[8,14,2,10,"#22c55e"]]),ce(e,s,[[6,6,4,4,"#dc2626"],[6,6,2,2,"#fca5a5"],[10,10,4,4,"#991b1b"],[10,10,2,2,"#ef4444"],[4,10,4,4,"#ef4444"],[4,10,2,2,"#ffffff"]]),ce(e,s,[[18,16,2,2,"#facc15"],[16,18,6,2,"#fde047"],[18,20,2,2,"#fef08a"]]),r.appendChild(s),r}function gt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");return s.className="sns-xmas-holly",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r),s.appendChild(Ee(e.doc,"tr")),s.appendChild(Ee(e.doc,"bl")),s.appendChild(Ee(e.doc,"br")),t.appendChild(s),()=>{s.remove(),o()}}var Rs=["#ef4444","#facc15","#22c55e","#fef9c3"];function Ts(e,t=.52){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#1e293b";let o=parseInt(r[1],16),s=Math.max(0,Math.round((o>>16&255)*t)),n=Math.max(0,Math.round((o>>8&255)*t)),a=Math.max(0,Math.round((o&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function zs(e){return e.length===B.length&&e.every((r,o)=>r.toLowerCase()===B[o].toLowerCase())||e.length===0?[...Rs]:e}function Is(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),a=Math.max(40,s-n*2),p=Math.max(1,Math.round(a/118)),u=a/p,c=4,x=[];for(let h=n;h<s-n;h+=2){let d=(h-n)%u/u,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2,y=(h-n)/2%3===1;x.push({x:h,y:f,needle:y})}let w=zs(t),b=$(s<360?32:36,28,42),l=Math.max(3,Math.floor(a/b)),C=a/l,m=[];for(let h=0;h<l;h++){let d=Math.round((n+C*(h+.5))/2)*2,g=(d-n)%u/u,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,y=w[h%w.length];m.push({x:d,y:f,color:y,outline:Ts(y,.5),duration:1.7+r()*1.3,delay:-(r()*3)})}return{width:s,height:26,wirePixels:x,bulbs:m}}function bt(e,t,r,o,s){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-xmas-lights sns-still":"sns-xmas-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o);let p=i(e.doc,"svg",{class:"sns-xmas-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(u),p.appendChild(c),a.appendChild(p),t.appendChild(a);let x=b=>{let l=t,C=b.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`xmas-lights:${s}`),h=Is(C,r,m);for(p.setAttribute("viewBox",`0 0 ${h.width} ${h.height}`),p.style.width=`${h.width}px`,p.style.height=`${h.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d of h.wirePixels)u.appendChild(i(e.doc,"rect",{x:d.x,y:d.y,width:2,height:2,fill:"#14532d"})),d.needle&&(u.appendChild(i(e.doc,"rect",{x:d.x,y:d.y+2,width:2,height:2,fill:"#15803d"})),u.appendChild(i(e.doc,"rect",{x:d.x,y:d.y-1,width:2,height:1,fill:"#16a34a"})));for(let d of h.bulbs){let g=i(e.doc,"g",{class:"sns-xmas-bulb-group",transform:`translate(${d.x} ${d.y})`});g.style.setProperty("--sns-xmas-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-xmas-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#ca8a04"})),g.appendChild(i(e.doc,"rect",{class:"sns-xmas-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:d.color,opacity:"0.34"})),g.appendChild(i(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:d.outline}));let f=i(e.doc,"g",{class:"sns-xmas-bulb"});f.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.88)"})),g.appendChild(f),c.appendChild(g)}},w=e.observeResize(t,x);return()=>{w(),a.remove(),n()}}function Ds(e,t){let r=t.documentElement.getAttribute("data-theme");if(r==="light")return!0;if(r==="dark")return!1;try{let o=e.getComputedStyle(t.body).backgroundColor,s=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(o);return s?.299*Number(s[1])+.587*Number(s[2])+.114*Number(s[3])>180:!1}catch{return!1}}function yt(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-xmas-magic-snow",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let o=e.doc.createElement("canvas");o.className="sns-xmas-magic-snow-canvas",o.setAttribute("aria-hidden","true"),r.appendChild(o),e.doc.body.appendChild(r);let s=o.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("xmas-magic-snow"),a=0,p=0,u=[],c=0,x=0,w=!1,b=m=>{let h=n(),d=h<.42?0:h<.8?1:2,g=n()<.28,f=g?d===0?1.4:d===1?2.1:2.8:d===0?1.5:d===1?2.4:3.5,y=g?20+d*12+n()*14:d===0?28+n()*18:d===1?45+n()*26:66+n()*32,v=d===0?.5+n()*.26:d===1?.72+n()*.2:.88+n()*.12;return{x:n()*a,y:m?-10-n()*24:n()*p,depth:d,radius:f,speedY:y,drift:12+d*6+n()*14,phase:n()*Math.PI*2,twinklePhase:n()*Math.PI*2,twinkleSpeed:2.2+n()*2.6,alpha:v,kind:g?"stardust":"snow",shape:n()<.62?"round":"pixel"}},l=()=>{let m=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,p=e.win.innerHeight||768,o.width=Math.round(a*m),o.height=Math.round(p*m),s.setTransform(m,0,0,m,0,0);let h=Math.max(58,Math.min(155,Math.round(a*p/9800)));if(u.length<h)for(;u.length<h;)u.push(b(!1));else u.length>h&&(u=u.slice(0,h))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=m=>{if(w)return;x===0&&(x=m);let h=Math.min(.05,(m-x)/1e3);x=m;let d=Math.sin(m*3e-4)*15+Math.sin(m*74e-5)*6,g=Ds(e.win,e.doc);s.clearRect(0,0,a,p);for(let f=0;f<u.length;f++){let y=u[f];if(y.y+=y.speedY*h,y.phase+=h*(.9+y.depth*.25),y.twinklePhase+=h*y.twinkleSpeed,y.x+=(Math.sin(y.phase)*y.drift+d*(.35+y.depth*.35))*h,y.y>p+12){u[f]=b(!0);continue}if(y.x<-12?y.x=a+12:y.x>a+12&&(y.x=-12),y.kind==="stardust"){let v=.55+.45*Math.sin(y.twinklePhase),M=Math.min(1,y.alpha*v);s.fillStyle=g?`rgba(202, 138, 4, ${M.toFixed(2)})`:`rgba(254, 240, 138, ${M.toFixed(2)})`;let E=Math.round(y.x),k=Math.round(y.y),A=Math.max(2,Math.round(y.radius));s.fillRect(E-A,k,A*2+1,1),s.fillRect(E,k-A,1,A*2+1),s.fillStyle=g?`rgba(250, 204, 21, ${(M*.9).toFixed(2)})`:`rgba(255, 255, 255, ${(M*.95).toFixed(2)})`,s.fillRect(E,k,1,1)}else{let v=g?`rgba(186, 220, 250, ${Math.min(1,y.alpha+.1).toFixed(2)})`:`rgba(255, 255, 255, ${y.alpha.toFixed(2)})`;if(y.shape==="round")s.beginPath(),s.arc(y.x,y.y,y.radius,0,Math.PI*2),s.fillStyle=v,s.fill();else{let M=Math.max(2,Math.round(y.radius*1.4));s.fillStyle=v,s.fillRect(Math.round(y.x),Math.round(y.y),M,M)}}}c=e.win.requestAnimationFrame(C)};return c=e.win.requestAnimationFrame(C),()=>{w=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}var wt=["bauble-red","bauble-gold","stocking","bauble-green","bauble-red","bauble-gold"];function Ys(e,t){let r=Math.max(48,Math.round(e)),o=Math.min(18,Math.round(r*.06)),s=Math.max(24,r-o*2),n=$(Math.round(s/46),3,18),a=s/n,p=[],u=28;for(let c=0;c<n;c++){if(t()<.12&&n>4)continue;let x=Math.round(o+a*(c+.5)+(t()-.5)*a*.25),w=Math.round(6+t()*14),b=wt[(c+Math.floor(t()*2))%wt.length],l=w+(b==="stocking"?18:16);l>u&&(u=l),p.push({x,stringLen:w,kind:b,duration:3+t()*1.8,delay:-(t()*4)})}return{width:r,height:u+4,items:p}}function xt(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function ke(e,t,r,o,s,n){xt(e,t,[[-2,r,4,2,"#facc15"],[-1,r-1,2,1,"#ca8a04"],[-4,r+2,8,8,s],[-6,r+4,12,4,s],[-2,r+2,4,8,o],[-4,r+4,8,4,o],[-6,r+5,12,2,n],[-4,r+3,2,2,"#ffffff"]])}function Fs(e,t,r){xt(e,t,[[-4,r,8,4,"#ffffff"],[-4,r+3,8,1,"#f1f5f9"],[-3,r+4,6,8,"#dc2626"],[-1,r+4,2,8,"#ef4444"],[2,r+4,1,8,"#991b1b"],[-3,r+10,10,4,"#dc2626"],[5,r+10,2,4,"#991b1b"],[-3,r+10,2,4,"#f1f5f9"],[4,r+11,2,2,"#ffffff"],[-1,r+6,2,2,"#fde047"]])}function Ct(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-ornaments sns-still":"sns-xmas-ornaments",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-xmas-ornaments-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=c.width||t.offsetWidth||0;if(x<40)return;let w=e.createRng(`xmas-ornaments:${o}`),b=Ys(x,w);for(a.setAttribute("viewBox",`0 0 ${b.width} ${b.height}`),a.style.height=`${b.height}px`;a.firstChild;)a.removeChild(a.firstChild);for(let l of b.items){let C=i(e.doc,"g",{class:"sns-xmas-ornament-sway",transform:`translate(${l.x} 0)`});C.style.setProperty("--sns-xmas-dur",`${l.duration.toFixed(2)}s`),C.style.setProperty("--sns-xmas-delay",`${l.delay.toFixed(2)}s`),C.appendChild(i(e.doc,"rect",{x:-.5,y:0,width:1,height:l.stringLen,fill:"#ca8a04"})),l.kind==="bauble-red"?ke(e.doc,C,l.stringLen,"#ef4444","#991b1b","#fde047"):l.kind==="bauble-gold"?ke(e.doc,C,l.stringLen,"#facc15","#ca8a04","#ffffff"):l.kind==="bauble-green"?ke(e.doc,C,l.stringLen,"#22c55e","#14532d","#fca5a5"):Fs(e.doc,C,l.stringLen),a.appendChild(C)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}function vt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-xmas-santa-hat sns-still":"sns-xmas-santa-hat",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-xmas-santa-hat-svg",viewBox:"0 0 42 36",width:"30",height:"26",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"path",{d:"M 5 23 C 7 10, 17 3, 28 7 C 32 8.4, 34 11.4, 34.5 15 L 29 16 C 27 11.5, 22.5 12.5, 24 23 Z",fill:"#dc2626"})),n.appendChild(i(e.doc,"path",{d:"M 10 19 C 12.5 11.5, 18.5 8, 25 9.8",fill:"none",stroke:"#fca5a5","stroke-width":"2","stroke-linecap":"round",opacity:"0.45"})),n.appendChild(i(e.doc,"path",{d:"M 23.5 23 C 23.5 15.5, 26 12.5, 30 14.5 L 25.5 23 Z",fill:"#991b1b"})),n.appendChild(i(e.doc,"rect",{x:"4",y:"18.8",width:"21",height:"2",rx:"1",fill:"#facc15"})),n.appendChild(i(e.doc,"rect",{x:"2",y:"20",width:"25",height:"8",rx:"4",fill:"#ffffff"})),n.appendChild(i(e.doc,"rect",{x:"3.5",y:"24.8",width:"22",height:"3",rx:"1.5",fill:"#f1f5f9"})),n.appendChild(i(e.doc,"circle",{cx:"34.2",cy:"16.5",r:"4.8",fill:"#ffffff"})),n.appendChild(i(e.doc,"circle",{cx:"34.8",cy:"17.8",r:"3",fill:"#f1f5f9",opacity:"0.8"})),n.appendChild(i(e.doc,"path",{class:"sns-xmas-hat-star",d:"M 14.5 13 L 15.8 16.4 L 19.4 16.6 L 16.6 18.8 L 17.5 22.2 L 14.5 20.2 L 11.5 22.2 L 12.4 18.8 L 9.6 16.6 L 13.2 16.4 Z",fill:"#facc15",stroke:"#ca8a04","stroke-width":"0.6"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}var me=[{box:"#dc2626",ribbon:"#fde047",shade:"#991b1b"},{box:"#16a34a",ribbon:"#fef08a",shade:"#14532d"},{box:"#facc15",ribbon:"#dc2626",shade:"#ca8a04"}];function Gs(e,t){let r=Math.max(320,Math.round(e)),o=22,s=96,n=s-o,a=8,p=Math.ceil(r/a)+1,u=[],c=2;for(let m=0;m<p;m++){let h=Math.sin(m/p*Math.PI*3.5),d=t();d<.25?c=Math.max(0,c-1):d>.72&&(c=Math.min(6,c+1));let g=Math.round(Math.max(0,h)*2);u.push({x:m*a,w:a,h:Math.min(14,(c+g)*2)})}let x=$(Math.floor(r/80),5,20),w=r/x,b=[],l=!1,C=!1;for(let m=0;m<x;m++){let h=w*m+w*(.24+t()*.52),g=Math.abs(h/r-.5)*2>.76,f;if(!l&&m===Math.floor(x*.45))f="snowman",l=!0;else if(!C&&m===Math.floor(x*.72))f="reindeer",C=!0;else{let v=t();v<.36?f="tree":v<.62?f="gifts":v<.84?f="candy-cane":f="reindeer"}let y=f==="tree"?.92+t()*.26:f==="snowman"||f==="reindeer"?.94+t()*.14:.9+t()*.22;b.push({kind:f,x:Math.round(h),scale:Number(y.toFixed(2)),variant:Math.floor(t()*3),far:g})}return{width:r,height:s,groundY:n,groundSteps:u,props:b}}function _(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function Hs(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-xmas-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});_(e,a,[[-16,-2,32,2,"rgba(15, 23, 42, 0.14)"],[-4,-10,8,10,"#5c3a21"],[-2,-10,2,10,"#7c4f2c"],[2,-8,2,8,"#3e2614"],[-18,-14,36,4,"#14532d"],[-16,-18,32,4,"#15803d"],[-14,-22,28,4,"#16a34a"],[-12,-22,6,2,"#22c55e"],[-16,-18,8,2,"#ffffff"],[8,-18,8,2,"#ffffff"],[-14,-26,28,4,"#14532d"],[-12,-30,24,4,"#15803d"],[-10,-34,20,4,"#16a34a"],[-12,-30,6,2,"#ffffff"],[6,-30,6,2,"#ffffff"],[-10,-38,20,4,"#14532d"],[-8,-42,16,4,"#15803d"],[-6,-46,12,4,"#16a34a"],[-8,-42,5,2,"#ffffff"],[3,-42,5,2,"#ffffff"],[-6,-50,12,4,"#15803d"],[-4,-54,8,4,"#16a34a"],[-2,-58,4,4,"#22c55e"],[-10,-16,6,1,"#fde047"],[-2,-14,6,1,"#facc15"],[4,-16,6,1,"#fde047"],[-6,-28,6,1,"#fde047"],[2,-26,6,1,"#facc15"],[-4,-40,8,1,"#fde047"],[-10,-19,3,3,"#ef4444"],[0,-18,3,3,"#facc15"],[10,-20,3,3,"#fca5a5"],[-6,-31,3,3,"#facc15"],[4,-31,3,3,"#dc2626"],[-2,-43,3,3,"#ef4444"],[3,-49,2,2,"#fef08a"]]),s===0&&_(e,a,[[10,-8,8,8,"#dc2626"],[13,-8,2,8,"#fde047"],[10,-5,8,2,"#fde047"]]);let p=i(e,"g",{class:"sns-xmas-star-twinkle"});return _(e,p,[[-2,-64,4,4,"#facc15"],[-5,-62,10,2,"#fde047"],[-1,-67,2,10,"#fef08a"]]),a.appendChild(p),a}function Ns(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-xmas-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=me[s%me.length],u=me[(s+1)%me.length];return _(e,a,[[-11,-2,22,2,"rgba(15, 23, 42, 0.14)"],[-9,-12,18,12,p.box],[-10,-14,20,4,p.box],[6,-10,3,10,p.shade],[-1.5,-14,3,14,p.ribbon],[-9,-7,18,2.5,p.ribbon],[-6,-22,12,8,u.box],[-7,-24,14,3,u.box],[4,-21,2,7,u.shade],[-1,-24,2,10,u.ribbon],[-6,-19,12,2,u.ribbon],[-4,-27,3,3,u.ribbon],[1,-27,3,3,u.ribbon],[-1,-26,2,2,"#ffffff"]]),a}function Os(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-xmas-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return _(e,n,[[-6,-2,12,2,"rgba(15, 23, 42, 0.12)"],[-2,-22,4,4,"#dc2626"],[-2,-18,4,4,"#ffffff"],[-2,-14,4,4,"#ef4444"],[-2,-10,4,4,"#f1f5f9"],[-2,-6,4,4,"#dc2626"],[-2,-2,4,2,"#ffffff"],[0,-26,8,4,"#ef4444"],[2,-26,4,4,"#ffffff"],[6,-22,4,4,"#dc2626"],[6,-18,4,2,"#ffffff"],[-5,-15,3,3,"#dc2626"],[2,-15,3,3,"#dc2626"],[-1,-14,2,2,"#fde047"]]),n}function Bs(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-xmas-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return _(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.14)"],[-9,-12,18,10,"#f1f5f9"],[-7,-14,14,2,"#ffffff"],[-7,-2,14,2,"#cbd5e1"],[-1,-10,2,2,"#0f172a"],[-1,-6,2,2,"#0f172a"],[-15,-20,7,2,"#78350f"],[-17,-22,2,2,"#78350f"],[8,-20,7,2,"#78350f"],[15,-22,2,2,"#78350f"],[-7,-24,14,10,"#ffffff"],[-5,-26,10,2,"#f1f5f9"],[-6,-26,12,3,"#dc2626"],[2,-23,3,7,"#991b1b"],[2,-17,3,1,"#fde047"],[-5,-36,10,10,"#ffffff"],[-3,-32,2,2,"#0f172a"],[2,-32,2,2,"#0f172a"],[0,-29,5,2,"#f97316"],[-7,-38,14,2,"#1e293b"],[-5,-46,10,8,"#0f172a"],[-5,-40,10,2,"#dc2626"],[-1,-40,2,2,"#facc15"]]),n}function Ws(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-xmas-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return _(e,n,[[-10,-2,22,2,"rgba(15, 23, 42, 0.14)"],[-7,-10,3,10,"#78350f"],[-2,-9,3,9,"#92400e"],[4,-10,3,10,"#78350f"],[8,-9,3,9,"#92400e"],[-7,-2,3,2,"#3e2614"],[-2,-2,3,2,"#3e2614"],[4,-2,3,2,"#3e2614"],[8,-2,3,2,"#3e2614"],[-9,-18,20,9,"#92400e"],[-7,-20,16,2,"#b45309"],[-12,-18,3,3,"#ffffff"],[6,-26,6,9,"#92400e"],[5,-31,10,7,"#b45309"],[9,-29,2,2,"#0f172a"],[14,-28,3,3,"#ef4444"],[14,-28,1,1,"#fca5a5"],[6,-20,7,2,"#dc2626"],[11,-18,2,2,"#facc15"],[6,-35,2,4,"#5c3a21"],[4,-37,2,2,"#5c3a21"],[8,-37,2,2,"#5c3a21"],[10,-35,2,4,"#5c3a21"],[12,-37,2,2,"#5c3a21"]]),n}function Mt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-scene sns-xmas-scene-overlay sns-still":"sns-xmas-scene sns-xmas-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-xmas-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||800;if(w<80)return;let b=e.createRng(`xmas-scene:${o}`),l=Gs(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=i(e.doc,"g");for(let h of l.props)h.kind==="tree"?C.appendChild(Hs(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="gifts"?C.appendChild(Ns(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="candy-cane"?C.appendChild(Os(e.doc,h.x,l.groundY+2,h.scale,h.far)):h.kind==="snowman"?C.appendChild(Bs(e.doc,h.x,l.groundY+2,h.scale,h.far)):C.appendChild(Ws(e.doc,h.x,l.groundY+2,h.scale,h.far));a.appendChild(C);let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#f1f5f9"}));for(let h of l.groundSteps)h.h>0&&(m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h,width:h.w,height:h.h+2,fill:"#ffffff"})),m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h+2,width:h.w,height:2,fill:"#e2e8f0"})));m.appendChild(i(e.doc,"rect",{x:0,y:l.height-4,width:l.width,height:4,fill:"#cbd5e1"})),a.appendChild(m)},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}function St(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-sparkles sns-still":"sns-xmas-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let a=i(e.doc,"svg",{class:"sns-xmas-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||0,b=c.height||x.offsetHeight||0;if(w<40||b<24)return;let l=e.createRng(`xmas-sparkles:${o}`),C=$(Math.round(w*b/21e3),4,14);for(a.setAttribute("viewBox",`0 0 ${w} ${b}`);a.firstChild;)a.removeChild(a.firstChild);let m=["#facc15","#fde047","#fef08a","#ffffff"];for(let h=0;h<C;h++){let d=l(),g,f;d<.36?(g=18+l()*(w-36),f=10+l()*Math.min(48,b*.25)):d<.68?(g=14+l()*Math.min(90,w*.16),f=18+l()*(b-36)):(g=w-14-l()*Math.min(90,w*.16),f=18+l()*(b-36));let y=3.2+l()*4,v=2.4+l()*2.5,M=-(l()*4.5),E=m[Math.floor(l()*m.length)],k=i(e.doc,"path",{class:"sns-xmas-sparkle",d:`M 0 ${-y} Q 0 0 ${y} 0 Q 0 0 0 ${y} Q 0 0 ${-y} 0 Q 0 0 0 ${-y} Z`,fill:E,transform:`translate(${g.toFixed(1)} ${f.toFixed(1)})`});k.style.setProperty("--sns-xmas-dur",`${v.toFixed(2)}s`),k.style.setProperty("--sns-xmas-delay",`${M.toFixed(2)}s`),a.appendChild(k)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var Et=`
.sns-xmas-candy-cap,
.sns-xmas-lights,
.sns-xmas-scene,
.sns-xmas-magic-snow,
.sns-xmas-ornaments,
.sns-xmas-holly,
.sns-xmas-festive,
.sns-xmas-santa-hat,
.sns-xmas-sparkles,
.sns-xmas-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-xmas-candy-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-candy-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(153, 27, 27, 0.28));
}

.sns-xmas-snow-drop {
  animation: sns-xmas-snow-drop var(--sns-xmas-dur, 3.2s) ease-in var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-snow-drop {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-xmas-snow-drop {
  0%, 18% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.92;
    transform: translateY(2px);
  }
  82% {
    opacity: 0.55;
    transform: translateY(18px);
  }
  100% {
    opacity: 0;
    transform: translateY(24px);
  }
}

.sns-xmas-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-xmas-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-xmas-bulb {
  animation: sns-xmas-twinkle var(--sns-xmas-dur, 2.2s) step-end var(--sns-xmas-delay, 0s) infinite;
}

.sns-xmas-bulb-glow {
  animation: sns-xmas-glow var(--sns-xmas-dur, 2.2s) step-end var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-bulb,
.sns-still .sns-xmas-bulb-glow {
  animation: none !important;
}

@keyframes sns-xmas-twinkle {
  0%, 100% {
    opacity: 1;
  }
  70% {
    opacity: 0.42;
  }
}

@keyframes sns-xmas-glow {
  0%, 100% {
    opacity: 0.4;
  }
  70% {
    opacity: 0.08;
  }
}

.sns-xmas-ornaments {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-ornaments-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.28));
}

.sns-xmas-ornament-sway {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-xmas-ornament-sway var(--sns-xmas-dur, 3.8s) ease-in-out var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-ornament-sway {
  animation: none !important;
}

@keyframes sns-xmas-ornament-sway {
  0%, 100% {
    transform: rotate(-3.2deg);
  }
  50% {
    transform: rotate(3.2deg);
  }
}

.sns-xmas-holly {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 18px rgba(250, 204, 21, 0.14),
    inset 0 0 8px rgba(220, 38, 38, 0.12),
    inset 0 1px 0 rgba(254, 240, 138, 0.38);
}

.sns-xmas-holly-corner {
  position: absolute;
  width: 40px;
  height: 40px;
  opacity: 0.9;
  shape-rendering: crispEdges;
}

.sns-xmas-holly-tr { top: 0; right: 0; }
.sns-xmas-holly-bl { bottom: 0; left: 0; }
.sns-xmas-holly-br { bottom: 0; right: 0; }

.sns-xmas-festive {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(250, 204, 21, 0.55);
  background: linear-gradient(
    180deg,
    rgba(254, 240, 138, 0.16) 0%,
    rgba(220, 38, 38, 0.05) 48%,
    rgba(153, 27, 27, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(254, 240, 138, 0.6),
    inset 0 0 14px rgba(220, 38, 38, 0.18);
}

.sns-xmas-festive-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 44%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(254, 240, 138, 0.36) 45%,
    rgba(255, 255, 255, 0.42) 55%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-xmas-sheen 4.4s ease-in-out infinite;
}

.sns-still .sns-xmas-festive-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-xmas-sheen {
  0%, 52% {
    left: -65%;
  }
  84%, 100% {
    left: 135%;
  }
}

.sns-xmas-santa-hat {
  position: absolute;
  top: -13px;
  right: -11px;
  transform: rotate(17deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.38));
}

.sns-xmas-santa-hat-svg {
  display: block;
}

.sns-xmas-hat-star {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-xmas-star-twinkle 2.4s ease-in-out infinite;
}

.sns-still .sns-xmas-hat-star {
  animation: none !important;
}

.sns-xmas-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-xmas-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-xmas-sparkle-twinkle var(--sns-xmas-dur, 2.8s) ease-in-out var(--sns-xmas-delay, 0s) infinite;
}

.sns-still .sns-xmas-sparkle {
  animation: none !important;
  opacity: 0.8;
}

@keyframes sns-xmas-sparkle-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 1;
    transform: scale(1.12);
  }
}

.sns-xmas-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-xmas-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-xmas-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-xmas-scene-far {
  transition: opacity 0.2s ease;
}

@media (max-width: 639px) {
  .sns-xmas-scene-far {
    display: none;
  }
}

.sns-xmas-star-twinkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-xmas-star-twinkle 2.2s ease-in-out infinite;
}

.sns-still .sns-xmas-star-twinkle {
  animation: none !important;
}

@keyframes sns-xmas-star-twinkle {
  0%, 100% {
    opacity: 1;
    filter: brightness(1.18);
  }
  50% {
    opacity: 0.58;
    filter: brightness(0.88);
  }
}

.sns-xmas-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-xmas-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-xmas-edge-bough {
  position: absolute;
  top: 0;
  width: 104px;
  height: 82px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.36));
}

.sns-xmas-edge-left { left: 0; }
.sns-xmas-edge-right { right: 0; }

.sns-xmas-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-xmas-sway 4.6s ease-in-out infinite;
}

.sns-still .sns-xmas-sway {
  animation: none !important;
}

@keyframes sns-xmas-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.7deg);
  }
}

@media (max-width: 639px) {
  .sns-xmas-edge-bough {
    width: 72px;
    height: 58px;
  }
}

.sns-xmas-magic-snow {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-xmas-magic-snow-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .sns-xmas-bulb,
  .sns-xmas-bulb-glow,
  .sns-xmas-ornament-sway,
  .sns-xmas-sparkle,
  .sns-xmas-sway,
  .sns-xmas-snow-drop,
  .sns-xmas-star-twinkle,
  .sns-xmas-hat-star,
  .sns-xmas-festive-sheen {
    animation: none !important;
  }
}
`.trim();var q={name:"christmas",mount(e,t){let r=[];r.push(e.injectStyles(Et));let o=P(e.resolveTargets(t.targets.candyCap),e.resolveTargets(t.targets["candy-cap"]),e.resolveTargets(t.targets.snowCap),e.resolveTargets(t.targets["snow-cap"]),e.getDataAttributeTargets("candy-cap"),e.getDataAttributeTargets("snow-cap")),s=P(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=P(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=P(e.resolveTargets(t.targets.ornaments),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("ornaments"),e.getDataAttributeTargets("icicles")),p=P(e.resolveTargets(t.targets.holly),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("holly"),e.getDataAttributeTargets("frost")),u=P(e.resolveTargets(t.targets.festive),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("festive"),e.getDataAttributeTargets("frozen")),c=P(e.resolveTargets(t.targets.santaHat),e.resolveTargets(t.targets["santa-hat"]),e.getDataAttributeTargets("santa-hat")),x=P(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),w=P(e.resolveTargets(t.targets.edgeNature),e.resolveTargets(t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return o.forEach((b,l)=>{r.push(ut(e,b,t.zIndex,l))}),s.forEach((b,l)=>{r.push(bt(e,b,t.lightColors,t.zIndex,l))}),n.forEach((b,l)=>{r.push(Mt(e,b,t.zIndex,l))}),a.forEach((b,l)=>{r.push(Ct(e,b,t.zIndex,l))}),p.forEach(b=>{r.push(gt(e,b,t.zIndex))}),u.forEach(b=>{r.push(mt(e,b,t.zIndex))}),c.forEach(b=>{r.push(vt(e,b,t.zIndex))}),x.forEach((b,l)=>{r.push(St(e,b,t.zIndex,l))}),w.forEach(b=>{r.push(ct(e,b,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.magicSnow)&&r.push(yt(e,t.zIndex)),()=>{for(let b=r.length-1;b>=0;b--)r[b]();r.length=0}}};var kt=["#f97316","#a855f7","#fb923c","#84cc16"];function _s(e,t,r,o,s,n){let a=Math.max(2,Math.round(o*2)),p=Math.round(t),u=Math.round(r);e.fillStyle=`rgba(30, 27, 75, ${n.toFixed(2)})`,e.fillRect(p-a,u,a*2,a*2),e.fillRect(p-a,u-a,Math.max(1,a*.5),a),e.fillRect(p+a*.5,u-a,Math.max(1,a*.5),a),s?(e.fillRect(p-a*3,u-a,a*2,a*2),e.fillRect(p-a*4,u-a*2,a,a*2),e.fillRect(p+a,u-a,a*2,a*2),e.fillRect(p+a*3,u-a*2,a,a*2)):(e.fillRect(p-a*3,u+a*.5,a*2,a*2),e.fillRect(p-a*4,u+a*1.5,a,a*1.5),e.fillRect(p+a,u+a*.5,a*2,a*2),e.fillRect(p+a*3,u+a*1.5,a,a*1.5)),e.fillStyle=`rgba(251, 146, 60, ${Math.min(1,n+.15).toFixed(2)})`,e.fillRect(p-a*.5,u+a*.5,Math.max(1,Math.floor(a*.4)),Math.max(1,Math.floor(a*.4))),e.fillRect(p+a*.2,u+a*.5,Math.max(1,Math.floor(a*.4)),Math.max(1,Math.floor(a*.4)))}function $t(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-hal-bats",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let o=e.doc.createElement("canvas");o.className="sns-hal-bats-canvas",o.setAttribute("aria-hidden","true"),r.appendChild(o),e.doc.body.appendChild(r);let s=o.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("hal-bats"),a=0,p=0,u=[],c=[],x=0,w=0,b=!1,l=d=>{let g=n()>.5?1:-1,f=40+n()*Math.max(160,p*.65),y=.8+n()*.9;return{x:d?g>0?-30:a+30:n()*a,y:f,vx:g*(48+n()*54),baseY:f,amp:10+n()*20,freq:1.2+n()*1.4,phase:n()*Math.PI*2,flapSpeed:6.5+n()*4.5,scale:y,alpha:.55+n()*.35}},C=d=>({x:n()*a,y:d?p+8+n()*24:n()*p,vx:(n()-.5)*18,vy:-(16+n()*28),size:n()>.45?3:2,color:kt[Math.floor(n()*kt.length)],phase:n()*Math.PI*2,alpha:.35+n()*.55}),m=()=>{let d=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,p=e.win.innerHeight||768,o.width=Math.round(a*d),o.height=Math.round(p*d),s.setTransform(d,0,0,d,0,0);let g=Math.max(6,Math.min(18,Math.round(a/120)));if(u.length<g)for(;u.length<g;)u.push(l(!1));else u.length>g&&(u=u.slice(0,g));let f=Math.max(24,Math.min(64,Math.round(a*p/22e3)));if(c.length<f)for(;c.length<f;)c.push(C(!1));else c.length>f&&(c=c.slice(0,f))};m(),e.win.addEventListener("resize",m,{passive:!0});let h=d=>{if(b)return;w===0&&(w=d);let g=Math.min(.05,(d-w)/1e3);w=d,s.clearRect(0,0,a,p);for(let f=0;f<c.length;f++){let y=c[f];if(y.phase+=g*1.8,y.x+=(y.vx+Math.sin(y.phase)*10)*g,y.y+=y.vy*g,y.y<-12){c[f]=C(!0);continue}y.x<-12?y.x=a+12:y.x>a+12&&(y.x=-12);let v=.65+.35*Math.sin(y.phase*1.5);s.globalAlpha=y.alpha*v,s.fillStyle=y.color,s.fillRect(Math.round(y.x),Math.round(y.y),y.size,y.size)}s.globalAlpha=1;for(let f=0;f<u.length;f++){let y=u[f];if(y.x+=y.vx*g,y.phase+=g*y.freq,y.y=y.baseY+Math.sin(y.phase)*y.amp,y.vx>0&&y.x>a+40||y.vx<0&&y.x<-40){u[f]=l(!0);continue}let v=Math.sin(d*.001*y.flapSpeed+y.phase)>0;_s(s,y.x,y.y,y.scale,v,y.alpha)}x=e.win.requestAnimationFrame(h)};return x=e.win.requestAnimationFrame(h),()=>{b=!0,e.win.cancelAnimationFrame(x),e.win.removeEventListener("resize",m),r.remove()}}function Vs(e,t){let r=Math.max(40,Math.round(e)),o=Math.min(18,r*.06),s=Math.max(24,r-o*2),n=$(Math.round(s/46),2,16),a=s/n,p=[],u=18;for(let c=0;c<n;c++){if(t()<.16&&n>2)continue;let x=t()>.35,w=Math.round(12+t()*(x?22:14));u=Math.max(u,w+(x?10:4)),p.push({x:Math.round(o+c*a+a*(.2+t()*.6)),length:w,hasSpider:x,duration:2.8+t()*2.2,delay:-(t()*3.5)})}return{width:r,height:Math.ceil(u+6),drips:p}}function Lt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-cobwebs sns-still":"sns-hal-cobwebs",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-hal-cobwebs-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g");a.appendChild(p),n.appendChild(a),t.appendChild(n);let u=x=>{let w=t,b=x.width||w.offsetWidth||0;if(b<40)return;let l=e.createRng(`hal-cobwebs:${o}`),C=Vs(b,l);for(a.setAttribute("viewBox",`0 0 ${C.width} ${C.height}`),a.style.height=`${C.height}px`;p.firstChild;)p.removeChild(p.firstChild);p.appendChild(i(e.doc,"rect",{x:Math.min(12,C.width*.04),y:0,width:Math.max(16,C.width-Math.min(24,C.width*.08)),height:1,fill:"#e2e8f0",opacity:"0.45"}));for(let m of C.drips){let h=i(e.doc,"g",{class:"sns-hal-spider-bob"});if(h.style.setProperty("--sns-dur",`${m.duration.toFixed(2)}s`),h.style.setProperty("--sns-delay",`${m.delay.toFixed(2)}s`),h.appendChild(i(e.doc,"rect",{x:m.x,y:0,width:1,height:m.length,fill:"#e2e8f0",opacity:"0.75"})),m.hasSpider){let d=m.length,g=[[-5,d-2,2,1],[-4,d-1,2,1],[-5,d+1,2,1],[-4,d+2,2,1],[4,d-2,2,1],[3,d-1,2,1],[4,d+1,2,1],[3,d+2,2,1]];for(let[f,y,v,M]of g)h.appendChild(i(e.doc,"rect",{x:m.x+f,y,width:v,height:M,fill:"#1f2937"}));h.appendChild(i(e.doc,"rect",{x:m.x-2,y:d-2,width:5,height:5,fill:"#0f172a"})),h.appendChild(i(e.doc,"rect",{x:m.x-1,y:d+1,width:1,height:1,fill:"#a3e635"})),h.appendChild(i(e.doc,"rect",{x:m.x+1,y:d+1,width:1,height:1,fill:"#a3e635"}))}else h.appendChild(i(e.doc,"rect",{x:m.x-1,y:m.length,width:3,height:3,fill:"#e2e8f0",opacity:"0.7"}));p.appendChild(h)}},c=e.observeResize(t,u);return()=>{c(),n.remove(),s()}}function $e(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function At(e,t,r){let o=i(e,"svg",{class:`sns-hal-edge-corner sns-hal-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 104 82",width:"104",height:"82",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(104 0) scale(-1 1)"}:{}),n=i(e,"g",{stroke:"#e2e8f0","stroke-width":"1",fill:"none",opacity:"0.42"}),a=[[0,0,82,10],[0,0,68,34],[0,0,50,54],[0,0,28,68],[0,0,8,76]];for(let[c,x,w,b]of a)n.appendChild(i(e,"line",{x1:c,y1:x,x2:w,y2:b}));let p=["M 22 3 Q 19 10, 19 10 Q 14 15, 14 15 Q 8 19, 8 19 Q 2 22, 2 22","M 44 6 Q 38 19, 38 19 Q 28 29, 28 29 Q 16 37, 16 37 Q 4 42, 4 42","M 66 8 Q 56 28, 56 28 Q 41 44, 41 44 Q 23 56, 23 56 Q 6 62, 6 62"];for(let c of p)n.appendChild(i(e,"path",{d:c}));s.appendChild(n);let u=i(e,"g",{class:"sns-hal-sway"});return $e(e,u,[[0,0,16,6,"#1f2937"],[14,4,16,4,"#1f2937"],[28,6,18,4,"#0f172a"],[44,8,14,4,"#1f2937"],[56,10,12,2,"#0f172a"],[66,8,10,2,"#1f2937"],[74,6,8,2,"#334155"],[4,2,10,2,"#3b0764"],[20,6,8,2,"#581c87"],[36,8,8,2,"#3b0764"],[14,8,4,12,"#0f172a"],[16,18,4,10,"#1f2937"],[18,26,2,10,"#0f172a"],[20,22,8,2,"#1f2937"],[26,20,6,2,"#334155"],[46,12,4,8,"#0f172a"],[48,18,4,6,"#1f2937"],[52,20,6,2,"#0f172a"]]),$e(e,u,[[62,12,1,18,"#e2e8f0"],[59,30,7,5,"#0f172a"],[57,29,2,1,"#1f2937"],[66,29,2,1,"#1f2937"],[57,34,2,1,"#1f2937"],[66,34,2,1,"#1f2937"],[60,33,1,1,"#f97316"],[64,33,1,1,"#f97316"]]),$e(e,u,[[30,0,8,6,"#0f172a"],[26,-2,6,6,"#0f172a"],[24,0,2,2,"#f97316"],[28,0,1,1,"#a3e635"],[36,2,6,4,"#1e1b4b"],[30,6,2,2,"#0f172a"],[34,6,2,2,"#0f172a"]]),s.appendChild(u),o.appendChild(s),o}function Pt(e,t,r){let o=t===e.doc.body||t===e.doc.documentElement,s=o?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=o?"sns-hal-edge-nature sns-hal-edge-nature-fixed":"sns-hal-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(At(e.doc,"left",e.reducedMotion)),n.appendChild(At(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}function Us(e,t,r,o){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,o/2)),a=$(F(s.borderTopLeftRadius,0),0,n),p=$(F(s.borderTopRightRadius,0),0,n);return[a,p]}function Qs(e,t,r,o){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-o&&o>0){let s=e-(t-o);return o-Math.sqrt(Math.max(0,o*o-s*s))}return 0}function Xs(e,t,r,o,s){let a=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),u=a<=p+16,c=Math.min(u?p*.28:Math.max(r,o)*.72,10),x=u?a*.12:r>2?Math.max(0,r*.16):0,w=u?a*.12:o>2?Math.max(0,o*.16):0,b=Math.floor(x/2)*2,l=Math.ceil((a-w)/2)*2,C=Math.max(8,l-b),m=Math.max(4,Math.floor(C/2)),h=3,d=s()*Math.PI*2,g=[];for(let L=0;L<m;L++){let S=(L+.5)/m,R=Math.pow(Math.sin(S*Math.PI),.45),D=.45+.55*Math.sin(S*Math.PI*2*1.8+d),T=Math.round((.4+.6*D)*h*(.45+.55*R));g.push($(T,1,h))}for(let L=1;L<m;L++)g[L]>g[L-1]+1&&(g[L]=g[L-1]+1);for(let L=m-2;L>=0;L--)g[L]>g[L+1]+1&&(g[L]=g[L+1]+1);let f=new Array(m).fill(1),y=u?1:$(Math.floor(m/12),2,14);for(let L=0;L<y;L++){let S=Math.floor((L+.25+s()*.5)/y*m),R=3+Math.floor(s()*(u?3:5));S>=1&&S<m-1&&(f[S]=Math.max(f[S],R),S-1>=0&&(f[S-1]=Math.max(f[S-1],Math.max(2,R-2))),S+1<m&&(f[S+1]=Math.max(f[S+1],Math.max(2,R-2))))}m>=4&&(g[0]=Math.min(g[0],1),g[m-1]=Math.min(g[m-1],1),f[0]=1,f[m-1]=1);let v=[],M=0,E=2;for(let L=0;L<m;L++){let S=b+L*2,R=S+2/2,D=Qs($(R,0,a),a,r,o),T=Math.round(Math.min(D,c)/2)*2,z=T-g[L]*2,I=T+f[L]*2;z<M&&(M=z),I>E&&(E=I),v.push({x:S,topY:z,bottomY:I,dripRows:f[L]})}let k=Math.ceil(Math.abs(M))+2,A=Math.ceil(E+k+2);return{cols:v,px:2,overhangTop:k,viewHeight:A}}function Rt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-goo-cap sns-still":"sns-hal-goo-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-hal-goo-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g"),c=i(e.doc,"g");a.appendChild(p),a.appendChild(u),a.appendChild(c),n.appendChild(a),t.appendChild(n);let x=b=>{let l=t,C=b.width||l.offsetWidth||0,m=b.height||l.offsetHeight||0;if(C<20||m<14)return;let[h,d]=Us(e.win,t,C,m),g=e.createRng(`hal-goo-cap:${o}`),f=o%2===1,{cols:y,px:v,overhangTop:M,viewHeight:E}=Xs(C,m,h,d,g),k=f?"#84cc16":"#7e22ce",A=f?"#4d7c0f":"#3b0764",L=f?"#a3e635":"#a855f7",S=f?"#a3e635":"#c084fc";for(a.setAttribute("viewBox",`0 ${-M} ${C} ${E}`),a.style.left="0px",a.style.top=`${-M}px`,a.style.width=`${C}px`,a.style.height=`${E}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let R of y)p.appendChild(i(e.doc,"rect",{x:R.x,y:R.topY,width:v,height:R.bottomY-R.topY,fill:k})),u.appendChild(i(e.doc,"rect",{x:R.x,y:R.bottomY-v,width:v,height:v,fill:A})),c.appendChild(i(e.doc,"rect",{x:R.x,y:R.topY,width:v,height:v,fill:L}));if(!e.reducedMotion&&C>=90){let R=y.filter(T=>T.dripRows>=4),D=Math.min(3,Math.max(1,R.length>0?Math.floor(C/180):0));for(let T=0;T<D;T++){let z=R[Math.floor(g()*R.length)];if(!z)continue;let I=i(e.doc,"rect",{class:"sns-hal-goo-drip",x:z.x,y:z.bottomY,width:v,height:3,fill:S});I.style.setProperty("--sns-dur",`${(3.6+g()*2.4).toFixed(2)}s`),I.style.setProperty("--sns-delay",`${(-g()*4.5).toFixed(2)}s`),c.appendChild(I)}}},w=e.observeResize(t,x);return()=>{w(),n.remove(),s()}}var qs=["#f97316","#a855f7","#84cc16","#fde047"];function Ks(e){return!e||e.length!==B.length?!1:e.every((t,r)=>t.toLowerCase()===B[r].toLowerCase())}function Zs(e,t=.45){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#1e1b4b";let o=parseInt(r[1],16),s=Math.max(0,Math.round((o>>16&255)*t)),n=Math.max(0,Math.round((o>>8&255)*t)),a=Math.max(0,Math.round((o&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function js(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),a=Math.max(40,s-n*2),p=t.length===0||Ks(t)?qs:t,u=Math.max(1,Math.round(a/116)),c=a/u,x=4,w=[];for(let h=n;h<s-n;h+=2){let d=(h-n)%c/c,g=Math.round(Math.sin(d*Math.PI)*x/2)*2;w.push({x:h,y:g})}let b=$(s<360?34:38,30,44),l=Math.max(3,Math.floor(a/b)),C=a/l,m=[];for(let h=0;h<l;h++){let d=Math.round((n+C*(h+.5))/2)*2,g=(d-n)%c/c,f=Math.round(Math.sin(g*Math.PI)*x/2)*2,y=p[h%p.length];m.push({x:d,y:f,color:y,outline:Zs(y,.45),duration:1.8+r()*1.8,delay:-(r()*3.5)})}return{width:s,height:24,wirePixels:w,bulbs:m}}function Tt(e,t,r,o,s){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-hal-lights sns-still":"sns-hal-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o);let p=i(e.doc,"svg",{class:"sns-hal-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(u),p.appendChild(c),a.appendChild(p),t.appendChild(a);let x=b=>{let l=t,C=b.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`hal-lights:${s}`),h=js(C,r,m);for(p.setAttribute("viewBox",`0 0 ${h.width} ${h.height}`),p.style.width=`${h.width}px`,p.style.height=`${h.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d of h.wirePixels)u.appendChild(i(e.doc,"rect",{x:d.x,y:d.y,width:2,height:2,fill:"#1f2937"}));for(let d of h.bulbs){let g=i(e.doc,"g",{class:"sns-hal-bulb-group",transform:`translate(${d.x} ${d.y})`});g.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#0f172a"})),g.appendChild(i(e.doc,"rect",{class:"sns-hal-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:d.color,opacity:"0.3"})),g.appendChild(i(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:d.outline}));let f=i(e.doc,"g",{class:"sns-hal-bulb"});f.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(248,250,252,0.85)"})),g.appendChild(f),c.appendChild(g)}},w=e.observeResize(t,x);return()=>{w(),a.remove(),n()}}function Js(e,t){let r=Math.max(320,Math.round(e)),o=20,s=92,n=s-o,a=8,p=Math.ceil(r/a)+1,u=[],c=2;for(let m=0;m<p;m++){let h=t();h<.28?c=Math.max(0,c-1):h>.72&&(c=Math.min(5,c+1)),u.push({x:m*a,w:a,h:c*2})}let x=$(Math.floor(r/74),5,24),w=r/x,b=[],l=!1,C=!1;for(let m=0;m<x;m++){let h=w*m+w*(.2+t()*.6),g=Math.abs(h/r-.5)*2>.78,f;if(!l&&m===Math.floor(x*.52))f="cat",l=!0;else if(!C&&m===Math.floor(x*.28))f="ghost",C=!0;else{let v=t();v<.22?f="deadTree":v<.42?f="pumpkin":v<.62?f="gravestone":v<.8?f="fence":f="ghost"}let y=f==="deadTree"?.92+t()*.25:f==="pumpkin"?.9+t()*.25:.9+t()*.18;b.push({kind:f,x:Math.round(h),scale:Number(y.toFixed(2)),variant:Math.floor(t()*4),far:g})}return{width:r,height:s,groundY:n,groundSteps:u,props:b}}function V(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function er(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${r}) scale(${o*(s%2===0?1:-1)} ${o})`});return V(e,a,[[-12,-2,24,2,"rgba(15, 23, 42, 0.35)"],[-5,-10,10,10,"#1f2937"],[-3,-10,2,10,"#3b0764"],[-4,-22,8,12,"#0f172a"],[-2,-22,2,12,"#1f2937"],[-2,-36,6,14,"#0f172a"],[0,-44,4,8,"#1f2937"],[-12,-26,8,3,"#0f172a"],[-16,-32,6,3,"#1f2937"],[-18,-38,3,6,"#0f172a"],[-10,-34,3,6,"#0f172a"],[4,-30,10,3,"#0f172a"],[12,-36,6,3,"#1f2937"],[16,-42,3,6,"#0f172a"],[-8,-44,8,3,"#1f2937"],[-10,-50,3,6,"#0f172a"],[4,-46,6,3,"#0f172a"],[8,-52,3,6,"#1f2937"],...s===0?[[-1,-18,2,2,"#fde047"],[2,-18,2,2,"#fde047"]]:[]]),a}function tr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-hal-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return V(e,n,[[-16,-16,32,2,"#1f2937"],[-16,-8,32,2,"#1f2937"],[-14,-22,2,22,"#0f172a"],[-15,-24,4,2,"#334155"],[-7,-20,2,20,"#0f172a"],[-8,-22,4,2,"#334155"],[0,-22,2,22,"#0f172a"],[-1,-24,4,2,"#334155"],[7,-20,2,20,"#0f172a"],[6,-22,4,2,"#334155"],[14,-22,2,22,"#0f172a"],[13,-24,4,2,"#334155"]]),n}function nr(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});V(e,a,[[-10,-2,20,2,"rgba(15, 23, 42, 0.32)"],[-1,-18,3,4,"#4ade80"],[1,-20,2,2,"#166534"],[-9,-12,18,10,"#ea580c"],[-7,-14,14,12,"#f97316"],[-3,-14,6,12,"#fb923c"],[-9,-10,2,6,"#c2410c"],[7,-10,2,6,"#c2410c"]]);let p=i(e,"g",{class:"sns-hal-pumpkin-glow"});return V(e,p,[[-5,-10,3,2,"#fde047"],[2,-10,3,2,"#fde047"],...s%2===0?[[-5,-5,10,2,"#fde047"],[-3,-3,2,1,"#ea580c"],[1,-3,2,1,"#ea580c"]]:[[-4,-6,8,2,"#fef08a"],[-2,-4,4,2,"#fde047"]]]),a.appendChild(p),a}function sr(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return V(e,a,[[-10,-2,20,2,"rgba(15, 23, 42, 0.32)"],[-8,-18,16,18,"#475569"],[-6,-22,12,4,"#64748b"],[-4,-24,8,2,"#94a3b8"],[-1,-18,2,8,"#1e293b"],[-4,-15,8,2,"#1e293b"],[-8,-18,4,2,"#84cc16"],[4,-8,4,2,"#4ade80"],[-6,-4,6,2,"#84cc16"],...s===1?[[-10,-4,4,4,"#334155"]]:[]]),a}function rr(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${r-18-s%2*8}) scale(${o})`}),p=i(e,"g",{class:"sns-hal-ghost-float"});return p.style.setProperty("--sns-dur",`${(3.2+s%3*.6).toFixed(2)}s`),p.style.setProperty("--sns-delay",`${(-s*.9).toFixed(2)}s`),V(e,p,[[-4,-14,8,2,"#f8fafc"],[-6,-12,12,10,"#f8fafc"],[-6,-2,3,3,"#e2e8f0"],[-1,-2,3,2,"#e2e8f0"],[3,-2,3,3,"#e2e8f0"],[-8,-8,2,4,"#f8fafc"],[6,-8,2,4,"#f8fafc"],[-3,-9,2,2,"#1e1b4b"],[1,-9,2,2,"#1e1b4b"],[-1,-6,2,2,"#3b0764"]]),a.appendChild(p),a}function ar(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-hal-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return V(e,n,[[-8,-2,16,2,"rgba(15, 23, 42, 0.36)"],[6,-6,4,2,"#0f172a"],[8,-12,2,6,"#0f172a"],[6,-14,2,2,"#0f172a"],[-4,-12,10,12,"#0f172a"],[-2,-14,8,2,"#1f2937"],[-6,-20,8,8,"#0f172a"],[-6,-23,2,3,"#0f172a"],[0,-23,2,3,"#0f172a"],[-4,-17,2,2,"#a3e635"],[-1,-17,2,2,"#a3e635"],[-4,-12,8,2,"#7e22ce"]]),n}function zt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-scene sns-hal-scene-overlay sns-still":"sns-hal-scene sns-hal-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-hal-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||800;if(w<80)return;let b=e.createRng(`hal-scene:${o}`),l=Js(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=i(e.doc,"g",{opacity:"0.24"});C.appendChild(i(e.doc,"rect",{x:0,y:l.groundY-12,width:l.width,height:16,fill:"#581c87"})),a.appendChild(C);let m=i(e.doc,"g");for(let d of l.props)d.kind==="deadTree"?m.appendChild(er(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):d.kind==="fence"?m.appendChild(tr(e.doc,d.x,l.groundY+2,d.scale,d.far)):d.kind==="pumpkin"?m.appendChild(nr(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):d.kind==="gravestone"?m.appendChild(sr(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):d.kind==="ghost"?m.appendChild(rr(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):m.appendChild(ar(e.doc,d.x,l.groundY+2,d.scale,d.far));a.appendChild(m);let h=i(e.doc,"g");h.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#1e1b4b"}));for(let d of l.groundSteps)d.h>0&&(h.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:d.h+2,fill:"#3b0764"})),h.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:2,fill:"#581c87"})));h.appendChild(i(e.doc,"rect",{x:0,y:l.height-4,width:l.width,height:4,fill:"#0f172a"})),a.appendChild(h)},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var It=["#f97316","#a855f7","#84cc16","#fb923c","#4ade80"];function Dt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-sparkles sns-still":"sns-hal-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let a=i(e.doc,"svg",{class:"sns-hal-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||0,b=c.height||x.offsetHeight||0;if(w<40||b<24)return;let l=e.createRng(`hal-sparkles:${o}`),C=$(Math.round(w*b/21e3),4,14);for(a.setAttribute("viewBox",`0 0 ${w} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let m=0;m<C;m++){let h=l(),d,g;h<.35?(d=18+l()*(w-36),g=10+l()*Math.min(48,b*.26)):h<.68?(d=14+l()*Math.min(92,w*.17),g=18+l()*(b-36)):(d=w-14-l()*Math.min(92,w*.17),g=18+l()*(b-36));let f=3+l()*4.2,y=2.4+l()*2.6,v=-(l()*4.5),M=It[Math.floor(l()*It.length)],E=i(e.doc,"path",{class:"sns-hal-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:M,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${y.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),a.appendChild(E)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}function Yt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-hal-spooky-glass sns-still":"sns-hal-spooky-glass",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-hal-spooky-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}var Ft=`
.sns-hal-goo-cap,
.sns-hal-lights,
.sns-hal-scene,
.sns-hal-bats,
.sns-hal-cobwebs,
.sns-hal-web-corners,
.sns-hal-spooky-glass,
.sns-hal-witch-hat,
.sns-hal-sparkles,
.sns-hal-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-hal-goo-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-hal-goo-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(30, 27, 75, 0.45));
}

.sns-hal-goo-drip {
  animation: sns-hal-goo-drip var(--sns-dur, 4.2s) ease-in var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-goo-drip {
  animation: none !important;
  opacity: 0.7;
}

@keyframes sns-hal-goo-drip {
  0%, 24% {
    opacity: 0;
    transform: translateY(0px);
  }
  34% {
    opacity: 0.95;
    transform: translateY(2px);
  }
  82% {
    opacity: 0.65;
    transform: translateY(16px);
  }
  100% {
    opacity: 0;
    transform: translateY(22px);
  }
}

.sns-hal-cobwebs {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-hal-cobwebs-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.35));
}

.sns-hal-spider-bob {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-hal-spider-bob var(--sns-dur, 3.6s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-spider-bob {
  animation: none !important;
}

@keyframes sns-hal-spider-bob {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(4px);
  }
}

.sns-hal-web-corners {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 22px rgba(88, 28, 135, 0.28),
    inset 0 1px 0 rgba(168, 85, 247, 0.32);
}

.sns-hal-web-corner {
  position: absolute;
  width: 44px;
  height: 44px;
  opacity: 0.72;
}

.sns-hal-web-tl { top: 0; left: 0; }
.sns-hal-web-tr { top: 0; right: 0; }
.sns-hal-web-bl { bottom: 0; left: 0; }
.sns-hal-web-br { bottom: 0; right: 0; }

.sns-hal-witch-hat {
  position: absolute;
  top: -17px;
  right: -12px;
  transform: rotate(15deg);
  transform-origin: center bottom;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.5));
}

.sns-hal-witch-hat-svg {
  display: block;
}

.sns-hal-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-hal-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-hal-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-hal-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-sparkle {
  animation: none !important;
  opacity: 0.75;
}

@keyframes sns-hal-sparkle-twinkle {
  0%, 100% {
    opacity: 0.14;
    transform: scale(0.5);
  }
  50% {
    opacity: 0.98;
    transform: scale(1.12);
  }
}

.sns-hal-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-hal-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-hal-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-hal-bulb {
  animation: sns-hal-flicker var(--sns-dur, 2.4s) step-end var(--sns-delay, 0s) infinite;
}

.sns-hal-bulb-glow {
  animation: sns-hal-glow var(--sns-dur, 2.4s) step-end var(--sns-delay, 0s) infinite;
}

.sns-still .sns-hal-bulb,
.sns-still .sns-hal-bulb-glow {
  animation: none !important;
}

@keyframes sns-hal-flicker {
  0%, 100% {
    opacity: 1;
  }
  42% {
    opacity: 0.45;
  }
  46% {
    opacity: 1;
  }
  74% {
    opacity: 0.28;
  }
  78% {
    opacity: 0.92;
  }
}

@keyframes sns-hal-glow {
  0%, 100% {
    opacity: 0.36;
  }
  42% {
    opacity: 0.08;
  }
  46% {
    opacity: 0.34;
  }
  74% {
    opacity: 0.04;
  }
  78% {
    opacity: 0.3;
  }
}

.sns-hal-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-hal-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-hal-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-hal-scene-far {
  transition: opacity 0.2s ease;
}

.sns-hal-ghost-float {
  animation: sns-hal-ghost-float var(--sns-dur, 3.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-hal-pumpkin-glow {
  animation: sns-hal-pumpkin-glow 2.6s ease-in-out infinite;
}

.sns-still .sns-hal-ghost-float,
.sns-still .sns-hal-pumpkin-glow {
  animation: none !important;
}

@keyframes sns-hal-ghost-float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes sns-hal-pumpkin-glow {
  0%, 100% {
    opacity: 1;
    filter: brightness(1.1);
  }
  50% {
    opacity: 0.72;
    filter: brightness(0.92);
  }
}

@media (max-width: 639px) {
  .sns-hal-scene-far {
    display: none;
  }
}

.sns-hal-bats {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-hal-bats-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-hal-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-hal-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-hal-edge-corner {
  position: absolute;
  top: 0;
  width: 104px;
  height: 82px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.5));
}

.sns-hal-edge-left {
  left: 0;
}

.sns-hal-edge-right {
  right: 0;
}

.sns-hal-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-hal-sway 5.2s ease-in-out infinite;
}

.sns-still .sns-hal-sway {
  animation: none !important;
}

@keyframes sns-hal-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.4deg);
  }
}

@media (max-width: 639px) {
  .sns-hal-edge-corner {
    width: 72px;
    height: 58px;
  }
}

.sns-hal-spooky-glass {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(168, 85, 247, 0.55);
  background: linear-gradient(
    180deg,
    rgba(88, 28, 135, 0.24) 0%,
    rgba(30, 27, 75, 0.14) 48%,
    rgba(234, 88, 12, 0.12) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(251, 146, 60, 0.4),
    inset 0 0 16px rgba(126, 34, 206, 0.32);
}

.sns-hal-spooky-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(168, 85, 247, 0.26) 40%,
    rgba(251, 146, 60, 0.2) 55%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-hal-ghost-sheen 5.4s ease-in-out infinite;
}

.sns-still .sns-hal-spooky-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-hal-ghost-sheen {
  0%, 52% {
    left: -65%;
  }
  86%, 100% {
    left: 135%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-hal-goo-drip,
  .sns-hal-spider-bob,
  .sns-hal-bulb,
  .sns-hal-bulb-glow,
  .sns-hal-sparkle,
  .sns-hal-sway,
  .sns-hal-ghost-float,
  .sns-hal-pumpkin-glow,
  .sns-hal-spooky-sheen {
    animation: none !important;
  }
}
`.trim();function or(e,t,r){let o=i(e,"g",{stroke:"#e2e8f0","stroke-width":"1",fill:"none",opacity:String(r)}),s=[[0,0,42,4],[0,0,38,18],[0,0,29,29],[0,0,18,38],[0,0,4,42]];for(let[a,p,u,c]of s)o.appendChild(i(e,"line",{x1:a,y1:p,x2:u,y2:c}));let n=["M 11 1 Q 10 5, 10 5 Q 7 8, 8 8 Q 5 10, 5 10 Q 1 11, 1 11","M 21 2 Q 19 9, 19 9 Q 14 14, 15 15 Q 9 19, 9 19 Q 2 21, 2 21","M 32 3 Q 28 14, 29 14 Q 21 21, 22 22 Q 14 28, 14 29 Q 3 32, 3 32"];for(let a of n)o.appendChild(i(e,"path",{d:a}));t.appendChild(o)}function Gt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-hal-web-corners",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(a,p,u)=>{let c=i(e.doc,"svg",{class:`sns-hal-web-corner sns-hal-web-${a}`,viewBox:"0 0 44 44",focusable:"false","aria-hidden":"true"}),x=i(e.doc,"g",p?{transform:p}:{});return or(e.doc,x,u),c.appendChild(x),c};return s.appendChild(n("tr","translate(44 0) scale(-1 1)",.62)),s.appendChild(n("bl","translate(0 44) scale(1 -1)",.48)),s.appendChild(n("br","translate(44 44) scale(-1 -1)",.56)),t.appendChild(s),()=>{s.remove(),o()}}function Ht(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-hal-witch-hat",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-hal-witch-hat-svg",viewBox:"0 0 42 36",width:"30",height:"26",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"ellipse",{cx:"20",cy:"29",rx:"17",ry:"4.5",fill:"#1e1b4b"})),n.appendChild(i(e.doc,"ellipse",{cx:"20",cy:"28",rx:"15.5",ry:"3.2",fill:"#0f172a"})),n.appendChild(i(e.doc,"path",{d:"M 10 28 C 12 18, 16 10, 22 4 C 24 2, 29 3, 28 7 C 27 8.5, 25 8.5, 24.5 11 C 25.5 16, 27.5 22, 30 28 Z",fill:"#1f2937"})),n.appendChild(i(e.doc,"path",{d:"M 14 24 C 16 17, 18.5 11, 22.5 6.5",fill:"none",stroke:"rgba(168, 85, 247, 0.45)","stroke-width":"1.6","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 22 28 C 23 22, 23 16, 23.5 12 C 25.5 17, 27 22, 29 28 Z",fill:"#0f172a",opacity:"0.7"})),n.appendChild(i(e.doc,"path",{d:"M 10.8 24.5 Q 20 27.2 29.2 24.5 L 30 28 Q 20 30.8 10 28 Z",fill:"#7e22ce"})),n.appendChild(i(e.doc,"rect",{x:"17.2",y:"24.8",width:"5.8",height:"4.6",rx:"0.8",fill:"#fbbf24"})),n.appendChild(i(e.doc,"rect",{x:"18.8",y:"26.1",width:"2.6",height:"2",rx:"0.3",fill:"#3b0764"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}var K={name:"halloween",mount(e,t){let r=[];r.push(e.injectStyles(Ft));let o=P(e.resolveTargets(t.targets.gooCap??t.targets["goo-cap"]),e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("goo-cap"),e.getDataAttributeTargets("snow-cap")),s=P(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=P(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=P(e.resolveTargets(t.targets.spiders),e.resolveTargets(t.targets.cobwebs),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("spiders"),e.getDataAttributeTargets("cobwebs"),e.getDataAttributeTargets("icicles")),p=P(e.resolveTargets(t.targets.webs),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("webs"),e.getDataAttributeTargets("frost")),u=P(e.resolveTargets(t.targets.spooky),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("spooky"),e.getDataAttributeTargets("frozen")),c=P(e.resolveTargets(t.targets.witchHat??t.targets["witch-hat"]),e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("witch-hat"),e.getDataAttributeTargets("santa-hat")),x=P(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),w=P(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return o.forEach((b,l)=>{r.push(Rt(e,b,t.zIndex,l))}),s.forEach((b,l)=>{r.push(Tt(e,b,t.lightColors,t.zIndex,l))}),n.forEach((b,l)=>{r.push(zt(e,b,t.zIndex,l))}),a.forEach((b,l)=>{r.push(Lt(e,b,t.zIndex,l))}),p.forEach(b=>{r.push(Gt(e,b,t.zIndex))}),u.forEach(b=>{r.push(Yt(e,b,t.zIndex))}),c.forEach(b=>{r.push(Ht(e,b,t.zIndex))}),x.forEach((b,l)=>{r.push(Dt(e,b,t.zIndex,l))}),w.forEach(b=>{r.push(Pt(e,b,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.bats)&&r.push($t(e,t.zIndex)),()=>{for(let b=r.length-1;b>=0;b--)r[b]();r.length=0}}};function Le(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function Nt(e,t,r){let o=i(e,"svg",{class:`sns-rain-edge-bough sns-rain-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 96 76",width:"96",height:"76",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(96 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-rain-sway"});Le(e,n,[[0,0,14,4,"#334155"],[12,2,16,4,"#334155"],[26,6,16,2,"#475569"],[40,8,16,2,"#15803d"],[54,12,14,2,"#15803d"],[66,16,12,2,"#16a34a"],[16,6,2,14,"#15803d"],[18,20,2,14,"#16a34a"],[20,34,2,10,"#16a34a"],[6,4,2,18,"#15803d"],[8,22,2,16,"#16a34a"]]),Le(e,n,[[0,4,22,6,"#15803d"],[2,10,18,4,"#16a34a"],[4,14,12,4,"#4ade80"],[22,8,18,6,"#15803d"],[24,14,14,4,"#16a34a"],[28,18,8,2,"#4ade80"],[40,10,18,6,"#15803d"],[44,16,14,4,"#16a34a"],[56,14,16,6,"#16a34a"],[60,20,12,2,"#4ade80"],[70,18,8,4,"#4ade80"],[2,18,6,4,"#15803d"],[10,20,6,4,"#16a34a"],[4,26,6,4,"#16a34a"],[10,30,6,4,"#4ade80"],[14,14,6,4,"#15803d"],[20,22,6,4,"#16a34a"],[14,28,6,4,"#16a34a"],[22,34,6,4,"#4ade80"],[16,40,6,4,"#4ade80"]]),Le(e,n,[[4,4,14,2,"#5eead4"],[26,8,12,2,"#7dd3fc"],[44,10,12,2,"#5eead4"],[60,14,8,2,"#7dd3fc"]]);let a=[[8,38,"2.8s","-0.6s"],[20,44,"3.4s","-1.8s"],[52,20,"3.1s","-2.4s"],[72,22,"2.6s","-1.1s"]];for(let[p,u,c,x]of a){let w=i(e,"g",{class:r?"":"sns-rain-drip"});r||(w.style.setProperty("--sns-rain-dur",c),w.style.setProperty("--sns-rain-delay",x)),w.appendChild(i(e,"rect",{x:p,y:u,width:2,height:6,fill:"#38bdf8"})),w.appendChild(i(e,"rect",{x:p,y:u,width:2,height:2,fill:"#f8fafc"})),n.appendChild(w)}return s.appendChild(n),o.appendChild(s),o}function Ot(e,t,r){let o=t===e.doc.body||t===e.doc.documentElement,s=o?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=o?"sns-rain-edge-nature sns-rain-edge-nature-fixed":"sns-rain-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(Nt(e.doc,"left",e.reducedMotion)),n.appendChild(Nt(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}var Bt=["#fbbf24","#38bdf8","#5eead4","#fde68a"],Wt=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function ir(e){return!e||e.length===0?[...Bt]:e.length===Wt.length&&e.every((r,o)=>r.toLowerCase()===Wt[o])?[...Bt]:e}function lr(e,t=.5){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#1e293b";let o=parseInt(r[1],16),s=Math.max(0,Math.round((o>>16&255)*t)),n=Math.max(0,Math.round((o>>8&255)*t)),a=Math.max(0,Math.round((o&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function dr(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),a=Math.max(40,s-n*2),p=Math.max(1,Math.round(a/124)),u=a/p,c=4,x=[];for(let h=n;h<s-n;h+=2){let d=(h-n)%u/u,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2;x.push({x:h,y:f})}let w=ir(t),b=$(s<360?36:42,32,48),l=Math.max(3,Math.floor(a/b)),C=a/l,m=[];for(let h=0;h<l;h++){let d=Math.round((n+C*(h+.5))/2)*2,g=(d-n)%u/u,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,y=w[h%w.length];m.push({x:d,y:f,color:y,outline:lr(y,.48),duration:2.2+r()*1.8,delay:-(r()*3.6)})}return{width:s,height:26,wirePixels:x,bulbs:m}}function _t(e,t,r,o,s){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-rain-lights sns-still":"sns-rain-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o);let p=i(e.doc,"svg",{class:"sns-rain-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(u),p.appendChild(c),a.appendChild(p),t.appendChild(a);let x=b=>{let l=t,C=b.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`rain-lights:${s}`),h=dr(C,r,m);for(p.setAttribute("viewBox",`0 0 ${h.width} ${h.height}`),p.style.width=`${h.width}px`,p.style.height=`${h.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d of h.wirePixels)u.appendChild(i(e.doc,"rect",{x:d.x,y:d.y,width:2,height:2,fill:"#1e293b"}));for(let d of h.bulbs){let g=i(e.doc,"g",{class:"sns-rain-bulb-group",transform:`translate(${d.x} ${d.y})`});g.style.setProperty("--sns-rain-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-rain-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-1,y:2,width:2,height:2,fill:"#334155"})),g.appendChild(i(e.doc,"rect",{x:-4,y:4,width:8,height:2,fill:"#1e293b"})),g.appendChild(i(e.doc,"rect",{class:"sns-rain-bulb-glow",x:-7,y:4,width:14,height:14,rx:7,fill:d.color,opacity:"0.3"})),g.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:8,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-2,y:14,width:4,height:2,fill:"#334155"}));let f=i(e.doc,"g",{class:"sns-rain-bulb"});f.appendChild(i(e.doc,"rect",{x:-2,y:6,width:4,height:8,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"#f8fafc",opacity:"0.85"})),g.appendChild(f),d.x%4===0&&g.appendChild(i(e.doc,"rect",{x:0,y:16,width:2,height:2,fill:"#7dd3fc",opacity:"0.8"})),c.appendChild(g)}},w=e.observeResize(t,x);return()=>{w(),a.remove(),n()}}function hr(e,t,r,o,s){let n=i(e,"g",{transform:`translate(${r} ${o})`,opacity:String(s),"shape-rendering":"crispEdges"});n.appendChild(i(e,"rect",{x:2,y:4,width:12,height:4,fill:"#e2e8f0"})),n.appendChild(i(e,"rect",{x:4,y:2,width:6,height:2,fill:"#f8fafc"})),n.appendChild(i(e,"rect",{x:0,y:6,width:16,height:2,fill:"#cbd5e1"})),n.appendChild(i(e,"rect",{x:6,y:11,width:2,height:4,fill:"#38bdf8"})),n.appendChild(i(e,"rect",{x:6,y:11,width:2,height:2,fill:"#f8fafc"})),n.appendChild(i(e,"rect",{x:12,y:13,width:2,height:2,fill:"#5eead4"})),t.appendChild(n)}function Vt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-rain-mist",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(a,p,u,c)=>{let x=i(e.doc,"svg",{class:`sns-rain-mist-corner sns-rain-mist-${a}`,viewBox:"0 0 42 42",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});return hr(e.doc,x,p,u,c),x};return s.appendChild(n("tl",6,8,.58)),s.appendChild(n("tr",20,8,.5)),s.appendChild(n("bl",6,20,.48)),s.appendChild(n("br",20,20,.56)),t.appendChild(s),()=>{s.remove(),o()}}function pr(e,t){let r=t.documentElement.getAttribute("data-theme");if(r==="light")return!0;if(r==="dark")return!1;try{let o=e.getComputedStyle(t.body).backgroundColor,s=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(o);return s?.299*Number(s[1])+.587*Number(s[2])+.114*Number(s[3])>180:!1}catch{return!1}}function Ut(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-rain-rainfall",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let o=e.doc.createElement("canvas");o.className="sns-rain-rainfall-canvas",o.setAttribute("aria-hidden","true"),r.appendChild(o),e.doc.body.appendChild(r);let s=o.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("rain-rainfall"),a=0,p=0,u=[],c=[],x=0,w=0,b=!1,l=["125,211,252","56,189,248","226,232,240","94,234,212"],C=["14,165,233","51,65,85","71,85,105","56,189,248"],m=g=>{let f=n(),y=340+f*320,v=-58-f*46,M=10+f*14,E=.24+f*.42,k=Math.floor(n()*l.length);return{x:n()*(a+120),y:g?-M-n()*60:n()*p,length:M,speedY:y,speedX:v,alpha:E,width:f>.7?2:1.5,tint:String(k)}},h=()=>{let g=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,p=e.win.innerHeight||768,o.width=Math.round(a*g),o.height=Math.round(p*g),s.setTransform(g,0,0,g,0,0);let f=Math.max(48,Math.min(130,Math.round(a*p/11500)));if(u.length<f)for(;u.length<f;)u.push(m(!1));else u.length>f&&(u=u.slice(0,f))};h(),e.win.addEventListener("resize",h,{passive:!0});let d=g=>{if(b)return;w===0&&(w=g);let f=Math.min(.05,(g-w)/1e3);w=g;let y=pr(e.win,e.doc),v=y?C:l,M=p-8;s.clearRect(0,0,a,p);for(let E=0;E<u.length;E++){let k=u[E];if(k.x+=k.speedX*f,k.y+=k.speedY*f,k.y>=M){c.length<28&&n()<.42&&c.push({x:k.x,y:p-4-n()*14,radius:1.5,maxRadius:6+n()*6,life:0,maxLife:.36+n()*.24}),u[E]=m(!0);continue}k.x<-40&&(k.x=a+40+n()*60);let A=v[Number(k.tint)%v.length];s.strokeStyle=`rgba(${A},${k.alpha.toFixed(2)})`,s.lineWidth=k.width,s.beginPath(),s.moveTo(Math.round(k.x),Math.round(k.y)),s.lineTo(Math.round(k.x-k.speedX/k.speedY*k.length),Math.round(k.y-k.length)),s.stroke()}for(let E=c.length-1;E>=0;E--){let k=c[E];if(k.life+=f,k.life>=k.maxLife){c.splice(E,1);continue}let A=k.life/k.maxLife,L=k.radius+(k.maxRadius-k.radius)*A,S=(1-A)*(y?.48:.55),R=y?"14,165,233":"125,211,252";s.strokeStyle=`rgba(${R},${S.toFixed(2)})`,s.lineWidth=1.2,s.beginPath(),s.ellipse(Math.round(k.x),Math.round(k.y),L,L*.32,0,0,Math.PI*2),s.stroke()}x=e.win.requestAnimationFrame(d)};return x=e.win.requestAnimationFrame(d),()=>{b=!0,e.win.cancelAnimationFrame(x),e.win.removeEventListener("resize",h),r.remove()}}function ur(e,t){let r=Math.max(40,Math.round(e)),o=Math.min(14,r*.05),s=Math.max(24,r-o*2),n=$(Math.round(s/20),3,36),a=s/n,p=[],u=12;for(let c=0;c<n;c++){if(t()<.16)continue;let x=t()>.56,w=Math.round(x?12+t()*12:6+t()*7),b=t()>.5?4:6;u=Math.max(u,w),p.push({x:Math.round((o+c*a+a*(.2+t()*.6))/2)*2,width:b,length:w,falling:x&&t()>.35,duration:2.6+t()*2.2,delay:-(t()*4.2)})}return{width:r,height:Math.ceil(u+18),beads:p}}function Qt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-drops sns-still":"sns-rain-drops",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-rain-drops-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"rect",{fill:"#7dd3fc",opacity:"0.52"}),u=i(e.doc,"g");a.appendChild(p),a.appendChild(u),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0;if(l<40)return;let C=e.createRng(`rain-drops:${o}`),m=ur(l,C);a.setAttribute("viewBox",`0 0 ${m.width} ${m.height}`),a.style.height=`${m.height}px`;let h=Math.min(14,m.width*.05);for(p.setAttribute("x",String(Math.round(h))),p.setAttribute("y","0"),p.setAttribute("width",String(Math.max(12,Math.round(m.width-h*2)))),p.setAttribute("height","2");u.firstChild;)u.removeChild(u.firstChild);for(let d of m.beads){let g=i(e.doc,"g"),f=Math.max(2,d.length-6),y=f;g.appendChild(i(e.doc,"rect",{x:d.x,y:0,width:2,height:f,fill:"#7dd3fc",opacity:"0.58"}));let v=d.falling&&!e.reducedMotion?i(e.doc,"g",{class:"sns-rain-hanging-drop"}):i(e.doc,"g");d.falling&&!e.reducedMotion&&(v.style.setProperty("--sns-rain-dur",`${d.duration.toFixed(2)}s`),v.style.setProperty("--sns-rain-delay",`${d.delay.toFixed(2)}s`)),v.appendChild(i(e.doc,"rect",{x:d.x-Math.floor((d.width-2)/2),y,width:d.width,height:4,fill:"#38bdf8",opacity:"0.86"})),v.appendChild(i(e.doc,"rect",{x:d.x,y:y+4,width:2,height:2,fill:"#0ea5e9",opacity:"0.78"})),v.appendChild(i(e.doc,"rect",{x:d.x-Math.floor((d.width-2)/2),y,width:2,height:2,fill:"#f8fafc",opacity:"0.9"})),g.appendChild(v),u.appendChild(g)}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}function fr(e,t,r,o){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,o/2)),a=$(F(s.borderTopLeftRadius,0),0,n),p=$(F(s.borderTopRightRadius,0),0,n);return[a,p]}function cr(e,t,r,o){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-o&&o>0){let s=e-(t-o);return o-Math.sqrt(Math.max(0,o*o-s*s))}return 0}function mr(e,t,r,o,s){let a=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),u=a<=p+16,c=Math.min(u?p*.28:Math.max(r,o)*.72,10),x=u?a*.12:r>2?Math.max(0,r*.16):0,w=u?a*.12:o>2?Math.max(0,o*.16):0,b=Math.floor(x/2)*2,l=Math.ceil((a-w)/2)*2,C=Math.max(8,l-b),m=Math.max(4,Math.floor(C/2)),h=u||p<=48?3:4,d=u?.5:Math.max(2,Math.round(C/68)+.5),g=u?0:s()*Math.PI*2,f=s()*Math.PI*2,y=[];for(let S=0;S<m;S++){let R=(S+.5)/m,D=Math.pow(Math.sin(R*Math.PI),.38);if(u)y.push($(Math.round(D*h),1,h));else{let T=.5+.35*Math.sin(R*Math.PI*2*d+g)+.15*Math.sin(R*Math.PI*2*(d*.5)+f),z=Math.round(T*h*(.45+.55*D));y.push($(z,1,h))}}let v=[...y];for(let S=1;S<m;S++)v[S]>v[S-1]+1&&(v[S]=v[S-1]+1);for(let S=m-2;S>=0;S--)v[S]>v[S+1]+1&&(v[S]=v[S+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let M=[],E=0,k=2;for(let S=0;S<m;S++){let R=b+S*2,D=R+2/2,T=cr($(D,0,a),a,r,o),z=Math.round(Math.min(T,c)/2)*2,I=v[S]*2,Y=z-I,G=z+2;Y<E&&(E=Y),G>k&&(k=G);let H=S>0&&S<m-1&&v[S]>=v[S-1]&&v[S]>=v[S+1]&&v[S]>=2&&s()>.45;M.push({x:R,topY:Y,bottomY:G,hasGlint:H})}let A=Math.ceil(Math.abs(E))+2,L=Math.ceil(k+A+2);return{cols:M,px:2,overhangTop:A,viewHeight:L}}function Xt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-ripple-cap sns-still":"sns-rain-ripple-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-rain-ripple-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g");a.appendChild(p),a.appendChild(u),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0,C=w.height||b.offsetHeight||0;if(l<20||C<14)return;let[m,h]=fr(e.win,t,l,C),d=e.createRng(`rain-ripple-cap:${o}`),{cols:g,px:f,overhangTop:y,viewHeight:v}=mr(l,C,m,h,d);for(a.setAttribute("viewBox",`0 ${-y} ${l} ${v}`),a.style.left="0px",a.style.top=`${-y}px`,a.style.width=`${l}px`,a.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let M of g)p.appendChild(i(e.doc,"rect",{x:M.x,y:M.topY,width:f,height:M.bottomY-M.topY,fill:"#7dd3fc",opacity:"0.78"})),p.appendChild(i(e.doc,"rect",{x:M.x,y:M.bottomY-f,width:f,height:f,fill:"#0ea5e9",opacity:"0.62"})),M.hasGlint&&u.appendChild(i(e.doc,"rect",{x:M.x,y:M.topY,width:f,height:f,fill:"#f8fafc",opacity:"0.9"}));if(!e.reducedMotion&&l>=88){let M=$(Math.floor(l/150),1,4);for(let E=0;E<M;E++){let k=g[Math.floor((.14+d()*.72)*g.length)];if(!k)continue;let A=i(e.doc,"g",{class:"sns-rain-drip"});A.style.setProperty("--sns-rain-dur",`${(2.4+d()*2.2).toFixed(2)}s`),A.style.setProperty("--sns-rain-delay",`${(-d()*3.8).toFixed(2)}s`),A.appendChild(i(e.doc,"rect",{x:k.x,y:k.bottomY,width:2,height:4,fill:"#38bdf8",opacity:"0.85"})),A.appendChild(i(e.doc,"rect",{x:k.x,y:k.bottomY,width:2,height:2,fill:"#e2e8f0",opacity:"0.9"})),u.appendChild(A)}}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}function gr(e,t){let r=Math.max(320,Math.round(e)),o=22,s=92,n=s-o,a=10,p=Math.ceil(r/a)+1,u=[],c=1;for(let g=0;g<p;g++){let f=t();f<.25?c=Math.max(0,c-1):f>.72&&(c=Math.min(2,c+1)),u.push({x:g*a,w:a,h:c*2})}let x=$(Math.floor(r/150),2,9),w=r/x,b=[];for(let g=0;g<x;g++)b.push({x:Math.round(w*g+w*(.2+t()*.5)),w:Math.round(28+t()*24),duration:2.2+t()*1.8,delay:-(t()*3.5)});let l=$(Math.floor(r/82),5,20),C=r/l,m=[],h=!1,d=!1;for(let g=0;g<l;g++){let f=C*g+C*(.22+t()*.56),v=Math.abs(f/r-.5)*2>.78,M;if(!h&&g===Math.floor(l*.32))M="lamp",h=!0;else if(!d&&g===Math.floor(l*.66))M="frog",d=!0;else{let k=t();k<.24?M="bush":k<.46?M="fern":k<.68?M="umbrella":k<.84?M="frog":M="lamp"}let E=M==="lamp"?.95+t()*.14:M==="umbrella"?.92+t()*.18:.9+t()*.22;m.push({kind:M,x:Math.round(f),scale:Number(E.toFixed(2)),variant:Math.floor(t()*4),far:v})}return{width:r,height:s,groundY:n,groundSteps:u,puddles:b,props:m}}function re(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function br(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-rain-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return n.appendChild(i(e,"circle",{class:"sns-rain-lamp-glow",cx:0,cy:-48,r:22,fill:"#fbbf24",opacity:"0.28"})),re(e,n,[[-8,-2,16,2,"rgba(15, 23, 42, 0.26)"],[-6,-6,12,6,"#1e293b"],[-4,-10,8,4,"#334155"],[-2,-42,4,32,"#1e293b"],[0,-40,2,28,"#475569"],[-8,-42,16,2,"#1e293b"],[-6,-54,12,12,"#1e293b"],[-4,-52,8,8,"#fbbf24"],[-2,-50,4,4,"#fde68a"],[-8,-56,16,2,"#334155"],[-6,-58,12,2,"#1e293b"],[-2,-60,4,2,"#475569"]]),n}function yr(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-rain-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=s%2===0,u=p?"#fbbf24":"#ef4444",c=p?"#f59e0b":"#dc2626",x=p?"#fde68a":"#fca5a5";return re(e,a,[[-12,-2,24,2,"rgba(15, 23, 42, 0.22)"],[-1,-24,2,22,"#475569"],[-5,-4,4,2,"#f59e0b"],[-1,-28,2,4,"#334155"],[-14,-18,28,4,c],[-12,-22,24,4,u],[-8,-26,16,4,u],[-4,-28,8,2,c],[-8,-24,6,2,x],[2,-20,4,2,x],[-14,-12,2,4,"#7dd3fc"],[12,-10,2,4,"#38bdf8"]]),a}function wr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-rain-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return re(e,n,[[-12,-2,24,2,"rgba(15, 23, 42, 0.2)"],[-12,-8,24,8,"#15803d"],[-10,-14,20,6,"#16a34a"],[-6,-18,12,4,"#16a34a"],[-8,-14,6,2,"#4ade80"],[0,-16,4,2,"#4ade80"],[-6,-8,2,2,"#7dd3fc"],[4,-10,2,2,"#5eead4"],[8,-6,2,2,"#e2e8f0"]]),n}function xr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-rain-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return re(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.18)"],[-1,-18,2,18,"#15803d"],[-10,-6,8,2,"#15803d"],[-12,-12,10,2,"#16a34a"],[-10,-18,8,2,"#4ade80"],[2,-8,8,2,"#15803d"],[2,-14,10,2,"#16a34a"],[2,-20,8,2,"#4ade80"],[10,-18,2,2,"#7dd3fc"],[-12,-10,2,2,"#5eead4"]]),n}function Cr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-rain-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return re(e,n,[[-14,-2,28,4,"#0ea5e9"],[-10,0,20,2,"#38bdf8"],[-10,-4,20,4,"#15803d"],[-8,-4,14,2,"#16a34a"],[4,-4,2,2,"#0ea5e9"],[-4,-10,8,6,"#4ade80"],[-6,-6,12,2,"#16a34a"],[-4,-12,2,2,"#4ade80"],[2,-12,2,2,"#4ade80"],[-4,-12,2,2,"#f8fafc"],[2,-12,2,2,"#f8fafc"],[-3,-11,1,1,"#1e293b"],[3,-11,1,1,"#1e293b"]]),n}function qt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-scene sns-rain-scene-overlay sns-still":"sns-rain-scene sns-rain-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-rain-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||800;if(w<80)return;let b=e.createRng(`rain-scene:${o}`),l=gr(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=i(e.doc,"g");for(let h of l.props)h.kind==="lamp"?C.appendChild(br(e.doc,h.x,l.groundY+2,h.scale,h.far)):h.kind==="umbrella"?C.appendChild(yr(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="fern"?C.appendChild(xr(e.doc,h.x,l.groundY+2,h.scale,h.far)):h.kind==="frog"?C.appendChild(Cr(e.doc,h.x,l.groundY+2,h.scale,h.far)):C.appendChild(wr(e.doc,h.x,l.groundY+2,h.scale,h.far));a.appendChild(C);let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#334155"}));for(let h of l.groundSteps)h.h>0&&(m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h,width:h.w,height:h.h+2,fill:"#475569"})),m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h,width:h.w,height:2,fill:"#64748b"})));m.appendChild(i(e.doc,"rect",{x:0,y:l.height-6,width:l.width,height:6,fill:"#1e293b"}));for(let h of l.puddles){let d=l.groundY+6;m.appendChild(i(e.doc,"rect",{x:h.x,y:d,width:h.w,height:6,fill:"#0ea5e9",opacity:"0.72"})),m.appendChild(i(e.doc,"rect",{x:h.x+4,y:d+2,width:Math.max(8,h.w-8),height:2,fill:"#7dd3fc",opacity:"0.8"}));let g=i(e.doc,"ellipse",{class:"sns-rain-puddle-ripple",cx:h.x+h.w/2,cy:d+3,rx:7,ry:2,fill:"none",stroke:"#e2e8f0","stroke-width":"1"});g.style.setProperty("--sns-rain-dur",`${h.duration.toFixed(2)}s`),g.style.setProperty("--sns-rain-delay",`${h.delay.toFixed(2)}s`),m.appendChild(g)}a.appendChild(m)},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}function Kt(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-sparkles sns-still":"sns-rain-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let a=i(e.doc,"svg",{class:"sns-rain-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let p=["#7dd3fc","#38bdf8","#5eead4","#fbbf24","#fde68a"],u=x=>{let w=t,b=x.width||w.offsetWidth||0,l=x.height||w.offsetHeight||0;if(b<40||l<24)return;let C=e.createRng(`rain-sparkles:${o}`),m=$(Math.round(b*l/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${b} ${l}`);a.firstChild;)a.removeChild(a.firstChild);for(let h=0;h<m;h++){let d=C(),g,f;d<.36?(g=18+C()*(b-36),f=10+C()*Math.min(48,l*.25)):d<.68?(g=14+C()*Math.min(90,b*.16),f=18+C()*(l-36)):(g=b-14-C()*Math.min(90,b*.16),f=18+C()*(l-36));let y=2.8+C()*3.6,v=2.6+C()*2.4,M=-(C()*4.5),E=p[Math.floor(C()*p.length)],k=i(e.doc,"path",{class:"sns-rain-sparkle",d:`M 0 ${-y} Q 0 0 ${y} 0 Q 0 0 0 ${y} Q 0 0 ${-y} 0 Q 0 0 0 ${-y} Z`,fill:E,transform:`translate(${g.toFixed(1)} ${f.toFixed(1)})`});k.style.setProperty("--sns-rain-dur",`${v.toFixed(2)}s`),k.style.setProperty("--sns-rain-delay",`${M.toFixed(2)}s`),a.appendChild(k)}},c=e.observeResize(t,u);return()=>{c(),n.remove(),s()}}var Zt=`
.sns-rain-ripple-cap,
.sns-rain-lights,
.sns-rain-scene,
.sns-rain-rainfall,
.sns-rain-drops,
.sns-rain-mist,
.sns-rain-wet,
.sns-rain-umbrella,
.sns-rain-sparkles,
.sns-rain-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-rain-ripple-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-rain-ripple-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(15, 23, 42, 0.32));
}

.sns-rain-drip {
  animation: sns-rain-drip var(--sns-rain-dur, 2.8s) ease-in var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-drip {
  animation: none !important;
  opacity: 0.72;
}

@keyframes sns-rain-drip {
  0%, 16% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.92;
    transform: translateY(2px);
  }
  80% {
    opacity: 0.65;
    transform: translateY(18px);
  }
  100% {
    opacity: 0;
    transform: translateY(24px);
  }
}

.sns-rain-drops {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-rain-drops-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.28));
}

.sns-rain-hanging-drop {
  animation: sns-rain-hanging-drop var(--sns-rain-dur, 3.2s) ease-in var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-hanging-drop {
  animation: none !important;
  opacity: 0.75;
}

@keyframes sns-rain-hanging-drop {
  0%, 24% {
    opacity: 0.85;
    transform: translateY(0px);
  }
  38% {
    opacity: 0.95;
    transform: translateY(1px);
  }
  84% {
    opacity: 0.55;
    transform: translateY(14px);
  }
  100% {
    opacity: 0;
    transform: translateY(18px);
  }
}

.sns-rain-mist {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 22px rgba(51, 65, 85, 0.24),
    inset 0 1px 0 rgba(226, 232, 240, 0.38),
    inset 0 0 10px rgba(125, 211, 252, 0.14);
  background: radial-gradient(
    ellipse at top left,
    rgba(226, 232, 240, 0.10) 0%,
    transparent 45%
  ),
  radial-gradient(
    ellipse at bottom right,
    rgba(125, 211, 252, 0.10) 0%,
    transparent 48%
  );
}

.sns-rain-mist-corner {
  position: absolute;
  width: 42px;
  height: 42px;
  opacity: 0.76;
}

.sns-rain-mist-tl { top: 0; left: 0; }
.sns-rain-mist-tr { top: 0; right: 0; }
.sns-rain-mist-bl { bottom: 0; left: 0; }
.sns-rain-mist-br { bottom: 0; right: 0; }

.sns-rain-umbrella {
  position: absolute;
  top: -13px;
  right: -11px;
  transform: rotate(16deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.4));
}

.sns-rain-umbrella-svg {
  display: block;
}

.sns-rain-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-rain-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-rain-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-rain-sparkle-twinkle var(--sns-rain-dur, 2.9s) ease-in-out var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-sparkle {
  animation: none !important;
  opacity: 0.72;
}

@keyframes sns-rain-sparkle-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.96;
    transform: scale(1.12);
  }
}

.sns-rain-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-rain-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-rain-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-rain-bulb {
  animation: sns-rain-twinkle var(--sns-rain-dur, 2.6s) ease-in-out var(--sns-rain-delay, 0s) infinite;
}

.sns-rain-bulb-glow {
  animation: sns-rain-glow var(--sns-rain-dur, 2.6s) ease-in-out var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-bulb,
.sns-still .sns-rain-bulb-glow {
  animation: none !important;
}

@keyframes sns-rain-twinkle {
  0%, 100% {
    opacity: 1;
  }
  55% {
    opacity: 0.58;
  }
}

@keyframes sns-rain-glow {
  0%, 100% {
    opacity: 0.36;
  }
  55% {
    opacity: 0.14;
  }
}

.sns-rain-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-rain-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-rain-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-rain-scene-far {
  transition: opacity 0.2s ease;
}

.sns-rain-puddle-ripple {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-rain-ripple var(--sns-rain-dur, 2.8s) ease-out var(--sns-rain-delay, 0s) infinite;
}

.sns-still .sns-rain-puddle-ripple {
  animation: none !important;
  opacity: 0.55;
}

@keyframes sns-rain-ripple {
  0% {
    opacity: 0.85;
    transform: scaleX(0.45) scaleY(0.6);
  }
  70% {
    opacity: 0.28;
    transform: scaleX(1.25) scaleY(1.1);
  }
  100% {
    opacity: 0;
    transform: scaleX(1.4) scaleY(1.15);
  }
}

.sns-rain-lamp-glow {
  animation: sns-rain-lamp-pulse 3.6s ease-in-out infinite;
}

.sns-still .sns-rain-lamp-glow {
  animation: none !important;
  opacity: 0.28;
}

@keyframes sns-rain-lamp-pulse {
  0%, 100% {
    opacity: 0.34;
  }
  50% {
    opacity: 0.2;
  }
}

@media (max-width: 639px) {
  .sns-rain-scene-far {
    display: none;
  }
}

.sns-rain-rainfall {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-rain-rainfall-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-rain-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-rain-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-rain-edge-bough {
  position: absolute;
  top: 0;
  width: 96px;
  height: 76px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.38));
}

.sns-rain-edge-left {
  left: 0;
}

.sns-rain-edge-right {
  right: 0;
}

.sns-rain-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-rain-sway 4.4s ease-in-out infinite;
}

.sns-still .sns-rain-sway {
  animation: none !important;
}

@keyframes sns-rain-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(2.1deg);
  }
}

@media (max-width: 639px) {
  .sns-rain-edge-bough {
    width: 68px;
    height: 54px;
  }
}

.sns-rain-wet {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(125, 211, 252, 0.42);
  background: linear-gradient(
    180deg,
    rgba(226, 232, 240, 0.16) 0%,
    rgba(56, 189, 248, 0.05) 42%,
    rgba(30, 41, 59, 0.12) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(248, 250, 252, 0.44),
    inset 0 0 16px rgba(14, 165, 233, 0.18);
}

.sns-rain-wet-streaks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.sns-rain-wet-sheen {
  position: absolute;
  top: -20%;
  left: -65%;
  width: 48%;
  height: 140%;
  background: linear-gradient(
    108deg,
    transparent 0%,
    rgba(226, 232, 240, 0.28) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-rain-wet-sheen 5.8s ease-in-out infinite;
}

.sns-still .sns-rain-wet-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-rain-wet-sheen {
  0%, 58% {
    left: -68%;
  }
  88%, 100% {
    left: 138%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-rain-bulb,
  .sns-rain-bulb-glow,
  .sns-rain-sparkle,
  .sns-rain-sway,
  .sns-rain-drip,
  .sns-rain-hanging-drop,
  .sns-rain-puddle-ripple,
  .sns-rain-lamp-glow,
  .sns-rain-wet-sheen {
    animation: none !important;
  }
}
`.trim();function jt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-rain-umbrella",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-rain-umbrella-svg",viewBox:"0 0 40 36",width:"28",height:"25",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"rect",{x:"18.5",y:"2",width:"3",height:"4",rx:"1.5",fill:"#334155"})),n.appendChild(i(e.doc,"path",{d:"M 20 18 L 20 29 C 20 32.5, 14.5 32.5, 14.5 29",fill:"none",stroke:"#475569","stroke-width":"2.4","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 20 28 C 20 32, 14.5 32, 14.5 29",fill:"none",stroke:"#f59e0b","stroke-width":"2.6","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 4 19 C 4 9.5, 11 5, 20 5 C 29 5, 36 9.5, 36 19 Q 32 16.5, 28 19 Q 24 16.5, 20 19 Q 16 16.5, 12 19 Q 8 16.5, 4 19 Z",fill:"#fbbf24"})),n.appendChild(i(e.doc,"path",{d:"M 20 5 C 15.5 5.6, 12.5 10.5, 12 19 Q 16 16.5, 20 19 Q 24 16.5, 28 19 C 27.5 10.5, 24.5 5.6, 20 5 Z",fill:"#f59e0b"})),n.appendChild(i(e.doc,"path",{d:"M 8 14 C 9.5 10, 12.5 7.6, 16 6.8",fill:"none",stroke:"#fde68a","stroke-width":"2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"circle",{cx:"34.5",cy:"22.5",r:"1.6",fill:"#38bdf8"})),n.appendChild(i(e.doc,"circle",{cx:"7",cy:"23",r:"1.2",fill:"#7dd3fc"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}function Jt(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-rain-wet sns-still":"sns-rain-wet",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=i(e.doc,"svg",{class:"sns-rain-wet-streaks",viewBox:"0 0 100 100",preserveAspectRatio:"none",focusable:"false","aria-hidden":"true"}),a=[[14,8,34,.22],[32,22,46,.16],[58,12,30,.2],[76,30,42,.18],[88,6,28,.24]];for(let[u,c,x,w]of a)n.appendChild(i(e.doc,"line",{x1:u,y1:c,x2:u,y2:c+x,stroke:"#e2e8f0","stroke-width":"0.6","stroke-opacity":String(w),"stroke-linecap":"round"})),n.appendChild(i(e.doc,"circle",{cx:u,cy:c+x,r:"1.1",fill:"#7dd3fc",opacity:String(Math.min(.65,w+.25))}));s.appendChild(n);let p=e.doc.createElement("span");return p.className="sns-rain-wet-sheen",s.appendChild(p),t.appendChild(s),()=>{s.remove(),o()}}var Z={name:"rainy",mount(e,t){let r=[];r.push(e.injectStyles(Zt));let o=P(e.resolveTargets(t.targets.rippleCap??t.targets["ripple-cap"]),e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("ripple-cap"),e.getDataAttributeTargets("snow-cap")),s=P(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=P(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=P(e.resolveTargets(t.targets.raindrops),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("raindrops"),e.getDataAttributeTargets("icicles")),p=P(e.resolveTargets(t.targets.mist),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("mist"),e.getDataAttributeTargets("frost")),u=P(e.resolveTargets(t.targets.wet),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("wet"),e.getDataAttributeTargets("frozen")),c=P(e.resolveTargets(t.targets.umbrella),e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("umbrella"),e.getDataAttributeTargets("santa-hat")),x=P(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),w=P(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return o.forEach((b,l)=>{r.push(Xt(e,b,t.zIndex,l))}),s.forEach((b,l)=>{r.push(_t(e,b,t.lightColors,t.zIndex,l))}),n.forEach((b,l)=>{r.push(qt(e,b,t.zIndex,l))}),a.forEach((b,l)=>{r.push(Qt(e,b,t.zIndex,l))}),p.forEach(b=>{r.push(Vt(e,b,t.zIndex))}),u.forEach(b=>{r.push(Jt(e,b,t.zIndex))}),c.forEach(b=>{r.push(jt(e,b,t.zIndex))}),x.forEach((b,l)=>{r.push(Kt(e,b,t.zIndex,l))}),w.forEach(b=>{r.push(Ot(e,b,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.rain)&&r.push(Ut(e,t.zIndex)),()=>{for(let b=r.length-1;b>=0;b--)r[b]();r.length=0}}};function vr(e,t,r,o,s,n,a){let p=i(e,"g",{transform:`translate(${r} ${o})`,opacity:String(n)});p.appendChild(i(e,"ellipse",{cx:(-s*.85).toFixed(1),cy:(s*.55).toFixed(1),rx:(s*.52).toFixed(1),ry:(s*.24).toFixed(1),transform:`rotate(-28 ${(-s*.85).toFixed(1)} ${(s*.55).toFixed(1)})`,fill:"#4ade80"})),p.appendChild(i(e,"ellipse",{cx:(s*.82).toFixed(1),cy:(s*.52).toFixed(1),rx:(s*.45).toFixed(1),ry:(s*.22).toFixed(1),transform:`rotate(32 ${(s*.82).toFixed(1)} ${(s*.52).toFixed(1)})`,fill:"#22c55e"}));for(let u=0;u<5;u++){let c=u*72-18,x=i(e,"g",{transform:`rotate(${c})`});x.appendChild(i(e,"path",{d:`M 0 0 C ${(-s*.52).toFixed(1)} ${(-s*.45).toFixed(1)}, ${(-s*.42).toFixed(1)} ${(-s*1.08).toFixed(1)}, ${(-s*.14).toFixed(1)} ${(-s*1.05).toFixed(1)} L 0 ${(-s*.86).toFixed(1)} L ${(s*.14).toFixed(1)} ${(-s*1.05).toFixed(1)} C ${(s*.42).toFixed(1)} ${(-s*1.08).toFixed(1)}, ${(s*.52).toFixed(1)} ${(-s*.45).toFixed(1)}, 0 0 Z`,fill:a})),p.appendChild(x)}p.appendChild(i(e,"circle",{cx:"0",cy:"0",r:(s*.24).toFixed(1),fill:"#f472b6"})),p.appendChild(i(e,"circle",{cx:"0",cy:"0",r:(s*.12).toFixed(1),fill:"#fde047"})),t.appendChild(p)}function en(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-spr-blossoms",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(a,p,u,c,x,w)=>{let b=i(e.doc,"svg",{class:`sns-spr-blossom-corner sns-spr-blossom-${a}`,viewBox:"0 0 38 38",focusable:"false","aria-hidden":"true"});return vr(e.doc,b,p,u,c,x,w),b};return s.appendChild(n("tr",25,13,7.2,.72,"#fbcfe8")),s.appendChild(n("bl",13,25,6.2,.62,"#fce7f3")),s.appendChild(n("br",25,25,8.2,.74,"#f9a8d4")),t.appendChild(s),()=>{s.remove(),o()}}function tn(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-spr-dewy sns-still":"sns-spr-dewy",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-spr-dewy-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}function ge(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function nn(e,t,r){let o=i(e,"svg",{class:`sns-spr-edge-branch sns-spr-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 98 78",width:"98",height:"78",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(98 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-spr-sway"});return ge(e,n,[[0,0,14,6,"#78350f"],[12,4,16,4,"#78350f"],[26,6,16,4,"#92400e"],[40,8,14,4,"#92400e"],[52,10,14,4,"#78350f"],[64,12,10,2,"#92400e"],[14,8,4,14,"#78350f"],[16,20,4,14,"#92400e"],[18,32,2,10,"#92400e"],[34,2,4,6,"#92400e"],[38,0,8,4,"#78350f"]]),ge(e,n,[[6,10,8,4,"#15803d"],[8,14,6,2,"#22c55e"],[26,12,10,4,"#166534"],[28,14,8,4,"#4ade80"],[48,4,8,4,"#22c55e"],[50,2,4,2,"#86efac"],[62,16,8,4,"#15803d"],[64,18,6,2,"#4ade80"],[8,28,8,4,"#15803d"],[10,32,6,2,"#22c55e"],[20,34,6,4,"#4ade80"]]),ge(e,n,[[2,2,10,6,"#fbcfe8"],[4,0,6,2,"#fce7f3"],[0,6,10,6,"#f9a8d4"],[6,4,4,4,"#fde047"],[14,2,10,6,"#fce7f3"],[16,8,10,6,"#fbcfe8"],[18,4,4,4,"#f472b6"],[20,6,2,2,"#fde047"],[28,2,10,6,"#f9a8d4"],[30,0,6,2,"#fce7f3"],[24,6,12,6,"#fbcfe8"],[36,4,10,8,"#fce7f3"],[30,6,2,2,"#fde047"],[40,6,2,2,"#ec4899"],[46,10,12,6,"#f9a8d4"],[50,8,10,6,"#fce7f3"],[58,10,12,6,"#fbcfe8"],[68,10,8,6,"#f9a8d4"],[76,12,6,4,"#fce7f3"],[54,12,2,2,"#fde047"],[64,12,2,2,"#f472b6"],[10,18,10,6,"#fbcfe8"],[12,24,10,6,"#f9a8d4"],[14,20,2,2,"#fde047"],[6,36,8,6,"#fce7f3"],[12,38,8,6,"#fbcfe8"],[10,40,2,2,"#f472b6"]]),ge(e,n,[[44,16,2,8,"#15803d"],[43,24,4,4,"#f472b6"],[44,26,2,2,"#fce7f3"],[60,18,2,6,"#15803d"],[59,24,4,4,"#f9a8d4"],[60,26,2,2,"#ffffff"],[16,44,2,8,"#15803d"],[15,52,4,4,"#f472b6"],[16,54,2,2,"#fbcfe8"]]),s.appendChild(n),o.appendChild(s),o}function sn(e,t,r){let o=t===e.doc.body||t===e.doc.documentElement,s=o?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=o?"sns-spr-edge-nature sns-spr-edge-nature-fixed":"sns-spr-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(nn(e.doc,"left",e.reducedMotion)),n.appendChild(nn(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}function Ae(e,t,r,o,s,n,a){let p=i(e,"g",{transform:`translate(${r} ${o})`});for(let u=0;u<5;u++){let c=u*Math.PI*2/5-Math.PI/2;p.appendChild(i(e,"circle",{cx:(Math.cos(c)*s*.72).toFixed(2),cy:(Math.sin(c)*s*.72).toFixed(2),r:(s*.56).toFixed(2),fill:n}))}p.appendChild(i(e,"circle",{cx:"0",cy:"0",r:(s*.42).toFixed(2),fill:a})),t.appendChild(p)}function rn(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-spr-flower-crown",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-spr-flower-crown-svg",viewBox:"0 0 42 30",width:"30",height:"22",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"path",{d:"M 4 21 Q 21 10 38 20",fill:"none",stroke:"#15803d","stroke-width":"3.2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 6 20 Q 21 11 36 19",fill:"none",stroke:"#4ade80","stroke-width":"1.2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"ellipse",{cx:"6",cy:"18",rx:"4",ry:"2",transform:"rotate(-28 6 18)",fill:"#22c55e"})),n.appendChild(i(e.doc,"ellipse",{cx:"16",cy:"12",rx:"3.8",ry:"1.9",transform:"rotate(-45 16 12)",fill:"#4ade80"})),n.appendChild(i(e.doc,"ellipse",{cx:"27",cy:"12",rx:"3.8",ry:"1.9",transform:"rotate(38 27 12)",fill:"#22c55e"})),n.appendChild(i(e.doc,"ellipse",{cx:"36",cy:"18",rx:"4",ry:"2",transform:"rotate(24 36 18)",fill:"#86efac"})),Ae(e.doc,n,11.5,16,4.4,"#ddd6fe","#fde047"),Ae(e.doc,n,21,13.5,5.4,"#f9a8d4","#fef08a"),Ae(e.doc,n,30.5,15.8,4.4,"#fce7f3","#f472b6"),n.appendChild(i(e.doc,"circle",{cx:"16.5",cy:"17.5",r:"1.7",fill:"#fef08a"})),n.appendChild(i(e.doc,"circle",{cx:"25.8",cy:"17.2",r:"1.7",fill:"#fbcfe8"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}var an=["#f9a8d4","#86efac","#fde047","#c4b5fd"],on=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function Pe(e){return!e||e.length===0?[...an]:e.length===on.length&&e.every((r,o)=>r.toLowerCase()===on[o])?[...an]:e}function Mr(e,t=.6){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#166534";let o=parseInt(r[1],16),s=Math.max(0,Math.round((o>>16&255)*t)),n=Math.max(0,Math.round((o>>8&255)*t)),a=Math.max(0,Math.round((o&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function Sr(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),a=Math.max(40,s-n*2),p=Math.max(1,Math.round(a/120)),u=a/p,c=4,x=[];for(let d=n;d<s-n;d+=2){let g=(d-n)%u/u,f=Math.sin(g*Math.PI)*c,y=Math.round(f/2)*2;x.push({x:d,y})}let w=[];for(let d=0;d<x.length;d+=8){let g=x[d];w.push({x:g.x,y:g.y,side:d/8%2===0?-1:1,light:r()>.45})}let b=Pe(t),l=$(s<360?34:38,30,44),C=Math.max(3,Math.floor(a/l)),m=a/C,h=[];for(let d=0;d<C;d++){let g=Math.round((n+m*(d+.5))/2)*2,f=(g-n)%u/u,y=Math.round(Math.sin(f*Math.PI)*c/2)*2,v=b[d%b.length];h.push({x:g,y,color:v,outline:Mr(v,.58),duration:1.9+r()*1.5,delay:-(r()*3.2)})}return{width:s,height:24,wirePixels:x,leaves:w,bulbs:h}}function ln(e,t,r,o,s){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-spr-lights sns-still":"sns-spr-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o);let p=i(e.doc,"svg",{class:"sns-spr-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=i(e.doc,"g"),c=i(e.doc,"g"),x=i(e.doc,"g");p.appendChild(u),p.appendChild(c),p.appendChild(x),a.appendChild(p),t.appendChild(a);let w=l=>{let C=t,m=l.width||C.offsetWidth||0;if(m<48)return;let h=e.createRng(`spring-lights:${s}`),d=Sr(m,r,h);for(p.setAttribute("viewBox",`0 0 ${d.width} ${d.height}`),p.style.width=`${d.width}px`,p.style.height=`${d.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(;x.firstChild;)x.removeChild(x.firstChild);for(let g of d.wirePixels)u.appendChild(i(e.doc,"rect",{x:g.x,y:g.y,width:2,height:2,fill:"#15803d"}));for(let g of d.leaves)c.appendChild(i(e.doc,"rect",{x:g.x+(g.side>0?2:-2),y:g.y+2,width:2,height:2,fill:g.light?"#4ade80":"#22c55e"}));for(let g of d.bulbs){let f=i(e.doc,"g",{class:"sns-spr-bulb-group",transform:`translate(${g.x} ${g.y})`});f.style.setProperty("--sns-dur",`${g.duration.toFixed(2)}s`),f.style.setProperty("--sns-delay",`${g.delay.toFixed(2)}s`),f.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#166534"})),f.appendChild(i(e.doc,"rect",{class:"sns-spr-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:g.color,opacity:"0.3"})),f.appendChild(i(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:g.outline})),f.appendChild(i(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:g.outline})),f.appendChild(i(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:g.outline}));let y=i(e.doc,"g",{class:"sns-spr-bulb"});y.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:g.color})),y.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:g.color})),y.appendChild(i(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.88)"})),f.appendChild(y),x.appendChild(f)}},b=e.observeResize(t,w);return()=>{b(),a.remove(),n()}}function Er(e,t,r,o){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,o/2)),a=$(F(s.borderTopLeftRadius,0),0,n),p=$(F(s.borderTopRightRadius,0),0,n);return[a,p]}function kr(e,t,r,o){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-o&&o>0){let s=e-(t-o);return o-Math.sqrt(Math.max(0,o*o-s*s))}return 0}var dn=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6"];function $r(e,t,r,o,s){let a=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),u=a<=p+16,c=Math.min(u?p*.28:Math.max(r,o)*.72,10),x=u?a*.12:r>2?Math.max(0,r*.16):0,w=u?a*.12:o>2?Math.max(0,o*.16):0,b=Math.floor(x/2)*2,l=Math.ceil((a-w)/2)*2,C=Math.max(8,l-b),m=Math.max(4,Math.floor(C/2)),h=u||p<=48?4:5,d=u?.5:Math.max(1.5,Math.round(C/80)+.5),g=u?0:s()*Math.PI*2,f=s()*Math.PI*2,y=[];for(let S=0;S<m;S++){let R=(S+.5)/m,D=Math.pow(Math.sin(R*Math.PI),.42);if(u)y.push($(Math.round(D*h),1,h));else{let T=.5+.5*Math.sin(R*Math.PI*2*d+g),z=.5+.5*Math.sin(R*Math.PI*2*(d*.5)+f),I=.34+.46*T+.2*z,Y=Math.round(I*h*(.45+.55*D));y.push($(Y,1,h))}}let v=[...y];for(let S=1;S<m;S++)v[S]>v[S-1]+1&&(v[S]=v[S-1]+1);for(let S=m-2;S>=0;S--)v[S]>v[S+1]+1&&(v[S]=v[S+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let M=[],E=0,k=2;for(let S=0;S<m;S++){let R=b+S*2,D=R+2/2,T=kr($(D,0,a),a,r,o),z=Math.min(T,c),I=Math.round(z/2)*2,Y=v[S]*2,G=I-Y,H=I+2;G<E&&(E=G),H>k&&(k=H),M.push({x:R,topY:G,bottomY:H})}let A=Math.ceil(Math.abs(E))+4,L=Math.ceil(k+A+4);return{cols:M,px:2,overhangTop:A,viewHeight:L}}function hn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-petal-cap sns-still":"sns-spr-petal-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-spr-petal-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g");a.appendChild(p),a.appendChild(u),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0,C=w.height||b.offsetHeight||0;if(l<20||C<14)return;let[m,h]=Er(e.win,t,l,C),d=e.createRng(`spring-petal-cap:${o}`),{cols:g,px:f,overhangTop:y,viewHeight:v}=$r(l,C,m,h,d);for(a.setAttribute("viewBox",`0 ${-y} ${l} ${v}`),a.style.left="0px",a.style.top=`${-y}px`,a.style.width=`${l}px`,a.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let M=0;M<g.length;M++){let E=g[M],k=M%3===0?"#ffffff":"#fce7f3",A=d()>.35?"#fbcfe8":"#f9a8d4";p.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY,width:f,height:E.bottomY-E.topY,fill:A})),p.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY,width:f,height:f,fill:k})),u.appendChild(i(e.doc,"rect",{x:E.x,y:E.bottomY-f,width:f,height:f,fill:M%5===0?"#86efac":"#f472b6"}))}if(g.length>=12){let M=$(Math.floor(l/110),1,5);for(let E=0;E<M;E++){let k=$(Math.floor((E+.5)/M*g.length+(d()-.5)*4),2,g.length-3),A=g[k];if(!A)continue;let L=A.x,S=A.topY-f,R=dn[Math.floor(d()*dn.length)];u.appendChild(i(e.doc,"rect",{x:L-4,y:S+2,width:2,height:2,fill:"#22c55e"})),u.appendChild(i(e.doc,"rect",{x:L+4,y:S+2,width:2,height:2,fill:"#4ade80"})),u.appendChild(i(e.doc,"rect",{x:L,y:S-2,width:2,height:2,fill:R})),u.appendChild(i(e.doc,"rect",{x:L-2,y:S,width:2,height:2,fill:R})),u.appendChild(i(e.doc,"rect",{x:L+2,y:S,width:2,height:2,fill:R})),u.appendChild(i(e.doc,"rect",{x:L,y:S+2,width:2,height:2,fill:"#f472b6"})),u.appendChild(i(e.doc,"rect",{x:L,y:S,width:2,height:2,fill:"#fde047"}))}}if(!e.reducedMotion&&l>=110){let M=Math.min(3,Math.max(1,Math.floor(l/190)));for(let E=0;E<M;E++){let k=g[Math.floor((.18+d()*.64)*g.length)];if(!k)continue;let A=d()>.4?"#f9a8d4":"#fce7f3",L=i(e.doc,"rect",{class:"sns-spr-petal-drop",x:k.x,y:k.bottomY,width:3,height:2,fill:A});L.style.setProperty("--sns-dur",`${(3.2+d()*2.2).toFixed(2)}s`),L.style.setProperty("--sns-delay",`${(-d()*4.2).toFixed(2)}s`),u.appendChild(L)}}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}var pn=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6","#ffffff"];function un(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-spr-petals",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let o=e.doc.createElement("canvas");o.className="sns-spr-petals-canvas",o.setAttribute("aria-hidden","true"),r.appendChild(o),e.doc.body.appendChild(r);let s=o.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("spring-petals"),a=0,p=0,u=[],c=0,x=0,w=!1,b=m=>{let h=n(),d=h<.4?0:h<.78?1:2,g=d===0?3.2:d===1?4.4:5.6,f=d===0?22+n()*16:d===1?34+n()*22:48+n()*26,y=d===0?.56+n()*.22:d===1?.74+n()*.18:.86+n()*.12;return{x:n()*a,y:m?-12-n()*28:n()*p,depth:d,size:g,speedY:f,drift:16+d*7+n()*14,phase:n()*Math.PI*2,rot:n()*Math.PI*2,rotSpeed:(n()-.5)*1.9,flipSpeed:1.4+n()*1.6,alpha:y,color:pn[Math.floor(n()*pn.length)]}},l=()=>{let m=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,p=e.win.innerHeight||768,o.width=Math.round(a*m),o.height=Math.round(p*m),s.setTransform(m,0,0,m,0,0);let h=Math.max(40,Math.min(110,Math.round(a*p/13500)));if(u.length<h)for(;u.length<h;)u.push(b(!1));else u.length>h&&(u=u.slice(0,h))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=m=>{if(w)return;x===0&&(x=m);let h=Math.min(.05,(m-x)/1e3);x=m;let d=Math.sin(m*38e-5)*18+Math.sin(m*85e-5)*7;s.clearRect(0,0,a,p);for(let g=0;g<u.length;g++){let f=u[g];if(f.y+=f.speedY*h,f.phase+=h*(1.1+f.depth*.28),f.rot+=f.rotSpeed*h,f.x+=(Math.sin(f.phase)*f.drift+d*(.35+f.depth*.35))*h,f.y>p+16){u[g]=b(!0);continue}f.x<-16?f.x=a+16:f.x>a+16&&(f.x=-16);let y=.48+.52*Math.abs(Math.sin(f.phase*f.flipSpeed));s.save(),s.globalAlpha=f.alpha,s.translate(f.x,f.y),s.rotate(f.rot),s.scale(1,y),s.fillStyle=f.color,s.beginPath(),s.ellipse(0,0,f.size,f.size*.62,0,0,Math.PI*2),s.fill(),s.fillStyle="rgba(255, 255, 255, 0.55)",s.beginPath(),s.arc(f.size*.25,-f.size*.1,f.size*.24,0,Math.PI*2),s.fill(),s.restore()}c=e.win.requestAnimationFrame(C)};return c=e.win.requestAnimationFrame(C),()=>{w=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}var be=[{main:"#f472b6",light:"#fbcfe8",shade:"#ec4899"},{main:"#fde047",light:"#fef08a",shade:"#eab308"},{main:"#c4b5fd",light:"#ddd6fe",shade:"#8b5cf6"},{main:"#fb7185",light:"#fecdd3",shade:"#e11d48"}];function Lr(e,t){let r=Math.max(320,Math.round(e)),o=20,s=92,n=s-o,a=8,p=Math.ceil(r/a)+1,u=[],c=2;for(let h=0;h<p;h++){let d=t();d<.25?c=Math.max(1,c-1):d>.72&&(c=Math.min(5,c+1)),u.push({x:h*a,w:a,h:c*2})}let x=[],w=6;for(let h=0;h<p;h++){let d=Math.sin(h/p*Math.PI*3.5)*3;w=$(Math.round(6+d+(t()-.5)),4,11),x.push({x:h*a,w:a,h:w*2})}let b=$(Math.floor(r/72),6,24),l=r/b,C=[],m=!1;for(let h=0;h<b;h++){let d=l*h+l*(.22+t()*.56),f=Math.abs(d/r-.5)*2>.76,y;if(!m&&h===Math.floor(b*.48))y="fence",m=!0;else{let M=t();M<.26?y="sakura":M<.48?y="tulip":M<.66?y="daisy":M<.78?y="bush":M<.89?y="fence":y="butterfly"}let v=y==="sakura"?.92+t()*.26:y==="fence"?.95+t()*.1:.9+t()*.25;C.push({kind:y,x:Math.round(d),scale:Number(v.toFixed(2)),variant:Math.floor(t()*4),far:f})}return{width:r,height:s,groundY:n,hillSteps:u,backHillSteps:x,props:C}}function j(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function Ar(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=s%2===0?"#ec4899":"#f472b6",u=s%2===0?"#f472b6":"#f9a8d4",c="#fbcfe8",x="#fce7f3";return j(e,a,[[-14,-2,28,2,"rgba(22, 101, 52, 0.22)"],[-6,-4,12,4,"#78350f"],[-4,-24,8,22,"#78350f"],[-2,-24,2,22,"#92400e"],[2,-20,2,18,"#451a03"],[-10,-24,6,4,"#78350f"],[6,-22,6,4,"#78350f"],[-18,-32,36,10,p],[-22,-38,44,10,u],[-20,-44,40,8,u],[-16,-50,32,8,c],[-10,-54,20,4,x],[-24,-36,4,6,p],[20,-36,4,6,p],[-14,-52,8,4,x],[6,-48,8,4,x],[-2,-40,6,4,c],[-14,-38,6,4,c],[10,-36,6,4,c],[-12,-2,2,2,"#fbcfe8"],[-6,0,2,2,"#f9a8d4"],[6,-2,2,2,"#fce7f3"],[10,0,2,2,"#f472b6"]]),a}function Pr(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=be[s%be.length],u=be[(s+2)%be.length];return j(e,a,[[-7,-14,2,14,"#15803d"],[-11,-10,4,2,"#22c55e"],[-9,-8,2,2,"#4ade80"],[-10,-20,8,6,p.main],[-10,-22,2,2,p.light],[-7,-22,2,2,p.light],[-4,-22,2,2,p.shade],[-8,-14,4,2,p.shade],[4,-18,2,18,"#15803d"],[6,-12,4,2,"#22c55e"],[6,-10,2,2,"#4ade80"],[1,-24,8,6,u.main],[1,-26,2,2,u.light],[4,-26,2,2,u.light],[7,-26,2,2,u.shade],[3,-18,4,2,u.shade]]),a}function Rr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return j(e,n,[[-1,-16,2,16,"#16a34a"],[-5,-10,4,2,"#4ade80"],[-3,-20,6,6,"#ffffff"],[-1,-22,2,10,"#ffffff"],[-5,-18,10,2,"#ffffff"],[-1,-18,2,2,"#fde047"],[7,-10,2,10,"#15803d"],[5,-14,6,4,"#fefce8"],[7,-12,2,2,"#facc15"]]),n}function Tr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return j(e,n,[[-20,-14,40,3,"#e2e8f0"],[-20,-7,40,3,"#cbd5e1"],[-18,-20,5,20,"#ffffff"],[-17,-22,3,2,"#ffffff"],[-7,-20,5,20,"#ffffff"],[-6,-22,3,2,"#ffffff"],[4,-20,5,20,"#ffffff"],[5,-22,3,2,"#ffffff"],[15,-20,5,20,"#ffffff"],[16,-22,3,2,"#ffffff"],[-14,-20,1,20,"#e2e8f0"],[-3,-20,1,20,"#e2e8f0"],[8,-20,1,20,"#e2e8f0"],[19,-20,1,20,"#e2e8f0"],[-12,-4,4,4,"#f9a8d4"],[-11,-3,2,2,"#fde047"]]),n}function zr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return j(e,n,[[-12,-2,24,2,"rgba(22, 101, 52, 0.2)"],[-12,-8,24,8,"#166534"],[-10,-12,20,6,"#15803d"],[-6,-14,12,4,"#22c55e"],[-4,-12,6,2,"#4ade80"],[-7,-9,3,3,"#fbcfe8"],[-6,-8,1,1,"#fde047"],[3,-10,3,3,"#fef08a"],[6,-6,3,3,"#ddd6fe"]]),n}function Ir(e,t,r,o,s,n,a){let p=["#f9a8d4","#fde047","#ddd6fe","#86efac"],u=p[s%p.length],c=r-(34+Math.round(a()*14)),x=i(e,"g",{class:n?"sns-spr-scene-far sns-spr-butterfly":"sns-spr-butterfly",transform:`translate(${t} ${c}) scale(${o})`});return x.style.setProperty("--sns-dur",`${(2.8+a()*1.6).toFixed(2)}s`),x.style.setProperty("--sns-delay",`${(-a()*3.5).toFixed(2)}s`),j(e,x,[[-6,-4,4,4,u],[-4,0,2,2,u],[-5,-3,2,2,"#ffffff"],[2,-4,4,4,u],[2,0,2,2,u],[3,-3,2,2,"#ffffff"],[0,-2,2,4,"#78350f"]]),x}function fn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-scene sns-spr-scene-overlay sns-still":"sns-spr-scene sns-spr-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-spr-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||800;if(w<80)return;let b=e.createRng(`spring-scene:${o}`),l=Lr(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=i(e.doc,"g",{class:"sns-spr-scene-far"});for(let d of l.backHillSteps)C.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:d.h+8,fill:"#86efac",opacity:"0.45"}));a.appendChild(C);let m=i(e.doc,"g");for(let d of l.props)d.kind==="sakura"?m.appendChild(Ar(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):d.kind==="tulip"?m.appendChild(Pr(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):d.kind==="daisy"?m.appendChild(Rr(e.doc,d.x,l.groundY+2,d.scale,d.far)):d.kind==="fence"?m.appendChild(Tr(e.doc,d.x,l.groundY+2,d.scale,d.far)):d.kind==="butterfly"?m.appendChild(Ir(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far,b)):m.appendChild(zr(e.doc,d.x,l.groundY+2,d.scale,d.far));a.appendChild(m);let h=i(e.doc,"g");h.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#22c55e"}));for(let d of l.hillSteps)d.h>0&&(h.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:d.h+2,fill:"#4ade80"})),h.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:2,fill:"#86efac"})));h.appendChild(i(e.doc,"rect",{x:0,y:l.height-6,width:l.width,height:6,fill:"#15803d"})),a.appendChild(h)},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var cn=["#fef08a","#fde047","#fbcfe8","#f9a8d4","#fce7f3"];function mn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-sparkles sns-still":"sns-spr-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let a=i(e.doc,"svg",{class:"sns-spr-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||0,b=c.height||x.offsetHeight||0;if(w<40||b<24)return;let l=e.createRng(`spring-sparkles:${o}`),C=$(Math.round(w*b/21e3),4,14);for(a.setAttribute("viewBox",`0 0 ${w} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let m=0;m<C;m++){let h=l(),d,g;h<.35?(d=18+l()*(w-36),g=10+l()*Math.min(48,b*.25)):h<.68?(d=14+l()*Math.min(90,w*.16),g=18+l()*(b-36)):(d=w-14-l()*Math.min(90,w*.16),g=18+l()*(b-36));let f=3+l()*3.8,y=2.4+l()*2.6,v=-(l()*4.5),M=cn[Math.floor(l()*cn.length)],E=i(e.doc,"path",{class:"sns-spr-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:M,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${y.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),a.appendChild(E)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var gn=`
.sns-spr-petal-cap,
.sns-spr-lights,
.sns-spr-scene,
.sns-spr-petals,
.sns-spr-vines,
.sns-spr-blossoms,
.sns-spr-dewy,
.sns-spr-flower-crown,
.sns-spr-sparkles,
.sns-spr-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-spr-petal-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-spr-petal-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(131, 24, 67, 0.22));
}

.sns-spr-petal-drop {
  animation: sns-spr-petal-drop var(--sns-dur, 3.6s) ease-in var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-petal-drop {
  0%, 16% {
    opacity: 0;
    transform: translate(0px, 0px);
  }
  24% {
    opacity: 0.92;
    transform: translate(2px, 2px);
  }
  55% {
    opacity: 0.78;
    transform: translate(-3px, 12px);
  }
  84% {
    opacity: 0.45;
    transform: translate(3px, 22px);
  }
  100% {
    opacity: 0;
    transform: translate(5px, 28px);
  }
}

.sns-spr-vines {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-spr-vines-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(20, 83, 45, 0.24));
}

.sns-spr-vine-sway {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-spr-vine-sway var(--sns-dur, 4.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-vine-sway {
  0%, 100% {
    transform: rotate(-1.6deg);
  }
  50% {
    transform: rotate(1.8deg);
  }
}

.sns-spr-blossoms {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 18px rgba(249, 168, 212, 0.16),
    inset 0 1px 0 rgba(252, 231, 243, 0.36),
    inset 0 -1px 0 rgba(134, 239, 172, 0.22);
}

.sns-spr-blossom-corner {
  position: absolute;
  width: 38px;
  height: 38px;
  opacity: 0.8;
}

.sns-spr-blossom-tl { top: 0; left: 0; }
.sns-spr-blossom-tr { top: 0; right: 0; }
.sns-spr-blossom-bl { bottom: 0; left: 0; }
.sns-spr-blossom-br { bottom: 0; right: 0; }

.sns-spr-dewy {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(249, 168, 212, 0.55);
  background: linear-gradient(
    180deg,
    rgba(252, 231, 243, 0.20) 0%,
    rgba(220, 252, 231, 0.08) 48%,
    rgba(249, 168, 212, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.58),
    inset 0 0 14px rgba(134, 239, 172, 0.22);
}

.sns-spr-dewy-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(252, 231, 243, 0.26) 40%,
    rgba(255, 255, 255, 0.36) 52%,
    rgba(134, 239, 172, 0.22) 64%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-spr-dewy-sheen 4.8s ease-in-out infinite;
}

@keyframes sns-spr-dewy-sheen {
  0%, 54% {
    left: -65%;
  }
  86%, 100% {
    left: 135%;
  }
}

.sns-spr-flower-crown {
  position: absolute;
  top: -12px;
  right: -11px;
  transform: rotate(16deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(131, 24, 67, 0.32));
}

.sns-spr-flower-crown-svg {
  display: block;
}

.sns-spr-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-spr-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-spr-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-spr-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-sparkle-twinkle {
  0%, 100% {
    opacity: 0.16;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.96;
    transform: scale(1.12);
  }
}

.sns-spr-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-spr-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-spr-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-spr-bulb {
  animation: sns-spr-twinkle var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-spr-bulb-glow {
  animation: sns-spr-glow var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-twinkle {
  0%, 100% {
    opacity: 1;
  }
  60% {
    opacity: 0.45;
  }
}

@keyframes sns-spr-glow {
  0%, 100% {
    opacity: 0.36;
  }
  60% {
    opacity: 0.08;
  }
}

.sns-spr-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-spr-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-spr-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-spr-scene-far {
  transition: opacity 0.2s ease;
}

.sns-spr-butterfly {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-spr-flutter var(--sns-dur, 3.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-spr-flutter {
  0%, 100% {
    transform: translateY(0px) scaleX(1);
  }
  25% {
    transform: translateY(-3px) scaleX(0.65);
  }
  50% {
    transform: translateY(-5px) scaleX(1);
  }
  75% {
    transform: translateY(-2px) scaleX(0.68);
  }
}

@media (max-width: 639px) {
  .sns-spr-scene-far {
    display: none;
  }
}

.sns-spr-petals {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-spr-petals-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-spr-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-spr-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-spr-edge-branch {
  position: absolute;
  top: 0;
  width: 98px;
  height: 78px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(120, 53, 15, 0.3));
}

.sns-spr-edge-left {
  left: 0;
}

.sns-spr-edge-right {
  right: 0;
}

.sns-spr-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-spr-sway 5.2s ease-in-out infinite;
}

@keyframes sns-spr-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.9deg);
  }
}

@media (max-width: 639px) {
  .sns-spr-edge-branch {
    width: 70px;
    height: 56px;
  }
}

.sns-still .sns-spr-petal-drop,
.sns-still .sns-spr-vine-sway,
.sns-still .sns-spr-dewy-sheen,
.sns-still .sns-spr-sparkle,
.sns-still .sns-spr-bulb,
.sns-still .sns-spr-bulb-glow,
.sns-still .sns-spr-butterfly,
.sns-still .sns-spr-sway {
  animation: none !important;
}

.sns-still .sns-spr-sparkle {
  opacity: 0.78;
}

.sns-still .sns-spr-dewy-sheen {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .sns-spr-petal-drop,
  .sns-spr-vine-sway,
  .sns-spr-dewy-sheen,
  .sns-spr-sparkle,
  .sns-spr-bulb,
  .sns-spr-bulb-glow,
  .sns-spr-butterfly,
  .sns-spr-sway {
    animation: none !important;
  }

  .sns-spr-dewy-sheen {
    opacity: 0;
  }
}
`.trim();var bn=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6"];function Dr(e,t){let r=Math.max(40,Math.round(e)),o=Math.min(16,r*.06),s=Math.max(24,r-o*2),n=$(Math.round(s/46),2,20),a=s/n,p=[],u=18;for(let c=0;c<n;c++){if(t()<.14&&n>3)continue;let x=Math.round((o+c*a+a*(.2+t()*.6))/2)*2,w=t()>.55,b=Math.round((w?22+t()*16:12+t()*12)/2)*2;u=Math.max(u,b);let l=[],C=[];for(let m=4;m<b-2;m+=6){let h=(m/6+c)%2===0?-1:1;l.push({dy:m,side:h,light:t()>.45}),t()>.52&&C.push({dy:m+2,side:h===1?-1:1,color:bn[Math.floor(t()*bn.length)]})}p.push({x,length:b,leaves:l,blossoms:C,hasBud:t()>.2,duration:3.6+t()*2.2,delay:-(t()*4)})}return{width:r,height:Math.ceil(u+10),vines:p}}function yn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-vines sns-still":"sns-spr-vines",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-spr-vines-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g");a.appendChild(u),a.appendChild(p),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0;if(l<40)return;let C=e.createRng(`spring-vines:${o}`),m=Dr(l,C);for(a.setAttribute("viewBox",`0 0 ${m.width} ${m.height}`),a.style.height=`${m.height}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);let h=Math.min(16,m.width*.06);p.appendChild(i(e.doc,"rect",{x:Math.round(h),y:0,width:Math.max(8,Math.round(m.width-h*2)),height:2,fill:"#166534"}));for(let d of m.vines){let g=i(e.doc,"g",{class:"sns-spr-vine-sway",transform:`translate(${d.x} 0)`});g.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-1,y:0,width:2,height:d.length,fill:"#15803d"}));for(let f of d.leaves){let y=f.side>0?1:-5;g.appendChild(i(e.doc,"rect",{x:y,y:f.dy,width:4,height:2,fill:f.light?"#4ade80":"#22c55e"})),g.appendChild(i(e.doc,"rect",{x:f.side>0?3:-5,y:f.dy+2,width:2,height:2,fill:"#166534"}))}for(let f of d.blossoms){let y=f.side>0?3:-5;g.appendChild(i(e.doc,"rect",{x:y,y:f.dy,width:4,height:4,fill:f.color})),g.appendChild(i(e.doc,"rect",{x:y+1,y:f.dy+1,width:2,height:2,fill:"#fde047"}))}d.hasBud&&(g.appendChild(i(e.doc,"rect",{x:-2,y:d.length,width:4,height:4,fill:"#f472b6"})),g.appendChild(i(e.doc,"rect",{x:-1,y:d.length+2,width:2,height:2,fill:"#fce7f3"}))),u.appendChild(g)}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}var J={name:"spring",mount(e,t){let r=[];r.push(e.injectStyles(gn));let o=P(e.resolveTargets(t.targets.petalCap),e.resolveTargets(t.targets["petal-cap"]),e.resolveTargets(t.targets.snowCap),e.resolveTargets(t.targets["snow-cap"]),e.getDataAttributeTargets("petal-cap"),e.getDataAttributeTargets("snow-cap")),s=P(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=P(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=P(e.resolveTargets(t.targets.vines),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("vines"),e.getDataAttributeTargets("icicles")),p=P(e.resolveTargets(t.targets.blossoms),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("blossoms"),e.getDataAttributeTargets("frost")),u=P(e.resolveTargets(t.targets.dewy),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("dewy"),e.getDataAttributeTargets("frozen")),c=P(e.resolveTargets(t.targets.flowerCrown),e.resolveTargets(t.targets["flower-crown"]),e.resolveTargets(t.targets.santaHat),e.resolveTargets(t.targets["santa-hat"]),e.getDataAttributeTargets("flower-crown"),e.getDataAttributeTargets("santa-hat")),x=P(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),w=P(e.resolveTargets(t.targets.edgeNature),e.resolveTargets(t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),b=Pe(t.lightColors);return o.forEach((l,C)=>{r.push(hn(e,l,t.zIndex,C))}),s.forEach((l,C)=>{r.push(ln(e,l,b,t.zIndex,C))}),n.forEach((l,C)=>{r.push(fn(e,l,t.zIndex,C))}),a.forEach((l,C)=>{r.push(yn(e,l,t.zIndex,C))}),p.forEach(l=>{r.push(en(e,l,t.zIndex))}),u.forEach(l=>{r.push(tn(e,l,t.zIndex))}),c.forEach(l=>{r.push(rn(e,l,t.zIndex))}),x.forEach((l,C)=>{r.push(mn(e,l,t.zIndex,C))}),w.forEach(l=>{r.push(sn(e,l,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.petals)&&r.push(un(e,t.zIndex)),()=>{for(let l=r.length-1;l>=0;l--)r[l]();r.length=0}}};var wn=[{main:"#fb7185",shade:"#e11d48"},{main:"#2dd4bf",shade:"#0d9488"},{main:"#fde047",shade:"#eab308"},{main:"#fb923c",shade:"#ea580c"}];function Yr(e,t){let r=Math.max(40,Math.round(e)),o=Math.min(12,Math.round(r*.05)),s=Math.max(24,r-o*2),n=$(Math.floor(s/20),3,44),a=s/n,p=[],u=18;for(let c=0;c<n;c++){let x=wn[c%wn.length],w=Math.max(10,Math.round(a*.78)),b=15+Math.round(t()*5);u=Math.max(u,b),p.push({x:Math.round(o+c*a+a/2),width:w,length:b,color:x.main,shade:x.shade,duration:3+t()*1.6,delay:-(t()*3.5)})}return{width:r,height:u+8,pennants:p}}function xn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-bunting sns-still":"sns-sum-bunting",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-sum-bunting-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"rect",{height:2,y:0,fill:"#b45309"}),u=i(e.doc,"g");a.appendChild(u),a.appendChild(p),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0;if(l<40)return;let C=e.createRng(`bunting:${o}`),m=Yr(l,C);a.setAttribute("viewBox",`0 0 ${m.width} ${m.height}`),a.style.height=`${m.height}px`;let h=Math.min(12,Math.round(m.width*.05));for(p.setAttribute("x",String(h)),p.setAttribute("width",String(Math.max(12,m.width-h*2)));u.firstChild;)u.removeChild(u.firstChild);for(let d of m.pennants){let g=Math.round(d.width/2),f=i(e.doc,"g",{class:"sns-sum-pennant"});f.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),f.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),f.appendChild(i(e.doc,"polygon",{points:`${d.x-g},2 ${d.x+g},2 ${d.x},${2+d.length}`,fill:d.color})),f.appendChild(i(e.doc,"polygon",{points:`${d.x},2 ${d.x+g},2 ${d.x},${2+d.length}`,fill:d.shade,opacity:"0.35"})),f.appendChild(i(e.doc,"rect",{x:d.x-g,y:2,width:g*2,height:2,fill:"rgba(255,255,255,0.45)"})),u.appendChild(f)}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}function ye(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function Cn(e,t,r){let o=i(e,"svg",{class:`sns-sum-frond sns-sum-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 104 82",width:"104",height:"82",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(104 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-sum-frond-sway"});return ye(e,n,[[0,0,16,4,"#78350f"],[14,2,16,4,"#92400e"],[28,4,18,4,"#14532d"],[44,6,18,4,"#15803d"],[60,10,16,4,"#16a34a"],[74,14,12,4,"#22c55e"],[84,18,8,2,"#4ade80"],[6,4,14,10,"#14532d"],[10,12,12,10,"#15803d"],[20,6,16,10,"#15803d"],[24,14,14,10,"#16a34a"],[28,22,10,8,"#22c55e"],[36,8,16,10,"#16a34a"],[40,16,14,10,"#22c55e"],[44,24,10,6,"#4ade80"],[52,10,16,10,"#16a34a"],[56,18,14,8,"#22c55e"],[60,24,8,6,"#4ade80"],[68,14,14,8,"#22c55e"],[72,20,10,6,"#4ade80"],[80,18,10,4,"#4ade80"],[16,2,14,2,"#4ade80"],[34,4,14,2,"#4ade80"],[52,6,12,2,"#4ade80"],[68,10,10,2,"#4ade80"]]),ye(e,n,[[0,6,8,14,"#14532d"],[4,18,12,14,"#15803d"],[8,30,14,12,"#16a34a"],[12,40,12,10,"#22c55e"],[16,48,8,8,"#16a34a"],[18,54,6,6,"#4ade80"],[20,60,4,4,"#4ade80"],[2,26,6,10,"#14532d"],[4,34,6,8,"#15803d"],[6,42,4,6,"#22c55e"]]),ye(e,n,[[14,12,8,8,"#451a03"],[14,12,6,6,"#78350f"],[16,14,2,2,"#b45309"],[22,16,8,8,"#451a03"],[22,16,6,6,"#78350f"],[24,18,2,2,"#b45309"]]),ye(e,n,[[32,14,6,6,"#fb7185"],[38,14,6,6,"#f43f5e"],[30,20,6,6,"#f43f5e"],[40,20,6,6,"#fb7185"],[34,24,6,6,"#fb7185"],[32,14,2,2,"#fda4af"],[42,20,2,2,"#fda4af"],[36,19,4,4,"#fde047"],[37,20,2,2,"#f97316"]]),s.appendChild(n),o.appendChild(s),o}function vn(e,t,r){let o=t===e.doc.body||t===e.doc.documentElement,s=o?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=o?"sns-sum-edge-nature sns-sum-edge-nature-fixed":"sns-sum-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(Cn(e.doc,"left",e.reducedMotion)),n.appendChild(Cn(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}var Re=["#fb7185","#fde047","#2dd4bf","#fb923c"],Mn=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function Fr(e){return e.length!==Mn.length?!1:e.every((t,r)=>t.trim().toLowerCase()===Mn[r])}function Gr(e){return!Array.isArray(e)||e.length===0||Fr(e)?Re:e}function Hr(e,t=.56){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#78350f";let o=parseInt(r[1],16),s=Math.max(0,Math.round((o>>16&255)*t)),n=Math.max(0,Math.round((o>>8&255)*t)),a=Math.max(0,Math.round((o&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function Nr(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),a=Math.max(40,s-n*2),p=Math.max(1,Math.round(a/128)),u=a/p,c=6,x=[];for(let h=n;h<s-n;h+=2){let d=(h-n)%u/u,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2;x.push({x:h,y:f})}let w=Gr(t),b=$(s<360?38:44,34,50),l=Math.max(3,Math.floor(a/b)),C=a/l,m=[];for(let h=0;h<l;h++){let d=Math.round((n+C*(h+.5))/2)*2,g=(d-n)%u/u,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,y=w[h%w.length];m.push({x:d,y:f,color:y,outline:Hr(y,.56),duration:2+r()*1.6,delay:-(r()*3.2)})}return{width:s,height:28,wirePixels:x,bulbs:m}}function Sn(e,t,r,o,s){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-sum-lights sns-still":"sns-sum-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o);let p=i(e.doc,"svg",{class:"sns-sum-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(u),p.appendChild(c),a.appendChild(p),t.appendChild(a);let x=b=>{let l=t,C=b.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`summer-lights:${s}`),h=Nr(C,r,m);for(p.setAttribute("viewBox",`0 0 ${h.width} ${h.height}`),p.style.width=`${h.width}px`,p.style.height=`${h.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d=0;d<h.wirePixels.length;d++){let g=h.wirePixels[d];u.appendChild(i(e.doc,"rect",{x:g.x,y:g.y,width:2,height:2,fill:d%2===0?"#b45309":"#d97706"}))}for(let d of h.bulbs){let g=i(e.doc,"g",{class:"sns-sum-bulb-group",transform:`translate(${d.x} ${d.y})`});g.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-1,y:2,width:2,height:2,fill:"#92400e"})),g.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:2,fill:"#78350f"})),g.appendChild(i(e.doc,"rect",{class:"sns-sum-bulb-glow",x:-7,y:5,width:14,height:14,rx:7,fill:d.color,opacity:"0.3"})),g.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:10,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-6,y:8,width:12,height:6,fill:d.outline}));let f=i(e.doc,"g",{class:"sns-sum-bulb"});f.appendChild(i(e.doc,"rect",{x:-2,y:6,width:4,height:10,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-4,y:8,width:8,height:6,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"rgba(254, 249, 195, 0.9)"})),g.appendChild(f),c.appendChild(g)}},w=e.observeResize(t,x);return()=>{w(),a.remove(),n()}}var En=[{body:"#2dd4bf",stripe:"#fef08a",fin:"#0f766e"},{body:"#fb7185",stripe:"#ffffff",fin:"#be123c"},{body:"#facc15",stripe:"#0ea5e9",fin:"#a16207"}];function Or(e,t){let r=Math.max(320,Math.round(e)),o=22,s=96,n=s-o,a=8,p=Math.ceil(r/a)+1,u=[],c=2;for(let h=0;h<p;h++){let d=t();d<.24?c=Math.max(0,c-1):d>.72&&(c=Math.min(5,c+1)),u.push({x:h*a,w:a,h:c*2})}let x=Math.round(r*(.28+t()*.44)),w=$(Math.floor(r/82),5,20),b=r/w,l=[],C=!1,m=!1;for(let h=0;h<w;h++){let d=b*h+b*(.22+t()*.56),f=Math.abs(d/r-.5)*2>.78,y;if(!C&&h===Math.floor(w*.5))y="umbrella",C=!0;else if(!m&&h===Math.max(1,Math.floor(w*.3)))y="surfboard",m=!0;else{let M=t();M<.32?y="palm":M<.44?y="surfboard":M<.62?y="starfish":M<.8?y="shell":y="duneGrass"}let v=y==="palm"?.92+t()*.24:y==="umbrella"?.96+t()*.1:.88+t()*.22;l.push({kind:y,x:Math.round(d),scale:Number(v.toFixed(2)),variant:Math.floor(t()*3),far:f})}return{width:r,height:s,groundY:n,sunX:x,duneSteps:u,props:l}}function U(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function Br(e,t,r){let o=i(e,"g",{class:"sns-sum-sun-pulse",transform:`translate(${t} ${r})`});return U(e,o,[[-26,-12,52,12,"rgba(254, 240, 138, 0.22)"],[-22,-20,44,20,"rgba(254, 240, 138, 0.28)"],[-16,-24,32,4,"rgba(253, 224, 71, 0.26)"],[-18,-10,36,10,"#f59e0b"],[-16,-16,32,8,"#facc15"],[-12,-20,24,6,"#fde047"],[-8,-22,16,4,"#fef08a"],[-24,-18,4,2,"#fef08a"],[20,-18,4,2,"#fef08a"],[-2,-28,4,4,"#fef08a"],[-16,-26,2,2,"#fde047"],[14,-26,2,2,"#fde047"]]),o}function Wr(e,t,r,o,s,n,a){let p=s%2===0?1:-1,u=i(e,"g",{class:n?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${o*p} ${o})`});u.appendChild(i(e,"rect",{x:-10,y:-2,width:22,height:2,fill:"rgba(180, 83, 9, 0.24)"}));let c=i(e,"g",{class:a?"":"sns-sum-palm-sway"});return c.style.setProperty("--sns-dur",`${(4.6+s*.6).toFixed(2)}s`),c.style.setProperty("--sns-delay",`${(-s*1.1).toFixed(2)}s`),U(e,c,[[-4,-8,8,8,"#78350f"],[-2,-8,4,8,"#92400e"],[-2,-16,6,8,"#78350f"],[0,-16,4,8,"#b45309"],[0,-24,6,8,"#78350f"],[2,-24,4,8,"#92400e"],[2,-32,6,8,"#78350f"],[4,-32,4,8,"#b45309"],[4,-40,6,8,"#78350f"],[6,-40,2,8,"#92400e"],[6,-46,4,6,"#92400e"],[-4,-6,8,2,"#451a03"],[-2,-14,6,2,"#451a03"],[0,-22,6,2,"#451a03"],[2,-30,6,2,"#451a03"],[4,-38,6,2,"#451a03"],[4,-46,4,4,"#451a03"],[6,-46,2,2,"#78350f"],[10,-44,4,4,"#5c2d12"],[10,-44,2,2,"#92400e"],[4,-52,8,6,"#14532d"],[2,-54,12,4,"#15803d"],[4,-56,8,2,"#22c55e"],[-6,-52,10,4,"#15803d"],[-12,-50,10,4,"#16a34a"],[-18,-46,10,4,"#15803d"],[-22,-42,6,4,"#14532d"],[-16,-48,8,2,"#4ade80"],[-10,-52,6,2,"#4ade80"],[-4,-46,8,4,"#14532d"],[-10,-42,8,4,"#15803d"],[-14,-38,6,4,"#16a34a"],[-16,-34,4,4,"#14532d"],[10,-52,10,4,"#15803d"],[18,-50,10,4,"#16a34a"],[24,-46,8,4,"#15803d"],[28,-42,6,4,"#14532d"],[14,-52,10,2,"#4ade80"],[22,-48,6,2,"#22c55e"],[12,-46,8,4,"#14532d"],[18,-42,8,4,"#15803d"],[22,-38,6,4,"#16a34a"],[24,-34,4,4,"#14532d"]]),u.appendChild(c),u}function _r(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return U(e,n,[[-16,-2,32,2,"rgba(180, 83, 9, 0.24)"],[-1,-30,2,30,"#92400e"],[0,-30,1,30,"#b45309"],[-20,-28,40,2,"#9f1239"],[-22,-30,44,4,"#f43f5e"],[-18,-34,36,4,"#fb7185"],[-14,-38,28,4,"#f43f5e"],[-8,-42,16,4,"#fb7185"],[-2,-44,4,2,"#facc15"],[-12,-34,8,6,"#ffffff"],[-10,-38,6,4,"#f8fafc"],[4,-34,8,6,"#ffffff"],[4,-38,6,4,"#f8fafc"],[-4,-42,4,4,"#ffffff"],[-22,-26,4,2,"#fb7185"],[-14,-26,4,2,"#ffffff"],[-6,-26,4,2,"#fb7185"],[2,-26,4,2,"#ffffff"],[10,-26,4,2,"#fb7185"],[18,-26,4,2,"#ffffff"]]),n}function Vr(e,t,r,o,s,n){let a=En[s%En.length],p=i(e,"g",{class:n?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${o}) rotate(-10)`});return U(e,p,[[-6,-2,12,2,"rgba(180, 83, 9, 0.22)"],[4,-10,4,4,a.fin],[-4,-14,8,14,a.body],[-6,-26,12,14,a.body],[-4,-34,8,8,a.body],[-2,-38,4,4,a.body],[-1,-36,2,34,a.stripe],[-4,-28,2,8,"rgba(255,255,255,0.45)"]]),p}function Ur(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return U(e,n,[[-1,-10,2,4,"#fb7185"],[-3,-6,6,4,"#fb7185"],[-7,-6,4,2,"#fb7185"],[3,-6,4,2,"#fb7185"],[-5,-2,3,2,"#f97316"],[2,-2,3,2,"#f97316"],[-1,-5,2,2,"#fef08a"]]),n}function Qr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return U(e,n,[[-5,-2,10,2,"#fed7aa"],[-6,-6,12,4,"#ffedd5"],[-4,-8,8,2,"#ffffff"],[-2,-6,1,4,"#fdba74"],[1,-6,1,4,"#fdba74"]]),n}function Xr(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return U(e,n,[[-6,-4,2,4,"#16a34a"],[-8,-8,2,4,"#22c55e"],[-2,-10,2,10,"#15803d"],[2,-8,2,8,"#22c55e"],[4,-12,2,4,"#4ade80"],[6,-6,2,6,"#16a34a"]]),n}function kn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-scene sns-sum-scene-overlay sns-still":"sns-sum-scene sns-sum-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-sum-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||800;if(w<80)return;let b=e.createRng(`summer-scene:${o}`),l=Or(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=l.groundY-12;a.appendChild(Br(e.doc,l.sunX,C));let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:C,width:l.width,height:14,fill:"#0284c7"})),m.appendChild(i(e.doc,"rect",{x:0,y:C+4,width:l.width,height:10,fill:"#0ea5e9"})),m.appendChild(i(e.doc,"rect",{x:0,y:C+8,width:l.width,height:6,fill:"#2dd4bf"}));let h=i(e.doc,"g",{class:e.reducedMotion?"":"sns-sum-wave-shimmer"});for(let f=8;f<l.width-16;f+=48)h.appendChild(i(e.doc,"rect",{x:f,y:C+10,width:24,height:2,fill:"rgba(255, 255, 255, 0.85)"})),h.appendChild(i(e.doc,"rect",{x:f+18,y:C+3,width:14,height:2,fill:"rgba(186, 230, 253, 0.7)"}));m.appendChild(h),a.appendChild(m);let d=i(e.doc,"g");for(let f of l.props)f.kind==="palm"?d.appendChild(Wr(e.doc,f.x,l.groundY+2,f.scale,f.variant,f.far,e.reducedMotion)):f.kind==="umbrella"?d.appendChild(_r(e.doc,f.x,l.groundY+2,f.scale,f.far)):f.kind==="surfboard"?d.appendChild(Vr(e.doc,f.x,l.groundY+2,f.scale,f.variant,f.far)):f.kind==="starfish"?d.appendChild(Ur(e.doc,f.x,l.groundY+6,f.scale,f.far)):f.kind==="shell"?d.appendChild(Qr(e.doc,f.x,l.groundY+6,f.scale,f.far)):d.appendChild(Xr(e.doc,f.x,l.groundY+2,f.scale,f.far));a.appendChild(d);let g=i(e.doc,"g");g.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#fcd34d"}));for(let f of l.duneSteps)f.h>0&&(g.appendChild(i(e.doc,"rect",{x:f.x,y:l.groundY-f.h,width:f.w,height:f.h+2,fill:"#fde68a"})),g.appendChild(i(e.doc,"rect",{x:f.x,y:l.groundY-f.h+2,width:f.w,height:2,fill:"#fcd34d"})));g.appendChild(i(e.doc,"rect",{x:0,y:l.height-6,width:l.width,height:6,fill:"#f59e0b"}));for(let f=14;f<l.width-14;f+=36)g.appendChild(i(e.doc,"rect",{x:f,y:l.groundY+4+f*7%8,width:2,height:2,fill:"#fef9c3",opacity:"0.85"}));a.appendChild(g)},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var $n=["#fef08a","#fde047","#7dd3fc","#ffffff"];function Ln(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-sparkles sns-still":"sns-sum-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let a=i(e.doc,"svg",{class:"sns-sum-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||0,b=c.height||x.offsetHeight||0;if(w<40||b<24)return;let l=e.createRng(`summer-sparkles:${o}`),C=$(Math.round(w*b/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${w} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let m=0;m<C;m++){let h=l(),d,g;h<.35?(d=18+l()*(w-36),g=10+l()*Math.min(48,b*.25)):h<.68?(d=14+l()*Math.min(90,w*.16),g=18+l()*(b-36)):(d=w-14-l()*Math.min(90,w*.16),g=18+l()*(b-36));let f=3.2+l()*3.8,y=2.4+l()*2.4,v=-(l()*4.2),M=$n[Math.floor(l()*$n.length)],E=i(e.doc,"path",{class:"sns-sum-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:M,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${y.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),a.appendChild(E)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var An=`
.sns-sum-wave-cap,
.sns-sum-lights,
.sns-sum-scene,
.sns-sum-motes,
.sns-sum-bunting,
.sns-sum-sun-glow,
.sns-sum-sunny,
.sns-sum-sun-hat,
.sns-sum-sparkles,
.sns-sum-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-sum-wave-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sum-wave-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(2, 132, 199, 0.28));
}

.sns-sum-drop {
  animation: sns-sum-drop var(--sns-dur, 3.0s) ease-in var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-drop {
  0%, 16% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.92;
    transform: translateY(2px);
  }
  80% {
    opacity: 0.5;
    transform: translateY(16px);
  }
  100% {
    opacity: 0;
    transform: translateY(22px);
  }
}

.sns-sum-bunting {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-sum-bunting-svg {
  display: block;
  width: 100%;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.22));
}

.sns-sum-pennant {
  transform-box: fill-box;
  transform-origin: top center;
  animation: sns-sum-pennant-sway var(--sns-dur, 3.6s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-pennant-sway {
  0%, 100% {
    transform: rotate(-1.5deg);
  }
  50% {
    transform: rotate(1.5deg);
  }
}

.sns-sum-sun-glow {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 20px rgba(253, 224, 71, 0.16),
    inset 0 1px 0 rgba(254, 240, 138, 0.38);
}

.sns-sum-sun-corner {
  position: absolute;
  width: 36px;
  height: 36px;
  opacity: 0.78;
}

.sns-sum-sun-tr { top: 0; right: 0; }
.sns-sum-sun-bl { bottom: 0; left: 0; }
.sns-sum-sun-br { bottom: 0; right: 0; }

.sns-sum-sun-hat {
  position: absolute;
  top: -13px;
  right: -12px;
  transform: rotate(16deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.32));
}

.sns-sum-sun-hat-svg {
  display: block;
}

.sns-sum-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sum-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-sum-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-sum-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-sparkle-twinkle {
  0%, 100% {
    opacity: 0.18;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.98;
    transform: scale(1.12);
  }
}

.sns-sum-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-sum-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-sum-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-sum-bulb {
  animation: sns-sum-twinkle var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-sum-bulb-glow {
  animation: sns-sum-glow var(--sns-dur, 2.4s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-twinkle {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.62;
  }
}

@keyframes sns-sum-glow {
  0%, 100% {
    opacity: 0.42;
  }
  50% {
    opacity: 0.14;
  }
}

.sns-sum-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-sum-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-sum-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-sum-scene-far {
  transition: opacity 0.2s ease;
}

.sns-sum-palm-sway {
  transform-box: fill-box;
  transform-origin: bottom center;
  animation: sns-sum-palm-sway var(--sns-dur, 5.2s) ease-in-out var(--sns-delay, 0s) infinite;
}

@keyframes sns-sum-palm-sway {
  0%, 100% {
    transform: rotate(-1.6deg);
  }
  50% {
    transform: rotate(1.6deg);
  }
}

.sns-sum-sun-pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-sum-sun-pulse 4.4s ease-in-out infinite;
}

@keyframes sns-sum-sun-pulse {
  0%, 100% {
    opacity: 0.92;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.04);
  }
}

.sns-sum-wave-shimmer {
  animation: sns-sum-wave-shimmer 3.8s ease-in-out infinite;
}

@keyframes sns-sum-wave-shimmer {
  0%, 100% {
    transform: translateX(0px);
    opacity: 0.86;
  }
  50% {
    transform: translateX(6px);
    opacity: 1;
  }
}

@media (max-width: 639px) {
  .sns-sum-scene-far {
    display: none;
  }
}

.sns-sum-motes {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-sum-motes-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-sum-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sum-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-sum-frond {
  position: absolute;
  top: 0;
  width: 104px;
  height: 82px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.3));
}

.sns-sum-edge-left {
  left: 0;
}

.sns-sum-edge-right {
  right: 0;
}

.sns-sum-frond-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-sum-frond-sway 5.0s ease-in-out infinite;
}

@keyframes sns-sum-frond-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(2.4deg);
  }
}

@media (max-width: 639px) {
  .sns-sum-frond {
    width: 72px;
    height: 58px;
  }
}

.sns-sum-sunny {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(56, 189, 248, 0.5);
  background: linear-gradient(
    180deg,
    rgba(254, 240, 138, 0.16) 0%,
    rgba(45, 212, 191, 0.06) 48%,
    rgba(14, 165, 233, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(254, 240, 138, 0.58),
    inset 0 0 14px rgba(56, 189, 248, 0.2);
}

.sns-sum-sunny-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(254, 240, 138, 0.36) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-sum-sunny-sheen 4.8s ease-in-out infinite;
}

@keyframes sns-sum-sunny-sheen {
  0%, 52% {
    left: -65%;
  }
  84%, 100% {
    left: 135%;
  }
}

.sns-still .sns-sum-drop,
.sns-still .sns-sum-pennant,
.sns-still .sns-sum-sparkle,
.sns-still .sns-sum-bulb,
.sns-still .sns-sum-bulb-glow,
.sns-still .sns-sum-palm-sway,
.sns-still .sns-sum-sun-pulse,
.sns-still .sns-sum-wave-shimmer,
.sns-still .sns-sum-frond-sway,
.sns-still .sns-sum-sunny-sheen {
  animation: none !important;
}

.sns-still .sns-sum-sparkle {
  opacity: 0.78;
}

.sns-still .sns-sum-sunny-sheen {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .sns-sum-drop,
  .sns-sum-pennant,
  .sns-sum-sparkle,
  .sns-sum-bulb,
  .sns-sum-bulb-glow,
  .sns-sum-palm-sway,
  .sns-sum-sun-pulse,
  .sns-sum-wave-shimmer,
  .sns-sum-frond-sway,
  .sns-sum-sunny-sheen {
    animation: none !important;
  }
}
`.trim();function qr(e,t,r,o,s){let n=i(e,"g",{transform:`translate(${r} ${o})`,opacity:String(s),"shape-rendering":"crispEdges"}),a=[[-2,-2,4,4,"#fde047"],[-3,-1,6,2,"#fef08a"],[-1,-3,2,6,"#fef08a"],[-1,-6,2,2,"#facc15"],[-1,4,2,2,"#facc15"],[-6,-1,2,2,"#facc15"],[4,-1,2,2,"#facc15"],[-5,-5,2,2,"#fef08a"],[3,-5,2,2,"#fef08a"],[-5,3,2,2,"#fef08a"],[3,3,2,2,"#fef08a"]];for(let[p,u,c,x,w]of a)n.appendChild(i(e,"rect",{x:p,y:u,width:c,height:x,fill:w}));t.appendChild(n)}function Kr(e,t,r,o,s){let n=i(e,"g",{transform:`translate(${r} ${o})`,opacity:String(s),"shape-rendering":"crispEdges"}),a=[[-1,-6,2,4,"#fb7185"],[-2,-2,4,4,"#fb7185"],[-6,-2,4,2,"#fb7185"],[2,-2,4,2,"#fb7185"],[-4,2,2,4,"#fb923c"],[2,2,2,4,"#fb923c"],[-1,-1,2,2,"#fef08a"]];for(let[p,u,c,x,w]of a)n.appendChild(i(e,"rect",{x:p,y:u,width:c,height:x,fill:w}));t.appendChild(n)}function Pn(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-sum-sun-glow",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(a,p,u,c,x)=>{let w=i(e.doc,"svg",{class:`sns-sum-sun-corner sns-sum-sun-${a}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true"});return p==="sun"?qr(e.doc,w,u,c,x):Kr(e.doc,w,u,c,x),w};return s.appendChild(n("tr","sun",24,12,.62)),s.appendChild(n("bl","starfish",12,24,.52)),s.appendChild(n("br","sun",24,24,.45)),t.appendChild(s),()=>{s.remove(),o()}}function Rn(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-sum-sun-hat",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-sum-sun-hat-svg",viewBox:"0 0 44 28",width:"32",height:"20",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"ellipse",{cx:"22",cy:"20",rx:"20",ry:"6.2",fill:"#d97706"})),n.appendChild(i(e.doc,"ellipse",{cx:"22",cy:"18.5",rx:"20",ry:"5.8",fill:"#fde68a"})),n.appendChild(i(e.doc,"ellipse",{cx:"22",cy:"18.5",rx:"15.5",ry:"3.8",fill:"none",stroke:"#f59e0b","stroke-width":"0.9","stroke-dasharray":"3 2"})),n.appendChild(i(e.doc,"path",{d:"M 11 18 C 11 8, 15 4, 22 4 C 29 4, 33 8, 33 18 Z",fill:"#fcd34d"})),n.appendChild(i(e.doc,"path",{d:"M 14 14 C 15 8, 18 6, 22 6",fill:"none",stroke:"rgba(255, 255, 255, 0.55)","stroke-width":"2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 11.2 14.5 Q 22 17.6 32.8 14.5 L 33 18 Q 22 21 11 18 Z",fill:"#2dd4bf"})),n.appendChild(i(e.doc,"path",{d:"M 11.5 15.2 Q 22 18.2 32.5 15.2",fill:"none",stroke:"#0ea5e9","stroke-width":"1",opacity:"0.75"})),n.appendChild(i(e.doc,"circle",{cx:"30.5",cy:"16.5",r:"2.1",fill:"#fb7185"})),n.appendChild(i(e.doc,"circle",{cx:"30.5",cy:"16.5",r:"0.8",fill:"#fef08a"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}var Tn=["254, 240, 138","253, 224, 71","251, 146, 60","125, 211, 252"];function zn(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-sum-motes",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let o=e.doc.createElement("canvas");o.className="sns-sum-motes-canvas",o.setAttribute("aria-hidden","true"),r.appendChild(o),e.doc.body.appendChild(r);let s=o.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("sun-motes"),a=0,p=0,u=[],c=0,x=0,w=!1,b=m=>{let h=n()<.28,d=h?6+n()*10:1.5+n()*2.5,g=h?10+n()*12:16+n()*20,f=h?.08+n()*.12:.35+n()*.45,y=Tn[Math.floor(n()*(h?3:Tn.length))];return{x:n()*a,y:m?p+d+n()*20:n()*p,radius:d,speedY:g,drift:8+n()*14,phase:n()*Math.PI*2,alpha:f,color:y,kind:h?"bokeh":"mote"}},l=()=>{let m=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,p=e.win.innerHeight||768,o.width=Math.round(a*m),o.height=Math.round(p*m),s.setTransform(m,0,0,m,0,0);let h=Math.max(28,Math.min(72,Math.round(a*p/18e3)));if(u.length<h)for(;u.length<h;)u.push(b(!1));else u.length>h&&(u=u.slice(0,h))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=m=>{if(w)return;x===0&&(x=m);let h=Math.min(.05,(m-x)/1e3);x=m;let d=Math.sin(m*28e-5)*10;s.clearRect(0,0,a,p);for(let g=0;g<u.length;g++){let f=u[g];if(f.y-=f.speedY*h,f.phase+=h*(.65+(f.kind==="bokeh"?.15:.35)),f.x+=(Math.sin(f.phase)*f.drift+d*(f.kind==="bokeh"?.45:.7))*h,f.y<-f.radius-16){u[g]=b(!0);continue}f.x<-f.radius-16?f.x=a+f.radius+16:f.x>a+f.radius+16&&(f.x=-f.radius-16);let y=.75+.25*Math.sin(f.phase*1.4),v=Math.min(1,f.alpha*y);if(f.kind==="bokeh")s.beginPath(),s.arc(f.x,f.y,f.radius,0,Math.PI*2),s.fillStyle=`rgba(${f.color}, ${v.toFixed(3)})`,s.fill();else{let M=Math.max(2,Math.round(f.radius*1.5));s.fillStyle=`rgba(${f.color}, ${v.toFixed(3)})`,s.fillRect(Math.round(f.x),Math.round(f.y),M,M)}}c=e.win.requestAnimationFrame(C)};return c=e.win.requestAnimationFrame(C),()=>{w=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}function In(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-sum-sunny sns-still":"sns-sum-sunny",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-sum-sunny-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}function Zr(e,t,r,o){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,o/2)),a=$(F(s.borderTopLeftRadius,0),0,n),p=$(F(s.borderTopRightRadius,0),0,n);return[a,p]}function jr(e,t,r,o){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-o&&o>0){let s=e-(t-o);return o-Math.sqrt(Math.max(0,o*o-s*s))}return 0}function Jr(e,t,r,o,s){let a=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),u=a<=p+16,c=Math.min(u?p*.28:Math.max(r,o)*.72,10),x=u?a*.12:r>2?Math.max(0,r*.16):0,w=u?a*.12:o>2?Math.max(0,o*.16):0,b=Math.floor(x/2)*2,l=Math.ceil((a-w)/2)*2,C=Math.max(8,l-b),m=Math.max(4,Math.floor(C/2)),h=u||p<=48?4:5,d=u?.5:Math.max(1.5,Math.round(C/72)+.5),g=u?0:s()*Math.PI*2,f=s()*Math.PI*2,y=[];for(let S=0;S<m;S++){let R=(S+.5)/m,D=Math.pow(Math.sin(R*Math.PI),.4);if(u)y.push($(Math.round(D*h),1,h));else{let T=.5+.5*Math.sin(R*Math.PI*2*d+g),z=.5+.5*Math.sin(R*Math.PI*2*(d*1.5)+f),I=Math.pow(T,.85)*.65+z*.35,Y=Math.round((.28+I*.72)*h*(.45+.55*D));y.push($(Y,1,h))}}let v=[...y];for(let S=1;S<m;S++)v[S]>v[S-1]+1&&(v[S]=v[S-1]+1);for(let S=m-2;S>=0;S--)v[S]>v[S+1]+1&&(v[S]=v[S+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let M=[],E=0,k=2;for(let S=0;S<m;S++){let R=b+S*2,D=R+2/2,T=jr($(D,0,a),a,r,o),z=Math.min(T,c),I=Math.round(z/2)*2,Y=v[S]*2,G=I-Y,H=I+2;G<E&&(E=G),H>k&&(k=H);let ne=v[S]>=Math.max(2,h-1)||S>0&&v[S]>v[S-1];M.push({x:R,topY:G,bottomY:H,foam:ne})}let A=Math.ceil(Math.abs(E))+2,L=Math.ceil(k+A+2);return{cols:M,px:2,overhangTop:A,viewHeight:L}}function Dn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-wave-cap sns-still":"sns-sum-wave-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-sum-wave-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g");a.appendChild(p),a.appendChild(u),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0,C=w.height||b.offsetHeight||0;if(l<20||C<14)return;let[m,h]=Zr(e.win,t,l,C),d=e.createRng(`wave-cap:${o}`),{cols:g,px:f,overhangTop:y,viewHeight:v}=Jr(l,C,m,h,d);for(a.setAttribute("viewBox",`0 ${-y} ${l} ${v}`),a.style.left="0px",a.style.top=`${-y}px`,a.style.width=`${l}px`,a.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let M of g){let E=M.bottomY-M.topY;p.appendChild(i(e.doc,"rect",{x:M.x,y:M.topY,width:f,height:E,fill:"#0ea5e9"})),p.appendChild(i(e.doc,"rect",{x:M.x,y:M.bottomY-f,width:f,height:f,fill:"#0284c7"})),E>=f*3&&p.appendChild(i(e.doc,"rect",{x:M.x,y:M.topY+f,width:f,height:f,fill:M.foam?"#2dd4bf":"#38bdf8"})),u.appendChild(i(e.doc,"rect",{x:M.x,y:M.topY,width:f,height:f,fill:M.foam?"#ffffff":"#7dd3fc"}))}if(!e.reducedMotion&&l>=110){let M=Math.min(3,Math.max(1,Math.floor(l/200)));for(let E=0;E<M;E++){let k=g[Math.floor((.18+d()*.64)*g.length)];if(!k)continue;let A=i(e.doc,"rect",{class:"sns-sum-drop",x:k.x,y:k.bottomY,width:2,height:2,fill:E%2===0?"#7dd3fc":"#e0f2fe"});A.style.setProperty("--sns-dur",`${(2.8+d()*2).toFixed(2)}s`),A.style.setProperty("--sns-delay",`${(-d()*3.8).toFixed(2)}s`),u.appendChild(A)}}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}var Yn=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function ea(e){return e.length!==Yn.length?!1:e.every((t,r)=>t.trim().toLowerCase()===Yn[r])}var ee={name:"summer",mount(e,t){let r=[];r.push(e.injectStyles(An));let o=P(e.resolveTargets(t.targets.waveCap??t.targets["wave-cap"]??t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("wave-cap"),e.getDataAttributeTargets("snow-cap")),s=P(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=P(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=P(e.resolveTargets(t.targets.bunting??t.targets.icicles),e.getDataAttributeTargets("bunting"),e.getDataAttributeTargets("icicles")),p=P(e.resolveTargets(t.targets.sunGlow??t.targets["sun-glow"]??t.targets.frost),e.getDataAttributeTargets("sun-glow"),e.getDataAttributeTargets("frost")),u=P(e.resolveTargets(t.targets.sunny??t.targets.frozen),e.getDataAttributeTargets("sunny"),e.getDataAttributeTargets("frozen")),c=P(e.resolveTargets(t.targets.sunHat??t.targets["sun-hat"]??t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("sun-hat"),e.getDataAttributeTargets("santa-hat")),x=P(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),w=P(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),b=ea(t.lightColors)?Re:t.lightColors;return o.forEach((l,C)=>{r.push(Dn(e,l,t.zIndex,C))}),s.forEach((l,C)=>{r.push(Sn(e,l,b,t.zIndex,C))}),n.forEach((l,C)=>{r.push(kn(e,l,t.zIndex,C))}),a.forEach((l,C)=>{r.push(xn(e,l,t.zIndex,C))}),p.forEach(l=>{r.push(Pn(e,l,t.zIndex))}),u.forEach(l=>{r.push(In(e,l,t.zIndex))}),c.forEach(l=>{r.push(Rn(e,l,t.zIndex))}),x.forEach((l,C)=>{r.push(Ln(e,l,t.zIndex,C))}),w.forEach(l=>{r.push(vn(e,l,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.sunMotes)&&r.push(zn(e,t.zIndex)),()=>{for(let l=r.length-1;l>=0;l--)r[l]();r.length=0}}};function ae(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function Fn(e,t,r){let o=i(e,"svg",{class:`sns-edge-bough sns-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 96 76",width:"96",height:"76",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(96 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-sway"});return ae(e,n,[[0,0,12,6,"#5c3a21"],[10,4,14,4,"#5c3a21"],[22,6,14,4,"#6b4423"],[34,8,12,4,"#6b4423"],[44,10,10,4,"#78350f"],[12,8,4,12,"#5c3a21"],[14,18,4,10,"#6b4423"]]),ae(e,n,[[0,6,26,8,"#14532d"],[2,12,22,6,"#166534"],[6,16,14,6,"#15803d"],[20,4,24,10,"#14532d"],[22,10,26,8,"#166534"],[26,16,20,6,"#15803d"],[30,20,12,4,"#22c55e"],[42,6,20,8,"#14532d"],[46,12,22,6,"#166534"],[54,16,18,4,"#15803d"],[64,18,12,4,"#22c55e"],[72,20,6,2,"#22c55e"],[4,20,18,12,"#14532d"],[6,26,16,10,"#166534"],[8,34,12,8,"#15803d"],[10,40,8,6,"#22c55e"],[12,44,4,4,"#22c55e"]]),ae(e,n,[[0,0,24,4,"#ffffff"],[2,4,18,2,"#dbeafe"],[24,2,22,4,"#ffffff"],[26,6,16,2,"#dbeafe"],[44,6,18,4,"#ffffff"],[48,10,12,2,"#dbeafe"],[62,12,10,4,"#ffffff"],[6,22,10,4,"#ffffff"],[8,26,6,2,"#dbeafe"]]),ae(e,n,[[18,12,6,6,"#dc2626"],[18,12,2,2,"#fca5a5"],[24,16,6,6,"#b91c1c"],[24,16,2,2,"#fca5a5"],[14,18,6,6,"#ef4444"],[14,18,2,2,"#fecaca"],[42,14,6,6,"#dc2626"],[42,14,2,2,"#fca5a5"],[48,18,6,6,"#b91c1c"],[48,18,2,2,"#fca5a5"],[28,24,8,8,"#78350f"],[30,22,4,2,"#92400e"],[30,26,2,2,"#b45309"],[32,28,2,2,"#b45309"]]),ae(e,n,[[54,22,2,8,"#bae6fd"],[54,30,2,4,"#e0f2fe"],[16,48,2,6,"#bae6fd"],[16,54,2,4,"#e0f2fe"]]),s.appendChild(n),o.appendChild(s),o}function Gn(e,t,r){let o=t===e.doc.body||t===e.doc.documentElement,s=o?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=o?"sns-edge-nature sns-edge-nature-fixed":"sns-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(Fn(e.doc,"left",e.reducedMotion)),n.appendChild(Fn(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}function ta(e,t,r,o,s,n){let a=i(e,"g",{transform:`translate(${r} ${o})`,opacity:String(n),stroke:"#e0f2fe","stroke-width":"1.1","stroke-linecap":"round",fill:"none"});for(let p=0;p<6;p++){let u=p*60,c=i(e,"g",{transform:`rotate(${u})`});c.appendChild(i(e,"line",{x1:"0",y1:"0",x2:"0",y2:String(-s)}));let x=-s*.58,w=s*.28;c.appendChild(i(e,"path",{d:`M ${(-w*.72).toFixed(1)} ${(x-w*.62).toFixed(1)} L 0 ${x.toFixed(1)} L ${(w*.72).toFixed(1)} ${(x-w*.62).toFixed(1)}`})),a.appendChild(c)}t.appendChild(a)}function Hn(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-frost",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(a,p,u,c,x)=>{let w=i(e.doc,"svg",{class:`sns-frost-corner sns-frost-${a}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true"});return ta(e.doc,w,p,u,c,x),w};return s.appendChild(n("tr",24,12,7.5,.55)),s.appendChild(n("bl",12,24,6.5,.45)),s.appendChild(n("br",24,24,8.5,.5)),t.appendChild(s),()=>{s.remove(),o()}}function Nn(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-frozen sns-still":"sns-frozen",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-frozen-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}function na(e,t){let r=Math.max(40,e),o=Math.min(14,r*.06),s=Math.max(24,r-o*2),n=$(Math.round(s/18),3,42),a=s/n,p=[],u=14;for(let c=0;c<n;c++){let x=t()>.62;if(t()<.14)continue;let b=$(a*(.45+t()*.4),5,13),l=x?16+t()*16:7+t()*10;u=Math.max(u,l),p.push({x:o+c*a+a*(.2+t()*.6),width:b,length:l})}return{width:r,height:Math.ceil(u+6),spikes:p}}function On(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-icicles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-icicles-svg",focusable:"false","aria-hidden":"true"}),p=i(e.doc,"defs"),u=`sns-icicle-grad-${o}`,c=i(e.doc,"linearGradient",{id:u,x1:"0%",y1:"0%",x2:"0%",y2:"100%"});c.appendChild(i(e.doc,"stop",{offset:"0%","stop-color":"#ffffff","stop-opacity":"0.95"})),c.appendChild(i(e.doc,"stop",{offset:"45%","stop-color":"#bae6fd","stop-opacity":"0.86"})),c.appendChild(i(e.doc,"stop",{offset:"100%","stop-color":"#e0f2fe","stop-opacity":"0.7"})),p.appendChild(c),a.appendChild(p);let x=i(e.doc,"path",{fill:"rgba(240, 249, 255, 0.9)"}),w=i(e.doc,"g");a.appendChild(w),a.appendChild(x),n.appendChild(a),t.appendChild(n);let b=C=>{let m=C.width||t.offsetWidth||0;if(m<40)return;let h=e.createRng(`icicles:${o}`),d=na(m,h);a.setAttribute("viewBox",`0 0 ${d.width} ${d.height}`),a.style.height=`${d.height}px`;let g=Math.min(14,d.width*.06);for(x.setAttribute("d",`M ${g.toFixed(1)} 0 L ${(d.width-g).toFixed(1)} 0 L ${(d.width-g-4).toFixed(1)} 2.5 L ${(g+4).toFixed(1)} 2.5 Z`);w.firstChild;)w.removeChild(w.firstChild);for(let f of d.spikes){let y=f.width/2,v=i(e.doc,"g");v.appendChild(i(e.doc,"path",{d:`M ${(f.x-y).toFixed(1)} 0 Q ${(f.x-y*.35).toFixed(1)} ${(f.length*.52).toFixed(1)}, ${f.x.toFixed(1)} ${f.length.toFixed(1)} Q ${(f.x+y*.35).toFixed(1)} ${(f.length*.52).toFixed(1)}, ${(f.x+y).toFixed(1)} 0 Z`,fill:`url(#${u})`})),v.appendChild(i(e.doc,"path",{d:`M ${(f.x-y*.32).toFixed(1)} 1.5 L ${(f.x-.3).toFixed(1)} ${(f.length*.72).toFixed(1)}`,stroke:"rgba(255, 255, 255, 0.9)","stroke-width":"0.9","stroke-linecap":"round"})),w.appendChild(v)}},l=e.observeResize(t,b);return()=>{l(),n.remove(),s()}}var sa="#1e293b";function ra(e,t=.52){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return sa;let o=parseInt(r[1],16),s=Math.max(0,Math.round((o>>16&255)*t)),n=Math.max(0,Math.round((o>>8&255)*t)),a=Math.max(0,Math.round((o&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function aa(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),a=Math.max(40,s-n*2),p=Math.max(1,Math.round(a/120)),u=a/p,c=4,x=[],w=[];for(let h=n;h<s-n;h+=2){let d=(h-n)%u/u,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2;x.push({x:h,y:f}),w.push(`${h===n?"M":"L"} ${h} ${f}`)}let b=$(s<360?34:38,30,44),l=Math.max(3,Math.floor(a/b)),C=a/l,m=[];for(let h=0;h<l;h++){let d=Math.round((n+C*(h+.5))/2)*2,g=(d-n)%u/u,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,y=t[h%t.length];m.push({x:d,y:f,color:y,outline:ra(y,.52),angle:0,duration:1.6+r()*1.4,delay:-(r()*3)})}return{width:s,height:24,wirePath:w.join(" "),wirePixels:x,bulbs:m}}function Bn(e,t,r,o,s){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-lights sns-still":"sns-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(o);let p=i(e.doc,"svg",{class:"sns-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(u),p.appendChild(c),a.appendChild(p),t.appendChild(a);let x=b=>{let l=t,C=b.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`lights:${s}`),h=aa(C,r,m);for(p.setAttribute("viewBox",`0 0 ${h.width} ${h.height}`),p.style.width=`${h.width}px`,p.style.height=`${h.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d of h.wirePixels)u.appendChild(i(e.doc,"rect",{x:d.x,y:d.y,width:2,height:2,fill:"#14532d"}));for(let d of h.bulbs){let g=i(e.doc,"g",{class:"sns-bulb-group",transform:`translate(${d.x} ${d.y})`});g.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#1f2937"}));let f=i(e.doc,"rect",{class:"sns-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:d.color,opacity:"0.28"});g.appendChild(f),g.appendChild(i(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:d.outline}));let y=i(e.doc,"g",{class:"sns-bulb"});y.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:d.color})),y.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:d.color})),y.appendChild(i(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.82)"})),g.appendChild(y),c.appendChild(g)}},w=e.observeResize(t,x);return()=>{w(),a.remove(),n()}}function Wn(e,t,r){let o=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-santa-hat",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-santa-hat-svg",viewBox:"0 0 40 34",width:"28",height:"24",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"path",{d:"M 5 22 C 7 10, 17 4, 27 7 C 31 8.2, 33 11, 33.5 14 L 28 15 C 26 11, 22 12, 23 22 Z",fill:"#dc2626"})),n.appendChild(i(e.doc,"path",{d:"M 10 18 C 12 11, 18 8, 24 9.5",fill:"none",stroke:"rgba(255, 255, 255, 0.28)","stroke-width":"2.2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 23 22 C 23 15, 25 12, 29 14 L 25 22 Z",fill:"#b91c1c"})),n.appendChild(i(e.doc,"rect",{x:"2",y:"19",width:"24",height:"7.5",rx:"3.75",fill:"#ffffff"})),n.appendChild(i(e.doc,"rect",{x:"3",y:"23.5",width:"22",height:"3",rx:"1.5",fill:"#e2e8f0"})),n.appendChild(i(e.doc,"circle",{cx:"33",cy:"15.5",r:"4.6",fill:"#ffffff"})),n.appendChild(i(e.doc,"circle",{cx:"33.5",cy:"16.8",r:"3",fill:"#e2e8f0",opacity:"0.55"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),o()}}var _n=[{box:"#dc2626",ribbon:"#fde047",shade:"#991b1b"},{box:"#2563eb",ribbon:"#f8fafc",shade:"#1e40af"},{box:"#16a34a",ribbon:"#fef08a",shade:"#166534"},{box:"#9333ea",ribbon:"#fde68a",shade:"#6b21a8"}];function oa(e,t){let r=Math.max(320,Math.round(e)),o=20,s=88,n=s-o,a=8,p=Math.ceil(r/a)+1,u=[],c=2;for(let C=0;C<p;C++){let m=t();m<.25?c=Math.max(0,c-1):m>.72&&(c=Math.min(5,c+1)),u.push({x:C*a,w:a,h:c*2})}let x=$(Math.floor(r/76),5,22),w=r/x,b=[],l=!1;for(let C=0;C<x;C++){let m=w*C+w*(.24+t()*.52),d=Math.abs(m/r-.5)*2>.76,g;if(!l&&C===Math.floor(x*.5))g="snowman",l=!0;else{let y=t();y<.3?g="tree":y<.46?g="sapling":y<.64?g="gift":y<.84?g="bush":g="rock"}let f=g==="tree"?.92+t()*.28:g==="sapling"?.88+t()*.22:g==="snowman"?.95+t()*.12:.9+t()*.24;b.push({kind:g,x:Math.round(m),scale:Number(f.toFixed(2)),variant:Math.floor(t()*4),far:d})}return{width:r,height:s,groundY:n,groundSteps:u,props:b}}function W(e,t,r){for(let[o,s,n,a,p]of r)t.appendChild(i(e,"rect",{x:o,y:s,width:n,height:a,fill:p}))}function ia(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=s%2===0?"#0f3d22":"#0e4a28",u=s%2===0?"#14532d":"#155e33",c=s%2===0?"#166534":"#15803d",x=s%2===0?"#22c55e":"#34d399",w="#ffffff",b="#bfdbfe";if(W(e,a,[[-14,-2,28,2,"rgba(15, 23, 42, 0.14)"],[-4,-10,8,10,"#5c3a21"],[-2,-10,2,10,"#7c4f2c"],[2,-8,2,8,"#3e2614"],[-18,-14,36,4,p],[-16,-18,32,4,u],[-14,-22,28,4,c],[-18,-16,4,2,u],[14,-16,4,2,u],[-12,-22,6,2,x],[8,-20,6,2,x],[-16,-18,10,2,w],[6,-18,10,2,w],[-14,-16,6,2,b],[8,-16,6,2,b],[-4,-22,8,2,w],[-14,-26,28,4,p],[-12,-30,24,4,u],[-10,-34,20,4,c],[-14,-28,4,2,c],[10,-28,4,2,c],[-8,-32,4,2,x],[6,-32,4,2,x],[-12,-30,8,2,w],[4,-30,8,2,w],[-10,-28,6,2,b],[4,-28,6,2,b],[-10,-38,20,4,p],[-8,-42,16,4,u],[-6,-46,12,4,c],[-4,-44,4,2,x],[-8,-42,6,2,w],[2,-42,6,2,w],[-6,-40,4,2,b],[2,-40,4,2,b],[-6,-50,12,4,u],[-4,-54,8,4,c],[-2,-56,4,2,w],[-1,-58,2,2,c],...s!==2?[[-8,-15,2,2,"#ef4444"],[6,-15,2,2,"#fde047"],[-4,-27,2,2,"#38bdf8"],[4,-27,2,2,"#ef4444"],[-2,-39,2,2,"#fde047"],[2,-47,2,2,"#fb7185"]]:[]]),s!==2){let l=i(e,"g",{class:"sns-star-twinkle"});W(e,l,[[-2,-62,4,4,"#facc15"],[-4,-60,8,2,"#fde047"],[-1,-64,2,8,"#fef08a"]]),a.appendChild(l)}else W(e,a,[[-2,-58,4,2,w],[-4,-54,4,2,w]]);return a}function la(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return W(e,n,[[-8,-2,16,2,"rgba(15, 23, 42, 0.12)"],[-2,-6,4,6,"#5c3a21"],[-10,-10,20,4,"#0f3d22"],[-8,-14,16,4,"#14532d"],[-6,-18,12,4,"#166534"],[-4,-22,8,4,"#15803d"],[-2,-26,4,4,"#22c55e"],[-8,-14,6,2,"#ffffff"],[2,-14,6,2,"#ffffff"],[-6,-18,5,2,"#dbeafe"],[-2,-26,4,2,"#ffffff"]]),n}function da(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return W(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.14)"],[-9,-12,18,10,"#f1f5f9"],[-7,-14,14,2,"#e2e8f0"],[-7,-2,14,2,"#cbd5e1"],[-1,-10,2,2,"#0f172a"],[-1,-6,2,2,"#0f172a"],[-14,-20,6,2,"#78350f"],[-16,-22,2,2,"#78350f"],[8,-20,6,2,"#78350f"],[14,-22,2,2,"#78350f"],[-7,-24,14,10,"#f8fafc"],[-5,-26,10,2,"#e2e8f0"],[-6,-26,12,3,"#dc2626"],[2,-23,3,6,"#b91c1c"],[-5,-36,10,10,"#ffffff"],[-3,-32,2,2,"#0f172a"],[2,-32,2,2,"#0f172a"],[0,-29,5,2,"#f97316"],[-7,-38,14,2,"#1e293b"],[-5,-45,10,7,"#0f172a"],[-5,-40,10,2,"#dc2626"]]),n}function ha(e,t,r,o,s,n){let a=i(e,"g",{class:n?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`}),p=_n[s%_n.length];return W(e,a,[[-8,-2,16,2,"rgba(15, 23, 42, 0.14)"],[-7,-12,14,12,p.box],[-8,-14,16,4,p.box],[4,-10,3,10,p.shade],[-1.5,-14,3,14,p.ribbon],[-7,-7,14,2.5,p.ribbon],[-5,-17,4,3,p.ribbon],[1,-17,4,3,p.ribbon],[-1.5,-16,3,2,p.ribbon]]),a}function pa(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return W(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.12)"],[-11,-6,22,6,"#14532d"],[-9,-10,18,4,"#166534"],[-6,-12,12,2,"#15803d"],[-9,-10,8,2,"#ffffff"],[0,-12,6,2,"#ffffff"],[-4,-8,6,2,"#dbeafe"],[-4,-4,2,2,"#ef4444"],[4,-5,2,2,"#ef4444"],[6,-3,2,2,"#dc2626"]]),n}function ua(e,t,r,o,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${o})`});return W(e,n,[[-8,-6,16,6,"#475569"],[-6,-8,12,2,"#64748b"],[-4,-10,8,2,"#94a3b8"],[-6,-8,8,2,"#ffffff"],[-4,-10,6,2,"#ffffff"],[2,-6,4,2,"#cbd5e1"]]),n}function Vn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-scene sns-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||800;if(w<80)return;let b=e.createRng(`scene:${o}`),l=oa(w,b);for(a.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),a.style.height=`${l.height}px`;a.firstChild;)a.removeChild(a.firstChild);let C=i(e.doc,"g");for(let h of l.props)h.kind==="tree"?C.appendChild(ia(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="sapling"?C.appendChild(la(e.doc,h.x,l.groundY+2,h.scale,h.far)):h.kind==="snowman"?C.appendChild(da(e.doc,h.x,l.groundY+2,h.scale,h.far)):h.kind==="gift"?C.appendChild(ha(e.doc,h.x,l.groundY+2,h.scale,h.variant,h.far)):h.kind==="rock"?C.appendChild(ua(e.doc,h.x,l.groundY+2,h.scale,h.far)):C.appendChild(pa(e.doc,h.x,l.groundY+2,h.scale,h.far));a.appendChild(C);let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#f1f5f9"}));for(let h of l.groundSteps)h.h>0&&(m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h,width:h.w,height:h.h+2,fill:"#ffffff"})),m.appendChild(i(e.doc,"rect",{x:h.x,y:l.groundY-h.h+2,width:h.w,height:2,fill:"#e2e8f0"})));m.appendChild(i(e.doc,"rect",{x:0,y:l.height-4,width:l.width,height:4,fill:"#bfdbfe"})),a.appendChild(m)},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}function fa(e,t,r,o){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,o/2)),a=$(F(s.borderTopLeftRadius,0),0,n),p=$(F(s.borderTopRightRadius,0),0,n);return[a,p]}function ca(e,t,r,o){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-o&&o>0){let s=e-(t-o);return o-Math.sqrt(Math.max(0,o*o-s*s))}return 0}function ma(e,t,r,o,s){let a=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),u=a<=p+16,c=Math.min(u?p*.28:Math.max(r,o)*.72,10),x=u?a*.12:r>2?Math.max(0,r*.16):0,w=u?a*.12:o>2?Math.max(0,o*.16):0,b=Math.floor(x/2)*2,l=Math.ceil((a-w)/2)*2,C=Math.max(8,l-b),m=Math.max(4,Math.floor(C/2)),h=u||p<=48?4:5,d=u?.5:Math.max(1.5,Math.round(C/88)+.5),g=u?0:s()*Math.PI*2,f=s()*Math.PI*2,y=[];for(let S=0;S<m;S++){let R=(S+.5)/m,D=Math.pow(Math.sin(R*Math.PI),.42);if(u)y.push($(Math.round(D*h),1,h));else{let T=.5+.5*Math.sin(R*Math.PI*2*d+g),z=.5+.5*Math.sin(R*Math.PI*2*(d*.5)+f),I=.35+.45*T+.2*z,Y=Math.round(I*h*(.45+.55*D));y.push($(Y,1,h))}}let v=[...y];for(let S=1;S<m;S++)v[S]>v[S-1]+1&&(v[S]=v[S-1]+1);for(let S=m-2;S>=0;S--)v[S]>v[S+1]+1&&(v[S]=v[S+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let M=[],E=0,k=2;for(let S=0;S<m;S++){let R=b+S*2,D=R+2/2,T=ca($(D,0,a),a,r,o),z=Math.min(T,c),I=Math.round(z/2)*2,Y=v[S]*2,G=I-Y,H=I+2;G<E&&(E=G),H>k&&(k=H),M.push({x:R,topY:G,bottomY:H})}let A=Math.ceil(Math.abs(E))+2,L=Math.ceil(k+A+2);return{cols:M,px:2,overhangTop:A,viewHeight:L}}function Un(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-snow-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let a=i(e.doc,"svg",{class:"sns-snow-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),u=i(e.doc,"g");a.appendChild(p),a.appendChild(u),n.appendChild(a),t.appendChild(n);let c=w=>{let b=t,l=w.width||b.offsetWidth||0,C=w.height||b.offsetHeight||0;if(l<20||C<14)return;let[m,h]=fa(e.win,t,l,C),d=e.createRng(`snow-cap:${o}`),{cols:g,px:f,overhangTop:y,viewHeight:v}=ma(l,C,m,h,d);for(a.setAttribute("viewBox",`0 ${-y} ${l} ${v}`),a.style.left="0px",a.style.top=`${-y}px`,a.style.width=`${l}px`,a.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let M of g)p.appendChild(i(e.doc,"rect",{x:M.x,y:M.topY,width:f,height:M.bottomY-M.topY,fill:"#ffffff"})),u.appendChild(i(e.doc,"rect",{x:M.x,y:M.bottomY-f,width:f,height:f,fill:"#c8ddf7"}));if(!e.reducedMotion&&l>=110){let M=Math.min(2,Math.max(1,Math.floor(l/220)));for(let E=0;E<M;E++){let k=g[Math.floor((.2+d()*.6)*g.length)];if(!k)continue;let A=i(e.doc,"rect",{class:"sns-snow-drop",x:k.x,y:k.bottomY,width:2,height:2,fill:"#ffffff"});A.style.setProperty("--sns-dur",`${(3+d()*2.2).toFixed(2)}s`),A.style.setProperty("--sns-delay",`${(-d()*4).toFixed(2)}s`),u.appendChild(A)}}},x=e.observeResize(t,c);return()=>{x(),n.remove(),s()}}function ga(e,t){let r=t.documentElement.getAttribute("data-theme");if(r==="light")return!0;if(r==="dark")return!1;try{let o=e.getComputedStyle(t.body).backgroundColor,s=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(o);return s?.299*Number(s[1])+.587*Number(s[2])+.114*Number(s[3])>180:!1}catch{return!1}}function Qn(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-snowfall",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let o=e.doc.createElement("canvas");o.className="sns-snowfall-canvas",o.setAttribute("aria-hidden","true"),r.appendChild(o),e.doc.body.appendChild(r);let s=o.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("snowfall"),a=0,p=0,u=[],c=0,x=0,w=!1,b=m=>{let h=n(),d=h<.42?0:h<.8?1:2,g=d===0?1.5:d===1?2.4:3.6,f=d===0?28+n()*20:d===1?46+n()*28:68+n()*34,y=d===0?.5+n()*.25:d===1?.72+n()*.22:.88+n()*.12,v=n()<.65?"round":"pixel";return{x:n()*a,y:m?-10-n()*24:n()*p,depth:d,radius:g,speedY:f,drift:12+d*6+n()*14,phase:n()*Math.PI*2,alpha:y,shape:v}},l=()=>{let m=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,p=e.win.innerHeight||768,o.width=Math.round(a*m),o.height=Math.round(p*m),s.setTransform(m,0,0,m,0,0);let h=Math.max(55,Math.min(150,Math.round(a*p/1e4)));if(u.length<h)for(;u.length<h;)u.push(b(!1));else u.length>h&&(u=u.slice(0,h))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=m=>{if(w)return;x===0&&(x=m);let h=Math.min(.05,(m-x)/1e3);x=m;let d=Math.sin(m*32e-5)*16+Math.sin(m*78e-5)*6,g=ga(e.win,e.doc);s.clearRect(0,0,a,p);for(let f=0;f<u.length;f++){let y=u[f];if(y.y+=y.speedY*h,y.phase+=h*(.9+y.depth*.25),y.x+=(Math.sin(y.phase)*y.drift+d*(.35+y.depth*.35))*h,y.y>p+12){u[f]=b(!0);continue}y.x<-12?y.x=a+12:y.x>a+12&&(y.x=-12);let v=g?`rgba(186, 220, 250, ${Math.min(1,y.alpha+.1).toFixed(2)})`:`rgba(255, 255, 255, ${y.alpha.toFixed(2)})`;if(y.shape==="round")s.beginPath(),s.arc(y.x,y.y,y.radius,0,Math.PI*2),s.fillStyle=v,s.fill();else{let M=Math.max(2,Math.round(y.radius*1.4));s.fillStyle=v,s.fillRect(Math.round(y.x),Math.round(y.y),M,M)}}c=e.win.requestAnimationFrame(C)};return c=e.win.requestAnimationFrame(C),()=>{w=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}function Xn(e,t,r,o){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sparkles sns-still":"sns-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let a=i(e.doc,"svg",{class:"sns-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let p=c=>{let x=t,w=c.width||x.offsetWidth||0,b=c.height||x.offsetHeight||0;if(w<40||b<24)return;let l=e.createRng(`sparkles:${o}`),C=$(Math.round(w*b/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${w} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let m=0;m<C;m++){let h=l(),d,g;h<.35?(d=18+l()*(w-36),g=10+l()*Math.min(48,b*.25)):h<.68?(d=14+l()*Math.min(90,w*.16),g=18+l()*(b-36)):(d=w-14-l()*Math.min(90,w*.16),g=18+l()*(b-36));let f=3+l()*3.8,y=2.6+l()*2.6,v=-(l()*4.5),M=l()>.4?"#bae6fd":"#ffffff",E=i(e.doc,"path",{class:"sns-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:M,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${y.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),a.appendChild(E)}},u=e.observeResize(t,p);return()=>{u(),n.remove(),s()}}var qn=`
.sns-snow-cap,
.sns-lights,
.sns-scene,
.sns-snowfall,
.sns-icicles,
.sns-frost,
.sns-frozen,
.sns-santa-hat,
.sns-sparkles,
.sns-edge-nature {
  pointer-events: none !important;
  user-select: none;
  -webkit-user-select: none;
}

.sns-snow-cap {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-snow-cap-svg {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  overflow: visible;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 1px 1px rgba(15, 23, 42, 0.25));
}

.sns-icicles {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-icicles-svg {
  display: block;
  width: 100%;
  overflow: visible;
  filter: drop-shadow(0 1px 2px rgba(15, 23, 42, 0.24));
}

.sns-frost {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  box-shadow:
    inset 0 0 18px rgba(186, 230, 253, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.32);
}

.sns-frost-corner {
  position: absolute;
  width: 36px;
  height: 36px;
  opacity: 0.72;
}

.sns-frost-tl { top: 0; left: 0; }
.sns-frost-tr { top: 0; right: 0; }
.sns-frost-bl { bottom: 0; left: 0; }
.sns-frost-br { bottom: 0; right: 0; }

.sns-santa-hat {
  position: absolute;
  top: -12px;
  right: -10px;
  transform: rotate(18deg);
  transform-origin: center;
  line-height: 0;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.35));
}

.sns-santa-hat-svg {
  display: block;
}

.sns-sparkles {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-sparkles-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.sns-sparkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-sparkle-twinkle var(--sns-dur, 2.8s) ease-in-out var(--sns-delay, 0s) infinite;
}

.sns-still .sns-sparkle {
  animation: none !important;
  opacity: 0.75;
}

@keyframes sns-sparkle-twinkle {
  0%, 100% {
    opacity: 0.15;
    transform: scale(0.55);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.1);
  }
}

.sns-lights {
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  overflow: visible;
  line-height: 0;
}

.sns-lights-svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.sns-bulb-group {
  transform-box: fill-box;
  transform-origin: center;
}

.sns-bulb {
  animation: sns-twinkle var(--sns-dur, 2.2s) step-end var(--sns-delay, 0s) infinite;
}

.sns-bulb-glow {
  animation: sns-glow var(--sns-dur, 2.2s) step-end var(--sns-delay, 0s) infinite;
}

.sns-still .sns-bulb,
.sns-still .sns-bulb-glow {
  animation: none !important;
}

@keyframes sns-twinkle {
  0%, 100% {
    opacity: 1;
  }
  72% {
    opacity: 0.35;
  }
}

@keyframes sns-glow {
  0%, 100% {
    opacity: 0.34;
  }
  72% {
    opacity: 0.05;
  }
}

.sns-scene {
  position: relative;
  width: 100%;
  line-height: 0;
  overflow: hidden;
  display: block;
}

.sns-scene-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.sns-scene-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  shape-rendering: crispEdges;
}

.sns-scene-far {
  transition: opacity 0.2s ease;
}

@media (max-width: 639px) {
  .sns-scene-far {
    display: none;
  }
}

.sns-snowfall {
  position: fixed;
  inset: 0;
  overflow: hidden;
  line-height: 0;
}

.sns-snowfall-canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.sns-edge-nature {
  position: absolute;
  inset: 0;
  overflow: visible;
  line-height: 0;
}

.sns-edge-nature-fixed {
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.sns-edge-bough {
  position: absolute;
  top: 0;
  width: 96px;
  height: 76px;
  display: block;
  shape-rendering: crispEdges;
  filter: drop-shadow(0 2px 3px rgba(15, 23, 42, 0.35));
}

.sns-edge-left {
  left: 0;
}

.sns-edge-right {
  right: 0;
}

.sns-sway {
  transform-box: fill-box;
  transform-origin: top left;
  animation: sns-sway 4.8s ease-in-out infinite;
}

.sns-still .sns-sway {
  animation: none !important;
}

@keyframes sns-sway {
  0%, 100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(1.8deg);
  }
}

.sns-snow-drop {
  animation: sns-snow-drop var(--sns-dur, 3.2s) ease-in var(--sns-delay, 0s) infinite;
}

@keyframes sns-snow-drop {
  0%, 18% {
    opacity: 0;
    transform: translateY(0px);
  }
  26% {
    opacity: 0.9;
    transform: translateY(2px);
  }
  82% {
    opacity: 0.55;
    transform: translateY(20px);
  }
  100% {
    opacity: 0;
    transform: translateY(26px);
  }
}

.sns-star-twinkle {
  transform-box: fill-box;
  transform-origin: center;
  animation: sns-star-twinkle 2.4s ease-in-out infinite;
}

@keyframes sns-star-twinkle {
  0%, 100% {
    opacity: 1;
    filter: brightness(1.15);
  }
  50% {
    opacity: 0.62;
    filter: brightness(0.9);
  }
}

@media (max-width: 639px) {
  .sns-edge-bough {
    width: 68px;
    height: 54px;
  }
}

.sns-frozen {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  border: 1px solid rgba(186, 230, 253, 0.55);
  background: linear-gradient(
    180deg,
    rgba(224, 242, 254, 0.20) 0%,
    rgba(186, 230, 253, 0.06) 45%,
    rgba(125, 211, 252, 0.14) 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 0 14px rgba(125, 211, 252, 0.22);
}

.sns-frozen-sheen {
  position: absolute;
  top: -20%;
  left: -60%;
  width: 45%;
  height: 140%;
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(255, 255, 255, 0.34) 50%,
    transparent 100%
  );
  transform: skewX(-18deg);
  animation: sns-ice-sheen 4.6s ease-in-out infinite;
}

.sns-still .sns-frozen-sheen {
  animation: none !important;
  opacity: 0;
}

@keyframes sns-ice-sheen {
  0%, 55% {
    left: -65%;
  }
  85%, 100% {
    left: 135%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sns-bulb,
  .sns-bulb-glow,
  .sns-sparkle,
  .sns-sway,
  .sns-snow-drop,
  .sns-star-twinkle,
  .sns-frozen-sheen {
    animation: none !important;
  }
}
`.trim();var te={name:"winter",mount(e,t){let r=[];r.push(e.injectStyles(qn));let o=P(e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("snow-cap")),s=P(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=P(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=P(e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("icicles")),p=P(e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("frost")),u=P(e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("frozen")),c=P(e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("santa-hat")),x=P(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),w=P(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return o.forEach((b,l)=>{r.push(Un(e,b,t.zIndex,l))}),s.forEach((b,l)=>{r.push(Bn(e,b,t.lightColors,t.zIndex,l))}),n.forEach((b,l)=>{r.push(Vn(e,b,t.zIndex,l))}),a.forEach((b,l)=>{r.push(On(e,b,t.zIndex,l))}),p.forEach(b=>{r.push(Hn(e,b,t.zIndex))}),u.forEach(b=>{r.push(Nn(e,b,t.zIndex))}),c.forEach(b=>{r.push(Wn(e,b,t.zIndex))}),x.forEach((b,l)=>{r.push(Xn(e,b,t.zIndex,l))}),w.forEach(b=>{r.push(Gn(e,b,t.zIndex+1))}),t.snowfall&&r.push(Qn(e,t.zIndex)),()=>{for(let b=r.length-1;b>=0;b--)r[b]();r.length=0}}};N(te);N(J);N(ee);N(Q);N(K);N(q);N(Z);N(te);N(J);N(ee);N(Q);N(K);N(q);N(Z);return ts(ba);})();
if (typeof window !== "undefined") { window.seasons = window.SeasonsGlobal.seasons; window.registerSeason = window.SeasonsGlobal.registerSeason; }
//# sourceMappingURL=seasons.global.js.map