// Clover Studio - Christmas Special
document.addEventListener('DOMContentLoaded', () => {
const CATS={
  greeting:{label:"Greeting card",price:400,desc:"Your words, our design"},
  photo:{label:"Photo greeting card",price:500,desc:"With your favourite photo"},
  invite:{label:"Invitation card",price:700,desc:"For your Christmas event"},
  combo:{label:"Combo: invite + greeting",price:800,desc:"A matching set, best value"}
};
const T={
  santa:{bg:"#f2e7d5",ink:"#22703d",acc:"#c9222a",hi:"#c9222a",border:"air",art:"stamp"},
  velvet:{bg:"#a3161d",ink:"#fbf3e4",acc:"#e8c069",hi:"#fbf3e4",border:"gold",art:"baubles"},
  pine:{bg:"#163d27",ink:"#fbf3e4",acc:"#e8c069",hi:"#e8c069",border:"none",art:"trees"},
  candy:{bg:"#fffaf3",ink:"#c9222a",acc:"#22703d",hi:"#22703d",border:"candy",art:"wreath"},
  kraft:{bg:"#c9a27a",ink:"#2c2418",acc:"#1f5c37",hi:"#a3161d",border:"twine",art:"star"},
  night:{bg:"#0f2236",ink:"#fbf3e4",acc:"#e8c069",hi:"#e8c069",border:"gold",art:"moon"},
  holly:{bg:"#f8f1e4",ink:"#1f5c37",acc:"#c9222a",hi:"#c9222a",border:"thin",art:"holly"},
  mint:{bg:"#d9efe2",ink:"#1f5c37",acc:"#c9222a",hi:"#1f5c37",border:"thin",art:"line"},
  ginger:{bg:"#8a5530",ink:"#fbf3e4",acc:"#fbf3e4",hi:"#f2c9a0",border:"icing",art:"gifts"}
};
const D=[
  {id:"GC-01",cat:"greeting",name:"Santa Mail",t:"santa"},
  {id:"GC-02",cat:"greeting",name:"Red Velvet",t:"velvet"},
  {id:"GC-03",cat:"greeting",name:"Snowy Pines",t:"pine"},
  {id:"GC-04",cat:"greeting",name:"Candy Cane Wreath",t:"candy"},
  {id:"PC-01",cat:"photo",name:"Kraft Polaroid",t:"kraft"},
  {id:"PC-02",cat:"photo",name:"Silent Night",t:"night"},
  {id:"PC-03",cat:"photo",name:"Holly Frame",t:"holly"},
  {id:"PC-04",cat:"photo",name:"Minty Fresh",t:"mint"},
  {id:"IC-01",cat:"invite",name:"Festive Dinner",t:"velvet"},
  {id:"IC-02",cat:"invite",name:"North Pole Post",t:"santa"},
  {id:"IC-03",cat:"invite",name:"Gingerbread Party",t:"ginger"},
  {id:"IC-04",cat:"invite",name:"Starry Night",t:"night"},
  {id:"CB-01",cat:"combo",name:"Santa Mail Set",t:"santa"},
  {id:"CB-02",cat:"combo",name:"Snowy Pines Set",t:"pine"},
  {id:"CB-03",cat:"combo",name:"Holly Set",t:"holly"},
  {id:"CB-04",cat:"combo",name:"Candy Cane Set",t:"candy"}
];

let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const star=(cx,cy,r,f,ri=.45)=>{let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*ri:r;p.push((cx+q*Math.cos(a)).toFixed(1)+","+(cy+q*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(" ")}" fill="${f}"/>`};
const snow=(n,c,y0=0,y1=420)=>{seed=n*7+3;let s="";for(let i=0;i<n;i++){const x=rnd()*300,y=y0+rnd()*(y1-y0),r=1+rnd()*2.4;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c}" opacity="${(.5+rnd()*.5).toFixed(2)}"/>`}return s};
const tree=(cx,by,h,f,top)=>{const w=h*.62;let s="";for(let i=0;i<3;i++){const tt=by-h+i*h*.26,bb=by-h*.18-(2-i)*h*.2+h*.02,ww=w*(.55+i*.22);s+=`<polygon points="${cx},${tt} ${cx-ww/2},${bb} ${cx+ww/2},${bb}" fill="${f}"/>`}s+=`<rect x="${cx-h*.05}" y="${by-h*.2}" width="${h*.1}" height="${h*.2}" fill="#6b4226"/>`;if(top)s+=star(cx,by-h-2,h*.1,top);return s};
const holly=(x,y,s,leaf,berry)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-14 -10 -30 -6 -40 -16 C-34 -2 -20 6 0 0Z" fill="${leaf}"/><path d="M0 0 C10 -14 6 -30 16 -40 C2 -34 -6 -20 0 0Z" fill="${leaf}"/><circle cx="-2" cy="4" r="5" fill="${berry}"/><circle cx="7" cy="2" r="5" fill="${berry}"/><circle cx="2" cy="-5" r="5" fill="${berry}"/></g>`;
const bauble=(x,len,r,f,cap)=>`<line x1="${x}" y1="0" x2="${x}" y2="${len}" stroke="${cap}" stroke-width="1.2"/><rect x="${x-4}" y="${len-2}" width="8" height="6" rx="1" fill="${cap}"/><circle cx="${x}" cy="${len+r+3}" r="${r}" fill="${f}"/><path d="M${x-r*.5} ${len+r*.6} a${r*.6} ${r*.6} 0 0 1 ${r*.5} -${r*.3}" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`;
const gift=(x,y,w,h,f,rb)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/><rect x="${x+w/2-4}" y="${y}" width="8" height="${h}" fill="${rb}"/><rect x="${x}" y="${y+h*.3}" width="${w}" height="7" fill="${rb}"/><path d="M${x+w/2} ${y} c-14 -16 -24 -2 0 0 c14 -16 24 -2 0 0" fill="none" stroke="${rb}" stroke-width="4"/>`;

function border(th,u){
  const b=th.border;
  if(b==="air")return `<defs><pattern id="a${u}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="40" fill="#22703d"/><rect x="20" width="12" height="40" fill="#c9222a"/></pattern></defs><path d="M0 0H300V420H0Z M12 12V408H288V12Z" fill-rule="evenodd" fill="url(#a${u})"/>`;
  if(b==="candy")return `<defs><pattern id="a${u}" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="22" fill="#c9222a"/></pattern></defs><path d="M0 0H300V420H0Z M14 14V406H286V14Z" fill-rule="evenodd" fill="url(#a${u})"/>`;
  if(b==="gold")return `<rect x="12" y="12" width="276" height="396" fill="none" stroke="${th.acc}" stroke-width="1.5"/><rect x="18" y="18" width="264" height="384" fill="none" stroke="${th.acc}" stroke-width=".8"/>`;
  if(b==="thin")return `<rect x="14" y="14" width="272" height="392" rx="6" fill="none" stroke="${th.ink}" stroke-width="1.2" stroke-dasharray="5 5"/>`;
  if(b==="twine")return `<path d="M0 60 C80 40 220 80 300 52" stroke="#f2e7d5" stroke-width="2" fill="none" stroke-dasharray="7 4"/>`;
  if(b==="icing")return `<path d="M10 14 ${Array.from({length:14},(_,i)=>`q10 12 20 0`).join(" ")}" transform="translate(0 0)" stroke="#fbf3e4" stroke-width="4" fill="none"/><path d="M10 406 ${Array.from({length:14},()=>`q10 -12 20 0`).join(" ")}" stroke="#fbf3e4" stroke-width="4" fill="none"/>`;
  return "";
}

function art(th,small){
  const a=th.art,k=small?.62:1;
  if(a==="stamp")return `<g transform="translate(${small?150-60:150-80} ${small?40:44}) scale(${k})"><rect x="0" y="0" width="160" height="110" fill="none" stroke="#c9222a" stroke-width="4" stroke-dasharray="2 4"/><rect x="10" y="10" width="140" height="90" fill="#f8f1e4" stroke="#c9222a" stroke-width="2"/>${tree(110,92,72,"#22703d","#e8b23a")}<text x="22" y="46" font-family="Archivo Black" font-size="18" fill="#c9222a">SANTA</text><text x="22" y="70" font-family="Archivo Black" font-size="18" fill="#c9222a">MAIL</text></g>${small?"":`<g stroke="#22703d" stroke-width="2" fill="none" opacity=".8">${[0,1,2,3].map(i=>`<path d="M40 ${178+i*9} q30 -8 60 0 t60 0 t60 0 t60 0"/>`).join("")}</g>`}`;
  if(a==="baubles")return `<line x1="0" y1="0" x2="300" y2="0" stroke="${th.acc}" stroke-width="3"/>${bauble(70,50*k,20*k,"#e8c069",th.acc)}${bauble(130,90*k,26*k,"#1f5c37",th.acc)}${bauble(190,40*k,18*k,"#fbf3e4",th.acc)}${bauble(240,80*k,22*k,"#e8c069",th.acc)}${snow(24,"#fbf3e4",20,small?150:230)}`;
  if(a==="trees")return `${snow(60,"#fbf3e4",14,406)}<path d="M0 ${small?150:215} Q150 ${small?120:180} 300 ${small?150:210} V${small?170:240} H0Z" fill="#fbf3e4"/>${tree(150,small?140:200,small?100:150,"#2f8a52","#e8c069")}${tree(80,small?150:210,small?60:90,"#25744a")}${tree(222,small?150:210,small?66:100,"#25744a")}`;
  if(a==="wreath"){let s="";for(let i=0;i<22;i++){const g=i*Math.PI*2/22,r=small?46:66;s+=`<circle cx="${150+r*Math.cos(g)}" cy="${(small?100:128)+r*Math.sin(g)}" r="${small?13:18}" fill="${i%2?"#22703d":"#2f8a52"}"/>`}for(let i=0;i<9;i++){const g=i*Math.PI*2/9+.3,r=small?46:66;s+=`<circle cx="${150+r*Math.cos(g)}" cy="${(small?100:128)+r*Math.sin(g)}" r="4.5" fill="#c9222a"/>`}const by=small?100+46:128+66;return s+`<path d="M150 ${by} l-24 -12 v24z M150 ${by} l24 -12 v24z" fill="#c9222a"/><circle cx="150" cy="${by}" r="6" fill="#a3161d"/>`;}
  if(a==="star")return `${star(150,small?80:110,small?34:52,"#fbf3e4",.42)}${star(150,small?80:110,small?24:38,th.hi,.42)}${snow(30,"#fbf3e4",20,small?150:220)}`;
  if(a==="moon")return `${snow(70,"#fbf3e4",18,402)}<circle cx="220" cy="${small?70:90}" r="${small?24:34}" fill="#e8c069"/><circle cx="232" cy="${small?62:80}" r="${small?22:32}" fill="${th.bg}"/>${star(80,small?60:80,10,"#e8c069")}${star(120,small?100:140,6,"#e8c069")}`;
  if(a==="holly")return `${holly(54,58,small?.9:1.2,"#1f5c37","#c9222a")}${holly(246,362,small?.9:1.2,"#1f5c37","#c9222a")}`;
  if(a==="line")return `<g fill="none" stroke="#1f5c37" stroke-width="3" stroke-linejoin="round"><path d="M150 ${small?34:44} L110 ${small?94:124} H130 L96 ${small?150:194} H204 L170 ${small?94:124} H190Z"/></g>${star(150,small?30:40,10,"#c9222a")}${[[128,small?110:146],[170,small?126:166],[140,small?140:180],[162,small?96:120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#c9222a"/>`).join("")}`;
  if(a==="gifts")return `${snow(30,"#fbf3e4",20,180)}${gift(70,small?90:120,70,small?56:80,"#c9222a","#fbf3e4")}${gift(150,small?70:96,80,small?76:104,"#1f5c37","#e8c069")}`;
  return "";
}

function face(th,kind,u){
  let s=`<rect width="300" height="420" fill="${th.bg}"/>`+border(th,u);
  const ink=th.ink,hi=th.hi;
  if(kind==="greeting"){
    s+=art(th,false);
    s+=`<text x="150" y="285" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="600" font-size="34" fill="${hi}">Merry</text><text x="150" y="330" text-anchor="middle" font-family="Archivo Black" font-size="38" fill="${ink}">CHRISTMAS</text><text x="150" y="358" text-anchor="middle" font-family="Montserrat" font-size="11" fill="${ink}" opacity=".85">Wishing you joy, peace and love</text><text x="150" y="384" text-anchor="middle" font-family="Lora" font-style="italic" font-size="13" fill="${hi}">with love, the Silva family</text>`;
  }else if(kind==="photo"){
    if(th.art==="moon"||th.art==="star")s+=snow(50,"#fbf3e4",14,406);
    s+=`<g transform="rotate(-3 150 150)"><rect x="46" y="40" width="208" height="214" fill="#fff" stroke="#00000018"/><defs><linearGradient id="p${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5d9a8"/><stop offset="1" stop-color="#e79a6b"/></linearGradient></defs><rect x="58" y="52" width="184" height="168" fill="url(#p${u})"/><circle cx="118" cy="122" r="20" fill="#7a4b3a"/><path d="M80 220 q38 -70 76 0z" fill="#7a4b3a"/><circle cx="186" cy="132" r="17" fill="#5a3a2c"/><path d="M152 220 q34 -60 68 0z" fill="#5a3a2c"/><text x="150" y="243" text-anchor="middle" font-family="Montserrat" font-size="9" fill="#888">your photo here</text></g>`;
    if(th.art==="holly")s+=holly(250,52,.9,"#1f5c37","#c9222a");
    if(th.art==="line")s+=star(250,48,14,"#c9222a");
    if(th.border==="twine")s+=`<rect x="140" y="20" width="20" height="40" fill="#f2e7d5" opacity=".8" transform="rotate(-3 150 40)"/>`;
    s+=`<text x="150" y="308" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="600" font-size="26" fill="${hi}">Merry Christmas</text><text x="150" y="340" text-anchor="middle" font-family="Archivo Black" font-size="20" fill="${ink}">FROM OUR FAMILY</text><text x="150" y="364" text-anchor="middle" font-family="Montserrat" font-size="11" fill="${ink}" opacity=".85">to yours · 2026</text><text x="150" y="388" text-anchor="middle" font-family="Lora" font-style="italic" font-size="13" fill="${hi}">Nimal, Dilini and Kavi</text>`;
  }else{
    s+=art(th,true);
    s+=`<text x="150" y="204" text-anchor="middle" font-family="Lora" font-style="italic" font-weight="600" font-size="20" fill="${hi}">You're invited to our</text><text x="150" y="244" text-anchor="middle" font-family="Archivo Black" font-size="34" fill="${ink}">CHRISTMAS</text><text x="150" y="278" text-anchor="middle" font-family="Archivo Black" font-size="34" fill="${ink}">PARTY</text><line x1="90" x2="210" y1="296" y2="296" stroke="${hi}" stroke-width="1.5"/><text x="150" y="320" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="12" fill="${ink}">THURSDAY · 24 DECEMBER</text><text x="150" y="340" text-anchor="middle" font-family="Montserrat" font-size="12" fill="${ink}" opacity=".9">7.00 pm onwards</text><text x="150" y="360" text-anchor="middle" font-family="Montserrat" font-size="11" fill="${ink}" opacity=".85">12 Lotus Lane, Colombo</text><text x="150" y="386" text-anchor="middle" font-family="Lora" font-style="italic" font-size="13" fill="${hi}">RSVP to Dilini</text>`;
  }
  return s;
}

const svgCard=(d,u)=>{const th=T[d.t];
  if(d.cat==="combo")return `<svg viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${d.name} combo preview"><rect width="300" height="420" fill="#efe3cf"/><g transform="translate(16 54) rotate(-7 75 105) scale(.62)"><rect width="300" height="420" fill="#0003" transform="translate(6 8)"/>${face(th,"invite",u+"i")}</g><g transform="translate(104 126) rotate(6 75 105) scale(.6)"><rect width="300" height="420" fill="#0003" transform="translate(6 8)"/>${face(th,"greeting",u+"g")}</g><text x="20" y="34" font-family="Archivo Black" font-size="15" fill="#c9222a">INVITE + GREETING</text></svg>`;
  return `<svg viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${d.name} preview">${face(th,d.cat,u)}</svg>`;
};
const rs=n=>"Rs. "+n;

// hero fan
document.getElementById("fan").innerHTML=[D[1],D[0],D[9]].map((d,i)=>svgCard(d,"h"+i)).join("")+`<svg class="seal" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#f8f1e4" stroke="#c9222a" stroke-width="3"/><circle cx="60" cy="60" r="44" fill="none" stroke="#c9222a" stroke-width="1.5"/><defs><path id="sc" d="M60 60 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0"/></defs><text font-family="Archivo Black" font-size="10.5" fill="#c9222a" letter-spacing="1.5"><textPath href="#sc">CLOVER STUDIO ★ CHRISTMAS SPECIAL ★</textPath></text><text x="60" y="58" text-anchor="middle" font-family="Archivo Black" font-size="15" fill="#c9222a">100%</text><text x="60" y="76" text-anchor="middle" font-family="Archivo Black" font-size="13" fill="#c9222a">CUSTOM</text></svg>`;

// prices
document.getElementById("plist").innerHTML=Object.entries(CATS).map(([k,c])=>`<button class="price" data-go="${k}"><b>${c.label.toUpperCase()}</b><strong>${rs(c.price)}</strong><span>${c.desc}</span></button>`).join("");

// tabs + grid
let cur="all";
const tabs=document.getElementById("tabs"),grid=document.getElementById("grid");
const tabList=[["all","All designs"],...Object.entries(CATS).map(([k,c])=>[k,c.label.replace(": invite + greeting"," sets").replace(" card","s").replace("Photo greetings","Photo cards")])];
function renderTabs(){tabs.innerHTML=tabList.map(([k,l])=>`<button data-tab="${k}" aria-pressed="${k===cur}">${l}</button>`).join("")}
function renderGrid(){grid.innerHTML=D.filter(d=>cur==="all"||d.cat===cur).map(d=>`<article class="item"><button class="pv" data-open="${d.id}" aria-label="Preview ${d.name}">${svgCard(d,d.id)}</button><div class="meta"><div><h3>${d.name}</h3><small>${d.id} · ${CATS[d.cat].label}</small></div><b>${rs(CATS[d.cat].price)}</b></div><button class="btn btn-green" data-open="${d.id}">Choose this design</button></article>`).join("")}
function setTab(k){cur=k;renderTabs();renderGrid();try{localStorage.setItem("cs-tab",k)}catch(e){}}
try{const s=localStorage.getItem("cs-tab");if(s&&(s==="all"||CATS[s]))cur=s}catch(e){}
renderTabs();renderGrid();
tabs.addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)setTab(b.dataset.tab)});
tabs.addEventListener("keydown",e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const ks=tabList.map(t=>t[0]);let i=ks.indexOf(cur)+(e.key==="ArrowRight"?1:-1);i=(i+ks.length)%ks.length;setTab(ks[i]);tabs.querySelector(`[data-tab="${ks[i]}"]`).focus()});
document.getElementById("plist").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b)return;setTab(b.dataset.go);document.getElementById("designs").scrollIntoView({behavior:"smooth"})});

// dialog
const dlg=document.getElementById("dlg"),$=i=>document.getElementById(i);
let sel=null;
function open(id){sel=D.find(d=>d.id===id);if(!sel)return;
  $("dBig").innerHTML=svgCard(sel,"big");$("dTitle").textContent=sel.name;$("dCode").textContent=`${sel.id} · ${CATS[sel.cat].label} · ${rs(CATS[sel.cat].price)}`;
  const inv=sel.cat==="invite"||sel.cat==="combo";$("evt").style.display=inv?"":"none";$("photoTip").style.display=sel.cat==="photo"?"":"none";
  $("ok").textContent="";$("orderText").style.display="none";update();
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)open(b.dataset.open)});
$("dClose").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
function order(){if(!sel)return"";const v=i=>$(i).value.trim();const inv=sel.cat==="invite"||sel.cat==="combo";
  let t=`Hi Clover Studio! I'd like to order:\nDesign: ${sel.id} ${sel.name}\nType: ${CATS[sel.cat].label} (${rs(CATS[sel.cat].price)})\n`;
  if(v("fName"))t+=`My name: ${v("fName")}\n`;if(v("fTo"))t+=`Names on card: ${v("fTo")}\n`;
  if(inv){if(v("fEvent"))t+=`Event: ${v("fEvent")}\n`;if(v("fWhen"))t+=`Date and time: ${v("fWhen")}\n`;if(v("fVenue"))t+=`Venue: ${v("fVenue")}\n`}
  if(v("fMsg"))t+=`Message: ${v("fMsg")}\n`;if(sel.cat==="photo")t+=`I'll send my photo here.\n`;return t.trim()}
function update(){$("mail").href="mailto:thirandiadikaram@gmail.com?subject="+encodeURIComponent("Christmas order "+(sel?sel.id:""))+"&body="+encodeURIComponent(order())}
$("oform").addEventListener("input",update);
$("oform").addEventListener("submit",async e=>{e.preventDefault();const t=order();$("orderText").textContent=t;
  let copied=false;try{await navigator.clipboard.writeText(t);copied=true}catch(err){}
  $("orderText").style.display="block";
  $("ok").textContent=copied?"Order copied. Paste it in your Instagram DM to @cloverstudio.lk.":"Copy the order below and send it to @cloverstudio.lk.";
  const a=document.createElement("a");a.href="https://ig.me/m/cloverstudio.lk";a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()});
});
