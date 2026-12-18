import { spawn, execFileSync } from 'node:child_process'
import { mkdtemp, readFile, writeFile, rm, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const browser = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const dir = await mkdtemp(resolve(tmpdir(), 'acmu-render-'))
const chrome = spawn(browser, ['--headless','--no-sandbox','--allow-file-access-from-files','--disable-gpu','--no-first-run',
  '--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'], {stdio:'ignore'})
const sleep = ms => new Promise(r => setTimeout(r, ms))
const out = resolve('public/images/projects/acmu/concepts')
await mkdir(out, {recursive:true})
try {
  let port
  for (let i=0;i<100;i++) {
    try { port = Number((await readFile(resolve(dir,'DevToolsActivePort'),'utf8')).split('\n')[0]); break }
    catch { await sleep(100) }
  }
  if (!port) throw Error('Chrome debugging port unavailable')
  const targets = await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl)
  await new Promise((r,j) => { ws.onopen=r; ws.onerror=j })
  let seq = 0
  const pending = new Map()
  ws.onmessage = e => {
    const m = JSON.parse(e.data)
    if (m.id) { const p=pending.get(m.id); pending.delete(m.id); m.error ? p.reject(m.error) : p.resolve(m.result) }
  }
  const send = (method, params={}) => new Promise((resolve,reject) => {
    const id=++seq; pending.set(id,{resolve,reject}); ws.send(JSON.stringify({id,method,params}))
  })
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', {width:1440,height:800,deviceScaleFactor:1,mobile:false})
  for (const screen of ['governance','jobs','discussion','mental-health','games','landing','members','gallery','contact']) {
    const url = pathToFileURL(resolve('design/acmu/index.html')).href+'?screen='+screen
    await send('Page.navigate', {url})
    for (let i=0;i<100;i++) {
      const result = await send('Runtime.evaluate', {expression:"document.readyState === 'complete' && !!document.querySelector('h1') && [...document.images].every(i=>i.complete && i.naturalWidth > 0)",returnByValue:true})
      if (result.result.value) break
      await sleep(50)
      if (i===99) throw Error('Screen did not load: '+screen)
    }
    await send('Runtime.evaluate', {expression:'document.fonts.ready.then(() => true)', awaitPromise:true, returnByValue:true})
    await sleep(100)
    const shot = await send('Page.captureScreenshot', {format:'png'})
    const temp = resolve(dir,screen+'.png')
    await writeFile(temp, Buffer.from(shot.data,'base64'))
    execFileSync('/usr/bin/sips',['-s','format','jpeg','-s','formatOptions','90',temp,'--out',resolve(out,screen+'.jpg')],{stdio:'ignore'})
    console.log('Rendered',screen)
  }
  ws.close()
} finally {
  chrome.kill()
  await sleep(300)
  await rm(dir,{recursive:true,force:true}).catch(()=>{})
}
