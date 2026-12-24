// Render a looping, silent light pass with perspective-projected particles.
// Rebuild from the project root with Node and FFmpeg.
import { spawn } from 'node:child_process'
import { once } from 'node:events'

const width=960, height=458, frames=288
const proc=spawn('ffmpeg',[
  '-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',width+'x'+height,
  '-r','24','-i','pipe:0','-an','-c:v','libx264','-threads','4','-crf','17',
  '-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','src/atmosphere.mp4'
],{stdio:['pipe','inherit','inherit']})
const finished=once(proc,'exit')
let seed=83626
const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
const dust=Array.from({length:720},()=>({
  x:random(), y:random(), z:0.5+random()*3, phase:6.28*random(),
  intensity:0.25+random()**3, drift:random()*0.08, up:random()*0.09
}))
const beams=[
  // source X, slope, sweep, beam width, density, RGB
  [.965,-.885,.13,.079,92,[1,.61,.24]],
  [.89,-.625,.18,.027,69,[1,.68,.38]],
  [.82,-.85,.09,.14,51,[1,.47,.15]],
  [.55,-.8,.22,.052,64,[.32,.58,1]],
  [.72,-.55,.15,.038,51,[.32,.63,1]]
]
const rgb=Buffer.alloc(width*height*3)
const layer=new Float32Array(rgb.length)
for(let frame=0;frame<frames;frame++){
  layer.fill(0)
  const t=2*Math.PI*frame/frames
  beams.forEach(([x,slope,sweep,radius,density,color],index)=>{
    const angle=slope+sweep*Math.sin(t+index*2)
    const bright=density*(.8+.2*Math.cos(2*t+index))
    for(let j=0;j<height;j++){
      const y=j/height
      const cx=(x+angle*y)*width
      const sigma=(.016+radius*y)*width
      const intensity=bright*Math.exp(-y*3.5)*Math.min(1,y*13)
      for(let i=Math.max(0,Math.floor(cx-3*sigma));i<Math.min(width,cx+3*sigma);i++){
        const v=intensity*Math.exp(-.5*((i-cx)/sigma)**2)
        const n=3*(j*width+i)
        layer[n]+=v*color[0]
        layer[n+1]+=v*color[1]
        layer[n+2]+=v*color[2]
      }
    }
  })
  for(const d of dust){
    const z=d.z+.08*Math.sin(t+d.phase)
    const x=width*(d.x+(d.drift*Math.sin(t+d.phase)+.009*Math.cos(2*t+d.phase))/z)
    const y=height*(d.y+(d.up*Math.cos(t+d.phase)+.025*Math.sin(2*t+d.phase))/z)
    const sigma=.42+.95*Math.abs(1/z-.52)**2
    const strength=200*d.intensity*(.55+.45*Math.sin(2*t+d.phase))*
      Math.exp(-(((x/width-.68)/.32)**2)-((y/height-.38)/.42)**2)/(1+sigma*sigma)
    const r=Math.ceil(3*sigma)
    for(let j=Math.max(0,Math.floor(y)-r);j<=Math.min(height-1,Math.ceil(y)+r);j++){
      for(let i=Math.max(0,Math.floor(x)-r);i<=Math.min(width-1,Math.ceil(x)+r);i++){
        const n=3*(j*width+i)
        const v=strength*Math.exp(-.5*((i-x)**2+(j-y)**2)/(sigma*sigma))
        layer[n]+=v; layer[n+1]+=.78*v; layer[n+2]+=.48*v
      }
    }
  }
  for(let i=0;i<layer.length;i++)rgb[i]=Math.min(255,layer[i]+.5)
  if(!proc.stdin.write(Buffer.from(rgb)))await once(proc.stdin,'drain')
}
proc.stdin.end()
const [status]=await finished
if(status)throw new Error('Stage render failed')
