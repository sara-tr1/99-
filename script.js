var CATS=[["all","الكل"],["face","الوجه"],["lips","الشفاه"],["eyes","العيون"],["nails","الأظافر"]];
var TY={face:"الوجه",lips:"الشفاه",eyes:"العيون",nails:"الأظافر"};
var FS=[["0N","#f1d9c4"],["1N","#e8c6a6"],["2N","#d9ab82"],["3N","#c28e63"],["4N","#a26c47"],["5N","#6e4529"]];
var CS=[["0N","#f0d5bf"],["1N","#e6c2a0"],["2N","#d6a77c"],["3N","#bf8a5e"],["4N","#9d6843"]];
var P=[
["face","Dior Forever Skin Glow","فاونديشن",57,"30 مل",FS,"fg"],
["face","Dior Forever Skin Correct","كونسيلر",40,"11 مل",CS,"cc"],
["face","Dior Forever Couture Perfect Cushion","كوشن",75,"14 غ",FS.slice(0,5),"cu1"],
["face","Dior Forever Couture Perfect Cushion Mitzah","كوشن إصدار ليوبارد",75,"14 غ",FS.slice(0,5),"cu2"],
["face","Dior Backstage Face & Body","فاونديشن للوجه والجسم",44,"50 مل",FS,"bk"],
["face","Dior Forever Loose Powder","بودرة سائبة",58,"20 غ",[["010","#efe0d0"],["020","#e3c9ad"],["030","#cfa982"]],"lp"],
["face","Dior Forever Natural Bronze","برونزر",55,"9 غ",[["02","#d9a679"],["03","#c48b5c"],["04","#a56d44"]],"br"],
["face","Dior Rosy Glow","أحمر خدود",42,"4.4 غ",[["001","#f0a3b0"],["012","#e98a86"],["062","#d8708a"]],"bu"],
["face","Dior Forever","فاونديشن سائل",57,"30 مل",FS,"f8"],
["face","Dior Forever Stick","ستيك للوجه",45,"غير مؤكد",[["غامق","#4a2a2f"]],"st"],
["lips","Rouge Dior","روج",42,"3.5 غ",[["100 نيود","#d9a58f","r9"],["720 آيكون","#b5534f","r8"],["999 أحمر","#c8102e"],["028 أكتريس","#d98e8c"],["080 ريد سمايل","#b3202f"]]],
["lips","Dior Addict Lip Glow","بلسم ملوّن",38,"3.2 غ",[["001 بينك","#e7a0b0"],["004 كورال","#e87a5f"],["008 ألترا بينك","#d9548a"],["012 روزوود","#a8575a"]],"bl"],
["lips","Dior Addict Lip Glow Oil","زيت شفاه",40,"6 مل",[["001 بينك","#f08aa6","go"],["004 كورال","#ec7f64"],["007 رازبري","#b8325a"],["012 روزوود","#a8575a"]]],
["lips","Dior Addict Lip Maximizer","مكبّر شفاه",35,"6 مل",[["001 بينك","#d98a8f","mx1"],["028 إنتنس","#a8321f","mx2"]]],
["lips","Rouge Dior Forever Liquid","ليكويد ثابت",41,"6 مل",[["100 نيود","#c58476","fl"],["999 أحمر","#c40f2c"],["760 فيفر","#a42436"]]],
["lips","Dior Addict Lip Glow Butter","زبدة شفاه",40,"غير مؤكد",[["بورغندي","#6a2a33"]],"b"],
["lips","Dior Addict Lip Tint","تنت شفاه",38,"5 مل",[["وردي ترابي","#b0756f"]],"t"],
["lips","Rouge Dior Contour","محدد شفاه",32,"1.2 غ",[["229 روز سبايس","#a85d4a","l229"],["000 دايرناتشورال","#f0eeee","l000"]]],
["eyes","Diorshow Iconic Overcurl","ماسكارا",35,"6 غ",[["090 أسود","#111111","mc"],["091 بني","#4a3225"]]],
["eyes","Diorshow On Stage Liner","آيلاينر",38,"0.55 مل",[["091 أسود","#111111","ln"],["781 بني","#5a3a2a"]]],
["eyes","5 Couleurs Couture","باليت ظلال",70,"7 غ",[["649 نيود","#c9a68e","pl"],["089 بينك","#d9a6a0"],["429 توب","#8a6a5a"]]],
["eyes","Diorshow Brow Styler","قلم حواجب",34,"0.095 غ",[["032 غامق","#3b2c22","bw"],["001 فاتح","#a98a68"],["021 بني","#6e4f38"]]],
["nails","Dior Vernis","مناكير",30,"10 مل",[["999 أحمر","#9a0b2e","vn"],["100 نيود","#d2a79a"],["108 وردي","#e6a9b5"]]]
];
var cat="all",sel={},cart={};
function $(i){return document.getElementById(i)}
function tabs(){$("tabs").innerHTML=CATS.map(function(c){return '<button class="tab" data-c="'+c[0]+'" aria-pressed="'+(cat==c[0])+'">'+c[1]+'</button>'}).join("")}
function grid(){
  var t=$("q").value.trim().toLowerCase(),s=$("sort").value;
  var L=P.map(function(p,i){return{p:p,i:i}}).filter(function(o){
    return (cat=="all"||o.p[0]==cat)&&(!t||(o.p[1]+" "+o.p[2]).toLowerCase().indexOf(t)>-1)});
  if(s=="1")L.sort(function(a,b){return a.p[3]-b.p[3]});
  if(s=="2")L.sort(function(a,b){return b.p[3]-a.p[3]});
  $("grid").innerHTML=L.length?L.map(function(o){
    var p=o.p,i=o.i,k=sel[i]||0,sh=p[5],img=sh[k][2]||p[6];
    return '<article class="card"><div class="field'+(img?'':' ph')+'" style="background:'+(img?'#e6e6e6':sh[k][1])+'">'+(img?'<img src="'+IM[img]+'" alt="'+p[1]+'">':'')+'<i class="strip" style="background:'+sh[k][1]+'"></i></div><div class="body">'+
    '<h2 class="nm">'+p[1]+'</h2><p class="ty">'+TY[p[0]]+' · '+p[2]+'</p>'+
    '<div class="meta"><span class="price">$'+p[3]+'</span><span class="size">الحجم: '+p[4]+'</span></div>'+
    '<div class="sw">'+sh.map(function(c,j){return '<button class="dot" data-i="'+i+'" data-j="'+j+'" style="background:'+c[1]+'" aria-label="'+c[0]+'" aria-pressed="'+(j==k)+'"></button>'}).join("")+'</div>'+
    '<div class="sn">اللون: '+sh[k][0]+'</div>'+
    '<button class="add" data-add="'+i+'">أضيفي للسلة</button></div></article>'}).join(""):'<p class="empty">ما لقينا منتج بهذا الاسم. جرّبي كلمة ثانية.</p>'}
function drawCart(){
  var n=0,tot=0,h="";
  for(var key in cart){var a=key.split("-"),p=P[a[0]],c=p[5][a[1]],q=cart[key];n+=q;tot+=q*p[3];
    h+='<div class="it"><i style="background:'+c[1]+'"></i><div>'+p[1]+'<br><span style="color:var(--mut)">'+c[0]+' · $'+p[3]+'</span></div><div class="q"><button data-m="'+key+'" aria-label="نقص">−</button>'+q+'<button data-p="'+key+'" aria-label="زيادة">+</button></div></div>'}
  $("items").innerHTML=h||'<p class="empty">السلة فارغة.</p>';
  $("cnt").textContent=n;$("total").textContent="$"+tot}
document.addEventListener("click",function(e){
  var d=e.target.closest("[data-c],[data-j],[data-add],[data-m],[data-p]");if(!d)return;
  if(d.dataset.c){cat=d.dataset.c;tabs();grid()}
  else if(d.dataset.j){sel[d.dataset.i]=+d.dataset.j;grid()}
  else if(d.dataset.add){var i=d.dataset.add,key=i+"-"+(sel[i]||0);cart[key]=(cart[key]||0)+1;drawCart()}
  else if(d.dataset.m){var k=d.dataset.m;if(--cart[k]<1)delete cart[k];drawCart()}
  else if(d.dataset.p){cart[d.dataset.p]++;drawCart()}
});
$("q").addEventListener("input",grid);$("sort").addEventListener("change",grid);
$("open").onclick=function(){$("drawer").classList.add("open")};
$("close").onclick=function(){$("drawer").classList.remove("open")};
$("drawer").addEventListener("click",function(e){if(e.target==this)this.classList.remove("open")});
$("order").onclick=function(){var m=$("msg");m.hidden=false;m.textContent=Object.keys(cart).length?"هذا عرض تجريبي للمشروع: ما يتم دفع أو شراء فعلي.":"أضيفي منتج للسلة أولاً."};
tabs();grid();drawCart();
