"use strict";var SeasonsGlobal=(()=>{var de=Object.defineProperty;var Vt=Object.getOwnPropertyDescriptor;var Ut=Object.getOwnPropertyNames;var Xt=Object.prototype.hasOwnProperty;var qt=(e,t)=>{for(var r in t)de(e,r,{get:t[r],enumerable:!0})},Qt=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ut(t))!Xt.call(e,s)&&s!==r&&de(e,s,{get:()=>t[s],enumerable:!(a=Vt(t,s))||a.enumerable});return e};var Kt=e=>Qt(de({},"__esModule",{value:!0}),e);var ms={};qt(ms,{autumnSeason:()=>W,registerSeason:()=>O,seasons:()=>pe,springSeason:()=>U,summerSeason:()=>X,winterSeason:()=>q});var be="data-seasons-style",j=new WeakMap;function ye(){return typeof window<"u"&&typeof document<"u"}function we(e){if(typeof e.matchMedia!="function")return!1;try{return e.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function Ce(e,t){let r=j.get(e);if(!r||!r.el.isConnected){let o=e.querySelector(`style[${be}]`)??e.createElement("style");o.setAttribute(be,"true"),o.isConnected||(e.head??e.documentElement).appendChild(o),r={el:o,refCount:0,cssSet:new Set},j.set(e,r)}let a=!r.cssSet.has(t);a&&(r.cssSet.add(t),r.el.textContent=Array.from(r.cssSet).join(`
`)),r.refCount+=1;let s=!1;return()=>{if(s)return;s=!0;let n=j.get(e);n&&(n.refCount-=1,a&&n.refCount<=0&&n.cssSet.delete(t),n.refCount<=0?(n.el.remove(),j.delete(e)):a&&(n.el.textContent=Array.from(n.cssSet).join(`
`)))}}function xe(e,t){let r=t;if(!r.style)return()=>{};let a=e.getComputedStyle(t);if(a.position&&a.position!=="static")return()=>{};let s=r.style.getPropertyValue("position"),n=r.style.getPropertyPriority("position");r.style.setProperty("position","relative");let o=!1;return()=>{o||(o=!0,s?r.style.setProperty("position",s,n):r.style.removeProperty("position"))}}function ve(){let e=[],t=!1;return{add(r){if(t){r();return}e.push(r)},flush(){if(!t){t=!0;for(let r=e.length-1;r>=0;r--)try{e[r]()}catch{}e.length=0}}}}function J(e){return e.getBoundingClientRect()}function Me(e,t,r){let a=!0,s=-1,n=-1,o=c=>{if(!a)return;let w=Math.round(c.width*100)/100,b=Math.round(c.height*100)/100;w===s&&b===n||(s=w,n=b,r(c))},p=e.ResizeObserver;if(typeof p=="function"){let c=new p(w=>{for(let b of w)if(b.target===t){let y=J(t);o(y.width>0||y.height>0?y:b.contentRect)}});return c.observe(t),o(J(t)),()=>{a=!1,c.disconnect()}}let h=()=>o(J(t));return e.addEventListener("resize",h,{passive:!0}),o(J(t)),()=>{a=!1,e.removeEventListener("resize",h)}}function K(e){if(typeof e=="number"&&Number.isFinite(e))return e>>>0||2654435769;let t=String(e??42),r=2166136261;for(let a=0;a<t.length;a++)r^=t.charCodeAt(a),r=Math.imul(r,16777619);return r>>>0||2654435769}function Se(e){let t=K(e);return()=>{t=t+1831565813>>>0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function Ee(e,t){return K(`${K(e)}:${t}`)}var Zt="http://www.w3.org/2000/svg",ke=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"],jt=10,Jt=42;function $e(e={}){let t=Array.isArray(e.lightColors)&&e.lightColors.length>0?e.lightColors.filter(a=>typeof a=="string"&&a.trim().length>0):[...ke],r=typeof e.zIndex=="number"&&Number.isFinite(e.zIndex)?Math.round(e.zIndex):jt;return{season:typeof e.season=="string"&&e.season.trim()?e.season.trim().toLowerCase():"winter",targets:e.targets?{...e.targets}:{},snowfall:!!e.snowfall,lightColors:t.length>0?t:[...ke],zIndex:r,seed:K(e.seed??Jt),useDataAttributes:e.useDataAttributes!==!1,root:e.root,raw:e}}function Le(e){return e.trim().replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().replace(/[\s_]+/g,"-")}function en(e){if(!e)return[];let t=new Set,r=[];for(let a of e.split(/[\s,]+/)){let s=Le(a);s&&!t.has(s)&&(t.add(s),r.push(s))}return r}function Ae(e,t){if(!t)return[];let r=new Set,a=[],s=n=>{n&&!r.has(n)&&(r.add(n),a.push(n))};if(typeof t=="string"){let n=t.trim();return n?(e.querySelectorAll(n).forEach(s),a):[]}if(typeof Element<"u"&&t instanceof Element)return s(t),a;if(Array.isArray(t)){for(let n of t)if(typeof n=="string"){let o=n.trim();o&&e.querySelectorAll(o).forEach(s)}else s(n);return a}if("length"in t)for(let n=0;n<t.length;n++)s(t[n]);return a}function Pe(e,t){let r=Le(t),a=[];return e.querySelectorAll("[data-seasons]").forEach(n=>{en(n.getAttribute("data-seasons")).includes(r)&&a.push(n)}),a}function A(...e){let t=new Set,r=[];for(let a of e)for(let s of a)t.has(s)||(t.add(s),r.push(s));return r}function i(e,t,r={}){let a=e.createElementNS(Zt,t);for(let[s,n]of Object.entries(r))a.setAttribute(s,String(n));return a}function N(e,t=0){if(!e)return t;let r=parseFloat(e);return Number.isFinite(r)&&r>=0?r:t}function k(e,t,r){return Math.min(r,Math.max(t,e))}var ue=new Map;function O(e){if(!e||typeof e.name!="string"||!e.name.trim())throw new Error("[seasons] Season plugin must have a non-empty string `name`.");if(typeof e.mount!="function")throw new Error(`[seasons] Season "${e.name}" must implement a \`mount\` function.`);ue.set(e.name.trim().toLowerCase(),e)}function ee(e){return ue.get(e.trim().toLowerCase())}function te(){return Array.from(ue.keys())}function tn(e){return{season:e,active:!1,stop(){}}}function Te(e={}){let t=$e(e);if(!ye())return tn(t.season);let r=ee(t.season);if(!r)throw new Error(`[seasons] Unknown season "${t.season}". Registered seasons: ${te().join(", ")||"(none)"}`);let a=document,s=window,n=t.root??a,o=ve(),p=!0,h={doc:a,win:s,root:n,reducedMotion:we(s),injectStyles(c){let w=Ce(a,c);return o.add(w),w},addCleanup(c){o.add(c)},resolveTargets(c){return Ae(n,c)},getDataAttributeTargets(c){return t.useDataAttributes?Pe(n,c):[]},ensurePositioned(c){let w=xe(s,c);return o.add(w),w},observeResize(c,w){let b=Me(s,c,w);return o.add(b),b},createRng(c){return Se(c===void 0?t.seed:Ee(t.seed,c))}};try{let c=r.mount(h,t);typeof c=="function"&&o.add(c)}catch(c){throw o.flush(),p=!1,c}return{season:r.name,get active(){return p},stop(){p&&(p=!1,o.flush())}}}var pe={start:Te,registerSeason:O,getSeason:ee,listSeasons:te};function Re(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-aut-amber sns-still":"sns-aut-amber",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-aut-amber-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}function he(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function ze(e,t,r){let a=i(e,"svg",{class:`sns-aut-edge-bough sns-aut-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 100 80",width:"100",height:"80",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(100 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-aut-sway"});return he(e,n,[[0,0,14,6,"#451a03"],[12,4,14,4,"#451a03"],[24,6,16,4,"#78350f"],[38,8,14,4,"#78350f"],[50,10,12,4,"#92400e"],[12,8,4,14,"#451a03"],[14,20,4,12,"#78350f"]]),he(e,n,[[0,6,26,10,"#991b1b"],[2,14,22,6,"#b91c1c"],[6,18,14,6,"#dc2626"],[10,8,10,4,"#ef4444"],[20,2,24,12,"#c2410c"],[24,10,24,8,"#ea580c"],[28,16,18,6,"#f97316"],[32,6,10,4,"#fb923c"],[42,4,22,10,"#d97706"],[48,10,22,8,"#f59e0b"],[56,14,18,6,"#fbbf24"],[66,16,12,4,"#fde68a"],[74,18,6,4,"#f97316"],[2,22,20,10,"#b91c1c"],[4,28,18,8,"#ea580c"],[8,34,12,8,"#f59e0b"],[10,40,8,6,"#fbbf24"],[12,44,4,4,"#dc2626"],[20,6,4,4,"#65a30d"],[40,12,4,4,"#65a30d"]]),he(e,n,[[28,22,8,4,"#451a03"],[29,26,6,6,"#92400e"],[30,26,2,4,"#d97706"],[31,32,2,2,"#78350f"],[52,20,8,4,"#451a03"],[53,24,6,6,"#78350f"],[54,24,2,4,"#b45309"],[55,30,2,2,"#451a03"]]),s.appendChild(n),a.appendChild(s),a}function Ie(e,t,r){let a=t===e.doc.body||t===e.doc.documentElement,s=a?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=a?"sns-aut-edge-nature sns-aut-edge-nature-fixed":"sns-aut-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(ze(e.doc,"left",e.reducedMotion)),n.appendChild(ze(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}var De=[{main:"#dc2626",shade:"#991b1b",hi:"#ef4444"},{main:"#ea580c",shade:"#c2410c",hi:"#fb923c"},{main:"#f97316",shade:"#ea580c",hi:"#fbbf24"},{main:"#f59e0b",shade:"#d97706",hi:"#fde68a"},{main:"#b91c1c",shade:"#7f1d1d",hi:"#f97316"}];function Fe(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-aut-falling-leaves",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let a=e.doc.createElement("canvas");a.className="sns-aut-falling-leaves-canvas",a.setAttribute("aria-hidden","true"),r.appendChild(a),e.doc.body.appendChild(r);let s=a.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("aut-falling-leaves"),o=0,p=0,h=[],c=0,w=0,b=!1,y=u=>{let d=2+Math.floor(n()*3),g=De[Math.floor(n()*De.length)];return{x:n()*o,y:u?-16-n()*32:n()*p,size:d,speedY:28+n()*34+(d-2)*8,drift:18+n()*24,phase:n()*Math.PI*2,rotation:n()*Math.PI*2,rotSpeed:(n()<.5?-1:1)*(.6+n()*1.1),alpha:.72+n()*.25,palette:g,shape:n()<.55?"maple":"oval"}},l=()=>{let u=Math.min(e.win.devicePixelRatio||1,2);o=e.win.innerWidth||1024,p=e.win.innerHeight||768,a.width=Math.round(o*u),a.height=Math.round(p*u),s.setTransform(u,0,0,u,0,0);let d=Math.max(24,Math.min(70,Math.round(o*p/22e3)));if(h.length<d)for(;h.length<d;)h.push(y(!1));else h.length>d&&(h=h.slice(0,d))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=u=>{let d=u.size;s.save(),s.translate(u.x,u.y),s.rotate(u.rotation),s.globalAlpha=u.alpha;let g=.55+.45*Math.abs(Math.cos(u.phase*1.3));s.scale(g,1),u.shape==="maple"?(s.fillStyle=u.palette.main,s.fillRect(-d*1.5,-d*.5,d*3,d),s.fillRect(-d*.5,-d*1.5,d,d*3),s.fillStyle=u.palette.hi,s.fillRect(-d*.5,-d*1.5,d,d*.7),s.fillStyle=u.palette.shade,s.fillRect(-d*.5,d*.8,d*.6,d*.8)):(s.fillStyle=u.palette.main,s.fillRect(-d,-d,d*2,d*2),s.fillStyle=u.palette.hi,s.fillRect(-d,-d,d,d),s.fillStyle=u.palette.shade,s.fillRect(0,d,d*.6,d*.8)),s.restore()},m=u=>{if(b)return;w===0&&(w=u);let d=Math.min(.05,(u-w)/1e3);w=u;let g=Math.sin(u*38e-5)*22+Math.sin(u*9e-4)*8;s.clearRect(0,0,o,p);for(let f=0;f<h.length;f++){let x=h[f];if(x.y+=x.speedY*d,x.phase+=d*1.3,x.rotation+=x.rotSpeed*d,x.x+=(Math.sin(x.phase)*x.drift+g*.55)*d,x.y>p+20){h[f]=y(!0);continue}x.x<-20?x.x=o+20:x.x>o+20&&(x.x=-20),C(x)}c=e.win.requestAnimationFrame(m)};return c=e.win.requestAnimationFrame(m),()=>{b=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}var ne=["#b91c1c","#dc2626","#c2410c","#ea580c","#f97316","#d97706","#f59e0b"],se=["#ef4444","#fb923c","#fbbf24","#fde68a"],re=["#78350f","#991b1b","#92400e","#451a03"];function nn(e,t,r,a){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,a/2)),o=k(N(s.borderTopLeftRadius,0),0,n),p=k(N(s.borderTopRightRadius,0),0,n);return[o,p]}function sn(e,t,r,a){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-a&&a>0){let s=e-(t-a);return a-Math.sqrt(Math.max(0,a*a-s*s))}return 0}function rn(e,t,r,a,s){let o=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),h=o<=p+16,c=Math.min(h?p*.28:Math.max(r,a)*.72,10),w=h?o*.12:r>2?Math.max(0,r*.16):0,b=h?o*.12:a>2?Math.max(0,a*.16):0,y=Math.floor(w/2)*2,l=Math.ceil((o-b)/2)*2,C=Math.max(8,l-y),m=Math.max(4,Math.floor(C/2)),u=h||p<=48?4:5,d=h?.5:Math.max(1.5,Math.round(C/80)+.5),g=h?0:s()*Math.PI*2,f=s()*Math.PI*2,x=[];for(let P=0;P<m;P++){let I=(P+.5)/m,z=Math.pow(Math.sin(I*Math.PI),.4);if(h)x.push(k(Math.round(z*u),1,u));else{let G=.5+.5*Math.sin(I*Math.PI*2*d+g),Y=.5+.5*Math.sin(I*Math.PI*2*(d*.65)+f),D=.32+.46*G+.22*Y;x.push(k(Math.round(D*u*(.48+.52*z)),1,u))}}let v=[...x];for(let P=1;P<m;P++)v[P]>v[P-1]+1&&(v[P]=v[P-1]+1);for(let P=m-2;P>=0;P--)v[P]>v[P+1]+1&&(v[P]=v[P+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let S=[],E=0,$=2,L=ne[Math.floor(s()*ne.length)],T=re[Math.floor(s()*re.length)],M=0;for(let P=0;P<m;P++){M<=0&&(L=ne[Math.floor(s()*ne.length)],T=re[Math.floor(s()*re.length)],M=2+Math.floor(s()*3)),M--;let I=y+P*2,z=I+2/2,G=sn(k(z,0,o),o,r,a),Y=Math.round(Math.min(G,c)/2)*2,D=Y-v[P]*2,Q=Y+2;D<E&&(E=D),Q>$&&($=Q),S.push({x:I,topY:D,bottomY:Q,color:L,shade:T})}let R=Math.ceil(Math.abs(E))+4,F=Math.ceil($+R+2);return{cols:S,px:2,overhangTop:R,viewHeight:F}}function Ye(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-leaf-cap sns-still":"sns-aut-leaf-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-aut-leaf-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),h=i(e.doc,"g");o.appendChild(p),o.appendChild(h),n.appendChild(o),t.appendChild(n);let c=b=>{let y=t,l=b.width||y.offsetWidth||0,C=b.height||y.offsetHeight||0;if(l<20||C<14)return;let[m,u]=nn(e.win,t,l,C),d=e.createRng(`aut-leaf-cap:${a}`),{cols:g,px:f,overhangTop:x,viewHeight:v}=rn(l,C,m,u,d);for(o.setAttribute("viewBox",`0 ${-x} ${l} ${v}`),o.style.left="0px",o.style.top=`${-x}px`,o.style.width=`${l}px`,o.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;h.firstChild;)h.removeChild(h.firstChild);for(let E=0;E<g.length;E++){let $=g[E];if(p.appendChild(i(e.doc,"rect",{x:$.x,y:$.topY,width:f,height:$.bottomY-$.topY,fill:$.color})),h.appendChild(i(e.doc,"rect",{x:$.x,y:$.bottomY-f,width:f,height:f,fill:$.shade})),E%3===0||d()<.28){let L=se[Math.floor(d()*se.length)];h.appendChild(i(e.doc,"rect",{x:$.x,y:$.topY,width:f,height:f,fill:L}))}}let S=k(Math.floor(l/68),1,6);for(let E=0;E<S;E++){let $=Math.floor((E+.5)/S*g.length),L=g[k($,1,g.length-2)];if(!L)continue;let T=se[E%se.length];h.appendChild(i(e.doc,"rect",{x:L.x-f,y:L.topY-f,width:f,height:f,fill:T})),h.appendChild(i(e.doc,"rect",{x:L.x+f,y:L.topY-f,width:f,height:f,fill:L.color})),E%2===0&&h.appendChild(i(e.doc,"rect",{x:L.x,y:L.topY-f*2,width:f,height:f,fill:"#78350f"}))}if(!e.reducedMotion&&l>=110){let E=Math.min(2,Math.max(1,Math.floor(l/220)));for(let $=0;$<E;$++){let L=g[Math.floor((.2+d()*.6)*g.length)];if(!L)continue;let T=i(e.doc,"g",{class:"sns-aut-leaf-drip"});T.style.setProperty("--sns-dur",`${(3.4+d()*2.2).toFixed(2)}s`),T.style.setProperty("--sns-delay",`${(-d()*4.5).toFixed(2)}s`);let M=$%2===0?"#f97316":"#fbbf24";T.appendChild(i(e.doc,"rect",{x:L.x,y:L.bottomY,width:4,height:2,fill:M})),T.appendChild(i(e.doc,"rect",{x:L.x+2,y:L.bottomY+2,width:2,height:2,fill:"#c2410c"})),h.appendChild(T)}}},w=e.observeResize(t,c);return()=>{w(),n.remove(),s()}}var Ge=["#dc2626","#ea580c","#f97316","#f59e0b","#d97706","#b91c1c"];function on(e,t){let r=Math.max(40,Math.round(e)),a=Math.min(16,Math.round(r*.06)),s=Math.max(24,r-a*2),n=k(Math.round(s/26),3,28),o=s/n,p=[],h=18;for(let c=0;c<n;c++){if(t()<.14)continue;let b=t()>.55?16+Math.round(t()*14):8+Math.round(t()*10);h=Math.max(h,b);let y=t(),l=y<.5?"leaf":y<.8?"berry":"double";p.push({x:Math.round(a+c*o+o*(.2+t()*.6)),length:b,kind:l,color:Ge[Math.floor(t()*Ge.length)],duration:3.4+t()*2.2,delay:-(t()*4)})}return{width:r,height:h+10,items:p}}function Oe(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-garland sns-still":"sns-aut-garland",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-aut-garland-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||0;if(b<40)return;let y=e.createRng(`aut-garland:${a}`),l=on(b,y);for(o.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),o.style.height=`${l.height}px`;o.firstChild;)o.removeChild(o.firstChild);let C=Math.min(14,l.width*.05);o.appendChild(i(e.doc,"rect",{x:C,y:0,width:l.width-C*2,height:2,fill:"#78350f"}));for(let m of l.items){let u=i(e.doc,"g",{class:"sns-aut-garland-sway"});u.style.setProperty("--sns-dur",`${m.duration.toFixed(2)}s`),u.style.setProperty("--sns-delay",`${m.delay.toFixed(2)}s`),u.appendChild(i(e.doc,"rect",{x:m.x,y:0,width:2,height:m.length,fill:"#92400e"})),m.kind==="berry"?(u.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:4,height:4,fill:"#b91c1c"})),u.appendChild(i(e.doc,"rect",{x:m.x+1,y:m.length+2,width:4,height:4,fill:"#dc2626"})),u.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:2,height:2,fill:"#fca5a5"}))):m.kind==="double"?(u.appendChild(i(e.doc,"rect",{x:m.x-4,y:Math.max(4,Math.floor(m.length*.5)),width:4,height:4,fill:"#fbbf24"})),u.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:6,height:4,fill:m.color})),u.appendChild(i(e.doc,"rect",{x:m.x,y:m.length+4,width:2,height:2,fill:"#78350f"}))):(u.appendChild(i(e.doc,"rect",{x:m.x-2,y:m.length,width:6,height:4,fill:m.color})),u.appendChild(i(e.doc,"rect",{x:m.x,y:m.length-2,width:2,height:2,fill:"#fbbf24"})),u.appendChild(i(e.doc,"rect",{x:m.x,y:m.length+4,width:2,height:2,fill:"#991b1b"}))),o.appendChild(u)}},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var fe=["#f59e0b","#ea580c","#fde68a","#dc2626"],Ne=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function an(e){return e.length!==Ne.length?!1:e.every((t,r)=>t.trim().toLowerCase()===Ne[r])}function ln(e,t=.48){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#451a03";let a=parseInt(r[1],16),s=Math.max(0,Math.round((a>>16&255)*t)),n=Math.max(0,Math.round((a>>8&255)*t)),o=Math.max(0,Math.round((a&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function dn(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),o=Math.max(40,s-n*2),p=Math.max(1,Math.round(o/120)),h=o/p,c=4,w=[];for(let u=n;u<s-n;u+=2){let d=(u-n)%h/h,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2;w.push({x:u,y:f})}let b=an(t)||t.length===0?fe:t,y=k(s<360?34:40,30,46),l=Math.max(3,Math.floor(o/y)),C=o/l,m=[];for(let u=0;u<l;u++){let d=Math.round((n+C*(u+.5))/2)*2,g=(d-n)%h/h,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,x=b[u%b.length];m.push({x:d,y:f,color:x,outline:ln(x,.45),duration:2+r()*1.6,delay:-(r()*3.5)})}return{width:s,height:26,wirePixels:w,bulbs:m}}function He(e,t,r,a,s){let n=e.ensurePositioned(t),o=e.doc.createElement("div");o.className=e.reducedMotion?"sns-aut-lights sns-still":"sns-aut-lights",o.setAttribute("aria-hidden","true"),o.style.zIndex=String(a);let p=i(e.doc,"svg",{class:"sns-aut-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),h=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(h),p.appendChild(c),o.appendChild(p),t.appendChild(o);let w=y=>{let l=t,C=y.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`aut-lights:${s}`),u=dn(C,r,m);for(p.setAttribute("viewBox",`0 0 ${u.width} ${u.height}`),p.style.width=`${u.width}px`,p.style.height=`${u.height}px`;h.firstChild;)h.removeChild(h.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d of u.wirePixels)h.appendChild(i(e.doc,"rect",{x:d.x,y:d.y,width:2,height:2,fill:"#451a03"}));u.bulbs.forEach((d,g)=>{g%3===1&&h.appendChild(i(e.doc,"rect",{x:d.x+6,y:d.y+2,width:4,height:2,fill:"#65a30d"}));let f=i(e.doc,"g",{class:"sns-aut-bulb-group",transform:`translate(${d.x} ${d.y})`});f.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),f.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),f.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:4,fill:"#78350f"})),f.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#451a03"})),f.appendChild(i(e.doc,"rect",{class:"sns-aut-bulb-glow",x:-7,y:4,width:14,height:14,rx:7,fill:d.color,opacity:"0.32"})),f.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:8,fill:d.outline})),f.appendChild(i(e.doc,"rect",{x:-6,y:8,width:12,height:4,fill:d.outline})),f.appendChild(i(e.doc,"rect",{x:-2,y:14,width:4,height:2,fill:d.outline}));let x=i(e.doc,"g",{class:"sns-aut-bulb"});x.appendChild(i(e.doc,"rect",{x:-2,y:6,width:4,height:8,fill:d.color})),x.appendChild(i(e.doc,"rect",{x:-4,y:8,width:8,height:4,fill:d.color})),x.appendChild(i(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"#fef3c7"})),x.appendChild(i(e.doc,"rect",{x:0,y:10,width:2,height:2,fill:"rgba(255,255,255,0.75)"})),f.appendChild(x),c.appendChild(f)})},b=e.observeResize(t,w);return()=>{b(),o.remove(),n()}}function Be(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-aut-pumpkin",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-aut-pumpkin-svg",viewBox:"0 0 36 30",width:"26",height:"22",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"path",{d:"M 18 9 C 22 4, 29 4, 28 9 C 27 11, 24 11, 25 8.5",fill:"none",stroke:"#65a30d","stroke-width":"1.6","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 16 10 L 17.5 3.5 C 18 2.5, 20.5 2.5, 20.5 4 L 20 10 Z",fill:"#78350f"})),n.appendChild(i(e.doc,"path",{d:"M 17 9 L 18 4",stroke:"#92400e","stroke-width":"1.1","stroke-linecap":"round"})),n.appendChild(i(e.doc,"ellipse",{cx:"11.5",cy:"18.5",rx:"7.5",ry:"8.5",fill:"#ea580c"})),n.appendChild(i(e.doc,"ellipse",{cx:"24.5",cy:"18.5",rx:"7.5",ry:"8.5",fill:"#c2410c"})),n.appendChild(i(e.doc,"ellipse",{cx:"18",cy:"18.5",rx:"6.5",ry:"9.2",fill:"#f97316"})),n.appendChild(i(e.doc,"ellipse",{cx:"15.5",cy:"15",rx:"2.2",ry:"4",fill:"#fbbf24",opacity:"0.55"})),n.appendChild(i(e.doc,"ellipse",{cx:"9",cy:"16",rx:"1.6",ry:"3.2",fill:"#fb923c",opacity:"0.65"})),n.appendChild(i(e.doc,"path",{d:"M 16 10 C 12 7, 9 9, 10 12 C 12.5 12, 15 11.5, 16 10 Z",fill:"#65a30d"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}var _e=["#b91c1c","#dc2626","#ea580c","#f97316","#d97706","#f59e0b","#fbbf24"],oe=[{deep:"#7f1d1d",dark:"#991b1b",mid:"#dc2626",light:"#ef4444"},{deep:"#7c2d12",dark:"#c2410c",mid:"#ea580c",light:"#fb923c"},{deep:"#78350f",dark:"#b45309",mid:"#f59e0b",light:"#fbbf24"},{deep:"#7c2d12",dark:"#b91c1c",mid:"#f97316",light:"#fde68a"}];function un(e,t){let r=Math.max(320,Math.round(e)),a=20,s=92,n=s-a,o=8,p=Math.ceil(r/o)+1,h=[],c=2;for(let d=0;d<p;d++){let g=t();g<.25?c=Math.max(0,c-1):g>.72&&(c=Math.min(4,c+1)),h.push({x:d*o,w:o,h:c*2})}let w=k(Math.floor(r/22),14,72),b=[];for(let d=0;d<w;d++)b.push({x:Math.round(t()*r),y:n+2+Math.floor(t()*6)*2,color:_e[Math.floor(t()*_e.length)]});let y=k(Math.floor(r/74),5,22),l=r/y,C=[],m=!1,u=!1;for(let d=0;d<y;d++){let g=l*d+l*(.24+t()*.52),x=Math.abs(g/r-.5)*2>.76,v;if(!m&&d===Math.floor(y*.5))v="lantern",m=!0;else if(!u&&d===Math.floor(y*.35))v="hayBale",u=!0;else{let E=t();E<.26?v="mapleTree":E<.42?v="oakTree":E<.56?v="fence":E<.74?v="pumpkin":E<.86?v="mushroom":v="hayBale"}let S=v==="mapleTree"||v==="oakTree"?.92+t()*.24:v==="lantern"?1:.9+t()*.2;C.push({kind:v,x:Math.round(g),scale:Number(S.toFixed(2)),variant:Math.floor(t()*4),far:x})}return{width:r,height:s,groundY:n,groundSteps:h,scatteredLeaves:b,props:C}}function H(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function pn(e,t,r,a,s,n){let o=i(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`}),p=oe[s%oe.length];return H(e,o,[[-14,-2,28,2,"rgba(69, 26, 3, 0.22)"],[-6,-4,12,4,"#451a03"],[-4,-18,8,16,"#78350f"],[-2,-18,2,14,"#92400e"],[2,-14,2,12,"#451a03"],[-18,-28,36,10,p.deep],[-22,-36,44,10,p.dark],[-18,-44,36,10,p.mid],[-12,-52,24,8,p.mid],[-6,-56,12,4,p.light],[-18,-38,8,4,p.light],[8,-40,8,4,p.light],[-10,-48,8,4,p.light],[-14,-28,6,4,p.mid],[10,-30,8,4,p.mid],[0,-36,6,4,p.light]]),o}function hn(e,t,r,a,s,n){let o=i(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`}),p=oe[(s+2)%oe.length];return H(e,o,[[-12,-2,24,2,"rgba(69, 26, 3, 0.2)"],[-5,-14,10,14,"#451a03"],[-3,-14,4,12,"#78350f"],[-20,-24,40,10,p.deep],[-22,-32,44,8,p.dark],[-18,-40,36,8,p.mid],[-10,-44,20,4,p.light],[-16,-32,6,4,p.light],[6,-34,8,4,p.light],[-4,-26,6,4,p.mid]]),o}function fn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return H(e,n,[[-18,-2,36,2,"rgba(69, 26, 3, 0.16)"],[-16,-18,4,18,"#78350f"],[-16,-18,2,16,"#92400e"],[0,-18,4,18,"#78350f"],[0,-18,2,16,"#92400e"],[14,-18,4,18,"#78350f"],[14,-18,2,16,"#92400e"],[-18,-14,38,3,"#92400e"],[-18,-14,38,1,"#b45309"],[-18,-8,38,3,"#78350f"],[-10,-16,4,2,"#ea580c"],[8,-16,4,2,"#f59e0b"]]),n}function cn(e,t,r,a,s,n){let o=i(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`}),p=s%2===0?"#ea580c":"#f97316",h=s%2===0?"#c2410c":"#ea580c";return H(e,o,[[-10,-2,20,2,"rgba(69, 26, 3, 0.2)"],[-8,-12,16,10,p],[-10,-10,20,6,p],[-4,-12,2,10,h],[2,-12,2,10,h],[-6,-10,2,4,"#fb923c"],[-2,-10,2,4,"#fbbf24"],[-2,-16,4,4,"#65a30d"],[2,-16,2,2,"#451a03"]]),s===1&&H(e,o,[[8,-6,8,6,"#f59e0b"],[10,-8,2,2,"#65a30d"],[12,-5,2,2,"#fde68a"]]),o}function mn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return H(e,n,[[-14,-2,28,2,"rgba(69, 26, 3, 0.2)"],[-12,-14,24,14,"#d97706"],[-12,-14,24,4,"#f59e0b"],[-10,-12,8,2,"#fde68a"],[2,-8,8,2,"#fbbf24"],[-8,-6,6,2,"#fbbf24"],[-6,-14,2,14,"#78350f"],[4,-14,2,14,"#78350f"]]),n}function gn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});H(e,n,[[-6,-2,12,2,"rgba(69, 26, 3, 0.22)"],[-2,-38,4,38,"#451a03"],[0,-38,2,36,"#78350f"],[-2,-38,14,4,"#451a03"],[10,-34,2,4,"#78350f"]]);let o=i(e,"circle",{class:"sns-aut-lantern-glow",cx:"11",cy:"-25",r:"12",fill:"#f59e0b",opacity:"0.24"});return n.appendChild(o),H(e,n,[[7,-30,8,2,"#451a03"],[7,-28,8,8,"#f59e0b"],[9,-26,4,4,"#fde68a"],[7,-20,8,2,"#451a03"],[7,-28,1,8,"#451a03"],[14,-28,1,8,"#451a03"]]),n}function bn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-aut-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return H(e,n,[[-2,-6,4,6,"#fde68a"],[-6,-10,12,4,"#dc2626"],[-4,-12,8,2,"#b91c1c"],[-4,-10,2,2,"#fef3c7"],[2,-9,2,2,"#fef3c7"],[7,-4,2,4,"#fde68a"],[5,-7,6,3,"#ea580c"],[7,-6,1,1,"#fef3c7"]]),n}function We(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-scene sns-aut-scene-overlay sns-still":"sns-aut-scene sns-aut-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-aut-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||800;if(b<80)return;let y=e.createRng(`aut-scene:${a}`),l=un(b,y);for(o.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),o.style.height=`${l.height}px`;o.firstChild;)o.removeChild(o.firstChild);let C=i(e.doc,"g");for(let u of l.props)u.kind==="mapleTree"?C.appendChild(pn(e.doc,u.x,l.groundY+2,u.scale,u.variant,u.far)):u.kind==="oakTree"?C.appendChild(hn(e.doc,u.x,l.groundY+2,u.scale,u.variant,u.far)):u.kind==="fence"?C.appendChild(fn(e.doc,u.x,l.groundY+2,u.scale,u.far)):u.kind==="pumpkin"?C.appendChild(cn(e.doc,u.x,l.groundY+2,u.scale,u.variant,u.far)):u.kind==="hayBale"?C.appendChild(mn(e.doc,u.x,l.groundY+2,u.scale,u.far)):u.kind==="lantern"?C.appendChild(gn(e.doc,u.x,l.groundY+2,u.scale,u.far)):C.appendChild(bn(e.doc,u.x,l.groundY+2,u.scale,u.far));o.appendChild(C);let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#78350f"}));for(let u of l.groundSteps)u.h>0&&(m.appendChild(i(e.doc,"rect",{x:u.x,y:l.groundY-u.h,width:u.w,height:u.h+2,fill:"#92400e"})),m.appendChild(i(e.doc,"rect",{x:u.x,y:l.groundY-u.h,width:u.w,height:2,fill:"#b45309"})));for(let u of l.scatteredLeaves)m.appendChild(i(e.doc,"rect",{x:u.x,y:u.y,width:4,height:2,fill:u.color}));m.appendChild(i(e.doc,"rect",{x:0,y:l.height-4,width:l.width,height:4,fill:"#451a03"})),o.appendChild(m)},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var Ve=["#fde68a","#fbbf24","#f59e0b","#fb923c"];function Ue(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-sparkles sns-still":"sns-aut-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let o=i(e.doc,"svg",{class:"sns-aut-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||0,y=c.height||w.offsetHeight||0;if(b<40||y<24)return;let l=e.createRng(`aut-sparkles:${a}`),C=k(Math.round(b*y/22e3),4,12);for(o.setAttribute("viewBox",`0 0 ${b} ${y}`);o.firstChild;)o.removeChild(o.firstChild);for(let m=0;m<C;m++){let u=l(),d,g;u<.35?(d=18+l()*(b-36),g=10+l()*Math.min(48,y*.25)):u<.68?(d=14+l()*Math.min(90,b*.16),g=18+l()*(y-36)):(d=b-14-l()*Math.min(90,b*.16),g=18+l()*(y-36));let f=3+l()*3.8,x=2.4+l()*2.6,v=-(l()*4.5),S=Ve[Math.floor(l()*Ve.length)],E=i(e.doc,"path",{class:"sns-aut-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:S,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${x.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),o.appendChild(E)}},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var Xe=`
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
`.trim();function yn(e,t,r,a,s,n){let o=i(e,"g",{transform:`translate(${r} ${a})`,"shape-rendering":"crispEdges"}),p=[[-2,-6,4,2,n],[-4,-4,8,4,s],[-6,-2,12,2,s],[-4,0,8,2,s],[-2,2,4,2,"#991b1b"],[0,4,2,4,"#78350f"],[-2,-4,2,2,n]];for(let[h,c,w,b,y]of p)o.appendChild(i(e,"rect",{x:h,y:c,width:w,height:b,fill:y}));t.appendChild(o)}function qe(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-aut-warmth",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(o,p,h,c,w)=>{let b=i(e.doc,"svg",{class:`sns-aut-warmth-corner sns-aut-warmth-${o}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});return yn(e.doc,b,p,h,c,w),b};return s.appendChild(n("tr",24,13,"#ea580c","#fbbf24")),s.appendChild(n("bl",12,23,"#dc2626","#fb923c")),s.appendChild(n("br",24,23,"#d97706","#fde68a")),t.appendChild(s),()=>{s.remove(),a()}}var Qe=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function wn(e){return e.length!==Qe.length?!1:e.every((t,r)=>t.trim().toLowerCase()===Qe[r])}var W={name:"autumn",mount(e,t){let r=[];r.push(e.injectStyles(Xe));let a=A(e.resolveTargets(t.targets.leafCap??t.targets["leaf-cap"]),e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("leaf-cap"),e.getDataAttributeTargets("snow-cap")),s=A(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=A(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),o=A(e.resolveTargets(t.targets.leafGarland??t.targets["leaf-garland"]),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("leaf-garland"),e.getDataAttributeTargets("icicles")),p=A(e.resolveTargets(t.targets.warmth),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("warmth"),e.getDataAttributeTargets("frost")),h=A(e.resolveTargets(t.targets.amber),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("amber"),e.getDataAttributeTargets("frozen")),c=A(e.resolveTargets(t.targets.pumpkin),e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("pumpkin"),e.getDataAttributeTargets("santa-hat")),w=A(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),b=A(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),y=wn(t.lightColors)?fe:t.lightColors;return a.forEach((l,C)=>{r.push(Ye(e,l,t.zIndex,C))}),s.forEach((l,C)=>{r.push(He(e,l,y,t.zIndex,C))}),n.forEach((l,C)=>{r.push(We(e,l,t.zIndex,C))}),o.forEach((l,C)=>{r.push(Oe(e,l,t.zIndex,C))}),p.forEach(l=>{r.push(qe(e,l,t.zIndex))}),h.forEach(l=>{r.push(Re(e,l,t.zIndex))}),c.forEach(l=>{r.push(Be(e,l,t.zIndex))}),w.forEach((l,C)=>{r.push(Ue(e,l,t.zIndex,C))}),b.forEach(l=>{r.push(Ie(e,l,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.leaves)&&r.push(Fe(e,t.zIndex)),()=>{for(let l=r.length-1;l>=0;l--)r[l]();r.length=0}}};function Cn(e,t,r,a,s,n,o){let p=i(e,"g",{transform:`translate(${r} ${a})`,opacity:String(n)});p.appendChild(i(e,"ellipse",{cx:(-s*.85).toFixed(1),cy:(s*.55).toFixed(1),rx:(s*.52).toFixed(1),ry:(s*.24).toFixed(1),transform:`rotate(-28 ${(-s*.85).toFixed(1)} ${(s*.55).toFixed(1)})`,fill:"#4ade80"})),p.appendChild(i(e,"ellipse",{cx:(s*.82).toFixed(1),cy:(s*.52).toFixed(1),rx:(s*.45).toFixed(1),ry:(s*.22).toFixed(1),transform:`rotate(32 ${(s*.82).toFixed(1)} ${(s*.52).toFixed(1)})`,fill:"#22c55e"}));for(let h=0;h<5;h++){let c=h*72-18,w=i(e,"g",{transform:`rotate(${c})`});w.appendChild(i(e,"path",{d:`M 0 0 C ${(-s*.52).toFixed(1)} ${(-s*.45).toFixed(1)}, ${(-s*.42).toFixed(1)} ${(-s*1.08).toFixed(1)}, ${(-s*.14).toFixed(1)} ${(-s*1.05).toFixed(1)} L 0 ${(-s*.86).toFixed(1)} L ${(s*.14).toFixed(1)} ${(-s*1.05).toFixed(1)} C ${(s*.42).toFixed(1)} ${(-s*1.08).toFixed(1)}, ${(s*.52).toFixed(1)} ${(-s*.45).toFixed(1)}, 0 0 Z`,fill:o})),p.appendChild(w)}p.appendChild(i(e,"circle",{cx:"0",cy:"0",r:(s*.24).toFixed(1),fill:"#f472b6"})),p.appendChild(i(e,"circle",{cx:"0",cy:"0",r:(s*.12).toFixed(1),fill:"#fde047"})),t.appendChild(p)}function Ke(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-spr-blossoms",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(o,p,h,c,w,b)=>{let y=i(e.doc,"svg",{class:`sns-spr-blossom-corner sns-spr-blossom-${o}`,viewBox:"0 0 38 38",focusable:"false","aria-hidden":"true"});return Cn(e.doc,y,p,h,c,w,b),y};return s.appendChild(n("tr",25,13,7.2,.72,"#fbcfe8")),s.appendChild(n("bl",13,25,6.2,.62,"#fce7f3")),s.appendChild(n("br",25,25,8.2,.74,"#f9a8d4")),t.appendChild(s),()=>{s.remove(),a()}}function Ze(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-spr-dewy sns-still":"sns-spr-dewy",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-spr-dewy-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}function ae(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function je(e,t,r){let a=i(e,"svg",{class:`sns-spr-edge-branch sns-spr-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 98 78",width:"98",height:"78",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(98 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-spr-sway"});return ae(e,n,[[0,0,14,6,"#78350f"],[12,4,16,4,"#78350f"],[26,6,16,4,"#92400e"],[40,8,14,4,"#92400e"],[52,10,14,4,"#78350f"],[64,12,10,2,"#92400e"],[14,8,4,14,"#78350f"],[16,20,4,14,"#92400e"],[18,32,2,10,"#92400e"],[34,2,4,6,"#92400e"],[38,0,8,4,"#78350f"]]),ae(e,n,[[6,10,8,4,"#15803d"],[8,14,6,2,"#22c55e"],[26,12,10,4,"#166534"],[28,14,8,4,"#4ade80"],[48,4,8,4,"#22c55e"],[50,2,4,2,"#86efac"],[62,16,8,4,"#15803d"],[64,18,6,2,"#4ade80"],[8,28,8,4,"#15803d"],[10,32,6,2,"#22c55e"],[20,34,6,4,"#4ade80"]]),ae(e,n,[[2,2,10,6,"#fbcfe8"],[4,0,6,2,"#fce7f3"],[0,6,10,6,"#f9a8d4"],[6,4,4,4,"#fde047"],[14,2,10,6,"#fce7f3"],[16,8,10,6,"#fbcfe8"],[18,4,4,4,"#f472b6"],[20,6,2,2,"#fde047"],[28,2,10,6,"#f9a8d4"],[30,0,6,2,"#fce7f3"],[24,6,12,6,"#fbcfe8"],[36,4,10,8,"#fce7f3"],[30,6,2,2,"#fde047"],[40,6,2,2,"#ec4899"],[46,10,12,6,"#f9a8d4"],[50,8,10,6,"#fce7f3"],[58,10,12,6,"#fbcfe8"],[68,10,8,6,"#f9a8d4"],[76,12,6,4,"#fce7f3"],[54,12,2,2,"#fde047"],[64,12,2,2,"#f472b6"],[10,18,10,6,"#fbcfe8"],[12,24,10,6,"#f9a8d4"],[14,20,2,2,"#fde047"],[6,36,8,6,"#fce7f3"],[12,38,8,6,"#fbcfe8"],[10,40,2,2,"#f472b6"]]),ae(e,n,[[44,16,2,8,"#15803d"],[43,24,4,4,"#f472b6"],[44,26,2,2,"#fce7f3"],[60,18,2,6,"#15803d"],[59,24,4,4,"#f9a8d4"],[60,26,2,2,"#ffffff"],[16,44,2,8,"#15803d"],[15,52,4,4,"#f472b6"],[16,54,2,2,"#fbcfe8"]]),s.appendChild(n),a.appendChild(s),a}function Je(e,t,r){let a=t===e.doc.body||t===e.doc.documentElement,s=a?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=a?"sns-spr-edge-nature sns-spr-edge-nature-fixed":"sns-spr-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(je(e.doc,"left",e.reducedMotion)),n.appendChild(je(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}function ce(e,t,r,a,s,n,o){let p=i(e,"g",{transform:`translate(${r} ${a})`});for(let h=0;h<5;h++){let c=h*Math.PI*2/5-Math.PI/2;p.appendChild(i(e,"circle",{cx:(Math.cos(c)*s*.72).toFixed(2),cy:(Math.sin(c)*s*.72).toFixed(2),r:(s*.56).toFixed(2),fill:n}))}p.appendChild(i(e,"circle",{cx:"0",cy:"0",r:(s*.42).toFixed(2),fill:o})),t.appendChild(p)}function et(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-spr-flower-crown",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-spr-flower-crown-svg",viewBox:"0 0 42 30",width:"30",height:"22",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"path",{d:"M 4 21 Q 21 10 38 20",fill:"none",stroke:"#15803d","stroke-width":"3.2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 6 20 Q 21 11 36 19",fill:"none",stroke:"#4ade80","stroke-width":"1.2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"ellipse",{cx:"6",cy:"18",rx:"4",ry:"2",transform:"rotate(-28 6 18)",fill:"#22c55e"})),n.appendChild(i(e.doc,"ellipse",{cx:"16",cy:"12",rx:"3.8",ry:"1.9",transform:"rotate(-45 16 12)",fill:"#4ade80"})),n.appendChild(i(e.doc,"ellipse",{cx:"27",cy:"12",rx:"3.8",ry:"1.9",transform:"rotate(38 27 12)",fill:"#22c55e"})),n.appendChild(i(e.doc,"ellipse",{cx:"36",cy:"18",rx:"4",ry:"2",transform:"rotate(24 36 18)",fill:"#86efac"})),ce(e.doc,n,11.5,16,4.4,"#ddd6fe","#fde047"),ce(e.doc,n,21,13.5,5.4,"#f9a8d4","#fef08a"),ce(e.doc,n,30.5,15.8,4.4,"#fce7f3","#f472b6"),n.appendChild(i(e.doc,"circle",{cx:"16.5",cy:"17.5",r:"1.7",fill:"#fef08a"})),n.appendChild(i(e.doc,"circle",{cx:"25.8",cy:"17.2",r:"1.7",fill:"#fbcfe8"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}var tt=["#f9a8d4","#86efac","#fde047","#c4b5fd"],nt=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function me(e){return!e||e.length===0?[...tt]:e.length===nt.length&&e.every((r,a)=>r.toLowerCase()===nt[a])?[...tt]:e}function xn(e,t=.6){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#166534";let a=parseInt(r[1],16),s=Math.max(0,Math.round((a>>16&255)*t)),n=Math.max(0,Math.round((a>>8&255)*t)),o=Math.max(0,Math.round((a&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function vn(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),o=Math.max(40,s-n*2),p=Math.max(1,Math.round(o/120)),h=o/p,c=4,w=[];for(let d=n;d<s-n;d+=2){let g=(d-n)%h/h,f=Math.sin(g*Math.PI)*c,x=Math.round(f/2)*2;w.push({x:d,y:x})}let b=[];for(let d=0;d<w.length;d+=8){let g=w[d];b.push({x:g.x,y:g.y,side:d/8%2===0?-1:1,light:r()>.45})}let y=me(t),l=k(s<360?34:38,30,44),C=Math.max(3,Math.floor(o/l)),m=o/C,u=[];for(let d=0;d<C;d++){let g=Math.round((n+m*(d+.5))/2)*2,f=(g-n)%h/h,x=Math.round(Math.sin(f*Math.PI)*c/2)*2,v=y[d%y.length];u.push({x:g,y:x,color:v,outline:xn(v,.58),duration:1.9+r()*1.5,delay:-(r()*3.2)})}return{width:s,height:24,wirePixels:w,leaves:b,bulbs:u}}function st(e,t,r,a,s){let n=e.ensurePositioned(t),o=e.doc.createElement("div");o.className=e.reducedMotion?"sns-spr-lights sns-still":"sns-spr-lights",o.setAttribute("aria-hidden","true"),o.style.zIndex=String(a);let p=i(e.doc,"svg",{class:"sns-spr-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),h=i(e.doc,"g"),c=i(e.doc,"g"),w=i(e.doc,"g");p.appendChild(h),p.appendChild(c),p.appendChild(w),o.appendChild(p),t.appendChild(o);let b=l=>{let C=t,m=l.width||C.offsetWidth||0;if(m<48)return;let u=e.createRng(`spring-lights:${s}`),d=vn(m,r,u);for(p.setAttribute("viewBox",`0 0 ${d.width} ${d.height}`),p.style.width=`${d.width}px`,p.style.height=`${d.height}px`;h.firstChild;)h.removeChild(h.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(;w.firstChild;)w.removeChild(w.firstChild);for(let g of d.wirePixels)h.appendChild(i(e.doc,"rect",{x:g.x,y:g.y,width:2,height:2,fill:"#15803d"}));for(let g of d.leaves)c.appendChild(i(e.doc,"rect",{x:g.x+(g.side>0?2:-2),y:g.y+2,width:2,height:2,fill:g.light?"#4ade80":"#22c55e"}));for(let g of d.bulbs){let f=i(e.doc,"g",{class:"sns-spr-bulb-group",transform:`translate(${g.x} ${g.y})`});f.style.setProperty("--sns-dur",`${g.duration.toFixed(2)}s`),f.style.setProperty("--sns-delay",`${g.delay.toFixed(2)}s`),f.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#166534"})),f.appendChild(i(e.doc,"rect",{class:"sns-spr-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:g.color,opacity:"0.3"})),f.appendChild(i(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:g.outline})),f.appendChild(i(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:g.outline})),f.appendChild(i(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:g.outline}));let x=i(e.doc,"g",{class:"sns-spr-bulb"});x.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:g.color})),x.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:g.color})),x.appendChild(i(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.88)"})),f.appendChild(x),w.appendChild(f)}},y=e.observeResize(t,b);return()=>{y(),o.remove(),n()}}function Mn(e,t,r,a){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,a/2)),o=k(N(s.borderTopLeftRadius,0),0,n),p=k(N(s.borderTopRightRadius,0),0,n);return[o,p]}function Sn(e,t,r,a){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-a&&a>0){let s=e-(t-a);return a-Math.sqrt(Math.max(0,a*a-s*s))}return 0}var rt=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6"];function En(e,t,r,a,s){let o=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),h=o<=p+16,c=Math.min(h?p*.28:Math.max(r,a)*.72,10),w=h?o*.12:r>2?Math.max(0,r*.16):0,b=h?o*.12:a>2?Math.max(0,a*.16):0,y=Math.floor(w/2)*2,l=Math.ceil((o-b)/2)*2,C=Math.max(8,l-y),m=Math.max(4,Math.floor(C/2)),u=h||p<=48?4:5,d=h?.5:Math.max(1.5,Math.round(C/80)+.5),g=h?0:s()*Math.PI*2,f=s()*Math.PI*2,x=[];for(let M=0;M<m;M++){let R=(M+.5)/m,F=Math.pow(Math.sin(R*Math.PI),.42);if(h)x.push(k(Math.round(F*u),1,u));else{let P=.5+.5*Math.sin(R*Math.PI*2*d+g),I=.5+.5*Math.sin(R*Math.PI*2*(d*.5)+f),z=.34+.46*P+.2*I,G=Math.round(z*u*(.45+.55*F));x.push(k(G,1,u))}}let v=[...x];for(let M=1;M<m;M++)v[M]>v[M-1]+1&&(v[M]=v[M-1]+1);for(let M=m-2;M>=0;M--)v[M]>v[M+1]+1&&(v[M]=v[M+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let S=[],E=0,$=2;for(let M=0;M<m;M++){let R=y+M*2,F=R+2/2,P=Sn(k(F,0,o),o,r,a),I=Math.min(P,c),z=Math.round(I/2)*2,G=v[M]*2,Y=z-G,D=z+2;Y<E&&(E=Y),D>$&&($=D),S.push({x:R,topY:Y,bottomY:D})}let L=Math.ceil(Math.abs(E))+4,T=Math.ceil($+L+4);return{cols:S,px:2,overhangTop:L,viewHeight:T}}function ot(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-petal-cap sns-still":"sns-spr-petal-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-spr-petal-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),h=i(e.doc,"g");o.appendChild(p),o.appendChild(h),n.appendChild(o),t.appendChild(n);let c=b=>{let y=t,l=b.width||y.offsetWidth||0,C=b.height||y.offsetHeight||0;if(l<20||C<14)return;let[m,u]=Mn(e.win,t,l,C),d=e.createRng(`spring-petal-cap:${a}`),{cols:g,px:f,overhangTop:x,viewHeight:v}=En(l,C,m,u,d);for(o.setAttribute("viewBox",`0 ${-x} ${l} ${v}`),o.style.left="0px",o.style.top=`${-x}px`,o.style.width=`${l}px`,o.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;h.firstChild;)h.removeChild(h.firstChild);for(let S=0;S<g.length;S++){let E=g[S],$=S%3===0?"#ffffff":"#fce7f3",L=d()>.35?"#fbcfe8":"#f9a8d4";p.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY,width:f,height:E.bottomY-E.topY,fill:L})),p.appendChild(i(e.doc,"rect",{x:E.x,y:E.topY,width:f,height:f,fill:$})),h.appendChild(i(e.doc,"rect",{x:E.x,y:E.bottomY-f,width:f,height:f,fill:S%5===0?"#86efac":"#f472b6"}))}if(g.length>=12){let S=k(Math.floor(l/110),1,5);for(let E=0;E<S;E++){let $=k(Math.floor((E+.5)/S*g.length+(d()-.5)*4),2,g.length-3),L=g[$];if(!L)continue;let T=L.x,M=L.topY-f,R=rt[Math.floor(d()*rt.length)];h.appendChild(i(e.doc,"rect",{x:T-4,y:M+2,width:2,height:2,fill:"#22c55e"})),h.appendChild(i(e.doc,"rect",{x:T+4,y:M+2,width:2,height:2,fill:"#4ade80"})),h.appendChild(i(e.doc,"rect",{x:T,y:M-2,width:2,height:2,fill:R})),h.appendChild(i(e.doc,"rect",{x:T-2,y:M,width:2,height:2,fill:R})),h.appendChild(i(e.doc,"rect",{x:T+2,y:M,width:2,height:2,fill:R})),h.appendChild(i(e.doc,"rect",{x:T,y:M+2,width:2,height:2,fill:"#f472b6"})),h.appendChild(i(e.doc,"rect",{x:T,y:M,width:2,height:2,fill:"#fde047"}))}}if(!e.reducedMotion&&l>=110){let S=Math.min(3,Math.max(1,Math.floor(l/190)));for(let E=0;E<S;E++){let $=g[Math.floor((.18+d()*.64)*g.length)];if(!$)continue;let L=d()>.4?"#f9a8d4":"#fce7f3",T=i(e.doc,"rect",{class:"sns-spr-petal-drop",x:$.x,y:$.bottomY,width:3,height:2,fill:L});T.style.setProperty("--sns-dur",`${(3.2+d()*2.2).toFixed(2)}s`),T.style.setProperty("--sns-delay",`${(-d()*4.2).toFixed(2)}s`),h.appendChild(T)}}},w=e.observeResize(t,c);return()=>{w(),n.remove(),s()}}var at=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6","#ffffff"];function it(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-spr-petals",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let a=e.doc.createElement("canvas");a.className="sns-spr-petals-canvas",a.setAttribute("aria-hidden","true"),r.appendChild(a),e.doc.body.appendChild(r);let s=a.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("spring-petals"),o=0,p=0,h=[],c=0,w=0,b=!1,y=m=>{let u=n(),d=u<.4?0:u<.78?1:2,g=d===0?3.2:d===1?4.4:5.6,f=d===0?22+n()*16:d===1?34+n()*22:48+n()*26,x=d===0?.56+n()*.22:d===1?.74+n()*.18:.86+n()*.12;return{x:n()*o,y:m?-12-n()*28:n()*p,depth:d,size:g,speedY:f,drift:16+d*7+n()*14,phase:n()*Math.PI*2,rot:n()*Math.PI*2,rotSpeed:(n()-.5)*1.9,flipSpeed:1.4+n()*1.6,alpha:x,color:at[Math.floor(n()*at.length)]}},l=()=>{let m=Math.min(e.win.devicePixelRatio||1,2);o=e.win.innerWidth||1024,p=e.win.innerHeight||768,a.width=Math.round(o*m),a.height=Math.round(p*m),s.setTransform(m,0,0,m,0,0);let u=Math.max(40,Math.min(110,Math.round(o*p/13500)));if(h.length<u)for(;h.length<u;)h.push(y(!1));else h.length>u&&(h=h.slice(0,u))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=m=>{if(b)return;w===0&&(w=m);let u=Math.min(.05,(m-w)/1e3);w=m;let d=Math.sin(m*38e-5)*18+Math.sin(m*85e-5)*7;s.clearRect(0,0,o,p);for(let g=0;g<h.length;g++){let f=h[g];if(f.y+=f.speedY*u,f.phase+=u*(1.1+f.depth*.28),f.rot+=f.rotSpeed*u,f.x+=(Math.sin(f.phase)*f.drift+d*(.35+f.depth*.35))*u,f.y>p+16){h[g]=y(!0);continue}f.x<-16?f.x=o+16:f.x>o+16&&(f.x=-16);let x=.48+.52*Math.abs(Math.sin(f.phase*f.flipSpeed));s.save(),s.globalAlpha=f.alpha,s.translate(f.x,f.y),s.rotate(f.rot),s.scale(1,x),s.fillStyle=f.color,s.beginPath(),s.ellipse(0,0,f.size,f.size*.62,0,0,Math.PI*2),s.fill(),s.fillStyle="rgba(255, 255, 255, 0.55)",s.beginPath(),s.arc(f.size*.25,-f.size*.1,f.size*.24,0,Math.PI*2),s.fill(),s.restore()}c=e.win.requestAnimationFrame(C)};return c=e.win.requestAnimationFrame(C),()=>{b=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}var ie=[{main:"#f472b6",light:"#fbcfe8",shade:"#ec4899"},{main:"#fde047",light:"#fef08a",shade:"#eab308"},{main:"#c4b5fd",light:"#ddd6fe",shade:"#8b5cf6"},{main:"#fb7185",light:"#fecdd3",shade:"#e11d48"}];function kn(e,t){let r=Math.max(320,Math.round(e)),a=20,s=92,n=s-a,o=8,p=Math.ceil(r/o)+1,h=[],c=2;for(let u=0;u<p;u++){let d=t();d<.25?c=Math.max(1,c-1):d>.72&&(c=Math.min(5,c+1)),h.push({x:u*o,w:o,h:c*2})}let w=[],b=6;for(let u=0;u<p;u++){let d=Math.sin(u/p*Math.PI*3.5)*3;b=k(Math.round(6+d+(t()-.5)),4,11),w.push({x:u*o,w:o,h:b*2})}let y=k(Math.floor(r/72),6,24),l=r/y,C=[],m=!1;for(let u=0;u<y;u++){let d=l*u+l*(.22+t()*.56),f=Math.abs(d/r-.5)*2>.76,x;if(!m&&u===Math.floor(y*.48))x="fence",m=!0;else{let S=t();S<.26?x="sakura":S<.48?x="tulip":S<.66?x="daisy":S<.78?x="bush":S<.89?x="fence":x="butterfly"}let v=x==="sakura"?.92+t()*.26:x==="fence"?.95+t()*.1:.9+t()*.25;C.push({kind:x,x:Math.round(d),scale:Number(v.toFixed(2)),variant:Math.floor(t()*4),far:f})}return{width:r,height:s,groundY:n,hillSteps:h,backHillSteps:w,props:C}}function V(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function $n(e,t,r,a,s,n){let o=i(e,"g",{class:n?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`}),p=s%2===0?"#ec4899":"#f472b6",h=s%2===0?"#f472b6":"#f9a8d4",c="#fbcfe8",w="#fce7f3";return V(e,o,[[-14,-2,28,2,"rgba(22, 101, 52, 0.22)"],[-6,-4,12,4,"#78350f"],[-4,-24,8,22,"#78350f"],[-2,-24,2,22,"#92400e"],[2,-20,2,18,"#451a03"],[-10,-24,6,4,"#78350f"],[6,-22,6,4,"#78350f"],[-18,-32,36,10,p],[-22,-38,44,10,h],[-20,-44,40,8,h],[-16,-50,32,8,c],[-10,-54,20,4,w],[-24,-36,4,6,p],[20,-36,4,6,p],[-14,-52,8,4,w],[6,-48,8,4,w],[-2,-40,6,4,c],[-14,-38,6,4,c],[10,-36,6,4,c],[-12,-2,2,2,"#fbcfe8"],[-6,0,2,2,"#f9a8d4"],[6,-2,2,2,"#fce7f3"],[10,0,2,2,"#f472b6"]]),o}function Ln(e,t,r,a,s,n){let o=i(e,"g",{class:n?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`}),p=ie[s%ie.length],h=ie[(s+2)%ie.length];return V(e,o,[[-7,-14,2,14,"#15803d"],[-11,-10,4,2,"#22c55e"],[-9,-8,2,2,"#4ade80"],[-10,-20,8,6,p.main],[-10,-22,2,2,p.light],[-7,-22,2,2,p.light],[-4,-22,2,2,p.shade],[-8,-14,4,2,p.shade],[4,-18,2,18,"#15803d"],[6,-12,4,2,"#22c55e"],[6,-10,2,2,"#4ade80"],[1,-24,8,6,h.main],[1,-26,2,2,h.light],[4,-26,2,2,h.light],[7,-26,2,2,h.shade],[3,-18,4,2,h.shade]]),o}function An(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return V(e,n,[[-1,-16,2,16,"#16a34a"],[-5,-10,4,2,"#4ade80"],[-3,-20,6,6,"#ffffff"],[-1,-22,2,10,"#ffffff"],[-5,-18,10,2,"#ffffff"],[-1,-18,2,2,"#fde047"],[7,-10,2,10,"#15803d"],[5,-14,6,4,"#fefce8"],[7,-12,2,2,"#facc15"]]),n}function Pn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return V(e,n,[[-20,-14,40,3,"#e2e8f0"],[-20,-7,40,3,"#cbd5e1"],[-18,-20,5,20,"#ffffff"],[-17,-22,3,2,"#ffffff"],[-7,-20,5,20,"#ffffff"],[-6,-22,3,2,"#ffffff"],[4,-20,5,20,"#ffffff"],[5,-22,3,2,"#ffffff"],[15,-20,5,20,"#ffffff"],[16,-22,3,2,"#ffffff"],[-14,-20,1,20,"#e2e8f0"],[-3,-20,1,20,"#e2e8f0"],[8,-20,1,20,"#e2e8f0"],[19,-20,1,20,"#e2e8f0"],[-12,-4,4,4,"#f9a8d4"],[-11,-3,2,2,"#fde047"]]),n}function Tn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-spr-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return V(e,n,[[-12,-2,24,2,"rgba(22, 101, 52, 0.2)"],[-12,-8,24,8,"#166534"],[-10,-12,20,6,"#15803d"],[-6,-14,12,4,"#22c55e"],[-4,-12,6,2,"#4ade80"],[-7,-9,3,3,"#fbcfe8"],[-6,-8,1,1,"#fde047"],[3,-10,3,3,"#fef08a"],[6,-6,3,3,"#ddd6fe"]]),n}function Rn(e,t,r,a,s,n,o){let p=["#f9a8d4","#fde047","#ddd6fe","#86efac"],h=p[s%p.length],c=r-(34+Math.round(o()*14)),w=i(e,"g",{class:n?"sns-spr-scene-far sns-spr-butterfly":"sns-spr-butterfly",transform:`translate(${t} ${c}) scale(${a})`});return w.style.setProperty("--sns-dur",`${(2.8+o()*1.6).toFixed(2)}s`),w.style.setProperty("--sns-delay",`${(-o()*3.5).toFixed(2)}s`),V(e,w,[[-6,-4,4,4,h],[-4,0,2,2,h],[-5,-3,2,2,"#ffffff"],[2,-4,4,4,h],[2,0,2,2,h],[3,-3,2,2,"#ffffff"],[0,-2,2,4,"#78350f"]]),w}function lt(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-scene sns-spr-scene-overlay sns-still":"sns-spr-scene sns-spr-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-spr-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||800;if(b<80)return;let y=e.createRng(`spring-scene:${a}`),l=kn(b,y);for(o.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),o.style.height=`${l.height}px`;o.firstChild;)o.removeChild(o.firstChild);let C=i(e.doc,"g",{class:"sns-spr-scene-far"});for(let d of l.backHillSteps)C.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:d.h+8,fill:"#86efac",opacity:"0.45"}));o.appendChild(C);let m=i(e.doc,"g");for(let d of l.props)d.kind==="sakura"?m.appendChild($n(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):d.kind==="tulip"?m.appendChild(Ln(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far)):d.kind==="daisy"?m.appendChild(An(e.doc,d.x,l.groundY+2,d.scale,d.far)):d.kind==="fence"?m.appendChild(Pn(e.doc,d.x,l.groundY+2,d.scale,d.far)):d.kind==="butterfly"?m.appendChild(Rn(e.doc,d.x,l.groundY+2,d.scale,d.variant,d.far,y)):m.appendChild(Tn(e.doc,d.x,l.groundY+2,d.scale,d.far));o.appendChild(m);let u=i(e.doc,"g");u.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#22c55e"}));for(let d of l.hillSteps)d.h>0&&(u.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:d.h+2,fill:"#4ade80"})),u.appendChild(i(e.doc,"rect",{x:d.x,y:l.groundY-d.h,width:d.w,height:2,fill:"#86efac"})));u.appendChild(i(e.doc,"rect",{x:0,y:l.height-6,width:l.width,height:6,fill:"#15803d"})),o.appendChild(u)},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var dt=["#fef08a","#fde047","#fbcfe8","#f9a8d4","#fce7f3"];function ut(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-sparkles sns-still":"sns-spr-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let o=i(e.doc,"svg",{class:"sns-spr-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||0,y=c.height||w.offsetHeight||0;if(b<40||y<24)return;let l=e.createRng(`spring-sparkles:${a}`),C=k(Math.round(b*y/21e3),4,14);for(o.setAttribute("viewBox",`0 0 ${b} ${y}`);o.firstChild;)o.removeChild(o.firstChild);for(let m=0;m<C;m++){let u=l(),d,g;u<.35?(d=18+l()*(b-36),g=10+l()*Math.min(48,y*.25)):u<.68?(d=14+l()*Math.min(90,b*.16),g=18+l()*(y-36)):(d=b-14-l()*Math.min(90,b*.16),g=18+l()*(y-36));let f=3+l()*3.8,x=2.4+l()*2.6,v=-(l()*4.5),S=dt[Math.floor(l()*dt.length)],E=i(e.doc,"path",{class:"sns-spr-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:S,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${x.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),o.appendChild(E)}},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var pt=`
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
`.trim();var ht=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6"];function zn(e,t){let r=Math.max(40,Math.round(e)),a=Math.min(16,r*.06),s=Math.max(24,r-a*2),n=k(Math.round(s/46),2,20),o=s/n,p=[],h=18;for(let c=0;c<n;c++){if(t()<.14&&n>3)continue;let w=Math.round((a+c*o+o*(.2+t()*.6))/2)*2,b=t()>.55,y=Math.round((b?22+t()*16:12+t()*12)/2)*2;h=Math.max(h,y);let l=[],C=[];for(let m=4;m<y-2;m+=6){let u=(m/6+c)%2===0?-1:1;l.push({dy:m,side:u,light:t()>.45}),t()>.52&&C.push({dy:m+2,side:u===1?-1:1,color:ht[Math.floor(t()*ht.length)]})}p.push({x:w,length:y,leaves:l,blossoms:C,hasBud:t()>.2,duration:3.6+t()*2.2,delay:-(t()*4)})}return{width:r,height:Math.ceil(h+10),vines:p}}function ft(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-vines sns-still":"sns-spr-vines",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-spr-vines-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),h=i(e.doc,"g");o.appendChild(h),o.appendChild(p),n.appendChild(o),t.appendChild(n);let c=b=>{let y=t,l=b.width||y.offsetWidth||0;if(l<40)return;let C=e.createRng(`spring-vines:${a}`),m=zn(l,C);for(o.setAttribute("viewBox",`0 0 ${m.width} ${m.height}`),o.style.height=`${m.height}px`;p.firstChild;)p.removeChild(p.firstChild);for(;h.firstChild;)h.removeChild(h.firstChild);let u=Math.min(16,m.width*.06);p.appendChild(i(e.doc,"rect",{x:Math.round(u),y:0,width:Math.max(8,Math.round(m.width-u*2)),height:2,fill:"#166534"}));for(let d of m.vines){let g=i(e.doc,"g",{class:"sns-spr-vine-sway",transform:`translate(${d.x} 0)`});g.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-1,y:0,width:2,height:d.length,fill:"#15803d"}));for(let f of d.leaves){let x=f.side>0?1:-5;g.appendChild(i(e.doc,"rect",{x,y:f.dy,width:4,height:2,fill:f.light?"#4ade80":"#22c55e"})),g.appendChild(i(e.doc,"rect",{x:f.side>0?3:-5,y:f.dy+2,width:2,height:2,fill:"#166534"}))}for(let f of d.blossoms){let x=f.side>0?3:-5;g.appendChild(i(e.doc,"rect",{x,y:f.dy,width:4,height:4,fill:f.color})),g.appendChild(i(e.doc,"rect",{x:x+1,y:f.dy+1,width:2,height:2,fill:"#fde047"}))}d.hasBud&&(g.appendChild(i(e.doc,"rect",{x:-2,y:d.length,width:4,height:4,fill:"#f472b6"})),g.appendChild(i(e.doc,"rect",{x:-1,y:d.length+2,width:2,height:2,fill:"#fce7f3"}))),h.appendChild(g)}},w=e.observeResize(t,c);return()=>{w(),n.remove(),s()}}var U={name:"spring",mount(e,t){let r=[];r.push(e.injectStyles(pt));let a=A(e.resolveTargets(t.targets.petalCap),e.resolveTargets(t.targets["petal-cap"]),e.resolveTargets(t.targets.snowCap),e.resolveTargets(t.targets["snow-cap"]),e.getDataAttributeTargets("petal-cap"),e.getDataAttributeTargets("snow-cap")),s=A(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=A(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),o=A(e.resolveTargets(t.targets.vines),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("vines"),e.getDataAttributeTargets("icicles")),p=A(e.resolveTargets(t.targets.blossoms),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("blossoms"),e.getDataAttributeTargets("frost")),h=A(e.resolveTargets(t.targets.dewy),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("dewy"),e.getDataAttributeTargets("frozen")),c=A(e.resolveTargets(t.targets.flowerCrown),e.resolveTargets(t.targets["flower-crown"]),e.resolveTargets(t.targets.santaHat),e.resolveTargets(t.targets["santa-hat"]),e.getDataAttributeTargets("flower-crown"),e.getDataAttributeTargets("santa-hat")),w=A(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),b=A(e.resolveTargets(t.targets.edgeNature),e.resolveTargets(t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),y=me(t.lightColors);return a.forEach((l,C)=>{r.push(ot(e,l,t.zIndex,C))}),s.forEach((l,C)=>{r.push(st(e,l,y,t.zIndex,C))}),n.forEach((l,C)=>{r.push(lt(e,l,t.zIndex,C))}),o.forEach((l,C)=>{r.push(ft(e,l,t.zIndex,C))}),p.forEach(l=>{r.push(Ke(e,l,t.zIndex))}),h.forEach(l=>{r.push(Ze(e,l,t.zIndex))}),c.forEach(l=>{r.push(et(e,l,t.zIndex))}),w.forEach((l,C)=>{r.push(ut(e,l,t.zIndex,C))}),b.forEach(l=>{r.push(Je(e,l,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.petals)&&r.push(it(e,t.zIndex)),()=>{for(let l=r.length-1;l>=0;l--)r[l]();r.length=0}}};var ct=[{main:"#fb7185",shade:"#e11d48"},{main:"#2dd4bf",shade:"#0d9488"},{main:"#fde047",shade:"#eab308"},{main:"#fb923c",shade:"#ea580c"}];function In(e,t){let r=Math.max(40,Math.round(e)),a=Math.min(12,Math.round(r*.05)),s=Math.max(24,r-a*2),n=k(Math.floor(s/20),3,44),o=s/n,p=[],h=18;for(let c=0;c<n;c++){let w=ct[c%ct.length],b=Math.max(10,Math.round(o*.78)),y=15+Math.round(t()*5);h=Math.max(h,y),p.push({x:Math.round(a+c*o+o/2),width:b,length:y,color:w.main,shade:w.shade,duration:3+t()*1.6,delay:-(t()*3.5)})}return{width:r,height:h+8,pennants:p}}function mt(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-bunting sns-still":"sns-sum-bunting",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-sum-bunting-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"rect",{height:2,y:0,fill:"#b45309"}),h=i(e.doc,"g");o.appendChild(h),o.appendChild(p),n.appendChild(o),t.appendChild(n);let c=b=>{let y=t,l=b.width||y.offsetWidth||0;if(l<40)return;let C=e.createRng(`bunting:${a}`),m=In(l,C);o.setAttribute("viewBox",`0 0 ${m.width} ${m.height}`),o.style.height=`${m.height}px`;let u=Math.min(12,Math.round(m.width*.05));for(p.setAttribute("x",String(u)),p.setAttribute("width",String(Math.max(12,m.width-u*2)));h.firstChild;)h.removeChild(h.firstChild);for(let d of m.pennants){let g=Math.round(d.width/2),f=i(e.doc,"g",{class:"sns-sum-pennant"});f.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),f.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),f.appendChild(i(e.doc,"polygon",{points:`${d.x-g},2 ${d.x+g},2 ${d.x},${2+d.length}`,fill:d.color})),f.appendChild(i(e.doc,"polygon",{points:`${d.x},2 ${d.x+g},2 ${d.x},${2+d.length}`,fill:d.shade,opacity:"0.35"})),f.appendChild(i(e.doc,"rect",{x:d.x-g,y:2,width:g*2,height:2,fill:"rgba(255,255,255,0.45)"})),h.appendChild(f)}},w=e.observeResize(t,c);return()=>{w(),n.remove(),s()}}function le(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function gt(e,t,r){let a=i(e,"svg",{class:`sns-sum-frond sns-sum-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 104 82",width:"104",height:"82",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(104 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-sum-frond-sway"});return le(e,n,[[0,0,16,4,"#78350f"],[14,2,16,4,"#92400e"],[28,4,18,4,"#14532d"],[44,6,18,4,"#15803d"],[60,10,16,4,"#16a34a"],[74,14,12,4,"#22c55e"],[84,18,8,2,"#4ade80"],[6,4,14,10,"#14532d"],[10,12,12,10,"#15803d"],[20,6,16,10,"#15803d"],[24,14,14,10,"#16a34a"],[28,22,10,8,"#22c55e"],[36,8,16,10,"#16a34a"],[40,16,14,10,"#22c55e"],[44,24,10,6,"#4ade80"],[52,10,16,10,"#16a34a"],[56,18,14,8,"#22c55e"],[60,24,8,6,"#4ade80"],[68,14,14,8,"#22c55e"],[72,20,10,6,"#4ade80"],[80,18,10,4,"#4ade80"],[16,2,14,2,"#4ade80"],[34,4,14,2,"#4ade80"],[52,6,12,2,"#4ade80"],[68,10,10,2,"#4ade80"]]),le(e,n,[[0,6,8,14,"#14532d"],[4,18,12,14,"#15803d"],[8,30,14,12,"#16a34a"],[12,40,12,10,"#22c55e"],[16,48,8,8,"#16a34a"],[18,54,6,6,"#4ade80"],[20,60,4,4,"#4ade80"],[2,26,6,10,"#14532d"],[4,34,6,8,"#15803d"],[6,42,4,6,"#22c55e"]]),le(e,n,[[14,12,8,8,"#451a03"],[14,12,6,6,"#78350f"],[16,14,2,2,"#b45309"],[22,16,8,8,"#451a03"],[22,16,6,6,"#78350f"],[24,18,2,2,"#b45309"]]),le(e,n,[[32,14,6,6,"#fb7185"],[38,14,6,6,"#f43f5e"],[30,20,6,6,"#f43f5e"],[40,20,6,6,"#fb7185"],[34,24,6,6,"#fb7185"],[32,14,2,2,"#fda4af"],[42,20,2,2,"#fda4af"],[36,19,4,4,"#fde047"],[37,20,2,2,"#f97316"]]),s.appendChild(n),a.appendChild(s),a}function bt(e,t,r){let a=t===e.doc.body||t===e.doc.documentElement,s=a?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=a?"sns-sum-edge-nature sns-sum-edge-nature-fixed":"sns-sum-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(gt(e.doc,"left",e.reducedMotion)),n.appendChild(gt(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}var ge=["#fb7185","#fde047","#2dd4bf","#fb923c"],yt=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function Dn(e){return e.length!==yt.length?!1:e.every((t,r)=>t.trim().toLowerCase()===yt[r])}function Fn(e){return!Array.isArray(e)||e.length===0||Dn(e)?ge:e}function Yn(e,t=.56){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return"#78350f";let a=parseInt(r[1],16),s=Math.max(0,Math.round((a>>16&255)*t)),n=Math.max(0,Math.round((a>>8&255)*t)),o=Math.max(0,Math.round((a&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function Gn(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),o=Math.max(40,s-n*2),p=Math.max(1,Math.round(o/128)),h=o/p,c=6,w=[];for(let u=n;u<s-n;u+=2){let d=(u-n)%h/h,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2;w.push({x:u,y:f})}let b=Fn(t),y=k(s<360?38:44,34,50),l=Math.max(3,Math.floor(o/y)),C=o/l,m=[];for(let u=0;u<l;u++){let d=Math.round((n+C*(u+.5))/2)*2,g=(d-n)%h/h,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,x=b[u%b.length];m.push({x:d,y:f,color:x,outline:Yn(x,.56),duration:2+r()*1.6,delay:-(r()*3.2)})}return{width:s,height:28,wirePixels:w,bulbs:m}}function wt(e,t,r,a,s){let n=e.ensurePositioned(t),o=e.doc.createElement("div");o.className=e.reducedMotion?"sns-sum-lights sns-still":"sns-sum-lights",o.setAttribute("aria-hidden","true"),o.style.zIndex=String(a);let p=i(e.doc,"svg",{class:"sns-sum-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),h=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(h),p.appendChild(c),o.appendChild(p),t.appendChild(o);let w=y=>{let l=t,C=y.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`summer-lights:${s}`),u=Gn(C,r,m);for(p.setAttribute("viewBox",`0 0 ${u.width} ${u.height}`),p.style.width=`${u.width}px`,p.style.height=`${u.height}px`;h.firstChild;)h.removeChild(h.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d=0;d<u.wirePixels.length;d++){let g=u.wirePixels[d];h.appendChild(i(e.doc,"rect",{x:g.x,y:g.y,width:2,height:2,fill:d%2===0?"#b45309":"#d97706"}))}for(let d of u.bulbs){let g=i(e.doc,"g",{class:"sns-sum-bulb-group",transform:`translate(${d.x} ${d.y})`});g.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-1,y:2,width:2,height:2,fill:"#92400e"})),g.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:2,fill:"#78350f"})),g.appendChild(i(e.doc,"rect",{class:"sns-sum-bulb-glow",x:-7,y:5,width:14,height:14,rx:7,fill:d.color,opacity:"0.3"})),g.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:10,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-6,y:8,width:12,height:6,fill:d.outline}));let f=i(e.doc,"g",{class:"sns-sum-bulb"});f.appendChild(i(e.doc,"rect",{x:-2,y:6,width:4,height:10,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-4,y:8,width:8,height:6,fill:d.color})),f.appendChild(i(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"rgba(254, 249, 195, 0.9)"})),g.appendChild(f),c.appendChild(g)}},b=e.observeResize(t,w);return()=>{b(),o.remove(),n()}}var Ct=[{body:"#2dd4bf",stripe:"#fef08a",fin:"#0f766e"},{body:"#fb7185",stripe:"#ffffff",fin:"#be123c"},{body:"#facc15",stripe:"#0ea5e9",fin:"#a16207"}];function On(e,t){let r=Math.max(320,Math.round(e)),a=22,s=96,n=s-a,o=8,p=Math.ceil(r/o)+1,h=[],c=2;for(let u=0;u<p;u++){let d=t();d<.24?c=Math.max(0,c-1):d>.72&&(c=Math.min(5,c+1)),h.push({x:u*o,w:o,h:c*2})}let w=Math.round(r*(.28+t()*.44)),b=k(Math.floor(r/82),5,20),y=r/b,l=[],C=!1,m=!1;for(let u=0;u<b;u++){let d=y*u+y*(.22+t()*.56),f=Math.abs(d/r-.5)*2>.78,x;if(!C&&u===Math.floor(b*.5))x="umbrella",C=!0;else if(!m&&u===Math.max(1,Math.floor(b*.3)))x="surfboard",m=!0;else{let S=t();S<.32?x="palm":S<.44?x="surfboard":S<.62?x="starfish":S<.8?x="shell":x="duneGrass"}let v=x==="palm"?.92+t()*.24:x==="umbrella"?.96+t()*.1:.88+t()*.22;l.push({kind:x,x:Math.round(d),scale:Number(v.toFixed(2)),variant:Math.floor(t()*3),far:f})}return{width:r,height:s,groundY:n,sunX:w,duneSteps:h,props:l}}function _(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function Nn(e,t,r){let a=i(e,"g",{class:"sns-sum-sun-pulse",transform:`translate(${t} ${r})`});return _(e,a,[[-26,-12,52,12,"rgba(254, 240, 138, 0.22)"],[-22,-20,44,20,"rgba(254, 240, 138, 0.28)"],[-16,-24,32,4,"rgba(253, 224, 71, 0.26)"],[-18,-10,36,10,"#f59e0b"],[-16,-16,32,8,"#facc15"],[-12,-20,24,6,"#fde047"],[-8,-22,16,4,"#fef08a"],[-24,-18,4,2,"#fef08a"],[20,-18,4,2,"#fef08a"],[-2,-28,4,4,"#fef08a"],[-16,-26,2,2,"#fde047"],[14,-26,2,2,"#fde047"]]),a}function Hn(e,t,r,a,s,n,o){let p=s%2===0?1:-1,h=i(e,"g",{class:n?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${a*p} ${a})`});h.appendChild(i(e,"rect",{x:-10,y:-2,width:22,height:2,fill:"rgba(180, 83, 9, 0.24)"}));let c=i(e,"g",{class:o?"":"sns-sum-palm-sway"});return c.style.setProperty("--sns-dur",`${(4.6+s*.6).toFixed(2)}s`),c.style.setProperty("--sns-delay",`${(-s*1.1).toFixed(2)}s`),_(e,c,[[-4,-8,8,8,"#78350f"],[-2,-8,4,8,"#92400e"],[-2,-16,6,8,"#78350f"],[0,-16,4,8,"#b45309"],[0,-24,6,8,"#78350f"],[2,-24,4,8,"#92400e"],[2,-32,6,8,"#78350f"],[4,-32,4,8,"#b45309"],[4,-40,6,8,"#78350f"],[6,-40,2,8,"#92400e"],[6,-46,4,6,"#92400e"],[-4,-6,8,2,"#451a03"],[-2,-14,6,2,"#451a03"],[0,-22,6,2,"#451a03"],[2,-30,6,2,"#451a03"],[4,-38,6,2,"#451a03"],[4,-46,4,4,"#451a03"],[6,-46,2,2,"#78350f"],[10,-44,4,4,"#5c2d12"],[10,-44,2,2,"#92400e"],[4,-52,8,6,"#14532d"],[2,-54,12,4,"#15803d"],[4,-56,8,2,"#22c55e"],[-6,-52,10,4,"#15803d"],[-12,-50,10,4,"#16a34a"],[-18,-46,10,4,"#15803d"],[-22,-42,6,4,"#14532d"],[-16,-48,8,2,"#4ade80"],[-10,-52,6,2,"#4ade80"],[-4,-46,8,4,"#14532d"],[-10,-42,8,4,"#15803d"],[-14,-38,6,4,"#16a34a"],[-16,-34,4,4,"#14532d"],[10,-52,10,4,"#15803d"],[18,-50,10,4,"#16a34a"],[24,-46,8,4,"#15803d"],[28,-42,6,4,"#14532d"],[14,-52,10,2,"#4ade80"],[22,-48,6,2,"#22c55e"],[12,-46,8,4,"#14532d"],[18,-42,8,4,"#15803d"],[22,-38,6,4,"#16a34a"],[24,-34,4,4,"#14532d"]]),h.appendChild(c),h}function Bn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return _(e,n,[[-16,-2,32,2,"rgba(180, 83, 9, 0.24)"],[-1,-30,2,30,"#92400e"],[0,-30,1,30,"#b45309"],[-20,-28,40,2,"#9f1239"],[-22,-30,44,4,"#f43f5e"],[-18,-34,36,4,"#fb7185"],[-14,-38,28,4,"#f43f5e"],[-8,-42,16,4,"#fb7185"],[-2,-44,4,2,"#facc15"],[-12,-34,8,6,"#ffffff"],[-10,-38,6,4,"#f8fafc"],[4,-34,8,6,"#ffffff"],[4,-38,6,4,"#f8fafc"],[-4,-42,4,4,"#ffffff"],[-22,-26,4,2,"#fb7185"],[-14,-26,4,2,"#ffffff"],[-6,-26,4,2,"#fb7185"],[2,-26,4,2,"#ffffff"],[10,-26,4,2,"#fb7185"],[18,-26,4,2,"#ffffff"]]),n}function _n(e,t,r,a,s,n){let o=Ct[s%Ct.length],p=i(e,"g",{class:n?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${a}) rotate(-10)`});return _(e,p,[[-6,-2,12,2,"rgba(180, 83, 9, 0.22)"],[4,-10,4,4,o.fin],[-4,-14,8,14,o.body],[-6,-26,12,14,o.body],[-4,-34,8,8,o.body],[-2,-38,4,4,o.body],[-1,-36,2,34,o.stripe],[-4,-28,2,8,"rgba(255,255,255,0.45)"]]),p}function Wn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return _(e,n,[[-1,-10,2,4,"#fb7185"],[-3,-6,6,4,"#fb7185"],[-7,-6,4,2,"#fb7185"],[3,-6,4,2,"#fb7185"],[-5,-2,3,2,"#f97316"],[2,-2,3,2,"#f97316"],[-1,-5,2,2,"#fef08a"]]),n}function Vn(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return _(e,n,[[-5,-2,10,2,"#fed7aa"],[-6,-6,12,4,"#ffedd5"],[-4,-8,8,2,"#ffffff"],[-2,-6,1,4,"#fdba74"],[1,-6,1,4,"#fdba74"]]),n}function Un(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-sum-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return _(e,n,[[-6,-4,2,4,"#16a34a"],[-8,-8,2,4,"#22c55e"],[-2,-10,2,10,"#15803d"],[2,-8,2,8,"#22c55e"],[4,-12,2,4,"#4ade80"],[6,-6,2,6,"#16a34a"]]),n}function xt(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-scene sns-sum-scene-overlay sns-still":"sns-sum-scene sns-sum-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-sum-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||800;if(b<80)return;let y=e.createRng(`summer-scene:${a}`),l=On(b,y);for(o.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),o.style.height=`${l.height}px`;o.firstChild;)o.removeChild(o.firstChild);let C=l.groundY-12;o.appendChild(Nn(e.doc,l.sunX,C));let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:C,width:l.width,height:14,fill:"#0284c7"})),m.appendChild(i(e.doc,"rect",{x:0,y:C+4,width:l.width,height:10,fill:"#0ea5e9"})),m.appendChild(i(e.doc,"rect",{x:0,y:C+8,width:l.width,height:6,fill:"#2dd4bf"}));let u=i(e.doc,"g",{class:e.reducedMotion?"":"sns-sum-wave-shimmer"});for(let f=8;f<l.width-16;f+=48)u.appendChild(i(e.doc,"rect",{x:f,y:C+10,width:24,height:2,fill:"rgba(255, 255, 255, 0.85)"})),u.appendChild(i(e.doc,"rect",{x:f+18,y:C+3,width:14,height:2,fill:"rgba(186, 230, 253, 0.7)"}));m.appendChild(u),o.appendChild(m);let d=i(e.doc,"g");for(let f of l.props)f.kind==="palm"?d.appendChild(Hn(e.doc,f.x,l.groundY+2,f.scale,f.variant,f.far,e.reducedMotion)):f.kind==="umbrella"?d.appendChild(Bn(e.doc,f.x,l.groundY+2,f.scale,f.far)):f.kind==="surfboard"?d.appendChild(_n(e.doc,f.x,l.groundY+2,f.scale,f.variant,f.far)):f.kind==="starfish"?d.appendChild(Wn(e.doc,f.x,l.groundY+6,f.scale,f.far)):f.kind==="shell"?d.appendChild(Vn(e.doc,f.x,l.groundY+6,f.scale,f.far)):d.appendChild(Un(e.doc,f.x,l.groundY+2,f.scale,f.far));o.appendChild(d);let g=i(e.doc,"g");g.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#fcd34d"}));for(let f of l.duneSteps)f.h>0&&(g.appendChild(i(e.doc,"rect",{x:f.x,y:l.groundY-f.h,width:f.w,height:f.h+2,fill:"#fde68a"})),g.appendChild(i(e.doc,"rect",{x:f.x,y:l.groundY-f.h+2,width:f.w,height:2,fill:"#fcd34d"})));g.appendChild(i(e.doc,"rect",{x:0,y:l.height-6,width:l.width,height:6,fill:"#f59e0b"}));for(let f=14;f<l.width-14;f+=36)g.appendChild(i(e.doc,"rect",{x:f,y:l.groundY+4+f*7%8,width:2,height:2,fill:"#fef9c3",opacity:"0.85"}));o.appendChild(g)},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var vt=["#fef08a","#fde047","#7dd3fc","#ffffff"];function Mt(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-sparkles sns-still":"sns-sum-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let o=i(e.doc,"svg",{class:"sns-sum-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||0,y=c.height||w.offsetHeight||0;if(b<40||y<24)return;let l=e.createRng(`summer-sparkles:${a}`),C=k(Math.round(b*y/22e3),4,12);for(o.setAttribute("viewBox",`0 0 ${b} ${y}`);o.firstChild;)o.removeChild(o.firstChild);for(let m=0;m<C;m++){let u=l(),d,g;u<.35?(d=18+l()*(b-36),g=10+l()*Math.min(48,y*.25)):u<.68?(d=14+l()*Math.min(90,b*.16),g=18+l()*(y-36)):(d=b-14-l()*Math.min(90,b*.16),g=18+l()*(y-36));let f=3.2+l()*3.8,x=2.4+l()*2.4,v=-(l()*4.2),S=vt[Math.floor(l()*vt.length)],E=i(e.doc,"path",{class:"sns-sum-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:S,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${x.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),o.appendChild(E)}},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var St=`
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
`.trim();function Xn(e,t,r,a,s){let n=i(e,"g",{transform:`translate(${r} ${a})`,opacity:String(s),"shape-rendering":"crispEdges"}),o=[[-2,-2,4,4,"#fde047"],[-3,-1,6,2,"#fef08a"],[-1,-3,2,6,"#fef08a"],[-1,-6,2,2,"#facc15"],[-1,4,2,2,"#facc15"],[-6,-1,2,2,"#facc15"],[4,-1,2,2,"#facc15"],[-5,-5,2,2,"#fef08a"],[3,-5,2,2,"#fef08a"],[-5,3,2,2,"#fef08a"],[3,3,2,2,"#fef08a"]];for(let[p,h,c,w,b]of o)n.appendChild(i(e,"rect",{x:p,y:h,width:c,height:w,fill:b}));t.appendChild(n)}function qn(e,t,r,a,s){let n=i(e,"g",{transform:`translate(${r} ${a})`,opacity:String(s),"shape-rendering":"crispEdges"}),o=[[-1,-6,2,4,"#fb7185"],[-2,-2,4,4,"#fb7185"],[-6,-2,4,2,"#fb7185"],[2,-2,4,2,"#fb7185"],[-4,2,2,4,"#fb923c"],[2,2,2,4,"#fb923c"],[-1,-1,2,2,"#fef08a"]];for(let[p,h,c,w,b]of o)n.appendChild(i(e,"rect",{x:p,y:h,width:c,height:w,fill:b}));t.appendChild(n)}function Et(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-sum-sun-glow",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(o,p,h,c,w)=>{let b=i(e.doc,"svg",{class:`sns-sum-sun-corner sns-sum-sun-${o}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true"});return p==="sun"?Xn(e.doc,b,h,c,w):qn(e.doc,b,h,c,w),b};return s.appendChild(n("tr","sun",24,12,.62)),s.appendChild(n("bl","starfish",12,24,.52)),s.appendChild(n("br","sun",24,24,.45)),t.appendChild(s),()=>{s.remove(),a()}}function kt(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-sum-sun-hat",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-sum-sun-hat-svg",viewBox:"0 0 44 28",width:"32",height:"20",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"ellipse",{cx:"22",cy:"20",rx:"20",ry:"6.2",fill:"#d97706"})),n.appendChild(i(e.doc,"ellipse",{cx:"22",cy:"18.5",rx:"20",ry:"5.8",fill:"#fde68a"})),n.appendChild(i(e.doc,"ellipse",{cx:"22",cy:"18.5",rx:"15.5",ry:"3.8",fill:"none",stroke:"#f59e0b","stroke-width":"0.9","stroke-dasharray":"3 2"})),n.appendChild(i(e.doc,"path",{d:"M 11 18 C 11 8, 15 4, 22 4 C 29 4, 33 8, 33 18 Z",fill:"#fcd34d"})),n.appendChild(i(e.doc,"path",{d:"M 14 14 C 15 8, 18 6, 22 6",fill:"none",stroke:"rgba(255, 255, 255, 0.55)","stroke-width":"2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 11.2 14.5 Q 22 17.6 32.8 14.5 L 33 18 Q 22 21 11 18 Z",fill:"#2dd4bf"})),n.appendChild(i(e.doc,"path",{d:"M 11.5 15.2 Q 22 18.2 32.5 15.2",fill:"none",stroke:"#0ea5e9","stroke-width":"1",opacity:"0.75"})),n.appendChild(i(e.doc,"circle",{cx:"30.5",cy:"16.5",r:"2.1",fill:"#fb7185"})),n.appendChild(i(e.doc,"circle",{cx:"30.5",cy:"16.5",r:"0.8",fill:"#fef08a"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}var $t=["254, 240, 138","253, 224, 71","251, 146, 60","125, 211, 252"];function Lt(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-sum-motes",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let a=e.doc.createElement("canvas");a.className="sns-sum-motes-canvas",a.setAttribute("aria-hidden","true"),r.appendChild(a),e.doc.body.appendChild(r);let s=a.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("sun-motes"),o=0,p=0,h=[],c=0,w=0,b=!1,y=m=>{let u=n()<.28,d=u?6+n()*10:1.5+n()*2.5,g=u?10+n()*12:16+n()*20,f=u?.08+n()*.12:.35+n()*.45,x=$t[Math.floor(n()*(u?3:$t.length))];return{x:n()*o,y:m?p+d+n()*20:n()*p,radius:d,speedY:g,drift:8+n()*14,phase:n()*Math.PI*2,alpha:f,color:x,kind:u?"bokeh":"mote"}},l=()=>{let m=Math.min(e.win.devicePixelRatio||1,2);o=e.win.innerWidth||1024,p=e.win.innerHeight||768,a.width=Math.round(o*m),a.height=Math.round(p*m),s.setTransform(m,0,0,m,0,0);let u=Math.max(28,Math.min(72,Math.round(o*p/18e3)));if(h.length<u)for(;h.length<u;)h.push(y(!1));else h.length>u&&(h=h.slice(0,u))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=m=>{if(b)return;w===0&&(w=m);let u=Math.min(.05,(m-w)/1e3);w=m;let d=Math.sin(m*28e-5)*10;s.clearRect(0,0,o,p);for(let g=0;g<h.length;g++){let f=h[g];if(f.y-=f.speedY*u,f.phase+=u*(.65+(f.kind==="bokeh"?.15:.35)),f.x+=(Math.sin(f.phase)*f.drift+d*(f.kind==="bokeh"?.45:.7))*u,f.y<-f.radius-16){h[g]=y(!0);continue}f.x<-f.radius-16?f.x=o+f.radius+16:f.x>o+f.radius+16&&(f.x=-f.radius-16);let x=.75+.25*Math.sin(f.phase*1.4),v=Math.min(1,f.alpha*x);if(f.kind==="bokeh")s.beginPath(),s.arc(f.x,f.y,f.radius,0,Math.PI*2),s.fillStyle=`rgba(${f.color}, ${v.toFixed(3)})`,s.fill();else{let S=Math.max(2,Math.round(f.radius*1.5));s.fillStyle=`rgba(${f.color}, ${v.toFixed(3)})`,s.fillRect(Math.round(f.x),Math.round(f.y),S,S)}}c=e.win.requestAnimationFrame(C)};return c=e.win.requestAnimationFrame(C),()=>{b=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}function At(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-sum-sunny sns-still":"sns-sum-sunny",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-sum-sunny-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}function Qn(e,t,r,a){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,a/2)),o=k(N(s.borderTopLeftRadius,0),0,n),p=k(N(s.borderTopRightRadius,0),0,n);return[o,p]}function Kn(e,t,r,a){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-a&&a>0){let s=e-(t-a);return a-Math.sqrt(Math.max(0,a*a-s*s))}return 0}function Zn(e,t,r,a,s){let o=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),h=o<=p+16,c=Math.min(h?p*.28:Math.max(r,a)*.72,10),w=h?o*.12:r>2?Math.max(0,r*.16):0,b=h?o*.12:a>2?Math.max(0,a*.16):0,y=Math.floor(w/2)*2,l=Math.ceil((o-b)/2)*2,C=Math.max(8,l-y),m=Math.max(4,Math.floor(C/2)),u=h||p<=48?4:5,d=h?.5:Math.max(1.5,Math.round(C/72)+.5),g=h?0:s()*Math.PI*2,f=s()*Math.PI*2,x=[];for(let M=0;M<m;M++){let R=(M+.5)/m,F=Math.pow(Math.sin(R*Math.PI),.4);if(h)x.push(k(Math.round(F*u),1,u));else{let P=.5+.5*Math.sin(R*Math.PI*2*d+g),I=.5+.5*Math.sin(R*Math.PI*2*(d*1.5)+f),z=Math.pow(P,.85)*.65+I*.35,G=Math.round((.28+z*.72)*u*(.45+.55*F));x.push(k(G,1,u))}}let v=[...x];for(let M=1;M<m;M++)v[M]>v[M-1]+1&&(v[M]=v[M-1]+1);for(let M=m-2;M>=0;M--)v[M]>v[M+1]+1&&(v[M]=v[M+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let S=[],E=0,$=2;for(let M=0;M<m;M++){let R=y+M*2,F=R+2/2,P=Kn(k(F,0,o),o,r,a),I=Math.min(P,c),z=Math.round(I/2)*2,G=v[M]*2,Y=z-G,D=z+2;Y<E&&(E=Y),D>$&&($=D);let Q=v[M]>=Math.max(2,u-1)||M>0&&v[M]>v[M-1];S.push({x:R,topY:Y,bottomY:D,foam:Q})}let L=Math.ceil(Math.abs(E))+2,T=Math.ceil($+L+2);return{cols:S,px:2,overhangTop:L,viewHeight:T}}function Pt(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-wave-cap sns-still":"sns-sum-wave-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-sum-wave-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),h=i(e.doc,"g");o.appendChild(p),o.appendChild(h),n.appendChild(o),t.appendChild(n);let c=b=>{let y=t,l=b.width||y.offsetWidth||0,C=b.height||y.offsetHeight||0;if(l<20||C<14)return;let[m,u]=Qn(e.win,t,l,C),d=e.createRng(`wave-cap:${a}`),{cols:g,px:f,overhangTop:x,viewHeight:v}=Zn(l,C,m,u,d);for(o.setAttribute("viewBox",`0 ${-x} ${l} ${v}`),o.style.left="0px",o.style.top=`${-x}px`,o.style.width=`${l}px`,o.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;h.firstChild;)h.removeChild(h.firstChild);for(let S of g){let E=S.bottomY-S.topY;p.appendChild(i(e.doc,"rect",{x:S.x,y:S.topY,width:f,height:E,fill:"#0ea5e9"})),p.appendChild(i(e.doc,"rect",{x:S.x,y:S.bottomY-f,width:f,height:f,fill:"#0284c7"})),E>=f*3&&p.appendChild(i(e.doc,"rect",{x:S.x,y:S.topY+f,width:f,height:f,fill:S.foam?"#2dd4bf":"#38bdf8"})),h.appendChild(i(e.doc,"rect",{x:S.x,y:S.topY,width:f,height:f,fill:S.foam?"#ffffff":"#7dd3fc"}))}if(!e.reducedMotion&&l>=110){let S=Math.min(3,Math.max(1,Math.floor(l/200)));for(let E=0;E<S;E++){let $=g[Math.floor((.18+d()*.64)*g.length)];if(!$)continue;let L=i(e.doc,"rect",{class:"sns-sum-drop",x:$.x,y:$.bottomY,width:2,height:2,fill:E%2===0?"#7dd3fc":"#e0f2fe"});L.style.setProperty("--sns-dur",`${(2.8+d()*2).toFixed(2)}s`),L.style.setProperty("--sns-delay",`${(-d()*3.8).toFixed(2)}s`),h.appendChild(L)}}},w=e.observeResize(t,c);return()=>{w(),n.remove(),s()}}var Tt=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function jn(e){return e.length!==Tt.length?!1:e.every((t,r)=>t.trim().toLowerCase()===Tt[r])}var X={name:"summer",mount(e,t){let r=[];r.push(e.injectStyles(St));let a=A(e.resolveTargets(t.targets.waveCap??t.targets["wave-cap"]??t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("wave-cap"),e.getDataAttributeTargets("snow-cap")),s=A(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=A(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),o=A(e.resolveTargets(t.targets.bunting??t.targets.icicles),e.getDataAttributeTargets("bunting"),e.getDataAttributeTargets("icicles")),p=A(e.resolveTargets(t.targets.sunGlow??t.targets["sun-glow"]??t.targets.frost),e.getDataAttributeTargets("sun-glow"),e.getDataAttributeTargets("frost")),h=A(e.resolveTargets(t.targets.sunny??t.targets.frozen),e.getDataAttributeTargets("sunny"),e.getDataAttributeTargets("frozen")),c=A(e.resolveTargets(t.targets.sunHat??t.targets["sun-hat"]??t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("sun-hat"),e.getDataAttributeTargets("santa-hat")),w=A(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),b=A(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),y=jn(t.lightColors)?ge:t.lightColors;return a.forEach((l,C)=>{r.push(Pt(e,l,t.zIndex,C))}),s.forEach((l,C)=>{r.push(wt(e,l,y,t.zIndex,C))}),n.forEach((l,C)=>{r.push(xt(e,l,t.zIndex,C))}),o.forEach((l,C)=>{r.push(mt(e,l,t.zIndex,C))}),p.forEach(l=>{r.push(Et(e,l,t.zIndex))}),h.forEach(l=>{r.push(At(e,l,t.zIndex))}),c.forEach(l=>{r.push(kt(e,l,t.zIndex))}),w.forEach((l,C)=>{r.push(Mt(e,l,t.zIndex,C))}),b.forEach(l=>{r.push(bt(e,l,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.sunMotes)&&r.push(Lt(e,t.zIndex)),()=>{for(let l=r.length-1;l>=0;l--)r[l]();r.length=0}}};function Z(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function Rt(e,t,r){let a=i(e,"svg",{class:`sns-edge-bough sns-edge-${t}${r?" sns-still":""}`,viewBox:"0 0 96 76",width:"96",height:"76",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),s=i(e,"g",t==="right"?{transform:"translate(96 0) scale(-1 1)"}:{}),n=i(e,"g",{class:"sns-sway"});return Z(e,n,[[0,0,12,6,"#5c3a21"],[10,4,14,4,"#5c3a21"],[22,6,14,4,"#6b4423"],[34,8,12,4,"#6b4423"],[44,10,10,4,"#78350f"],[12,8,4,12,"#5c3a21"],[14,18,4,10,"#6b4423"]]),Z(e,n,[[0,6,26,8,"#14532d"],[2,12,22,6,"#166534"],[6,16,14,6,"#15803d"],[20,4,24,10,"#14532d"],[22,10,26,8,"#166534"],[26,16,20,6,"#15803d"],[30,20,12,4,"#22c55e"],[42,6,20,8,"#14532d"],[46,12,22,6,"#166534"],[54,16,18,4,"#15803d"],[64,18,12,4,"#22c55e"],[72,20,6,2,"#22c55e"],[4,20,18,12,"#14532d"],[6,26,16,10,"#166534"],[8,34,12,8,"#15803d"],[10,40,8,6,"#22c55e"],[12,44,4,4,"#22c55e"]]),Z(e,n,[[0,0,24,4,"#ffffff"],[2,4,18,2,"#dbeafe"],[24,2,22,4,"#ffffff"],[26,6,16,2,"#dbeafe"],[44,6,18,4,"#ffffff"],[48,10,12,2,"#dbeafe"],[62,12,10,4,"#ffffff"],[6,22,10,4,"#ffffff"],[8,26,6,2,"#dbeafe"]]),Z(e,n,[[18,12,6,6,"#dc2626"],[18,12,2,2,"#fca5a5"],[24,16,6,6,"#b91c1c"],[24,16,2,2,"#fca5a5"],[14,18,6,6,"#ef4444"],[14,18,2,2,"#fecaca"],[42,14,6,6,"#dc2626"],[42,14,2,2,"#fca5a5"],[48,18,6,6,"#b91c1c"],[48,18,2,2,"#fca5a5"],[28,24,8,8,"#78350f"],[30,22,4,2,"#92400e"],[30,26,2,2,"#b45309"],[32,28,2,2,"#b45309"]]),Z(e,n,[[54,22,2,8,"#bae6fd"],[54,30,2,4,"#e0f2fe"],[16,48,2,6,"#bae6fd"],[16,54,2,4,"#e0f2fe"]]),s.appendChild(n),a.appendChild(s),a}function zt(e,t,r){let a=t===e.doc.body||t===e.doc.documentElement,s=a?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=a?"sns-edge-nature sns-edge-nature-fixed":"sns-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r),n.appendChild(Rt(e.doc,"left",e.reducedMotion)),n.appendChild(Rt(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),s()}}function Jn(e,t,r,a,s,n){let o=i(e,"g",{transform:`translate(${r} ${a})`,opacity:String(n),stroke:"#e0f2fe","stroke-width":"1.1","stroke-linecap":"round",fill:"none"});for(let p=0;p<6;p++){let h=p*60,c=i(e,"g",{transform:`rotate(${h})`});c.appendChild(i(e,"line",{x1:"0",y1:"0",x2:"0",y2:String(-s)}));let w=-s*.58,b=s*.28;c.appendChild(i(e,"path",{d:`M ${(-b*.72).toFixed(1)} ${(w-b*.62).toFixed(1)} L 0 ${w.toFixed(1)} L ${(b*.72).toFixed(1)} ${(w-b*.62).toFixed(1)}`})),o.appendChild(c)}t.appendChild(o)}function It(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-frost",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=(o,p,h,c,w)=>{let b=i(e.doc,"svg",{class:`sns-frost-corner sns-frost-${o}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true"});return Jn(e.doc,b,p,h,c,w),b};return s.appendChild(n("tr",24,12,7.5,.55)),s.appendChild(n("bl",12,24,6.5,.45)),s.appendChild(n("br",24,24,8.5,.5)),t.appendChild(s),()=>{s.remove(),a()}}function Dt(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className=e.reducedMotion?"sns-frozen sns-still":"sns-frozen",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r);let n=e.doc.createElement("span");return n.className="sns-frozen-sheen",s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}function es(e,t){let r=Math.max(40,e),a=Math.min(14,r*.06),s=Math.max(24,r-a*2),n=k(Math.round(s/18),3,42),o=s/n,p=[],h=14;for(let c=0;c<n;c++){let w=t()>.62;if(t()<.14)continue;let y=k(o*(.45+t()*.4),5,13),l=w?16+t()*16:7+t()*10;h=Math.max(h,l),p.push({x:a+c*o+o*(.2+t()*.6),width:y,length:l})}return{width:r,height:Math.ceil(h+6),spikes:p}}function Ft(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-icicles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-icicles-svg",focusable:"false","aria-hidden":"true"}),p=i(e.doc,"defs"),h=`sns-icicle-grad-${a}`,c=i(e.doc,"linearGradient",{id:h,x1:"0%",y1:"0%",x2:"0%",y2:"100%"});c.appendChild(i(e.doc,"stop",{offset:"0%","stop-color":"#ffffff","stop-opacity":"0.95"})),c.appendChild(i(e.doc,"stop",{offset:"45%","stop-color":"#bae6fd","stop-opacity":"0.86"})),c.appendChild(i(e.doc,"stop",{offset:"100%","stop-color":"#e0f2fe","stop-opacity":"0.7"})),p.appendChild(c),o.appendChild(p);let w=i(e.doc,"path",{fill:"rgba(240, 249, 255, 0.9)"}),b=i(e.doc,"g");o.appendChild(b),o.appendChild(w),n.appendChild(o),t.appendChild(n);let y=C=>{let m=C.width||t.offsetWidth||0;if(m<40)return;let u=e.createRng(`icicles:${a}`),d=es(m,u);o.setAttribute("viewBox",`0 0 ${d.width} ${d.height}`),o.style.height=`${d.height}px`;let g=Math.min(14,d.width*.06);for(w.setAttribute("d",`M ${g.toFixed(1)} 0 L ${(d.width-g).toFixed(1)} 0 L ${(d.width-g-4).toFixed(1)} 2.5 L ${(g+4).toFixed(1)} 2.5 Z`);b.firstChild;)b.removeChild(b.firstChild);for(let f of d.spikes){let x=f.width/2,v=i(e.doc,"g");v.appendChild(i(e.doc,"path",{d:`M ${(f.x-x).toFixed(1)} 0 Q ${(f.x-x*.35).toFixed(1)} ${(f.length*.52).toFixed(1)}, ${f.x.toFixed(1)} ${f.length.toFixed(1)} Q ${(f.x+x*.35).toFixed(1)} ${(f.length*.52).toFixed(1)}, ${(f.x+x).toFixed(1)} 0 Z`,fill:`url(#${h})`})),v.appendChild(i(e.doc,"path",{d:`M ${(f.x-x*.32).toFixed(1)} 1.5 L ${(f.x-.3).toFixed(1)} ${(f.length*.72).toFixed(1)}`,stroke:"rgba(255, 255, 255, 0.9)","stroke-width":"0.9","stroke-linecap":"round"})),b.appendChild(v)}},l=e.observeResize(t,y);return()=>{l(),n.remove(),s()}}var ts="#1e293b";function ns(e,t=.52){let r=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!r)return ts;let a=parseInt(r[1],16),s=Math.max(0,Math.round((a>>16&255)*t)),n=Math.max(0,Math.round((a>>8&255)*t)),o=Math.max(0,Math.round((a&255)*t));return`#${s.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function ss(e,t,r){let s=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(s*.04)),o=Math.max(40,s-n*2),p=Math.max(1,Math.round(o/120)),h=o/p,c=4,w=[],b=[];for(let u=n;u<s-n;u+=2){let d=(u-n)%h/h,g=Math.sin(d*Math.PI)*c,f=Math.round(g/2)*2;w.push({x:u,y:f}),b.push(`${u===n?"M":"L"} ${u} ${f}`)}let y=k(s<360?34:38,30,44),l=Math.max(3,Math.floor(o/y)),C=o/l,m=[];for(let u=0;u<l;u++){let d=Math.round((n+C*(u+.5))/2)*2,g=(d-n)%h/h,f=Math.round(Math.sin(g*Math.PI)*c/2)*2,x=t[u%t.length];m.push({x:d,y:f,color:x,outline:ns(x,.52),angle:0,duration:1.6+r()*1.4,delay:-(r()*3)})}return{width:s,height:24,wirePath:b.join(" "),wirePixels:w,bulbs:m}}function Yt(e,t,r,a,s){let n=e.ensurePositioned(t),o=e.doc.createElement("div");o.className=e.reducedMotion?"sns-lights sns-still":"sns-lights",o.setAttribute("aria-hidden","true"),o.style.zIndex=String(a);let p=i(e.doc,"svg",{class:"sns-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),h=i(e.doc,"g"),c=i(e.doc,"g");p.appendChild(h),p.appendChild(c),o.appendChild(p),t.appendChild(o);let w=y=>{let l=t,C=y.width||l.offsetWidth||0;if(C<48)return;let m=e.createRng(`lights:${s}`),u=ss(C,r,m);for(p.setAttribute("viewBox",`0 0 ${u.width} ${u.height}`),p.style.width=`${u.width}px`,p.style.height=`${u.height}px`;h.firstChild;)h.removeChild(h.firstChild);for(;c.firstChild;)c.removeChild(c.firstChild);for(let d of u.wirePixels)h.appendChild(i(e.doc,"rect",{x:d.x,y:d.y,width:2,height:2,fill:"#14532d"}));for(let d of u.bulbs){let g=i(e.doc,"g",{class:"sns-bulb-group",transform:`translate(${d.x} ${d.y})`});g.style.setProperty("--sns-dur",`${d.duration.toFixed(2)}s`),g.style.setProperty("--sns-delay",`${d.delay.toFixed(2)}s`),g.appendChild(i(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#1f2937"}));let f=i(e.doc,"rect",{class:"sns-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:d.color,opacity:"0.28"});g.appendChild(f),g.appendChild(i(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:d.outline})),g.appendChild(i(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:d.outline}));let x=i(e.doc,"g",{class:"sns-bulb"});x.appendChild(i(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:d.color})),x.appendChild(i(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:d.color})),x.appendChild(i(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.82)"})),g.appendChild(x),c.appendChild(g)}},b=e.observeResize(t,w);return()=>{b(),o.remove(),n()}}function Gt(e,t,r){let a=e.ensurePositioned(t),s=e.doc.createElement("div");s.className="sns-santa-hat",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(r+1);let n=i(e.doc,"svg",{class:"sns-santa-hat-svg",viewBox:"0 0 40 34",width:"28",height:"24",focusable:"false","aria-hidden":"true"});return n.appendChild(i(e.doc,"path",{d:"M 5 22 C 7 10, 17 4, 27 7 C 31 8.2, 33 11, 33.5 14 L 28 15 C 26 11, 22 12, 23 22 Z",fill:"#dc2626"})),n.appendChild(i(e.doc,"path",{d:"M 10 18 C 12 11, 18 8, 24 9.5",fill:"none",stroke:"rgba(255, 255, 255, 0.28)","stroke-width":"2.2","stroke-linecap":"round"})),n.appendChild(i(e.doc,"path",{d:"M 23 22 C 23 15, 25 12, 29 14 L 25 22 Z",fill:"#b91c1c"})),n.appendChild(i(e.doc,"rect",{x:"2",y:"19",width:"24",height:"7.5",rx:"3.75",fill:"#ffffff"})),n.appendChild(i(e.doc,"rect",{x:"3",y:"23.5",width:"22",height:"3",rx:"1.5",fill:"#e2e8f0"})),n.appendChild(i(e.doc,"circle",{cx:"33",cy:"15.5",r:"4.6",fill:"#ffffff"})),n.appendChild(i(e.doc,"circle",{cx:"33.5",cy:"16.8",r:"3",fill:"#e2e8f0",opacity:"0.55"})),s.appendChild(n),t.appendChild(s),()=>{s.remove(),a()}}var Ot=[{box:"#dc2626",ribbon:"#fde047",shade:"#991b1b"},{box:"#2563eb",ribbon:"#f8fafc",shade:"#1e40af"},{box:"#16a34a",ribbon:"#fef08a",shade:"#166534"},{box:"#9333ea",ribbon:"#fde68a",shade:"#6b21a8"}];function rs(e,t){let r=Math.max(320,Math.round(e)),a=20,s=88,n=s-a,o=8,p=Math.ceil(r/o)+1,h=[],c=2;for(let C=0;C<p;C++){let m=t();m<.25?c=Math.max(0,c-1):m>.72&&(c=Math.min(5,c+1)),h.push({x:C*o,w:o,h:c*2})}let w=k(Math.floor(r/76),5,22),b=r/w,y=[],l=!1;for(let C=0;C<w;C++){let m=b*C+b*(.24+t()*.52),d=Math.abs(m/r-.5)*2>.76,g;if(!l&&C===Math.floor(w*.5))g="snowman",l=!0;else{let x=t();x<.3?g="tree":x<.46?g="sapling":x<.64?g="gift":x<.84?g="bush":g="rock"}let f=g==="tree"?.92+t()*.28:g==="sapling"?.88+t()*.22:g==="snowman"?.95+t()*.12:.9+t()*.24;y.push({kind:g,x:Math.round(m),scale:Number(f.toFixed(2)),variant:Math.floor(t()*4),far:d})}return{width:r,height:s,groundY:n,groundSteps:h,props:y}}function B(e,t,r){for(let[a,s,n,o,p]of r)t.appendChild(i(e,"rect",{x:a,y:s,width:n,height:o,fill:p}))}function os(e,t,r,a,s,n){let o=i(e,"g",{class:n?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`}),p=s%2===0?"#0f3d22":"#0e4a28",h=s%2===0?"#14532d":"#155e33",c=s%2===0?"#166534":"#15803d",w=s%2===0?"#22c55e":"#34d399",b="#ffffff",y="#bfdbfe";if(B(e,o,[[-14,-2,28,2,"rgba(15, 23, 42, 0.14)"],[-4,-10,8,10,"#5c3a21"],[-2,-10,2,10,"#7c4f2c"],[2,-8,2,8,"#3e2614"],[-18,-14,36,4,p],[-16,-18,32,4,h],[-14,-22,28,4,c],[-18,-16,4,2,h],[14,-16,4,2,h],[-12,-22,6,2,w],[8,-20,6,2,w],[-16,-18,10,2,b],[6,-18,10,2,b],[-14,-16,6,2,y],[8,-16,6,2,y],[-4,-22,8,2,b],[-14,-26,28,4,p],[-12,-30,24,4,h],[-10,-34,20,4,c],[-14,-28,4,2,c],[10,-28,4,2,c],[-8,-32,4,2,w],[6,-32,4,2,w],[-12,-30,8,2,b],[4,-30,8,2,b],[-10,-28,6,2,y],[4,-28,6,2,y],[-10,-38,20,4,p],[-8,-42,16,4,h],[-6,-46,12,4,c],[-4,-44,4,2,w],[-8,-42,6,2,b],[2,-42,6,2,b],[-6,-40,4,2,y],[2,-40,4,2,y],[-6,-50,12,4,h],[-4,-54,8,4,c],[-2,-56,4,2,b],[-1,-58,2,2,c],...s!==2?[[-8,-15,2,2,"#ef4444"],[6,-15,2,2,"#fde047"],[-4,-27,2,2,"#38bdf8"],[4,-27,2,2,"#ef4444"],[-2,-39,2,2,"#fde047"],[2,-47,2,2,"#fb7185"]]:[]]),s!==2){let l=i(e,"g",{class:"sns-star-twinkle"});B(e,l,[[-2,-62,4,4,"#facc15"],[-4,-60,8,2,"#fde047"],[-1,-64,2,8,"#fef08a"]]),o.appendChild(l)}else B(e,o,[[-2,-58,4,2,b],[-4,-54,4,2,b]]);return o}function as(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return B(e,n,[[-8,-2,16,2,"rgba(15, 23, 42, 0.12)"],[-2,-6,4,6,"#5c3a21"],[-10,-10,20,4,"#0f3d22"],[-8,-14,16,4,"#14532d"],[-6,-18,12,4,"#166534"],[-4,-22,8,4,"#15803d"],[-2,-26,4,4,"#22c55e"],[-8,-14,6,2,"#ffffff"],[2,-14,6,2,"#ffffff"],[-6,-18,5,2,"#dbeafe"],[-2,-26,4,2,"#ffffff"]]),n}function is(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return B(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.14)"],[-9,-12,18,10,"#f1f5f9"],[-7,-14,14,2,"#e2e8f0"],[-7,-2,14,2,"#cbd5e1"],[-1,-10,2,2,"#0f172a"],[-1,-6,2,2,"#0f172a"],[-14,-20,6,2,"#78350f"],[-16,-22,2,2,"#78350f"],[8,-20,6,2,"#78350f"],[14,-22,2,2,"#78350f"],[-7,-24,14,10,"#f8fafc"],[-5,-26,10,2,"#e2e8f0"],[-6,-26,12,3,"#dc2626"],[2,-23,3,6,"#b91c1c"],[-5,-36,10,10,"#ffffff"],[-3,-32,2,2,"#0f172a"],[2,-32,2,2,"#0f172a"],[0,-29,5,2,"#f97316"],[-7,-38,14,2,"#1e293b"],[-5,-45,10,7,"#0f172a"],[-5,-40,10,2,"#dc2626"]]),n}function ls(e,t,r,a,s,n){let o=i(e,"g",{class:n?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`}),p=Ot[s%Ot.length];return B(e,o,[[-8,-2,16,2,"rgba(15, 23, 42, 0.14)"],[-7,-12,14,12,p.box],[-8,-14,16,4,p.box],[4,-10,3,10,p.shade],[-1.5,-14,3,14,p.ribbon],[-7,-7,14,2.5,p.ribbon],[-5,-17,4,3,p.ribbon],[1,-17,4,3,p.ribbon],[-1.5,-16,3,2,p.ribbon]]),o}function ds(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return B(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.12)"],[-11,-6,22,6,"#14532d"],[-9,-10,18,4,"#166534"],[-6,-12,12,2,"#15803d"],[-9,-10,8,2,"#ffffff"],[0,-12,6,2,"#ffffff"],[-4,-8,6,2,"#dbeafe"],[-4,-4,2,2,"#ef4444"],[4,-5,2,2,"#ef4444"],[6,-3,2,2,"#dc2626"]]),n}function us(e,t,r,a,s){let n=i(e,"g",{class:s?"sns-scene-far":"",transform:`translate(${t} ${r}) scale(${a})`});return B(e,n,[[-8,-6,16,6,"#475569"],[-6,-8,12,2,"#64748b"],[-4,-10,8,2,"#94a3b8"],[-6,-8,8,2,"#ffffff"],[-4,-10,6,2,"#ffffff"],[2,-6,4,2,"#cbd5e1"]]),n}function Nt(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-scene sns-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||800;if(b<80)return;let y=e.createRng(`scene:${a}`),l=rs(b,y);for(o.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),o.style.height=`${l.height}px`;o.firstChild;)o.removeChild(o.firstChild);let C=i(e.doc,"g");for(let u of l.props)u.kind==="tree"?C.appendChild(os(e.doc,u.x,l.groundY+2,u.scale,u.variant,u.far)):u.kind==="sapling"?C.appendChild(as(e.doc,u.x,l.groundY+2,u.scale,u.far)):u.kind==="snowman"?C.appendChild(is(e.doc,u.x,l.groundY+2,u.scale,u.far)):u.kind==="gift"?C.appendChild(ls(e.doc,u.x,l.groundY+2,u.scale,u.variant,u.far)):u.kind==="rock"?C.appendChild(us(e.doc,u.x,l.groundY+2,u.scale,u.far)):C.appendChild(ds(e.doc,u.x,l.groundY+2,u.scale,u.far));o.appendChild(C);let m=i(e.doc,"g");m.appendChild(i(e.doc,"rect",{x:0,y:l.groundY,width:l.width,height:l.height-l.groundY,fill:"#f1f5f9"}));for(let u of l.groundSteps)u.h>0&&(m.appendChild(i(e.doc,"rect",{x:u.x,y:l.groundY-u.h,width:u.w,height:u.h+2,fill:"#ffffff"})),m.appendChild(i(e.doc,"rect",{x:u.x,y:l.groundY-u.h+2,width:u.w,height:2,fill:"#e2e8f0"})));m.appendChild(i(e.doc,"rect",{x:0,y:l.height-4,width:l.width,height:4,fill:"#bfdbfe"})),o.appendChild(m)},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}function ps(e,t,r,a){let s=e.getComputedStyle(t),n=Math.max(0,Math.min(r/2,a/2)),o=k(N(s.borderTopLeftRadius,0),0,n),p=k(N(s.borderTopRightRadius,0),0,n);return[o,p]}function hs(e,t,r,a){if(e<r&&r>0){let s=r-e;return r-Math.sqrt(Math.max(0,r*r-s*s))}if(e>t-a&&a>0){let s=e-(t-a);return a-Math.sqrt(Math.max(0,a*a-s*s))}return 0}function fs(e,t,r,a,s){let o=Math.max(20,Math.round(e)),p=Math.max(16,Math.round(t)),h=o<=p+16,c=Math.min(h?p*.28:Math.max(r,a)*.72,10),w=h?o*.12:r>2?Math.max(0,r*.16):0,b=h?o*.12:a>2?Math.max(0,a*.16):0,y=Math.floor(w/2)*2,l=Math.ceil((o-b)/2)*2,C=Math.max(8,l-y),m=Math.max(4,Math.floor(C/2)),u=h||p<=48?4:5,d=h?.5:Math.max(1.5,Math.round(C/88)+.5),g=h?0:s()*Math.PI*2,f=s()*Math.PI*2,x=[];for(let M=0;M<m;M++){let R=(M+.5)/m,F=Math.pow(Math.sin(R*Math.PI),.42);if(h)x.push(k(Math.round(F*u),1,u));else{let P=.5+.5*Math.sin(R*Math.PI*2*d+g),I=.5+.5*Math.sin(R*Math.PI*2*(d*.5)+f),z=.35+.45*P+.2*I,G=Math.round(z*u*(.45+.55*F));x.push(k(G,1,u))}}let v=[...x];for(let M=1;M<m;M++)v[M]>v[M-1]+1&&(v[M]=v[M-1]+1);for(let M=m-2;M>=0;M--)v[M]>v[M+1]+1&&(v[M]=v[M+1]+1);m>=4&&(v[0]=Math.min(v[0],1),v[m-1]=Math.min(v[m-1],1));let S=[],E=0,$=2;for(let M=0;M<m;M++){let R=y+M*2,F=R+2/2,P=hs(k(F,0,o),o,r,a),I=Math.min(P,c),z=Math.round(I/2)*2,G=v[M]*2,Y=z-G,D=z+2;Y<E&&(E=Y),D>$&&($=D),S.push({x:R,topY:Y,bottomY:D})}let L=Math.ceil(Math.abs(E))+2,T=Math.ceil($+L+2);return{cols:S,px:2,overhangTop:L,viewHeight:T}}function Ht(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-snow-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(r);let o=i(e.doc,"svg",{class:"sns-snow-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),p=i(e.doc,"g"),h=i(e.doc,"g");o.appendChild(p),o.appendChild(h),n.appendChild(o),t.appendChild(n);let c=b=>{let y=t,l=b.width||y.offsetWidth||0,C=b.height||y.offsetHeight||0;if(l<20||C<14)return;let[m,u]=ps(e.win,t,l,C),d=e.createRng(`snow-cap:${a}`),{cols:g,px:f,overhangTop:x,viewHeight:v}=fs(l,C,m,u,d);for(o.setAttribute("viewBox",`0 ${-x} ${l} ${v}`),o.style.left="0px",o.style.top=`${-x}px`,o.style.width=`${l}px`,o.style.height=`${v}px`;p.firstChild;)p.removeChild(p.firstChild);for(;h.firstChild;)h.removeChild(h.firstChild);for(let S of g)p.appendChild(i(e.doc,"rect",{x:S.x,y:S.topY,width:f,height:S.bottomY-S.topY,fill:"#ffffff"})),h.appendChild(i(e.doc,"rect",{x:S.x,y:S.bottomY-f,width:f,height:f,fill:"#c8ddf7"}));if(!e.reducedMotion&&l>=110){let S=Math.min(2,Math.max(1,Math.floor(l/220)));for(let E=0;E<S;E++){let $=g[Math.floor((.2+d()*.6)*g.length)];if(!$)continue;let L=i(e.doc,"rect",{class:"sns-snow-drop",x:$.x,y:$.bottomY,width:2,height:2,fill:"#ffffff"});L.style.setProperty("--sns-dur",`${(3+d()*2.2).toFixed(2)}s`),L.style.setProperty("--sns-delay",`${(-d()*4).toFixed(2)}s`),h.appendChild(L)}}},w=e.observeResize(t,c);return()=>{w(),n.remove(),s()}}function cs(e,t){let r=t.documentElement.getAttribute("data-theme");if(r==="light")return!0;if(r==="dark")return!1;try{let a=e.getComputedStyle(t.body).backgroundColor,s=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(a);return s?.299*Number(s[1])+.587*Number(s[2])+.114*Number(s[3])>180:!1}catch{return!1}}function Bt(e,t){if(e.reducedMotion)return()=>{};let r=e.doc.createElement("div");r.className="sns-snowfall",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(50,t+20));let a=e.doc.createElement("canvas");a.className="sns-snowfall-canvas",a.setAttribute("aria-hidden","true"),r.appendChild(a),e.doc.body.appendChild(r);let s=a.getContext("2d");if(!s)return r.remove(),()=>{};let n=e.createRng("snowfall"),o=0,p=0,h=[],c=0,w=0,b=!1,y=m=>{let u=n(),d=u<.42?0:u<.8?1:2,g=d===0?1.5:d===1?2.4:3.6,f=d===0?28+n()*20:d===1?46+n()*28:68+n()*34,x=d===0?.5+n()*.25:d===1?.72+n()*.22:.88+n()*.12,v=n()<.65?"round":"pixel";return{x:n()*o,y:m?-10-n()*24:n()*p,depth:d,radius:g,speedY:f,drift:12+d*6+n()*14,phase:n()*Math.PI*2,alpha:x,shape:v}},l=()=>{let m=Math.min(e.win.devicePixelRatio||1,2);o=e.win.innerWidth||1024,p=e.win.innerHeight||768,a.width=Math.round(o*m),a.height=Math.round(p*m),s.setTransform(m,0,0,m,0,0);let u=Math.max(55,Math.min(150,Math.round(o*p/1e4)));if(h.length<u)for(;h.length<u;)h.push(y(!1));else h.length>u&&(h=h.slice(0,u))};l(),e.win.addEventListener("resize",l,{passive:!0});let C=m=>{if(b)return;w===0&&(w=m);let u=Math.min(.05,(m-w)/1e3);w=m;let d=Math.sin(m*32e-5)*16+Math.sin(m*78e-5)*6,g=cs(e.win,e.doc);s.clearRect(0,0,o,p);for(let f=0;f<h.length;f++){let x=h[f];if(x.y+=x.speedY*u,x.phase+=u*(.9+x.depth*.25),x.x+=(Math.sin(x.phase)*x.drift+d*(.35+x.depth*.35))*u,x.y>p+12){h[f]=y(!0);continue}x.x<-12?x.x=o+12:x.x>o+12&&(x.x=-12);let v=g?`rgba(186, 220, 250, ${Math.min(1,x.alpha+.1).toFixed(2)})`:`rgba(255, 255, 255, ${x.alpha.toFixed(2)})`;if(x.shape==="round")s.beginPath(),s.arc(x.x,x.y,x.radius,0,Math.PI*2),s.fillStyle=v,s.fill();else{let S=Math.max(2,Math.round(x.radius*1.4));s.fillStyle=v,s.fillRect(Math.round(x.x),Math.round(x.y),S,S)}}c=e.win.requestAnimationFrame(C)};return c=e.win.requestAnimationFrame(C),()=>{b=!0,e.win.cancelAnimationFrame(c),e.win.removeEventListener("resize",l),r.remove()}}function _t(e,t,r,a){let s=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sparkles sns-still":"sns-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,r));let o=i(e.doc,"svg",{class:"sns-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(o),t.appendChild(n);let p=c=>{let w=t,b=c.width||w.offsetWidth||0,y=c.height||w.offsetHeight||0;if(b<40||y<24)return;let l=e.createRng(`sparkles:${a}`),C=k(Math.round(b*y/22e3),4,12);for(o.setAttribute("viewBox",`0 0 ${b} ${y}`);o.firstChild;)o.removeChild(o.firstChild);for(let m=0;m<C;m++){let u=l(),d,g;u<.35?(d=18+l()*(b-36),g=10+l()*Math.min(48,y*.25)):u<.68?(d=14+l()*Math.min(90,b*.16),g=18+l()*(y-36)):(d=b-14-l()*Math.min(90,b*.16),g=18+l()*(y-36));let f=3+l()*3.8,x=2.6+l()*2.6,v=-(l()*4.5),S=l()>.4?"#bae6fd":"#ffffff",E=i(e.doc,"path",{class:"sns-sparkle",d:`M 0 ${-f} Q 0 0 ${f} 0 Q 0 0 0 ${f} Q 0 0 ${-f} 0 Q 0 0 0 ${-f} Z`,fill:S,transform:`translate(${d.toFixed(1)} ${g.toFixed(1)})`});E.style.setProperty("--sns-dur",`${x.toFixed(2)}s`),E.style.setProperty("--sns-delay",`${v.toFixed(2)}s`),o.appendChild(E)}},h=e.observeResize(t,p);return()=>{h(),n.remove(),s()}}var Wt=`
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
`.trim();var q={name:"winter",mount(e,t){let r=[];r.push(e.injectStyles(Wt));let a=A(e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("snow-cap")),s=A(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=A(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),o=A(e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("icicles")),p=A(e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("frost")),h=A(e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("frozen")),c=A(e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("santa-hat")),w=A(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),b=A(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return a.forEach((y,l)=>{r.push(Ht(e,y,t.zIndex,l))}),s.forEach((y,l)=>{r.push(Yt(e,y,t.lightColors,t.zIndex,l))}),n.forEach((y,l)=>{r.push(Nt(e,y,t.zIndex,l))}),o.forEach((y,l)=>{r.push(Ft(e,y,t.zIndex,l))}),p.forEach(y=>{r.push(It(e,y,t.zIndex))}),h.forEach(y=>{r.push(Dt(e,y,t.zIndex))}),c.forEach(y=>{r.push(Gt(e,y,t.zIndex))}),w.forEach((y,l)=>{r.push(_t(e,y,t.zIndex,l))}),b.forEach(y=>{r.push(zt(e,y,t.zIndex+1))}),t.snowfall&&r.push(Bt(e,t.zIndex)),()=>{for(let y=r.length-1;y>=0;y--)r[y]();r.length=0}}};O(q);O(U);O(X);O(W);O(q);O(U);O(X);O(W);return Kt(ms);})();
if (typeof window !== "undefined") { window.seasons = window.SeasonsGlobal.seasons; window.registerSeason = window.SeasonsGlobal.registerSeason; }
//# sourceMappingURL=seasons.global.js.map