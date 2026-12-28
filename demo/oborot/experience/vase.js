(()=>{
 const canvas=$('canvas')
 const knobs=all('.ranges input'),swatches=all('.colors [aria-pressed]')
 const palette=[
  ['#ad5835',t('Терракота','Kiremit','Terracotta'),[181,82,42],.42],
  ['#e7d6b7',t('Слоновая кость','Fildişi','Ivory'),[220,199,166],.5],
  ['#729588',t('Селадон','Seladon','Celadon'),[111,154,139],.78],
  ['#25456d',t('Кобальт','Kobalt','Cobalt'),[45,77,122],1]
 ]
 const bench=new Image()
 bench.src='bench.webp'
 const mix=(a,b,u)=>a+(b-a)*u
 const clamp=x=>Math.max(0,Math.min(x,1))
 const smooth=x=>x*x*(3-2*x)
 const floorY=834, tilt=.148
 let glaze=1,frame,settle,texture

 // A single continuous cross-section, revolved around its axis. The path
 // travels up the outer wall, over the rolled lip and down into the vessel.
 function profile(H,B,R,F){
  let x=F-5,y=0
  const path=[]
  function cubic(n,ax,ay,bx,by,cx,cy,inner=false){
   for(let j=0;j<n;j++){
    const u=j/n,v=1-u
    const px=x*v**3+3*ax*v*v*u+3*bx*v*u*u+cx*u**3
    const py=y*v**3+3*ay*v*v*u+3*by*v*u*u+cy*u**3
    const dx=(ax-x)*v*v+2*(bx-ax)*v*u+(cx-bx)*u*u
    const dy=(ay-y)*v*v+2*(by-ay)*v*u+(cy-by)*u*u
    const length=Math.hypot(dx,dy)
    const irregularity=.54*Math.sin(py*.044)+.28*Math.sin(py*.108+1)+.16*Math.sin(py*.23)
    path.push({r:px+irregularity,h:py,nr:dy/length,ny:-dx/length,inner})
   }
   x=cx;y=cy
  }
  const belly=H*.456, throat=H*.851, lip=H-6
  const N=R*.938
  cubic(6,F-2,0,F,2,F,5)
  cubic(5,F,10,F-2,14,F+3,17)
  cubic(60,F+(.74*B-F)*.71,17+(.74*B-F)*.426,B,H*.223,B,belly)
  cubic(64,B,H*.744,N,H*.695,N,throat)
  cubic(28,N,H*.923,R,H*.96,R,lip)
  cubic(10,R,lip+4,R-2,H,R-6,H)
  cubic(10,R-10,H,R-12,lip+4,R-12,lip,true)
  cubic(16,R-12,H*.96,N-12,H*.923,N-12,throat,true)
  cubic(48,N-12,H*.695,B-14,H*.744,B-14,belly,true)
  cubic(38,B-14,H*.22,F,28,1,28,true)
  return path
 }

 // Repeatable iron flecks, mottling and fine pits in the fired stoneware.
 function clayTexture(){
  let seed=3819
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const field=new Float32Array(512*512),grit=new Float32Array(512*512)
  for(const size of [64,32,16,8,4,2]){
   const w=512/size,strength=size===64?.047:.031
   const cells=Float32Array.from({length:(w+1)**2},()=>rand()-.5)
   for(let y=0;y<512;y++){
    const cy=Math.floor(y/size),v=smooth(y/size-cy)
    for(let x=0;x<512;x++){
     const cx=Math.floor(x/size),u=smooth(x/size-cx),a=cy*(w+1)+cx
     const b=(cy+1)*(w+1)+cx
     const sample=k=>cells[k%(w+1)===w?k-w:k]
     field[y*512+x]+=strength*mix(mix(cells[a],sample(a+1),u),mix(cells[b],sample(b+1),u),v)
    }
   }
  }
  for(let i=0;i<field.length;i++)grit[i]=(rand()+rand()-1)*.11
  for(let i=0;i<1550;i++){
   const x=Math.floor(rand()*512),y=Math.floor(rand()*512),r=.56+2.35*rand()**7
   const pigment=.14+.74*rand()
   for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
    const a=clamp(r-Math.hypot(j,k)+.09)
    grit[((y+j)&511)*512+((x+k)&511)]-=pigment*a
   }
  }
  return {field,grit}
 }

 // At each screen column, intersect the near and far halves of each ring.
 // Interpolate projected depth and normals with a depth buffer for the opening.
 function vessel(size,H,B,R,F){
  const scale=size/1000, path=profile(H,B,R,F)
  const buffer=new ImageData(size,size),data=buffer.data
  const depth=new Float32Array(size*size)
  const {field,grit}=texture
  const [,,color,gloss]=palette[glaze]
  const extent=Math.max(B,R)+4
  for(let col=Math.floor((500-extent)*scale);col<Math.ceil((500+extent)*scale);col++){
   const X=(col+.5)/scale-500
   for(const side of [-1,1]){
    let prev=null
    for(let j=0;j<path.length;j++){
     const p=path[j],next=path[j+1]
     if(p.r<Math.abs(X)&&(!next||next.r<Math.abs(X))&&!prev)continue
     const a=Math.max(-1,Math.min(1,X/p.r)),z=side*Math.sqrt(Math.max(0,p.r*p.r-X*X))
     // Clip a strip at the silhouette, rather than snapping it to the next ring.
     let h0=p.h
     if(p.r<Math.abs(X)){
      const neighbor=prev?path[j-1]:next
      if(neighbor.r>p.r)h0=mix(p.h,neighbor.h,clamp((Math.abs(X)-p.r)/(neighbor.r-p.r)))
     }
     const Y=(floorY-h0+tilt*z)*scale
     const nx=p.nr*a,nz=p.nr*z/p.r
     if(prev&&(p.r>=Math.abs(X)||prev.r>=Math.abs(X))){
      const start=Math.ceil(Math.min(Y,prev.y)-.5),end=Math.ceil(Math.max(Y,prev.y)-.5)
      for(let row=start;row<end;row++){
       const t=(row+.5-prev.y)/(Y-prev.y)
       const Z=mix(prev.z,z,t),index=row*size+col
       if(Z+500<=depth[index])continue
       const h=mix(prev.h,h0,t)
       const normalX=mix(prev.x,nx,t),normalY=mix(prev.n,p.ny,t),normalZ=mix(prev.b,nz,t)
       if(normalZ+tilt*normalY<-.035)continue
       depth[index]=Z+500
       const u=(X*1.39+1000)|0, v=(h*1.36)|0
       const key=(u&511)+512*(v&511)
       const speck=grit[key],cloud=field[key],fired=field[(key+23579)&262143]
       const wheel=h+.9*Math.sin(X*.013+h*.024)+.5*Math.sin(X*.046+h*.01)
       const marks=.014*Math.sin(wheel*.29)+.009*Math.sin(wheel*.68)+.006*Math.sin(wheel*1.11)
       const x=normalX+fired*.43+speck*.13
       const y=normalY+marks+cloud*.47+speck*.16
       const inner=p.inner
       const incidence=-.839*x+.505*y+.21*normalZ
       const sunlight=clamp((incidence+Math.sqrt(incidence*incidence+.048))*.5)
       const overhead=.13*(y+.75)
       const bounce=.21*Math.max(-y,0)*clamp(h/85)
       const ao=inner ? .18+.66*Math.exp(-Math.max(0,H-h)/(R*.24)) : .69+.31*clamp(h/60)
       const contact=clamp(h/12)*.67+.33
       const diffuse=(.275+overhead+bounce+.77*sunlight)*ao*contact
       const rim=clamp((h-H+9)/8)
       const foot=clamp((20+3*cloud+2*Math.sin(X*.04)+speck*10-h)/2)
       const gritFactor=1+cloud+marks*.63+speck*(glaze===1?.79:.65)+fired*.4
       const shade=diffuse*gritFactor
       // Broad window reflection in the satin glaze and a warmer edge light.
       const sx=x+.585,sy=y-.39
       const lobe=1/(1+29*sx*sx+19*sy*sy)
       const windowLight=clamp((.155-Math.abs(sx)) * 14)*clamp((.225-Math.abs(sy))*12)
       const glint=windowLight*(1-.41*clamp(1.25-Math.abs(sx-.018)*44))
       const fresnel=Math.max(0,1-Math.abs(normalZ+tilt*y))
       const spec=(lobe*lobe*67+glint*65+fresnel**3*(18+43*sunlight))*gloss*(1-foot)*ao*gritFactor
       const warmth=sunlight*.072+bounce*.38
       const raw=clamp(foot+.19*rim+.52*Math.max(0,-speck))
       const k=index*4
       data[k]=mix(color[0],176,raw)*shade*(1+warmth)+spec+6
       data[k+1]=mix(color[1],108,raw)*shade+spec*.92+2
       data[k+2]=mix(color[2],63,raw)*shade*(.95-warmth)+spec*.79+1
       data[k+3]=255
      }
     }
     if(!prev)prev={}
     prev.r=p.r;prev.y=Y;prev.z=z;prev.h=h0
     prev.x=nx;prev.n=p.ny;prev.b=nz
     if(p.r<Math.abs(X)&&(!next||next.r<Math.abs(X)))prev=null
    }
   }
  }
  return buffer
 }
 const layer=document.createElement('canvas'),paint=layer.getContext('2d')
 function render(size,target=canvas){
  texture??=clayTexture()
  const [neck,body,h]=knobs.map(k=>+k.value)
  const H=7.02*h+15,B=3.33*body,R=mix(40,Math.min(B*.96,214),(neck-14)/72),F=B*.51
  const ctx=target.getContext('2d')
  const ratio=target===canvas?canvas.clientWidth/canvas.clientHeight:1
  const w=Math.max(1000,ratio*1000),d=Math.max(1000,750/ratio)
  target.width=Math.round(size*w/1000);target.height=Math.round(size*d/1000)
  layer.width=layer.height=size
  ctx.scale(size/1000,size/1000)
  if(bench.naturalWidth)ctx.drawImage(bench,0,0,w,d)
  else {ctx.fillStyle='#bd9674';ctx.fillRect(0,0,w,d)}
  ctx.translate((w-1000)/2,(d-1000)*floorY/1000)
  function shadow(cx,cy,w,d,opacity,angle=0){
   ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);ctx.scale(w,d)
   const g=ctx.createRadialGradient(0,0,0,0,0,1)
   g.addColorStop(0,'rgba(22,9,3,'+opacity+')')
   g.addColorStop(.63,'rgba(22,9,3,'+opacity*.64+')')
   g.addColorStop(1,'rgba(22,9,3,0)')
   ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
  }
  shadow(500+H*.58,floorY-31,H*.92,B*.34,.63,-.079)
  shadow(545,floorY,B*1.52,B*.31,.58)
  shadow(503,floorY+3,F*1.31,F*.209,.98)
  shadow(500,floorY+2,F*1.1,F*.17,1)
  paint.putImageData(vessel(size,H,B,R,F),0,0)
  ctx.filter='blur(.66px)';ctx.drawImage(layer,0,0,1000,1000);ctx.filter='none'
  canvas.ariaLabel=copy.form+' · '+palette[glaze][1]
  canvas.classList.add('rendered')
 }
 function refresh(preview=false){
  clearTimeout(settle);cancelAnimationFrame(frame)
  frame=requestAnimationFrame(()=>{
   render(preview?480:1400)
   if(preview)settle=setTimeout(()=>refresh(),140)
  })
 }
 function choose(index){
  glaze=index
  swatches.forEach((s,k)=>s.setAttribute('aria-pressed',k===index))
  refresh()
 }
 knobs.forEach(knob=>knob.oninput=()=>refresh(true))
 swatches.forEach((s,k)=>{
  s.title=s.ariaLabel=palette[k][1];s.style.background=palette[k][0]
  s.onclick=()=>choose(k)
 })
 $('#reset').onclick=()=>{knobs.forEach(knob=>knob.value=knob.defaultValue);choose(1)}
 $('#save').onclick=()=>{
  const portrait=document.createElement('canvas')
  render(1400,portrait)
  const sheet=document.createElement('canvas')
  sheet.width=1400;sheet.height=1550
  const c=sheet.getContext('2d')
  c.fillStyle='#f6efe3';c.fillRect(0,0,1400,1550);c.drawImage(portrait,0,0)
  c.fillStyle='#392215';c.font='500 65px Clay,serif';c.fillText(copy.brand,58,1496)
  c.textAlign='right';c.font='28px Text,sans-serif';c.fillText(palette[glaze][1]+'   /   '+knobs.map(k=>copy[k.id]+' '+k.value).join('   '),1342,1485,965)
  sheet.toBlob(blob=>{
   const link=document.createElement('a')
   link.download='Oborot.png';link.href=URL.createObjectURL(blob);link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  })
 }
 const observer=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){
   if(!bench.complete)bench.onload=()=>refresh()
   new ResizeObserver(()=>refresh()).observe(canvas.parentElement)
   observer.disconnect()
  }
 },{rootMargin:'500px'})
 observer.observe(canvas)
})()
