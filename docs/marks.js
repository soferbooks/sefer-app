// Bookmarks and personal notes: the same in the books' own pages and in the files made here.
// X = {id, items: a selector of the paragraphs, at(el): its place in words, top(): the paragraph at the top of the screen, off: the header's height, ui: "en"|"he"}
// Kept on the phone itself, by the paragraph's number and its first letters: when a new version of the book moves it, it is found by them.
function Marks(X){var d=document,w=window,K="sofer:marks:"+X.id,I=[].slice.call(d.querySelectorAll(X.items)),M=[],can=1,cur=null,ed=null;
var W=X.ui==="he"?{b:"סימנייה",u:"הסרת הסימנייה",n:"הערה",list:"סימניות והערות",here:"סימנייה למקום זה",none:"נוגעים בכל פסקה כדי לסמן אותה או לכתוב עליה הערה.",done:"סיום",del:"מחיקה",write:"ההערה שלי",keep:"הסימניות וההערות נשמרות רק במכשיר הזה. שמרו מהן עותק מפעם לפעם.",no:"המכשיר אינו שומר הערות לקובץ זה. שמרו עותק לפני הסגירה.",save:"שמירת עותק",back:"טעינת עותק",bad:"זה אינו עותק של סימניות והערות לספר זה.",lost:"(המקום לא נמצא)"}
:{b:"Bookmark",u:"Remove bookmark",n:"Note",list:"Bookmarks and notes",here:"Bookmark this place",none:"Tap any paragraph to bookmark it or write a note on it.",done:"Done",del:"Delete",write:"My note",keep:"Bookmarks and notes are kept only on this device. Save a copy now and then.",no:"This device does not keep notes for this file. Save a copy before you close it.",save:"Save a copy",back:"Bring back a copy",bad:"That is not a copy of bookmarks and notes for this book.",lost:"(place not found)"};
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;if(t==="button")e.type="button";return e}
function key(e){return e.textContent.replace(/[^\u05d0-\u05eaA-Za-z]/g,"").slice(0,80)}
function find(m){if(I[m.i]&&key(I[m.i])===m.q)return I[m.i];var best=null;I.forEach(function(e,i){if((!best||Math.abs(i-m.i)<Math.abs(I.indexOf(best)-m.i))&&key(e)===m.q)best=e});return best}
function read(){try{var x=JSON.parse(localStorage.getItem(K)||"[]");if(Array.isArray(x))M=x}catch(e){can=0}}
function save(){M=M.filter(function(m){return m.b||m.n});M.sort(function(a,b){return a.i-b.i});try{localStorage.setItem(K,JSON.stringify(M));can=1}catch(e){can=0}}
function of(e){return M.filter(function(m){return m.e===e})[0]}
function show(m){var e=m.e;if(!e)return;e.classList.toggle("bm",!!m.b);if(m.x){m.x.remove();m.x=null}if(m.n){m.x=el("div","my",m.n);m.x.dir="auto";m.x.onclick=function(){write(e)};e.after(m.x)}}
function set(e,f){var m=of(e);if(!m){m={i:I.indexOf(e),q:key(e),at:X.at(e),s:e.textContent.trim().replace(/\s+/g," ").slice(0,70),b:0,n:""};hide(m,e);M.push(m)}f(m);show(m);save()}
function hide(m,e){Object.defineProperty(m,"e",{value:e,writable:true,configurable:true});Object.defineProperty(m,"x",{value:null,writable:true,configurable:true})}
function place(){M.forEach(function(m){hide(m,find(m));if(m.e)m.i=I.indexOf(m.e);show(m)})}
var chip=el("div"),cb=el("button"),cn=el("button","",W.n);chip.id="chip";chip.hidden=true;chip.append(cb,cn);d.body.append(chip);
function off(){chip.hidden=true;cur=null}
cb.onclick=function(){set(cur,function(m){m.b=m.b?0:1});off()};cn.onclick=function(){var e=cur;off();write(e)};
d.querySelector("main").addEventListener("click",function(e){var t=e.target.closest(X.items),s=w.getSelection&&String(w.getSelection());if(!t||s||e.target.closest("a,button,sup,.my")||t===cur)return off();
cur=t;var m=of(t);cb.textContent=m&&m.b?W.u:W.b;chip.hidden=false;var c=d.body.getBoundingClientRect(),r=d.documentElement.clientWidth,x=Math.max(8,Math.min(e.clientX-chip.offsetWidth/2,r-chip.offsetWidth-8));
chip.style.left=x-(getComputedStyle(d.body).position==="static"?0:c.left)+w.scrollX+"px";chip.style.top=e.clientY+w.scrollY+22+"px"});
function sheet(){var s=el("div","mk"),b=el("div");b.dir=X.ui==="he"?"rtl":"ltr";s.hidden=true;s.append(b);d.body.append(s);s.onclick=function(e){if(e.target===s)close()};return s}
var N=sheet(),P=sheet(),T=el("textarea"),H=el("h4"),D=el("button","go",W.done),R=el("button","",W.del);T.dir="auto";T.setAttribute("aria-label",W.write);T.placeholder=W.write;N.firstChild.append(H,T,D,R);
function keep(){if(ed){var e=ed,v=T.value.trim();ed=null;if(v||of(e))set(e,function(m){m.n=v})}}
function close(){keep();N.hidden=P.hidden=true}
function write(e){close();ed=e;var m=of(e);H.textContent=X.at(e);T.value=m?m.n:"";R.hidden=!(m&&m.n);N.hidden=false;T.focus()}
D.onclick=close;R.onclick=function(){T.value="";close()};w.addEventListener("pagehide",keep);w.addEventListener("keydown",function(e){if(e.key==="Escape"){close();off()}});
function jump(e){close();var n=0;(function go(){w.scrollTo(0,w.scrollY+e.getBoundingClientRect().top-X.off);if(n++<4)setTimeout(go,60)})()}
function list(){var b=P.firstChild,t=X.top(),h=el("button","go",W.here);b.textContent="";b.append(el("h4","",W.list));h.onclick=function(){set(t,function(m){m.b=1});list()};if(t&&!(of(t)&&of(t).b))b.append(h);
if(!M.length)b.append(el("small","",W.none));
M.forEach(function(m){var r=el("div","row"),g=el("button"),x=el("button","","×");x.setAttribute("aria-label",W.del+": "+m.at);var a=el("b","",(m.b?"★ ":"")+m.at+(m.e?"":" "+W.lost)),s=el("span","",m.s);s.dir="auto";g.append(a,s);if(m.n){var i=el("i","",m.n);i.dir="auto";g.append(i)}
g.onclick=function(){if(m.e)jump(m.e)};x.onclick=function(){if(x.textContent==="×"){x.textContent=W.del+"?";return}m.b=0;m.n="";show(m);save();list()};r.append(g,x);b.append(r)});
b.append(el("small","",can?W.keep:W.no));if(M.length){var c=el("button","",W.save);c.onclick=copy;b.append(c)}
var l=el("label","",W.back),f=el("input");f.type="file";f.onchange=function(){var q=f.files[0];if(q)q.text().then(function(t){var j=JSON.parse(t.slice(t.lastIndexOf("SOFER-MARKS ")+12));if(j.id!==X.id||!Array.isArray(j.marks))throw 0;j.marks.forEach(function(m){if(!m||typeof m.q!=="string")return;m={i:+m.i||0,q:m.q,at:String(m.at),s:String(m.s),b:m.b?1:0,n:String(m.n||"")};var o=M.filter(function(z){return z.q===m.q&&z.at===m.at})[0];if(!o)M.push(m);else{o.b=o.b||m.b;if(m.n&&o.n.indexOf(m.n)<0)o.n=o.n?o.n+"\n"+m.n:m.n;}});M.forEach(function(m){if(m.x)m.x.remove()});place();save();list()}).catch(function(){alertIn(W.bad)})};l.append(f);b.append(l)}
function alertIn(t){P.firstChild.append(el("small","",t))}
function copy(){var t=d.title+"\r\n\r\n"+M.map(function(m){return (m.b?"* ":"- ")+m.at+": "+m.s+(m.n?"\r\n    "+m.n.replace(/\n/g,"\r\n    "):"")}).join("\r\n\r\n")+"\r\n\r\nSOFER-MARKS "+JSON.stringify({id:X.id,marks:M}),a=el("a");
a.href=URL.createObjectURL(new Blob([t],{type:"text/plain;charset=utf-8"}));a.download=d.title.replace(/[\\/:*?"<>|]/g,"")+" - notes.txt";d.body.append(a);a.click();a.remove()}
var B=d.getElementById("mk");B.setAttribute("aria-label",W.list);B.onclick=function(){off();var h=P.hidden;close();if(X.shut)X.shut();if(h){list();P.hidden=false}};
read();place();if(M.length&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){});
return close}
