// Rebuild the static interface studies as scalable diagrams.
// Borough outlines and sample coordinates come from the portfolio's NYC data.
import { writeFile } from 'node:fs/promises'
import { BOROUGH_PATHS } from '../src/data/nycBoroughPaths.js'
import { SEATING_SAMPLE } from '../src/data/touringNewYorkSample.js'

const out = new URL('../public/images/projects/touring-nyc/', import.meta.url)
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const text = (x, y, s, size = 22, fill = '#29342e', weight = 400) =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}">${esc(s)}</text>`
const rect = (x,y,w,h,fill,stroke='none',r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`
const line = (x,y,w,color='#b6c8bc') => `<path d="M${x} ${y}h${w}" stroke="${color}"/>`
const forest='#285d50', deep='#24574b', pale='#eff4ee', ink='#29342e', rust='#d4784c'
function map(x,y,w,h,id) {
  const scale=Math.min(w/540,h/500)*.95
  const tx=x+(w-540*scale)/2, ty=y+(h-500*scale)/2
  const paths=BOROUGH_PATHS.map(b=>`<path d="${b.path}" fill="#dbe6d9" stroke="#91ad9b" stroke-width=".75" fill-rule="evenodd"/>`).join('')
  const dots=SEATING_SAMPLE.filter((_,i)=>i%2===0).map(p=>{
    const px=78+(p.lng+74.3)/.65*396, py=18+(41-p.lat)/.55*444
    return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.8" fill="${forest}" stroke="#fff" stroke-width="1.2"/>`
  }).join('')
  return `${rect(x,y,w,h,'#ccdedb')}<defs><pattern id="grid${id}" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#a8c3bc" stroke-width=".8"/></pattern></defs>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#grid${id})"/>
    <g transform="translate(${tx} ${ty}) scale(${scale})">${paths}${dots}
      <path d="M196 166L263 194" fill="none" stroke="${deep}" stroke-width="1.2"/>
      ${rect(133,151,67,22,'#f7faf5','none',2)}${text(138,166,'Manhattan',10,deep,700)}
    </g>
    ${rect(x+20,y+h-52,190,32,'#f7faf5','none',3)}${text(x+30,y+h-30,'Schematic map',15,deep,600)}`
}
function rail(x,y,w,h,dark=true) {
  const bg=dark?deep:pale, fg=dark?'#ffffff':ink, sub=dark?'#d0e1d6':'#52655a'
  let s=rect(x,y,w,h,bg)
  s+=text(x+28,y+46,'TNY   Touring New York',23,fg,700)+line(x+28,y+68,w-56,dark?'#628a7a':'#b6c8bc')
  s+=text(x+28,y+126,'A place to pause.',34,fg,700)
  s+=text(x+28,y+159,'Public seating guide',19,sub)
  s+=rect(x+28,y+190,w-56,48,'#fff','none',4)+text(x+42,y+220,'Search address or seating type',17,ink)
  s+=rect(x+28,y+256,(w-66)/2,38,'none',sub,3)+rect(x+38+(w-66)/2,y+256,(w-66)/2,38,'none',sub,3)
  s+=text(x+38,y+281,'Borough ▾',15,fg,600)+text(x+48+(w-66)/2,y+281,'Type ▾',15,fg,600)
  s+=text(x+28,y+340,'2,217',27,fg,700)+text(x+116,y+340,'places found',17,sub)
  const rows=[['207 Beach 73rd Street','Queens · Leaning bar'],['494 8th Avenue','Manhattan · Leaning bar'],['36-01 Bell Blvd','Queens · Backed 1.0'],['7901 Broadway','Queens · Backed 1.0']]
  rows.forEach(([a,b],i)=>{
    const yy=y+368+i*86
    s+=line(x+28,yy,w-56,dark?'#628a7a':'#b6c8bc')
    if(i===1)s+=rect(x+28,yy+9,4,60,rust)
    s+=text(x+42,yy+31,a,20,fg,700)+text(x+42,yy+57,b,16,sub)
  })
  return s
}
const art = (id,body) => `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img"><title>${esc(id)} interface study</title><g font-family="Arial, Helvetica, sans-serif">${body}</g></svg>\n`
const concepts={
  'borough-field-atlas': map(440,58,1160,842,'a')+rail(0,0,440,900)+rect(440,0,1160,58,'#f7faf5')+text(466,37,'New York City  /  All five boroughs',20,ink,700),
  'station-wayfinder': rect(0,0,1600,74,forest)+text(28,47,'TNY   Touring New York',24,'#fff',700)+text(1100,47,'Browse  /  Saved places',19,'#fff',600)+map(360,74,1240,826,'b')+rail(0,74,360,826,false)+rect(1180,710,380,112,'#fff', '#a9beb1',4)+rect(1180,710,380,4,rust)+text(1200,745,'Selected place',17,forest,700)+text(1200,780,'494 8th Avenue',24,ink,700),
  'airport-sign-bands': rect(0,0,1600,145,deep)+text(32,49,'TNY   Touring New York',24,'#fff',700)+text(32,105,'Find a place to pause',34,'#fff',700)+rect(0,145,1600,90,'#dce8db')+rect(32,165,690,48,'#fff','none',4)+text(50,196,'Search address, borough or seating type',19,ink)+text(790,196,'Borough ▾       Seating type ▾',20,deep,700)+map(480,235,1120,665,'c')+rect(0,235,480,665,pale)+text(30,284,'2,217 places found',24,deep,700)+[ '207 Beach 73rd Street','494 8th Avenue','36-01 Bell Blvd','7901 Broadway' ].map((a,i)=>line(30,310+i*95,420)+text(42,350+i*95,a,21,ink,700)+text(42,376+i*95,'View location  →',16,forest)).join(''),
  'category-standard': rect(0,0,1600,900,pale)+map(610,0,990,900,'d')+rect(0,0,610,900,'#ffffff')+text(32,45,'TNY   Touring New York',23,deep,700)+line(32,68,546)+text(32,128,'Find seating',38,ink,700)+text(32,165,'Browse by category',20,'#52655a')+rect(32,192,546,48,pale,'#b6c8bc',4)+text(48,223,'All categories ▾',19,ink)+rect(32,258,546,48,pale,'#b6c8bc',4)+text(48,289,'Search address',19,ink)+text(32,362,'2,217 places',23,deep,700)+['207 Beach 73rd Street','494 8th Avenue','36-01 Bell Blvd','7901 Broadway'].map((a,i)=>line(32,388+i*95,546)+text(42,425+i*95,a,21,ink,700)+text(42,451+i*95,'View location  →',16,forest)).join('')
}
for (const [id,body] of Object.entries(concepts)) await writeFile(new URL(id+'.svg',out),art(id,body))
