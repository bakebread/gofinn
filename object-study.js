'use strict';
(() => {
  const canvas=document.querySelector('canvas'), shot=document.querySelector('.object-stage img'), start=document.getElementById('enable-object'), controls=document.getElementById('object-controls'), angle=document.getElementById('object-angle'), status=document.getElementById('object-status');
  const rgb=(h)=>[parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255];
  const c={hot:rgb('ff682b'),dark:rgb('78250f'),body:rgb('d94a1d'),gold:rgb('ecb397'),ground:rgb('201429')};
  const v=[],n=[],color=[];
  const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  function triangle(a,b,d,t){const k=cross(sub(b,a),sub(d,a));const l=Math.hypot(...k)||1;for(const p of [a,b,d]){v.push(...p);n.push(...k.map(x=>x/l));color.push(...t)}}
  function spin(profile,t,shift=0,rz=1){
    const seg=80;const at=(j,i)=>{const f=i/seg*2*Math.PI;return[shift+profile[j][0]*Math.cos(f),profile[j][1],rz*profile[j][0]*Math.sin(f)]};
    for(let j=0;j<profile.length-1;j++)for(let i=0;i<seg;i++){const a=at(j,i),b=at(j+1,i),d=at(j,i+1),e=at(j+1,i+1);triangle(a,b,d,t);triangle(d,b,e,t)}
  }
  spin([[0,-.95],[.61,-.95],[.65,-.92],[.65,-.86],[.61,-.83],[0,-.83]],c.dark);
  spin([[0,-.83],[.53,-.83],[.56,-.80],[.55,-.76],[.51,-.74],[0,-.74]],c.hot);
  spin([[0,-.76],[.062,-.76],[.068,-.72],[.068,.53],[.056,.58],[0,.58]],c.body,-.25);
  spin([[0,.54],[.09,.54],[.104,.57],[.104,.66],[.09,.69],[0,.69]],c.gold,-.25);
  spin([[.73,.38],[.752,.40],[.741,.46],[.703,.50],[.54,.64],[.35,.81],[.21,.98],[.16,1.01],[0,1.01]],c.hot,.13,.88);
  spin([[0,.43],[.69,.43],[.72,.385],[.745,.394],[.752,.415]],c.gold,.13,.88);
  spin([[0,.39],[.21,.39],[.238,.42],[.23,.445],[0,.445]],rgb('fff0cc'),.13);
  triangle([-9,-.952,-9],[9,-.952,9],[9,-.952,-9],c.ground);triangle([-9,-.952,-9],[-9,-.952,9],[9,-.952,9],c.ground);
  let gl, draw;
  function setup(){
    const g=canvas.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:true});
    if(!g)return false;
    const make=(type,src)=>{const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error('shader');return s};
    const p=g.createProgram();
    g.attachShader(p,make(g.VERTEX_SHADER,'attribute vec3 a;attribute vec3 n;attribute vec3 co;uniform float t;varying vec3 no;varying vec3 col;varying vec3 pos;void main(){float s=sin(t),c=cos(t);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 q=R*a;no=R*n;col=co;pos=q;float y=q.y*.96+q.z*.28;float z=q.z*.96-q.y*.28;gl_Position=vec4(q.x*.59,y*.74,z*.24,1.); }'));
    g.attachShader(p,make(g.FRAGMENT_SHADER,'precision mediump float;varying vec3 no;varying vec3 col;varying vec3 pos;void main(){if(pos.y<-.951){float a=(1.-smoothstep(.1,2.5,length(pos.xz)))*.58;float sh=(1.-smoothstep(.13,.88,length((pos.xz-vec2(.10,-.19))*vec2(1.,1.25))))*.68;gl_FragColor=vec4(vec3(.26,.14,.23)*(1.-sh),a);return;}vec3 N=normalize(no);if(!gl_FrontFacing)N=-N;vec3 L=normalize(vec3(-.55,.8,-.65));float d=max(dot(N,L),0.);float spec=pow(max(dot(N,normalize(vec3(-.28,.65,-.9))),0.),19.)*.26;float r=max(dot(N,normalize(vec3(.9,.2,.6))),0.)*.24;gl_FragColor=vec4(col*(.54+.54*d)+vec3(1.,.68,.48)*(spec+r),1.); }'));
    g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error('link');
    g.useProgram(p);
    for(const [key,data] of [['a',v],['n',n],['co',color]]){const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(data),g.STATIC_DRAW);const f=g.getAttribLocation(p,key);g.enableVertexAttribArray(f);g.vertexAttribPointer(f,3,g.FLOAT,false,0,0)}
    const u=g.getUniformLocation(p,'t');g.enable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);
    draw=(a)=>{g.viewport(0,0,canvas.width,canvas.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform1f(u,a*Math.PI/180);g.drawArrays(g.TRIANGLES,0,v.length/3)};
    gl=g;return true;
  }
  start.addEventListener('click',()=>{
    if(gl)return;
    try{if(!setup())throw Error();draw(+angle.value);canvas.hidden=false;shot.hidden=true;start.hidden=true;controls.hidden=false;status.textContent='3D preview enabled. Use the range slider or arrow keys to turn the lamp.';angle.focus();}
    catch{status.textContent='3D isn’t available on this device. The still preview is available above.';}
  });
  angle.addEventListener('input',()=>{if(draw)draw(+angle.value)});
  document.getElementById('reset-object').addEventListener('click',()=>{angle.value='25';if(draw)draw(25);angle.focus()});
})();
