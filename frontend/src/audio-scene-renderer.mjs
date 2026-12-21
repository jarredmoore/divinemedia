// Original native WebGL interpretation of the MIT reference demos; credits in /licenses/audio-scenes.txt.
// One quad + one 128-byte spectrum texture. No scene graph or animation dependency.
const vertex=`attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}`;
const fragment=`precision mediump float;
uniform vec2 resolution,pointer;
uniform float time,mode,energy,intensity,progress,reactive;
uniform sampler2D spectrum;
const float PI=3.14159265;
const float TAU=6.2831853;
void main(){
 vec2 p=(2.*gl_FragCoord.xy-resolution)/min(resolution.x,resolution.y);
 p-=pointer*.05;
 float r=length(p),a=atan(p.y,p.x),t=time*.7;
 vec3 blue=vec3(.24,.70,1.),pink=vec3(.82,.29,.72),c=vec3(0.);
 float angle=fract(.25-a/TAU);
 if(mode<.5){
  float radius=.57;
  if(r<radius){
   vec3 n=vec3(p,sqrt(max(0.,radius*radius-r*r)))/radius;
   float yaw=t*.18;
   n.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*n.xz;
   float longitude=atan(n.z,n.x),latitude=asin(clamp(n.y,-1.,1.));
   float wire=1.-smoothstep(.015,.075,abs(sin(longitude*10.)));
   wire+=1.-smoothstep(.015,.07,abs(sin(latitude*10.)));
   c+=blue*(.018+wire*.26)*(.45+.55*n.z);
  }
  c+=blue*exp(-abs(r-radius)*70.)*.45;
  float bin=(floor(angle*72.)+.5)/72.;
  float level=texture2D(spectrum,vec2(bin*.75,.5)).r;
  float idle=.018+.012*sin(a*4.+t);
  float length=mix(idle,.015+level*.16,reactive)*intensity;
  float spoke=1.-smoothstep(.13,.35,abs(fract(angle*72.)-.5));
  float bars=step(.70,r)*(1.-smoothstep(.70+length,.71+length,r))*spoke;
  c+=mix(blue,pink,angle)*bars*.85;
  c+=pink*exp(-abs(r-.63)*90.)*.14;
 }else if(mode<1.5){
  float bend=(sin(a*5.+sin(a*3.-t*.4)+t*.5)*.012+sin(a*9.-t*.6)*.006)*(1.+energy*3.)*intensity;
  float edge=.59+bend;
  vec3 hue=mix(blue,pink,.5+.5*sin(a+t*.13));
  float crest=exp(-abs(r-edge)*85.);
  float bloom=exp(-abs(r-edge)*13.);
  c+=hue*(crest*.8+bloom*.44);
  c+=vec3(.65,.86,1.)*crest*.32*(.5+.5*sin(a*2.+t*.3));
  float water=1.-smoothstep(.01,.10,abs(sin(r*28.-t*1.4+sin(a*4.+t)*.5)));
  c+=hue*water*.12*(1.-smoothstep(.65,.8,r));
  c+=blue*.018*(1.-smoothstep(.4,.58,r));
 }else{
  float horizon=.18+sin(p.x*3.+t*.3)*energy*.04*intensity;
  if(p.y<horizon){
   float distance=max(.12,horizon-p.y),z=1.5/distance;
   vec2 grid=vec2(p.x*z,z+t*.8);
   vec2 lines=abs(fract(grid*.65)-.5);
   float wire=1.-smoothstep(.012,.055,min(lines.x,lines.y));
   float fade=clamp(distance*.85,0.,.65);
   c+=mix(blue,pink,.5+.5*sin(z*.18))*wire*fade;
  }
  c+=pink*exp(-abs(p.y-horizon)*26.)*.18;
  c+=blue*exp(-abs(r-.57)*60.)*.12;
 }
 float rim=exp(-abs(r-.88)*170.);
 c+=blue*rim*.10;
 c+=blue*rim*step(angle,progress)*.6*step(.001,progress);
 c=clamp(c,0.,1.);
 float alpha=clamp(max(c.r,max(c.g,c.b))*1.2,0.,.94);
 gl_FragColor=vec4(clamp(c/max(alpha,.001),0.,1.),alpha);
}`;
export function createAudioScene(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:false,powerPreference:'low-power'});
 if(!gl)throw Error('WebGL unavailable');
 const shaders=[],buffers=[],textures=[];let program;
 const dispose=()=>{for(const b of buffers)gl.deleteBuffer(b);for(const t of textures)gl.deleteTexture(t);for(const s of shaders)gl.deleteShader(s);if(program)gl.deleteProgram(program)};
 try{
  const compile=(type,source)=>{const s=gl.createShader(type);shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Scene shader unavailable');return s};
  program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Scene program unavailable');gl.useProgram(program);
  const buffer=gl.createBuffer();buffers.push(buffer);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const position=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();textures.push(texture);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,128,1,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,new Uint8Array(128));
  const names=['resolution','pointer','time','mode','energy','intensity','progress','reactive','spectrum'],u=Object.fromEntries(names.map(n=>[n,gl.getUniformLocation(program,n)]));gl.uniform1i(u.spectrum,0);
  return {resize(width,height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height)},draw({time=0,mode='signal',energy=0,intensity=1,progress=0,values,pointer=[0,0],reactive=false}){if(gl.isContextLost())return;gl.useProgram(program);gl.uniform2f(u.resolution,canvas.width,canvas.height);gl.uniform2f(u.pointer,...pointer);gl.uniform1f(u.time,time);gl.uniform1f(u.mode,mode==='ripple'?1:mode==='grid'?2:0);gl.uniform1f(u.energy,energy);gl.uniform1f(u.intensity,intensity);gl.uniform1f(u.progress,progress);gl.uniform1f(u.reactive,reactive?1:0);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,128,1,gl.LUMINANCE,gl.UNSIGNED_BYTE,values);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)},dispose};
 }catch(e){dispose();throw e}
}
