// The finished file's own script: BOOK = {id, comms:[names], tr:[names], he:1 when some mefaresh has English, ui:"en"|"he", fonts:[[value, name]]}
(function(){var d=document,w=window,$=function(i){return d.getElementById(i)},M=d.body,L=$("layer"),B=$("foot"),G=$("grip"),P=$("panel"),S=$("set"),K="sofer:app:"+BOOK.id,N=BOOK.comms.length;
var V=[].slice.call(d.querySelectorAll(".v")),TX=V.map(function(v){return v.lastElementChild}),each=function(l,f){[].forEach.call(l,f)};
var o={place:N?BOOK.place:"under",on:BOOK.comms.map(function(){return 1}),tab:N>1?-1:0,size:1,taamim:1,nikud:1,font:BOOK.font,cfont:BOOK.cfont,tr:BOOK.tr.length?0:-1,ct:BOOK.ct,h:null,at:null};
try{var was=JSON.parse(localStorage.getItem(K)||"null");if(was&&was.on&&was.on.length===N)for(var k in o)if(k in was)o[k]=was[k]}catch(x){}
function save(){try{localStorage.setItem(K,JSON.stringify(o))}catch(x){}}
var seen=new Set(),io,shown="",text=null;
var H=V.map(function(v){var h=v;while(h.previousElementSibling&&/^H\d$/.test(h.previousElementSibling.tagName))h=h.previousElementSibling;return h});
function end(i){return i+1<V.length?H[i+1].getBoundingClientRect().top:V[i].getBoundingClientRect().bottom}
function top(){var a=0,b=V.length-1;while(a<b){var m=(a+b)>>1;if(end(m)>72)b=m;else a=m+1}return V[a]}
function has(v,n){return n<0?o.on.some(function(x,i){return x&&$("c"+i+"-"+v.id)}):!!$("c"+n+"-"+v.id)}
function notes(v){var ns=o.tab<0?BOOK.comms.map(function(x,i){return i}).filter(function(i){return o.on[i]}):[o.tab];
return ns.map(function(n){var c=$("c"+n+"-"+v.id);if(!c)return"";return (o.tab<0?'<span class="who">'+BOOK.comms[n]+"</span> ":"")+c.lastElementChild.outerHTML}).join("")}
// (moving the bar covers verses, and must never empty it: what it shows stays until the reader scrolls on)
var held=null;
function draw(force){if(o.place!=="foot"||!N)return;if(held!==null&&Math.abs(w.scrollY-held)>40)held=null;var vs=V.filter(function(v){return seen.has(v)}),old=held!==null&&shown.split(":")[0]==o.tab?shown.split(":")[1].split(","):[],got=V.filter(function(v){return (seen.has(v)||old.indexOf(v.id)>=0)&&has(v,o.tab)});
each($("tabs").children,function(b){var n=+b.getAttribute("data-t");b.setAttribute("aria-selected",n===o.tab);b.className=vs.some(function(v){return has(v,n)})?"":"none"});
var key=o.tab+":"+got.map(function(v){return v.id}).join();if(key===shown&&!force)return;
var f=L.querySelector(".note"),same=f&&got[0]&&shown.split(":")[0]==o.tab&&f.getAttribute("data-i")===got[0].id,y=L.scrollTop;shown=key;
L.innerHTML=got.length?got.map(function(v){return '<div class="note" data-i="'+v.id+'"><span class="n">'+v.getAttribute("data-n")+"</span> "+notes(v)+"</div>"}).join(""):'<p class="soft" dir="auto"></p>';if(!got.length)L.firstChild.textContent=L.getAttribute("data-none");L.scrollTop=same?y:0}
function watch(){if(io)io.disconnect();seen.clear();if(o.place!=="foot"||!N){M.style.paddingBottom="";return}var h=B.hidden?0:B.offsetHeight;M.style.paddingBottom=h+80+"px";
io=new IntersectionObserver(function(es){es.forEach(function(e){seen[e.isIntersecting?"add":"delete"](e.target)});draw()},{rootMargin:"-70px 0px -"+Math.round(h+4)+"px 0px"});V.forEach(function(v){io.observe(v)})}
function height(h){o.h=h===null?null:Math.max(0,Math.min(h/w.innerHeight,.75));L.style.height=o.h===null?"":o.h*w.innerHeight+"px";L.style.padding=o.h!==null&&o.h*w.innerHeight<14?"0":""}
function settle(){if(o.h!==null&&o.h*w.innerHeight<28)height(0);save();held=w.scrollY;watch()}
function many(){return o.on.filter(Boolean).length>1}
function look(first){var e=top(),y=e&&e.getBoundingClientRect().top;if(o.tab<0?!many():!o.on[o.tab]){var i=o.on.indexOf(1);o.tab=many()?-1:Math.max(i,0)}
M.className=o.place+" ct"+o.ct+o.on.map(function(x,n){return x?"":" no"+n}).join("")+(o.tr<0?"":" t"+o.tr);M.style.setProperty("--z",o.size);M.style.setProperty("--f",'"'+o.font+'"');M.style.setProperty("--g",'"'+o.cfont+'"');B.hidden=o.place!=="foot"||o.on.indexOf(1)<0;
each($("tabs").children,function(b){var n=+b.getAttribute("data-t");b.hidden=n<0?!many():!o.on[n]});
each(S.querySelectorAll("[data-place]"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-place")===o.place)});
each(S.querySelectorAll("[data-on]"),function(b){b.checked=!!o.on[b.getAttribute("data-on")]});each(S.querySelectorAll("[data-k]"),function(b){if(b.type==="checkbox")b.checked=!!o[b.getAttribute("data-k")];else b.value=o[b.getAttribute("data-k")]});
if(!first&&e)w.scrollTo(0,w.scrollY+e.getBoundingClientRect().top-y);save();shown="";watch()}
function marks(){if(!text){if(o.taamim&&o.nikud)return;text=TX.map(function(x){return x.innerHTML})}
TX.forEach(function(x,i){var t=text[i];if(!o.taamim||!o.nikud)t=t.replace(/[\u0591-\u05af\u05bd\u05c4]/g,"").replace(/(\u2009|&thinsp;)?(<b>)?\u05c0(<\/b>)?/g,"");if(!o.nikud)t=t.replace(/[\u05b0-\u05bc\u05bf\u05c1\u05c2\u05c5\u05c7]/g,"");x.innerHTML=t})}
if(N){G.onpointerdown=function(e){if(e.target.closest("button"))return;G.y=e.clientY+L.offsetHeight;G.m=0;G.setPointerCapture(e.pointerId);e.preventDefault()};
G.onpointermove=function(e){if(G.y==null)return;var h=G.y-e.clientY;if(Math.abs(h-L.offsetHeight)>3)G.m=1;if(G.m)height(h)};
G.onpointerup=G.onpointercancel=function(){if(G.y==null)return;G.y=null;if(!G.m)height(o.h===null?w.innerHeight*.55:null);settle()};
G.onkeydown=function(e){var k={ArrowUp:40,ArrowDown:-40}[e.key];if(k&&e.target===G){e.preventDefault();height(L.offsetHeight+k);settle()}};
$("tabs").onclick=function(e){var b=e.target.closest("button");if(!b)return;o.tab=+b.getAttribute("data-t");if(o.h===0)height(null);settle();draw(1)};
d.querySelector("main").addEventListener("click",function(e){var v=e.target.closest(".v");if(!v||o.place!=="foot")return;if(!has(v,o.tab))for(var n=0;n<N;n++)if(o.on[n]&&has(v,n)){o.tab=n;break}
if(o.h===0){height(null);settle()}seen.add(v);draw(1);var x=L.querySelector('[data-i="'+v.id+'"]');if(x)L.scrollTop=x.offsetTop-4;each(d.querySelectorAll(".v.now"),function(z){z.classList.remove("now")});v.classList.add("now")})}
function shut(){P.hidden=S.hidden=true}var closeFind=function(){};
$("go").onclick=function(){closeMarks();closeFind();var h=P.hidden;shut();if(h){P.hidden=false;var e=top(),a=e&&P.querySelector('a[href="#p'+e.getAttribute("data-c")+'"]');each(P.querySelectorAll(".now"),function(x){x.classList.remove("now")});if(a){a.classList.add("now");a.scrollIntoView({block:"center"})}}};
$("opt").onclick=function(){closeMarks();closeFind();var h=S.hidden;shut();S.hidden=!h};
P.onclick=S.onclick=function(e){if(e.target===P||e.target===S||e.target.closest("a"))shut()};w.addEventListener("keydown",function(e){if(e.key==="Escape")shut()});
S.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.place)o.place=b.dataset.place;if(b.dataset.size)o.size=Math.max(.7,Math.min(2,Math.round((o.size+ +b.dataset.size)*10)/10));look()});
S.addEventListener("change",function(e){var t=e.target,n=t.getAttribute("data-on"),k=t.getAttribute("data-k");if(n!==null)o.on[n]=t.checked?1:0;else if(t.type==="checkbox"){o[k]=t.checked?1:0;marks()}else o[k]=k==="tr"||k==="ct"?+t.value:t.value;look()});
var closeMarks=Marks({id:BOOK.book,items:".v",at:function(v){return v.getAttribute("data-at")||d.title},top:top,off:72,ui:BOOK.ui,shut:function(){shut();closeFind()}});
function verse(e){return e.matches(".v")?e:e.matches(".tr")?(function(){while(!e.matches(".v"))e=e.previousElementSibling;return e})():$(e.parentNode.id.replace(/^c\d+-/,""))}
function bring(e){var n=0;(function go(){w.scrollTo(0,w.scrollY+e.getBoundingClientRect().top-72);if(n++<4)setTimeout(go,60)})()}
closeFind=Find({items:".v,.tr,.c>.t",main:BOOK.words[0],ui:BOOK.ui,shut:function(){shut();closeMarks()},at:function(e){return verse(e).getAttribute("data-at")||d.title},
kind:function(e){return e.matches(".v")?BOOK.words[0]:e.matches(".tr")?BOOK.tr[+/tr(\d+)/.exec(e.className)[1]]:BOOK.comms[+/^c(\d+)/.exec(e.parentNode.id)[1]]},
go:function(e,latin){var v=verse(e);if(e.matches(".v")){bring(v);return v.lastElementChild}
if(e.matches(".tr")){o.tr=+/tr(\d+)/.exec(e.className)[1];look();bring(v);return e}
var n=+/^c(\d+)/.exec(e.parentNode.id)[1];o.on[n]=1;o.tab=n;if(latin&&!o.ct&&e.querySelector(".e"))o.ct=1;if(!latin&&o.ct===2)o.ct=1;if(o.place==="foot"&&o.h===0)height(null);look();
if(o.place!=="foot"){bring(e.parentNode);return e}bring(v);return function(){seen.add(v);draw(1);return L.querySelector('[data-i="'+v.id+'"]')}}});
each(d.querySelectorAll("[data-live]"),function(x){x.hidden=x.getAttribute("data-live")!==(w.SEFER?"1":"0")});
if(w.SEFER){$("dl").onclick=function(){var a=d.createElement("a");a.href=URL.createObjectURL(SEFER.blob);a.download=SEFER.name;M.append(a);a.click();a.remove()};
$("cp").onclick=function(){var b=this,t=b.textContent;navigator.clipboard.writeText(BOOK.link).then(function(){b.textContent=b.getAttribute("data-done");setTimeout(function(){b.textContent=t},1800)}).catch(function(){prompt("",BOOK.link)})}}
function where(){var e=top();var a=$("at"),x=e&&w.scrollY>100?e.getAttribute("data-at"):"";if(a.textContent===x)return;a.textContent=x;a.style.fontSize="";if(a.scrollWidth>a.clientWidth)a.style.fontSize=Math.max(11,Math.floor(17*a.clientWidth/a.scrollWidth*2)/2)+"px"}
var T,F=0,ready=0;w.addEventListener("scroll",function(){if(!F)F=requestAnimationFrame(function(){F=0;where()});clearTimeout(T);T=setTimeout(function(){if(!ready)return;if(held!==null)draw();var e=top();o.at=w.scrollY>200&&e?[e.id,Math.round(e.getBoundingClientRect().top)]:null;save()},250)},{passive:true});
w.addEventListener("resize",function(){if(o.h)height(o.h*w.innerHeight);watch()});
marks();if(o.h!==null)height(o.h*w.innerHeight);look(1);
function back(){var e=!location.hash&&o.at&&$(o.at[0]);if(e)w.scrollTo(0,w.scrollY+e.getBoundingClientRect().top-o.at[1]);where()}
back();requestAnimationFrame(function(){back();setTimeout(function(){back();ready=1},300)});
})();
