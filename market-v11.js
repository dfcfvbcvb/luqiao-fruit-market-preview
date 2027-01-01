// Local sample store. No network requests, credentials or contacts.
(function(){
'use strict'
const KEY='luqiao-sample-v11-1'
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
return {settings,products,orders,rates:{fee:3,subsidy:0,support:0,channel:0},cart:{},off:[],rev:0}
}
let fallback=JSON.stringify(initial())
let durable=false
try{localStorage.getItem(KEY);durable=true}catch{}
function read(){
 try{
 const d=JSON.parse(durable?localStorage.getItem(KEY)||fallback:fallback)
 if(d&&d.settings&&d.products&&d.orders&&d.rates)return d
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
 try{if(durable)localStorage.removeItem(KEY);fallback=JSON.stringify(initial());return true}catch{return false}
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
window.LQ={read,on,update,unitPrice,freight,reset,durable}
})()
