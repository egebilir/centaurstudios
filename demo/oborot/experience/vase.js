(()=>{
 const canvas=$('canvas'), ctx=canvas.getContext('2d')
 const knobs=all('.ranges input'),swatches=all('.colors [aria-pressed]')
 const palette=[
  ['#bd653c',t('Терракота','Kiremit','Terracotta')],
  ['#ede0c7',t('Слоновая кость','Fildişi','Ivory')],
  ['#547b74',t('Селадон','Seladon','Celadon')],
  ['#39557c',t('Кобальт','Kobalt','Cobalt')]
 ]
 const surface=document.createElement('canvas')
 surface.width=1040;surface.height=1000
 const brush=surface.getContext('2d')
 const pixels=brush.createImageData(1040,1000), data=pixels.data
 const noise=Float32Array.from({length:1040*1000},()=>Math.random())
 const mix=(a,b,u)=>a+(b-a)*u
 const ease=u=>u*u*(3-2*u)
 let glaze=0,frame
 function draw(){
  frame=null
  const [neck,body,h]=knobs.map(k=>+k.value)
  const rgb=palette[glaze][0].slice(1).match(/../g).map(x=>parseInt(x,16))
  const shade=k=>'rgb('+rgb.map(c=>Math.round(c*k)).join(',')+')'
  const H=h*7,top=857-H,R=neck*3.1,B=body*3.63,F=B*.52
  function radius(u){
   let r
   if(u<.13)r=R*(1-.09*ease(u/.13))
   else if(u<.56)r=mix(R*.91,B,ease((u-.13)/.43))
   else if(u<.955)r=mix(B,F,ease((u-.56)/.395))
   else r=F+2*ease((u-.955)/.045)
   return r+1.1*Math.sin(u*H/14)+.46*Math.sin(u*H/3)
  }
  ctx.clearRect(0,0,1040,1000)
  function oval(x,y,rx,ry,fill){
   ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()
  }
  ctx.save()
  ctx.filter='blur(27px)'
  oval(612,866,F*1.83,F*.32,'#381e1270')
  ctx.filter='blur(6px)'
  oval(530,860,F*1.03,F*.21,'#361608cb')
  ctx.restore()
  // Project rings of clay toward the viewer, shading each point by its surface normal.
  data.fill(0)
  const end=new Int32Array(1040)
  for(let j=H;j>=0;j--){
   const u=j/H,r=radius(u),slope=(radius(Math.min(1,u+.002))-radius(Math.max(0,u-.002)))/(.004*H)
   const normal=1/Math.sqrt(1+slope*slope)
   const rings=Math.sin(j*.72)*.014+Math.sin(j*.19)*.018+Math.cos(j*2.7)*.008
   for(let x=Math.ceil(-r);x<=r;x++){
    const a=x/r,z=Math.sqrt(1-a*a)
    const col=x+520,y=Math.round(top+j+.18*r*z)
    const light=Math.max(0,(-.76*a+.44*z+.48*slope)*normal)
    const spec=Math.max(0,(-.50*a+.81*z+.304*slope)*normal)
    const bounce=Math.pow(Math.max(0,a),8)*.28
    const l=(.42+.69*light+bounce+rings+.055*Math.sin(a*4+4))*(.76+.24*Math.min(1,(1-u)*14))
    const shine=65*Math.pow(spec,32)+21*(1-z)
    const limit=Math.max(y+1,end[col])
    for(let py=y;py<limit;py++){
     const n=py*1040+col,grain=noise[n]
     const extra=shine+(grain-.5)*16-(grain<.006?58:0)
     data[4*n]=rgb[0]*l+extra;data[4*n+1]=rgb[1]*l+extra;data[4*n+2]=rgb[2]*l+extra;data[4*n+3]=255
    }
    if(!end[col] || y<end[col])end[col]=y
   }
  }
  brush.putImageData(pixels,0,0);ctx.save();ctx.filter='blur(0.65px)';ctx.drawImage(surface,0,0);ctx.restore()
  const rim=ctx.createLinearGradient(520-R,top,520+R,top)
  rim.addColorStop(0,shade(1));rim.addColorStop(.24,shade(1.33));rim.addColorStop(1,shade(.69))
  oval(520,top,R,.18*R+3,rim)
  const hole=ctx.createLinearGradient(520,top-R*.18,520,top+R*.18)
  hole.addColorStop(0,shade(.54));hole.addColorStop(1,shade(.15))
  oval(520,top,R-13,.18*(R-13),hole)
  canvas.ariaLabel=copy.form+' · '+palette[glaze][1]
 }
 function refresh(){if(!frame)frame=requestAnimationFrame(draw)}
 function choose(index){
  glaze=index
  swatches.forEach((s,k)=>s.setAttribute('aria-pressed',k===index))
  refresh()
 }
 knobs.forEach(knob=>knob.oninput=refresh)
 swatches.forEach((s,k)=>{
  s.title=s.ariaLabel=palette[k][1];s.style.background=palette[k][0]
  s.onclick=()=>choose(k)
 })
 $('#reset').onclick=()=>{knobs.forEach(knob=>knob.value=knob.defaultValue);choose(0)}
 $('#save').onclick=()=>{
  const sheet=document.createElement('canvas')
  sheet.width=1040;sheet.height=1120
  const c=sheet.getContext('2d')
  c.fillStyle='#efe3d2';c.fillRect(0,0,1040,1120);c.drawImage(canvas,0,0)
  c.fillStyle='#392215';c.font='500 52px Clay,serif';c.fillText(copy.brand,62,1040)
  c.textAlign='right';c.font='26px Text,sans-serif';c.fillText(palette[glaze][1]+'   /   '+knobs.map(k=>copy[k.id]+' '+k.value).join('   '),980,1038,720)
  const link=document.createElement('a')
  link.download='Oborot.png';link.href=sheet.toDataURL();link.click()
 }
 const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){refresh();observer.disconnect()}},{rootMargin:'500px'})
 observer.observe(canvas)
})()
