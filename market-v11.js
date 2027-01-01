// Local sample store. No network requests, credentials or contacts.
(function(){
'use strict'
const KEY='luqiao-sample-v11-1'
// The kind identifies a fruit. Each seller listing gets a permanent ID and its own two SKUs.
const streets19=['路桥街道','路北街道','路南街道','桐屿街道','螺洋街道','峰江街道','新桥镇','横街镇','蓬街镇','金清镇']
const stalls19=[
 ['s1','A01','阿明果行','蜜橘、苹果、草莓',6,12,'16:00',[0,1,2]],
 ['s2','A02','海岛鲜果','文旦、鲜橙、牛油果',8,15,'16:30',[0,1,3]],
 ['s3','C01','四季果坊','蓝莓、鲜切水果',10,18,'15:00',[0,2,4]],
 ['s4','A03','小林柑橘行','蜜橘、葡萄柚、鲜橙',5,13,'16:30',[0,1,3,4,5]],
 ['s5','A05','江畔柚行','文旦、柠檬、蜜橘',7,14,'16:00',[0,2,4,5,9]],
 ['s6','B01','和丰果行','苹果、梨、桃',6,11,'17:00',[0,1,2,4,6]],
 ['s7','B02','双喜果业','樱桃、葡萄、草莓',8,15,'15:30',[0,1,3,5,7]],
 ['s8','B03','青禾果品','蓝莓、葡萄、猕猴桃',7,13,'16:00',[0,2,3,4,8]],
 ['s9','B05','南山果铺','红李、桃、荔枝',9,18,'15:30',[0,1,2,6,8]],
 ['s10','C02','南洋果行','芒果、香蕉、火龙果',6,12,'17:00',[0,1,2,3,9]],
 ['s11','C03','海风果业','椰子、菠萝、荔枝',8,16,'16:30',[0,1,4,5,6,7]],
 ['s12','C05','老陈瓜行','西瓜、网纹瓜、鲜切',7,14,'16:30',[0,2,3,7,8,9]]
]
// index, name, family, flavour, aliases, pack, gross price, jin, carton, gross price, jin
const kinds19=[
 [1,'奶油草莓','莓果樱桃','香甜多汁','草莓 莓果 士多啤梨','约500g / 份',29.9,1,'约2kg / 箱',108,4],
 [2,'红富士苹果','苹果梨桃','脆甜爽口','富士 苹果','4个 / 份',19.9,0,'约4kg / 箱',49.9,8],
 [3,'阳光鲜橙','柑橘柚','饱满多汁','橙子 柑橘','约1kg / 份',16.8,2,'约5kg / 箱',69,10],
 [4,'精选牛油果','热带水果','绵密口感','鳄梨','2个 / 份',22.8,0,'8个 / 箱',79,0],
 [5,'新鲜蓝莓','莓果樱桃','小盒包装','莓果','125g / 盒',18.8,.25,'6盒 / 箱',98,1.5],
 [6,'鲜切菠萝','鲜切水果','开盒即食','果切 凤梨 果盘','1盒 / 份',15.8,0,'4盒 / 组',58,0],
 [7,'临海涌泉蜜橘','柑橘柚','薄皮易剥，清甜多汁','橘子 桔子 蜜桔 柑橘 本地 台州','2斤 / 袋',13.8,2,'10斤 / 箱',58,10],
 [8,'玉环文旦','柑橘柚','果肉脆嫩，酸甜有柚香','柚子 柚 文旦柚 本地 台州','约2斤 / 个',12.8,2,'约10斤 / 箱',56,10],
 [9,'香蕉','热带水果','软糯香甜','芭蕉','约2斤 / 把',11.8,2,'10斤 / 箱',48,10],
 [10,'芒果','热带水果','果肉细滑','芒果 热带','约2斤 / 份',22.8,2,'8斤 / 箱',78,8],
 [11,'火龙果','热带水果','清甜多汁','火龍果','约2斤 / 份',16.8,2,'10斤 / 箱',69,10],
 [12,'猕猴桃','热带水果','酸甜多汁','奇异果 弥猴桃','6个 / 份',25.8,0,'24个 / 箱',89,0],
 [13,'青提','葡萄提子','清脆爽口','青葡萄 提子 绿葡萄','约1斤 / 份',28.8,1,'5斤 / 箱',119,5],
 [14,'樱桃','莓果樱桃','饱满多汁','车厘子 大樱桃','约1斤 / 份',45.8,1,'5斤 / 箱',198,5],
 [15,'白桃','苹果梨桃','清甜桃香','桃子 毛桃 鲜桃','约2斤 / 份',18.8,2,'8斤 / 箱',62,8],
 [16,'鲜梨','苹果梨桃','清甜脆嫩','梨子','约2斤 / 份',15.8,2,'10斤 / 箱',59,10],
 [17,'西瓜','瓜类','清甜多汁','瓜果 西瓜','约6斤 / 个',29.8,6,'约18斤 / 箱',78,18],
 [18,'橙肉网纹瓜','瓜类','清甜瓜香','甜瓜 蜜瓜 哈密瓜','约3斤 / 个',24.8,3,'约12斤 / 箱',85,12],
 [19,'黄柠檬','柑橘柚','清香酸爽','柠檬 柠檬水','约1斤 / 份',9.8,1,'8斤 / 箱',61,8],
 [20,'红李','时令鲜果','酸甜多汁','李子 红李 鲜李','约2斤 / 份',22.8,2,'10斤 / 箱',92,10],
 [21,'荔枝','时令鲜果','香甜多汁','荔枝 热带','约1斤 / 份',26.8,1,'5斤 / 箱',115,5],
 [22,'鲜菠萝','热带水果','酸甜果香','菠萝 凤梨 整果','约2斤 / 个',13.8,2,'约12斤 / 箱',63,12],
 [23,'椰子','热带水果','椰香清甜','椰子','1个 / 份',15.8,0,'9个 / 箱',118,0],
 [24,'红肉葡萄柚','柑橘柚','酸甜微苦','西柚 红柚 柚子 柑橘','约2斤 / 袋',17.8,2,'10斤 / 箱',72,10]
]
const owner19=[1,1,2,2,3,3,1,2,10,10,10,8,7,7,9,6,12,12,5,9,9,11,11,4]
const quotes19=[
 [101,7,4,14.5,56],[102,7,5,13.5,57],[103,8,5,13.5,54],[104,3,4,15.9,66],[105,24,5,16.9,69],
 [106,1,7,28.8,105],[107,2,6,18.8,48],[108,5,8,19.8,96],[109,6,12,16.8,59],
 [110,13,8,27.8,122],[111,14,8,46.8,195],[112,15,6,17.8,65],[113,16,9,14.9,61],
 [114,12,6,24.8,92],[115,20,6,23.8,88],[116,21,11,25.8,112],[117,9,11,12.8,46],
 [118,10,11,21.8,79],[119,4,10,21.8,75],[120,17,10,28.8,79],[121,18,11,23.8,82],
 [122,19,4,10.8,60],[123,22,10,14.8,67],[124,23,12,15.8,116],[125,11,12,17.8,68],
 [126,13,3,29.8,118],[127,16,1,16.8,58],[128,15,1,18.9,64],[129,24,2,16.8,73],
 [130,9,3,12.5,49],[132,1,3,31.8,110]
]
const priceList19=kinds19.map(([i,,,,,,price,,,bulk])=>[i,i,owner19[i-1],price,bulk]).concat(quotes19)
const assets19={"p9": "art/f19-p9.jpg", "p10": "art/f19-p10.jpg", "p11": "art/f19-p11.jpg", "p12": "art/f19-p12.jpg", "p13": "art/f19-p13.jpg", "p14": "art/f19-p14.png", "p15": "art/f19-p15.jpg", "p16": "art/f19-p16.jpg", "p17": "art/f19-p17.jpg", "p18": "art/f19-p18.jpg", "p19": "art/f19-p19.jpg", "p20": "art/f19-p20.jpg", "p21": "art/f19-p21.jpg", "p22": "art/f19-p22.jpg", "p23": "art/f19-p23.jpg", "p24": "art/f19-p24.jpg"}
function upgrade19(d){
 if(d.catalogVersion>=19)return d
 for(const [id,code,name,focus,fee,heavy,cutoff,zones] of stalls19){
  d.settings[id]={name,focus,code,hall:code[0]+'区',fee,heavy,cutoff,min:0,open:true,area:zones.map(i=>streets19[i]).join('、'),hours:'08:00–18:00',notice:'按下单顺序拣货，出发前联系收货人',...d.settings[id]}
 }
 const previous=new Map(d.products.map(p=>[p.id,p]))
 for(const [n,k,s,retailPrice,bulkPrice] of priceList19){
  const [i,name,family,desc,tags,pack,,weight,box,,weightBox]=kinds19[k-1]
  for(const bulk of [false,true]){
   const id='p'+n+(bulk?'-bulk':''),price=bulk?bulkPrice:retailPrice
   const product={id,name,merchantId:'s'+s,unit:bulk?box:pack,price,stock:bulk?26:32,on:true,
    ...(bulk?{bulk:true}:{}),tiers:bulk&&n>8?[{min:5,price:Math.floor(price*96)/100},{min:10,price:Math.floor(price*92)/100}]:[]}
   const p=previous.get(id)||product
   if(!previous.has(id))d.products.push(p)
   Object.assign(p,{kind:'p'+k,family,desc,tags,jin:bulk?weightBox:weight,image:k<=8?'art/p'+k+'-15.webp':assets19['p'+k]||'art/p'+k+'.jpg'})
  }
 }
 d.catalogVersion=19
 return d
}



// The example lots only exist in a fresh sample store. Existing shop data is left untouched.
function sampleLots20(db){
 const examples={
  p7:['临海市涌泉镇','一级果','65–70 mm','网袋','原箱','A01-01'],
  p101:['临海市涌泉镇','大果','70–75 mm','手提袋','分层装箱','A03-03'],
  p102:['临海市涌泉镇','中果','60–65 mm','网袋','原箱','A05-02'],
  p8:['玉环市','一级果','约 1 kg / 个','单果网套','原箱','A02-06'],
  p103:['玉环市','中果','约 1 kg / 个','单果网套','原箱','A05-07'],
  p1:['台州市路桥区','大果','25–30 g / 颗','透气盒','分盒装箱','A01-04'],
  p2:['山东烟台','一级果','80–85 mm','单果网套','分层装箱','A01-02'],
  p5:['云南红河','大果','16–18 mm','小盒','6 盒装','C01-03']
 }
 const day=new Date(Date.now()+8*3600000-86400000).toISOString().slice(0,10)
 for(const p of db.products){
  const a=examples[p.id.replace(/-bulk$/,'')]
  if(!a||p.grade||p.pack||p.lot20)continue
  const [origin20,grade,size20,pack,box,lot]=a
  Object.assign(p,{origin20,grade,size20,pack:p.bulk?box:pack,lot20:'LQ-'+lot,arrived20:day,sample20:true})
 }
 return db
}
function pictureIO20(mode,key,file){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('luqiao-photos-20',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('pictures')
  request.onerror=request.onblocked=()=>reject(Error('照片存储不可用'))
  request.onsuccess=()=>{
   const db=request.result
   const tx=db.transaction('pictures',mode==='get'?'readonly':'readwrite')
   const store=tx.objectStore('pictures')
   const result=mode==='get'?store.get(key):mode==='put'?store.put(file,key):mode==='clear'?store.clear():store.delete(key)
   tx.oncomplete=()=>{db.close();resolve(result.result)}
   tx.onabort=tx.onerror=()=>{db.close();reject(Error('照片无法保存'))}
  }
 })
}
async function evidence20(id){
 const c=read().orders.find(o=>o.id===id)?.claim
 if(c?.photoKey20&&c.hasPhoto20)return pictureIO20('get',c.photoKey20)
}
async function openPhoto20(id){
 const dlg=document.createElement('dialog')
 dlg.style.cssText='position:fixed;inset:0;margin:auto;padding:15px;max-width:min(94vw,460px);width:92vw;height:fit-content;background:white;color:#22372c;border:0;border-radius:10px'
 dlg.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between"><b>问题照片</b><button style="font-size:15px;min-height:44px;width:60px">关闭</button></div><div role="status">正在读取本机照片…</div>'
 document.body.append(dlg)
 const label=dlg.lastElementChild
 let url
 dlg.querySelector('button').onclick=()=>dlg.close()
 dlg.onclose=()=>{if(url)URL.revokeObjectURL(url);dlg.remove()}
 dlg.showModal()
 try{
  const file=await evidence20(id)
  if(!file)throw Error()
  if(!dlg.open)return
  const img=new Image()
  img.alt='该笔售后保存的问题照片'
  img.style.cssText='width:100%;max-height:62dvh;object-fit:contain;display:block'
  img.src=url=URL.createObjectURL(file)
  await img.decode()
  label.replaceChildren(img)
 }catch{label.textContent='本机未找到照片，请核对浏览器与存储设置。'}
}


function initial(){
const settings={
 s1:{name:'阿明果行',area:'路桥街道、路北街道、路南街道',fee:6,hours:'08:00–18:00',notice:'按下单顺序拣货，出发前联系收货人'},
 s2:{name:'海岛鲜果',area:'路桥街道、路北街道、桐屿街道',fee:8,hours:'08:00–18:00',notice:'整箱送货，请注明门店名称'},
 s3:{name:'四季果坊',area:'路桥街道、路南街道、螺洋街道',fee:10,hours:'08:00–18:00',notice:'鲜切水果请收到后尽快食用'}
};
const orders=[
 {id:'DEMO-A001',merchantId:'s1',items:[{name:'临海涌泉蜜橘',unit:'2斤 / 袋',qty:2,price:'13.80'}],goodsTotal:'27.60',deliveryFee:'6.00',total:'33.60',status:'new',recipient:'林女士',street:'路北街道',address:'路北街道 · 小区东门',note:'给孩子吃，挑皮薄一点的',createdAt:'09:18',issue:false},
 {id:'DEMO-B001',merchantId:'s2',bulk:true,items:[{name:'玉环文旦',unit:'约10斤 / 箱',qty:3,price:'56.00'}],goodsTotal:'168.00',deliveryFee:'8.00',total:'176.00',status:'picking',recipient:'陈店长',street:'桐屿街道',address:'桐屿街道 · 生鲜店',note:'到店前来电，方便卸货',createdAt:'09:36',issue:false},
 {id:'DEMO-A002',merchantId:'s1',bulk:true,items:[{name:'临海涌泉蜜橘',unit:'10斤 / 箱',qty:4,price:'58.00'}],goodsTotal:'232.00',deliveryFee:'6.00',total:'238.00',status:'picking',recipient:'王店长',street:'路桥街道',address:'路桥街道 · 十里长街附近',note:'别压果，整箱送到店门口',createdAt:'09:06',issue:false},
 {id:'DEMO-B002',merchantId:'s2',items:[{name:'玉环文旦',unit:'约2斤 / 个',qty:2,price:'12.80'}],goodsTotal:'25.60',deliveryFee:'8.00',total:'33.60',status:'new',recipient:'李先生',street:'路北街道',address:'路北街道 · 小区南门',note:'尽量挑大小差不多的',createdAt:'09:45',issue:false},
 {id:'DEMO-C001',merchantId:'s3',items:[{name:'鲜切菠萝',unit:'1盒 / 份',qty:1,price:'15.80'}],goodsTotal:'15.80',deliveryFee:'10.00',total:'25.80',status:'new',recipient:'张女士',street:'螺洋街道',address:'螺洋街道 · 办公楼前台',note:'请切小块',createdAt:'09:50',issue:false},
 {id:'DEMO-C002',merchantId:'s3',bulk:true,items:[{name:'新鲜蓝莓',unit:'6盒 / 箱',qty:2,price:'98.00'}],goodsTotal:'196.00',deliveryFee:'10.00',total:'206.00',status:'accepted',recipient:'周店长',street:'路南街道',address:'路南街道 · 烘焙店',note:'一箱缺货，先联系我',createdAt:'09:03',issue:true}
];
const products=[
 ['p1','s1','奶油草莓','约500g / 份',29.9,'约2kg / 箱',108],
 ['p2','s1','红富士苹果','4个 / 份',19.9,'约4kg / 箱',49.9],
 ['p3','s2','阳光鲜橙','约1kg / 份',16.8,'约5kg / 箱',69],
 ['p4','s2','精选牛油果','2个 / 份',22.8,'8个 / 箱',79],
 ['p5','s3','新鲜蓝莓','125g / 盒',18.8,'6盒 / 箱',98],
 ['p6','s3','鲜切菠萝','1盒 / 份',15.8,'4盒 / 组',58],
 ['p7','s1','临海涌泉蜜橘','2斤 / 袋',13.8,'10斤 / 箱',58],
 ['p8','s2','玉环文旦','约2斤 / 个',12.8,'约10斤 / 箱',56]
].flatMap(([id,merchantId,name,unit,price,bulkUnit,bulkPrice])=>[
 {id,merchantId,name,unit,price,on:true,stock:25},
 {id:id+'-bulk',merchantId,name,unit:bulkUnit,price:bulkPrice,on:true,bulk:true,stock:9}
]);

for (const [i,s] of Object.values(settings).entries())Object.assign(s,{min:0,heavy:[12,15,18][i],cutoff:['16:00','16:30','15:00'][i],open:true})
for (const p of products){
 p.tiers=p.id==='p7-bulk'?[{min:5,price:56},{min:10,price:55}]:[]
 if(p.bulk)p.stock=p.id==='p7-bulk'?35:20
}
for (let i=0;i<3;i++){
 const base=orders[[0,3,4][i]]
 orders.push({...base,id:'DEMO-'+'ABC'[i]+'003',issue:false,status:'completed',createdAt:'08:1'+i})
}
return sampleLots20(upgrade19({settings,products,orders,rates:{fee:3,subsidy:0,support:0,channel:0},cart:{},off:[],rev:0}))
}
let fallback=JSON.stringify(initial())
let durable=false
try{localStorage.getItem(KEY);durable=true}catch{}
function read(){
 try{
 const d=JSON.parse(durable?localStorage.getItem(KEY)||fallback:fallback)
 if(d&&d.settings&&d.products&&d.orders&&d.rates)return upgrade19(d)
 }catch{}
 return JSON.parse(fallback)
}
function update(change){
 const d=read()
 if(change(d)===false)return false
 d.rev=(d.rev||0)+1
 try{
  const raw=JSON.stringify(d)
  if(durable)localStorage.setItem(KEY,raw)
  fallback=raw
  return true
 }catch{return false}
}
function reset(){
 try{if(durable)localStorage.removeItem(KEY);fallback=JSON.stringify(initial());pictureIO20("clear").catch(()=>{});return true}catch{return false}
}
function on(fn){
 const cb=e=>{if(e.key===KEY||e.key===null){if(!e.newValue)fallback=JSON.stringify(initial());fn()}}
 window.addEventListener('storage',cb)
 return ()=>window.removeEventListener('storage',cb)
}
function unitPrice(p,qty){
 let price=Number(p.price),min=0
 for(const t of p.tiers||[])if(t.min<=qty&&t.min>min){price=Number(t.price);min=t.min}
 return price
}
function freight(s,weight){return Number(weight>=50?s.heavy??s.fee:s.fee)}
window.LQ={read,on,update,unitPrice,freight,reset,durable,evidence20,openPhoto20,pictureIO20}
})()
