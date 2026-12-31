import{a as e,c as t,i as n,l as r,n as i,o as a,r as o,s,t as c}from"./main-BZeOv2Y7.js";import{A as l,C as u,D as d,F as f,I as p,L as m,M as h,N as g,O as _,P as v,R as y,S as b,_ as x,a as S,b as C,c as w,d as T,g as E,h as D,i as O,j as k,k as A,l as ee,m as j,n as te,o as ne,p as M,r as N,s as P,t as re,u as F,v as I,w as L,x as R,y as z}from"./three.module-FDnewh0t.js";var B={name:`minus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]};B.node;var V=a(B),ie={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};ie.node;var H=a(ie),U={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};U.node;var W=a(U),G=r(t(),1);function ae(e,t){let n=e.children.slice(),r=new F,i=[];e.add(r);let a=new R({roughness:.35,metalness:.08,side:2}),o=[2106154,5146281,0xccd9d7,0xfffaf0];function c(e,t,n=r){let i=new I(e,t);return n.add(i),i}for(let e=0;e<4;e++){let t=1-e*.093,n=[[t-.07,-1.07],[t,-1.07],[t,1],[t-.05,1.06],[t-.07,1.06],[t-.07,-1.07]];i.push(c(new j(n.map(([e,t])=>new f(e,t)),76,1.08,Math.PI*2-2.16),e===0?a:new R({color:o[e],side:2,roughness:.35})))}let l=new F;r.add(l);for(let e of[-.85,-.53,-.21,.11,.43,.75]){let t=c(new g(1,.019,7,72,Math.PI*2-2.16),a,i[0]);t.rotation.set(-Math.PI/2,0,1.08-Math.PI/2),t.position.y=e}let u=new M(new N(1,1,1),new z({color:0xf9f5e7}),21),d=new b;for(let e=0;e<=20;e++)d.position.set(-.897,-1.025+e*.102,.442),d.rotation.y=-1.08,d.scale.set(e%5==0?.146:.073,.009,.044),d.updateMatrix(),u.setMatrixAt(e,d.matrix);l.add(u);let p=c(new P(.907,.907,1,80,1,!0),new C({color:31176,roughness:.19,transparent:!0,opacity:.78,depthWrite:!1,side:2}),l),m=c(new _(1e-4,.908,72,18).rotateX(-Math.PI/2),new C({color:2603502,roughness:.21,clearcoat:.85,side:2}),l);m.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
   vec3 reflection=reflect(-normalize(vViewPosition),normal);
   float band=pow(max(0.,1.-abs(reflection.x+.3*reflection.z)),7.);
   float glint=pow(max(0.,1.-abs(reflection.x-.51)),22.);
   outgoingLight=mix(vec3(.004,.14,.36),vec3(.02,.53,.82),clamp(.45+.55*reflection.y,0.,1.));
   outgoingLight+=vec3(.38,.47,.49)*band+vec3(.85,.92,1.)*glint;
   #include <opaque_fragment>`)};let h=c(new g(.905,.009,6,80),new z({color:0xc3fbff}),l);h.rotation.x=Math.PI/2;let v=c(new P(1,1,.065,80),a,l);v.position.y=-1.06;let y={height:0,spread:0},x,S,w;function T(){let e=x===`water`;r.scale.setScalar(e?1:1-.27*y.spread),i.forEach((t,n)=>{t.visible=n<(e?1:S),t.position.x=(n-(S-1)/2)*y.spread*.73,t.position.y=n*y.spread*.09,t.rotation.y=(n-1)*y.spread*.18}),p.visible=m.visible=h.visible=y.height>.001,p.scale.y=y.height,p.position.y=-1.025+y.height/2,m.position.y=h.position.y=-1.025+y.height,t()}return{configure(e){let t=x!==e.mode;x=e.mode,S=e.layers,r.visible=!!x,n.forEach(e=>e.visible=!x),w?.kill(),x&&(l.visible=x===`water`,t&&(y.height=y.spread=0),w=s.to(y,{height:e.fill*.0204,spread:l.visible?0:e.spread/100,duration:matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:t?.86:.23,ease:`power2.out`,onUpdate:T}),T(),t&&l.visible&&this.tick(0))},tint(e){a.color.copy(e)},tick(e){let n=m.geometry.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getZ(t);n.setY(t,Math.min(.041,y.height*.5)*(1.04-r*r-i*i)*(Math.sin(7*r+e*2.1)+.54*Math.cos(i*9+r*3-e*2.8)))}n.needsUpdate=!0,m.geometry.computeVertexNormals(),t()},dispose(){w?.kill()}}}var K=new p;function q(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;K.copy(t),K[r]=0,K.normalize();let l=.5*o/(o+s),u=1-K.angleTo(e)/c;return Math.sign(K[n])===1?u*l:s/(o+s)+l+l*(1-u)}var J=class e extends N{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new p,c=new p,l=new p(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,h=new p,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/m)){case 0:h.set(1,0,0),f[a+0]=q(h,c,`z`,`y`,i,n),f[a+1]=1-q(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),f[a+0]=1-q(h,c,`z`,`y`,i,n),f[a+1]=1-q(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),f[a+0]=1-q(h,c,`x`,`z`,i,e),f[a+1]=q(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),f[a+0]=1-q(h,c,`x`,`z`,i,e),f[a+1]=1-q(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),f[a+0]=1-q(h,c,`x`,`y`,i,e),f[a+1]=1-q(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),f[a+0]=q(h,c,`x`,`y`,i,e),f[a+1]=1-q(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Y(e,{plastic:t,turn:n,box:r,disk:i,add:a,steel:o,dark:s,root:c}){let l=t(615630),u=t(0xd9261b),d=t(0xebf2fb),f=t(102750),m=(e,t,n,r)=>{let i=a(new g(e,t,10,80),n,0,r);return i.rotation.x=Math.PI/2,i},h=(e,t,n)=>a(new v(new S(e.map(e=>new p(...e))),48,t,12),n);function _(e,t,n,r,i,o){let s=document.createElement(`canvas`);s.width=600,s.height=460;let c=s.getContext(`2d`);c.fillStyle=i,c.fillRect(0,0,600,460),c.fillStyle=o,c.textAlign=`center`,c.font=`bold 64px Helvetica, sans-serif`,c.fillText(e,300,110,520),c.fillRect(32,148,536,6);for(let e=0;e<5;e++)c.fillRect(32,195+e*20,e===4?218:530,6);for(let e=0;e<4;e++)c.strokeStyle=o,c.lineWidth=6,c.strokeRect(36+e*138,325,104,88);let l=new O(s);l.colorSpace=A,a(new P(t,t,r,64,1,!0,-.91,1.82),new R({map:l}),0,n)}if(e===1){let e=t(7766675,.45,.28);n([[0,-1.1],[.92,-1.1],[.97,-1.06],[.97,.92],[.95,.96],[.36,1.14],[0,1.14]],e);for(let t=0;t<46;t++)m(.97,.005,e,t*.043-1.04);i(.37,.11,s,0,1.17);for(let t of[-1.2,.15,.8,2.65]){let n=new F;c.add(n),n.rotation.y=t;for(let t of[-.83,.75])i(.084,.22,e,0,t,1.04,n).rotation.x=Math.PI/2,i(.127,.038,o,0,t,1.15,n).rotation.x=Math.PI/2,i(.057,.04,s,0,t,1.15,n).rotation.x=Math.PI/2}}else if(e===3){r(2.38,.1,1.62,.03,l,0,-.67);for(let e of[-1,1]){for(let t=-9;t<=9;t++)r(.046,1.35,.075,.009,l,t*.125,0,e*.77);for(let t=-6;t<=6;t++)r(.075,1.35,.046,.009,l,e*1.15,0,t*.125);for(let t of[-.58,-.36,-.1,.14,.38,.64]){let n=t===.64||t===-.58;r(2.43,n?.145:.055,n?.132:.08,.015,l,0,t,e*.78),r(n?.134:.08,n?.145:.055,1.6,.015,l,e*1.155,t,0)}for(let t of[-1.13,-.4,.4,1.13])r(.075,1.28,.114,.01,l,t,0,e*.78)}}else if(e===4){for(let e of[-1.1,0,1.1]){r(.31,.092,1.96,.026,l,e,-.19,0);for(let t of[-.8,0,.8])r(.3,.35,.32,.04,l,e,-.012,t)}for(let e of[-.93,0,.93])r(2.64,.104,.13,.02,l,0,.137,e);for(let e=-9;e<=9;e++)r(.105,.1,2,.014,l,e*.14,.197,0);for(let e=-6;e<=6;e++)r(2.62,.088,.064,.013,l,0,.2,e*.158)}else if(e===5){let e=t(0xb95830,.6);n([[0,-1],[.56,-1],[.62,-.96],[.67,-.7],[.875,.68],[.89,.76],[.96,.79],[.96,.95],[.93,1],[.84,1],[.82,.97],[.57,-.87],[0,-.87]],e),m(.924,.036,e,.74);for(let t=0;t<52;t++){let n=t/52*2*Math.PI,r=a(new P(.026,.018,1.51,8),e,Math.sin(n)*.775,0,Math.cos(n)*.775);r.rotation.order=`YXZ`,r.rotation.set(.146,n,0)}}else if(e===8)n([[0,-1.28],[.46,-1.28],[.48,-1.23],[.48,.68],[.47,.77],[.4,.84],[.14,.92],[0,.92]],u),m(.462,.028,u,-1.17),i(.132,.18,o,0,1),i(.078,.16,s,0,1.13),r(.65,.07,.12,.025,u,.21,1.099,0).rotation.z=-.12,r(.69,.06,.125,.025,u,.24,1.217,0).rotation.z=.28,i(.095,.1,o,0,1.005,.113).rotation.x=Math.PI/2,i(.074,.103,d,0,1.005,.114).rotation.x=Math.PI/2,h([[-.04,1,0],[-.75,.89,0],[-.976,.42,0],[-.62,-.67,0],[-.53,-.99,0]],.053,s),_(`FIRE`,.486,-.09,1.01,`#fafafd`,`#ae1816`);else if(e===9){r(1.86,2.1,1.08,.24,s);for(let e of[-1,1]){r(1.73,1.92,.145,.07,s,0,0,e*.54);for(let t of[-1,1])r(.145,1.97,.11,.055,s,0,0,e*.627).rotation.z=t*.72;r(1.94,2.14,.095,.045,s,0,0,.326*e)}i(.22,.144,o,0,1.09),i(.21,.097,s,0,1.2)}else if(e===10){let e=t(8436703,.14,.28);e.transparent=!0,e.opacity=.64;for(let e of[-1,0,1])r(.105,2.36,.18,.014,d,e,0,0);for(let e of[-1.13,1.13])r(2.1,.105,.18,.014,d,0,e,0);for(let t of[-1,1]){r(.9,2.18,.041,.01,e,t*.5,0,0);for(let e of[-1,1])r(.027,2.19,.1,.004,o,t*.5+e*.44,0,0),r(.9,.027,.1,.004,o,t*.5,e*1.065,0);r(.048,.28,.094,.018,o,t*.052,0,.112)}}else if(e===11){r(2.58,.09,1.54,.045,s,0,-.04);let e=t(8663354,.99);r(2.48,.044,1.45,.015,e);for(let e=-23;e<=23;e++)r(.039,.056,1.406,.015,u,e*.052,.035);let n=a(new P(.335,.335,1.52,80),e,-.948,.39);n.rotation.x=Math.PI/2;for(let e of[-1,1]){for(let t=.135;t<.33;t+=.047)a(new g(t,.009,6,54),s,-.948,.39,.762*e);i(.115,.035,s,-.948,.39,.75*e).rotation.x=Math.PI/2}}else if(e===12){n([[0,-1.04],[.733,-1.04],[.755,-1],[.85,.91],[0,.91]],f);for(let e of[.61,.75,.93])m(.855,.032,f,e);i(.91,.122,f,0,.986),m(.87,.022,f,1.043),_(`GROUT`,.845,-.18,1.28,`#f5fbf8`,`#016d4d`),h([[-.86,.7,0],[-.77,.24,.66],[0,.09,1.12],[.77,.24,.66],[.86,.7,0]],.016,o),r(.58,.065,.09,.032,s,0,.089,1.114)}}function oe(){let e=document.createElement(`canvas`);e.width=1250,e.height=230;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.font=`bold 166px Helvetica, sans-serif`,t.fillText(`RVAPLAST`,172,174,1025),t.strokeStyle=`#ffffff`,t.lineWidth=27,t.beginPath(),t.moveTo(20,177),t.lineTo(50,34),t.lineTo(128,34),t.lineTo(157,177),t.stroke(),t.fillStyle=`#ffffff`,t.beginPath(),t.moveTo(38,142),t.bezierCurveTo(34,72,104,114,154,54),t.quadraticCurveTo(119,153,38,142),t.fill(),t.fillStyle=`#ffffff`,t.font=`bold 45px Helvetica, sans-serif`,t.fillText(`®`,1105,74);let n=new O(e);return n.colorSpace=A,n.anisotropy=4,n}function se(e){let t=new F,n=(e,t=.36,n=0)=>new C({color:e,roughness:t,metalness:n,clearcoat:n?.25:.095,clearcoatRoughness:t*.7}),r=n(1317154),i=n(0xbac1cc,.2,.75);function a(e,n,r=0,i=0,a=0,o=t){let s=new I(e,n);return s.position.set(r,i,a),o.add(s),s}let o=(e,t,n,r,...i)=>a(new J(e,t,n,4,r),...i),s=(e,...t)=>a(new j(e.map(([e,t])=>new f(e,t)),112),...t),l=(e,t,...n)=>a(new P(e,e,t,80),...n);if(e===0){let e=new k({uniforms:{pigment:{value:new ne(c[0].color)}},vertexShader:`
varying vec3 n;
varying vec3 v;
varying vec3 pos;
void main(){
  vec4 view=modelViewMatrix*vec4(position,1.);
  v=-view.xyz;
  n=normalMatrix*normal;
  pos=position;
  gl_Position=projectionMatrix*view;
}`,fragmentShader:`
varying vec3 n;
varying vec3 v;
varying vec3 pos;
uniform vec3 pigment;
float rand3(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float bell(float x, float k){return exp(-x*x*k);}
void main(){
 vec3 N=normalize(n);
 vec3 V=normalize(v);
 vec3 R=reflect(-V,N);
 float f=1.-max(dot(N,V),0.);
 float noise=rand3(floor(pos*390.))-.5;
 float z=1.-smoothstep(.83,1.,abs(N.y));
 float fade=smoothstep(-1.23,.7,pos.y);
 float ao=1.-.66*(1.-smoothstep(.956,.999,length(pos.xz)))*z;
 float diff=max(0.,dot(N,normalize(vec3(-.56,.8,.6))));
 // Neutral studio fill preserves the pigment and thin, warm edge light.
 vec3 light=pigment*(.14+.82*diff+.20*fade)*(.62+.38*fade);
 light+=vec3(.002,.002,.0025)*(.25+fade);
 light+=(pigment*.22+vec3(.032,.036,.042))*bell(N.x+.49,9.)*(.09+.91*fade);
 light+=(pigment*.17+vec3(.044,.046,.054))*bell(N.x-.84,42.)*(.24+.76*fade);
 light+=vec3(.27,.29,.32)*bell(R.x+.83,110.)*smoothstep(-.26,.42,R.z)*(.12+.62*fade);
 light+=vec3(.38,.31,.27)*bell(N.x-.952,350.)*fade;
 light+=mix(vec3(.64,.72,.87),vec3(1.,.78,.66),smoothstep(-.2,.2,N.x))*pow(max(f,0.),4.)*.68;
 light+=vec3(.56,.53,.49)*pow(max(0.,dot(N,normalize(vec3(.38,.91,-.12)))),19.);
 light+=vec3(.45,.49,.56)*pow(max(0.,dot(N,normalize(vec3(-.47,.81,.21)))),32.);
 light+=vec3(.34,.36,.39)*pow(max(0.,dot(R,normalize(vec3(-.45,.78,.35)))),14.);
 light+=vec3(.054,.056,.063)*bell(N.y-.37,50.)*fade;
 light+=vec3(.09,.068,.061)*pow(max(0.,-N.y),2.)*(1.-fade);
 // Narrow strip light and a muted bounce from the floor.
 light+=vec3(.084,.091,.106)*bell(R.x-.62,280.)*smoothstep(.3,.88,R.z)*(.18+.82*fade);
 light+=vec3(.023,.031,.038)*bell(R.y+.62,14.)*(1.-fade*.66);
 light*=1.+noise*.145;
 light*=mix(1.,ao,step(.93,length(pos.xz)));
 // Small beads of water follow the cylindrical UVs while the model rotates.
 vec2 st=vec2(atan(pos.x,pos.z),pos.y)*22.;
 vec3 seed=vec3(floor(st),1.);
 vec2 d=fract(st)-vec2(.5)+.47*(vec2(rand3(seed),rand3(seed+5.))-.5);
 float a=rand3(seed+9.);
 float r=length(d)/(.055+.252*pow(rand3(seed+2.),4.));
 if(r<1. && a>.61 && length(pos.xz)>.99){
   light*=.61+.5*r;
   light+=vec3(1.,.87,.64)*bell(r-.73,25.)*pow(max(0.,dot(normalize(d),vec2(-.71,.7))),4.)*(.16+a*.73);
   light+=vec3(.87,.57,.35)*bell(r-.8,32.)*max(0.,-normalize(d).y)*.27;
 }
 gl_FragColor=vec4(light,1.);
 #include <colorspace_fragment>
}`});t.userData.pigment=e.uniforms.pigment.value;let i=[[0,-1.15],[.91,-1.15],[.97,-1.14],[1,-1.1]];for(let e of[-.88,-.53,-.18,.17,.55,.86])i.push([1,e-.04],[.993,e-.018],[.966,e-.008],[.966,e+.008],[.995,e+.022],[1,e+.045]);s([...i,[1,.94],[.99,1],[.96,1.035],[.78,1.09],[.44,1.12],[.395,1.13],[.395,1.16],[.36,1.16],[.36,1.03],[0,1.03]],e);for(let n=0;n<4;n++){let r=new F;t.add(r),r.rotation.y=n*Math.PI/2+.72,o(.29,.21,.7,.045,e,0,1.054,.635,r)}l(.36,.008,r,0,1.035);let u=new F;t.add(u),t.userData.lid=u;let d=n(1514274,.42);l(.46,.11,d,0,1.17,0,u),l(.433,.028,d,0,1.231,0,u);for(let e of[.412,.386,.246])a(new g(e,.009,8,80),r,0,1.245,0,u).rotation.x=Math.PI/2;let f=new M(new P(.009,.009,.078,6),r,72),p=new x;for(let e=0;e<f.count;e++){let t=Math.PI*e/36;f.setMatrixAt(e,p.makeTranslation(Math.sin(t)*.46,1.178,Math.cos(t)*.46))}u.add(f);let m=n(3159355,.28,.36);a(new g(.446,.012,8,96),m,0,1.126,0,u).rotation.x=Math.PI/2;let h=oe(),_=new z({map:h,transparent:!0});t.userData.mark=_,a(new P(1.005,1.005,.242,96,1,!0,-.641,1.32),_,0,.36)}else if(e===7){let e=n(0xff4309,.29);o(1.7,.135,1.7,.068,e,0,-1.13,0),s([[0,-1.07],[.59,-1.07],[.55,-1.01],[.129,1.15],[.12,1.18],[.078,1.18],[.078,.98],[0,.98]],e),a(new P(.192,.278,.44,96,1,!0),n(0xf0f5ff,.24,.38),0,.62),l(.079,.005,r,0,1)}else if(e===2){let e=n(34141),s=n(42862),c=o(1.38,2,1.32,.1,e,0,0,0),u=c.geometry.attributes.position;for(let e=0;e<u.count;e++){let t=.9+u.getY(e)*.093;u.setX(e,u.getX(e)*t),u.setZ(e,u.getZ(e)*t)}c.geometry.computeVertexNormals();let d=document.createElement(`canvas`);d.width=d.height=384;let f=d.getContext(`2d`);f.font=`300px Helvetica, sans-serif`,f.fillStyle=`#f6fffb`,f.textAlign=`center`,f.fillText(`♻︎`,192,270);let p=new O(d);a(new L(.7,.7),new z({map:p,transparent:!0}),0,.25,-.616).rotation.set(-.061,Math.PI,0),t.rotation.y=Math.PI,o(1.54,.15,1.48,.04,e,0,.925,0),o(1.57,.12,1.54,.05,s,0,1.05,0),o(1.34,.1,1.23,.05,s,0,1.105,0),o(1.62,.1,.12,.04,e,0,1,.81),o(.6,.085,.15,.025,s,0,1,-.75);for(let t of[-1,1])l(.254,.165,r,t*.6,-.97,.46).rotation.z=Math.PI/2,l(.118,.174,i,t*.6,-.97,.46).rotation.z=Math.PI/2,o(.09,.19,.3,.03,e,t*.58,.98,.67),o(.085,.24,.09,.02,e,t*.45,.78,-.64).rotation.x=-.082}else if(e===6){let e=n(0xd61827,.3);o(2.42,1.36,1.53,.104,e,0,-.17,0),o(2.48,.08,1.59,.04,e,0,.45,0),o(2.44,.045,1.55,.018,r,0,.5,0),o(2.51,.27,1.61,.088,e,0,.65,0),o(2.21,.09,1.33,.044,e,0,.79,0);for(let t of[-1,1])o(.12,.16,.82,.05,r,1.22*t,.24,0),o(.075,.4,.64,.035,i,1.24*t,.08,0),o(.095,.31,.49,.03,e,1.236*t,.107,0),o(.103,.45,.07,.02,i,.72*t,.39,.822),o(.167,.106,.09,.02,r,.72*t,.32,.84),o(.33,.16,.09,.02,r,.72*t,.5,-.806)}return[0,2,6,7].includes(e)||Y(e,{plastic:n,turn:s,box:o,disk:l,add:a,steel:i,dark:r,root:t}),t}function ce(e){let t=new y(1,1,{colorSpace:A}),n=new Uint8Array(262144),r=2317;for(let e=0;e<n.length;e++)r=Math.imul(1664525,r)+0x3c6ef35f>>>0,n[e]=r>>>24;let i=new w(n,256,256);i.magFilter=i.minFilter=D,i.wrapS=i.wrapT=d,i.needsUpdate=!0;let a={objectMap:{value:t.texture},waves:{value:i},bounds:{value:new m},horizon:{value:.28},fade:{value:1},aspect:{value:1},time:{value:0}},o=new k({uniforms:a,depthTest:!1,depthWrite:!1,transparent:!1,vertexShader:`
    varying vec2 vUv;
    void main(){
      vUv=uv;
      gl_Position=vec4(position.xy,0.,1.);
    }`,fragmentShader:`
    varying vec2 vUv;
    uniform sampler2D objectMap,waves;
    uniform vec4 bounds;
    uniform float horizon,fade,aspect,time;
    vec4 product(vec2 p){
      vec2 uv=(p-bounds.xy)/bounds.zw+.5;
      if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return vec4(0.);
      vec4 texel=texture2D(objectMap,uv);
      // Resolve antialiased edges in straight colour, then premultiply for the browser.
      if(texel.a<.001)return vec4(0.);
      return vec4(sRGBTransferOETF(vec4(texel.rgb/texel.a,1.)).rgb*texel.a,texel.a);
    }
    vec3 wave(vec2 p){
      vec2 f=fract(p);
      return texture2D(waves,(floor(p)+f*f*(3.-2.*f)+.5)/256.).rgb-.5;
    }
    vec3 lagoon(float d){
      float x=vUv.x;
      float t=time*.52;
      // Perspective compression and wind-sheared wave bands at different scales.
      vec2 p=vec2((x-.5)*aspect*7.2,14.)/(d+.16);
      vec3 ripple=wave(p+vec2(t,0.));
      ripple+=wave(p*vec2(2.7,2.2)+ripple.yz*.62-vec2(t,t*.41))*.59;
      ripple+=wave(p*vec2(6.,5.1)+ripple.yz*1.1+vec2(-t,t))*.32;
      ripple+=wave(p*vec2(12.7,11.)+ripple.xy+vec2(t*1.5,-t))*.13;
      float slope=ripple.r+.28*ripple.g;
      float light=clamp(.5+.88*slope,0.,1.);
      float glow=exp(-pow(abs(x-.84)*2.6,2.));
      vec3 sky=mix(vec3(.79,.84,.86),vec3(.98,.97,.92),glow);
      vec3 lake=mix(vec3(.37,.51,.59),vec3(.51,.61,.58),glow);
      vec3 deep=vec3(.10,.24,.20);
      vec3 surface=mix(sky,lake,smoothstep(-.04,.73,d+slope*.52));
      surface=mix(surface,deep,smoothstep(.12,1.08,d+slope*.59));
      float spec=smoothstep(.63,.86,light)*(1.-.84*d);
      surface=mix(surface,vec3(.98,.97,.92),spec*(.32+.68*glow));
      surface+=pow(max(0.,1.-abs(slope+.42)),18.)*vec3(.17,.19,.20)*d;
      // Mirror the visible product across the water and perturb it with the same normals.
      float foot=bounds.y-bounds.w*.412;
      float plane=min(horizon*.82,foot-.011);
      vec2 uv=vec2(x,2.*plane-vUv.y)+vec2(.09*ripple.g/aspect,.136*slope)*(.28+d);
      vec4 mirror=product(uv);
      surface=mix(surface,mirror.rgb*.8+vec3(.03,.10,.06),mirror.a*.86*smoothstep(.1,.43,d));
      float dx=(x-bounds.x)/bounds.z;
      float shade=exp(-dx*dx*18.-pow(abs((vUv.y-plane)*29.+ripple.g),2.));
      surface*=1.-shade*.52;
      return mix(sky,surface,smoothstep(0.,.094,d));
    }
    void main(){
      vec4 obj=product(vUv);
      if(vUv.y<horizon&&fade>0.&&obj.a<.999){
        float d=1.-vUv.y/horizon;
        float opacity=smoothstep(0.,.031,d)*fade;
        obj+=(1.-obj.a)*vec4(lagoon(d),1.)*opacity;
      }
      gl_FragColor=obj;
    }`}),s=new I(new L(2,2),o);s.frustumCulled=!1;let c=new u(-1,1,1,-1,0,1),l=1,f=1,p=!1,h=1,g=1;return{resize(n,r){l=n,f=r,p=l<=740;let i=e.getPixelRatio()*1.12;return g=p?Math.min(f*.446,l*.97):Math.min(f*.714,l*.516),h=Math.min(l,g*1.23),t.setSize(Math.max(1,Math.round(h*i)),Math.max(1,Math.round(g*i))),a.aspect.value=l/f,a.horizon.value=p?.235:.285,[h,g]},render(n,r,i,o=0,u=0){let d=E.smootherstep(i,.05,.88),m=p?1-.23*d:1+.082*d,_=p?.425+.284*d:.538-.068*d;a.bounds.value.set(p?.5:.705-.435*d,_+u,h/l*m,g/f*m),a.fade.value=1-E.smoothstep(i,.04,.59),e.setRenderTarget(t),e.render(n,r),e.setRenderTarget(null),a.time.value=o,e.render(s,c)},dispose(){i.dispose(),t.dispose(),s.geometry.dispose(),o.dispose()}}}function le(){let e=new F,t=new k({uniforms:{visibility:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 viewNormal;
      void main(){
        viewNormal=normalize(normalMatrix*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float visibility;
      varying vec3 viewNormal;
      void main(){
        vec3 n=normalize(viewNormal);
        vec3 direction=reflect(vec3(0.,0.,-1.),n);
        float edge=1.-abs(n.z);
        float rim=pow(edge,3.);
        float band=direction.y+.27*direction.x;
        vec3 tint=mix(vec3(.98,.97,.92),vec3(.02,.18,.09),smoothstep(-.65,.87,band));
        tint*=1.-.82*exp(-pow(abs(band-.62)*5.,2.))*smoothstep(.23,.98,n.y);
        tint=mix(tint,vec3(.69,.76,.81),exp(-abs(n.y+.25)*4.));
        tint+=1.9*pow(max(0.,dot(n,normalize(vec3(-.45,.55,.65)))),90.);
        tint+=.85*pow(max(0.,dot(n,normalize(vec3(.37,-.7,.6)))),18.);
        tint+=vec3(.31,.43,.51)*pow(max(0.,n.y),2.)*smoothstep(.09,.45,edge);
        tint*=1.-.76*exp(-pow(abs(edge-.54)*8.,2.));
        tint+=vec3(1.,.71,.53)*rim;
        gl_FragColor=vec4(tint,(.43+.57*smoothstep(.01,.33,edge))*visibility);
        #include <colorspace_fragment>
      }`}),n=new h(1,20,14);return[[-1.405,.27,.125],[-1.34,.71,.049],[-1.27,.17,.031],[-1.5,.84,.033],[1.285,1.02,.11],[1.425,1.19,.034],[1.51,.88,.022],[1.39,-.65,.036],[1.18,-.92,.165],[1.54,-1.04,.06],[.92,-1.23,.03],[-1.37,-.74,.06],[-1.64,-.93,.029],[-1.38,-.91,.02]].forEach(([r,i,a],o)=>{let s=new I(n,t);s.position.set(r,i,o%3-1),s.scale.set(a,a*(1+.15*Math.sin(o*2.3)),a),s.rotation.z=o*.74,e.add(s)}),e.userData.dispose=()=>{n.dispose(),t.dispose()},e}function ue(e,t=!1){let n=e.getContext(`webgl2`,{antialias:!1,alpha:!0});if(!n)throw Error(`WebGL 2 unavailable`);let r=new re({canvas:e,context:n,alpha:!0}),i=t?ce(r):null,a=new l,o=new u(-2,2,2,-2,.01,50);o.position.z=9;let c=(e,t,n,r,i)=>{let o=new ee(i,r);o.position.set(e,t,n),a.add(o)};c(-4,5,4,2.55,0xf6f8ff),c(3,4,-3,3.4,0xd6e8ff),c(4,1,3,.68,0xfff8f0),a.add(new T(0xf6f8ff,5660006,1.34));let d=t?le():null;d&&a.add(d);let f=new F,m=new F,h=new F,g=new F;g.add(h),m.add(g),f.add(m),a.add(f);let _=0,v,y,b,x={amount:0},S,C,w,D=1,O=1,k=1,A=0,j,M=0,N,P=!1,I={zoom:1},L={time:0,angle:0,lift:0,roll:0},R=1,z,B=new te,V=t?18e5:12e5,ie=t?27e4:2e5,H=0,U=0,W=0,G=0,K=0,q=0,J=0,Y=V;function oe(){return Math.min(V,H*U*Math.min(1.75,devicePixelRatio)**2)}let ue=0,X=!1;function Z(e=Y){let t=H*U,n=Math.sqrt(Math.min(e,oe())/t);r.setDrawingBufferSize(H,U,n);let a=i?i.resize(H,U):[H,U];O=a[0],k=a[1]}function de(t){let n=t-W;if(W=t,!H||n>500||document.hidden){G=K=q=J=0;return}if(n<4)return;let r=e.width*e.height;J=n<21?J+1:0,n>35&&K++,n>64&&q++,++G<10&&q<5||(G=0,(K>=7||q>=5)&&r>ie*1.08?(Y=Math.max(ie,Math.round(r*(q>=5?.35:.66))),Z()):J>=180&&r<oe()*.94&&(Y=Math.min(V,r*1.25),Z(),J=0),K=q=0)}function Q(){M||=requestAnimationFrame($)}function et(){clearTimeout(ue),cancelAnimationFrame(M),M=0,N?.kill(),j?.kill(),v?.kill(),b?.kill(),z?.dispose(),z=null,S?.traverse(e=>{e.isMesh&&(e.isInstancedMesh&&e.dispose(),e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),h.clear()}function tt(){!S||M||document.hidden||t&&document.querySelector(`dialog[open]`)||(X=!0,Z(V),nt())}function $(){cancelAnimationFrame(M),M=0,S&&(clearTimeout(ue),X&&(X=!1,Z(),W=0),de(performance.now()),nt(),Y<oe()*.9&&(ue=setTimeout(tt,260)))}function nt(){let e=!!S.userData.lid;if(e){z?.tint(y);let e=.2126*y.r+.7152*y.g+.0722*y.b;S.userData.mark.color.setHex(e>.42?2106669:0xffffff)}if(t){let t=_*_*(3-2*_);R=1-E.smoothstep(_,0,.31),f.rotation.z=-(e?.23:.15)*(1-t)+L.roll*R,g.rotation.y=t*Math.PI*2+L.angle*R,f.position.y=e?-.34*t:0,e&&(S.userData.lid.position.y=.78*t,S.userData.lid.rotation.y=t*5),d.visible=e&&_<.65,d.scale.setScalar(1+_*.65),d.rotation.z=_*.6+Math.sin(L.time*.9)*.067*R,d.visible&&d.children.forEach((e,t)=>{e.userData.rest??=e.position.y,e.position.y=e.userData.rest+Math.sin(L.time*1.45+t*2.3)*.078*R}),d.children[0].material.uniforms.visibility.value=Math.max(0,1-_*1.8)}if(!t&&e){let e=x.amount;S.userData.lid.position.y=e*.78,S.userData.lid.rotation.y=e*5,f.position.y=-.34*e*Math.cos(m.rotation.x)}if(P){P=!1,f.updateMatrixWorld(!0);let n=B.setFromObject(m,!0),r=Math.max(-n.min.x,-n.min.y,n.max.x,n.max.y);D=Math.max(1,2.04*r/(w*(t?1.09+_*(e?.3:.04):1+.3*x.amount)))}let n=w*D*(t?1.09+_*(e?.3:.04):1+.3*x.amount)/I.zoom,s=n*Math.max(1,O/k)/2,c=n*Math.max(1,k/O)/2;Object.assign(o,{left:-s,right:s,top:c,bottom:-c}),o.updateProjectionMatrix(),i?i.render(a,o,_,L.time,L.lift*R):r.render(a,o)}return{change:function(e,t=!1){et(),S=se(e),y=S.userData.pigment,A=[.295,.28,.25,.45,.58,.35,.3,.25,.14,.28,.12,.55,.25][e],S.rotation.y+=[-.09,.37,-.54,-.56,-.59,.04,-.51,-.47,.06,-.52,-.37,-.48,-.15][e],h.add(S),m.position.set(0,0,0),m.rotation.x=A,h.rotation.y=0,N?.kill(),I.zoom=1,D=1,P=!1,g.rotation.y=0,f.rotation.set(0,0,0),f.position.set(0,0,0),f.updateMatrixWorld(!0),B.setFromObject(m,!0);let n=B.getSize(new p);C=B.getCenter(new p),w=Math.max(n.x,n.y)*1.11,m.position.copy(C).negate(),t&&(N=s.fromTo(I,{zoom:.83},{zoom:1,duration:1.08,ease:`power3.out`,onUpdate:Q})),t&&(j=s.fromTo(h.rotation,{y:-.78},{y:0,ease:`power3.out`,duration:1.12,onUpdate:Q})),$()},reset:function(){j?.kill(),L.angle=L.roll=L.lift=0,m.rotation.x=A,h.rotation.y=0,N?.kill(),I.zoom=1,D=1,P=!1,$()},inspect(e){S?.userData.lid&&!t&&(e.mode&&!z&&(z=ae(S,Q)),z?.configure(e),Q())},ripple(e){z?.tick(e)},animate(e,t,n,r){Object.assign(L,{time:e,angle:t,lift:n,roll:r}),Q()},pose(e){_=e,Q()},lid(e){S?.userData.lid&&!t&&(b?.kill(),b=s.to(x,{amount:+!!e,duration:matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:.94,ease:`power2.inOut`,onUpdate:Q}))},finish(e,t){if(!y)return;let n=new ne(e);v?.kill(),n.equals(y)||(t||matchMedia(`(prefers-reduced-motion: reduce)`).matches?(y.copy(n),$()):v=s.to(y,{r:n.r,g:n.g,b:n.b,duration:.55,ease:`power2.inOut`,onUpdate:Q}))},size(e,t){(e!==H||t!==U)&&(H=e,U=t,X=!1,W=0,Z(),$())},turn(e,t){j?.kill(),h.rotation.y+=e,m.rotation.x=E.clamp(m.rotation.x+t,-1.36,1.44),P=!0,Q()},zoom(e){let t=E.clamp((N?.isActive()?N.vars.zoom:I.zoom)*e,.65,2.5);N?.kill(),N=s.to(I,{zoom:t,duration:matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:.22,ease:`power2.out`,onUpdate:Q})},dispose(){et(),d?.userData.dispose(),i?.dispose(),r.dispose(),r.forceContextLoss()}}}var X=o();function Z({id:t,interactive:r=!1,covered:a=!1,showcase:o=!1,hero:s=!1,lifted:c,onManipulate:l,finish:u,onUnavailable:d,director:f,lab:p}){let m=G.useRef(null),h=G.useRef(null),g=G.useRef(null),[_,v]=G.useState(()=>o&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches),[y,b]=G.useState(!1),x=G.useRef(o);G.useEffect(()=>{if(!r)return;let e=matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>{e.matches&&v(!1)},n=new IntersectionObserver(([e])=>b(e.isIntersecting));return n.observe(m.current),e.addEventListener(`change`,t),()=>{n.disconnect(),e.removeEventListener(`change`,t)}},[r]);let[S,C]=G.useState(!1);G.useEffect(()=>{let e=m.current,t;try{t=ue(e,s)}catch{d();return}e.addEventListener(`webglcontextlost`,d),h.current=t,f&&(f.current.studio=t,t.pose(f.current.progress));let n=()=>{let n=e.clientWidth,r=e.clientHeight;n&&r&&t.size(n,r)},r=new ResizeObserver(n);return r.observe(e),n(),()=>{r.disconnect(),e.removeEventListener(`webglcontextlost`,d),t.dispose(),h.current=null,f&&(f.current.studio=null)}},[s,f,d]),G.useEffect(()=>{let e=h.current;e&&(e.change(t,!matchMedia(`(prefers-reduced-motion: reduce)`).matches),u&&e.finish(u,!0),C(!0))},[t]),G.useEffect(()=>{u&&h.current?.finish(u)},[u]),G.useEffect(()=>{c!==void 0&&h.current?.lid(c)},[c]),G.useEffect(()=>{p&&h.current?.inspect(p)},[p,S]),G.useEffect(()=>{p?.mode&&(v(!1),h.current?.reset())},[p?.mode,S]),G.useEffect(()=>{if(p?.mode!==`water`||p.still||a||!y)return;let e=matchMedia(`(prefers-reduced-motion: reduce)`),t,n=0,r=e=>{e-n>=40&&(h.current?.ripple(e*.001),n=e),t=requestAnimationFrame(r)},i=()=>{cancelAnimationFrame(t),!e.matches&&!document.hidden&&(t=requestAnimationFrame(r))};return i(),e.addEventListener(`change`,i),document.addEventListener(`visibilitychange`,i),()=>{cancelAnimationFrame(t),e.removeEventListener(`change`,i),document.removeEventListener(`visibilitychange`,i)}},[p?.mode,p?.still,a,y]),G.useEffect(()=>{if(!_||a||!y)return;let e,t=0,n;function r(n){if(document.hidden)t=0;else if(!t||n-t>=31){let e=t?Math.min(60,n-t):0;t=n,e&&h.current?.turn(e*(o?31e-5:76e-5),0)}e=requestAnimationFrame(r)}let i=()=>{x.current=!1,e=requestAnimationFrame(r)};return x.current?n=setTimeout(i,1200):i(),()=>{clearTimeout(n),cancelAnimationFrame(e)}},[_,a,y,o]);let w=()=>{v(!1),h.current?.reset()},T=(e,t)=>{l?.(),v(!1),h.current?.turn(e,t)};return X.jsxs(X.Fragment,{children:[X.jsxs(`div`,{className:`object-space `+(S?`ready`:``),children:[!S&&X.jsx(`img`,{className:`poster`,src:`./models/`+t+`.webp`,alt:i[t].name}),X.jsx(`canvas`,{ref:m,"aria-label":i[t].name+` in 3D. Drag or use the arrow keys to rotate.`,tabIndex:0,onPointerDown:e=>{e.isPrimary&&e.button===0&&(v(!1),e.currentTarget.setPointerCapture(e.pointerId),g.current={id:e.pointerId,x:e.clientX,y:e.clientY})},onPointerMove:function(e){let t=g.current;if(t?.id!==e.pointerId||!e.isPrimary)return;let n=Math.min(e.currentTarget.clientWidth,e.currentTarget.clientHeight)*(s?.76:1);T((e.clientX-t.x)*5/n,s&&e.pointerType===`touch`?0:(e.clientY-t.y)*3.2/n),g.current={id:e.pointerId,x:e.clientX,y:e.clientY}},onLostPointerCapture:e=>{g.current?.id===e.pointerId&&(g.current=null)},onKeyDown:e=>{let t={ArrowLeft:[-.22,0],ArrowRight:[.22,0],ArrowUp:[0,-.17],ArrowDown:[0,.17]};t[e.key]&&(e.preventDefault(),T(...t[e.key])),e.key===`Home`&&(l?.(),e.preventDefault(),w())}})]}),r&&S&&X.jsxs(`div`,{className:`model-tools`,children:[X.jsx(`button`,{"aria-label":`Zoom in`,onClick:()=>h.current.zoom(1.18),children:X.jsx(H,{})}),X.jsx(`button`,{"aria-label":`Zoom out`,onClick:()=>h.current.zoom(.84),children:X.jsx(V,{})}),X.jsx(`button`,{title:_?`Pause rotation`:`Auto rotate`,"aria-label":_?`Pause rotation`:`Auto rotate`,"aria-pressed":_,onClick:()=>{x.current=!1,v(e=>!e)},children:_?X.jsx(e,{}):X.jsx(n,{})}),X.jsx(`button`,{"aria-label":`Reset view`,onClick:w,children:X.jsx(W,{})})]})]})}export{Z as default};