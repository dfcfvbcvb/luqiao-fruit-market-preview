// Only versioned static public shells and fruit files. All live state stays in the page.
const tag='luqiao24', cacheName='luqiao-pages-'+tag
const base=new URL(self.registration.scope)
function shell(url) {
 if(url.origin!==base.origin||!url.pathname.startsWith(base.pathname)||![tag,'luqiao25','luqiao26'].includes(url.searchParams.get('v')))return
 const route=url.pathname.slice(base.pathname.length)
 if(!/^(consumer|merchant|platform)\/(index\.html)?$/.test(route))return
 return new URL(route.split('/')[0]+'/?v='+(route.startsWith('consumer/')?'luqiao26':tag),base).href
}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
function entry(url) {
 const page=shell(url)
 if(page)return page
 if(url.origin===base.origin&&!url.search&&url.pathname.startsWith(base.pathname)&&/^consumer\/art\/(fast24\/)?[\w.-]+\.(?:webp|jpg|png)$/.test(url.pathname.slice(base.pathname.length)))return url.href
}
async function put(key,response) {
 if(!response.ok||response.status!==200||response.redirected)return
 const mime=response.headers.get('content-type')||''
 if(key.endsWith('v='+tag)||key.endsWith('v=luqiao26')){
  if(!mime.includes('text/html')||!(await response.clone().text()).includes(key.endsWith('v=luqiao26')?'data-lq="v26"':'data-lq="v24"'))return
 }else if(!mime.startsWith('image/'))return
 const cache=await caches.open(cacheName)
 await cache.put(key,response)
}
async function seed(url){
 const key=entry(url)
 if(!key)return
 const cache=await caches.open(cacheName)
 if(await cache.match(key))return
 // Seed from the navigation already in the browser cache without another download.
 const cached=await fetch(url.href,{mode:'same-origin',cache:'only-if-cached',credentials:'same-origin'})
 return put(key,cached)
}
self.addEventListener('message',e=>{
 if(e.data?.action==='warm24'&&e.source?.url){
  const url=new URL(e.data.href)
  if(shell(url)&&shell(new URL(e.source.url))===shell(url)){
   const pictures=(e.data.images||[]).slice(0,12).map(s=>new URL(s)).filter(u=>entry(u)&&!shell(u))
   e.waitUntil(Promise.all([url,...pictures].map(u=>seed(u).catch(()=>{}))))
  }
 }
})
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||req.headers.has('Range'))return
 const url=new URL(req.url), key=entry(url)
 if(!key||(!shell(url)&&req.destination!=='image'))return
 const read=async()=>{
  const cache=await caches.open(cacheName)
  if(!['reload','no-cache','no-store'].includes(req.cache)){
   const saved=await cache.match(key)
   if(saved&&(!shell(url)||Date.now()-Date.parse(saved.headers.get('date'))<86400000)){
    // The same HTML is used for category, gift and product deep links.
    if(shell(url))return new Response(saved.body,{status:saved.status,headers:saved.headers})
    return saved
   }
  }
 }
 const cached=read().catch(()=>null)
 const network=cached.then(r=>r?null:fetch(req))
 e.respondWith(cached.then(r=>r||network))
 e.waitUntil(network.then(r=>r&&put(key,r.clone())).catch(()=>{}))
})
