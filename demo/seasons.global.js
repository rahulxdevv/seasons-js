"use strict";var SeasonsGlobal=(()=>{var De=Object.defineProperty;var Ss=Object.getOwnPropertyDescriptor;var ks=Object.getOwnPropertyNames;var Es=Object.prototype.hasOwnProperty;var $s=(e,t)=>{for(var s in t)De(e,s,{get:t[s],enumerable:!0})},As=(e,t,s,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ks(t))!Es.call(e,r)&&r!==s&&De(e,r,{get:()=>t[r],enumerable:!(i=Ss(t,r))||i.enumerable});return e};var Ls=e=>As(De({},"__esModule",{value:!0}),e);var ja={};$s(ja,{autumnSeason:()=>K,christmasSeason:()=>J,diwaliSeason:()=>ge,drySeason:()=>ce,effectsBySeason:()=>le,halloweenSeason:()=>ee,lunarNewYearSeason:()=>be,newYearSeason:()=>fe,preWinterSeason:()=>me,rainySeason:()=>te,registerSeason:()=>ze,seasons:()=>et,springSeason:()=>se,summerSeason:()=>re,winterSeason:()=>ae});var le={winter:["aurora","arcticFox","floatingIce"],spring:["butterflies","wisteria","rabbits"],summer:["kites","sailboats","oceanWaves"],autumn:["migratingBirds","squirrels","windGusts"],rainy:["lightning","frogs","waterRipples"],halloween:["ghosts","hauntedMansion","spiritFlames"],christmas:["flyingSanta","giftTrain","village"],"new-year":["fireworks","streamers","midnightClock"],dry:["heatShimmer","dustDevils","savanna"],"pre-winter":["morningFog","cranes","goldenFields"],diwali:["diyas","rangoli","marigolds"],"lunar-new-year":["lanterns","lionDance","goldenSparkles"]},ye={"new-year":["#60e7ff","#fc73cf","#ffda71"],dry:["#f59938","#d66c3e","#ffdc83"],"pre-winter":["#9bb989","#ffbd67","#e4f5ff"],diwali:["#ff4094","#ff802b","#ffe36f"],"lunar-new-year":["#ff393e","#cd163d","#ffce46"]};function de(e){if(typeof e=="number"&&Number.isFinite(e))return e>>>0||2654435769;let t=String(e??42),s=2166136261;for(let i=0;i<t.length;i++)s^=t.charCodeAt(i),s=Math.imul(s,16777619);return s>>>0||2654435769}function nt(e){let t=de(e);return()=>{t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function st(e,t){return de(`${de(e)}:${t}`)}var Ps="http://www.w3.org/2000/svg",_=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"],Rs=10,Ts=42;function rt(e={}){let t=Array.isArray(e.lightColors)&&e.lightColors.length>0?e.lightColors.filter(i=>typeof i=="string"&&i.trim().length>0):[..._],s=typeof e.zIndex=="number"&&Number.isFinite(e.zIndex)?Math.round(e.zIndex):Rs;return{season:typeof e.season=="string"&&e.season.trim()?e.season.trim().toLowerCase():"winter",targets:e.targets?{...e.targets}:{},snowfall:!!e.snowfall,lightColors:t.length>0?t:[..._],zIndex:s,seed:de(e.seed??Ts),useDataAttributes:e.useDataAttributes!==!1,root:e.root,raw:e}}function pe(e){return e.trim().replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().replace(/[\s_]+/g,"-")}function zs(e){if(!e)return[];let t=new Set,s=[];for(let i of e.split(/[\s,]+/)){let r=pe(i);r&&!t.has(r)&&(t.add(r),s.push(r))}return s}function at(e,t){if(!t)return[];let s=new Set,i=[],r=n=>{n&&!s.has(n)&&(s.add(n),i.push(n))};if(typeof t=="string"){let n=t.trim();return n?(e.querySelectorAll(n).forEach(r),i):[]}if(typeof Element<"u"&&t instanceof Element)return r(t),i;if(Array.isArray(t)){for(let n of t)if(typeof n=="string"){let a=n.trim();a&&e.querySelectorAll(a).forEach(r)}else r(n);return i}if("length"in t)for(let n=0;n<t.length;n++)r(t[n]);return i}function ot(e,t){let s=pe(t),i=[];return e.querySelectorAll("[data-seasons]").forEach(n=>{zs(n.getAttribute("data-seasons")).includes(s)&&i.push(n)}),i}function R(...e){let t=new Set,s=[];for(let i of e)for(let r of i)t.has(r)||(t.add(r),s.push(r));return s}function h(e,t,s={}){let i=e.createElementNS(Ps,t);for(let[r,n]of Object.entries(s))i.setAttribute(r,String(n));return i}function O(e,t=0){if(!e)return t;let s=parseFloat(e);return Number.isFinite(s)&&s>=0?s:t}function A(e,t,s){return Math.min(s,Math.max(t,e))}function Is(e,t,s,i){let r=e.getComputedStyle(t),n=Math.max(0,Math.min(s/2,i/2)),a=A(O(r.borderTopLeftRadius,0),0,n),d=A(O(r.borderTopRightRadius,0),0,n);return[a,d]}function Ds(e,t,s,i){if(e<s&&s>0){let r=s-e;return s-Math.sqrt(Math.max(0,s*s-r*r))}if(e>t-i&&i>0){let r=e-(t-i);return i-Math.sqrt(Math.max(0,i*i-r*r))}return 0}function Ye(e,t,s,i,r){let a=Math.max(20,Math.round(e)),d=Math.max(16,Math.round(t)),u=a<=d+16,m=Math.min(u?d*.28:Math.max(s,i)*.72,10),C=u?a*.12:s>2?Math.max(0,s*.16):0,x=u?a*.12:i>2?Math.max(0,i*.16):0,b=Math.floor(C/2)*2,o=Math.ceil((a-x)/2)*2,g=Math.max(8,o-b),f=Math.max(4,Math.floor(g/2)),l=u||d<=48?4:5,p=u?.5:Math.max(1.5,Math.round(g/88)+.5),y=u?0:r()*Math.PI*2,c=r()*Math.PI*2,w=[];for(let k=0;k<f;k++){let P=(k+.5)/f,z=Math.pow(Math.sin(P*Math.PI),.42);if(u)w.push(A(Math.round(z*l),1,l));else{let T=.5+.5*Math.sin(P*Math.PI*2*p+y),D=.5+.5*Math.sin(P*Math.PI*2*(p*.5)+c),Y=.35+.45*T+.2*D,F=Math.round(Y*l*(.45+.55*z));w.push(A(F,1,l))}}let M=[...w];for(let k=1;k<f;k++)M[k]>M[k-1]+1&&(M[k]=M[k-1]+1);for(let k=f-2;k>=0;k--)M[k]>M[k+1]+1&&(M[k]=M[k+1]+1);f>=4&&(M[0]=Math.min(M[0],1),M[f-1]=Math.min(M[f-1],1));let v=[],S=0,E=2;for(let k=0;k<f;k++){let P=b+k*2,z=P+2/2,T=Ds(A(z,0,a),a,s,i),D=Math.min(T,m),Y=Math.round(D/2)*2,F=M[k]*2,G=Y-F,N=Y+2;G<S&&(S=G),N>E&&(E=N),v.push({x:P,topY:G,bottomY:N})}let L=Math.ceil(Math.abs(S))+2,$=Math.ceil(E+L+2);return{cols:v,px:2,overhangTop:L,viewHeight:$}}function it(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-snow-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-snow-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g");a.appendChild(d),a.appendChild(u),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0,g=x.height||b.offsetHeight||0;if(o<20||g<14)return;let[f,l]=Is(e.win,t,o,g),p=e.createRng(`snow-cap:${i}`),{cols:y,px:c,overhangTop:w,viewHeight:M}=Ye(o,g,f,l,p);for(a.setAttribute("viewBox",`0 ${-w} ${o} ${M}`),a.style.left="0px",a.style.top=`${-w}px`,a.style.width=`${o}px`,a.style.height=`${M}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let v of y)d.appendChild(h(e.doc,"rect",{x:v.x,y:v.topY,width:c,height:v.bottomY-v.topY,fill:"#ffffff"})),u.appendChild(h(e.doc,"rect",{x:v.x,y:v.bottomY-c,width:c,height:c,fill:"#c8ddf7"}));if(!e.reducedMotion&&o>=110){let v=Math.min(2,Math.max(1,Math.floor(o/220)));for(let S=0;S<v;S++){let E=y[Math.floor((.2+p()*.6)*y.length)];if(!E)continue;let L=h(e.doc,"rect",{class:"sns-snow-drop",x:E.x,y:E.bottomY,width:2,height:2,fill:"#ffffff"});L.style.setProperty("--sns-dur",`${(3+p()*2.2).toFixed(2)}s`),L.style.setProperty("--sns-delay",`${(-p()*4).toFixed(2)}s`),u.appendChild(L)}}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}var lt={winter:["#749dcf","#b1d2f4","#deefff","#ffffff","#93c3ed"],"new-year":["#5764ae","#77cffa","#d3f6ff","#ffca74"],dry:["#ac6134","#e8a453","#ffda8e","#fff0ba"],"pre-winter":["#598781","#98bda4","#d2ece2","#ffffff"],diwali:["#c05349","#ff963e","#ffda75","#ff69a0"],"lunar-new-year":["#a81c38","#e73e46","#ff9875","#ffda6c"]};function Ys(e,t,s){let[i,r=i]=e.split(/\s+/),n=(a,d)=>O(a)*(a.endsWith("%")?d/100:1);return{x:n(i,t),y:n(r,s)}}function we(e,t,s,i,r){e.ensurePositioned(t);let n=h(e.doc,"svg",{class:"sns-snow-cap sns-contour","aria-hidden":"true",focusable:"false","shape-rendering":"crispEdges",preserveAspectRatio:"none"});n.style.cssText="position:absolute;pointer-events:none!important;overflow:visible;user-select:none;z-index:"+r,t.appendChild(n),e.addCleanup(()=>n.remove()),e.observeResize(t,a=>{let d=a.width,u=a.height;if(n.replaceChildren(),d<20||u<14)return;let m=e.win.getComputedStyle(t),[C,x,b,o]=[m.borderTopLeftRadius,m.borderTopRightRadius,m.borderBottomRightRadius,m.borderBottomLeftRadius].map(P=>Ys(P||m.borderRadius||"0",d,u)),g=Math.min(1,d/(C.x+x.x),d/(o.x+b.x),u/(C.y+o.y),u/(x.y+b.y)),f=C.x*g,l=x.x*g,p=e.createRng("contour:"+s+":"+i),{cols:y,px:c}=Ye(d,u,f,l,p),w=lt[s].map(()=>""),M=s==="winter",v=p()*Math.PI*2,S=P=>Math.sin(P/8+v)+.46*Math.sin(P/3.5-v),E=(P,z,T,D)=>{w[P]+="M"+z+" "+T+"h"+c+"v"+D+"h-"+c+"Z"},L=0;for(let P of y){let z=P.x+c/2,T=z<f?C:z>d-l?x:null,D=T===C?z:d-z,Y=0;if(T){let N=1-D/(T.x*g);Y=T.y*g*(1-Math.sqrt(Math.max(0,1-N*N)))}if(Y>Math.min(u*.32,16))continue;let F=Math.round(Y/c)*c,G=P.bottomY-P.topY-c;if(M){let N=Math.min(1,z/14,(d-z)/14),W=S(z),Ie=Math.max(c,G+c*Math.round(N*(1+.7*W))),vs=N===1&&S(z+13)>.86?c:0,oe=F+vs,ie=F-Ie,tt=Ie>=6&&W>.2?4:2;E(0,P.x,oe,c),E(1,P.x,ie,oe-ie+1),E(2,P.x,ie,Math.max(1,oe-ie-tt+1)),E(3,P.x,ie,Math.max(1,Ie-tt)),N===1&&p()<.12&&E(4,P.x,oe-1,1),L=Math.max(L,oe+c);continue}E(0,P.x,F,c),E(1,P.x,F-G,G),E(2,P.x,F-G,1),G>=4&&p()<.13&&E(3,P.x,F-G+1,c),L=Math.max(L,F+c)}let $=M?16:10,k=L+$;n.setAttribute("viewBox","0 -"+$+" "+d+" "+k),n.style.left=-O(m.borderLeftWidth)+"px",n.style.top=-$-O(m.borderTopWidth)+"px",n.style.width=d+"px",n.style.height=k+"px",w.forEach((P,z)=>{P&&n.appendChild(h(e.doc,"path",{d:P,fill:lt[s][z]}))})})}function Fe({w:e,h:t,box:s},i,r){for(let n=-4;n<e;){let a=9+Math.floor(r()*11),d=t-5-Math.floor(r()*(i?10:18));s(n,d,a,t-d,i?"#884149":"#353565"),s(n,d,3,t-d,"u");for(let u=0;u<a/2;u++)s(n-1+u,d-u,a+2-2*u,1,i?"s":"b"),i&&s(n-1+u,d-u,3,1,"w");for(let u=d+2;u<t-2;u+=5)for(let m=4;m<a-1;m+=4)s(n+m,u,2,3,r()>.32?"a":"k");n+=a+1}}function Ge(e,t,s){let{w:i,h:r,box:n,sprite:a,star:d,glow:u}=e,m=t==="winter"||t==="christmas",C=t==="winter"||t==="rainy"||t==="summer",x=t==="halloween"||t==="new-year",b=t==="diwali"||t==="lunar-new-year",o=t==="dry"||t==="pre-winter",g=t==="autumn";for(let f=0;f<i/7;f++)d(s()*i,s()*r*.29,"#d6e4ff99",s()>.86?1:0);if(t==="halloween"||o||t==="summer"){let f=i*.14;u(f,22,29,x?"#bc7bff99":"#ff9622aa");for(let l=-8;l<=8;l++){let p=Math.round(Math.sqrt(70-l*l));n(f-p,22+l,2*p+1,1,x?"#efd3ff":l<2?"a":"y")}}if((t==="new-year"||t==="lunar-new-year")&&Fe(e,!1,s),b){for(let f=0;f<13;f++)n(0,r-13+f,i,1,f%4?"#582137":"#a64540");for(let f=0;f<i;f+=14)n(f,r-12,1,12,"#803140")}else if(t!=="new-year"){for(let f=0;f<i;f++){let l=Math.floor(14+8*Math.sin(f*.035)+5*Math.sin(f*.116)+s()*2);n(f,r-l,1,l,o?"#a25549":m?"#364886":x?"#372e58":"#20576a"),m&&n(f,r-l,1,2,"s");let p=Math.floor(9+Math.sin(f*.07)*2+s()*2);n(f,r-p,1,p,C?"#0c4b74":m?"s":o?"m":x?"u":"#325633"),n(f,r-p,1,2,C?"#46cbdb":m?"w":o?"y":x?"v":g?"o":"l")}if(C)for(let f=0;f<i/3;f++)n(s()*i,r-s()*8,1+s()*5,1,"#94ecff88")}for(let f of[0,1]){let l=p=>f?i-p:p;if(m)for(let p=0;p<4;p++)a("pine",l(10+p*7)-9,r-41+p*4,3-p%2);if(g||t==="spring"||t==="rainy"||b){let p=g?["r","o","y"]:b?["r","p","y"]:["t","g","l"];for(let y=0;y<38;y++){let c=l(y),w=Math.floor(18-y*.39);n(c,w,1,4,"m"),y%3===0&&(n(c-3,w-4,7,6,p[y%2]),n(c-2,w-5,4,2,p[2]));let M=r-3-s()*12;n(c,M,1,r-M,p[y%2]),y%4===0&&d(c,M,g?"y":t==="rainy"?"s":y%8?"p":"w",2)}}if(x)for(let p=0;p<30;p++)n(l(p),r-4-s()*5,1,10,"k")}}var{sin:I,cos:V,PI:Ne,floor:dt}=Math;function Oe(e,t,s,i){let{c:r,w:n,h:a,box:d,sprite:u,star:m,glow:C}=e,x=I(s*2),b=(o,g,f=30)=>(s*o+n*g+f)%(n+2*f)-f;switch(t){case"aurora":for(let o=0;o<n;o++){let g=(.65+.35*I(1.5+s+o*.057))*(22+6*I(o*.13+s)+3*i()),f=I(o*.062+s*.4)>0?"#40ffd7":"#ad78ff";for(let l=0;l<8;l++)r.globalAlpha=(l+1)*.085,d(o,g*l/8,1,g/8,f)}r.globalAlpha=1;break;case"arcticFox":u("fox",n*.71-17,a-28+Math.round(x*.55),2);break;case"floatingIce":for(let o=0;o<6;o++){let g=n*(.08+o*.14)+5*I(o+s*.6),f=a-7+3*I(o*8+s);d(g,f,19,4,"b"),d(g+2,f-1,16,4,"s"),d(g-1,f,20,1,"w"),d(g+3,f-2,12,2,"w")}break;case"butterflies":for(let o=0;o<5;o++){let g=(o%2?.87:.1)*n+I(s+o*8)*n*.08,f=a*(.27+o*.12)+I(o+s*2)*5;r.save(),r.translate(g,f),r.scale(.35+Math.abs(I(s*6+o))*.65,1),u("butterfly",-5,0),r.restore()}break;case"wisteria":for(let o=0;o<n;o+=4){let g=(.35+Math.abs(o/n-.5)*1.5)*(8+19*i());d(o,0,4,g,"t");for(let f=2;f<g;f+=2){let l=o+I(s+o*.03)*f*.13;d(l-1,f,4,2,f<g*.3?"g":"v"),d(l+i()*2,f,2,2,i()>.5?"f":"#e4bfff")}}break;case"rabbits":u("rabbit",n*.61,a-28,2,!0),u("rabbit",n*.61+24,a-17-Math.max(0,x)*5);break;case"kites":for(let o=0;o<2;o++){let g=n*(.68+o*.14)+I(s+o)*5,f=6+o*9+3*V(s+o);for(let l=0;l<24;l++)d(g+4+l,f+8+l*.6+2*I(l*.4+s*3),2,1,l%5?"r":"y");u("kite",g,f)}break;case"sailboats":for(let o=0;o<2;o++)u("boat",b(5,.17+o*.42),a-12-(2-o)*10+I(s*2+o),2-o);break;case"oceanWaves":d(0,a-13,n,13,"#1070ac");for(let o=0;o<3;o++)for(let g=0;g<n;g++){let f=a-15+o*5+I(g*.12+s*2+o)*1.4;d(g,f,1,4,["#158cca","#22bfd6","#48dfdb"][o]),I(g*.22+s+o)+i()>.2&&d(g,f,1,1,"w")}break;case"migratingBirds":case"cranes":for(let o=0;o<5;o++)u(t==="cranes"?"crane":"bird",n-b(10,.23,100)+18*(o-2),7+5*Math.abs(o-2)+2*I(o+s*3));break;case"squirrels":u("squirrel",n*.66,a-29+Math.round(x*.65),2),u("squirrel",n*.21,a-18,1,!0);break;case"windGusts":case"heatShimmer":for(let o=0;o<10;o++){let g=t==="heatShimmer",f=b(g?4:24,i(),50),l=(g?.15:.07)*a+i()*a*.18;for(let p=0;p<38;p++)d(f+p,l+I(s*2+p*.17+o)*(g?1:3),1,1,g?"#ffad5277":"#ffebbe77");g||d(f+37,l+I(s*2+37*.17+o)*3,3,2,"o")}break;case"lightning":for(let o=0;o<3;o++){let g=n*(.12+.36*o);for(let l=-24;l<24;l++){let p=4+3*V(l*.22)+i()*2;d(g+l,0,1,p,"#344268"),d(g+l,p,1,2,"#687398")}let f=Math.pow(Math.max(0,V(s*1.35+o*2)),12);C(g,11,28,"rgba(146,175,255,"+f*.55+")"),r.globalAlpha=.47+.53*f;for(let l=0;l<30;l++){let p=g-l*.54+dt(l/10)*5+i()*2;d(p,l,2,2,"a"),l>11&&l<19&&d(g+l-12,l,1,1,"w")}r.globalAlpha=1}break;case"frogs":for(let o=0;o<2;o++){let g=n*(o?.8:.15);d(g-5,a-8,30,3,"t"),d(g-3,a-9,26,2,"l"),u("frog",g,a-9-(2-o)*8-Math.max(0,I(s*2+o*3))**7*6,2-o)}break;case"waterRipples":for(let o=0;o<8;o++){let g=n*i(),f=a-1-i()*10,l=(s*6+o*7)%14;r.globalAlpha=1-l/15;for(let p=0;p<50;p++)d(g+l*V(p),f+l*I(p)*.23,2,1,"c")}r.globalAlpha=1;break;case"ghosts":for(let o=0;o<3;o++)u("ghost",n*(o===1?.84:.2)+7*I(s+o),a*(.19+o*.22)+5*V(s*2+o),o===0?2:1);break;case"hauntedMansion":for(let o=0;o<3;o++){let g=n-59+o*14,f=a-(o===1?46:30);d(g,f,16,a-f,"u");for(let l=0;l<=10;l++)d(g-2+l,f-l,21-2*l,1,l%3?"v":"b");for(let l=f+3;l<a-7;l+=8)for(let p=3;p<=10;p+=6)d(g+p,l,3,5,I(s+o+l+p)>.7?"m":"y")}break;case"spiritFlames":for(let o=0;o<5;o++){let g=n*(.07+o*.16),f=a-17+3*I(o+s*3);C(g+3,f+4,12,"#20ffddaa"),u("flame",g,f)}break;case"flyingSanta":{let o=n-b(15,.36,80),g=10+x*3;for(let f=0;f<3;f++)u("deer",o-14*(f+1),g-1+I(f+s*4));u("santa",o,g);for(let f=0;f<10;f++)m(o+14+f*3,g+9+i()*4+I(s+f),"y",f%2);break}case"giftTrain":{let o=b(17,.55,90);d(0,a-3,n,2,"k");for(let g=0;g<4;g++){let f=o-g*19;d(f,a-10,18,5,"r"),d(f,a-6,18,1,"y");for(let l=2;l<16;l+=9)d(f+l,a-6,4,4,"k"),d(f+l+1,a-5,2,2,"s"),d(f+l,a-16,6,6,g?l===2?"g":"y":"d"),d(f+l+2,a-16,g?1:3,6,g?"r":"a")}d(o,a-18,10,2,"r"),d(o+12,a-19,4,9,"k");for(let g=0;g<6;g++)d(o+12-g*4,a-22-g*2+I(g+s*3),4+g,4,"#ffffffaa");break}case"village":Fe(e,!0,i);break;case"fireworks":for(let o=0;o<5;o++){let g=n*(o+.5)/5,f=16+i()*9,l=(s*8+o*7)%25,p=["#ff7197","y","c","f","o"][o];C(g,f,14,"#ffa75255"),r.globalAlpha=Math.min(1,(25-l)/8);for(let y=0;y<16;y++)for(let c=.6;c<=1;c+=.12){let w=y*Ne/8;d(g+V(w)*l*c,f+I(w)*l*c+l*l*.01,1,2,c>.9?"w":p)}}r.globalAlpha=1;break;case"streamers":for(let o of[6,16,n-18,n-8])for(let g=0;g<a*.45;g++)d(o+4*I(g*.37+s),g,3,1,V(g*.37+s)>0?"a":"o");break;case"midnightClock":u("clock",n*.8-11,a-54,3),C(n*.8+5,a-31,18,"#ffcc4444");break;case"dustDevils":for(let o=0;o<3;o++)for(let g=1;g<25;g++){let f=b(7,.18+o*.31)+I(s+g*.16)*3;d(f-g*.35,a-6-g,g*.7,1,"#ffd28a55"),d(f+I(g+s*6)*g*.35,a-6-g,3,1,"n")}break;case"savanna":for(let o=0;o<n;o++)d(o,a-5-i()*6,1,11,i()>.5?"o":"y");for(let o of[n*.1,n*.85]){for(let g=0;g<24;g++)d(o+I(g*.19)*3,a-7-g,3,1,"d");for(let g=-21;g<21;g++){let f=a-29-i()*4+Math.abs(g)*.24;d(o+g,f,1,6,"#836126"),d(o+g,f,1,2,"y")}}break;case"morningFog":for(let o=0;o<18;o++)C(b(4,i(),40),a-9-i()*17,40,"#cbdefb55");break;case"goldenFields":for(let o=0;o<n;o+=2){let g=5+i()*13;for(let f=0;f<g;f++)d(o+f*.15*I(s+o*.05),a-f,1,1,f>g-6?f%2?"a":"y":"g")}break;case"diyas":for(let o=0;o<6;o++){let g=n*(o<3?.07+o*.13:.67+(o-3)*.13);C(g,a-13,14+2*I(s*6+o),"#ff961aac"),u("diya",g-9,a-19,2)}break;case"rangoli":for(let o=0;o<240;o++){let g=o*Ne/120;for(let f=1;f<=6;f++){let l=f*(5+1.8*I(g*8));d(n/2+V(g)*l,a-12+I(g)*l*.27,2,1,["","y","p","c","r","o","p"][f])}}m(n/2,a-12,"a",3);break;case"marigolds":for(let o=0;o<n;o+=3){let g=2+Math.abs(I(o*Ne/55))*10;m(o,g,"o",3),m(o,g-1,o%2?"y":"r",1),o%54===0&&u("lantern",o-4,g+3+x)}break;case"lanterns":for(let o=0;o<6;o++){let g=n*(o+.5)/6,f=4+o%2*7+I(o+s);d(g,0,1,f,"y"),C(g,f+9,18,"#ff611366"),u("lantern",g-8,f,2)}break;case"lionDance":u("lion",n*.76+4*x,a-42+3*I(s*4),3);break;case"goldenSparkles":for(let o=0;o<n/6;o++){let g=i()*n,f=i()*a;(f<a*.25||g<n*.16||g>n*.84||f>a*.8)&&m(g,f,"y",dt(1.5+I(o+s*3)))}break}}var Fs={k:"#15162f",b:"#465388",s:"#91b9eb",w:"#fffdf2",p:"#ff96ac",r:"#e3263f",o:"#f77a24",y:"#ffce36",a:"#ffef94",d:"#833539",g:"#54ce61",l:"#c1ef65",t:"#146f61",c:"#52effb",f:"#ba82fc",m:"#a55533",n:"#ffd190",u:"#2f335d",v:"#733fa7"},Gs={fox:["..w....w","..wp..pw","..wwwwws",".wwkwwkw.......ww","wwwwkwws......wss","..wwwwwwwwww.wss","...swwwwwwwswss","...sswwwwwwsss","...wswssswwss","...ws....ws","..bws...bws"],rabbit:["..ww.ww","..wp.wp","..wp.wp","..ws.ws",".wwwwws",".wkwwwsww","pwwwwwwwws","..sswwwwwsw","...swwsswsw","..wwswwwss"],squirrel:["..m.....oooo","..om...onnoom",".nooo..oo..om",".nkoom.om..om","knnoom..m.oom","..nnooo..oom",".mnonnoooom","yyoonnooom",".m.nnooom","...mmmmmm"],frog:[".lll..lll",".wkwggwkw","gggggggggg","gpkkkkkkpg",".glaaaalg","gglaaaalgg","tglallalgt","llgg..ggll"],ghost:["...www","..wwwww",".wwwwwws",".wkkwkkw",".wkkwkkw","wwwwkwwws","wswpwwpws",".wwwwwwws",".wwwwwwss",".ws.ws.ss"],flame:["...c","..cc.c","..c.cc",".ctccc","ccwawc","cwwwwc",".ccct"],butterfly:["yy.....yy","yoy.k.yoy",".yaykyay.",".yyokoyy.","..yykyy..",".oy.k.yo."],kite:["....y","...yyy","..yyyaa",".yyyyaaa","rrrrooooo",".rrroooo","..rrooo","...roo","....o"],boat:[".....w","....wwr","...www.w","..wwaw.ww",".wwaaw.www","wwaaaw.wwww","rrrrrrrrrrr",".ddddddddd"],bird:["w........w",".ww....ww","..ws..sw.","...wwww..","..nwws...","oo.w....."],crane:["....w........w","....ww......ww",".....ws....ww","..rw..ws..ww","oow...wwwwwkk","..wwwwwwwww..mm","......ss...."],santa:["....wrrw","...rrr","...wwww","...pnw","...wwwrr..yy","y..rrrrrryyyy","yrrrrrrrrryyy",".ddddddddddd","..y......y","yyyyyyyyyyyyy"],deer:["y.y......","yy..y....",".mmy.....","rnnm....m","..mmmmmmn","...mnmnnm","..m.m..m.m",".y.y....y.y"],diya:["....y","...yy","...yay","...ywy","....a","oyyyyyyyo",".rpopopr.","..rrrrr","...ddd"],lantern:["...yy","..yyyy",".rryyrr","rorrorrd","rorrorrd","rorrorrd",".rryyrr","..yyyy","...rr","...yy","..ryyr"],lion:["rr...yy...rr","ryr.yrry.ryr",".wwwwyywwww.","wwkkwwwwkkww","wkykwrrwkykw","wwkwwyywwkww",".rrryrryrrr.","yyrrkkkkrryy","wwwwwwwwwwww",".rkkkkkkkkr.",".ryyyyyyyyr.","..wwwwwwww","...w.ww.w"],pine:["....w","...wsw","..wwwss","...sts","..wwwww",".wwsstts","..stgtt",".wwwwwww","wwwssttts","..ttttt","...mm"],clock:[".....y","....byb","...bsssb","..bsssssb",".uuuuuuuuu",".uyyaaaayu",".uyaakaaau",".uaawkwaau",".uaawkwaau",".uaawwwaau",".uyaaaaayu",".uyyaaaayu",".ubbbbbbsu",".uuyuyuyuu",".uuyuyuyuu",".uubububuu",".uuyuyuyuu",".uuyuyuyuu"]};function pt(e,t,s){function i(d,u,m,C,x){e.fillStyle=Fs[x]??x,e.fillRect(Math.round(d),Math.round(u),Math.ceil(m),Math.ceil(C))}function r(d,u,m,C=1,x=!1){Gs[d].forEach((o,g)=>{for(let f=0;f<o.length;f++){let l=o[f];l!=="."&&i(u+(x?o.length-1-f:f)*C,m+g*C,C,C,l)}})}function n(d,u,m,C=1){i(d-C,u,2*C+1,1,m),i(d,u-C,1,2*C+1,m),i(d,u,1,1,"w")}function a(d,u,m,C){let x=e.createRadialGradient(d,u,0,d,u,m);e.fillStyle="#ffffff",e.fillStyle=C;let b=e.fillStyle,o=b.startsWith("#")?b.slice(0,7)+"00":b.replace(/^(rgba\([^,]+,[^,]+,[^,]+,)[^)]+\)$/,"$1 0)");x.addColorStop(0,b),x.addColorStop(1,o===b?"transparent":o),e.fillStyle=x,e.fillRect(d-m,u-m,2*m,2*m)}return{c:e,w:t,h:s,box:i,sprite:r,star:n,glow:a}}function xe(e,t,s){let i=pe(s);return R(e.resolveTargets(t.targets[s]),i===s?[]:e.resolveTargets(t.targets[i]),e.getDataAttributeTargets(i))}var Ns={icicles:"top:100%;height:26px",lights:"top:100%;height:28px",santaHat:"top:-18px;left:auto;right:-8px;width:32px;height:32px",scene:"top:auto;bottom:0;height:min(100%,100px)",particles:"position:fixed"};function He(e,t,s,i,r,n,a=!0){let d=e.doc.createElement("canvas");d.className="sns-pixels sns-"+pe(i),d.setAttribute("aria-hidden","true"),d.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none!important;user-select:none;image-rendering:pixelated;z-index:"+t.zIndex+";"+(Ns[i]??"border-radius:inherit"),i==="edgeNature"&&s===e.doc.body&&(d.style.position="fixed"),d.style.position!=="fixed"&&e.ensurePositioned(s),s.appendChild(d),e.addCleanup(()=>d.remove());let u=d.getContext("2d");if(!u)return;let m=0,C=-1/0,x=!0,b=!1,o=i+":"+r,g=l=>{u.clearRect(0,0,d.width,d.height),n(pt(u,d.width,d.height),l,e.createRng(o))};if(e.observeResize(d,l=>{let p=i==="showcase"||i==="landscape"?Math.max(1,Math.min(3,Math.floor(l.width/150),Math.floor(l.height/85))):2;d.width=Math.max(1,Math.round(l.width/p)),d.height=Math.max(1,Math.round(l.height/p)),g(1)}),!a||e.reducedMotion||!e.win.requestAnimationFrame)return;let f=l=>{b||!x||(l-C>=65&&(g(1+l/1e3),C=l),m=e.win.requestAnimationFrame(f))};if(m=e.win.requestAnimationFrame(f),typeof IntersectionObserver<"u"){let l=new IntersectionObserver(([p])=>{b||!p||x===p.isIntersecting||(x=p.isIntersecting,x?m=e.win.requestAnimationFrame(f):e.win.cancelAnimationFrame(m))});l.observe(d),e.addCleanup(()=>l.disconnect())}e.addCleanup(()=>{b=!0,x=!1,e.win.cancelAnimationFrame(m)})}function H(e,t,s){xe(e,t,"landscape").forEach((n,a)=>He(e,t,n,"landscape",a,(d,u,m)=>Ge(d,s,m),!1));let i=new Map;for(let n of le[s])for(let a of xe(e,t,n)){let d=i.get(a)??[];d.push(n),i.set(a,d)}let r=0;for(let[n,a]of i){let d=r++,u=["oceanWaves","village","savanna","goldenFields"];a.sort((m,C)=>Number(u.includes(C))-Number(u.includes(m))),He(e,t,n,"showcase",d,(m,C)=>{for(let x of a)Oe(m,x,C,e.createRng(x+":"+d))})}}var Os=["lights","scene","icicles","frost","frozen","santaHat","sparkles","edgeNature","particles"];function Hs(e,t,s){let i=ye[e],r=s.raw.lightColors?.length?s.lightColors:i,n={"new-year":"clock",diwali:"diya","lunar-new-year":"lantern",dry:"kite","pre-winter":"crane"}[e];return(a,d,u)=>{let{w:m,h:C,c:x,box:b,sprite:o,glow:g,star:f}=a,[l,p,y]=i;switch(t){case"scene":Ge(a,e,u),Oe(a,{"new-year":"midnightClock",dry:"savanna","pre-winter":"goldenFields",diwali:"diyas","lunar-new-year":"lionDance"}[e],d,u);break;case"lights":{let w=Math.min(10,m*.13),M=m-2*w,v=Math.max(1,Math.round(M/92)),S=L=>{let $=(L-w)*v/M%1;return 4*$*(1-$)*Math.min(4,M/14)};for(let L=Math.ceil(w);L<=m-w;L++)b(L,S(L),1,1,"#72647d");let E=Math.max(1,Math.round(M/15));for(let L=0;L<E;L++){let $=w+(L+.5)*M/E,k=S($),P=r[L%r.length],z=.5+.5*Math.sin(d*(1+u())+u()*6);b($-1,k+1,3,2,"#554555"),x.globalAlpha=.32+.22*z,g($,k+5,6+z*2,P),x.globalAlpha=1,b($-1,k+3,3,4,P),b($-2,k+4,5,2,P),b($-1,k+4,1,1,"w")}break}case"icicles":{let w=Math.max(1,Math.floor(m/17));for(let M=0;M<w;M++){let v=(M+.5)*m/w,S=2+Math.round(u()*4),E=Math.sin(d*1.35+u()*6)*1.25;for(let $=0;$<S;$++)b(v+E*$/S,$,1,1,y);let L=v+E;b(L-1,S,3,1,p),b(L-2,S+1,5,3,l),b(L-1,S+4,3,1,p),b(L,S+5,1,1,y),b(L-1,S+1,1,2,"w"),b(L,S+2,1,2,y)}break}case"edgeNature":case"frost":for(let w of[0,m-1])for(let M of[0,C-1]){let v=t==="frost"?6:Math.min(30,m/5);for(let S=0;S<v;S++){let E=w?w-S:S,L=M?M-S:S;b(E,M&&M-1,1,2,l),b(w&&w-1,L,2,1,p),S%4===0&&f(E,L,y,1)}t==="edgeNature"&&o(n,w?w-19:4,M?M-19:4)}break;case"frozen":x.globalAlpha=.09,b(0,0,m,C,l);let c=d*.12%1*2*(m+C)-C;for(let w=0;w<C;w++)b(c-w*.6,w,Math.max(4,m*.09),1,"w"),b(c-w*.6-4,w,1,1,y);x.globalAlpha=1;break;case"santaHat":o(n,1,0);break;case"sparkles":for(let w=0;w<m/12;w++)f(u()*m,u()>.5?3:C-4,i[w%3],Math.round(1+Math.sin(w+d*3)));break;case"particles":for(let w=0;w<Math.min(90,m/6);w++){let M=u()*m+Math.sin(w+d)*5,v=(u()*C+d*(4+u()*10))%C;e==="new-year"?b(M,v,1+Math.abs(Math.sin(w+d*3)),3,i[w%3]):e==="dry"?b((M+d*7)%m,C-v,2,1,i[w%3]):e==="pre-winter"?b(M,v,1,2,y):f(M,e==="diwali"?C-v:v,i[w%3],w%2)}break}}}function j(e){return{name:e,mount(t,s){xe(t,s,"snowCap").forEach((i,r)=>we(t,i,e,r,s.zIndex));for(let i of Os)(i==="particles"?s.snowfall||s.raw.particles?[t.doc.body]:[]:xe(t,s,i)).forEach((n,a)=>He(t,s,n,i,a,Hs(e,i,s),!["scene","santaHat","edgeNature","frost"].includes(i)));return H(t,s,e),()=>{}}}}function ht(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-aut-amber sns-still":"sns-aut-amber",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=e.doc.createElement("span");return n.className="sns-aut-amber-sheen",r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}function Be(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function ut(e,t,s){let i=h(e,"svg",{class:`sns-aut-edge-bough sns-aut-edge-${t}${s?" sns-still":""}`,viewBox:"0 0 100 80",width:"100",height:"80",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",t==="right"?{transform:"translate(100 0) scale(-1 1)"}:{}),n=h(e,"g",{class:"sns-aut-sway"});return Be(e,n,[[0,0,14,6,"#451a03"],[12,4,14,4,"#451a03"],[24,6,16,4,"#78350f"],[38,8,14,4,"#78350f"],[50,10,12,4,"#92400e"],[12,8,4,14,"#451a03"],[14,20,4,12,"#78350f"]]),Be(e,n,[[0,6,26,10,"#991b1b"],[2,14,22,6,"#b91c1c"],[6,18,14,6,"#dc2626"],[10,8,10,4,"#ef4444"],[20,2,24,12,"#c2410c"],[24,10,24,8,"#ea580c"],[28,16,18,6,"#f97316"],[32,6,10,4,"#fb923c"],[42,4,22,10,"#d97706"],[48,10,22,8,"#f59e0b"],[56,14,18,6,"#fbbf24"],[66,16,12,4,"#fde68a"],[74,18,6,4,"#f97316"],[2,22,20,10,"#b91c1c"],[4,28,18,8,"#ea580c"],[8,34,12,8,"#f59e0b"],[10,40,8,6,"#fbbf24"],[12,44,4,4,"#dc2626"],[20,6,4,4,"#65a30d"],[40,12,4,4,"#65a30d"]]),Be(e,n,[[28,22,8,4,"#451a03"],[29,26,6,6,"#92400e"],[30,26,2,4,"#d97706"],[31,32,2,2,"#78350f"],[52,20,8,4,"#451a03"],[53,24,6,6,"#78350f"],[54,24,2,4,"#b45309"],[55,30,2,2,"#451a03"]]),r.appendChild(n),i.appendChild(r),i}function ft(e,t,s){let i=t===e.doc.body||t===e.doc.documentElement,r=i?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=i?"sns-aut-edge-nature sns-aut-edge-nature-fixed":"sns-aut-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s),n.appendChild(ut(e.doc,"left",e.reducedMotion)),n.appendChild(ut(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),r()}}var ct=[{main:"#dc2626",shade:"#991b1b",hi:"#ef4444"},{main:"#ea580c",shade:"#c2410c",hi:"#fb923c"},{main:"#f97316",shade:"#ea580c",hi:"#fbbf24"},{main:"#f59e0b",shade:"#d97706",hi:"#fde68a"},{main:"#b91c1c",shade:"#7f1d1d",hi:"#f97316"}];function mt(e,t){if(e.reducedMotion)return()=>{};let s=e.doc.createElement("div");s.className="sns-aut-falling-leaves",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(50,t+20));let i=e.doc.createElement("canvas");i.className="sns-aut-falling-leaves-canvas",i.setAttribute("aria-hidden","true"),s.appendChild(i),e.doc.body.appendChild(s);let r=i.getContext("2d");if(!r)return s.remove(),()=>{};let n=e.createRng("aut-falling-leaves"),a=0,d=0,u=[],m=0,C=0,x=!1,b=l=>{let p=2+Math.floor(n()*3),y=ct[Math.floor(n()*ct.length)];return{x:n()*a,y:l?-16-n()*32:n()*d,size:p,speedY:28+n()*34+(p-2)*8,drift:18+n()*24,phase:n()*Math.PI*2,rotation:n()*Math.PI*2,rotSpeed:(n()<.5?-1:1)*(.6+n()*1.1),alpha:.72+n()*.25,palette:y,shape:n()<.55?"maple":"oval"}},o=()=>{let l=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,d=e.win.innerHeight||768,i.width=Math.round(a*l),i.height=Math.round(d*l),r.setTransform(l,0,0,l,0,0);let p=Math.max(24,Math.min(70,Math.round(a*d/22e3)));if(u.length<p)for(;u.length<p;)u.push(b(!1));else u.length>p&&(u=u.slice(0,p))};o(),e.win.addEventListener("resize",o,{passive:!0});let g=l=>{let p=l.size;r.save(),r.translate(l.x,l.y),r.rotate(l.rotation),r.globalAlpha=l.alpha;let y=.55+.45*Math.abs(Math.cos(l.phase*1.3));r.scale(y,1),l.shape==="maple"?(r.fillStyle=l.palette.main,r.fillRect(-p*1.5,-p*.5,p*3,p),r.fillRect(-p*.5,-p*1.5,p,p*3),r.fillStyle=l.palette.hi,r.fillRect(-p*.5,-p*1.5,p,p*.7),r.fillStyle=l.palette.shade,r.fillRect(-p*.5,p*.8,p*.6,p*.8)):(r.fillStyle=l.palette.main,r.fillRect(-p,-p,p*2,p*2),r.fillStyle=l.palette.hi,r.fillRect(-p,-p,p,p),r.fillStyle=l.palette.shade,r.fillRect(0,p,p*.6,p*.8)),r.restore()},f=l=>{if(x)return;C===0&&(C=l);let p=Math.min(.05,(l-C)/1e3);C=l;let y=Math.sin(l*38e-5)*22+Math.sin(l*9e-4)*8;r.clearRect(0,0,a,d);for(let c=0;c<u.length;c++){let w=u[c];if(w.y+=w.speedY*p,w.phase+=p*1.3,w.rotation+=w.rotSpeed*p,w.x+=(Math.sin(w.phase)*w.drift+y*.55)*p,w.y>d+20){u[c]=b(!0);continue}w.x<-20?w.x=a+20:w.x>a+20&&(w.x=-20),g(w)}m=e.win.requestAnimationFrame(f)};return m=e.win.requestAnimationFrame(f),()=>{x=!0,e.win.cancelAnimationFrame(m),e.win.removeEventListener("resize",o),s.remove()}}var Ce=["#b91c1c","#dc2626","#c2410c","#ea580c","#f97316","#d97706","#f59e0b"],Me=["#ef4444","#fb923c","#fbbf24","#fde68a"],ve=["#78350f","#991b1b","#92400e","#451a03"];function Bs(e,t,s,i){let r=e.getComputedStyle(t),n=Math.max(0,Math.min(s/2,i/2)),a=A(O(r.borderTopLeftRadius,0),0,n),d=A(O(r.borderTopRightRadius,0),0,n);return[a,d]}function Ws(e,t,s,i){if(e<s&&s>0){let r=s-e;return s-Math.sqrt(Math.max(0,s*s-r*r))}if(e>t-i&&i>0){let r=e-(t-i);return i-Math.sqrt(Math.max(0,i*i-r*r))}return 0}function _s(e,t,s,i,r){let a=Math.max(20,Math.round(e)),d=Math.max(16,Math.round(t)),u=a<=d+16,m=Math.min(u?d*.28:Math.max(s,i)*.72,10),C=u?a*.12:s>2?Math.max(0,s*.16):0,x=u?a*.12:i>2?Math.max(0,i*.16):0,b=Math.floor(C/2)*2,o=Math.ceil((a-x)/2)*2,g=Math.max(8,o-b),f=Math.max(4,Math.floor(g/2)),l=u||d<=48?4:5,p=u?.5:Math.max(1.5,Math.round(g/80)+.5),y=u?0:r()*Math.PI*2,c=r()*Math.PI*2,w=[];for(let T=0;T<f;T++){let D=(T+.5)/f,Y=Math.pow(Math.sin(D*Math.PI),.4);if(u)w.push(A(Math.round(Y*l),1,l));else{let F=.5+.5*Math.sin(D*Math.PI*2*p+y),G=.5+.5*Math.sin(D*Math.PI*2*(p*.65)+c),N=.32+.46*F+.22*G;w.push(A(Math.round(N*l*(.48+.52*Y)),1,l))}}let M=[...w];for(let T=1;T<f;T++)M[T]>M[T-1]+1&&(M[T]=M[T-1]+1);for(let T=f-2;T>=0;T--)M[T]>M[T+1]+1&&(M[T]=M[T+1]+1);f>=4&&(M[0]=Math.min(M[0],1),M[f-1]=Math.min(M[f-1],1));let v=[],S=0,E=2,L=Ce[Math.floor(r()*Ce.length)],$=ve[Math.floor(r()*ve.length)],k=0;for(let T=0;T<f;T++){k<=0&&(L=Ce[Math.floor(r()*Ce.length)],$=ve[Math.floor(r()*ve.length)],k=2+Math.floor(r()*3)),k--;let D=b+T*2,Y=D+2/2,F=Ws(A(Y,0,a),a,s,i),G=Math.round(Math.min(F,m)/2)*2,N=G-M[T]*2,W=G+2;N<S&&(S=N),W>E&&(E=W),v.push({x:D,topY:N,bottomY:W,color:L,shade:$})}let P=Math.ceil(Math.abs(S))+4,z=Math.ceil(E+P+2);return{cols:v,px:2,overhangTop:P,viewHeight:z}}function gt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-leaf-cap sns-still":"sns-aut-leaf-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-aut-leaf-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g");a.appendChild(d),a.appendChild(u),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0,g=x.height||b.offsetHeight||0;if(o<20||g<14)return;let[f,l]=Bs(e.win,t,o,g),p=e.createRng(`aut-leaf-cap:${i}`),{cols:y,px:c,overhangTop:w,viewHeight:M}=_s(o,g,f,l,p);for(a.setAttribute("viewBox",`0 ${-w} ${o} ${M}`),a.style.left="0px",a.style.top=`${-w}px`,a.style.width=`${o}px`,a.style.height=`${M}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let S=0;S<y.length;S++){let E=y[S];if(d.appendChild(h(e.doc,"rect",{x:E.x,y:E.topY,width:c,height:E.bottomY-E.topY,fill:E.color})),u.appendChild(h(e.doc,"rect",{x:E.x,y:E.bottomY-c,width:c,height:c,fill:E.shade})),S%3===0||p()<.28){let L=Me[Math.floor(p()*Me.length)];u.appendChild(h(e.doc,"rect",{x:E.x,y:E.topY,width:c,height:c,fill:L}))}}let v=A(Math.floor(o/68),1,6);for(let S=0;S<v;S++){let E=Math.floor((S+.5)/v*y.length),L=y[A(E,1,y.length-2)];if(!L)continue;let $=Me[S%Me.length];u.appendChild(h(e.doc,"rect",{x:L.x-c,y:L.topY-c,width:c,height:c,fill:$})),u.appendChild(h(e.doc,"rect",{x:L.x+c,y:L.topY-c,width:c,height:c,fill:L.color})),S%2===0&&u.appendChild(h(e.doc,"rect",{x:L.x,y:L.topY-c*2,width:c,height:c,fill:"#78350f"}))}if(!e.reducedMotion&&o>=110){let S=Math.min(2,Math.max(1,Math.floor(o/220)));for(let E=0;E<S;E++){let L=y[Math.floor((.2+p()*.6)*y.length)];if(!L)continue;let $=h(e.doc,"g",{class:"sns-aut-leaf-drip"});$.style.setProperty("--sns-dur",`${(3.4+p()*2.2).toFixed(2)}s`),$.style.setProperty("--sns-delay",`${(-p()*4.5).toFixed(2)}s`);let k=E%2===0?"#f97316":"#fbbf24";$.appendChild(h(e.doc,"rect",{x:L.x,y:L.bottomY,width:4,height:2,fill:k})),$.appendChild(h(e.doc,"rect",{x:L.x+2,y:L.bottomY+2,width:2,height:2,fill:"#c2410c"})),u.appendChild($)}}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}var bt=["#dc2626","#ea580c","#f97316","#f59e0b","#d97706","#b91c1c"];function Vs(e,t){let s=Math.max(40,Math.round(e)),i=Math.min(16,Math.round(s*.06)),r=Math.max(24,s-i*2),n=A(Math.round(r/26),3,28),a=r/n,d=[],u=18;for(let m=0;m<n;m++){if(t()<.14)continue;let x=t()>.55?16+Math.round(t()*14):8+Math.round(t()*10);u=Math.max(u,x);let b=t(),o=b<.5?"leaf":b<.8?"berry":"double";d.push({x:Math.round(i+m*a+a*(.2+t()*.6)),length:x,kind:o,color:bt[Math.floor(t()*bt.length)],duration:3.4+t()*2.2,delay:-(t()*4)})}return{width:s,height:u+10,items:d}}function yt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-garland sns-still":"sns-aut-garland",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-aut-garland-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||0;if(x<40)return;let b=e.createRng(`aut-garland:${i}`),o=Vs(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=Math.min(14,o.width*.05);a.appendChild(h(e.doc,"rect",{x:g,y:0,width:o.width-g*2,height:2,fill:"#78350f"}));for(let f of o.items){let l=h(e.doc,"g",{class:"sns-aut-garland-sway"});l.style.setProperty("--sns-dur",`${f.duration.toFixed(2)}s`),l.style.setProperty("--sns-delay",`${f.delay.toFixed(2)}s`),l.appendChild(h(e.doc,"rect",{x:f.x,y:0,width:2,height:f.length,fill:"#92400e"})),f.kind==="berry"?(l.appendChild(h(e.doc,"rect",{x:f.x-2,y:f.length,width:4,height:4,fill:"#b91c1c"})),l.appendChild(h(e.doc,"rect",{x:f.x+1,y:f.length+2,width:4,height:4,fill:"#dc2626"})),l.appendChild(h(e.doc,"rect",{x:f.x-2,y:f.length,width:2,height:2,fill:"#fca5a5"}))):f.kind==="double"?(l.appendChild(h(e.doc,"rect",{x:f.x-4,y:Math.max(4,Math.floor(f.length*.5)),width:4,height:4,fill:"#fbbf24"})),l.appendChild(h(e.doc,"rect",{x:f.x-2,y:f.length,width:6,height:4,fill:f.color})),l.appendChild(h(e.doc,"rect",{x:f.x,y:f.length+4,width:2,height:2,fill:"#78350f"}))):(l.appendChild(h(e.doc,"rect",{x:f.x-2,y:f.length,width:6,height:4,fill:f.color})),l.appendChild(h(e.doc,"rect",{x:f.x,y:f.length-2,width:2,height:2,fill:"#fbbf24"})),l.appendChild(h(e.doc,"rect",{x:f.x,y:f.length+4,width:2,height:2,fill:"#991b1b"}))),a.appendChild(l)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var We=["#f59e0b","#ea580c","#fde68a","#dc2626"],wt=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function Us(e){return e.length!==wt.length?!1:e.every((t,s)=>t.trim().toLowerCase()===wt[s])}function Qs(e,t=.48){let s=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!s)return"#451a03";let i=parseInt(s[1],16),r=Math.max(0,Math.round((i>>16&255)*t)),n=Math.max(0,Math.round((i>>8&255)*t)),a=Math.max(0,Math.round((i&255)*t));return`#${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function Xs(e,t,s){let r=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(r*.04)),a=Math.max(40,r-n*2),d=Math.max(1,Math.round(a/120)),u=a/d,m=4,C=[];for(let l=n;l<r-n;l+=2){let p=(l-n)%u/u,y=Math.sin(p*Math.PI)*m,c=Math.round(y/2)*2;C.push({x:l,y:c})}let x=Us(t)||t.length===0?We:t,b=A(r<360?34:40,30,46),o=Math.max(3,Math.floor(a/b)),g=a/o,f=[];for(let l=0;l<o;l++){let p=Math.round((n+g*(l+.5))/2)*2,y=(p-n)%u/u,c=Math.round(Math.sin(y*Math.PI)*m/2)*2,w=x[l%x.length];f.push({x:p,y:c,color:w,outline:Qs(w,.45),duration:2+s()*1.6,delay:-(s()*3.5)})}return{width:r,height:26,wirePixels:C,bulbs:f}}function xt(e,t,s,i,r){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-aut-lights sns-still":"sns-aut-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i);let d=h(e.doc,"svg",{class:"sns-aut-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=h(e.doc,"g"),m=h(e.doc,"g");d.appendChild(u),d.appendChild(m),a.appendChild(d),t.appendChild(a);let C=b=>{let o=t,g=b.width||o.offsetWidth||0;if(g<48)return;let f=e.createRng(`aut-lights:${r}`),l=Xs(g,s,f);for(d.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),d.style.width=`${l.width}px`,d.style.height=`${l.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(let p of l.wirePixels)u.appendChild(h(e.doc,"rect",{x:p.x,y:p.y,width:2,height:2,fill:"#451a03"}));l.bulbs.forEach((p,y)=>{y%3===1&&u.appendChild(h(e.doc,"rect",{x:p.x+6,y:p.y+2,width:4,height:2,fill:"#65a30d"}));let c=h(e.doc,"g",{class:"sns-aut-bulb-group",transform:`translate(${p.x} ${p.y})`});c.style.setProperty("--sns-dur",`${p.duration.toFixed(2)}s`),c.style.setProperty("--sns-delay",`${p.delay.toFixed(2)}s`),c.appendChild(h(e.doc,"rect",{x:-2,y:2,width:4,height:4,fill:"#78350f"})),c.appendChild(h(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#451a03"})),c.appendChild(h(e.doc,"rect",{class:"sns-aut-bulb-glow",x:-7,y:4,width:14,height:14,rx:7,fill:p.color,opacity:"0.32"})),c.appendChild(h(e.doc,"rect",{x:-4,y:6,width:8,height:8,fill:p.outline})),c.appendChild(h(e.doc,"rect",{x:-6,y:8,width:12,height:4,fill:p.outline})),c.appendChild(h(e.doc,"rect",{x:-2,y:14,width:4,height:2,fill:p.outline}));let w=h(e.doc,"g",{class:"sns-aut-bulb"});w.appendChild(h(e.doc,"rect",{x:-2,y:6,width:4,height:8,fill:p.color})),w.appendChild(h(e.doc,"rect",{x:-4,y:8,width:8,height:4,fill:p.color})),w.appendChild(h(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"#fef3c7"})),w.appendChild(h(e.doc,"rect",{x:0,y:10,width:2,height:2,fill:"rgba(255,255,255,0.75)"})),c.appendChild(w),m.appendChild(c)})},x=e.observeResize(t,C);return()=>{x(),a.remove(),n()}}function Ct(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-aut-pumpkin",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s+1);let n=h(e.doc,"svg",{class:"sns-aut-pumpkin-svg",viewBox:"0 0 36 30",width:"26",height:"22",focusable:"false","aria-hidden":"true"});return n.appendChild(h(e.doc,"path",{d:"M 18 9 C 22 4, 29 4, 28 9 C 27 11, 24 11, 25 8.5",fill:"none",stroke:"#65a30d","stroke-width":"1.6","stroke-linecap":"round"})),n.appendChild(h(e.doc,"path",{d:"M 16 10 L 17.5 3.5 C 18 2.5, 20.5 2.5, 20.5 4 L 20 10 Z",fill:"#78350f"})),n.appendChild(h(e.doc,"path",{d:"M 17 9 L 18 4",stroke:"#92400e","stroke-width":"1.1","stroke-linecap":"round"})),n.appendChild(h(e.doc,"ellipse",{cx:"11.5",cy:"18.5",rx:"7.5",ry:"8.5",fill:"#ea580c"})),n.appendChild(h(e.doc,"ellipse",{cx:"24.5",cy:"18.5",rx:"7.5",ry:"8.5",fill:"#c2410c"})),n.appendChild(h(e.doc,"ellipse",{cx:"18",cy:"18.5",rx:"6.5",ry:"9.2",fill:"#f97316"})),n.appendChild(h(e.doc,"ellipse",{cx:"15.5",cy:"15",rx:"2.2",ry:"4",fill:"#fbbf24",opacity:"0.55"})),n.appendChild(h(e.doc,"ellipse",{cx:"9",cy:"16",rx:"1.6",ry:"3.2",fill:"#fb923c",opacity:"0.65"})),n.appendChild(h(e.doc,"path",{d:"M 16 10 C 12 7, 9 9, 10 12 C 12.5 12, 15 11.5, 16 10 Z",fill:"#65a30d"})),r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}var Mt=["#b91c1c","#dc2626","#ea580c","#f97316","#d97706","#f59e0b","#fbbf24"],Se=[{deep:"#7f1d1d",dark:"#991b1b",mid:"#dc2626",light:"#ef4444"},{deep:"#7c2d12",dark:"#c2410c",mid:"#ea580c",light:"#fb923c"},{deep:"#78350f",dark:"#b45309",mid:"#f59e0b",light:"#fbbf24"},{deep:"#7c2d12",dark:"#b91c1c",mid:"#f97316",light:"#fde68a"}];function qs(e,t){let s=Math.max(320,Math.round(e)),i=20,r=92,n=r-i,a=8,d=Math.ceil(s/a)+1,u=[],m=2;for(let p=0;p<d;p++){let y=t();y<.25?m=Math.max(0,m-1):y>.72&&(m=Math.min(4,m+1)),u.push({x:p*a,w:a,h:m*2})}let C=A(Math.floor(s/22),14,72),x=[];for(let p=0;p<C;p++)x.push({x:Math.round(t()*s),y:n+2+Math.floor(t()*6)*2,color:Mt[Math.floor(t()*Mt.length)]});let b=A(Math.floor(s/74),5,22),o=s/b,g=[],f=!1,l=!1;for(let p=0;p<b;p++){let y=o*p+o*(.24+t()*.52),w=Math.abs(y/s-.5)*2>.76,M;if(!f&&p===Math.floor(b*.5))M="lantern",f=!0;else if(!l&&p===Math.floor(b*.35))M="hayBale",l=!0;else{let S=t();S<.26?M="mapleTree":S<.42?M="oakTree":S<.56?M="fence":S<.74?M="pumpkin":S<.86?M="mushroom":M="hayBale"}let v=M==="mapleTree"||M==="oakTree"?.92+t()*.24:M==="lantern"?1:.9+t()*.2;g.push({kind:M,x:Math.round(y),scale:Number(v.toFixed(2)),variant:Math.floor(t()*4),far:w})}return{width:s,height:r,groundY:n,groundSteps:u,scatteredLeaves:x,props:g}}function B(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function js(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=Se[r%Se.length];return B(e,a,[[-14,-2,28,2,"rgba(69, 26, 3, 0.22)"],[-6,-4,12,4,"#451a03"],[-4,-18,8,16,"#78350f"],[-2,-18,2,14,"#92400e"],[2,-14,2,12,"#451a03"],[-18,-28,36,10,d.deep],[-22,-36,44,10,d.dark],[-18,-44,36,10,d.mid],[-12,-52,24,8,d.mid],[-6,-56,12,4,d.light],[-18,-38,8,4,d.light],[8,-40,8,4,d.light],[-10,-48,8,4,d.light],[-14,-28,6,4,d.mid],[10,-30,8,4,d.mid],[0,-36,6,4,d.light]]),a}function Ks(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=Se[(r+2)%Se.length];return B(e,a,[[-12,-2,24,2,"rgba(69, 26, 3, 0.2)"],[-5,-14,10,14,"#451a03"],[-3,-14,4,12,"#78350f"],[-20,-24,40,10,d.deep],[-22,-32,44,8,d.dark],[-18,-40,36,8,d.mid],[-10,-44,20,4,d.light],[-16,-32,6,4,d.light],[6,-34,8,4,d.light],[-4,-26,6,4,d.mid]]),a}function Zs(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-aut-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return B(e,n,[[-18,-2,36,2,"rgba(69, 26, 3, 0.16)"],[-16,-18,4,18,"#78350f"],[-16,-18,2,16,"#92400e"],[0,-18,4,18,"#78350f"],[0,-18,2,16,"#92400e"],[14,-18,4,18,"#78350f"],[14,-18,2,16,"#92400e"],[-18,-14,38,3,"#92400e"],[-18,-14,38,1,"#b45309"],[-18,-8,38,3,"#78350f"],[-10,-16,4,2,"#ea580c"],[8,-16,4,2,"#f59e0b"]]),n}function Js(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-aut-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=r%2===0?"#ea580c":"#f97316",u=r%2===0?"#c2410c":"#ea580c";return B(e,a,[[-10,-2,20,2,"rgba(69, 26, 3, 0.2)"],[-8,-12,16,10,d],[-10,-10,20,6,d],[-4,-12,2,10,u],[2,-12,2,10,u],[-6,-10,2,4,"#fb923c"],[-2,-10,2,4,"#fbbf24"],[-2,-16,4,4,"#65a30d"],[2,-16,2,2,"#451a03"]]),r===1&&B(e,a,[[8,-6,8,6,"#f59e0b"],[10,-8,2,2,"#65a30d"],[12,-5,2,2,"#fde68a"]]),a}function er(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-aut-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return B(e,n,[[-14,-2,28,2,"rgba(69, 26, 3, 0.2)"],[-12,-14,24,14,"#d97706"],[-12,-14,24,4,"#f59e0b"],[-10,-12,8,2,"#fde68a"],[2,-8,8,2,"#fbbf24"],[-8,-6,6,2,"#fbbf24"],[-6,-14,2,14,"#78350f"],[4,-14,2,14,"#78350f"]]),n}function tr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-aut-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});B(e,n,[[-6,-2,12,2,"rgba(69, 26, 3, 0.22)"],[-2,-38,4,38,"#451a03"],[0,-38,2,36,"#78350f"],[-2,-38,14,4,"#451a03"],[10,-34,2,4,"#78350f"]]);let a=h(e,"circle",{class:"sns-aut-lantern-glow",cx:"11",cy:"-25",r:"12",fill:"#f59e0b",opacity:"0.24"});return n.appendChild(a),B(e,n,[[7,-30,8,2,"#451a03"],[7,-28,8,8,"#f59e0b"],[9,-26,4,4,"#fde68a"],[7,-20,8,2,"#451a03"],[7,-28,1,8,"#451a03"],[14,-28,1,8,"#451a03"]]),n}function nr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-aut-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return B(e,n,[[-2,-6,4,6,"#fde68a"],[-6,-10,12,4,"#dc2626"],[-4,-12,8,2,"#b91c1c"],[-4,-10,2,2,"#fef3c7"],[2,-9,2,2,"#fef3c7"],[7,-4,2,4,"#fde68a"],[5,-7,6,3,"#ea580c"],[7,-6,1,1,"#fef3c7"]]),n}function vt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-scene sns-aut-scene-overlay sns-still":"sns-aut-scene sns-aut-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-aut-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||800;if(x<80)return;let b=e.createRng(`aut-scene:${i}`),o=qs(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=h(e.doc,"g");for(let l of o.props)l.kind==="mapleTree"?g.appendChild(js(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="oakTree"?g.appendChild(Ks(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="fence"?g.appendChild(Zs(e.doc,l.x,o.groundY+2,l.scale,l.far)):l.kind==="pumpkin"?g.appendChild(Js(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="hayBale"?g.appendChild(er(e.doc,l.x,o.groundY+2,l.scale,l.far)):l.kind==="lantern"?g.appendChild(tr(e.doc,l.x,o.groundY+2,l.scale,l.far)):g.appendChild(nr(e.doc,l.x,o.groundY+2,l.scale,l.far));a.appendChild(g);let f=h(e.doc,"g");f.appendChild(h(e.doc,"rect",{x:0,y:o.groundY,width:o.width,height:o.height-o.groundY,fill:"#78350f"}));for(let l of o.groundSteps)l.h>0&&(f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h,width:l.w,height:l.h+2,fill:"#92400e"})),f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h,width:l.w,height:2,fill:"#b45309"})));for(let l of o.scatteredLeaves)f.appendChild(h(e.doc,"rect",{x:l.x,y:l.y,width:4,height:2,fill:l.color}));f.appendChild(h(e.doc,"rect",{x:0,y:o.height-4,width:o.width,height:4,fill:"#451a03"})),a.appendChild(f)},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var St=["#fde68a","#fbbf24","#f59e0b","#fb923c"];function kt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-aut-sparkles sns-still":"sns-aut-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,s));let a=h(e.doc,"svg",{class:"sns-aut-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||0,b=m.height||C.offsetHeight||0;if(x<40||b<24)return;let o=e.createRng(`aut-sparkles:${i}`),g=A(Math.round(x*b/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${x} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let f=0;f<g;f++){let l=o(),p,y;l<.35?(p=18+o()*(x-36),y=10+o()*Math.min(48,b*.25)):l<.68?(p=14+o()*Math.min(90,x*.16),y=18+o()*(b-36)):(p=x-14-o()*Math.min(90,x*.16),y=18+o()*(b-36));let c=3+o()*3.8,w=2.4+o()*2.6,M=-(o()*4.5),v=St[Math.floor(o()*St.length)],S=h(e.doc,"path",{class:"sns-aut-sparkle",d:`M 0 ${-c} Q 0 0 ${c} 0 Q 0 0 0 ${c} Q 0 0 ${-c} 0 Q 0 0 0 ${-c} Z`,fill:v,transform:`translate(${p.toFixed(1)} ${y.toFixed(1)})`});S.style.setProperty("--sns-dur",`${w.toFixed(2)}s`),S.style.setProperty("--sns-delay",`${M.toFixed(2)}s`),a.appendChild(S)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var Et=`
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
`.trim();function sr(e,t,s,i,r,n){let a=h(e,"g",{transform:`translate(${s} ${i})`,"shape-rendering":"crispEdges"}),d=[[-2,-6,4,2,n],[-4,-4,8,4,r],[-6,-2,12,2,r],[-4,0,8,2,r],[-2,2,4,2,"#991b1b"],[0,4,2,4,"#78350f"],[-2,-4,2,2,n]];for(let[u,m,C,x,b]of d)a.appendChild(h(e,"rect",{x:u,y:m,width:C,height:x,fill:b}));t.appendChild(a)}function $t(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-aut-warmth",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=(a,d,u,m,C)=>{let x=h(e.doc,"svg",{class:`sns-aut-warmth-corner sns-aut-warmth-${a}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});return sr(e.doc,x,d,u,m,C),x};return r.appendChild(n("tr",24,13,"#ea580c","#fbbf24")),r.appendChild(n("bl",12,23,"#dc2626","#fb923c")),r.appendChild(n("br",24,23,"#d97706","#fde68a")),t.appendChild(r),()=>{r.remove(),i()}}var At=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function rr(e){return e.length!==At.length?!1:e.every((t,s)=>t.trim().toLowerCase()===At[s])}var K={name:"autumn",mount(e,t){let s=[];H(e,t,"autumn"),s.push(e.injectStyles(Et));let i=R(e.resolveTargets(t.targets.leafCap??t.targets["leaf-cap"]),e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("leaf-cap"),e.getDataAttributeTargets("snow-cap")),r=R(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=R(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=R(e.resolveTargets(t.targets.leafGarland??t.targets["leaf-garland"]),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("leaf-garland"),e.getDataAttributeTargets("icicles")),d=R(e.resolveTargets(t.targets.warmth),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("warmth"),e.getDataAttributeTargets("frost")),u=R(e.resolveTargets(t.targets.amber),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("amber"),e.getDataAttributeTargets("frozen")),m=R(e.resolveTargets(t.targets.pumpkin),e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("pumpkin"),e.getDataAttributeTargets("santa-hat")),C=R(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),x=R(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),b=rr(t.lightColors)?We:t.lightColors;return i.forEach((o,g)=>{s.push(gt(e,o,t.zIndex,g))}),r.forEach((o,g)=>{s.push(xt(e,o,b,t.zIndex,g))}),n.forEach((o,g)=>{s.push(vt(e,o,t.zIndex,g))}),a.forEach((o,g)=>{s.push(yt(e,o,t.zIndex,g))}),d.forEach(o=>{s.push($t(e,o,t.zIndex))}),u.forEach(o=>{s.push(ht(e,o,t.zIndex))}),m.forEach(o=>{s.push(Ct(e,o,t.zIndex))}),C.forEach((o,g)=>{s.push(kt(e,o,t.zIndex,g))}),x.forEach(o=>{s.push(ft(e,o,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.leaves)&&s.push(mt(e,t.zIndex)),()=>{for(let o=s.length-1;o>=0;o--)s[o]();s.length=0}}};function ar(e,t,s,i){let r=e.getComputedStyle(t),n=Math.max(0,Math.min(s/2,i/2)),a=A(O(r.borderTopLeftRadius,0),0,n),d=A(O(r.borderTopRightRadius,0),0,n);return[a,d]}function or(e,t,s,i){if(e<s&&s>0){let r=s-e;return s-Math.sqrt(Math.max(0,s*s-r*r))}if(e>t-i&&i>0){let r=e-(t-i);return i-Math.sqrt(Math.max(0,i*i-r*r))}return 0}function ir(e,t,s,i,r){let a=Math.max(20,Math.round(e)),d=Math.max(16,Math.round(t)),u=a<=d+16,m=Math.min(u?d*.28:Math.max(s,i)*.72,10),C=u?a*.12:s>2?Math.max(0,s*.16):0,x=u?a*.12:i>2?Math.max(0,i*.16):0,b=Math.floor(C/2)*2,o=Math.ceil((a-x)/2)*2,g=Math.max(8,o-b),f=Math.max(4,Math.floor(g/2)),l=u?2:3,p=u?.5:Math.max(1.5,Math.round(g/92)+.5),y=u?0:r()*Math.PI*2,c=[];for(let $=0;$<f;$++){let k=($+.5)/f,P=Math.pow(Math.sin(k*Math.PI),.5),z=.5+.5*Math.sin(k*Math.PI*2*p+y),T=Math.round((.35+.65*z)*l*P);c.push(A(T,0,l))}for(let $=1;$<f;$++)c[$]>c[$-1]+1&&(c[$]=c[$-1]+1);for(let $=f-2;$>=0;$--)c[$]>c[$+1]+1&&(c[$]=c[$+1]+1);let w=["#dc2626","#dc2626","#ef4444","#ffffff","#f1f5f9","#ffffff"],M=[],v=-4,S=4;for(let $=0;$<f;$++){let k=b+$*2,P=k+2/2,z=or(A(P,0,a),a,s,i),T=Math.round(Math.min(z,m)/2)*2,D=c[$],Y=T-2-D*2,F=T+2;Y<v&&(v=Y),F>S&&(S=F),M.push({x:k,topY:T-2,stripeColor:w[$%w.length],snowRows:D})}let E=Math.ceil(Math.abs(v))+2,L=Math.ceil(S+E+2);return{segments:M,px:2,overhangTop:E,viewHeight:L}}function Lt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-candy-cap sns-still":"sns-xmas-candy-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-xmas-candy-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g");a.appendChild(d),a.appendChild(u),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0,g=x.height||b.offsetHeight||0;if(o<20||g<14)return;let[f,l]=ar(e.win,t,o,g),p=e.createRng(`xmas-candy-cap:${i}`),{segments:y,px:c,overhangTop:w,viewHeight:M}=ir(o,g,f,l,p);for(a.setAttribute("viewBox",`0 ${-w} ${o} ${M}`),a.style.left="0px",a.style.top=`${-w}px`,a.style.width=`${o}px`,a.style.height=`${M}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let v=0;v<y.length;v++){let S=y[v];d.appendChild(h(e.doc,"rect",{x:S.x,y:S.topY,width:c,height:c,fill:S.stripeColor}));let E=y[(v+1)%y.length]?.stripeColor??S.stripeColor;d.appendChild(h(e.doc,"rect",{x:S.x,y:S.topY+c,width:c,height:c,fill:E})),d.appendChild(h(e.doc,"rect",{x:S.x,y:S.topY+c*2,width:c,height:1,fill:S.stripeColor==="#ffffff"||S.stripeColor==="#f1f5f9"?"#fca5a5":"#991b1b"})),S.snowRows>0&&(u.appendChild(h(e.doc,"rect",{x:S.x,y:S.topY-S.snowRows*c,width:c,height:S.snowRows*c,fill:"#ffffff"})),u.appendChild(h(e.doc,"rect",{x:S.x,y:S.topY-c,width:c,height:c,fill:"#f1f5f9"})))}if(!e.reducedMotion&&o>=110){let v=Math.min(2,Math.max(1,Math.floor(o/220)));for(let S=0;S<v;S++){let E=y[Math.floor((.2+p()*.6)*y.length)];if(!E)continue;let L=h(e.doc,"rect",{class:"sns-xmas-snow-drop",x:E.x,y:E.topY+c*2,width:2,height:2,fill:"#ffffff"});L.style.setProperty("--sns-xmas-dur",`${(3+p()*2.2).toFixed(2)}s`),L.style.setProperty("--sns-xmas-delay",`${(-p()*4).toFixed(2)}s`),u.appendChild(L)}}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}function Z(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function Pt(e,t,s){let i=h(e,"svg",{class:`sns-xmas-edge-bough sns-xmas-edge-${t}${s?" sns-still":""}`,viewBox:"0 0 104 82",width:"104",height:"82",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",t==="right"?{transform:"translate(104 0) scale(-1 1)"}:{}),n=h(e,"g",{class:"sns-xmas-sway"});return Z(e,n,[[0,0,34,12,"#14532d"],[0,10,28,10,"#15803d"],[4,18,20,8,"#16a34a"],[28,4,28,10,"#14532d"],[32,10,26,8,"#15803d"],[38,16,20,6,"#16a34a"],[52,6,24,8,"#14532d"],[58,12,22,6,"#15803d"],[66,16,18,4,"#16a34a"],[78,18,14,4,"#22c55e"],[86,20,6,2,"#22c55e"],[4,22,18,14,"#14532d"],[6,32,16,12,"#15803d"],[8,42,12,10,"#16a34a"],[10,50,8,6,"#22c55e"],[12,54,4,4,"#22c55e"]]),Z(e,n,[[0,0,24,3,"#ffffff"],[28,4,16,3,"#ffffff"],[30,7,10,1,"#f1f5f9"],[54,6,14,3,"#ffffff"],[68,12,10,2,"#f1f5f9"]]),Z(e,n,[[10,6,10,8,"#dc2626"],[12,8,6,4,"#ef4444"],[12,6,2,2,"#fca5a5"],[24,6,10,8,"#dc2626"],[26,8,6,4,"#ef4444"],[26,6,2,2,"#fca5a5"],[20,8,4,6,"#991b1b"],[20,8,2,2,"#ef4444"],[16,14,4,12,"#dc2626"],[14,24,4,6,"#991b1b"],[24,14,4,12,"#dc2626"],[26,24,4,6,"#991b1b"],[16,26,2,2,"#facc15"],[26,26,2,2,"#facc15"]]),Z(e,n,[[38,12,5,5,"#dc2626"],[38,12,2,2,"#fca5a5"],[43,15,5,5,"#991b1b"],[43,15,2,2,"#ef4444"],[8,36,5,5,"#dc2626"],[8,36,2,2,"#fca5a5"],[14,40,5,5,"#ef4444"],[14,40,2,2,"#ffffff"]]),Z(e,n,[[56,20,2,6,"#ca8a04"],[54,26,6,2,"#fde047"],[52,28,10,8,"#facc15"],[54,26,6,12,"#facc15"],[54,28,2,2,"#ffffff"],[58,34,4,2,"#ca8a04"],[72,20,2,4,"#ca8a04"],[68,24,10,6,"#dc2626"],[70,22,6,10,"#ef4444"],[70,24,2,2,"#fca5a5"],[68,26,10,2,"#fde047"]]),Z(e,n,[[44,22,8,4,"#dc2626"],[46,22,4,4,"#ffffff"],[42,24,4,6,"#ef4444"],[48,26,4,4,"#ffffff"],[46,30,4,4,"#dc2626"],[44,34,4,4,"#ffffff"],[42,38,4,4,"#dc2626"],[40,42,4,4,"#ffffff"]]),r.appendChild(n),i.appendChild(r),i}function Rt(e,t,s){let i=t===e.doc.body||t===e.doc.documentElement,r=i?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=i?"sns-xmas-edge-nature sns-xmas-edge-nature-fixed":"sns-xmas-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s),n.appendChild(Pt(e.doc,"left",e.reducedMotion)),n.appendChild(Pt(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),r()}}function Tt(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-xmas-festive sns-still":"sns-xmas-festive",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=e.doc.createElement("span");return n.className="sns-xmas-festive-sheen",r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}function ke(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function _e(e,t){let s=h(e,"svg",{class:`sns-xmas-holly-corner sns-xmas-holly-${t}`,viewBox:"0 0 40 40",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",{transform:{tr:"translate(40 0) scale(-1 1)",bl:"translate(0 40) scale(1 -1)",br:"translate(40 40) scale(-1 -1)"}[t]});return ke(e,r,[[8,6,14,6,"#14532d"],[10,4,10,10,"#15803d"],[14,6,8,4,"#16a34a"],[20,6,4,4,"#14532d"],[24,8,4,2,"#15803d"],[12,8,10,2,"#22c55e"]]),ke(e,r,[[6,10,6,14,"#14532d"],[4,12,10,10,"#15803d"],[6,14,4,8,"#16a34a"],[6,22,4,4,"#14532d"],[8,26,2,4,"#15803d"],[8,14,2,10,"#22c55e"]]),ke(e,r,[[6,6,4,4,"#dc2626"],[6,6,2,2,"#fca5a5"],[10,10,4,4,"#991b1b"],[10,10,2,2,"#ef4444"],[4,10,4,4,"#ef4444"],[4,10,2,2,"#ffffff"]]),ke(e,r,[[18,16,2,2,"#facc15"],[16,18,6,2,"#fde047"],[18,20,2,2,"#fef08a"]]),s.appendChild(r),s}function zt(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");return r.className="sns-xmas-holly",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s),r.appendChild(_e(e.doc,"tr")),r.appendChild(_e(e.doc,"bl")),r.appendChild(_e(e.doc,"br")),t.appendChild(r),()=>{r.remove(),i()}}var lr=["#ef4444","#facc15","#22c55e","#fef9c3"];function dr(e,t=.52){let s=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!s)return"#1e293b";let i=parseInt(s[1],16),r=Math.max(0,Math.round((i>>16&255)*t)),n=Math.max(0,Math.round((i>>8&255)*t)),a=Math.max(0,Math.round((i&255)*t));return`#${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function pr(e){return e.length===_.length&&e.every((s,i)=>s.toLowerCase()===_[i].toLowerCase())||e.length===0?[...lr]:e}function hr(e,t,s){let r=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(r*.04)),a=Math.max(40,r-n*2),d=Math.max(1,Math.round(a/118)),u=a/d,m=4,C=[];for(let l=n;l<r-n;l+=2){let p=(l-n)%u/u,y=Math.sin(p*Math.PI)*m,c=Math.round(y/2)*2,w=(l-n)/2%3===1;C.push({x:l,y:c,needle:w})}let x=pr(t),b=A(r<360?32:36,28,42),o=Math.max(3,Math.floor(a/b)),g=a/o,f=[];for(let l=0;l<o;l++){let p=Math.round((n+g*(l+.5))/2)*2,y=(p-n)%u/u,c=Math.round(Math.sin(y*Math.PI)*m/2)*2,w=x[l%x.length];f.push({x:p,y:c,color:w,outline:dr(w,.5),duration:1.7+s()*1.3,delay:-(s()*3)})}return{width:r,height:26,wirePixels:C,bulbs:f}}function It(e,t,s,i,r){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-xmas-lights sns-still":"sns-xmas-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i);let d=h(e.doc,"svg",{class:"sns-xmas-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=h(e.doc,"g"),m=h(e.doc,"g");d.appendChild(u),d.appendChild(m),a.appendChild(d),t.appendChild(a);let C=b=>{let o=t,g=b.width||o.offsetWidth||0;if(g<48)return;let f=e.createRng(`xmas-lights:${r}`),l=hr(g,s,f);for(d.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),d.style.width=`${l.width}px`,d.style.height=`${l.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(let p of l.wirePixels)u.appendChild(h(e.doc,"rect",{x:p.x,y:p.y,width:2,height:2,fill:"#14532d"})),p.needle&&(u.appendChild(h(e.doc,"rect",{x:p.x,y:p.y+2,width:2,height:2,fill:"#15803d"})),u.appendChild(h(e.doc,"rect",{x:p.x,y:p.y-1,width:2,height:1,fill:"#16a34a"})));for(let p of l.bulbs){let y=h(e.doc,"g",{class:"sns-xmas-bulb-group",transform:`translate(${p.x} ${p.y})`});y.style.setProperty("--sns-xmas-dur",`${p.duration.toFixed(2)}s`),y.style.setProperty("--sns-xmas-delay",`${p.delay.toFixed(2)}s`),y.appendChild(h(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#ca8a04"})),y.appendChild(h(e.doc,"rect",{class:"sns-xmas-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:p.color,opacity:"0.34"})),y.appendChild(h(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:p.outline}));let c=h(e.doc,"g",{class:"sns-xmas-bulb"});c.appendChild(h(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:p.color})),c.appendChild(h(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:p.color})),c.appendChild(h(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.88)"})),y.appendChild(c),m.appendChild(y)}},x=e.observeResize(t,C);return()=>{x(),a.remove(),n()}}function ur(e,t){let s=t.documentElement.getAttribute("data-theme");if(s==="light")return!0;if(s==="dark")return!1;try{let i=e.getComputedStyle(t.body).backgroundColor,r=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(i);return r?.299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>180:!1}catch{return!1}}function Dt(e,t){if(e.reducedMotion)return()=>{};let s=e.doc.createElement("div");s.className="sns-xmas-magic-snow",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(50,t+20));let i=e.doc.createElement("canvas");i.className="sns-xmas-magic-snow-canvas",i.setAttribute("aria-hidden","true"),s.appendChild(i),e.doc.body.appendChild(s);let r=i.getContext("2d");if(!r)return s.remove(),()=>{};let n=e.createRng("xmas-magic-snow"),a=0,d=0,u=[],m=0,C=0,x=!1,b=f=>{let l=n(),p=l<.42?0:l<.8?1:2,y=n()<.28,c=y?p===0?1.4:p===1?2.1:2.8:p===0?1.5:p===1?2.4:3.5,w=y?20+p*12+n()*14:p===0?28+n()*18:p===1?45+n()*26:66+n()*32,M=p===0?.5+n()*.26:p===1?.72+n()*.2:.88+n()*.12;return{x:n()*a,y:f?-10-n()*24:n()*d,depth:p,radius:c,speedY:w,drift:12+p*6+n()*14,phase:n()*Math.PI*2,twinklePhase:n()*Math.PI*2,twinkleSpeed:2.2+n()*2.6,alpha:M,kind:y?"stardust":"snow",shape:n()<.62?"round":"pixel"}},o=()=>{let f=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,d=e.win.innerHeight||768,i.width=Math.round(a*f),i.height=Math.round(d*f),r.setTransform(f,0,0,f,0,0);let l=Math.max(58,Math.min(155,Math.round(a*d/9800)));if(u.length<l)for(;u.length<l;)u.push(b(!1));else u.length>l&&(u=u.slice(0,l))};o(),e.win.addEventListener("resize",o,{passive:!0});let g=f=>{if(x)return;C===0&&(C=f);let l=Math.min(.05,(f-C)/1e3);C=f;let p=Math.sin(f*3e-4)*15+Math.sin(f*74e-5)*6,y=ur(e.win,e.doc);r.clearRect(0,0,a,d);for(let c=0;c<u.length;c++){let w=u[c];if(w.y+=w.speedY*l,w.phase+=l*(.9+w.depth*.25),w.twinklePhase+=l*w.twinkleSpeed,w.x+=(Math.sin(w.phase)*w.drift+p*(.35+w.depth*.35))*l,w.y>d+12){u[c]=b(!0);continue}if(w.x<-12?w.x=a+12:w.x>a+12&&(w.x=-12),w.kind==="stardust"){let M=.55+.45*Math.sin(w.twinklePhase),v=Math.min(1,w.alpha*M);r.fillStyle=y?`rgba(202, 138, 4, ${v.toFixed(2)})`:`rgba(254, 240, 138, ${v.toFixed(2)})`;let S=Math.round(w.x),E=Math.round(w.y),L=Math.max(2,Math.round(w.radius));r.fillRect(S-L,E,L*2+1,1),r.fillRect(S,E-L,1,L*2+1),r.fillStyle=y?`rgba(250, 204, 21, ${(v*.9).toFixed(2)})`:`rgba(255, 255, 255, ${(v*.95).toFixed(2)})`,r.fillRect(S,E,1,1)}else{let M=y?`rgba(186, 220, 250, ${Math.min(1,w.alpha+.1).toFixed(2)})`:`rgba(255, 255, 255, ${w.alpha.toFixed(2)})`;if(w.shape==="round")r.beginPath(),r.arc(w.x,w.y,w.radius,0,Math.PI*2),r.fillStyle=M,r.fill();else{let v=Math.max(2,Math.round(w.radius*1.4));r.fillStyle=M,r.fillRect(Math.round(w.x),Math.round(w.y),v,v)}}}m=e.win.requestAnimationFrame(g)};return m=e.win.requestAnimationFrame(g),()=>{x=!0,e.win.cancelAnimationFrame(m),e.win.removeEventListener("resize",o),s.remove()}}var Yt=["bauble-red","bauble-gold","stocking","bauble-green","bauble-red","bauble-gold"];function fr(e,t){let s=Math.max(48,Math.round(e)),i=Math.min(18,Math.round(s*.06)),r=Math.max(24,s-i*2),n=A(Math.round(r/46),3,18),a=r/n,d=[],u=28;for(let m=0;m<n;m++){if(t()<.12&&n>4)continue;let C=Math.round(i+a*(m+.5)+(t()-.5)*a*.25),x=Math.round(6+t()*14),b=Yt[(m+Math.floor(t()*2))%Yt.length],o=x+(b==="stocking"?18:16);o>u&&(u=o),d.push({x:C,stringLen:x,kind:b,duration:3+t()*1.8,delay:-(t()*4)})}return{width:s,height:u+4,items:d}}function Ft(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function Ve(e,t,s,i,r,n){Ft(e,t,[[-2,s,4,2,"#facc15"],[-1,s-1,2,1,"#ca8a04"],[-4,s+2,8,8,r],[-6,s+4,12,4,r],[-2,s+2,4,8,i],[-4,s+4,8,4,i],[-6,s+5,12,2,n],[-4,s+3,2,2,"#ffffff"]])}function cr(e,t,s){Ft(e,t,[[-4,s,8,4,"#ffffff"],[-4,s+3,8,1,"#f1f5f9"],[-3,s+4,6,8,"#dc2626"],[-1,s+4,2,8,"#ef4444"],[2,s+4,1,8,"#991b1b"],[-3,s+10,10,4,"#dc2626"],[5,s+10,2,4,"#991b1b"],[-3,s+10,2,4,"#f1f5f9"],[4,s+11,2,2,"#ffffff"],[-1,s+6,2,2,"#fde047"]])}function Gt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-ornaments sns-still":"sns-xmas-ornaments",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-xmas-ornaments-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=m.width||t.offsetWidth||0;if(C<40)return;let x=e.createRng(`xmas-ornaments:${i}`),b=fr(C,x);for(a.setAttribute("viewBox",`0 0 ${b.width} ${b.height}`),a.style.height=`${b.height}px`;a.firstChild;)a.removeChild(a.firstChild);for(let o of b.items){let g=h(e.doc,"g",{class:"sns-xmas-ornament-sway",transform:`translate(${o.x} 0)`});g.style.setProperty("--sns-xmas-dur",`${o.duration.toFixed(2)}s`),g.style.setProperty("--sns-xmas-delay",`${o.delay.toFixed(2)}s`),g.appendChild(h(e.doc,"rect",{x:-.5,y:0,width:1,height:o.stringLen,fill:"#ca8a04"})),o.kind==="bauble-red"?Ve(e.doc,g,o.stringLen,"#ef4444","#991b1b","#fde047"):o.kind==="bauble-gold"?Ve(e.doc,g,o.stringLen,"#facc15","#ca8a04","#ffffff"):o.kind==="bauble-green"?Ve(e.doc,g,o.stringLen,"#22c55e","#14532d","#fca5a5"):cr(e.doc,g,o.stringLen),a.appendChild(g)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}function Nt(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-xmas-santa-hat sns-still":"sns-xmas-santa-hat",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s+1);let n=h(e.doc,"svg",{class:"sns-xmas-santa-hat-svg",viewBox:"0 0 42 36",width:"30",height:"26",focusable:"false","aria-hidden":"true"});return n.appendChild(h(e.doc,"path",{d:"M 5 23 C 7 10, 17 3, 28 7 C 32 8.4, 34 11.4, 34.5 15 L 29 16 C 27 11.5, 22.5 12.5, 24 23 Z",fill:"#dc2626"})),n.appendChild(h(e.doc,"path",{d:"M 10 19 C 12.5 11.5, 18.5 8, 25 9.8",fill:"none",stroke:"#fca5a5","stroke-width":"2","stroke-linecap":"round",opacity:"0.45"})),n.appendChild(h(e.doc,"path",{d:"M 23.5 23 C 23.5 15.5, 26 12.5, 30 14.5 L 25.5 23 Z",fill:"#991b1b"})),n.appendChild(h(e.doc,"rect",{x:"4",y:"18.8",width:"21",height:"2",rx:"1",fill:"#facc15"})),n.appendChild(h(e.doc,"rect",{x:"2",y:"20",width:"25",height:"8",rx:"4",fill:"#ffffff"})),n.appendChild(h(e.doc,"rect",{x:"3.5",y:"24.8",width:"22",height:"3",rx:"1.5",fill:"#f1f5f9"})),n.appendChild(h(e.doc,"circle",{cx:"34.2",cy:"16.5",r:"4.8",fill:"#ffffff"})),n.appendChild(h(e.doc,"circle",{cx:"34.8",cy:"17.8",r:"3",fill:"#f1f5f9",opacity:"0.8"})),n.appendChild(h(e.doc,"path",{class:"sns-xmas-hat-star",d:"M 14.5 13 L 15.8 16.4 L 19.4 16.6 L 16.6 18.8 L 17.5 22.2 L 14.5 20.2 L 11.5 22.2 L 12.4 18.8 L 9.6 16.6 L 13.2 16.4 Z",fill:"#facc15",stroke:"#ca8a04","stroke-width":"0.6"})),r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}var Ee=[{box:"#dc2626",ribbon:"#fde047",shade:"#991b1b"},{box:"#16a34a",ribbon:"#fef08a",shade:"#14532d"},{box:"#facc15",ribbon:"#dc2626",shade:"#ca8a04"}];function mr(e,t){let s=Math.max(320,Math.round(e)),i=22,r=96,n=r-i,a=8,d=Math.ceil(s/a)+1,u=[],m=2;for(let f=0;f<d;f++){let l=Math.sin(f/d*Math.PI*3.5),p=t();p<.25?m=Math.max(0,m-1):p>.72&&(m=Math.min(6,m+1));let y=Math.round(Math.max(0,l)*2);u.push({x:f*a,w:a,h:Math.min(14,(m+y)*2)})}let C=A(Math.floor(s/80),5,20),x=s/C,b=[],o=!1,g=!1;for(let f=0;f<C;f++){let l=x*f+x*(.24+t()*.52),y=Math.abs(l/s-.5)*2>.76,c;if(!o&&f===Math.floor(C*.45))c="snowman",o=!0;else if(!g&&f===Math.floor(C*.72))c="reindeer",g=!0;else{let M=t();M<.36?c="tree":M<.62?c="gifts":M<.84?c="candy-cane":c="reindeer"}let w=c==="tree"?.92+t()*.26:c==="snowman"||c==="reindeer"?.94+t()*.14:.9+t()*.22;b.push({kind:c,x:Math.round(l),scale:Number(w.toFixed(2)),variant:Math.floor(t()*3),far:y})}return{width:s,height:r,groundY:n,groundSteps:u,props:b}}function Q(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function gr(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-xmas-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});Q(e,a,[[-16,-2,32,2,"rgba(15, 23, 42, 0.14)"],[-4,-10,8,10,"#5c3a21"],[-2,-10,2,10,"#7c4f2c"],[2,-8,2,8,"#3e2614"],[-18,-14,36,4,"#14532d"],[-16,-18,32,4,"#15803d"],[-14,-22,28,4,"#16a34a"],[-12,-22,6,2,"#22c55e"],[-16,-18,8,2,"#ffffff"],[8,-18,8,2,"#ffffff"],[-14,-26,28,4,"#14532d"],[-12,-30,24,4,"#15803d"],[-10,-34,20,4,"#16a34a"],[-12,-30,6,2,"#ffffff"],[6,-30,6,2,"#ffffff"],[-10,-38,20,4,"#14532d"],[-8,-42,16,4,"#15803d"],[-6,-46,12,4,"#16a34a"],[-8,-42,5,2,"#ffffff"],[3,-42,5,2,"#ffffff"],[-6,-50,12,4,"#15803d"],[-4,-54,8,4,"#16a34a"],[-2,-58,4,4,"#22c55e"],[-10,-16,6,1,"#fde047"],[-2,-14,6,1,"#facc15"],[4,-16,6,1,"#fde047"],[-6,-28,6,1,"#fde047"],[2,-26,6,1,"#facc15"],[-4,-40,8,1,"#fde047"],[-10,-19,3,3,"#ef4444"],[0,-18,3,3,"#facc15"],[10,-20,3,3,"#fca5a5"],[-6,-31,3,3,"#facc15"],[4,-31,3,3,"#dc2626"],[-2,-43,3,3,"#ef4444"],[3,-49,2,2,"#fef08a"]]),r===0&&Q(e,a,[[10,-8,8,8,"#dc2626"],[13,-8,2,8,"#fde047"],[10,-5,8,2,"#fde047"]]);let d=h(e,"g",{class:"sns-xmas-star-twinkle"});return Q(e,d,[[-2,-64,4,4,"#facc15"],[-5,-62,10,2,"#fde047"],[-1,-67,2,10,"#fef08a"]]),a.appendChild(d),a}function br(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-xmas-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=Ee[r%Ee.length],u=Ee[(r+1)%Ee.length];return Q(e,a,[[-11,-2,22,2,"rgba(15, 23, 42, 0.14)"],[-9,-12,18,12,d.box],[-10,-14,20,4,d.box],[6,-10,3,10,d.shade],[-1.5,-14,3,14,d.ribbon],[-9,-7,18,2.5,d.ribbon],[-6,-22,12,8,u.box],[-7,-24,14,3,u.box],[4,-21,2,7,u.shade],[-1,-24,2,10,u.ribbon],[-6,-19,12,2,u.ribbon],[-4,-27,3,3,u.ribbon],[1,-27,3,3,u.ribbon],[-1,-26,2,2,"#ffffff"]]),a}function yr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-xmas-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return Q(e,n,[[-6,-2,12,2,"rgba(15, 23, 42, 0.12)"],[-2,-22,4,4,"#dc2626"],[-2,-18,4,4,"#ffffff"],[-2,-14,4,4,"#ef4444"],[-2,-10,4,4,"#f1f5f9"],[-2,-6,4,4,"#dc2626"],[-2,-2,4,2,"#ffffff"],[0,-26,8,4,"#ef4444"],[2,-26,4,4,"#ffffff"],[6,-22,4,4,"#dc2626"],[6,-18,4,2,"#ffffff"],[-5,-15,3,3,"#dc2626"],[2,-15,3,3,"#dc2626"],[-1,-14,2,2,"#fde047"]]),n}function wr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-xmas-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return Q(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.14)"],[-9,-12,18,10,"#f1f5f9"],[-7,-14,14,2,"#ffffff"],[-7,-2,14,2,"#cbd5e1"],[-1,-10,2,2,"#0f172a"],[-1,-6,2,2,"#0f172a"],[-15,-20,7,2,"#78350f"],[-17,-22,2,2,"#78350f"],[8,-20,7,2,"#78350f"],[15,-22,2,2,"#78350f"],[-7,-24,14,10,"#ffffff"],[-5,-26,10,2,"#f1f5f9"],[-6,-26,12,3,"#dc2626"],[2,-23,3,7,"#991b1b"],[2,-17,3,1,"#fde047"],[-5,-36,10,10,"#ffffff"],[-3,-32,2,2,"#0f172a"],[2,-32,2,2,"#0f172a"],[0,-29,5,2,"#f97316"],[-7,-38,14,2,"#1e293b"],[-5,-46,10,8,"#0f172a"],[-5,-40,10,2,"#dc2626"],[-1,-40,2,2,"#facc15"]]),n}function xr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-xmas-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return Q(e,n,[[-10,-2,22,2,"rgba(15, 23, 42, 0.14)"],[-7,-10,3,10,"#78350f"],[-2,-9,3,9,"#92400e"],[4,-10,3,10,"#78350f"],[8,-9,3,9,"#92400e"],[-7,-2,3,2,"#3e2614"],[-2,-2,3,2,"#3e2614"],[4,-2,3,2,"#3e2614"],[8,-2,3,2,"#3e2614"],[-9,-18,20,9,"#92400e"],[-7,-20,16,2,"#b45309"],[-12,-18,3,3,"#ffffff"],[6,-26,6,9,"#92400e"],[5,-31,10,7,"#b45309"],[9,-29,2,2,"#0f172a"],[14,-28,3,3,"#ef4444"],[14,-28,1,1,"#fca5a5"],[6,-20,7,2,"#dc2626"],[11,-18,2,2,"#facc15"],[6,-35,2,4,"#5c3a21"],[4,-37,2,2,"#5c3a21"],[8,-37,2,2,"#5c3a21"],[10,-35,2,4,"#5c3a21"],[12,-37,2,2,"#5c3a21"]]),n}function Ot(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-scene sns-xmas-scene-overlay sns-still":"sns-xmas-scene sns-xmas-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-xmas-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||800;if(x<80)return;let b=e.createRng(`xmas-scene:${i}`),o=mr(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=h(e.doc,"g");for(let l of o.props)l.kind==="tree"?g.appendChild(gr(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="gifts"?g.appendChild(br(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="candy-cane"?g.appendChild(yr(e.doc,l.x,o.groundY+2,l.scale,l.far)):l.kind==="snowman"?g.appendChild(wr(e.doc,l.x,o.groundY+2,l.scale,l.far)):g.appendChild(xr(e.doc,l.x,o.groundY+2,l.scale,l.far));a.appendChild(g);let f=h(e.doc,"g");f.appendChild(h(e.doc,"rect",{x:0,y:o.groundY,width:o.width,height:o.height-o.groundY,fill:"#f1f5f9"}));for(let l of o.groundSteps)l.h>0&&(f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h,width:l.w,height:l.h+2,fill:"#ffffff"})),f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h+2,width:l.w,height:2,fill:"#e2e8f0"})));f.appendChild(h(e.doc,"rect",{x:0,y:o.height-4,width:o.width,height:4,fill:"#cbd5e1"})),a.appendChild(f)},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}function Ht(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-xmas-sparkles sns-still":"sns-xmas-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,s));let a=h(e.doc,"svg",{class:"sns-xmas-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||0,b=m.height||C.offsetHeight||0;if(x<40||b<24)return;let o=e.createRng(`xmas-sparkles:${i}`),g=A(Math.round(x*b/21e3),4,14);for(a.setAttribute("viewBox",`0 0 ${x} ${b}`);a.firstChild;)a.removeChild(a.firstChild);let f=["#facc15","#fde047","#fef08a","#ffffff"];for(let l=0;l<g;l++){let p=o(),y,c;p<.36?(y=18+o()*(x-36),c=10+o()*Math.min(48,b*.25)):p<.68?(y=14+o()*Math.min(90,x*.16),c=18+o()*(b-36)):(y=x-14-o()*Math.min(90,x*.16),c=18+o()*(b-36));let w=3.2+o()*4,M=2.4+o()*2.5,v=-(o()*4.5),S=f[Math.floor(o()*f.length)],E=h(e.doc,"path",{class:"sns-xmas-sparkle",d:`M 0 ${-w} Q 0 0 ${w} 0 Q 0 0 0 ${w} Q 0 0 ${-w} 0 Q 0 0 0 ${-w} Z`,fill:S,transform:`translate(${y.toFixed(1)} ${c.toFixed(1)})`});E.style.setProperty("--sns-xmas-dur",`${M.toFixed(2)}s`),E.style.setProperty("--sns-xmas-delay",`${v.toFixed(2)}s`),a.appendChild(E)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var Bt=`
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
`.trim();var J={name:"christmas",mount(e,t){let s=[];H(e,t,"christmas"),s.push(e.injectStyles(Bt));let i=R(e.resolveTargets(t.targets.candyCap),e.resolveTargets(t.targets["candy-cap"]),e.resolveTargets(t.targets.snowCap),e.resolveTargets(t.targets["snow-cap"]),e.getDataAttributeTargets("candy-cap"),e.getDataAttributeTargets("snow-cap")),r=R(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=R(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=R(e.resolveTargets(t.targets.ornaments),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("ornaments"),e.getDataAttributeTargets("icicles")),d=R(e.resolveTargets(t.targets.holly),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("holly"),e.getDataAttributeTargets("frost")),u=R(e.resolveTargets(t.targets.festive),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("festive"),e.getDataAttributeTargets("frozen")),m=R(e.resolveTargets(t.targets.santaHat),e.resolveTargets(t.targets["santa-hat"]),e.getDataAttributeTargets("santa-hat")),C=R(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),x=R(e.resolveTargets(t.targets.edgeNature),e.resolveTargets(t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return i.forEach((b,o)=>{s.push(Lt(e,b,t.zIndex,o))}),r.forEach((b,o)=>{s.push(It(e,b,t.lightColors,t.zIndex,o))}),n.forEach((b,o)=>{s.push(Ot(e,b,t.zIndex,o))}),a.forEach((b,o)=>{s.push(Gt(e,b,t.zIndex,o))}),d.forEach(b=>{s.push(zt(e,b,t.zIndex))}),u.forEach(b=>{s.push(Tt(e,b,t.zIndex))}),m.forEach(b=>{s.push(Nt(e,b,t.zIndex))}),C.forEach((b,o)=>{s.push(Ht(e,b,t.zIndex,o))}),x.forEach(b=>{s.push(Rt(e,b,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.magicSnow)&&s.push(Dt(e,t.zIndex)),()=>{for(let b=s.length-1;b>=0;b--)s[b]();s.length=0}}};var Wt=["#f97316","#a855f7","#fb923c","#84cc16"];function Cr(e,t,s,i,r,n){let a=Math.max(2,Math.round(i*2)),d=Math.round(t),u=Math.round(s);e.fillStyle=`rgba(30, 27, 75, ${n.toFixed(2)})`,e.fillRect(d-a,u,a*2,a*2),e.fillRect(d-a,u-a,Math.max(1,a*.5),a),e.fillRect(d+a*.5,u-a,Math.max(1,a*.5),a),r?(e.fillRect(d-a*3,u-a,a*2,a*2),e.fillRect(d-a*4,u-a*2,a,a*2),e.fillRect(d+a,u-a,a*2,a*2),e.fillRect(d+a*3,u-a*2,a,a*2)):(e.fillRect(d-a*3,u+a*.5,a*2,a*2),e.fillRect(d-a*4,u+a*1.5,a,a*1.5),e.fillRect(d+a,u+a*.5,a*2,a*2),e.fillRect(d+a*3,u+a*1.5,a,a*1.5)),e.fillStyle=`rgba(251, 146, 60, ${Math.min(1,n+.15).toFixed(2)})`,e.fillRect(d-a*.5,u+a*.5,Math.max(1,Math.floor(a*.4)),Math.max(1,Math.floor(a*.4))),e.fillRect(d+a*.2,u+a*.5,Math.max(1,Math.floor(a*.4)),Math.max(1,Math.floor(a*.4)))}function _t(e,t){if(e.reducedMotion)return()=>{};let s=e.doc.createElement("div");s.className="sns-hal-bats",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(50,t+20));let i=e.doc.createElement("canvas");i.className="sns-hal-bats-canvas",i.setAttribute("aria-hidden","true"),s.appendChild(i),e.doc.body.appendChild(s);let r=i.getContext("2d");if(!r)return s.remove(),()=>{};let n=e.createRng("hal-bats"),a=0,d=0,u=[],m=[],C=0,x=0,b=!1,o=p=>{let y=n()>.5?1:-1,c=40+n()*Math.max(160,d*.65),w=.8+n()*.9;return{x:p?y>0?-30:a+30:n()*a,y:c,vx:y*(48+n()*54),baseY:c,amp:10+n()*20,freq:1.2+n()*1.4,phase:n()*Math.PI*2,flapSpeed:6.5+n()*4.5,scale:w,alpha:.55+n()*.35}},g=p=>({x:n()*a,y:p?d+8+n()*24:n()*d,vx:(n()-.5)*18,vy:-(16+n()*28),size:n()>.45?3:2,color:Wt[Math.floor(n()*Wt.length)],phase:n()*Math.PI*2,alpha:.35+n()*.55}),f=()=>{let p=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,d=e.win.innerHeight||768,i.width=Math.round(a*p),i.height=Math.round(d*p),r.setTransform(p,0,0,p,0,0);let y=Math.max(6,Math.min(18,Math.round(a/120)));if(u.length<y)for(;u.length<y;)u.push(o(!1));else u.length>y&&(u=u.slice(0,y));let c=Math.max(24,Math.min(64,Math.round(a*d/22e3)));if(m.length<c)for(;m.length<c;)m.push(g(!1));else m.length>c&&(m=m.slice(0,c))};f(),e.win.addEventListener("resize",f,{passive:!0});let l=p=>{if(b)return;x===0&&(x=p);let y=Math.min(.05,(p-x)/1e3);x=p,r.clearRect(0,0,a,d);for(let c=0;c<m.length;c++){let w=m[c];if(w.phase+=y*1.8,w.x+=(w.vx+Math.sin(w.phase)*10)*y,w.y+=w.vy*y,w.y<-12){m[c]=g(!0);continue}w.x<-12?w.x=a+12:w.x>a+12&&(w.x=-12);let M=.65+.35*Math.sin(w.phase*1.5);r.globalAlpha=w.alpha*M,r.fillStyle=w.color,r.fillRect(Math.round(w.x),Math.round(w.y),w.size,w.size)}r.globalAlpha=1;for(let c=0;c<u.length;c++){let w=u[c];if(w.x+=w.vx*y,w.phase+=y*w.freq,w.y=w.baseY+Math.sin(w.phase)*w.amp,w.vx>0&&w.x>a+40||w.vx<0&&w.x<-40){u[c]=o(!0);continue}let M=Math.sin(p*.001*w.flapSpeed+w.phase)>0;Cr(r,w.x,w.y,w.scale,M,w.alpha)}C=e.win.requestAnimationFrame(l)};return C=e.win.requestAnimationFrame(l),()=>{b=!0,e.win.cancelAnimationFrame(C),e.win.removeEventListener("resize",f),s.remove()}}function Mr(e,t){let s=Math.max(40,Math.round(e)),i=Math.min(18,s*.06),r=Math.max(24,s-i*2),n=A(Math.round(r/46),2,16),a=r/n,d=[],u=18;for(let m=0;m<n;m++){if(t()<.16&&n>2)continue;let C=t()>.35,x=Math.round(12+t()*(C?22:14));u=Math.max(u,x+(C?10:4)),d.push({x:Math.round(i+m*a+a*(.2+t()*.6)),length:x,hasSpider:C,duration:2.8+t()*2.2,delay:-(t()*3.5)})}return{width:s,height:Math.ceil(u+6),drips:d}}function Vt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-cobwebs sns-still":"sns-hal-cobwebs",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-hal-cobwebs-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g");a.appendChild(d),n.appendChild(a),t.appendChild(n);let u=C=>{let x=t,b=C.width||x.offsetWidth||0;if(b<40)return;let o=e.createRng(`hal-cobwebs:${i}`),g=Mr(b,o);for(a.setAttribute("viewBox",`0 0 ${g.width} ${g.height}`),a.style.height=`${g.height}px`;d.firstChild;)d.removeChild(d.firstChild);d.appendChild(h(e.doc,"rect",{x:Math.min(12,g.width*.04),y:0,width:Math.max(16,g.width-Math.min(24,g.width*.08)),height:1,fill:"#e2e8f0",opacity:"0.45"}));for(let f of g.drips){let l=h(e.doc,"g",{class:"sns-hal-spider-bob"});if(l.style.setProperty("--sns-dur",`${f.duration.toFixed(2)}s`),l.style.setProperty("--sns-delay",`${f.delay.toFixed(2)}s`),l.appendChild(h(e.doc,"rect",{x:f.x,y:0,width:1,height:f.length,fill:"#e2e8f0",opacity:"0.75"})),f.hasSpider){let p=f.length,y=[[-5,p-2,2,1],[-4,p-1,2,1],[-5,p+1,2,1],[-4,p+2,2,1],[4,p-2,2,1],[3,p-1,2,1],[4,p+1,2,1],[3,p+2,2,1]];for(let[c,w,M,v]of y)l.appendChild(h(e.doc,"rect",{x:f.x+c,y:w,width:M,height:v,fill:"#1f2937"}));l.appendChild(h(e.doc,"rect",{x:f.x-2,y:p-2,width:5,height:5,fill:"#0f172a"})),l.appendChild(h(e.doc,"rect",{x:f.x-1,y:p+1,width:1,height:1,fill:"#a3e635"})),l.appendChild(h(e.doc,"rect",{x:f.x+1,y:p+1,width:1,height:1,fill:"#a3e635"}))}else l.appendChild(h(e.doc,"rect",{x:f.x-1,y:f.length,width:3,height:3,fill:"#e2e8f0",opacity:"0.7"}));d.appendChild(l)}},m=e.observeResize(t,u);return()=>{m(),n.remove(),r()}}function Ue(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function Ut(e,t,s){let i=h(e,"svg",{class:`sns-hal-edge-corner sns-hal-edge-${t}${s?" sns-still":""}`,viewBox:"0 0 104 82",width:"104",height:"82",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",t==="right"?{transform:"translate(104 0) scale(-1 1)"}:{}),n=h(e,"g",{stroke:"#e2e8f0","stroke-width":"1",fill:"none",opacity:"0.42"}),a=[[0,0,82,10],[0,0,68,34],[0,0,50,54],[0,0,28,68],[0,0,8,76]];for(let[m,C,x,b]of a)n.appendChild(h(e,"line",{x1:m,y1:C,x2:x,y2:b}));let d=["M 22 3 Q 19 10, 19 10 Q 14 15, 14 15 Q 8 19, 8 19 Q 2 22, 2 22","M 44 6 Q 38 19, 38 19 Q 28 29, 28 29 Q 16 37, 16 37 Q 4 42, 4 42","M 66 8 Q 56 28, 56 28 Q 41 44, 41 44 Q 23 56, 23 56 Q 6 62, 6 62"];for(let m of d)n.appendChild(h(e,"path",{d:m}));r.appendChild(n);let u=h(e,"g",{class:"sns-hal-sway"});return Ue(e,u,[[0,0,16,6,"#1f2937"],[14,4,16,4,"#1f2937"],[28,6,18,4,"#0f172a"],[44,8,14,4,"#1f2937"],[56,10,12,2,"#0f172a"],[66,8,10,2,"#1f2937"],[74,6,8,2,"#334155"],[4,2,10,2,"#3b0764"],[20,6,8,2,"#581c87"],[36,8,8,2,"#3b0764"],[14,8,4,12,"#0f172a"],[16,18,4,10,"#1f2937"],[18,26,2,10,"#0f172a"],[20,22,8,2,"#1f2937"],[26,20,6,2,"#334155"],[46,12,4,8,"#0f172a"],[48,18,4,6,"#1f2937"],[52,20,6,2,"#0f172a"]]),Ue(e,u,[[62,12,1,18,"#e2e8f0"],[59,30,7,5,"#0f172a"],[57,29,2,1,"#1f2937"],[66,29,2,1,"#1f2937"],[57,34,2,1,"#1f2937"],[66,34,2,1,"#1f2937"],[60,33,1,1,"#f97316"],[64,33,1,1,"#f97316"]]),Ue(e,u,[[30,0,8,6,"#0f172a"],[26,-2,6,6,"#0f172a"],[24,0,2,2,"#f97316"],[28,0,1,1,"#a3e635"],[36,2,6,4,"#1e1b4b"],[30,6,2,2,"#0f172a"],[34,6,2,2,"#0f172a"]]),r.appendChild(u),i.appendChild(r),i}function Qt(e,t,s){let i=t===e.doc.body||t===e.doc.documentElement,r=i?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=i?"sns-hal-edge-nature sns-hal-edge-nature-fixed":"sns-hal-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s),n.appendChild(Ut(e.doc,"left",e.reducedMotion)),n.appendChild(Ut(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),r()}}function vr(e,t,s,i){let r=e.getComputedStyle(t),n=Math.max(0,Math.min(s/2,i/2)),a=A(O(r.borderTopLeftRadius,0),0,n),d=A(O(r.borderTopRightRadius,0),0,n);return[a,d]}function Sr(e,t,s,i){if(e<s&&s>0){let r=s-e;return s-Math.sqrt(Math.max(0,s*s-r*r))}if(e>t-i&&i>0){let r=e-(t-i);return i-Math.sqrt(Math.max(0,i*i-r*r))}return 0}function kr(e,t,s,i,r){let a=Math.max(20,Math.round(e)),d=Math.max(16,Math.round(t)),u=a<=d+16,m=Math.min(u?d*.28:Math.max(s,i)*.72,10),C=u?a*.12:s>2?Math.max(0,s*.16):0,x=u?a*.12:i>2?Math.max(0,i*.16):0,b=Math.floor(C/2)*2,o=Math.ceil((a-x)/2)*2,g=Math.max(8,o-b),f=Math.max(4,Math.floor(g/2)),l=3,p=r()*Math.PI*2,y=[];for(let $=0;$<f;$++){let k=($+.5)/f,P=Math.pow(Math.sin(k*Math.PI),.45),z=.45+.55*Math.sin(k*Math.PI*2*1.8+p),T=Math.round((.4+.6*z)*l*(.45+.55*P));y.push(A(T,1,l))}for(let $=1;$<f;$++)y[$]>y[$-1]+1&&(y[$]=y[$-1]+1);for(let $=f-2;$>=0;$--)y[$]>y[$+1]+1&&(y[$]=y[$+1]+1);let c=new Array(f).fill(1),w=u?1:A(Math.floor(f/12),2,14);for(let $=0;$<w;$++){let k=Math.floor(($+.25+r()*.5)/w*f),P=3+Math.floor(r()*(u?3:5));k>=1&&k<f-1&&(c[k]=Math.max(c[k],P),k-1>=0&&(c[k-1]=Math.max(c[k-1],Math.max(2,P-2))),k+1<f&&(c[k+1]=Math.max(c[k+1],Math.max(2,P-2))))}f>=4&&(y[0]=Math.min(y[0],1),y[f-1]=Math.min(y[f-1],1),c[0]=1,c[f-1]=1);let M=[],v=0,S=2;for(let $=0;$<f;$++){let k=b+$*2,P=k+2/2,z=Sr(A(P,0,a),a,s,i),T=Math.round(Math.min(z,m)/2)*2,D=T-y[$]*2,Y=T+c[$]*2;D<v&&(v=D),Y>S&&(S=Y),M.push({x:k,topY:D,bottomY:Y,dripRows:c[$]})}let E=Math.ceil(Math.abs(v))+2,L=Math.ceil(S+E+2);return{cols:M,px:2,overhangTop:E,viewHeight:L}}function Xt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-goo-cap sns-still":"sns-hal-goo-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-hal-goo-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g"),m=h(e.doc,"g");a.appendChild(d),a.appendChild(u),a.appendChild(m),n.appendChild(a),t.appendChild(n);let C=b=>{let o=t,g=b.width||o.offsetWidth||0,f=b.height||o.offsetHeight||0;if(g<20||f<14)return;let[l,p]=vr(e.win,t,g,f),y=e.createRng(`hal-goo-cap:${i}`),c=i%2===1,{cols:w,px:M,overhangTop:v,viewHeight:S}=kr(g,f,l,p,y),E=c?"#84cc16":"#7e22ce",L=c?"#4d7c0f":"#3b0764",$=c?"#a3e635":"#a855f7",k=c?"#a3e635":"#c084fc";for(a.setAttribute("viewBox",`0 ${-v} ${g} ${S}`),a.style.left="0px",a.style.top=`${-v}px`,a.style.width=`${g}px`,a.style.height=`${S}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(let P of w)d.appendChild(h(e.doc,"rect",{x:P.x,y:P.topY,width:M,height:P.bottomY-P.topY,fill:E})),u.appendChild(h(e.doc,"rect",{x:P.x,y:P.bottomY-M,width:M,height:M,fill:L})),m.appendChild(h(e.doc,"rect",{x:P.x,y:P.topY,width:M,height:M,fill:$}));if(!e.reducedMotion&&g>=90){let P=w.filter(T=>T.dripRows>=4),z=Math.min(3,Math.max(1,P.length>0?Math.floor(g/180):0));for(let T=0;T<z;T++){let D=P[Math.floor(y()*P.length)];if(!D)continue;let Y=h(e.doc,"rect",{class:"sns-hal-goo-drip",x:D.x,y:D.bottomY,width:M,height:3,fill:k});Y.style.setProperty("--sns-dur",`${(3.6+y()*2.4).toFixed(2)}s`),Y.style.setProperty("--sns-delay",`${(-y()*4.5).toFixed(2)}s`),m.appendChild(Y)}}},x=e.observeResize(t,C);return()=>{x(),n.remove(),r()}}var Er=["#f97316","#a855f7","#84cc16","#fde047"];function $r(e){return!e||e.length!==_.length?!1:e.every((t,s)=>t.toLowerCase()===_[s].toLowerCase())}function Ar(e,t=.45){let s=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!s)return"#1e1b4b";let i=parseInt(s[1],16),r=Math.max(0,Math.round((i>>16&255)*t)),n=Math.max(0,Math.round((i>>8&255)*t)),a=Math.max(0,Math.round((i&255)*t));return`#${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function Lr(e,t,s){let r=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(r*.04)),a=Math.max(40,r-n*2),d=t.length===0||$r(t)?Er:t,u=Math.max(1,Math.round(a/116)),m=a/u,C=4,x=[];for(let l=n;l<r-n;l+=2){let p=(l-n)%m/m,y=Math.round(Math.sin(p*Math.PI)*C/2)*2;x.push({x:l,y})}let b=A(r<360?34:38,30,44),o=Math.max(3,Math.floor(a/b)),g=a/o,f=[];for(let l=0;l<o;l++){let p=Math.round((n+g*(l+.5))/2)*2,y=(p-n)%m/m,c=Math.round(Math.sin(y*Math.PI)*C/2)*2,w=d[l%d.length];f.push({x:p,y:c,color:w,outline:Ar(w,.45),duration:1.8+s()*1.8,delay:-(s()*3.5)})}return{width:r,height:24,wirePixels:x,bulbs:f}}function qt(e,t,s,i,r){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-hal-lights sns-still":"sns-hal-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i);let d=h(e.doc,"svg",{class:"sns-hal-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=h(e.doc,"g"),m=h(e.doc,"g");d.appendChild(u),d.appendChild(m),a.appendChild(d),t.appendChild(a);let C=b=>{let o=t,g=b.width||o.offsetWidth||0;if(g<48)return;let f=e.createRng(`hal-lights:${r}`),l=Lr(g,s,f);for(d.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),d.style.width=`${l.width}px`,d.style.height=`${l.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(let p of l.wirePixels)u.appendChild(h(e.doc,"rect",{x:p.x,y:p.y,width:2,height:2,fill:"#1f2937"}));for(let p of l.bulbs){let y=h(e.doc,"g",{class:"sns-hal-bulb-group",transform:`translate(${p.x} ${p.y})`});y.style.setProperty("--sns-dur",`${p.duration.toFixed(2)}s`),y.style.setProperty("--sns-delay",`${p.delay.toFixed(2)}s`),y.appendChild(h(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#0f172a"})),y.appendChild(h(e.doc,"rect",{class:"sns-hal-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:p.color,opacity:"0.3"})),y.appendChild(h(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:p.outline}));let c=h(e.doc,"g",{class:"sns-hal-bulb"});c.appendChild(h(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:p.color})),c.appendChild(h(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:p.color})),c.appendChild(h(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(248,250,252,0.85)"})),y.appendChild(c),m.appendChild(y)}},x=e.observeResize(t,C);return()=>{x(),a.remove(),n()}}function Pr(e,t){let s=Math.max(320,Math.round(e)),i=20,r=92,n=r-i,a=8,d=Math.ceil(s/a)+1,u=[],m=2;for(let f=0;f<d;f++){let l=t();l<.28?m=Math.max(0,m-1):l>.72&&(m=Math.min(5,m+1)),u.push({x:f*a,w:a,h:m*2})}let C=A(Math.floor(s/74),5,24),x=s/C,b=[],o=!1,g=!1;for(let f=0;f<C;f++){let l=x*f+x*(.2+t()*.6),y=Math.abs(l/s-.5)*2>.78,c;if(!o&&f===Math.floor(C*.52))c="cat",o=!0;else if(!g&&f===Math.floor(C*.28))c="ghost",g=!0;else{let M=t();M<.22?c="deadTree":M<.42?c="pumpkin":M<.62?c="gravestone":M<.8?c="fence":c="ghost"}let w=c==="deadTree"?.92+t()*.25:c==="pumpkin"?.9+t()*.25:.9+t()*.18;b.push({kind:c,x:Math.round(l),scale:Number(w.toFixed(2)),variant:Math.floor(t()*4),far:y})}return{width:s,height:r,groundY:n,groundSteps:u,props:b}}function X(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function Rr(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${s}) scale(${i*(r%2===0?1:-1)} ${i})`});return X(e,a,[[-12,-2,24,2,"rgba(15, 23, 42, 0.35)"],[-5,-10,10,10,"#1f2937"],[-3,-10,2,10,"#3b0764"],[-4,-22,8,12,"#0f172a"],[-2,-22,2,12,"#1f2937"],[-2,-36,6,14,"#0f172a"],[0,-44,4,8,"#1f2937"],[-12,-26,8,3,"#0f172a"],[-16,-32,6,3,"#1f2937"],[-18,-38,3,6,"#0f172a"],[-10,-34,3,6,"#0f172a"],[4,-30,10,3,"#0f172a"],[12,-36,6,3,"#1f2937"],[16,-42,3,6,"#0f172a"],[-8,-44,8,3,"#1f2937"],[-10,-50,3,6,"#0f172a"],[4,-46,6,3,"#0f172a"],[8,-52,3,6,"#1f2937"],...r===0?[[-1,-18,2,2,"#fde047"],[2,-18,2,2,"#fde047"]]:[]]),a}function Tr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-hal-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return X(e,n,[[-16,-16,32,2,"#1f2937"],[-16,-8,32,2,"#1f2937"],[-14,-22,2,22,"#0f172a"],[-15,-24,4,2,"#334155"],[-7,-20,2,20,"#0f172a"],[-8,-22,4,2,"#334155"],[0,-22,2,22,"#0f172a"],[-1,-24,4,2,"#334155"],[7,-20,2,20,"#0f172a"],[6,-22,4,2,"#334155"],[14,-22,2,22,"#0f172a"],[13,-24,4,2,"#334155"]]),n}function zr(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});X(e,a,[[-10,-2,20,2,"rgba(15, 23, 42, 0.32)"],[-1,-18,3,4,"#4ade80"],[1,-20,2,2,"#166534"],[-9,-12,18,10,"#ea580c"],[-7,-14,14,12,"#f97316"],[-3,-14,6,12,"#fb923c"],[-9,-10,2,6,"#c2410c"],[7,-10,2,6,"#c2410c"]]);let d=h(e,"g",{class:"sns-hal-pumpkin-glow"});return X(e,d,[[-5,-10,3,2,"#fde047"],[2,-10,3,2,"#fde047"],...r%2===0?[[-5,-5,10,2,"#fde047"],[-3,-3,2,1,"#ea580c"],[1,-3,2,1,"#ea580c"]]:[[-4,-6,8,2,"#fef08a"],[-2,-4,4,2,"#fde047"]]]),a.appendChild(d),a}function Ir(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return X(e,a,[[-10,-2,20,2,"rgba(15, 23, 42, 0.32)"],[-8,-18,16,18,"#475569"],[-6,-22,12,4,"#64748b"],[-4,-24,8,2,"#94a3b8"],[-1,-18,2,8,"#1e293b"],[-4,-15,8,2,"#1e293b"],[-8,-18,4,2,"#84cc16"],[4,-8,4,2,"#4ade80"],[-6,-4,6,2,"#84cc16"],...r===1?[[-10,-4,4,4,"#334155"]]:[]]),a}function Dr(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-hal-scene-far":"",transform:`translate(${t} ${s-18-r%2*8}) scale(${i})`}),d=h(e,"g",{class:"sns-hal-ghost-float"});return d.style.setProperty("--sns-dur",`${(3.2+r%3*.6).toFixed(2)}s`),d.style.setProperty("--sns-delay",`${(-r*.9).toFixed(2)}s`),X(e,d,[[-4,-14,8,2,"#f8fafc"],[-6,-12,12,10,"#f8fafc"],[-6,-2,3,3,"#e2e8f0"],[-1,-2,3,2,"#e2e8f0"],[3,-2,3,3,"#e2e8f0"],[-8,-8,2,4,"#f8fafc"],[6,-8,2,4,"#f8fafc"],[-3,-9,2,2,"#1e1b4b"],[1,-9,2,2,"#1e1b4b"],[-1,-6,2,2,"#3b0764"]]),a.appendChild(d),a}function Yr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-hal-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return X(e,n,[[-8,-2,16,2,"rgba(15, 23, 42, 0.36)"],[6,-6,4,2,"#0f172a"],[8,-12,2,6,"#0f172a"],[6,-14,2,2,"#0f172a"],[-4,-12,10,12,"#0f172a"],[-2,-14,8,2,"#1f2937"],[-6,-20,8,8,"#0f172a"],[-6,-23,2,3,"#0f172a"],[0,-23,2,3,"#0f172a"],[-4,-17,2,2,"#a3e635"],[-1,-17,2,2,"#a3e635"],[-4,-12,8,2,"#7e22ce"]]),n}function jt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-scene sns-hal-scene-overlay sns-still":"sns-hal-scene sns-hal-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-hal-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||800;if(x<80)return;let b=e.createRng(`hal-scene:${i}`),o=Pr(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=h(e.doc,"g",{opacity:"0.24"});g.appendChild(h(e.doc,"rect",{x:0,y:o.groundY-12,width:o.width,height:16,fill:"#581c87"})),a.appendChild(g);let f=h(e.doc,"g");for(let p of o.props)p.kind==="deadTree"?f.appendChild(Rr(e.doc,p.x,o.groundY+2,p.scale,p.variant,p.far)):p.kind==="fence"?f.appendChild(Tr(e.doc,p.x,o.groundY+2,p.scale,p.far)):p.kind==="pumpkin"?f.appendChild(zr(e.doc,p.x,o.groundY+2,p.scale,p.variant,p.far)):p.kind==="gravestone"?f.appendChild(Ir(e.doc,p.x,o.groundY+2,p.scale,p.variant,p.far)):p.kind==="ghost"?f.appendChild(Dr(e.doc,p.x,o.groundY+2,p.scale,p.variant,p.far)):f.appendChild(Yr(e.doc,p.x,o.groundY+2,p.scale,p.far));a.appendChild(f);let l=h(e.doc,"g");l.appendChild(h(e.doc,"rect",{x:0,y:o.groundY,width:o.width,height:o.height-o.groundY,fill:"#1e1b4b"}));for(let p of o.groundSteps)p.h>0&&(l.appendChild(h(e.doc,"rect",{x:p.x,y:o.groundY-p.h,width:p.w,height:p.h+2,fill:"#3b0764"})),l.appendChild(h(e.doc,"rect",{x:p.x,y:o.groundY-p.h,width:p.w,height:2,fill:"#581c87"})));l.appendChild(h(e.doc,"rect",{x:0,y:o.height-4,width:o.width,height:4,fill:"#0f172a"})),a.appendChild(l)},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var Kt=["#f97316","#a855f7","#84cc16","#fb923c","#4ade80"];function Zt(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-hal-sparkles sns-still":"sns-hal-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,s));let a=h(e.doc,"svg",{class:"sns-hal-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||0,b=m.height||C.offsetHeight||0;if(x<40||b<24)return;let o=e.createRng(`hal-sparkles:${i}`),g=A(Math.round(x*b/21e3),4,14);for(a.setAttribute("viewBox",`0 0 ${x} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let f=0;f<g;f++){let l=o(),p,y;l<.35?(p=18+o()*(x-36),y=10+o()*Math.min(48,b*.26)):l<.68?(p=14+o()*Math.min(92,x*.17),y=18+o()*(b-36)):(p=x-14-o()*Math.min(92,x*.17),y=18+o()*(b-36));let c=3+o()*4.2,w=2.4+o()*2.6,M=-(o()*4.5),v=Kt[Math.floor(o()*Kt.length)],S=h(e.doc,"path",{class:"sns-hal-sparkle",d:`M 0 ${-c} Q 0 0 ${c} 0 Q 0 0 0 ${c} Q 0 0 ${-c} 0 Q 0 0 0 ${-c} Z`,fill:v,transform:`translate(${p.toFixed(1)} ${y.toFixed(1)})`});S.style.setProperty("--sns-dur",`${w.toFixed(2)}s`),S.style.setProperty("--sns-delay",`${M.toFixed(2)}s`),a.appendChild(S)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}function Jt(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-hal-spooky-glass sns-still":"sns-hal-spooky-glass",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=e.doc.createElement("span");return n.className="sns-hal-spooky-sheen",r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}var en=`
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
`.trim();function Fr(e,t,s){let i=h(e,"g",{stroke:"#e2e8f0","stroke-width":"1",fill:"none",opacity:String(s)}),r=[[0,0,42,4],[0,0,38,18],[0,0,29,29],[0,0,18,38],[0,0,4,42]];for(let[a,d,u,m]of r)i.appendChild(h(e,"line",{x1:a,y1:d,x2:u,y2:m}));let n=["M 11 1 Q 10 5, 10 5 Q 7 8, 8 8 Q 5 10, 5 10 Q 1 11, 1 11","M 21 2 Q 19 9, 19 9 Q 14 14, 15 15 Q 9 19, 9 19 Q 2 21, 2 21","M 32 3 Q 28 14, 29 14 Q 21 21, 22 22 Q 14 28, 14 29 Q 3 32, 3 32"];for(let a of n)i.appendChild(h(e,"path",{d:a}));t.appendChild(i)}function tn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-hal-web-corners",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=(a,d,u)=>{let m=h(e.doc,"svg",{class:`sns-hal-web-corner sns-hal-web-${a}`,viewBox:"0 0 44 44",focusable:"false","aria-hidden":"true"}),C=h(e.doc,"g",d?{transform:d}:{});return Fr(e.doc,C,u),m.appendChild(C),m};return r.appendChild(n("tr","translate(44 0) scale(-1 1)",.62)),r.appendChild(n("bl","translate(0 44) scale(1 -1)",.48)),r.appendChild(n("br","translate(44 44) scale(-1 -1)",.56)),t.appendChild(r),()=>{r.remove(),i()}}function nn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-hal-witch-hat",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s+1);let n=h(e.doc,"svg",{class:"sns-hal-witch-hat-svg",viewBox:"0 0 42 36",width:"30",height:"26",focusable:"false","aria-hidden":"true"});return n.appendChild(h(e.doc,"ellipse",{cx:"20",cy:"29",rx:"17",ry:"4.5",fill:"#1e1b4b"})),n.appendChild(h(e.doc,"ellipse",{cx:"20",cy:"28",rx:"15.5",ry:"3.2",fill:"#0f172a"})),n.appendChild(h(e.doc,"path",{d:"M 10 28 C 12 18, 16 10, 22 4 C 24 2, 29 3, 28 7 C 27 8.5, 25 8.5, 24.5 11 C 25.5 16, 27.5 22, 30 28 Z",fill:"#1f2937"})),n.appendChild(h(e.doc,"path",{d:"M 14 24 C 16 17, 18.5 11, 22.5 6.5",fill:"none",stroke:"rgba(168, 85, 247, 0.45)","stroke-width":"1.6","stroke-linecap":"round"})),n.appendChild(h(e.doc,"path",{d:"M 22 28 C 23 22, 23 16, 23.5 12 C 25.5 17, 27 22, 29 28 Z",fill:"#0f172a",opacity:"0.7"})),n.appendChild(h(e.doc,"path",{d:"M 10.8 24.5 Q 20 27.2 29.2 24.5 L 30 28 Q 20 30.8 10 28 Z",fill:"#7e22ce"})),n.appendChild(h(e.doc,"rect",{x:"17.2",y:"24.8",width:"5.8",height:"4.6",rx:"0.8",fill:"#fbbf24"})),n.appendChild(h(e.doc,"rect",{x:"18.8",y:"26.1",width:"2.6",height:"2",rx:"0.3",fill:"#3b0764"})),r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}var ee={name:"halloween",mount(e,t){let s=[];H(e,t,"halloween"),s.push(e.injectStyles(en));let i=R(e.resolveTargets(t.targets.gooCap??t.targets["goo-cap"]),e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("goo-cap"),e.getDataAttributeTargets("snow-cap")),r=R(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=R(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=R(e.resolveTargets(t.targets.spiders),e.resolveTargets(t.targets.cobwebs),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("spiders"),e.getDataAttributeTargets("cobwebs"),e.getDataAttributeTargets("icicles")),d=R(e.resolveTargets(t.targets.webs),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("webs"),e.getDataAttributeTargets("frost")),u=R(e.resolveTargets(t.targets.spooky),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("spooky"),e.getDataAttributeTargets("frozen")),m=R(e.resolveTargets(t.targets.witchHat??t.targets["witch-hat"]),e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("witch-hat"),e.getDataAttributeTargets("santa-hat")),C=R(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),x=R(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return i.forEach((b,o)=>{s.push(Xt(e,b,t.zIndex,o))}),r.forEach((b,o)=>{s.push(qt(e,b,t.lightColors,t.zIndex,o))}),n.forEach((b,o)=>{s.push(jt(e,b,t.zIndex,o))}),a.forEach((b,o)=>{s.push(Vt(e,b,t.zIndex,o))}),d.forEach(b=>{s.push(tn(e,b,t.zIndex))}),u.forEach(b=>{s.push(Jt(e,b,t.zIndex))}),m.forEach(b=>{s.push(nn(e,b,t.zIndex))}),C.forEach((b,o)=>{s.push(Zt(e,b,t.zIndex,o))}),x.forEach(b=>{s.push(Qt(e,b,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.bats)&&s.push(_t(e,t.zIndex)),()=>{for(let b=s.length-1;b>=0;b--)s[b]();s.length=0}}};function Qe(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function sn(e,t,s){let i=h(e,"svg",{class:`sns-rain-edge-bough sns-rain-edge-${t}${s?" sns-still":""}`,viewBox:"0 0 96 76",width:"96",height:"76",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",t==="right"?{transform:"translate(96 0) scale(-1 1)"}:{}),n=h(e,"g",{class:"sns-rain-sway"});Qe(e,n,[[0,0,14,4,"#334155"],[12,2,16,4,"#334155"],[26,6,16,2,"#475569"],[40,8,16,2,"#15803d"],[54,12,14,2,"#15803d"],[66,16,12,2,"#16a34a"],[16,6,2,14,"#15803d"],[18,20,2,14,"#16a34a"],[20,34,2,10,"#16a34a"],[6,4,2,18,"#15803d"],[8,22,2,16,"#16a34a"]]),Qe(e,n,[[0,4,22,6,"#15803d"],[2,10,18,4,"#16a34a"],[4,14,12,4,"#4ade80"],[22,8,18,6,"#15803d"],[24,14,14,4,"#16a34a"],[28,18,8,2,"#4ade80"],[40,10,18,6,"#15803d"],[44,16,14,4,"#16a34a"],[56,14,16,6,"#16a34a"],[60,20,12,2,"#4ade80"],[70,18,8,4,"#4ade80"],[2,18,6,4,"#15803d"],[10,20,6,4,"#16a34a"],[4,26,6,4,"#16a34a"],[10,30,6,4,"#4ade80"],[14,14,6,4,"#15803d"],[20,22,6,4,"#16a34a"],[14,28,6,4,"#16a34a"],[22,34,6,4,"#4ade80"],[16,40,6,4,"#4ade80"]]),Qe(e,n,[[4,4,14,2,"#5eead4"],[26,8,12,2,"#7dd3fc"],[44,10,12,2,"#5eead4"],[60,14,8,2,"#7dd3fc"]]);let a=[[8,38,"2.8s","-0.6s"],[20,44,"3.4s","-1.8s"],[52,20,"3.1s","-2.4s"],[72,22,"2.6s","-1.1s"]];for(let[d,u,m,C]of a){let x=h(e,"g",{class:s?"":"sns-rain-drip"});s||(x.style.setProperty("--sns-rain-dur",m),x.style.setProperty("--sns-rain-delay",C)),x.appendChild(h(e,"rect",{x:d,y:u,width:2,height:6,fill:"#38bdf8"})),x.appendChild(h(e,"rect",{x:d,y:u,width:2,height:2,fill:"#f8fafc"})),n.appendChild(x)}return r.appendChild(n),i.appendChild(r),i}function rn(e,t,s){let i=t===e.doc.body||t===e.doc.documentElement,r=i?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=i?"sns-rain-edge-nature sns-rain-edge-nature-fixed":"sns-rain-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s),n.appendChild(sn(e.doc,"left",e.reducedMotion)),n.appendChild(sn(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),r()}}var an=["#fbbf24","#38bdf8","#5eead4","#fde68a"],on=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function Gr(e){return!e||e.length===0?[...an]:e.length===on.length&&e.every((s,i)=>s.toLowerCase()===on[i])?[...an]:e}function Nr(e,t=.5){let s=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!s)return"#1e293b";let i=parseInt(s[1],16),r=Math.max(0,Math.round((i>>16&255)*t)),n=Math.max(0,Math.round((i>>8&255)*t)),a=Math.max(0,Math.round((i&255)*t));return`#${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function Or(e,t,s){let r=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(r*.04)),a=Math.max(40,r-n*2),d=Math.max(1,Math.round(a/124)),u=a/d,m=4,C=[];for(let l=n;l<r-n;l+=2){let p=(l-n)%u/u,y=Math.sin(p*Math.PI)*m,c=Math.round(y/2)*2;C.push({x:l,y:c})}let x=Gr(t),b=A(r<360?36:42,32,48),o=Math.max(3,Math.floor(a/b)),g=a/o,f=[];for(let l=0;l<o;l++){let p=Math.round((n+g*(l+.5))/2)*2,y=(p-n)%u/u,c=Math.round(Math.sin(y*Math.PI)*m/2)*2,w=x[l%x.length];f.push({x:p,y:c,color:w,outline:Nr(w,.48),duration:2.2+s()*1.8,delay:-(s()*3.6)})}return{width:r,height:26,wirePixels:C,bulbs:f}}function ln(e,t,s,i,r){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-rain-lights sns-still":"sns-rain-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i);let d=h(e.doc,"svg",{class:"sns-rain-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=h(e.doc,"g"),m=h(e.doc,"g");d.appendChild(u),d.appendChild(m),a.appendChild(d),t.appendChild(a);let C=b=>{let o=t,g=b.width||o.offsetWidth||0;if(g<48)return;let f=e.createRng(`rain-lights:${r}`),l=Or(g,s,f);for(d.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),d.style.width=`${l.width}px`,d.style.height=`${l.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(let p of l.wirePixels)u.appendChild(h(e.doc,"rect",{x:p.x,y:p.y,width:2,height:2,fill:"#1e293b"}));for(let p of l.bulbs){let y=h(e.doc,"g",{class:"sns-rain-bulb-group",transform:`translate(${p.x} ${p.y})`});y.style.setProperty("--sns-rain-dur",`${p.duration.toFixed(2)}s`),y.style.setProperty("--sns-rain-delay",`${p.delay.toFixed(2)}s`),y.appendChild(h(e.doc,"rect",{x:-1,y:2,width:2,height:2,fill:"#334155"})),y.appendChild(h(e.doc,"rect",{x:-4,y:4,width:8,height:2,fill:"#1e293b"})),y.appendChild(h(e.doc,"rect",{class:"sns-rain-bulb-glow",x:-7,y:4,width:14,height:14,rx:7,fill:p.color,opacity:"0.3"})),y.appendChild(h(e.doc,"rect",{x:-4,y:6,width:8,height:8,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-2,y:14,width:4,height:2,fill:"#334155"}));let c=h(e.doc,"g",{class:"sns-rain-bulb"});c.appendChild(h(e.doc,"rect",{x:-2,y:6,width:4,height:8,fill:p.color})),c.appendChild(h(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"#f8fafc",opacity:"0.85"})),y.appendChild(c),p.x%4===0&&y.appendChild(h(e.doc,"rect",{x:0,y:16,width:2,height:2,fill:"#7dd3fc",opacity:"0.8"})),m.appendChild(y)}},x=e.observeResize(t,C);return()=>{x(),a.remove(),n()}}function Hr(e,t,s,i,r){let n=h(e,"g",{transform:`translate(${s} ${i})`,opacity:String(r),"shape-rendering":"crispEdges"});n.appendChild(h(e,"rect",{x:2,y:4,width:12,height:4,fill:"#e2e8f0"})),n.appendChild(h(e,"rect",{x:4,y:2,width:6,height:2,fill:"#f8fafc"})),n.appendChild(h(e,"rect",{x:0,y:6,width:16,height:2,fill:"#cbd5e1"})),n.appendChild(h(e,"rect",{x:6,y:11,width:2,height:4,fill:"#38bdf8"})),n.appendChild(h(e,"rect",{x:6,y:11,width:2,height:2,fill:"#f8fafc"})),n.appendChild(h(e,"rect",{x:12,y:13,width:2,height:2,fill:"#5eead4"})),t.appendChild(n)}function dn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-rain-mist",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=(a,d,u,m)=>{let C=h(e.doc,"svg",{class:`sns-rain-mist-corner sns-rain-mist-${a}`,viewBox:"0 0 42 42",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"});return Hr(e.doc,C,d,u,m),C};return r.appendChild(n("tl",6,8,.58)),r.appendChild(n("tr",20,8,.5)),r.appendChild(n("bl",6,20,.48)),r.appendChild(n("br",20,20,.56)),t.appendChild(r),()=>{r.remove(),i()}}function Br(e,t){let s=t.documentElement.getAttribute("data-theme");if(s==="light")return!0;if(s==="dark")return!1;try{let i=e.getComputedStyle(t.body).backgroundColor,r=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(i);return r?.299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>180:!1}catch{return!1}}function pn(e,t){if(e.reducedMotion)return()=>{};let s=e.doc.createElement("div");s.className="sns-rain-rainfall",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(50,t+20));let i=e.doc.createElement("canvas");i.className="sns-rain-rainfall-canvas",i.setAttribute("aria-hidden","true"),s.appendChild(i),e.doc.body.appendChild(s);let r=i.getContext("2d");if(!r)return s.remove(),()=>{};let n=e.createRng("rain-rainfall"),a=0,d=0,u=[],m=[],C=0,x=0,b=!1,o=["125,211,252","56,189,248","226,232,240","94,234,212"],g=["14,165,233","51,65,85","71,85,105","56,189,248"],f=y=>{let c=n(),w=340+c*320,M=-58-c*46,v=10+c*14,S=.24+c*.42,E=Math.floor(n()*o.length);return{x:n()*(a+120),y:y?-v-n()*60:n()*d,length:v,speedY:w,speedX:M,alpha:S,width:c>.7?2:1.5,tint:String(E)}},l=()=>{let y=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,d=e.win.innerHeight||768,i.width=Math.round(a*y),i.height=Math.round(d*y),r.setTransform(y,0,0,y,0,0);let c=Math.max(48,Math.min(130,Math.round(a*d/11500)));if(u.length<c)for(;u.length<c;)u.push(f(!1));else u.length>c&&(u=u.slice(0,c))};l(),e.win.addEventListener("resize",l,{passive:!0});let p=y=>{if(b)return;x===0&&(x=y);let c=Math.min(.05,(y-x)/1e3);x=y;let w=Br(e.win,e.doc),M=w?g:o,v=d-8;r.clearRect(0,0,a,d);for(let S=0;S<u.length;S++){let E=u[S];if(E.x+=E.speedX*c,E.y+=E.speedY*c,E.y>=v){m.length<28&&n()<.42&&m.push({x:E.x,y:d-4-n()*14,radius:1.5,maxRadius:6+n()*6,life:0,maxLife:.36+n()*.24}),u[S]=f(!0);continue}E.x<-40&&(E.x=a+40+n()*60);let L=M[Number(E.tint)%M.length];r.strokeStyle=`rgba(${L},${E.alpha.toFixed(2)})`,r.lineWidth=E.width,r.beginPath(),r.moveTo(Math.round(E.x),Math.round(E.y)),r.lineTo(Math.round(E.x-E.speedX/E.speedY*E.length),Math.round(E.y-E.length)),r.stroke()}for(let S=m.length-1;S>=0;S--){let E=m[S];if(E.life+=c,E.life>=E.maxLife){m.splice(S,1);continue}let L=E.life/E.maxLife,$=E.radius+(E.maxRadius-E.radius)*L,k=(1-L)*(w?.48:.55),P=w?"14,165,233":"125,211,252";r.strokeStyle=`rgba(${P},${k.toFixed(2)})`,r.lineWidth=1.2,r.beginPath(),r.ellipse(Math.round(E.x),Math.round(E.y),$,$*.32,0,0,Math.PI*2),r.stroke()}C=e.win.requestAnimationFrame(p)};return C=e.win.requestAnimationFrame(p),()=>{b=!0,e.win.cancelAnimationFrame(C),e.win.removeEventListener("resize",l),s.remove()}}function Wr(e,t){let s=Math.max(40,Math.round(e)),i=Math.min(14,s*.05),r=Math.max(24,s-i*2),n=A(Math.round(r/20),3,36),a=r/n,d=[],u=12;for(let m=0;m<n;m++){if(t()<.16)continue;let C=t()>.56,x=Math.round(C?12+t()*12:6+t()*7),b=t()>.5?4:6;u=Math.max(u,x),d.push({x:Math.round((i+m*a+a*(.2+t()*.6))/2)*2,width:b,length:x,falling:C&&t()>.35,duration:2.6+t()*2.2,delay:-(t()*4.2)})}return{width:s,height:Math.ceil(u+18),beads:d}}function hn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-drops sns-still":"sns-rain-drops",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-rain-drops-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"rect",{fill:"#7dd3fc",opacity:"0.52"}),u=h(e.doc,"g");a.appendChild(d),a.appendChild(u),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0;if(o<40)return;let g=e.createRng(`rain-drops:${i}`),f=Wr(o,g);a.setAttribute("viewBox",`0 0 ${f.width} ${f.height}`),a.style.height=`${f.height}px`;let l=Math.min(14,f.width*.05);for(d.setAttribute("x",String(Math.round(l))),d.setAttribute("y","0"),d.setAttribute("width",String(Math.max(12,Math.round(f.width-l*2)))),d.setAttribute("height","2");u.firstChild;)u.removeChild(u.firstChild);for(let p of f.beads){let y=h(e.doc,"g"),c=Math.max(2,p.length-6),w=c;y.appendChild(h(e.doc,"rect",{x:p.x,y:0,width:2,height:c,fill:"#7dd3fc",opacity:"0.58"}));let M=p.falling&&!e.reducedMotion?h(e.doc,"g",{class:"sns-rain-hanging-drop"}):h(e.doc,"g");p.falling&&!e.reducedMotion&&(M.style.setProperty("--sns-rain-dur",`${p.duration.toFixed(2)}s`),M.style.setProperty("--sns-rain-delay",`${p.delay.toFixed(2)}s`)),M.appendChild(h(e.doc,"rect",{x:p.x-Math.floor((p.width-2)/2),y:w,width:p.width,height:4,fill:"#38bdf8",opacity:"0.86"})),M.appendChild(h(e.doc,"rect",{x:p.x,y:w+4,width:2,height:2,fill:"#0ea5e9",opacity:"0.78"})),M.appendChild(h(e.doc,"rect",{x:p.x-Math.floor((p.width-2)/2),y:w,width:2,height:2,fill:"#f8fafc",opacity:"0.9"})),y.appendChild(M),u.appendChild(y)}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}function _r(e,t,s,i){let r=e.getComputedStyle(t),n=Math.max(0,Math.min(s/2,i/2)),a=A(O(r.borderTopLeftRadius,0),0,n),d=A(O(r.borderTopRightRadius,0),0,n);return[a,d]}function Vr(e,t,s,i){if(e<s&&s>0){let r=s-e;return s-Math.sqrt(Math.max(0,s*s-r*r))}if(e>t-i&&i>0){let r=e-(t-i);return i-Math.sqrt(Math.max(0,i*i-r*r))}return 0}function Ur(e,t,s,i,r){let a=Math.max(20,Math.round(e)),d=Math.max(16,Math.round(t)),u=a<=d+16,m=Math.min(u?d*.28:Math.max(s,i)*.72,10),C=u?a*.12:s>2?Math.max(0,s*.16):0,x=u?a*.12:i>2?Math.max(0,i*.16):0,b=Math.floor(C/2)*2,o=Math.ceil((a-x)/2)*2,g=Math.max(8,o-b),f=Math.max(4,Math.floor(g/2)),l=u||d<=48?3:4,p=u?.5:Math.max(2,Math.round(g/68)+.5),y=u?0:r()*Math.PI*2,c=r()*Math.PI*2,w=[];for(let k=0;k<f;k++){let P=(k+.5)/f,z=Math.pow(Math.sin(P*Math.PI),.38);if(u)w.push(A(Math.round(z*l),1,l));else{let T=.5+.35*Math.sin(P*Math.PI*2*p+y)+.15*Math.sin(P*Math.PI*2*(p*.5)+c),D=Math.round(T*l*(.45+.55*z));w.push(A(D,1,l))}}let M=[...w];for(let k=1;k<f;k++)M[k]>M[k-1]+1&&(M[k]=M[k-1]+1);for(let k=f-2;k>=0;k--)M[k]>M[k+1]+1&&(M[k]=M[k+1]+1);f>=4&&(M[0]=Math.min(M[0],1),M[f-1]=Math.min(M[f-1],1));let v=[],S=0,E=2;for(let k=0;k<f;k++){let P=b+k*2,z=P+2/2,T=Vr(A(z,0,a),a,s,i),D=Math.round(Math.min(T,m)/2)*2,Y=M[k]*2,F=D-Y,G=D+2;F<S&&(S=F),G>E&&(E=G);let N=k>0&&k<f-1&&M[k]>=M[k-1]&&M[k]>=M[k+1]&&M[k]>=2&&r()>.45;v.push({x:P,topY:F,bottomY:G,hasGlint:N})}let L=Math.ceil(Math.abs(S))+2,$=Math.ceil(E+L+2);return{cols:v,px:2,overhangTop:L,viewHeight:$}}function un(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-ripple-cap sns-still":"sns-rain-ripple-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-rain-ripple-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g");a.appendChild(d),a.appendChild(u),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0,g=x.height||b.offsetHeight||0;if(o<20||g<14)return;let[f,l]=_r(e.win,t,o,g),p=e.createRng(`rain-ripple-cap:${i}`),{cols:y,px:c,overhangTop:w,viewHeight:M}=Ur(o,g,f,l,p);for(a.setAttribute("viewBox",`0 ${-w} ${o} ${M}`),a.style.left="0px",a.style.top=`${-w}px`,a.style.width=`${o}px`,a.style.height=`${M}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let v of y)d.appendChild(h(e.doc,"rect",{x:v.x,y:v.topY,width:c,height:v.bottomY-v.topY,fill:"#7dd3fc",opacity:"0.78"})),d.appendChild(h(e.doc,"rect",{x:v.x,y:v.bottomY-c,width:c,height:c,fill:"#0ea5e9",opacity:"0.62"})),v.hasGlint&&u.appendChild(h(e.doc,"rect",{x:v.x,y:v.topY,width:c,height:c,fill:"#f8fafc",opacity:"0.9"}));if(!e.reducedMotion&&o>=88){let v=A(Math.floor(o/150),1,4);for(let S=0;S<v;S++){let E=y[Math.floor((.14+p()*.72)*y.length)];if(!E)continue;let L=h(e.doc,"g",{class:"sns-rain-drip"});L.style.setProperty("--sns-rain-dur",`${(2.4+p()*2.2).toFixed(2)}s`),L.style.setProperty("--sns-rain-delay",`${(-p()*3.8).toFixed(2)}s`),L.appendChild(h(e.doc,"rect",{x:E.x,y:E.bottomY,width:2,height:4,fill:"#38bdf8",opacity:"0.85"})),L.appendChild(h(e.doc,"rect",{x:E.x,y:E.bottomY,width:2,height:2,fill:"#e2e8f0",opacity:"0.9"})),u.appendChild(L)}}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}function Qr(e,t){let s=Math.max(320,Math.round(e)),i=22,r=92,n=r-i,a=10,d=Math.ceil(s/a)+1,u=[],m=1;for(let y=0;y<d;y++){let c=t();c<.25?m=Math.max(0,m-1):c>.72&&(m=Math.min(2,m+1)),u.push({x:y*a,w:a,h:m*2})}let C=A(Math.floor(s/150),2,9),x=s/C,b=[];for(let y=0;y<C;y++)b.push({x:Math.round(x*y+x*(.2+t()*.5)),w:Math.round(28+t()*24),duration:2.2+t()*1.8,delay:-(t()*3.5)});let o=A(Math.floor(s/82),5,20),g=s/o,f=[],l=!1,p=!1;for(let y=0;y<o;y++){let c=g*y+g*(.22+t()*.56),M=Math.abs(c/s-.5)*2>.78,v;if(!l&&y===Math.floor(o*.32))v="lamp",l=!0;else if(!p&&y===Math.floor(o*.66))v="frog",p=!0;else{let E=t();E<.24?v="bush":E<.46?v="fern":E<.68?v="umbrella":E<.84?v="frog":v="lamp"}let S=v==="lamp"?.95+t()*.14:v==="umbrella"?.92+t()*.18:.9+t()*.22;f.push({kind:v,x:Math.round(c),scale:Number(S.toFixed(2)),variant:Math.floor(t()*4),far:M})}return{width:s,height:r,groundY:n,groundSteps:u,puddles:b,props:f}}function he(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function Xr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-rain-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return n.appendChild(h(e,"circle",{class:"sns-rain-lamp-glow",cx:0,cy:-48,r:22,fill:"#fbbf24",opacity:"0.28"})),he(e,n,[[-8,-2,16,2,"rgba(15, 23, 42, 0.26)"],[-6,-6,12,6,"#1e293b"],[-4,-10,8,4,"#334155"],[-2,-42,4,32,"#1e293b"],[0,-40,2,28,"#475569"],[-8,-42,16,2,"#1e293b"],[-6,-54,12,12,"#1e293b"],[-4,-52,8,8,"#fbbf24"],[-2,-50,4,4,"#fde68a"],[-8,-56,16,2,"#334155"],[-6,-58,12,2,"#1e293b"],[-2,-60,4,2,"#475569"]]),n}function qr(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-rain-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=r%2===0,u=d?"#fbbf24":"#ef4444",m=d?"#f59e0b":"#dc2626",C=d?"#fde68a":"#fca5a5";return he(e,a,[[-12,-2,24,2,"rgba(15, 23, 42, 0.22)"],[-1,-24,2,22,"#475569"],[-5,-4,4,2,"#f59e0b"],[-1,-28,2,4,"#334155"],[-14,-18,28,4,m],[-12,-22,24,4,u],[-8,-26,16,4,u],[-4,-28,8,2,m],[-8,-24,6,2,C],[2,-20,4,2,C],[-14,-12,2,4,"#7dd3fc"],[12,-10,2,4,"#38bdf8"]]),a}function jr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-rain-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return he(e,n,[[-12,-2,24,2,"rgba(15, 23, 42, 0.2)"],[-12,-8,24,8,"#15803d"],[-10,-14,20,6,"#16a34a"],[-6,-18,12,4,"#16a34a"],[-8,-14,6,2,"#4ade80"],[0,-16,4,2,"#4ade80"],[-6,-8,2,2,"#7dd3fc"],[4,-10,2,2,"#5eead4"],[8,-6,2,2,"#e2e8f0"]]),n}function Kr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-rain-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return he(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.18)"],[-1,-18,2,18,"#15803d"],[-10,-6,8,2,"#15803d"],[-12,-12,10,2,"#16a34a"],[-10,-18,8,2,"#4ade80"],[2,-8,8,2,"#15803d"],[2,-14,10,2,"#16a34a"],[2,-20,8,2,"#4ade80"],[10,-18,2,2,"#7dd3fc"],[-12,-10,2,2,"#5eead4"]]),n}function Zr(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-rain-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return he(e,n,[[-14,-2,28,4,"#0ea5e9"],[-10,0,20,2,"#38bdf8"],[-10,-4,20,4,"#15803d"],[-8,-4,14,2,"#16a34a"],[4,-4,2,2,"#0ea5e9"],[-4,-10,8,6,"#4ade80"],[-6,-6,12,2,"#16a34a"],[-4,-12,2,2,"#4ade80"],[2,-12,2,2,"#4ade80"],[-4,-12,2,2,"#f8fafc"],[2,-12,2,2,"#f8fafc"],[-3,-11,1,1,"#1e293b"],[3,-11,1,1,"#1e293b"]]),n}function fn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-scene sns-rain-scene-overlay sns-still":"sns-rain-scene sns-rain-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-rain-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||800;if(x<80)return;let b=e.createRng(`rain-scene:${i}`),o=Qr(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=h(e.doc,"g");for(let l of o.props)l.kind==="lamp"?g.appendChild(Xr(e.doc,l.x,o.groundY+2,l.scale,l.far)):l.kind==="umbrella"?g.appendChild(qr(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="fern"?g.appendChild(Kr(e.doc,l.x,o.groundY+2,l.scale,l.far)):l.kind==="frog"?g.appendChild(Zr(e.doc,l.x,o.groundY+2,l.scale,l.far)):g.appendChild(jr(e.doc,l.x,o.groundY+2,l.scale,l.far));a.appendChild(g);let f=h(e.doc,"g");f.appendChild(h(e.doc,"rect",{x:0,y:o.groundY,width:o.width,height:o.height-o.groundY,fill:"#334155"}));for(let l of o.groundSteps)l.h>0&&(f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h,width:l.w,height:l.h+2,fill:"#475569"})),f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h,width:l.w,height:2,fill:"#64748b"})));f.appendChild(h(e.doc,"rect",{x:0,y:o.height-6,width:o.width,height:6,fill:"#1e293b"}));for(let l of o.puddles){let p=o.groundY+6;f.appendChild(h(e.doc,"rect",{x:l.x,y:p,width:l.w,height:6,fill:"#0ea5e9",opacity:"0.72"})),f.appendChild(h(e.doc,"rect",{x:l.x+4,y:p+2,width:Math.max(8,l.w-8),height:2,fill:"#7dd3fc",opacity:"0.8"}));let y=h(e.doc,"ellipse",{class:"sns-rain-puddle-ripple",cx:l.x+l.w/2,cy:p+3,rx:7,ry:2,fill:"none",stroke:"#e2e8f0","stroke-width":"1"});y.style.setProperty("--sns-rain-dur",`${l.duration.toFixed(2)}s`),y.style.setProperty("--sns-rain-delay",`${l.delay.toFixed(2)}s`),f.appendChild(y)}a.appendChild(f)},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}function cn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-rain-sparkles sns-still":"sns-rain-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,s));let a=h(e.doc,"svg",{class:"sns-rain-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let d=["#7dd3fc","#38bdf8","#5eead4","#fbbf24","#fde68a"],u=C=>{let x=t,b=C.width||x.offsetWidth||0,o=C.height||x.offsetHeight||0;if(b<40||o<24)return;let g=e.createRng(`rain-sparkles:${i}`),f=A(Math.round(b*o/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${b} ${o}`);a.firstChild;)a.removeChild(a.firstChild);for(let l=0;l<f;l++){let p=g(),y,c;p<.36?(y=18+g()*(b-36),c=10+g()*Math.min(48,o*.25)):p<.68?(y=14+g()*Math.min(90,b*.16),c=18+g()*(o-36)):(y=b-14-g()*Math.min(90,b*.16),c=18+g()*(o-36));let w=2.8+g()*3.6,M=2.6+g()*2.4,v=-(g()*4.5),S=d[Math.floor(g()*d.length)],E=h(e.doc,"path",{class:"sns-rain-sparkle",d:`M 0 ${-w} Q 0 0 ${w} 0 Q 0 0 0 ${w} Q 0 0 ${-w} 0 Q 0 0 0 ${-w} Z`,fill:S,transform:`translate(${y.toFixed(1)} ${c.toFixed(1)})`});E.style.setProperty("--sns-rain-dur",`${M.toFixed(2)}s`),E.style.setProperty("--sns-rain-delay",`${v.toFixed(2)}s`),a.appendChild(E)}},m=e.observeResize(t,u);return()=>{m(),n.remove(),r()}}var mn=`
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
`.trim();function gn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-rain-umbrella",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s+1);let n=h(e.doc,"svg",{class:"sns-rain-umbrella-svg",viewBox:"0 0 40 36",width:"28",height:"25",focusable:"false","aria-hidden":"true"});return n.appendChild(h(e.doc,"rect",{x:"18.5",y:"2",width:"3",height:"4",rx:"1.5",fill:"#334155"})),n.appendChild(h(e.doc,"path",{d:"M 20 18 L 20 29 C 20 32.5, 14.5 32.5, 14.5 29",fill:"none",stroke:"#475569","stroke-width":"2.4","stroke-linecap":"round"})),n.appendChild(h(e.doc,"path",{d:"M 20 28 C 20 32, 14.5 32, 14.5 29",fill:"none",stroke:"#f59e0b","stroke-width":"2.6","stroke-linecap":"round"})),n.appendChild(h(e.doc,"path",{d:"M 4 19 C 4 9.5, 11 5, 20 5 C 29 5, 36 9.5, 36 19 Q 32 16.5, 28 19 Q 24 16.5, 20 19 Q 16 16.5, 12 19 Q 8 16.5, 4 19 Z",fill:"#fbbf24"})),n.appendChild(h(e.doc,"path",{d:"M 20 5 C 15.5 5.6, 12.5 10.5, 12 19 Q 16 16.5, 20 19 Q 24 16.5, 28 19 C 27.5 10.5, 24.5 5.6, 20 5 Z",fill:"#f59e0b"})),n.appendChild(h(e.doc,"path",{d:"M 8 14 C 9.5 10, 12.5 7.6, 16 6.8",fill:"none",stroke:"#fde68a","stroke-width":"2","stroke-linecap":"round"})),n.appendChild(h(e.doc,"circle",{cx:"34.5",cy:"22.5",r:"1.6",fill:"#38bdf8"})),n.appendChild(h(e.doc,"circle",{cx:"7",cy:"23",r:"1.2",fill:"#7dd3fc"})),r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}function bn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-rain-wet sns-still":"sns-rain-wet",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=h(e.doc,"svg",{class:"sns-rain-wet-streaks",viewBox:"0 0 100 100",preserveAspectRatio:"none",focusable:"false","aria-hidden":"true"}),a=[[14,8,34,.22],[32,22,46,.16],[58,12,30,.2],[76,30,42,.18],[88,6,28,.24]];for(let[u,m,C,x]of a)n.appendChild(h(e.doc,"line",{x1:u,y1:m,x2:u,y2:m+C,stroke:"#e2e8f0","stroke-width":"0.6","stroke-opacity":String(x),"stroke-linecap":"round"})),n.appendChild(h(e.doc,"circle",{cx:u,cy:m+C,r:"1.1",fill:"#7dd3fc",opacity:String(Math.min(.65,x+.25))}));r.appendChild(n);let d=e.doc.createElement("span");return d.className="sns-rain-wet-sheen",r.appendChild(d),t.appendChild(r),()=>{r.remove(),i()}}var te={name:"rainy",mount(e,t){let s=[];H(e,t,"rainy"),s.push(e.injectStyles(mn));let i=R(e.resolveTargets(t.targets.rippleCap??t.targets["ripple-cap"]),e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("ripple-cap"),e.getDataAttributeTargets("snow-cap")),r=R(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=R(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=R(e.resolveTargets(t.targets.raindrops),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("raindrops"),e.getDataAttributeTargets("icicles")),d=R(e.resolveTargets(t.targets.mist),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("mist"),e.getDataAttributeTargets("frost")),u=R(e.resolveTargets(t.targets.wet),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("wet"),e.getDataAttributeTargets("frozen")),m=R(e.resolveTargets(t.targets.umbrella),e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("umbrella"),e.getDataAttributeTargets("santa-hat")),C=R(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),x=R(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return i.forEach((b,o)=>{s.push(un(e,b,t.zIndex,o))}),r.forEach((b,o)=>{s.push(ln(e,b,t.lightColors,t.zIndex,o))}),n.forEach((b,o)=>{s.push(fn(e,b,t.zIndex,o))}),a.forEach((b,o)=>{s.push(hn(e,b,t.zIndex,o))}),d.forEach(b=>{s.push(dn(e,b,t.zIndex))}),u.forEach(b=>{s.push(bn(e,b,t.zIndex))}),m.forEach(b=>{s.push(gn(e,b,t.zIndex))}),C.forEach((b,o)=>{s.push(cn(e,b,t.zIndex,o))}),x.forEach(b=>{s.push(rn(e,b,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.rain)&&s.push(pn(e,t.zIndex)),()=>{for(let b=s.length-1;b>=0;b--)s[b]();s.length=0}}};function Jr(e,t,s,i,r,n,a){let d=h(e,"g",{transform:`translate(${s} ${i})`,opacity:String(n)});d.appendChild(h(e,"ellipse",{cx:(-r*.85).toFixed(1),cy:(r*.55).toFixed(1),rx:(r*.52).toFixed(1),ry:(r*.24).toFixed(1),transform:`rotate(-28 ${(-r*.85).toFixed(1)} ${(r*.55).toFixed(1)})`,fill:"#4ade80"})),d.appendChild(h(e,"ellipse",{cx:(r*.82).toFixed(1),cy:(r*.52).toFixed(1),rx:(r*.45).toFixed(1),ry:(r*.22).toFixed(1),transform:`rotate(32 ${(r*.82).toFixed(1)} ${(r*.52).toFixed(1)})`,fill:"#22c55e"}));for(let u=0;u<5;u++){let m=u*72-18,C=h(e,"g",{transform:`rotate(${m})`});C.appendChild(h(e,"path",{d:`M 0 0 C ${(-r*.52).toFixed(1)} ${(-r*.45).toFixed(1)}, ${(-r*.42).toFixed(1)} ${(-r*1.08).toFixed(1)}, ${(-r*.14).toFixed(1)} ${(-r*1.05).toFixed(1)} L 0 ${(-r*.86).toFixed(1)} L ${(r*.14).toFixed(1)} ${(-r*1.05).toFixed(1)} C ${(r*.42).toFixed(1)} ${(-r*1.08).toFixed(1)}, ${(r*.52).toFixed(1)} ${(-r*.45).toFixed(1)}, 0 0 Z`,fill:a})),d.appendChild(C)}d.appendChild(h(e,"circle",{cx:"0",cy:"0",r:(r*.24).toFixed(1),fill:"#f472b6"})),d.appendChild(h(e,"circle",{cx:"0",cy:"0",r:(r*.12).toFixed(1),fill:"#fde047"})),t.appendChild(d)}function yn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-spr-blossoms",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=(a,d,u,m,C,x)=>{let b=h(e.doc,"svg",{class:`sns-spr-blossom-corner sns-spr-blossom-${a}`,viewBox:"0 0 38 38",focusable:"false","aria-hidden":"true"});return Jr(e.doc,b,d,u,m,C,x),b};return r.appendChild(n("tr",25,13,7.2,.72,"#fbcfe8")),r.appendChild(n("bl",13,25,6.2,.62,"#fce7f3")),r.appendChild(n("br",25,25,8.2,.74,"#f9a8d4")),t.appendChild(r),()=>{r.remove(),i()}}function wn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-spr-dewy sns-still":"sns-spr-dewy",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=e.doc.createElement("span");return n.className="sns-spr-dewy-sheen",r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}function $e(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function xn(e,t,s){let i=h(e,"svg",{class:`sns-spr-edge-branch sns-spr-edge-${t}${s?" sns-still":""}`,viewBox:"0 0 98 78",width:"98",height:"78",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",t==="right"?{transform:"translate(98 0) scale(-1 1)"}:{}),n=h(e,"g",{class:"sns-spr-sway"});return $e(e,n,[[0,0,14,6,"#78350f"],[12,4,16,4,"#78350f"],[26,6,16,4,"#92400e"],[40,8,14,4,"#92400e"],[52,10,14,4,"#78350f"],[64,12,10,2,"#92400e"],[14,8,4,14,"#78350f"],[16,20,4,14,"#92400e"],[18,32,2,10,"#92400e"],[34,2,4,6,"#92400e"],[38,0,8,4,"#78350f"]]),$e(e,n,[[6,10,8,4,"#15803d"],[8,14,6,2,"#22c55e"],[26,12,10,4,"#166534"],[28,14,8,4,"#4ade80"],[48,4,8,4,"#22c55e"],[50,2,4,2,"#86efac"],[62,16,8,4,"#15803d"],[64,18,6,2,"#4ade80"],[8,28,8,4,"#15803d"],[10,32,6,2,"#22c55e"],[20,34,6,4,"#4ade80"]]),$e(e,n,[[2,2,10,6,"#fbcfe8"],[4,0,6,2,"#fce7f3"],[0,6,10,6,"#f9a8d4"],[6,4,4,4,"#fde047"],[14,2,10,6,"#fce7f3"],[16,8,10,6,"#fbcfe8"],[18,4,4,4,"#f472b6"],[20,6,2,2,"#fde047"],[28,2,10,6,"#f9a8d4"],[30,0,6,2,"#fce7f3"],[24,6,12,6,"#fbcfe8"],[36,4,10,8,"#fce7f3"],[30,6,2,2,"#fde047"],[40,6,2,2,"#ec4899"],[46,10,12,6,"#f9a8d4"],[50,8,10,6,"#fce7f3"],[58,10,12,6,"#fbcfe8"],[68,10,8,6,"#f9a8d4"],[76,12,6,4,"#fce7f3"],[54,12,2,2,"#fde047"],[64,12,2,2,"#f472b6"],[10,18,10,6,"#fbcfe8"],[12,24,10,6,"#f9a8d4"],[14,20,2,2,"#fde047"],[6,36,8,6,"#fce7f3"],[12,38,8,6,"#fbcfe8"],[10,40,2,2,"#f472b6"]]),$e(e,n,[[44,16,2,8,"#15803d"],[43,24,4,4,"#f472b6"],[44,26,2,2,"#fce7f3"],[60,18,2,6,"#15803d"],[59,24,4,4,"#f9a8d4"],[60,26,2,2,"#ffffff"],[16,44,2,8,"#15803d"],[15,52,4,4,"#f472b6"],[16,54,2,2,"#fbcfe8"]]),r.appendChild(n),i.appendChild(r),i}function Cn(e,t,s){let i=t===e.doc.body||t===e.doc.documentElement,r=i?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=i?"sns-spr-edge-nature sns-spr-edge-nature-fixed":"sns-spr-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s),n.appendChild(xn(e.doc,"left",e.reducedMotion)),n.appendChild(xn(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),r()}}function Xe(e,t,s,i,r,n,a){let d=h(e,"g",{transform:`translate(${s} ${i})`});for(let u=0;u<5;u++){let m=u*Math.PI*2/5-Math.PI/2;d.appendChild(h(e,"circle",{cx:(Math.cos(m)*r*.72).toFixed(2),cy:(Math.sin(m)*r*.72).toFixed(2),r:(r*.56).toFixed(2),fill:n}))}d.appendChild(h(e,"circle",{cx:"0",cy:"0",r:(r*.42).toFixed(2),fill:a})),t.appendChild(d)}function Mn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-spr-flower-crown",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s+1);let n=h(e.doc,"svg",{class:"sns-spr-flower-crown-svg",viewBox:"0 0 42 30",width:"30",height:"22",focusable:"false","aria-hidden":"true"});return n.appendChild(h(e.doc,"path",{d:"M 4 21 Q 21 10 38 20",fill:"none",stroke:"#15803d","stroke-width":"3.2","stroke-linecap":"round"})),n.appendChild(h(e.doc,"path",{d:"M 6 20 Q 21 11 36 19",fill:"none",stroke:"#4ade80","stroke-width":"1.2","stroke-linecap":"round"})),n.appendChild(h(e.doc,"ellipse",{cx:"6",cy:"18",rx:"4",ry:"2",transform:"rotate(-28 6 18)",fill:"#22c55e"})),n.appendChild(h(e.doc,"ellipse",{cx:"16",cy:"12",rx:"3.8",ry:"1.9",transform:"rotate(-45 16 12)",fill:"#4ade80"})),n.appendChild(h(e.doc,"ellipse",{cx:"27",cy:"12",rx:"3.8",ry:"1.9",transform:"rotate(38 27 12)",fill:"#22c55e"})),n.appendChild(h(e.doc,"ellipse",{cx:"36",cy:"18",rx:"4",ry:"2",transform:"rotate(24 36 18)",fill:"#86efac"})),Xe(e.doc,n,11.5,16,4.4,"#ddd6fe","#fde047"),Xe(e.doc,n,21,13.5,5.4,"#f9a8d4","#fef08a"),Xe(e.doc,n,30.5,15.8,4.4,"#fce7f3","#f472b6"),n.appendChild(h(e.doc,"circle",{cx:"16.5",cy:"17.5",r:"1.7",fill:"#fef08a"})),n.appendChild(h(e.doc,"circle",{cx:"25.8",cy:"17.2",r:"1.7",fill:"#fbcfe8"})),r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}var vn=["#f9a8d4","#86efac","#fde047","#c4b5fd"],Sn=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function qe(e){return!e||e.length===0?[...vn]:e.length===Sn.length&&e.every((s,i)=>s.toLowerCase()===Sn[i])?[...vn]:e}function ea(e,t=.6){let s=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!s)return"#166534";let i=parseInt(s[1],16),r=Math.max(0,Math.round((i>>16&255)*t)),n=Math.max(0,Math.round((i>>8&255)*t)),a=Math.max(0,Math.round((i&255)*t));return`#${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function ta(e,t,s){let r=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(r*.04)),a=Math.max(40,r-n*2),d=Math.max(1,Math.round(a/120)),u=a/d,m=4,C=[];for(let p=n;p<r-n;p+=2){let y=(p-n)%u/u,c=Math.sin(y*Math.PI)*m,w=Math.round(c/2)*2;C.push({x:p,y:w})}let x=[];for(let p=0;p<C.length;p+=8){let y=C[p];x.push({x:y.x,y:y.y,side:p/8%2===0?-1:1,light:s()>.45})}let b=qe(t),o=A(r<360?34:38,30,44),g=Math.max(3,Math.floor(a/o)),f=a/g,l=[];for(let p=0;p<g;p++){let y=Math.round((n+f*(p+.5))/2)*2,c=(y-n)%u/u,w=Math.round(Math.sin(c*Math.PI)*m/2)*2,M=b[p%b.length];l.push({x:y,y:w,color:M,outline:ea(M,.58),duration:1.9+s()*1.5,delay:-(s()*3.2)})}return{width:r,height:24,wirePixels:C,leaves:x,bulbs:l}}function kn(e,t,s,i,r){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-spr-lights sns-still":"sns-spr-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i);let d=h(e.doc,"svg",{class:"sns-spr-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=h(e.doc,"g"),m=h(e.doc,"g"),C=h(e.doc,"g");d.appendChild(u),d.appendChild(m),d.appendChild(C),a.appendChild(d),t.appendChild(a);let x=o=>{let g=t,f=o.width||g.offsetWidth||0;if(f<48)return;let l=e.createRng(`spring-lights:${r}`),p=ta(f,s,l);for(d.setAttribute("viewBox",`0 0 ${p.width} ${p.height}`),d.style.width=`${p.width}px`,d.style.height=`${p.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(;C.firstChild;)C.removeChild(C.firstChild);for(let y of p.wirePixels)u.appendChild(h(e.doc,"rect",{x:y.x,y:y.y,width:2,height:2,fill:"#15803d"}));for(let y of p.leaves)m.appendChild(h(e.doc,"rect",{x:y.x+(y.side>0?2:-2),y:y.y+2,width:2,height:2,fill:y.light?"#4ade80":"#22c55e"}));for(let y of p.bulbs){let c=h(e.doc,"g",{class:"sns-spr-bulb-group",transform:`translate(${y.x} ${y.y})`});c.style.setProperty("--sns-dur",`${y.duration.toFixed(2)}s`),c.style.setProperty("--sns-delay",`${y.delay.toFixed(2)}s`),c.appendChild(h(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#166534"})),c.appendChild(h(e.doc,"rect",{class:"sns-spr-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:y.color,opacity:"0.3"})),c.appendChild(h(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:y.outline})),c.appendChild(h(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:y.outline})),c.appendChild(h(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:y.outline}));let w=h(e.doc,"g",{class:"sns-spr-bulb"});w.appendChild(h(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:y.color})),w.appendChild(h(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:y.color})),w.appendChild(h(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.88)"})),c.appendChild(w),C.appendChild(c)}},b=e.observeResize(t,x);return()=>{b(),a.remove(),n()}}function na(e,t,s,i){let r=e.getComputedStyle(t),n=Math.max(0,Math.min(s/2,i/2)),a=A(O(r.borderTopLeftRadius,0),0,n),d=A(O(r.borderTopRightRadius,0),0,n);return[a,d]}function sa(e,t,s,i){if(e<s&&s>0){let r=s-e;return s-Math.sqrt(Math.max(0,s*s-r*r))}if(e>t-i&&i>0){let r=e-(t-i);return i-Math.sqrt(Math.max(0,i*i-r*r))}return 0}var En=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6"];function ra(e,t,s,i,r){let a=Math.max(20,Math.round(e)),d=Math.max(16,Math.round(t)),u=a<=d+16,m=Math.min(u?d*.28:Math.max(s,i)*.72,10),C=u?a*.12:s>2?Math.max(0,s*.16):0,x=u?a*.12:i>2?Math.max(0,i*.16):0,b=Math.floor(C/2)*2,o=Math.ceil((a-x)/2)*2,g=Math.max(8,o-b),f=Math.max(4,Math.floor(g/2)),l=u||d<=48?4:5,p=u?.5:Math.max(1.5,Math.round(g/80)+.5),y=u?0:r()*Math.PI*2,c=r()*Math.PI*2,w=[];for(let k=0;k<f;k++){let P=(k+.5)/f,z=Math.pow(Math.sin(P*Math.PI),.42);if(u)w.push(A(Math.round(z*l),1,l));else{let T=.5+.5*Math.sin(P*Math.PI*2*p+y),D=.5+.5*Math.sin(P*Math.PI*2*(p*.5)+c),Y=.34+.46*T+.2*D,F=Math.round(Y*l*(.45+.55*z));w.push(A(F,1,l))}}let M=[...w];for(let k=1;k<f;k++)M[k]>M[k-1]+1&&(M[k]=M[k-1]+1);for(let k=f-2;k>=0;k--)M[k]>M[k+1]+1&&(M[k]=M[k+1]+1);f>=4&&(M[0]=Math.min(M[0],1),M[f-1]=Math.min(M[f-1],1));let v=[],S=0,E=2;for(let k=0;k<f;k++){let P=b+k*2,z=P+2/2,T=sa(A(z,0,a),a,s,i),D=Math.min(T,m),Y=Math.round(D/2)*2,F=M[k]*2,G=Y-F,N=Y+2;G<S&&(S=G),N>E&&(E=N),v.push({x:P,topY:G,bottomY:N})}let L=Math.ceil(Math.abs(S))+4,$=Math.ceil(E+L+4);return{cols:v,px:2,overhangTop:L,viewHeight:$}}function $n(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-petal-cap sns-still":"sns-spr-petal-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-spr-petal-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g");a.appendChild(d),a.appendChild(u),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0,g=x.height||b.offsetHeight||0;if(o<20||g<14)return;let[f,l]=na(e.win,t,o,g),p=e.createRng(`spring-petal-cap:${i}`),{cols:y,px:c,overhangTop:w,viewHeight:M}=ra(o,g,f,l,p);for(a.setAttribute("viewBox",`0 ${-w} ${o} ${M}`),a.style.left="0px",a.style.top=`${-w}px`,a.style.width=`${o}px`,a.style.height=`${M}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let v=0;v<y.length;v++){let S=y[v],E=v%3===0?"#ffffff":"#fce7f3",L=p()>.35?"#fbcfe8":"#f9a8d4";d.appendChild(h(e.doc,"rect",{x:S.x,y:S.topY,width:c,height:S.bottomY-S.topY,fill:L})),d.appendChild(h(e.doc,"rect",{x:S.x,y:S.topY,width:c,height:c,fill:E})),u.appendChild(h(e.doc,"rect",{x:S.x,y:S.bottomY-c,width:c,height:c,fill:v%5===0?"#86efac":"#f472b6"}))}if(y.length>=12){let v=A(Math.floor(o/110),1,5);for(let S=0;S<v;S++){let E=A(Math.floor((S+.5)/v*y.length+(p()-.5)*4),2,y.length-3),L=y[E];if(!L)continue;let $=L.x,k=L.topY-c,P=En[Math.floor(p()*En.length)];u.appendChild(h(e.doc,"rect",{x:$-4,y:k+2,width:2,height:2,fill:"#22c55e"})),u.appendChild(h(e.doc,"rect",{x:$+4,y:k+2,width:2,height:2,fill:"#4ade80"})),u.appendChild(h(e.doc,"rect",{x:$,y:k-2,width:2,height:2,fill:P})),u.appendChild(h(e.doc,"rect",{x:$-2,y:k,width:2,height:2,fill:P})),u.appendChild(h(e.doc,"rect",{x:$+2,y:k,width:2,height:2,fill:P})),u.appendChild(h(e.doc,"rect",{x:$,y:k+2,width:2,height:2,fill:"#f472b6"})),u.appendChild(h(e.doc,"rect",{x:$,y:k,width:2,height:2,fill:"#fde047"}))}}if(!e.reducedMotion&&o>=110){let v=Math.min(3,Math.max(1,Math.floor(o/190)));for(let S=0;S<v;S++){let E=y[Math.floor((.18+p()*.64)*y.length)];if(!E)continue;let L=p()>.4?"#f9a8d4":"#fce7f3",$=h(e.doc,"rect",{class:"sns-spr-petal-drop",x:E.x,y:E.bottomY,width:3,height:2,fill:L});$.style.setProperty("--sns-dur",`${(3.2+p()*2.2).toFixed(2)}s`),$.style.setProperty("--sns-delay",`${(-p()*4.2).toFixed(2)}s`),u.appendChild($)}}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}var An=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6","#ffffff"];function Ln(e,t){if(e.reducedMotion)return()=>{};let s=e.doc.createElement("div");s.className="sns-spr-petals",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(50,t+20));let i=e.doc.createElement("canvas");i.className="sns-spr-petals-canvas",i.setAttribute("aria-hidden","true"),s.appendChild(i),e.doc.body.appendChild(s);let r=i.getContext("2d");if(!r)return s.remove(),()=>{};let n=e.createRng("spring-petals"),a=0,d=0,u=[],m=0,C=0,x=!1,b=f=>{let l=n(),p=l<.4?0:l<.78?1:2,y=p===0?3.2:p===1?4.4:5.6,c=p===0?22+n()*16:p===1?34+n()*22:48+n()*26,w=p===0?.56+n()*.22:p===1?.74+n()*.18:.86+n()*.12;return{x:n()*a,y:f?-12-n()*28:n()*d,depth:p,size:y,speedY:c,drift:16+p*7+n()*14,phase:n()*Math.PI*2,rot:n()*Math.PI*2,rotSpeed:(n()-.5)*1.9,flipSpeed:1.4+n()*1.6,alpha:w,color:An[Math.floor(n()*An.length)]}},o=()=>{let f=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,d=e.win.innerHeight||768,i.width=Math.round(a*f),i.height=Math.round(d*f),r.setTransform(f,0,0,f,0,0);let l=Math.max(40,Math.min(110,Math.round(a*d/13500)));if(u.length<l)for(;u.length<l;)u.push(b(!1));else u.length>l&&(u=u.slice(0,l))};o(),e.win.addEventListener("resize",o,{passive:!0});let g=f=>{if(x)return;C===0&&(C=f);let l=Math.min(.05,(f-C)/1e3);C=f;let p=Math.sin(f*38e-5)*18+Math.sin(f*85e-5)*7;r.clearRect(0,0,a,d);for(let y=0;y<u.length;y++){let c=u[y];if(c.y+=c.speedY*l,c.phase+=l*(1.1+c.depth*.28),c.rot+=c.rotSpeed*l,c.x+=(Math.sin(c.phase)*c.drift+p*(.35+c.depth*.35))*l,c.y>d+16){u[y]=b(!0);continue}c.x<-16?c.x=a+16:c.x>a+16&&(c.x=-16);let w=.48+.52*Math.abs(Math.sin(c.phase*c.flipSpeed));r.save(),r.globalAlpha=c.alpha,r.translate(c.x,c.y),r.rotate(c.rot),r.scale(1,w),r.fillStyle=c.color,r.beginPath(),r.ellipse(0,0,c.size,c.size*.62,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(255, 255, 255, 0.55)",r.beginPath(),r.arc(c.size*.25,-c.size*.1,c.size*.24,0,Math.PI*2),r.fill(),r.restore()}m=e.win.requestAnimationFrame(g)};return m=e.win.requestAnimationFrame(g),()=>{x=!0,e.win.cancelAnimationFrame(m),e.win.removeEventListener("resize",o),s.remove()}}var Ae=[{main:"#f472b6",light:"#fbcfe8",shade:"#ec4899"},{main:"#fde047",light:"#fef08a",shade:"#eab308"},{main:"#c4b5fd",light:"#ddd6fe",shade:"#8b5cf6"},{main:"#fb7185",light:"#fecdd3",shade:"#e11d48"}];function aa(e,t){let s=Math.max(320,Math.round(e)),i=20,r=92,n=r-i,a=8,d=Math.ceil(s/a)+1,u=[],m=2;for(let l=0;l<d;l++){let p=t();p<.25?m=Math.max(1,m-1):p>.72&&(m=Math.min(5,m+1)),u.push({x:l*a,w:a,h:m*2})}let C=[],x=6;for(let l=0;l<d;l++){let p=Math.sin(l/d*Math.PI*3.5)*3;x=A(Math.round(6+p+(t()-.5)),4,11),C.push({x:l*a,w:a,h:x*2})}let b=A(Math.floor(s/72),6,24),o=s/b,g=[],f=!1;for(let l=0;l<b;l++){let p=o*l+o*(.22+t()*.56),c=Math.abs(p/s-.5)*2>.76,w;if(!f&&l===Math.floor(b*.48))w="fence",f=!0;else{let v=t();v<.26?w="sakura":v<.48?w="tulip":v<.66?w="daisy":v<.78?w="bush":v<.89?w="fence":w="butterfly"}let M=w==="sakura"?.92+t()*.26:w==="fence"?.95+t()*.1:.9+t()*.25;g.push({kind:w,x:Math.round(p),scale:Number(M.toFixed(2)),variant:Math.floor(t()*4),far:c})}return{width:s,height:r,groundY:n,hillSteps:u,backHillSteps:C,props:g}}function ne(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function oa(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-spr-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=r%2===0?"#ec4899":"#f472b6",u=r%2===0?"#f472b6":"#f9a8d4",m="#fbcfe8",C="#fce7f3";return ne(e,a,[[-14,-2,28,2,"rgba(22, 101, 52, 0.22)"],[-6,-4,12,4,"#78350f"],[-4,-24,8,22,"#78350f"],[-2,-24,2,22,"#92400e"],[2,-20,2,18,"#451a03"],[-10,-24,6,4,"#78350f"],[6,-22,6,4,"#78350f"],[-18,-32,36,10,d],[-22,-38,44,10,u],[-20,-44,40,8,u],[-16,-50,32,8,m],[-10,-54,20,4,C],[-24,-36,4,6,d],[20,-36,4,6,d],[-14,-52,8,4,C],[6,-48,8,4,C],[-2,-40,6,4,m],[-14,-38,6,4,m],[10,-36,6,4,m],[-12,-2,2,2,"#fbcfe8"],[-6,0,2,2,"#f9a8d4"],[6,-2,2,2,"#fce7f3"],[10,0,2,2,"#f472b6"]]),a}function ia(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-spr-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=Ae[r%Ae.length],u=Ae[(r+2)%Ae.length];return ne(e,a,[[-7,-14,2,14,"#15803d"],[-11,-10,4,2,"#22c55e"],[-9,-8,2,2,"#4ade80"],[-10,-20,8,6,d.main],[-10,-22,2,2,d.light],[-7,-22,2,2,d.light],[-4,-22,2,2,d.shade],[-8,-14,4,2,d.shade],[4,-18,2,18,"#15803d"],[6,-12,4,2,"#22c55e"],[6,-10,2,2,"#4ade80"],[1,-24,8,6,u.main],[1,-26,2,2,u.light],[4,-26,2,2,u.light],[7,-26,2,2,u.shade],[3,-18,4,2,u.shade]]),a}function la(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-spr-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return ne(e,n,[[-1,-16,2,16,"#16a34a"],[-5,-10,4,2,"#4ade80"],[-3,-20,6,6,"#ffffff"],[-1,-22,2,10,"#ffffff"],[-5,-18,10,2,"#ffffff"],[-1,-18,2,2,"#fde047"],[7,-10,2,10,"#15803d"],[5,-14,6,4,"#fefce8"],[7,-12,2,2,"#facc15"]]),n}function da(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-spr-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return ne(e,n,[[-20,-14,40,3,"#e2e8f0"],[-20,-7,40,3,"#cbd5e1"],[-18,-20,5,20,"#ffffff"],[-17,-22,3,2,"#ffffff"],[-7,-20,5,20,"#ffffff"],[-6,-22,3,2,"#ffffff"],[4,-20,5,20,"#ffffff"],[5,-22,3,2,"#ffffff"],[15,-20,5,20,"#ffffff"],[16,-22,3,2,"#ffffff"],[-14,-20,1,20,"#e2e8f0"],[-3,-20,1,20,"#e2e8f0"],[8,-20,1,20,"#e2e8f0"],[19,-20,1,20,"#e2e8f0"],[-12,-4,4,4,"#f9a8d4"],[-11,-3,2,2,"#fde047"]]),n}function pa(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-spr-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return ne(e,n,[[-12,-2,24,2,"rgba(22, 101, 52, 0.2)"],[-12,-8,24,8,"#166534"],[-10,-12,20,6,"#15803d"],[-6,-14,12,4,"#22c55e"],[-4,-12,6,2,"#4ade80"],[-7,-9,3,3,"#fbcfe8"],[-6,-8,1,1,"#fde047"],[3,-10,3,3,"#fef08a"],[6,-6,3,3,"#ddd6fe"]]),n}function ha(e,t,s,i,r,n,a){let d=["#f9a8d4","#fde047","#ddd6fe","#86efac"],u=d[r%d.length],m=s-(34+Math.round(a()*14)),C=h(e,"g",{class:n?"sns-spr-scene-far sns-spr-butterfly":"sns-spr-butterfly",transform:`translate(${t} ${m}) scale(${i})`});return C.style.setProperty("--sns-dur",`${(2.8+a()*1.6).toFixed(2)}s`),C.style.setProperty("--sns-delay",`${(-a()*3.5).toFixed(2)}s`),ne(e,C,[[-6,-4,4,4,u],[-4,0,2,2,u],[-5,-3,2,2,"#ffffff"],[2,-4,4,4,u],[2,0,2,2,u],[3,-3,2,2,"#ffffff"],[0,-2,2,4,"#78350f"]]),C}function Pn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-scene sns-spr-scene-overlay sns-still":"sns-spr-scene sns-spr-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-spr-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||800;if(x<80)return;let b=e.createRng(`spring-scene:${i}`),o=aa(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=h(e.doc,"g",{class:"sns-spr-scene-far"});for(let p of o.backHillSteps)g.appendChild(h(e.doc,"rect",{x:p.x,y:o.groundY-p.h,width:p.w,height:p.h+8,fill:"#86efac",opacity:"0.45"}));a.appendChild(g);let f=h(e.doc,"g");for(let p of o.props)p.kind==="sakura"?f.appendChild(oa(e.doc,p.x,o.groundY+2,p.scale,p.variant,p.far)):p.kind==="tulip"?f.appendChild(ia(e.doc,p.x,o.groundY+2,p.scale,p.variant,p.far)):p.kind==="daisy"?f.appendChild(la(e.doc,p.x,o.groundY+2,p.scale,p.far)):p.kind==="fence"?f.appendChild(da(e.doc,p.x,o.groundY+2,p.scale,p.far)):p.kind==="butterfly"?f.appendChild(ha(e.doc,p.x,o.groundY+2,p.scale,p.variant,p.far,b)):f.appendChild(pa(e.doc,p.x,o.groundY+2,p.scale,p.far));a.appendChild(f);let l=h(e.doc,"g");l.appendChild(h(e.doc,"rect",{x:0,y:o.groundY,width:o.width,height:o.height-o.groundY,fill:"#22c55e"}));for(let p of o.hillSteps)p.h>0&&(l.appendChild(h(e.doc,"rect",{x:p.x,y:o.groundY-p.h,width:p.w,height:p.h+2,fill:"#4ade80"})),l.appendChild(h(e.doc,"rect",{x:p.x,y:o.groundY-p.h,width:p.w,height:2,fill:"#86efac"})));l.appendChild(h(e.doc,"rect",{x:0,y:o.height-6,width:o.width,height:6,fill:"#15803d"})),a.appendChild(l)},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var Rn=["#fef08a","#fde047","#fbcfe8","#f9a8d4","#fce7f3"];function Tn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-sparkles sns-still":"sns-spr-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,s));let a=h(e.doc,"svg",{class:"sns-spr-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||0,b=m.height||C.offsetHeight||0;if(x<40||b<24)return;let o=e.createRng(`spring-sparkles:${i}`),g=A(Math.round(x*b/21e3),4,14);for(a.setAttribute("viewBox",`0 0 ${x} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let f=0;f<g;f++){let l=o(),p,y;l<.35?(p=18+o()*(x-36),y=10+o()*Math.min(48,b*.25)):l<.68?(p=14+o()*Math.min(90,x*.16),y=18+o()*(b-36)):(p=x-14-o()*Math.min(90,x*.16),y=18+o()*(b-36));let c=3+o()*3.8,w=2.4+o()*2.6,M=-(o()*4.5),v=Rn[Math.floor(o()*Rn.length)],S=h(e.doc,"path",{class:"sns-spr-sparkle",d:`M 0 ${-c} Q 0 0 ${c} 0 Q 0 0 0 ${c} Q 0 0 ${-c} 0 Q 0 0 0 ${-c} Z`,fill:v,transform:`translate(${p.toFixed(1)} ${y.toFixed(1)})`});S.style.setProperty("--sns-dur",`${w.toFixed(2)}s`),S.style.setProperty("--sns-delay",`${M.toFixed(2)}s`),a.appendChild(S)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var zn=`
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
`.trim();var In=["#fce7f3","#fbcfe8","#f9a8d4","#f472b6"];function ua(e,t){let s=Math.max(40,Math.round(e)),i=Math.min(16,s*.06),r=Math.max(24,s-i*2),n=A(Math.round(r/46),2,20),a=r/n,d=[],u=18;for(let m=0;m<n;m++){if(t()<.14&&n>3)continue;let C=Math.round((i+m*a+a*(.2+t()*.6))/2)*2,x=t()>.55,b=Math.round((x?22+t()*16:12+t()*12)/2)*2;u=Math.max(u,b);let o=[],g=[];for(let f=4;f<b-2;f+=6){let l=(f/6+m)%2===0?-1:1;o.push({dy:f,side:l,light:t()>.45}),t()>.52&&g.push({dy:f+2,side:l===1?-1:1,color:In[Math.floor(t()*In.length)]})}d.push({x:C,length:b,leaves:o,blossoms:g,hasBud:t()>.2,duration:3.6+t()*2.2,delay:-(t()*4)})}return{width:s,height:Math.ceil(u+10),vines:d}}function Dn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-spr-vines sns-still":"sns-spr-vines",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-spr-vines-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g");a.appendChild(u),a.appendChild(d),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0;if(o<40)return;let g=e.createRng(`spring-vines:${i}`),f=ua(o,g);for(a.setAttribute("viewBox",`0 0 ${f.width} ${f.height}`),a.style.height=`${f.height}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);let l=Math.min(16,f.width*.06);d.appendChild(h(e.doc,"rect",{x:Math.round(l),y:0,width:Math.max(8,Math.round(f.width-l*2)),height:2,fill:"#166534"}));for(let p of f.vines){let y=h(e.doc,"g",{class:"sns-spr-vine-sway",transform:`translate(${p.x} 0)`});y.style.setProperty("--sns-dur",`${p.duration.toFixed(2)}s`),y.style.setProperty("--sns-delay",`${p.delay.toFixed(2)}s`),y.appendChild(h(e.doc,"rect",{x:-1,y:0,width:2,height:p.length,fill:"#15803d"}));for(let c of p.leaves){let w=c.side>0?1:-5;y.appendChild(h(e.doc,"rect",{x:w,y:c.dy,width:4,height:2,fill:c.light?"#4ade80":"#22c55e"})),y.appendChild(h(e.doc,"rect",{x:c.side>0?3:-5,y:c.dy+2,width:2,height:2,fill:"#166534"}))}for(let c of p.blossoms){let w=c.side>0?3:-5;y.appendChild(h(e.doc,"rect",{x:w,y:c.dy,width:4,height:4,fill:c.color})),y.appendChild(h(e.doc,"rect",{x:w+1,y:c.dy+1,width:2,height:2,fill:"#fde047"}))}p.hasBud&&(y.appendChild(h(e.doc,"rect",{x:-2,y:p.length,width:4,height:4,fill:"#f472b6"})),y.appendChild(h(e.doc,"rect",{x:-1,y:p.length+2,width:2,height:2,fill:"#fce7f3"}))),u.appendChild(y)}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}var se={name:"spring",mount(e,t){let s=[];H(e,t,"spring"),s.push(e.injectStyles(zn));let i=R(e.resolveTargets(t.targets.petalCap),e.resolveTargets(t.targets["petal-cap"]),e.resolveTargets(t.targets.snowCap),e.resolveTargets(t.targets["snow-cap"]),e.getDataAttributeTargets("petal-cap"),e.getDataAttributeTargets("snow-cap")),r=R(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=R(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=R(e.resolveTargets(t.targets.vines),e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("vines"),e.getDataAttributeTargets("icicles")),d=R(e.resolveTargets(t.targets.blossoms),e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("blossoms"),e.getDataAttributeTargets("frost")),u=R(e.resolveTargets(t.targets.dewy),e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("dewy"),e.getDataAttributeTargets("frozen")),m=R(e.resolveTargets(t.targets.flowerCrown),e.resolveTargets(t.targets["flower-crown"]),e.resolveTargets(t.targets.santaHat),e.resolveTargets(t.targets["santa-hat"]),e.getDataAttributeTargets("flower-crown"),e.getDataAttributeTargets("santa-hat")),C=R(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),x=R(e.resolveTargets(t.targets.edgeNature),e.resolveTargets(t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),b=qe(t.lightColors);return i.forEach((o,g)=>{s.push($n(e,o,t.zIndex,g))}),r.forEach((o,g)=>{s.push(kn(e,o,b,t.zIndex,g))}),n.forEach((o,g)=>{s.push(Pn(e,o,t.zIndex,g))}),a.forEach((o,g)=>{s.push(Dn(e,o,t.zIndex,g))}),d.forEach(o=>{s.push(yn(e,o,t.zIndex))}),u.forEach(o=>{s.push(wn(e,o,t.zIndex))}),m.forEach(o=>{s.push(Mn(e,o,t.zIndex))}),C.forEach((o,g)=>{s.push(Tn(e,o,t.zIndex,g))}),x.forEach(o=>{s.push(Cn(e,o,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.petals)&&s.push(Ln(e,t.zIndex)),()=>{for(let o=s.length-1;o>=0;o--)s[o]();s.length=0}}};var Yn=[{main:"#fb7185",shade:"#e11d48"},{main:"#2dd4bf",shade:"#0d9488"},{main:"#fde047",shade:"#eab308"},{main:"#fb923c",shade:"#ea580c"}];function fa(e,t){let s=Math.max(40,Math.round(e)),i=Math.min(12,Math.round(s*.05)),r=Math.max(24,s-i*2),n=A(Math.floor(r/20),3,44),a=r/n,d=[],u=18;for(let m=0;m<n;m++){let C=Yn[m%Yn.length],x=Math.max(10,Math.round(a*.78)),b=15+Math.round(t()*5);u=Math.max(u,b),d.push({x:Math.round(i+m*a+a/2),width:x,length:b,color:C.main,shade:C.shade,duration:3+t()*1.6,delay:-(t()*3.5)})}return{width:s,height:u+8,pennants:d}}function Fn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-bunting sns-still":"sns-sum-bunting",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-sum-bunting-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"rect",{height:2,y:0,fill:"#b45309"}),u=h(e.doc,"g");a.appendChild(u),a.appendChild(d),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0;if(o<40)return;let g=e.createRng(`bunting:${i}`),f=fa(o,g);a.setAttribute("viewBox",`0 0 ${f.width} ${f.height}`),a.style.height=`${f.height}px`;let l=Math.min(12,Math.round(f.width*.05));for(d.setAttribute("x",String(l)),d.setAttribute("width",String(Math.max(12,f.width-l*2)));u.firstChild;)u.removeChild(u.firstChild);for(let p of f.pennants){let y=Math.round(p.width/2),c=h(e.doc,"g",{class:"sns-sum-pennant"});c.style.setProperty("--sns-dur",`${p.duration.toFixed(2)}s`),c.style.setProperty("--sns-delay",`${p.delay.toFixed(2)}s`),c.appendChild(h(e.doc,"polygon",{points:`${p.x-y},2 ${p.x+y},2 ${p.x},${2+p.length}`,fill:p.color})),c.appendChild(h(e.doc,"polygon",{points:`${p.x},2 ${p.x+y},2 ${p.x},${2+p.length}`,fill:p.shade,opacity:"0.35"})),c.appendChild(h(e.doc,"rect",{x:p.x-y,y:2,width:y*2,height:2,fill:"rgba(255,255,255,0.45)"})),u.appendChild(c)}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}function Le(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function Gn(e,t,s){let i=h(e,"svg",{class:`sns-sum-frond sns-sum-edge-${t}${s?" sns-still":""}`,viewBox:"0 0 104 82",width:"104",height:"82",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",t==="right"?{transform:"translate(104 0) scale(-1 1)"}:{}),n=h(e,"g",{class:"sns-sum-frond-sway"});return Le(e,n,[[0,0,16,4,"#78350f"],[14,2,16,4,"#92400e"],[28,4,18,4,"#14532d"],[44,6,18,4,"#15803d"],[60,10,16,4,"#16a34a"],[74,14,12,4,"#22c55e"],[84,18,8,2,"#4ade80"],[6,4,14,10,"#14532d"],[10,12,12,10,"#15803d"],[20,6,16,10,"#15803d"],[24,14,14,10,"#16a34a"],[28,22,10,8,"#22c55e"],[36,8,16,10,"#16a34a"],[40,16,14,10,"#22c55e"],[44,24,10,6,"#4ade80"],[52,10,16,10,"#16a34a"],[56,18,14,8,"#22c55e"],[60,24,8,6,"#4ade80"],[68,14,14,8,"#22c55e"],[72,20,10,6,"#4ade80"],[80,18,10,4,"#4ade80"],[16,2,14,2,"#4ade80"],[34,4,14,2,"#4ade80"],[52,6,12,2,"#4ade80"],[68,10,10,2,"#4ade80"]]),Le(e,n,[[0,6,8,14,"#14532d"],[4,18,12,14,"#15803d"],[8,30,14,12,"#16a34a"],[12,40,12,10,"#22c55e"],[16,48,8,8,"#16a34a"],[18,54,6,6,"#4ade80"],[20,60,4,4,"#4ade80"],[2,26,6,10,"#14532d"],[4,34,6,8,"#15803d"],[6,42,4,6,"#22c55e"]]),Le(e,n,[[14,12,8,8,"#451a03"],[14,12,6,6,"#78350f"],[16,14,2,2,"#b45309"],[22,16,8,8,"#451a03"],[22,16,6,6,"#78350f"],[24,18,2,2,"#b45309"]]),Le(e,n,[[32,14,6,6,"#fb7185"],[38,14,6,6,"#f43f5e"],[30,20,6,6,"#f43f5e"],[40,20,6,6,"#fb7185"],[34,24,6,6,"#fb7185"],[32,14,2,2,"#fda4af"],[42,20,2,2,"#fda4af"],[36,19,4,4,"#fde047"],[37,20,2,2,"#f97316"]]),r.appendChild(n),i.appendChild(r),i}function Nn(e,t,s){let i=t===e.doc.body||t===e.doc.documentElement,r=i?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=i?"sns-sum-edge-nature sns-sum-edge-nature-fixed":"sns-sum-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s),n.appendChild(Gn(e.doc,"left",e.reducedMotion)),n.appendChild(Gn(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),r()}}var je=["#fb7185","#fde047","#2dd4bf","#fb923c"],On=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function ca(e){return e.length!==On.length?!1:e.every((t,s)=>t.trim().toLowerCase()===On[s])}function ma(e){return!Array.isArray(e)||e.length===0||ca(e)?je:e}function ga(e,t=.56){let s=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!s)return"#78350f";let i=parseInt(s[1],16),r=Math.max(0,Math.round((i>>16&255)*t)),n=Math.max(0,Math.round((i>>8&255)*t)),a=Math.max(0,Math.round((i&255)*t));return`#${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function ba(e,t,s){let r=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(r*.04)),a=Math.max(40,r-n*2),d=Math.max(1,Math.round(a/128)),u=a/d,m=6,C=[];for(let l=n;l<r-n;l+=2){let p=(l-n)%u/u,y=Math.sin(p*Math.PI)*m,c=Math.round(y/2)*2;C.push({x:l,y:c})}let x=ma(t),b=A(r<360?38:44,34,50),o=Math.max(3,Math.floor(a/b)),g=a/o,f=[];for(let l=0;l<o;l++){let p=Math.round((n+g*(l+.5))/2)*2,y=(p-n)%u/u,c=Math.round(Math.sin(y*Math.PI)*m/2)*2,w=x[l%x.length];f.push({x:p,y:c,color:w,outline:ga(w,.56),duration:2+s()*1.6,delay:-(s()*3.2)})}return{width:r,height:28,wirePixels:C,bulbs:f}}function Hn(e,t,s,i,r){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-sum-lights sns-still":"sns-sum-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i);let d=h(e.doc,"svg",{class:"sns-sum-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=h(e.doc,"g"),m=h(e.doc,"g");d.appendChild(u),d.appendChild(m),a.appendChild(d),t.appendChild(a);let C=b=>{let o=t,g=b.width||o.offsetWidth||0;if(g<48)return;let f=e.createRng(`summer-lights:${r}`),l=ba(g,s,f);for(d.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),d.style.width=`${l.width}px`,d.style.height=`${l.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(let p=0;p<l.wirePixels.length;p++){let y=l.wirePixels[p];u.appendChild(h(e.doc,"rect",{x:y.x,y:y.y,width:2,height:2,fill:p%2===0?"#b45309":"#d97706"}))}for(let p of l.bulbs){let y=h(e.doc,"g",{class:"sns-sum-bulb-group",transform:`translate(${p.x} ${p.y})`});y.style.setProperty("--sns-dur",`${p.duration.toFixed(2)}s`),y.style.setProperty("--sns-delay",`${p.delay.toFixed(2)}s`),y.appendChild(h(e.doc,"rect",{x:-1,y:2,width:2,height:2,fill:"#92400e"})),y.appendChild(h(e.doc,"rect",{x:-2,y:4,width:4,height:2,fill:"#78350f"})),y.appendChild(h(e.doc,"rect",{class:"sns-sum-bulb-glow",x:-7,y:5,width:14,height:14,rx:7,fill:p.color,opacity:"0.3"})),y.appendChild(h(e.doc,"rect",{x:-4,y:6,width:8,height:10,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-6,y:8,width:12,height:6,fill:p.outline}));let c=h(e.doc,"g",{class:"sns-sum-bulb"});c.appendChild(h(e.doc,"rect",{x:-2,y:6,width:4,height:10,fill:p.color})),c.appendChild(h(e.doc,"rect",{x:-4,y:8,width:8,height:6,fill:p.color})),c.appendChild(h(e.doc,"rect",{x:-2,y:8,width:2,height:2,fill:"rgba(254, 249, 195, 0.9)"})),y.appendChild(c),m.appendChild(y)}},x=e.observeResize(t,C);return()=>{x(),a.remove(),n()}}var Bn=[{body:"#2dd4bf",stripe:"#fef08a",fin:"#0f766e"},{body:"#fb7185",stripe:"#ffffff",fin:"#be123c"},{body:"#facc15",stripe:"#0ea5e9",fin:"#a16207"}];function ya(e,t){let s=Math.max(320,Math.round(e)),i=22,r=96,n=r-i,a=8,d=Math.ceil(s/a)+1,u=[],m=2;for(let l=0;l<d;l++){let p=t();p<.24?m=Math.max(0,m-1):p>.72&&(m=Math.min(5,m+1)),u.push({x:l*a,w:a,h:m*2})}let C=Math.round(s*(.28+t()*.44)),x=A(Math.floor(s/82),5,20),b=s/x,o=[],g=!1,f=!1;for(let l=0;l<x;l++){let p=b*l+b*(.22+t()*.56),c=Math.abs(p/s-.5)*2>.78,w;if(!g&&l===Math.floor(x*.5))w="umbrella",g=!0;else if(!f&&l===Math.max(1,Math.floor(x*.3)))w="surfboard",f=!0;else{let v=t();v<.32?w="palm":v<.44?w="surfboard":v<.62?w="starfish":v<.8?w="shell":w="duneGrass"}let M=w==="palm"?.92+t()*.24:w==="umbrella"?.96+t()*.1:.88+t()*.22;o.push({kind:w,x:Math.round(p),scale:Number(M.toFixed(2)),variant:Math.floor(t()*3),far:c})}return{width:s,height:r,groundY:n,sunX:C,duneSteps:u,props:o}}function q(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function wa(e,t,s){let i=h(e,"g",{class:"sns-sum-sun-pulse",transform:`translate(${t} ${s})`});return q(e,i,[[-26,-12,52,12,"rgba(254, 240, 138, 0.22)"],[-22,-20,44,20,"rgba(254, 240, 138, 0.28)"],[-16,-24,32,4,"rgba(253, 224, 71, 0.26)"],[-18,-10,36,10,"#f59e0b"],[-16,-16,32,8,"#facc15"],[-12,-20,24,6,"#fde047"],[-8,-22,16,4,"#fef08a"],[-24,-18,4,2,"#fef08a"],[20,-18,4,2,"#fef08a"],[-2,-28,4,4,"#fef08a"],[-16,-26,2,2,"#fde047"],[14,-26,2,2,"#fde047"]]),i}function xa(e,t,s,i,r,n,a){let d=r%2===0?1:-1,u=h(e,"g",{class:n?"sns-sum-scene-far":"",transform:`translate(${t} ${s}) scale(${i*d} ${i})`});u.appendChild(h(e,"rect",{x:-10,y:-2,width:22,height:2,fill:"rgba(180, 83, 9, 0.24)"}));let m=h(e,"g",{class:a?"":"sns-sum-palm-sway"});return m.style.setProperty("--sns-dur",`${(4.6+r*.6).toFixed(2)}s`),m.style.setProperty("--sns-delay",`${(-r*1.1).toFixed(2)}s`),q(e,m,[[-4,-8,8,8,"#78350f"],[-2,-8,4,8,"#92400e"],[-2,-16,6,8,"#78350f"],[0,-16,4,8,"#b45309"],[0,-24,6,8,"#78350f"],[2,-24,4,8,"#92400e"],[2,-32,6,8,"#78350f"],[4,-32,4,8,"#b45309"],[4,-40,6,8,"#78350f"],[6,-40,2,8,"#92400e"],[6,-46,4,6,"#92400e"],[-4,-6,8,2,"#451a03"],[-2,-14,6,2,"#451a03"],[0,-22,6,2,"#451a03"],[2,-30,6,2,"#451a03"],[4,-38,6,2,"#451a03"],[4,-46,4,4,"#451a03"],[6,-46,2,2,"#78350f"],[10,-44,4,4,"#5c2d12"],[10,-44,2,2,"#92400e"],[4,-52,8,6,"#14532d"],[2,-54,12,4,"#15803d"],[4,-56,8,2,"#22c55e"],[-6,-52,10,4,"#15803d"],[-12,-50,10,4,"#16a34a"],[-18,-46,10,4,"#15803d"],[-22,-42,6,4,"#14532d"],[-16,-48,8,2,"#4ade80"],[-10,-52,6,2,"#4ade80"],[-4,-46,8,4,"#14532d"],[-10,-42,8,4,"#15803d"],[-14,-38,6,4,"#16a34a"],[-16,-34,4,4,"#14532d"],[10,-52,10,4,"#15803d"],[18,-50,10,4,"#16a34a"],[24,-46,8,4,"#15803d"],[28,-42,6,4,"#14532d"],[14,-52,10,2,"#4ade80"],[22,-48,6,2,"#22c55e"],[12,-46,8,4,"#14532d"],[18,-42,8,4,"#15803d"],[22,-38,6,4,"#16a34a"],[24,-34,4,4,"#14532d"]]),u.appendChild(m),u}function Ca(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-sum-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return q(e,n,[[-16,-2,32,2,"rgba(180, 83, 9, 0.24)"],[-1,-30,2,30,"#92400e"],[0,-30,1,30,"#b45309"],[-20,-28,40,2,"#9f1239"],[-22,-30,44,4,"#f43f5e"],[-18,-34,36,4,"#fb7185"],[-14,-38,28,4,"#f43f5e"],[-8,-42,16,4,"#fb7185"],[-2,-44,4,2,"#facc15"],[-12,-34,8,6,"#ffffff"],[-10,-38,6,4,"#f8fafc"],[4,-34,8,6,"#ffffff"],[4,-38,6,4,"#f8fafc"],[-4,-42,4,4,"#ffffff"],[-22,-26,4,2,"#fb7185"],[-14,-26,4,2,"#ffffff"],[-6,-26,4,2,"#fb7185"],[2,-26,4,2,"#ffffff"],[10,-26,4,2,"#fb7185"],[18,-26,4,2,"#ffffff"]]),n}function Ma(e,t,s,i,r,n){let a=Bn[r%Bn.length],d=h(e,"g",{class:n?"sns-sum-scene-far":"",transform:`translate(${t} ${s}) scale(${i}) rotate(-10)`});return q(e,d,[[-6,-2,12,2,"rgba(180, 83, 9, 0.22)"],[4,-10,4,4,a.fin],[-4,-14,8,14,a.body],[-6,-26,12,14,a.body],[-4,-34,8,8,a.body],[-2,-38,4,4,a.body],[-1,-36,2,34,a.stripe],[-4,-28,2,8,"rgba(255,255,255,0.45)"]]),d}function va(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-sum-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return q(e,n,[[-1,-10,2,4,"#fb7185"],[-3,-6,6,4,"#fb7185"],[-7,-6,4,2,"#fb7185"],[3,-6,4,2,"#fb7185"],[-5,-2,3,2,"#f97316"],[2,-2,3,2,"#f97316"],[-1,-5,2,2,"#fef08a"]]),n}function Sa(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-sum-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return q(e,n,[[-5,-2,10,2,"#fed7aa"],[-6,-6,12,4,"#ffedd5"],[-4,-8,8,2,"#ffffff"],[-2,-6,1,4,"#fdba74"],[1,-6,1,4,"#fdba74"]]),n}function ka(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-sum-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return q(e,n,[[-6,-4,2,4,"#16a34a"],[-8,-8,2,4,"#22c55e"],[-2,-10,2,10,"#15803d"],[2,-8,2,8,"#22c55e"],[4,-12,2,4,"#4ade80"],[6,-6,2,6,"#16a34a"]]),n}function Wn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-scene sns-sum-scene-overlay sns-still":"sns-sum-scene sns-sum-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-sum-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||800;if(x<80)return;let b=e.createRng(`summer-scene:${i}`),o=ya(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=o.groundY-12;a.appendChild(wa(e.doc,o.sunX,g));let f=h(e.doc,"g");f.appendChild(h(e.doc,"rect",{x:0,y:g,width:o.width,height:14,fill:"#0284c7"})),f.appendChild(h(e.doc,"rect",{x:0,y:g+4,width:o.width,height:10,fill:"#0ea5e9"})),f.appendChild(h(e.doc,"rect",{x:0,y:g+8,width:o.width,height:6,fill:"#2dd4bf"}));let l=h(e.doc,"g",{class:e.reducedMotion?"":"sns-sum-wave-shimmer"});for(let c=8;c<o.width-16;c+=48)l.appendChild(h(e.doc,"rect",{x:c,y:g+10,width:24,height:2,fill:"rgba(255, 255, 255, 0.85)"})),l.appendChild(h(e.doc,"rect",{x:c+18,y:g+3,width:14,height:2,fill:"rgba(186, 230, 253, 0.7)"}));f.appendChild(l),a.appendChild(f);let p=h(e.doc,"g");for(let c of o.props)c.kind==="palm"?p.appendChild(xa(e.doc,c.x,o.groundY+2,c.scale,c.variant,c.far,e.reducedMotion)):c.kind==="umbrella"?p.appendChild(Ca(e.doc,c.x,o.groundY+2,c.scale,c.far)):c.kind==="surfboard"?p.appendChild(Ma(e.doc,c.x,o.groundY+2,c.scale,c.variant,c.far)):c.kind==="starfish"?p.appendChild(va(e.doc,c.x,o.groundY+6,c.scale,c.far)):c.kind==="shell"?p.appendChild(Sa(e.doc,c.x,o.groundY+6,c.scale,c.far)):p.appendChild(ka(e.doc,c.x,o.groundY+2,c.scale,c.far));a.appendChild(p);let y=h(e.doc,"g");y.appendChild(h(e.doc,"rect",{x:0,y:o.groundY,width:o.width,height:o.height-o.groundY,fill:"#fcd34d"}));for(let c of o.duneSteps)c.h>0&&(y.appendChild(h(e.doc,"rect",{x:c.x,y:o.groundY-c.h,width:c.w,height:c.h+2,fill:"#fde68a"})),y.appendChild(h(e.doc,"rect",{x:c.x,y:o.groundY-c.h+2,width:c.w,height:2,fill:"#fcd34d"})));y.appendChild(h(e.doc,"rect",{x:0,y:o.height-6,width:o.width,height:6,fill:"#f59e0b"}));for(let c=14;c<o.width-14;c+=36)y.appendChild(h(e.doc,"rect",{x:c,y:o.groundY+4+c*7%8,width:2,height:2,fill:"#fef9c3",opacity:"0.85"}));a.appendChild(y)},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var _n=["#fef08a","#fde047","#7dd3fc","#ffffff"];function Vn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-sparkles sns-still":"sns-sum-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,s));let a=h(e.doc,"svg",{class:"sns-sum-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||0,b=m.height||C.offsetHeight||0;if(x<40||b<24)return;let o=e.createRng(`summer-sparkles:${i}`),g=A(Math.round(x*b/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${x} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let f=0;f<g;f++){let l=o(),p,y;l<.35?(p=18+o()*(x-36),y=10+o()*Math.min(48,b*.25)):l<.68?(p=14+o()*Math.min(90,x*.16),y=18+o()*(b-36)):(p=x-14-o()*Math.min(90,x*.16),y=18+o()*(b-36));let c=3.2+o()*3.8,w=2.4+o()*2.4,M=-(o()*4.2),v=_n[Math.floor(o()*_n.length)],S=h(e.doc,"path",{class:"sns-sum-sparkle",d:`M 0 ${-c} Q 0 0 ${c} 0 Q 0 0 0 ${c} Q 0 0 ${-c} 0 Q 0 0 0 ${-c} Z`,fill:v,transform:`translate(${p.toFixed(1)} ${y.toFixed(1)})`});S.style.setProperty("--sns-dur",`${w.toFixed(2)}s`),S.style.setProperty("--sns-delay",`${M.toFixed(2)}s`),a.appendChild(S)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var Un=`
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
`.trim();function Ea(e,t,s,i,r){let n=h(e,"g",{transform:`translate(${s} ${i})`,opacity:String(r),"shape-rendering":"crispEdges"}),a=[[-2,-2,4,4,"#fde047"],[-3,-1,6,2,"#fef08a"],[-1,-3,2,6,"#fef08a"],[-1,-6,2,2,"#facc15"],[-1,4,2,2,"#facc15"],[-6,-1,2,2,"#facc15"],[4,-1,2,2,"#facc15"],[-5,-5,2,2,"#fef08a"],[3,-5,2,2,"#fef08a"],[-5,3,2,2,"#fef08a"],[3,3,2,2,"#fef08a"]];for(let[d,u,m,C,x]of a)n.appendChild(h(e,"rect",{x:d,y:u,width:m,height:C,fill:x}));t.appendChild(n)}function $a(e,t,s,i,r){let n=h(e,"g",{transform:`translate(${s} ${i})`,opacity:String(r),"shape-rendering":"crispEdges"}),a=[[-1,-6,2,4,"#fb7185"],[-2,-2,4,4,"#fb7185"],[-6,-2,4,2,"#fb7185"],[2,-2,4,2,"#fb7185"],[-4,2,2,4,"#fb923c"],[2,2,2,4,"#fb923c"],[-1,-1,2,2,"#fef08a"]];for(let[d,u,m,C,x]of a)n.appendChild(h(e,"rect",{x:d,y:u,width:m,height:C,fill:x}));t.appendChild(n)}function Qn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-sum-sun-glow",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=(a,d,u,m,C)=>{let x=h(e.doc,"svg",{class:`sns-sum-sun-corner sns-sum-sun-${a}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true"});return d==="sun"?Ea(e.doc,x,u,m,C):$a(e.doc,x,u,m,C),x};return r.appendChild(n("tr","sun",24,12,.62)),r.appendChild(n("bl","starfish",12,24,.52)),r.appendChild(n("br","sun",24,24,.45)),t.appendChild(r),()=>{r.remove(),i()}}function Xn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-sum-sun-hat",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s+1);let n=h(e.doc,"svg",{class:"sns-sum-sun-hat-svg",viewBox:"0 0 44 28",width:"32",height:"20",focusable:"false","aria-hidden":"true"});return n.appendChild(h(e.doc,"ellipse",{cx:"22",cy:"20",rx:"20",ry:"6.2",fill:"#d97706"})),n.appendChild(h(e.doc,"ellipse",{cx:"22",cy:"18.5",rx:"20",ry:"5.8",fill:"#fde68a"})),n.appendChild(h(e.doc,"ellipse",{cx:"22",cy:"18.5",rx:"15.5",ry:"3.8",fill:"none",stroke:"#f59e0b","stroke-width":"0.9","stroke-dasharray":"3 2"})),n.appendChild(h(e.doc,"path",{d:"M 11 18 C 11 8, 15 4, 22 4 C 29 4, 33 8, 33 18 Z",fill:"#fcd34d"})),n.appendChild(h(e.doc,"path",{d:"M 14 14 C 15 8, 18 6, 22 6",fill:"none",stroke:"rgba(255, 255, 255, 0.55)","stroke-width":"2","stroke-linecap":"round"})),n.appendChild(h(e.doc,"path",{d:"M 11.2 14.5 Q 22 17.6 32.8 14.5 L 33 18 Q 22 21 11 18 Z",fill:"#2dd4bf"})),n.appendChild(h(e.doc,"path",{d:"M 11.5 15.2 Q 22 18.2 32.5 15.2",fill:"none",stroke:"#0ea5e9","stroke-width":"1",opacity:"0.75"})),n.appendChild(h(e.doc,"circle",{cx:"30.5",cy:"16.5",r:"2.1",fill:"#fb7185"})),n.appendChild(h(e.doc,"circle",{cx:"30.5",cy:"16.5",r:"0.8",fill:"#fef08a"})),r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}var qn=["254, 240, 138","253, 224, 71","251, 146, 60","125, 211, 252"];function jn(e,t){if(e.reducedMotion)return()=>{};let s=e.doc.createElement("div");s.className="sns-sum-motes",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(50,t+20));let i=e.doc.createElement("canvas");i.className="sns-sum-motes-canvas",i.setAttribute("aria-hidden","true"),s.appendChild(i),e.doc.body.appendChild(s);let r=i.getContext("2d");if(!r)return s.remove(),()=>{};let n=e.createRng("sun-motes"),a=0,d=0,u=[],m=0,C=0,x=!1,b=f=>{let l=n()<.28,p=l?6+n()*10:1.5+n()*2.5,y=l?10+n()*12:16+n()*20,c=l?.08+n()*.12:.35+n()*.45,w=qn[Math.floor(n()*(l?3:qn.length))];return{x:n()*a,y:f?d+p+n()*20:n()*d,radius:p,speedY:y,drift:8+n()*14,phase:n()*Math.PI*2,alpha:c,color:w,kind:l?"bokeh":"mote"}},o=()=>{let f=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,d=e.win.innerHeight||768,i.width=Math.round(a*f),i.height=Math.round(d*f),r.setTransform(f,0,0,f,0,0);let l=Math.max(28,Math.min(72,Math.round(a*d/18e3)));if(u.length<l)for(;u.length<l;)u.push(b(!1));else u.length>l&&(u=u.slice(0,l))};o(),e.win.addEventListener("resize",o,{passive:!0});let g=f=>{if(x)return;C===0&&(C=f);let l=Math.min(.05,(f-C)/1e3);C=f;let p=Math.sin(f*28e-5)*10;r.clearRect(0,0,a,d);for(let y=0;y<u.length;y++){let c=u[y];if(c.y-=c.speedY*l,c.phase+=l*(.65+(c.kind==="bokeh"?.15:.35)),c.x+=(Math.sin(c.phase)*c.drift+p*(c.kind==="bokeh"?.45:.7))*l,c.y<-c.radius-16){u[y]=b(!0);continue}c.x<-c.radius-16?c.x=a+c.radius+16:c.x>a+c.radius+16&&(c.x=-c.radius-16);let w=.75+.25*Math.sin(c.phase*1.4),M=Math.min(1,c.alpha*w);if(c.kind==="bokeh")r.beginPath(),r.arc(c.x,c.y,c.radius,0,Math.PI*2),r.fillStyle=`rgba(${c.color}, ${M.toFixed(3)})`,r.fill();else{let v=Math.max(2,Math.round(c.radius*1.5));r.fillStyle=`rgba(${c.color}, ${M.toFixed(3)})`,r.fillRect(Math.round(c.x),Math.round(c.y),v,v)}}m=e.win.requestAnimationFrame(g)};return m=e.win.requestAnimationFrame(g),()=>{x=!0,e.win.cancelAnimationFrame(m),e.win.removeEventListener("resize",o),s.remove()}}function Kn(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-sum-sunny sns-still":"sns-sum-sunny",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=e.doc.createElement("span");return n.className="sns-sum-sunny-sheen",r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}function Aa(e,t,s,i){let r=e.getComputedStyle(t),n=Math.max(0,Math.min(s/2,i/2)),a=A(O(r.borderTopLeftRadius,0),0,n),d=A(O(r.borderTopRightRadius,0),0,n);return[a,d]}function La(e,t,s,i){if(e<s&&s>0){let r=s-e;return s-Math.sqrt(Math.max(0,s*s-r*r))}if(e>t-i&&i>0){let r=e-(t-i);return i-Math.sqrt(Math.max(0,i*i-r*r))}return 0}function Pa(e,t,s,i,r){let a=Math.max(20,Math.round(e)),d=Math.max(16,Math.round(t)),u=a<=d+16,m=Math.min(u?d*.28:Math.max(s,i)*.72,10),C=u?a*.12:s>2?Math.max(0,s*.16):0,x=u?a*.12:i>2?Math.max(0,i*.16):0,b=Math.floor(C/2)*2,o=Math.ceil((a-x)/2)*2,g=Math.max(8,o-b),f=Math.max(4,Math.floor(g/2)),l=u||d<=48?4:5,p=u?.5:Math.max(1.5,Math.round(g/72)+.5),y=u?0:r()*Math.PI*2,c=r()*Math.PI*2,w=[];for(let k=0;k<f;k++){let P=(k+.5)/f,z=Math.pow(Math.sin(P*Math.PI),.4);if(u)w.push(A(Math.round(z*l),1,l));else{let T=.5+.5*Math.sin(P*Math.PI*2*p+y),D=.5+.5*Math.sin(P*Math.PI*2*(p*1.5)+c),Y=Math.pow(T,.85)*.65+D*.35,F=Math.round((.28+Y*.72)*l*(.45+.55*z));w.push(A(F,1,l))}}let M=[...w];for(let k=1;k<f;k++)M[k]>M[k-1]+1&&(M[k]=M[k-1]+1);for(let k=f-2;k>=0;k--)M[k]>M[k+1]+1&&(M[k]=M[k+1]+1);f>=4&&(M[0]=Math.min(M[0],1),M[f-1]=Math.min(M[f-1],1));let v=[],S=0,E=2;for(let k=0;k<f;k++){let P=b+k*2,z=P+2/2,T=La(A(z,0,a),a,s,i),D=Math.min(T,m),Y=Math.round(D/2)*2,F=M[k]*2,G=Y-F,N=Y+2;G<S&&(S=G),N>E&&(E=N);let W=M[k]>=Math.max(2,l-1)||k>0&&M[k]>M[k-1];v.push({x:P,topY:G,bottomY:N,foam:W})}let L=Math.ceil(Math.abs(S))+2,$=Math.ceil(E+L+2);return{cols:v,px:2,overhangTop:L,viewHeight:$}}function Zn(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sum-wave-cap sns-still":"sns-sum-wave-cap",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-sum-wave-cap-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),d=h(e.doc,"g"),u=h(e.doc,"g");a.appendChild(d),a.appendChild(u),n.appendChild(a),t.appendChild(n);let m=x=>{let b=t,o=x.width||b.offsetWidth||0,g=x.height||b.offsetHeight||0;if(o<20||g<14)return;let[f,l]=Aa(e.win,t,o,g),p=e.createRng(`wave-cap:${i}`),{cols:y,px:c,overhangTop:w,viewHeight:M}=Pa(o,g,f,l,p);for(a.setAttribute("viewBox",`0 ${-w} ${o} ${M}`),a.style.left="0px",a.style.top=`${-w}px`,a.style.width=`${o}px`,a.style.height=`${M}px`;d.firstChild;)d.removeChild(d.firstChild);for(;u.firstChild;)u.removeChild(u.firstChild);for(let v of y){let S=v.bottomY-v.topY;d.appendChild(h(e.doc,"rect",{x:v.x,y:v.topY,width:c,height:S,fill:"#0ea5e9"})),d.appendChild(h(e.doc,"rect",{x:v.x,y:v.bottomY-c,width:c,height:c,fill:"#0284c7"})),S>=c*3&&d.appendChild(h(e.doc,"rect",{x:v.x,y:v.topY+c,width:c,height:c,fill:v.foam?"#2dd4bf":"#38bdf8"})),u.appendChild(h(e.doc,"rect",{x:v.x,y:v.topY,width:c,height:c,fill:v.foam?"#ffffff":"#7dd3fc"}))}if(!e.reducedMotion&&o>=110){let v=Math.min(3,Math.max(1,Math.floor(o/200)));for(let S=0;S<v;S++){let E=y[Math.floor((.18+p()*.64)*y.length)];if(!E)continue;let L=h(e.doc,"rect",{class:"sns-sum-drop",x:E.x,y:E.bottomY,width:2,height:2,fill:S%2===0?"#7dd3fc":"#e0f2fe"});L.style.setProperty("--sns-dur",`${(2.8+p()*2).toFixed(2)}s`),L.style.setProperty("--sns-delay",`${(-p()*3.8).toFixed(2)}s`),u.appendChild(L)}}},C=e.observeResize(t,m);return()=>{C(),n.remove(),r()}}var Jn=["#ff4d4d","#ffd23f","#3ddc84","#4da3ff"];function Ra(e){return e.length!==Jn.length?!1:e.every((t,s)=>t.trim().toLowerCase()===Jn[s])}var re={name:"summer",mount(e,t){let s=[];H(e,t,"summer"),s.push(e.injectStyles(Un));let i=R(e.resolveTargets(t.targets.waveCap??t.targets["wave-cap"]??t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("wave-cap"),e.getDataAttributeTargets("snow-cap")),r=R(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=R(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=R(e.resolveTargets(t.targets.bunting??t.targets.icicles),e.getDataAttributeTargets("bunting"),e.getDataAttributeTargets("icicles")),d=R(e.resolveTargets(t.targets.sunGlow??t.targets["sun-glow"]??t.targets.frost),e.getDataAttributeTargets("sun-glow"),e.getDataAttributeTargets("frost")),u=R(e.resolveTargets(t.targets.sunny??t.targets.frozen),e.getDataAttributeTargets("sunny"),e.getDataAttributeTargets("frozen")),m=R(e.resolveTargets(t.targets.sunHat??t.targets["sun-hat"]??t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("sun-hat"),e.getDataAttributeTargets("santa-hat")),C=R(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),x=R(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature")),b=Ra(t.lightColors)?je:t.lightColors;return i.forEach((o,g)=>{s.push(Zn(e,o,t.zIndex,g))}),r.forEach((o,g)=>{s.push(Hn(e,o,b,t.zIndex,g))}),n.forEach((o,g)=>{s.push(Wn(e,o,t.zIndex,g))}),a.forEach((o,g)=>{s.push(Fn(e,o,t.zIndex,g))}),d.forEach(o=>{s.push(Qn(e,o,t.zIndex))}),u.forEach(o=>{s.push(Kn(e,o,t.zIndex))}),m.forEach(o=>{s.push(Xn(e,o,t.zIndex))}),C.forEach((o,g)=>{s.push(Vn(e,o,t.zIndex,g))}),x.forEach(o=>{s.push(Nn(e,o,t.zIndex+1))}),(t.snowfall||t.raw.particles||t.raw.sunMotes)&&s.push(jn(e,t.zIndex)),()=>{for(let o=s.length-1;o>=0;o--)s[o]();s.length=0}}};function ue(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function es(e,t,s){let i=h(e,"svg",{class:`sns-edge-bough sns-edge-${t}${s?" sns-still":""}`,viewBox:"0 0 96 76",width:"96",height:"76",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),r=h(e,"g",t==="right"?{transform:"translate(96 0) scale(-1 1)"}:{}),n=h(e,"g",{class:"sns-sway"});return ue(e,n,[[0,0,12,6,"#5c3a21"],[10,4,14,4,"#5c3a21"],[22,6,14,4,"#6b4423"],[34,8,12,4,"#6b4423"],[44,10,10,4,"#78350f"],[12,8,4,12,"#5c3a21"],[14,18,4,10,"#6b4423"]]),ue(e,n,[[0,6,26,8,"#14532d"],[2,12,22,6,"#166534"],[6,16,14,6,"#15803d"],[20,4,24,10,"#14532d"],[22,10,26,8,"#166534"],[26,16,20,6,"#15803d"],[30,20,12,4,"#22c55e"],[42,6,20,8,"#14532d"],[46,12,22,6,"#166534"],[54,16,18,4,"#15803d"],[64,18,12,4,"#22c55e"],[72,20,6,2,"#22c55e"],[4,20,18,12,"#14532d"],[6,26,16,10,"#166534"],[8,34,12,8,"#15803d"],[10,40,8,6,"#22c55e"],[12,44,4,4,"#22c55e"]]),ue(e,n,[[0,0,24,4,"#ffffff"],[2,4,18,2,"#dbeafe"],[24,2,22,4,"#ffffff"],[26,6,16,2,"#dbeafe"],[44,6,18,4,"#ffffff"],[48,10,12,2,"#dbeafe"],[62,12,10,4,"#ffffff"],[6,22,10,4,"#ffffff"],[8,26,6,2,"#dbeafe"]]),ue(e,n,[[18,12,6,6,"#dc2626"],[18,12,2,2,"#fca5a5"],[24,16,6,6,"#b91c1c"],[24,16,2,2,"#fca5a5"],[14,18,6,6,"#ef4444"],[14,18,2,2,"#fecaca"],[42,14,6,6,"#dc2626"],[42,14,2,2,"#fca5a5"],[48,18,6,6,"#b91c1c"],[48,18,2,2,"#fca5a5"],[28,24,8,8,"#78350f"],[30,22,4,2,"#92400e"],[30,26,2,2,"#b45309"],[32,28,2,2,"#b45309"]]),ue(e,n,[[54,22,2,8,"#bae6fd"],[54,30,2,4,"#e0f2fe"],[16,48,2,6,"#bae6fd"],[16,54,2,4,"#e0f2fe"]]),r.appendChild(n),i.appendChild(r),i}function ts(e,t,s){let i=t===e.doc.body||t===e.doc.documentElement,r=i?()=>{}:e.ensurePositioned(t),n=e.doc.createElement("div");return n.className=i?"sns-edge-nature sns-edge-nature-fixed":"sns-edge-nature",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s),n.appendChild(es(e.doc,"left",e.reducedMotion)),n.appendChild(es(e.doc,"right",e.reducedMotion)),t.appendChild(n),()=>{n.remove(),r()}}function Ta(e,t,s,i,r,n){let a=h(e,"g",{transform:`translate(${s} ${i})`,opacity:String(n),stroke:"#e0f2fe","stroke-width":"1.1","stroke-linecap":"round",fill:"none"});for(let d=0;d<6;d++){let u=d*60,m=h(e,"g",{transform:`rotate(${u})`});m.appendChild(h(e,"line",{x1:"0",y1:"0",x2:"0",y2:String(-r)}));let C=-r*.58,x=r*.28;m.appendChild(h(e,"path",{d:`M ${(-x*.72).toFixed(1)} ${(C-x*.62).toFixed(1)} L 0 ${C.toFixed(1)} L ${(x*.72).toFixed(1)} ${(C-x*.62).toFixed(1)}`})),a.appendChild(m)}t.appendChild(a)}function ns(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-frost",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=(a,d,u,m,C)=>{let x=h(e.doc,"svg",{class:`sns-frost-corner sns-frost-${a}`,viewBox:"0 0 36 36",focusable:"false","aria-hidden":"true"});return Ta(e.doc,x,d,u,m,C),x};return r.appendChild(n("tr",24,12,7.5,.55)),r.appendChild(n("bl",12,24,6.5,.45)),r.appendChild(n("br",24,24,8.5,.5)),t.appendChild(r),()=>{r.remove(),i()}}function ss(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className=e.reducedMotion?"sns-frozen sns-still":"sns-frozen",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s);let n=e.doc.createElement("span");return n.className="sns-frozen-sheen",r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}function za(e,t){let s=Math.max(40,e),i=Math.min(14,s*.06),r=Math.max(24,s-i*2),n=A(Math.round(r/18),3,42),a=r/n,d=[],u=14;for(let m=0;m<n;m++){let C=t()>.62;if(t()<.14)continue;let b=A(a*(.45+t()*.4),5,13),o=C?16+t()*16:7+t()*10;u=Math.max(u,o),d.push({x:i+m*a+a*(.2+t()*.6),width:b,length:o})}return{width:s,height:Math.ceil(u+6),spikes:d}}function rs(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-icicles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-icicles-svg",focusable:"false","aria-hidden":"true"}),d=h(e.doc,"defs"),u=`sns-icicle-grad-${i}`,m=h(e.doc,"linearGradient",{id:u,x1:"0%",y1:"0%",x2:"0%",y2:"100%"});m.appendChild(h(e.doc,"stop",{offset:"0%","stop-color":"#ffffff","stop-opacity":"0.95"})),m.appendChild(h(e.doc,"stop",{offset:"45%","stop-color":"#bae6fd","stop-opacity":"0.86"})),m.appendChild(h(e.doc,"stop",{offset:"100%","stop-color":"#e0f2fe","stop-opacity":"0.7"})),d.appendChild(m),a.appendChild(d);let C=h(e.doc,"path",{fill:"rgba(240, 249, 255, 0.9)"}),x=h(e.doc,"g");a.appendChild(x),a.appendChild(C),n.appendChild(a),t.appendChild(n);let b=g=>{let f=g.width||t.offsetWidth||0;if(f<40)return;let l=e.createRng(`icicles:${i}`),p=za(f,l);a.setAttribute("viewBox",`0 0 ${p.width} ${p.height}`),a.style.height=`${p.height}px`;let y=Math.min(14,p.width*.06);for(C.setAttribute("d",`M ${y.toFixed(1)} 0 L ${(p.width-y).toFixed(1)} 0 L ${(p.width-y-4).toFixed(1)} 2.5 L ${(y+4).toFixed(1)} 2.5 Z`);x.firstChild;)x.removeChild(x.firstChild);for(let c of p.spikes){let w=c.width/2,M=h(e.doc,"g");M.appendChild(h(e.doc,"path",{d:`M ${(c.x-w).toFixed(1)} 0 Q ${(c.x-w*.35).toFixed(1)} ${(c.length*.52).toFixed(1)}, ${c.x.toFixed(1)} ${c.length.toFixed(1)} Q ${(c.x+w*.35).toFixed(1)} ${(c.length*.52).toFixed(1)}, ${(c.x+w).toFixed(1)} 0 Z`,fill:`url(#${u})`})),M.appendChild(h(e.doc,"path",{d:`M ${(c.x-w*.32).toFixed(1)} 1.5 L ${(c.x-.3).toFixed(1)} ${(c.length*.72).toFixed(1)}`,stroke:"rgba(255, 255, 255, 0.9)","stroke-width":"0.9","stroke-linecap":"round"})),x.appendChild(M)}},o=e.observeResize(t,b);return()=>{o(),n.remove(),r()}}var Ia="#1e293b";function Da(e,t=.52){let s=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!s)return Ia;let i=parseInt(s[1],16),r=Math.max(0,Math.round((i>>16&255)*t)),n=Math.max(0,Math.round((i>>8&255)*t)),a=Math.max(0,Math.round((i&255)*t));return`#${r.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}${a.toString(16).padStart(2,"0")}`}function Ya(e,t,s){let r=Math.max(60,Math.round(e)),n=Math.min(20,Math.round(r*.04)),a=Math.max(40,r-n*2),d=Math.max(1,Math.round(a/120)),u=a/d,m=4,C=[],x=[];for(let l=n;l<r-n;l+=2){let p=(l-n)%u/u,y=Math.sin(p*Math.PI)*m,c=Math.round(y/2)*2;C.push({x:l,y:c}),x.push(`${l===n?"M":"L"} ${l} ${c}`)}let b=A(r<360?34:38,30,44),o=Math.max(3,Math.floor(a/b)),g=a/o,f=[];for(let l=0;l<o;l++){let p=Math.round((n+g*(l+.5))/2)*2,y=(p-n)%u/u,c=Math.round(Math.sin(y*Math.PI)*m/2)*2,w=t[l%t.length];f.push({x:p,y:c,color:w,outline:Da(w,.52),angle:0,duration:1.6+s()*1.4,delay:-(s()*3)})}return{width:r,height:24,wirePath:x.join(" "),wirePixels:C,bulbs:f}}function as(e,t,s,i,r){let n=e.ensurePositioned(t),a=e.doc.createElement("div");a.className=e.reducedMotion?"sns-lights sns-still":"sns-lights",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i);let d=h(e.doc,"svg",{class:"sns-lights-svg",focusable:"false","aria-hidden":"true","shape-rendering":"crispEdges"}),u=h(e.doc,"g"),m=h(e.doc,"g");d.appendChild(u),d.appendChild(m),a.appendChild(d),t.appendChild(a);let C=b=>{let o=t,g=b.width||o.offsetWidth||0;if(g<48)return;let f=e.createRng(`lights:${r}`),l=Ya(g,s,f);for(d.setAttribute("viewBox",`0 0 ${l.width} ${l.height}`),d.style.width=`${l.width}px`,d.style.height=`${l.height}px`;u.firstChild;)u.removeChild(u.firstChild);for(;m.firstChild;)m.removeChild(m.firstChild);for(let p of l.wirePixels)u.appendChild(h(e.doc,"rect",{x:p.x,y:p.y,width:2,height:2,fill:"#14532d"}));for(let p of l.bulbs){let y=h(e.doc,"g",{class:"sns-bulb-group",transform:`translate(${p.x} ${p.y})`});y.style.setProperty("--sns-dur",`${p.duration.toFixed(2)}s`),y.style.setProperty("--sns-delay",`${p.delay.toFixed(2)}s`),y.appendChild(h(e.doc,"rect",{x:-2,y:2,width:4,height:2,fill:"#1f2937"}));let c=h(e.doc,"rect",{class:"sns-bulb-glow",x:-6,y:3,width:12,height:12,rx:6,fill:p.color,opacity:"0.28"});y.appendChild(c),y.appendChild(h(e.doc,"rect",{x:-4,y:4,width:8,height:8,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-6,y:6,width:12,height:4,fill:p.outline})),y.appendChild(h(e.doc,"rect",{x:-2,y:12,width:4,height:2,fill:p.outline}));let w=h(e.doc,"g",{class:"sns-bulb"});w.appendChild(h(e.doc,"rect",{x:-2,y:4,width:4,height:8,fill:p.color})),w.appendChild(h(e.doc,"rect",{x:-4,y:6,width:8,height:4,fill:p.color})),w.appendChild(h(e.doc,"rect",{x:-2,y:6,width:2,height:2,fill:"rgba(255,255,255,0.82)"})),y.appendChild(w),m.appendChild(y)}},x=e.observeResize(t,C);return()=>{x(),a.remove(),n()}}function os(e,t,s){let i=e.ensurePositioned(t),r=e.doc.createElement("div");r.className="sns-santa-hat",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(s+1);let n=h(e.doc,"svg",{class:"sns-santa-hat-svg",viewBox:"0 0 40 34",width:"28",height:"24",focusable:"false","aria-hidden":"true"});return n.appendChild(h(e.doc,"path",{d:"M 5 22 C 7 10, 17 4, 27 7 C 31 8.2, 33 11, 33.5 14 L 28 15 C 26 11, 22 12, 23 22 Z",fill:"#dc2626"})),n.appendChild(h(e.doc,"path",{d:"M 10 18 C 12 11, 18 8, 24 9.5",fill:"none",stroke:"rgba(255, 255, 255, 0.28)","stroke-width":"2.2","stroke-linecap":"round"})),n.appendChild(h(e.doc,"path",{d:"M 23 22 C 23 15, 25 12, 29 14 L 25 22 Z",fill:"#b91c1c"})),n.appendChild(h(e.doc,"rect",{x:"2",y:"19",width:"24",height:"7.5",rx:"3.75",fill:"#ffffff"})),n.appendChild(h(e.doc,"rect",{x:"3",y:"23.5",width:"22",height:"3",rx:"1.5",fill:"#e2e8f0"})),n.appendChild(h(e.doc,"circle",{cx:"33",cy:"15.5",r:"4.6",fill:"#ffffff"})),n.appendChild(h(e.doc,"circle",{cx:"33.5",cy:"16.8",r:"3",fill:"#e2e8f0",opacity:"0.55"})),r.appendChild(n),t.appendChild(r),()=>{r.remove(),i()}}var is=[{box:"#dc2626",ribbon:"#fde047",shade:"#991b1b"},{box:"#2563eb",ribbon:"#f8fafc",shade:"#1e40af"},{box:"#16a34a",ribbon:"#fef08a",shade:"#166534"},{box:"#9333ea",ribbon:"#fde68a",shade:"#6b21a8"}];function Fa(e,t){let s=Math.max(320,Math.round(e)),i=20,r=88,n=r-i,a=8,d=Math.ceil(s/a)+1,u=[],m=2;for(let g=0;g<d;g++){let f=t();f<.25?m=Math.max(0,m-1):f>.72&&(m=Math.min(5,m+1)),u.push({x:g*a,w:a,h:m*2})}let C=A(Math.floor(s/76),5,22),x=s/C,b=[],o=!1;for(let g=0;g<C;g++){let f=x*g+x*(.24+t()*.52),p=Math.abs(f/s-.5)*2>.76,y;if(!o&&g===Math.floor(C*.5))y="snowman",o=!0;else{let w=t();w<.3?y="tree":w<.46?y="sapling":w<.64?y="gift":w<.84?y="bush":y="rock"}let c=y==="tree"?.92+t()*.28:y==="sapling"?.88+t()*.22:y==="snowman"?.95+t()*.12:.9+t()*.24;b.push({kind:y,x:Math.round(f),scale:Number(c.toFixed(2)),variant:Math.floor(t()*4),far:p})}return{width:s,height:r,groundY:n,groundSteps:u,props:b}}function U(e,t,s){for(let[i,r,n,a,d]of s)t.appendChild(h(e,"rect",{x:i,y:r,width:n,height:a,fill:d}))}function Ga(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=r%2===0?"#0f3d22":"#0e4a28",u=r%2===0?"#14532d":"#155e33",m=r%2===0?"#166534":"#15803d",C=r%2===0?"#22c55e":"#34d399",x="#ffffff",b="#bfdbfe";if(U(e,a,[[-14,-2,28,2,"rgba(15, 23, 42, 0.14)"],[-4,-10,8,10,"#5c3a21"],[-2,-10,2,10,"#7c4f2c"],[2,-8,2,8,"#3e2614"],[-18,-14,36,4,d],[-16,-18,32,4,u],[-14,-22,28,4,m],[-18,-16,4,2,u],[14,-16,4,2,u],[-12,-22,6,2,C],[8,-20,6,2,C],[-16,-18,10,2,x],[6,-18,10,2,x],[-14,-16,6,2,b],[8,-16,6,2,b],[-4,-22,8,2,x],[-14,-26,28,4,d],[-12,-30,24,4,u],[-10,-34,20,4,m],[-14,-28,4,2,m],[10,-28,4,2,m],[-8,-32,4,2,C],[6,-32,4,2,C],[-12,-30,8,2,x],[4,-30,8,2,x],[-10,-28,6,2,b],[4,-28,6,2,b],[-10,-38,20,4,d],[-8,-42,16,4,u],[-6,-46,12,4,m],[-4,-44,4,2,C],[-8,-42,6,2,x],[2,-42,6,2,x],[-6,-40,4,2,b],[2,-40,4,2,b],[-6,-50,12,4,u],[-4,-54,8,4,m],[-2,-56,4,2,x],[-1,-58,2,2,m],...r!==2?[[-8,-15,2,2,"#ef4444"],[6,-15,2,2,"#fde047"],[-4,-27,2,2,"#38bdf8"],[4,-27,2,2,"#ef4444"],[-2,-39,2,2,"#fde047"],[2,-47,2,2,"#fb7185"]]:[]]),r!==2){let o=h(e,"g",{class:"sns-star-twinkle"});U(e,o,[[-2,-62,4,4,"#facc15"],[-4,-60,8,2,"#fde047"],[-1,-64,2,8,"#fef08a"]]),a.appendChild(o)}else U(e,a,[[-2,-58,4,2,x],[-4,-54,4,2,x]]);return a}function Na(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return U(e,n,[[-8,-2,16,2,"rgba(15, 23, 42, 0.12)"],[-2,-6,4,6,"#5c3a21"],[-10,-10,20,4,"#0f3d22"],[-8,-14,16,4,"#14532d"],[-6,-18,12,4,"#166534"],[-4,-22,8,4,"#15803d"],[-2,-26,4,4,"#22c55e"],[-8,-14,6,2,"#ffffff"],[2,-14,6,2,"#ffffff"],[-6,-18,5,2,"#dbeafe"],[-2,-26,4,2,"#ffffff"]]),n}function Oa(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return U(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.14)"],[-9,-12,18,10,"#f1f5f9"],[-7,-14,14,2,"#e2e8f0"],[-7,-2,14,2,"#cbd5e1"],[-1,-10,2,2,"#0f172a"],[-1,-6,2,2,"#0f172a"],[-14,-20,6,2,"#78350f"],[-16,-22,2,2,"#78350f"],[8,-20,6,2,"#78350f"],[14,-22,2,2,"#78350f"],[-7,-24,14,10,"#f8fafc"],[-5,-26,10,2,"#e2e8f0"],[-6,-26,12,3,"#dc2626"],[2,-23,3,6,"#b91c1c"],[-5,-36,10,10,"#ffffff"],[-3,-32,2,2,"#0f172a"],[2,-32,2,2,"#0f172a"],[0,-29,5,2,"#f97316"],[-7,-38,14,2,"#1e293b"],[-5,-45,10,7,"#0f172a"],[-5,-40,10,2,"#dc2626"]]),n}function Ha(e,t,s,i,r,n){let a=h(e,"g",{class:n?"sns-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`}),d=is[r%is.length];return U(e,a,[[-8,-2,16,2,"rgba(15, 23, 42, 0.14)"],[-7,-12,14,12,d.box],[-8,-14,16,4,d.box],[4,-10,3,10,d.shade],[-1.5,-14,3,14,d.ribbon],[-7,-7,14,2.5,d.ribbon],[-5,-17,4,3,d.ribbon],[1,-17,4,3,d.ribbon],[-1.5,-16,3,2,d.ribbon]]),a}function Ba(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return U(e,n,[[-10,-2,20,2,"rgba(15, 23, 42, 0.12)"],[-11,-6,22,6,"#14532d"],[-9,-10,18,4,"#166534"],[-6,-12,12,2,"#15803d"],[-9,-10,8,2,"#ffffff"],[0,-12,6,2,"#ffffff"],[-4,-8,6,2,"#dbeafe"],[-4,-4,2,2,"#ef4444"],[4,-5,2,2,"#ef4444"],[6,-3,2,2,"#dc2626"]]),n}function Wa(e,t,s,i,r){let n=h(e,"g",{class:r?"sns-scene-far":"",transform:`translate(${t} ${s}) scale(${i})`});return U(e,n,[[-8,-6,16,6,"#475569"],[-6,-8,12,2,"#64748b"],[-4,-10,8,2,"#94a3b8"],[-6,-8,8,2,"#ffffff"],[-4,-10,6,2,"#ffffff"],[2,-6,4,2,"#cbd5e1"]]),n}function ls(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className="sns-scene sns-scene-overlay",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(s);let a=h(e.doc,"svg",{class:"sns-scene-svg",focusable:"false","aria-hidden":"true",preserveAspectRatio:"xMidYMax slice"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||800;if(x<80)return;let b=e.createRng(`scene:${i}`),o=Fa(x,b);for(a.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),a.style.height=`${o.height}px`;a.firstChild;)a.removeChild(a.firstChild);let g=h(e.doc,"g");for(let l of o.props)l.kind==="tree"?g.appendChild(Ga(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="sapling"?g.appendChild(Na(e.doc,l.x,o.groundY+2,l.scale,l.far)):l.kind==="snowman"?g.appendChild(Oa(e.doc,l.x,o.groundY+2,l.scale,l.far)):l.kind==="gift"?g.appendChild(Ha(e.doc,l.x,o.groundY+2,l.scale,l.variant,l.far)):l.kind==="rock"?g.appendChild(Wa(e.doc,l.x,o.groundY+2,l.scale,l.far)):g.appendChild(Ba(e.doc,l.x,o.groundY+2,l.scale,l.far));a.appendChild(g);let f=h(e.doc,"g");f.appendChild(h(e.doc,"rect",{x:0,y:o.groundY,width:o.width,height:o.height-o.groundY,fill:"#f1f5f9"}));for(let l of o.groundSteps)l.h>0&&(f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h,width:l.w,height:l.h+2,fill:"#ffffff"})),f.appendChild(h(e.doc,"rect",{x:l.x,y:o.groundY-l.h+2,width:l.w,height:2,fill:"#e2e8f0"})));f.appendChild(h(e.doc,"rect",{x:0,y:o.height-4,width:o.width,height:4,fill:"#bfdbfe"})),a.appendChild(f)},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}function _a(e,t){let s=t.documentElement.getAttribute("data-theme");if(s==="light")return!0;if(s==="dark")return!1;try{let i=e.getComputedStyle(t.body).backgroundColor,r=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(i);return r?.299*Number(r[1])+.587*Number(r[2])+.114*Number(r[3])>180:!1}catch{return!1}}function ds(e,t){if(e.reducedMotion)return()=>{};let s=e.doc.createElement("div");s.className="sns-snowfall",s.setAttribute("aria-hidden","true"),s.style.zIndex=String(Math.max(50,t+20));let i=e.doc.createElement("canvas");i.className="sns-snowfall-canvas",i.setAttribute("aria-hidden","true"),s.appendChild(i),e.doc.body.appendChild(s);let r=i.getContext("2d");if(!r)return s.remove(),()=>{};let n=e.createRng("snowfall"),a=0,d=0,u=[],m=0,C=0,x=!1,b=f=>{let l=n(),p=l<.42?0:l<.8?1:2,y=p===0?1.5:p===1?2.4:3.6,c=p===0?28+n()*20:p===1?46+n()*28:68+n()*34,w=p===0?.5+n()*.25:p===1?.72+n()*.22:.88+n()*.12,M=n()<.65?"round":"pixel";return{x:n()*a,y:f?-10-n()*24:n()*d,depth:p,radius:y,speedY:c,drift:12+p*6+n()*14,phase:n()*Math.PI*2,alpha:w,shape:M}},o=()=>{let f=Math.min(e.win.devicePixelRatio||1,2);a=e.win.innerWidth||1024,d=e.win.innerHeight||768,i.width=Math.round(a*f),i.height=Math.round(d*f),r.setTransform(f,0,0,f,0,0);let l=Math.max(55,Math.min(150,Math.round(a*d/1e4)));if(u.length<l)for(;u.length<l;)u.push(b(!1));else u.length>l&&(u=u.slice(0,l))};o(),e.win.addEventListener("resize",o,{passive:!0});let g=f=>{if(x)return;C===0&&(C=f);let l=Math.min(.05,(f-C)/1e3);C=f;let p=Math.sin(f*32e-5)*16+Math.sin(f*78e-5)*6,y=_a(e.win,e.doc);r.clearRect(0,0,a,d);for(let c=0;c<u.length;c++){let w=u[c];if(w.y+=w.speedY*l,w.phase+=l*(.9+w.depth*.25),w.x+=(Math.sin(w.phase)*w.drift+p*(.35+w.depth*.35))*l,w.y>d+12){u[c]=b(!0);continue}w.x<-12?w.x=a+12:w.x>a+12&&(w.x=-12);let M=y?`rgba(186, 220, 250, ${Math.min(1,w.alpha+.1).toFixed(2)})`:`rgba(255, 255, 255, ${w.alpha.toFixed(2)})`;if(w.shape==="round")r.beginPath(),r.arc(w.x,w.y,w.radius,0,Math.PI*2),r.fillStyle=M,r.fill();else{let v=Math.max(2,Math.round(w.radius*1.4));r.fillStyle=M,r.fillRect(Math.round(w.x),Math.round(w.y),v,v)}}m=e.win.requestAnimationFrame(g)};return m=e.win.requestAnimationFrame(g),()=>{x=!0,e.win.cancelAnimationFrame(m),e.win.removeEventListener("resize",o),s.remove()}}function ps(e,t,s,i){let r=e.ensurePositioned(t),n=e.doc.createElement("div");n.className=e.reducedMotion?"sns-sparkles sns-still":"sns-sparkles",n.setAttribute("aria-hidden","true"),n.style.zIndex=String(Math.max(0,s));let a=h(e.doc,"svg",{class:"sns-sparkles-svg",focusable:"false","aria-hidden":"true"});n.appendChild(a),t.appendChild(n);let d=m=>{let C=t,x=m.width||C.offsetWidth||0,b=m.height||C.offsetHeight||0;if(x<40||b<24)return;let o=e.createRng(`sparkles:${i}`),g=A(Math.round(x*b/22e3),4,12);for(a.setAttribute("viewBox",`0 0 ${x} ${b}`);a.firstChild;)a.removeChild(a.firstChild);for(let f=0;f<g;f++){let l=o(),p,y;l<.35?(p=18+o()*(x-36),y=10+o()*Math.min(48,b*.25)):l<.68?(p=14+o()*Math.min(90,x*.16),y=18+o()*(b-36)):(p=x-14-o()*Math.min(90,x*.16),y=18+o()*(b-36));let c=3+o()*3.8,w=2.6+o()*2.6,M=-(o()*4.5),v=o()>.4?"#bae6fd":"#ffffff",S=h(e.doc,"path",{class:"sns-sparkle",d:`M 0 ${-c} Q 0 0 ${c} 0 Q 0 0 0 ${c} Q 0 0 ${-c} 0 Q 0 0 0 ${-c} Z`,fill:v,transform:`translate(${p.toFixed(1)} ${y.toFixed(1)})`});S.style.setProperty("--sns-dur",`${w.toFixed(2)}s`),S.style.setProperty("--sns-delay",`${M.toFixed(2)}s`),a.appendChild(S)}},u=e.observeResize(t,d);return()=>{u(),n.remove(),r()}}var hs=`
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
`.trim();var ae={name:"winter",mount(e,t){let s=[];H(e,t,"winter"),s.push(e.injectStyles(hs));let i=R(e.resolveTargets(t.targets.snowCap??t.targets["snow-cap"]),e.getDataAttributeTargets("snow-cap")),r=R(e.resolveTargets(t.targets.lights),e.getDataAttributeTargets("lights")),n=R(e.resolveTargets(t.targets.scene),e.getDataAttributeTargets("scene")),a=R(e.resolveTargets(t.targets.icicles),e.getDataAttributeTargets("icicles")),d=R(e.resolveTargets(t.targets.frost),e.getDataAttributeTargets("frost")),u=R(e.resolveTargets(t.targets.frozen),e.getDataAttributeTargets("frozen")),m=R(e.resolveTargets(t.targets.santaHat??t.targets["santa-hat"]),e.getDataAttributeTargets("santa-hat")),C=R(e.resolveTargets(t.targets.sparkles),e.getDataAttributeTargets("sparkles")),x=R(e.resolveTargets(t.targets.edgeNature??t.targets["edge-nature"]),e.getDataAttributeTargets("edge-nature"));return i.forEach((b,o)=>{t.raw.snowCapStyle==="drift"?we(e,b,"winter",o,t.zIndex):s.push(it(e,b,t.zIndex,o))}),r.forEach((b,o)=>{s.push(as(e,b,t.lightColors,t.zIndex,o))}),n.forEach((b,o)=>{s.push(ls(e,b,t.zIndex,o))}),a.forEach((b,o)=>{s.push(rs(e,b,t.zIndex,o))}),d.forEach(b=>{s.push(ns(e,b,t.zIndex))}),u.forEach(b=>{s.push(ss(e,b,t.zIndex))}),m.forEach(b=>{s.push(os(e,b,t.zIndex))}),C.forEach((b,o)=>{s.push(ps(e,b,t.zIndex,o))}),x.forEach(b=>{s.push(ts(e,b,t.zIndex+1))}),t.snowfall&&s.push(ds(e,t.zIndex)),()=>{for(let b=s.length-1;b>=0;b--)s[b]();s.length=0}}};var fe=j("new-year"),ce=j("dry"),me=j("pre-winter"),ge=j("diwali"),be=j("lunar-new-year");var us=[ae,se,re,K,ee,J,te,fe,ce,me,ge,be];var fs={...Object.fromEntries(Object.entries(ye).map(([e,[t,s,i]])=>[e,{label:e.replace(/-/g," ").toUpperCase(),glowA:t,glowB:i,ribbonBg:"linear-gradient(135deg,"+s+","+t+")",ribbonText:"#fff",trailColors:[t,s,i],trailShape:"diamond"}])),winter:{label:"WINTER",glowA:"#7dd3fc",glowB:"#e0f2fe",ribbonBg:"linear-gradient(135deg, #0284c7, #38bdf8)",ribbonText:"#f0f9ff",trailColors:["#ffffff","#bae6fd","#7dd3fc","#e0f2fe"],trailShape:"diamond"},spring:{label:"SPRING",glowA:"#f472b6",glowB:"#86efac",ribbonBg:"linear-gradient(135deg, #db2777, #f472b6)",ribbonText:"#fdf2f8",trailColors:["#fbcfe8","#f9a8d4","#f472b6","#fef08a"],trailShape:"circle"},summer:{label:"SUMMER",glowA:"#facc15",glowB:"#2dd4bf",ribbonBg:"linear-gradient(135deg, #ea580c, #facc15)",ribbonText:"#0f172a",trailColors:["#fde047","#fb923c","#2dd4bf","#fb7185"],trailShape:"circle"},autumn:{label:"AUTUMN",glowA:"#f97316",glowB:"#f59e0b",ribbonBg:"linear-gradient(135deg, #b91c1c, #ea580c)",ribbonText:"#fff7ed",trailColors:["#dc2626","#ea580c","#f59e0b","#fde68a"],trailShape:"square"},halloween:{label:"SPOOKY",glowA:"#a855f7",glowB:"#f97316",ribbonBg:"linear-gradient(135deg, #6b21a8, #ea580c)",ribbonText:"#faf5ff",trailColors:["#f97316","#a855f7","#84cc16","#fde047"],trailShape:"diamond"},christmas:{label:"FESTIVE",glowA:"#ef4444",glowB:"#facc15",ribbonBg:"linear-gradient(135deg, #b91c1c, #15803d)",ribbonText:"#fef9c3",trailColors:["#ef4444","#facc15","#22c55e","#ffffff"],trailShape:"diamond"},rainy:{label:"RAINY",glowA:"#38bdf8",glowB:"#5eead4",ribbonBg:"linear-gradient(135deg, #0369a1, #0f766e)",ribbonText:"#e0f2fe",trailColors:["#7dd3fc","#38bdf8","#5eead4","#e2e8f0"],trailShape:"drop"}};function Pe(e){return fs[e]??fs.winter}var Va=`
.sns-crystal {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none !important;
  user-select: none;
  box-shadow:
    inset 0 1px 0 #ffffff98,
    inset 0 -1px 0 var(--sns-cut),
    inset 0 0 0 1px var(--sns-cut),
    inset 0 -4px 7px var(--sns-tint);
  background:
    linear-gradient(155deg, #ffffff36 0 22%, transparent 23%) top left / 46px 24px,
    linear-gradient(325deg, var(--sns-cut) 0 22%, transparent 23%) bottom right / 44px 24px,
    linear-gradient(180deg, var(--sns-tint), transparent 12px) top / 100% 14px,
    linear-gradient(0deg, var(--sns-tint), transparent 9px) bottom / 100% 10px;
  background-repeat: no-repeat;
}
.sns-crystal::before, .sns-crystal::after {
  content: "";
  position: absolute;
  pointer-events: none;
}
.sns-crystal::before {
  inset: 0;
  border-radius: inherit;
  background:
    conic-gradient(from 18deg at 0 0, transparent 37deg, #ffffff32 38deg 52deg, transparent 53deg) top left / 27px 15px,
    conic-gradient(from 196deg at 100% 100%, transparent 34deg, #ffffff30 35deg 50deg, transparent 51deg) bottom right / 29px 17px,
    linear-gradient(120deg, transparent 40%, #ffffff60 41% 50%, transparent 51%) 5px 2px / 18px 6px,
    linear-gradient(115deg, transparent 33%, var(--sns-cut) 34% 44%, transparent 45%) right 5px bottom 2px / 24px 6px,
    linear-gradient(90deg, transparent, #ffffff60, transparent) 15% 2px / 31% 1px,
    linear-gradient(90deg, transparent, var(--sns-cut), transparent) 85% calc(100% - 2px) / 32% 1px;
  background-repeat: no-repeat;
}
.sns-crystal::after {
  inset: 0;
  background: linear-gradient(112deg, transparent 39%, #ffffff12 42%, #ffffff50 48%, transparent 51%, #ffffff29 54%, transparent 57%);
  mask-image: linear-gradient(180deg, black, #0002 10px, #0002 calc(100% - 10px), black);
  transform: translateX(-115%);
}
@media (prefers-reduced-motion: no-preference) {
  :is(:hover,:focus-visible) > .sns-crystal:not(.sns-still)::after {
    animation: sns-crystal-glint .72s ease-out both;
  }
}
@keyframes sns-crystal-glint {
  to { transform: translateX(115%); }
}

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
`.trim();function Ua(e,t,s,i){let r=Pe(s),n=e.ensurePositioned(t),a=e.doc.createElement("div");return a.className=e.reducedMotion?"sns-border-glow sns-still":"sns-border-glow",a.setAttribute("aria-hidden","true"),a.style.zIndex=String(i),a.style.setProperty("--sns-glow-a",r.glowA),a.style.setProperty("--sns-glow-b",r.glowB),t.appendChild(a),()=>{a.remove(),n()}}function Qa(e,t,s,i,r){let n=Pe(s),a=e.ensurePositioned(t),d=e.doc.createElement("div");d.className="sns-ribbon-wrap",d.setAttribute("aria-hidden","true"),d.style.zIndex=String(i+2);let u=e.doc.createElement("span");return u.className="sns-ribbon",u.setAttribute("aria-hidden","true"),u.textContent=r||n.label,u.style.background=n.ribbonBg,u.style.color=n.ribbonText,d.appendChild(u),t.appendChild(d),()=>{d.remove(),a()}}function Xa(e,t,s){if(e.reducedMotion)return()=>{};let i=Pe(t),r=e.doc.createElement("div");r.className="sns-cursor-trail",r.setAttribute("aria-hidden","true"),r.style.zIndex=String(Math.max(60,s+25));let n=e.doc.createElement("canvas");n.className="sns-cursor-trail-canvas",n.setAttribute("aria-hidden","true"),r.appendChild(n),e.doc.body.appendChild(r);let a=n.getContext("2d");if(!a)return r.remove(),()=>{};let d=0,u=0,m=[],C=0,x=0,b=0,o=!1,g=()=>{let p=Math.min(e.win.devicePixelRatio||1,2);d=e.win.innerWidth||1024,u=e.win.innerHeight||768,n.width=Math.round(d*p),n.height=Math.round(u*p),a.setTransform(p,0,0,p,0,0)},f=p=>{let y=performance.now();if(y-x<24)return;x=y;let c=m.length>90?1:2;for(let w=0;w<c;w++){let M=i.trailColors[Math.floor(Math.random()*i.trailColors.length)];m.push({x:p.clientX+(Math.random()-.5)*10,y:p.clientY+(Math.random()-.5)*10,vx:(Math.random()-.5)*34,vy:i.trailShape==="drop"?28+Math.random()*24:-12+Math.random()*32,size:2.8+Math.random()*3.4,life:0,maxLife:.45+Math.random()*.45,color:M,rot:Math.random()*Math.PI*2,vRot:(Math.random()-.5)*5})}m.length>140&&(m=m.slice(m.length-140))};g(),e.win.addEventListener("resize",g,{passive:!0}),e.win.addEventListener("pointermove",f,{passive:!0});let l=p=>{if(o)return;b===0&&(b=p);let y=Math.min(.05,(p-b)/1e3);b=p,a.clearRect(0,0,d,u);for(let c=m.length-1;c>=0;c--){let w=m[c];if(w.life+=y,w.life>=w.maxLife){m.splice(c,1);continue}w.x+=w.vx*y,w.y+=w.vy*y,w.rot+=w.vRot*y;let M=1-w.life/w.maxLife,v=w.size*(.5+.5*M);a.save(),a.globalAlpha=Math.max(0,M),a.fillStyle=w.color,a.translate(w.x,w.y),a.rotate(w.rot),i.trailShape==="circle"?(a.beginPath(),a.arc(0,0,v*.6,0,Math.PI*2),a.fill()):i.trailShape==="diamond"?(a.beginPath(),a.moveTo(0,-v),a.lineTo(v*.7,0),a.lineTo(0,v),a.lineTo(-v*.7,0),a.closePath(),a.fill()):i.trailShape==="drop"?a.fillRect(-1,-v,2,v*2):a.fillRect(-v*.6,-v*.6,v*1.2,v*1.2),a.restore()}C=e.win.requestAnimationFrame(l)};return C=e.win.requestAnimationFrame(l),()=>{o=!0,e.win.cancelAnimationFrame(C),e.win.removeEventListener("resize",g),e.win.removeEventListener("pointermove",f),r.remove()}}function cs(e,t){let s=[],i=R(e.resolveTargets(t.targets.borderGlow??t.targets["border-glow"]),e.getDataAttributeTargets("border-glow")),r=R(e.resolveTargets(t.targets.ribbon),e.getDataAttributeTargets("ribbon")),n=R(e.resolveTargets(t.targets.crystal),e.getDataAttributeTargets("crystal")),a=!!t.raw.cursorTrail;(i.length>0||r.length>0||n.length>0||a)&&s.push(e.injectStyles(Va));for(let u of n){let{glowA:m,glowB:C}=Pe(t.season);e.ensurePositioned(u);let x=e.doc.createElement("span");x.className=e.reducedMotion?"sns-crystal sns-still":"sns-crystal",x.setAttribute("aria-hidden","true"),x.style.zIndex=String(t.zIndex),x.style.setProperty("--sns-cut",m+"66"),x.style.setProperty("--sns-tint",C+"25"),u.appendChild(x),s.push(()=>x.remove())}i.forEach(u=>{s.push(Ua(e,u,t.season,t.zIndex))});let d=typeof t.raw.ribbonText=="string"&&t.raw.ribbonText.trim()?t.raw.ribbonText.trim():void 0;return r.forEach(u=>{s.push(Qa(e,u,t.season,t.zIndex,d))}),a&&s.push(Xa(e,t.season,t.zIndex)),()=>{for(let u=s.length-1;u>=0;u--)s[u]()}}var ms="data-seasons-style",Re=new WeakMap;function gs(){return typeof window<"u"&&typeof document<"u"}function bs(e){if(typeof e.matchMedia!="function")return!1;try{return e.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function ys(e,t){let s=Re.get(e);if(!s||!s.el.isConnected){let a=e.querySelector(`style[${ms}]`)??e.createElement("style");a.setAttribute(ms,"true"),a.isConnected||(e.head??e.documentElement).appendChild(a),s={el:a,refCount:0,cssSet:new Set},Re.set(e,s)}let i=!s.cssSet.has(t);i&&(s.cssSet.add(t),s.el.textContent=Array.from(s.cssSet).join(`
`)),s.refCount+=1;let r=!1;return()=>{if(r)return;r=!0;let n=Re.get(e);n&&(n.refCount-=1,i&&n.refCount<=0&&n.cssSet.delete(t),n.refCount<=0?(n.el.remove(),Re.delete(e)):i&&(n.el.textContent=Array.from(n.cssSet).join(`
`)))}}function ws(e,t){let s=t;if(!s.style)return()=>{};let i=e.getComputedStyle(t);if(i.position&&i.position!=="static")return()=>{};let r=s.style.getPropertyValue("position"),n=s.style.getPropertyPriority("position");s.style.setProperty("position","relative");let a=!1;return()=>{a||(a=!0,r?s.style.setProperty("position",r,n):s.style.removeProperty("position"))}}function xs(){let e=[],t=!1;return{add(s){if(t){s();return}e.push(s)},flush(){if(!t){t=!0;for(let s=e.length-1;s>=0;s--)try{e[s]()}catch{}e.length=0}}}}function Te(e){return e.getBoundingClientRect()}function Cs(e,t,s){let i=!0,r=-1,n=-1,a=m=>{if(!i)return;let C=Math.round(m.width*100)/100,x=Math.round(m.height*100)/100;C===r&&x===n||(r=C,n=x,s(m))},d=e.ResizeObserver;if(typeof d=="function"){let m=new d(C=>{for(let x of C)if(x.target===t){let b=Te(t);a(b.width>0||b.height>0?b:x.contentRect)}});return m.observe(t),a(Te(t)),()=>{i=!1,m.disconnect()}}let u=()=>a(Te(t));return e.addEventListener("resize",u,{passive:!0}),a(Te(t)),()=>{i=!1,e.removeEventListener("resize",u)}}var Ke=new Map(us.map(e=>[e.name,e]));function ze(e){if(!e||typeof e.name!="string"||!e.name.trim())throw new Error("[seasons] Season plugin must have a non-empty string `name`.");if(typeof e.mount!="function")throw new Error(`[seasons] Season "${e.name}" must implement a \`mount\` function.`);Ke.set(e.name.trim().toLowerCase(),e)}function Ze(e){return Ke.get(e.trim().toLowerCase())}function Je(){return Array.from(Ke.keys())}function qa(e){return{season:e,active:!1,stop(){}}}function Ms(e={}){let t=rt(e);if(!gs())return qa(t.season);let s=Ze(t.season);if(!s)throw new Error(`[seasons] Unknown season "${t.season}". Registered seasons: ${Je().join(", ")||"(none)"}`);let i=document,r=window,n=t.root??i,a=xs(),d=!0,u={doc:i,win:r,root:n,reducedMotion:bs(r),injectStyles(m){let C=ys(i,m);return a.add(C),C},addCleanup(m){a.add(m)},resolveTargets(m){return at(n,m)},getDataAttributeTargets(m){return t.useDataAttributes?ot(n,m):[]},ensurePositioned(m){let C=ws(r,m);return a.add(C),C},observeResize(m,C){let x=Cs(r,m,C);return a.add(x),x},createRng(m){return nt(m===void 0?t.seed:st(t.seed,m))}};try{let m=s.mount(u,t);typeof m=="function"&&a.add(m),a.add(cs(u,t))}catch(m){throw a.flush(),d=!1,m}return{season:s.name,get active(){return d},stop(){d&&(d=!1,a.flush())}}}var et={start:Ms,registerSeason:ze,getSeason:Ze,listSeasons:Je};return Ls(ja);})();
if (typeof window !== "undefined") { window.seasons = window.SeasonsGlobal.seasons; window.registerSeason = window.SeasonsGlobal.registerSeason; }
//# sourceMappingURL=seasons.global.js.map