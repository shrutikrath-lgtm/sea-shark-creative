import{r as p,j as e}from"./motion-Bb_k1g0Y.js";import{d as G,e as u,l as k,A as I,D as $,C as F,a as Z,b as U,M as tt,F as O,S as et,E as ot,k as at}from"./three-CqPo_0Qx.js";import{F as W}from"./index-BTmRcAZX.js";const nt=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,st=`
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uColorBlue;
  uniform vec3 uColorSand;
  uniform float uOpacity;

  varying vec2 vUv;

  void main() {
    float vertical = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.18, 1.0 - vUv.y);
    float topFade = pow(vUv.y, 1.3);
    float edge = smoothstep(0.0, 0.45, vUv.x) * smoothstep(1.0, 0.55, vUv.x);

    float wave1 = sin(vUv.x * 14.0 + uTime * 0.55 + uSeed) * 0.5 + 0.5;
    float wave2 = sin(vUv.x * 24.0 - uTime * 0.42 + uSeed * 1.7) * 0.5 + 0.5;
    float shimmer = mix(0.45, 1.0, wave1 * wave2);

    vec3 col = mix(uColorBlue, uColorSand, 0.28 * topFade);
    float alpha = edge * topFade * shimmer * uOpacity * (0.45 + 0.55 * vertical);

    gl_FragColor = vec4(col, alpha);
  }
`,rt=`
  attribute float aScale;
  attribute float aPhase;
  attribute float aMix;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vMix;
  varying float vAlpha;

  void main() {
    vMix = aMix;
    vec3 pos = position;

    pos.y += mod(uTime * 0.14 + aPhase, 8.0) - 4.0;
    pos.x += sin(uTime * 0.35 + aPhase * 3.1) * 0.28;
    pos.z += cos(uTime * 0.28 + aPhase * 2.3) * 0.22;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(1.0, -mvPosition.z);

    gl_PointSize = aScale * uPixelRatio * (18.0 / dist);
    vAlpha = smoothstep(14.0, 2.5, dist) * (0.45 + 0.55 * sin(uTime * 1.4 + aPhase * 6.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`,it=`
  uniform vec3 uBlue;
  uniform vec3 uSand;

  varying float vMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float radial = pow(1.0 - d * 2.0, 2.2);
    vec3 col = mix(uBlue, uSand, vMix);
    gl_FragColor = vec4(col, radial * vAlpha * 0.85);
  }
`,lt=`
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.55 + uTime * 0.75) * cos(pos.y * 0.55 - uTime * 0.6);
    float w2 = sin(pos.x * 1.15 - uTime * 0.5 + pos.y * 0.8) * 0.45;
    float w = (w1 + w2) * 0.22;
    pos.z += w;
    vWave = w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,ct=`
  uniform float uTime;
  uniform vec3 uColorBlue;
  uniform vec3 uColorSand;

  varying vec2 vUv;
  varying float vWave;

  void main() {
    float distFromCenter = length(vUv - 0.5) * 2.0;
    float vignette = smoothstep(1.0, 0.12, distFromCenter);

    // Organic underwater caustic light ribbons instead of wireframe grid lines
    float c1 = sin(vUv.x * 26.0 + vWave * 6.0 + uTime * 0.65);
    float c2 = cos(vUv.y * 24.0 - vWave * 5.0 - uTime * 0.5);
    float causticNet = pow(max(0.0, 1.0 - abs(c1 + c2) * 0.85), 3.2);

    float swell = smoothstep(0.04, 0.25, vWave);
    vec3 col = mix(uColorBlue, uColorSand, causticNet * 0.55 + swell * 0.25);
    float alpha = (causticNet * 0.2 + swell * 0.08) * vignette;

    gl_FragColor = vec4(col, alpha);
  }
`;function ut({introProgressRef:o}){const n=p.useMemo(()=>[{pos:[-2.8,2.4,-3.4],rot:[.1,.2,-.26],scale:[3,11,1],seed:.4,opacity:.32},{pos:[.5,2.7,-4.3],rot:[.08,-.1,-.18],scale:[3.8,12,1],seed:1.9,opacity:.36},{pos:[3.2,2.2,-3.1],rot:[.12,-.22,-.22],scale:[2.8,10.2,1],seed:3.1,opacity:.28},{pos:[-.8,2.9,-5.8],rot:[.05,.12,-.14],scale:[4.6,12.6,1],seed:4.5,opacity:.24}],[]),i=p.useMemo(()=>n.map(t=>new k({uniforms:{uTime:{value:0},uSeed:{value:t.seed},uColorBlue:{value:new F("#3578F0")},uColorSand:{value:new F("#F5E8D6")},uOpacity:{value:t.opacity}},vertexShader:nt,fragmentShader:st,transparent:!0,depthWrite:!1,side:$,blending:I})),[n]);return G(t=>{const a=t.clock.getElapsedTime(),r=(o==null?void 0:o.current)??1,s=u.smoothstep(r,.04,.45);i.forEach((m,c)=>{m.uniforms.uTime.value=a,m.uniforms.uOpacity.value=n[c].opacity*s})}),e.jsx("group",{children:n.map((t,a)=>e.jsx("mesh",{position:t.pos,rotation:t.rot,scale:t.scale,material:i[a],children:e.jsx("planeGeometry",{args:[1,1,1,1]})},a))})}function mt({count:o=380}){const n=p.useMemo(()=>new k({uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio,2):1},uBlue:{value:new F("#70A6FF")},uSand:{value:new F("#F5E8D6")}},vertexShader:rt,fragmentShader:it,transparent:!0,depthWrite:!1,blending:I}),[]),i=p.useMemo(()=>{const t=new Z,a=new Float32Array(o*3),r=new Float32Array(o),s=new Float32Array(o),m=new Float32Array(o);for(let c=0;c<o;c++)a[c*3]=(Math.random()-.5)*15,a[c*3+1]=(Math.random()-.5)*7,a[c*3+2]=(Math.random()-.5)*11-1.5,r[c]=.55+Math.random()*1.9,s[c]=Math.random()*Math.PI*2,m[c]=Math.random()>.7?.92:.18;return t.setAttribute("position",new U(a,3)),t.setAttribute("aScale",new U(r,1)),t.setAttribute("aPhase",new U(s,1)),t.setAttribute("aMix",new U(m,1)),t},[o]);return G(t=>{n.uniforms.uTime.value=t.clock.getElapsedTime()}),e.jsx("points",{geometry:i,material:n})}function vt(){const o=p.useMemo(()=>new k({uniforms:{uTime:{value:0},uColorBlue:{value:new F("#1D58D1")},uColorSand:{value:new F("#F5E8D6")}},vertexShader:lt,fragmentShader:ct,transparent:!0,depthWrite:!1,blending:I}),[]);return G(n=>{o.uniforms.uTime.value=n.clock.getElapsedTime()}),e.jsx("mesh",{position:[0,-3.2,-2.2],rotation:[-Math.PI/2,0,0],material:o,children:e.jsx("planeGeometry",{args:[26,26,56,56]})})}function pt({pointerRef:o,introProgressRef:n,isMobile:i}){const t=p.useRef(),a=p.useRef(),r=p.useRef();return G(s=>{var w,j;const m=((w=o==null?void 0:o.current)==null?void 0:w.x)??0,c=((j=o==null?void 0:o.current)==null?void 0:j.y)??0,y=(n==null?void 0:n.current)??1,g=u.smoothstep(y,.04,.55),l=1-Math.pow(1-Math.min(1,Math.max(0,y)),2.5);t.current&&(t.current.intensity=4.2*g,t.current.position.x=2.8+m*1.6,t.current.position.y=5.8+c*.9),a.current&&(a.current.intensity=3.4*g),r.current&&(r.current.intensity=1.6*g);const E=u.lerp(-1.1,m*.45,l),d=u.lerp(-.35,.25+c*.28,l),f=u.lerp(4.4,5.4,l);s.camera.position.x=u.lerp(s.camera.position.x,E,.05),s.camera.position.y=u.lerp(s.camera.position.y,d,.05),s.camera.position.z=u.lerp(s.camera.position.z,f,.05),s.camera.lookAt(.25,0,-.6)}),e.jsxs(e.Fragment,{children:[e.jsx("fog",{attach:"fog",args:["#040B1A",5.2,16]}),e.jsx("ambientLight",{intensity:.38,color:"#1E4699"}),e.jsx("hemisphereLight",{args:["#4D8DFF","#040B1A",1.05]}),e.jsx("directionalLight",{ref:t,position:[2.8,5.8,3.4],intensity:4.2,color:"#B8D4FF"}),e.jsx("spotLight",{ref:a,position:[-4.2,2.8,-4.2],angle:.75,penumbra:1,intensity:3.4,color:"#F5E8D6"}),e.jsx("pointLight",{ref:r,position:[2.6,-2.2,2.8],intensity:1.6,color:"#F5E8D6"}),e.jsx("pointLight",{position:[-3.2,-1.6,2.2],intensity:1.5,color:"#1854C4"}),e.jsx(ut,{introProgressRef:n}),e.jsx(mt,{count:i?160:400}),!i&&e.jsx(vt,{})]})}function ht(o=72,n=32){const i=new Z,t=[],a=[],r=[],s=2.4,c=s- -2.55;for(let g=0;g<=o;g++){const l=g/o,E=s-l*c;let d=0,f=0,w=0;if(l<.06){const v=l/.06;d=.01+Math.pow(v,.78)*.115,f=.008+Math.pow(v,.82)*.1,w=-.05*(1-v)}else if(l<.36){const v=(l-.06)/.3,h=Math.sin(v*Math.PI*.5);d=.125+h*.235,f=.108+h*.295,w=Math.sin(v*Math.PI)*.055}else{const v=(l-.36)/.64,h=Math.pow(1-v,1.48);d=.036+h*.324,f=.05+h*.353,w=.01*(1-v)}const j=Math.exp(-Math.pow((l-.255)/.036,2)),x=Math.sin(l*220)*.015*j;for(let v=0;v<=n;v++){const h=v/n,S=h*Math.PI*2,b=Math.cos(S),T=Math.sin(S),D=T>0?1+.16*Math.pow(T,2):.84,B=l>.72?1+.3*Math.pow(Math.abs(b),4)*((l-.72)/.28):1,M=b*(d+x)*B,C=T*f*D+w;t.push(M,C,E),a.push(h,l)}}const y=n+1;for(let g=0;g<o;g++)for(let l=0;l<n;l++){const E=g*y+l,d=E+y,f=E+y+1,w=E+1;r.push(E,d,w),r.push(d,f,w)}return i.setAttribute("position",new O(t,3)),i.setAttribute("uv",new O(a,2)),i.setIndex(r),i.computeVertexNormals(),i.userData.basePositions=new Float32Array(t),i}function _(o,n=.048,i=.024){const t=new et;t.moveTo(o[0][0],o[0][1]);for(let r=1;r<o.length;r++){const s=o[r-1],m=o[r],c=(s[0]+m[0])*.5,y=(s[1]+m[1])*.5;t.quadraticCurveTo(s[0],s[1],c,y)}t.closePath();const a=new ot(t,{depth:n,bevelEnabled:!0,bevelThickness:i,bevelSize:i*.72,bevelSegments:4,curveSegments:24});return a.translate(0,0,-n*.5),a.computeVertexNormals(),a}const dt=`
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`,ft=`
  uniform float uTime;
  uniform vec3 uSandColor;
  uniform vec3 uBlueColor;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 2.25);

    // Smooth traveling hydrodynamic pulse along the body without harsh wireframe lines
    float pulse = 0.5 + 0.5 * sin(vLocalPos.z * 2.2 + uTime * 2.2);
    float dorsalHighlight = smoothstep(-0.15, 0.45, vLocalPos.y);

    vec3 rimCol = mix(uBlueColor, uSandColor, fresnel * 0.65 + dorsalHighlight * 0.28 + pulse * 0.15);
    float alpha = fresnel * (0.58 + pulse * 0.25) * uIntensity;

    gl_FragColor = vec4(rimCol, clamp(alpha, 0.0, 0.88));
  }
`;function xt({pointerRef:o,introProgressRef:n,scrollProgressRef:i,isMobile:t}){const a=p.useRef(),r=p.useRef(),s=p.useRef(),{bodyGeom:m,shellGeom:c,dorsalGeom:y,secondDorsalGeom:g,pectoralGeom:l,caudalGeom:E}=p.useMemo(()=>{const x=ht(t?48:72,t?22:32),v=x.clone();v.userData.basePositions=new Float32Array(x.userData.basePositions);const h=_([[.5,0],[.25,.46],[-.08,.92],[-.38,1.02],[-.22,.54],[-.25,.14],[-.36,0]],.042,.022);h.rotateY(Math.PI/2);const S=_([[.16,0],[.02,.24],[-.15,.26],[-.09,.08],[-.12,0]],.024,.012);S.rotateY(Math.PI/2);const b=_([[.34,0],[.08,.62],[-.28,1.12],[-.44,1.18],[-.36,.65],[-.28,.18],[-.24,0]],.032,.018);b.rotateX(Math.PI/2);const T=_([[.14,.08],[-.18,.58],[-.6,1.2],[-.76,1.3],[-.48,.68],[-.32,.08],[-.46,-.48],[-.66,-.86],[-.34,-.6],[-.06,-.14]],.036,.018);return T.rotateY(Math.PI/2),{bodyGeom:x,shellGeom:v,dorsalGeom:h,secondDorsalGeom:S,pectoralGeom:b,caudalGeom:T}},[t]),d=p.useMemo(()=>new tt({color:new F("#0E327A"),emissive:new F("#06173A"),emissiveIntensity:.72,metalness:.52,roughness:.16,clearcoat:1,clearcoatRoughness:.1,ior:1.52,reflectivity:.95}),[]),f=p.useMemo(()=>new k({uniforms:{uTime:{value:0},uSandColor:{value:new F("#F5E8D6")},uBlueColor:{value:new F("#4E8EFF")},uIntensity:{value:1}},vertexShader:dt,fragmentShader:ft,transparent:!0,depthWrite:!1,blending:I}),[]);return G((w,j)=>{var D,B;const x=w.clock.getElapsedTime(),v=(n==null?void 0:n.current)??1,h=(i==null?void 0:i.current)??0,S=((D=o==null?void 0:o.current)==null?void 0:D.x)??0,b=((B=o==null?void 0:o.current)==null?void 0:B.y)??0;f.uniforms.uTime.value=x;const T=M=>{const C=M.attributes.position,P=M.userData.basePositions;if(P){for(let A=0;A<C.count;A++){const N=P[A*3],V=P[A*3+1],L=P[A*3+2],z=Math.max(0,(2.4-L)/4.95),Y=Math.pow(z,1.65)*.35,X=Math.sin(x*2.1-z*4.2)*Y;C.setXYZ(A,N+X,V,L)}C.needsUpdate=!0}};if(T(m),T(c),r.current){const M=Math.sin(x*2.1-4.2)*.35,C=Math.cos(x*2.1-4.35)*.3;r.current.position.x=M,r.current.rotation.y=C}if(s.current&&(s.current.position.x=Math.sin(x*2.1-.36*4.2)*Math.pow(.36,1.65)*.35,s.current.rotation.z=Math.cos(x*2.1-1.5)*.04),a.current){const M=1-Math.pow(1-Math.min(1,Math.max(0,v)),3),C=-3.8,P=-1.7,A=-6.8,N=t?.12:1.55,V=t?.35:.18,L=t?-1.8:-.85,z=N-h*3,Y=V-h*1.1+Math.sin(x*.72)*.12,X=L-h*2.5,H=u.lerp(C,z,M)+S*.38,R=u.lerp(P,Y,M)+b*.24,q=u.lerp(A,X,M);a.current.position.x=u.lerp(a.current.position.x,H,Math.min(1,j*3.2)),a.current.position.y=u.lerp(a.current.position.y,R,Math.min(1,j*3.2)),a.current.position.z=u.lerp(a.current.position.z,q,Math.min(1,j*3.2));const K=u.lerp(-.45,-1.12-h*.45,M)+S*.18,J=u.lerp(.22,.08+h*.16,M)-b*.12,Q=u.lerp(.18,-.06+Math.sin(x*.6)*.04,M)-S*.1;a.current.rotation.y=u.lerp(a.current.rotation.y,K,Math.min(1,j*3)),a.current.rotation.x=u.lerp(a.current.rotation.x,J,Math.min(1,j*3)),a.current.rotation.z=u.lerp(a.current.rotation.z,Q,Math.min(1,j*3))}}),e.jsxs("group",{ref:a,scale:t?.82:1.12,position:[-3.8,-1.7,-6.8],children:[e.jsx("mesh",{geometry:m,material:d,castShadow:!0,receiveShadow:!0}),e.jsx("mesh",{geometry:c,material:f,scale:[1.009,1.009,1.003]}),e.jsxs("group",{ref:s,position:[0,.45,.25],children:[e.jsx("mesh",{geometry:y,material:d}),e.jsx("mesh",{geometry:y,material:f,scale:[1.02,1.01,1.01]})]}),e.jsx("group",{position:[0,.17,-1.52],children:e.jsx("mesh",{geometry:g,material:d})}),e.jsxs("group",{position:[.37,-.18,.55],rotation:[.08,.06,-.32],children:[e.jsx("mesh",{geometry:l,material:d}),e.jsx("mesh",{geometry:l,material:f,scale:[1.015,1.015,1.015]})]}),e.jsxs("group",{position:[-.37,-.18,.55],rotation:[.08,-.06,.32],scale:[-1,1,1],children:[e.jsx("mesh",{geometry:l,material:d}),e.jsx("mesh",{geometry:l,material:f,scale:[1.015,1.015,1.015]})]}),e.jsxs("group",{ref:r,position:[0,.02,-2.42],children:[e.jsx("mesh",{geometry:E,material:d}),e.jsx("mesh",{geometry:E,material:f,scale:[1.02,1.01,1.01]})]})]})}class yt extends p.Component{constructor(n){super(n),this.state={hasError:!1}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?this.props.fallback||null:this.props.children}}function jt({introProgressRef:o,scrollProgressRef:n,isMobile:i,prefersReducedMotion:t,webglSupported:a}){const r=p.useRef({x:0,y:0});return p.useEffect(()=>{if(t)return;const s=m=>{const c=m.clientX/window.innerWidth*2-1,y=-(m.clientY/window.innerHeight*2-1);r.current.x=c,r.current.y=y};return window.addEventListener("pointermove",s,{passive:!0}),()=>window.removeEventListener("pointermove",s)},[t]),!a||t?e.jsx(W,{}):e.jsx(yt,{fallback:e.jsx(W,{}),children:e.jsx("div",{className:"pointer-events-none absolute inset-0 h-full w-full","aria-hidden":"true",children:e.jsx(at,{dpr:i?[1,1.35]:[1,1.75],camera:{position:[0,.25,5.4],fov:i?52:42,near:.1,far:40},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},children:e.jsxs(p.Suspense,{fallback:null,children:[e.jsx(pt,{pointerRef:r,introProgressRef:o,isMobile:i}),e.jsx(xt,{pointerRef:r,introProgressRef:o,scrollProgressRef:n,isMobile:i})]})})})})}export{jt as default};
