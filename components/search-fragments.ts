// Orthographic data layers. Seed once so reversing the scroll retraces each fragment.
type Fragment = {
  x: number; z: number; level: number; size: number; height: number;
  light: number; drift: number; bit: string; accent: boolean; depth: number;
};
const anchors = [[-6, -1], [1, -6], [5, 4]];
const white = ['#44464a','#7c7e83','#b2b5ba','#e5e7e9','#fff'];
const accent = '#598dff';
const pitch = .065;
const gap = .52;

export function makeFragments() {
  let seed = 245;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  const layers: Fragment[][] = [];
  for (let level = -1; level <= 1; level++) {
    const layer: Fragment[] = [];
    for (let x = -14; x <= 14; x++) {
      for (let z = -14; z <= 14; z++) {
        const edge = Math.max(Math.abs(x), Math.abs(z));
        const outside = edge > 10;
        const anchor = anchors.some(([a,b]) => a === x && b === z);
        const density = outside ? .28 / (edge - 10) : edge === 10 ? .62 : .89;
        if (!anchor && random() > density) continue;
        const n = random();
        const cluster = Math.sin(x * .74 + level) + Math.cos(z * .86 - level) + Math.cos((x-z)*.45);
        const high = !outside && cluster > 1 && n > .22;
        const signal = !outside && !anchor && n > .985;
        const digit = outside && random() < .26;
        layer.push({
          x: x * pitch, z: z * pitch,
          level: level * gap + (outside ? (random() - .5) * .35 : 0),
          size: pitch * (anchor ? 1 : outside ? .15 + random() * .45 : .62 + random() * .28),
          height: anchor ? .09 : outside ? .012 : high ? .045 + n * .06 : .012 + n * .016,
          light: high || anchor ? 4 : Math.min(4, Math.floor(n*4) + (level === 1 ? 1 : 0)),
          drift: 1 + random()*3, bit: digit ? (n > .5 ? '1' : '0') : '',
          accent: signal || anchor, depth: 0
        });
      }
    }
    layers.push(layer);
  }
  return layers;
}

export function paintFragments(c: CanvasRenderingContext2D, layers: Fragment[][], r: number, progress: number, spread: number) {
  const angle = .68 + (progress - .52) * 2;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const tilt = .42;
  const fade = Math.min(1,spread*6);
  const focus = Math.max(0,1-spread*8);
  c.scale(r,r);
  c.font = 'bold 45px monospace';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const project = (x: number,z: number,y: number) => [(x*cos-z*sin), (x*sin+z*cos)*tilt-y];
  const line = (x: number,y: number,u: number,v: number) => {
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  };

  // All tiles share a camera and face normals. Draw the back rows first.
  const dx = cos * Math.sign(sin || 1), dy = Math.abs(sin) * tilt;
  const ex = -sin, ey = cos * tilt;
  const side = (x:number,y:number,u:number,v:number,height:number,color:string) => {
    c.fillStyle=color;
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineTo(u,v+height);c.lineTo(x,y+height);c.fill();
  };
  for (const [index, layer] of layers.entries()) {
    const level = (index-1)*gap;
    if (focus > 0) {
      c.globalAlpha = focus;
      c.lineWidth = 1/r;
      c.strokeStyle = '#ffffff30';
      for (let i=-10; i<=10; i+=2) {
        const [x,y] = project(i*pitch,-10*pitch,level);
        const [u,v] = project(-10*pitch,i*pitch,level);
        line(x,y,x+20*pitch*ex,y+20*pitch*ey);
        line(u,v,u+20*pitch*cos,v+20*pitch*sin*tilt);
      }
      if (index) {
        c.strokeStyle = accent;
        for (const [a,b] of anchors) {
          const [x,y] = project(a*pitch,b*pitch,level);
          line(x,y,x,y+gap);
        }
      }
    }
    for (const tile of layer) tile.depth = tile.x*sin+tile.z*cos;
    layer.sort((a,b) => a.depth-b.depth);
    for (const t of layer) {
      const d = 1+spread*t.drift;
      const x = (t.x*cos-t.z*sin)*d, y = (t.depth*tilt-t.level)*d - t.height;
      if (Math.abs(x)>1.36 || Math.abs(y)>1.36) continue;
      c.globalAlpha = (.84+index*.08) * (1 - fade*.4);
      if (t.bit) {
        c.save();c.scale(.001,.001);c.fillStyle = white[t.light];c.fillText(t.bit,x*1000,y*1000);c.restore();
        continue;
      }
      const s=t.size*.5, a=dx*s, b=dy*s, u=ex*s, v=ey*s;
      const frontX=x+a+u, frontY=y+b+v;
      const leftX=x-a+u, leftY=y-b+v, rightX=x+a-u, rightY=y+b-v;
      if (t.height*r>1.5) {
        side(leftX,leftY,frontX,frontY,t.height,t.accent?'#3359e8':'#585a60');
        side(frontX,frontY,rightX,rightY,t.height,t.accent?'#173094':'#2b2c30');
      }
      c.fillStyle = t.accent ? accent : white[t.light];
      c.beginPath();c.moveTo(x-a-u,y-b-v);c.lineTo(leftX,leftY);
      c.lineTo(frontX,frontY);c.lineTo(rightX,rightY);c.fill();
    }
  }

  // Retain the two arcing routes and three concentric markers on the upper layer.
  if (!focus) return;
  const points = anchors.map(([x,z]) => project(x*pitch,z*pitch,gap+.09));
  const [x,y] = points[0];
  c.globalAlpha=focus;c.strokeStyle=c.fillStyle=accent;c.lineWidth=2/r;
  for (const [u,v] of points.slice(1)) {
    c.beginPath();c.moveTo(x,y);
    c.quadraticCurveTo((x+u)*.5+.14,(y+v)*.5-.49,u,v);
    c.strokeStyle='#09194288';c.lineWidth=4/r;c.stroke();
    c.strokeStyle=accent;c.lineWidth=2/r;c.stroke();
  }
  for (const [u,v] of points) {
    c.globalAlpha=focus*.25;c.beginPath();c.arc(u,v,Math.max(9/r,.062),0,Math.PI*2);c.fill();
    c.globalAlpha=focus;c.beginPath();c.arc(u,v,Math.max(4/r,.026),0,Math.PI*2);c.fill();
    c.strokeStyle='#fff9';c.lineWidth=1/r;c.stroke();
  }
}
