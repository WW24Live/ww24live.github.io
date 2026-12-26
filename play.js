const QS=[
 {q:"A baby puffin is called a puffling",a:"TRUE",why:"And a group of puffins can be called a circus!",src:"Wikipedia",url:"https://en.wikipedia.org/wiki/Puffin",img:"puffin",pos:"50% 40%",mpos:"32%",by:"Brian Gratwicke"},
 {q:"Goldfish forget everything in three seconds",a:"FALSE",why:"They can remember things for weeks, months and even years.",src:"Live Science",url:"https://www.livescience.com/goldfish-memory.html",img:"goldfish",pos:"50% 50%",mpos:"50%",by:"sarabethadk"},
 {q:"An octopus has three hearts",a:"TRUE",why:"Two pump blood through the gills. The third looks after the rest of the body.",src:"Natural History Museum",url:"https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html",img:"octopus",pos:"50% 45%",mpos:"50%",by:"Ratha Grimes"}
];
const $=s=>document.querySelector(s),stage=$('.stage'),line=$('.tremor');
let i=0,right=0;
// the earthquake line: calm at first, with one jolt for every question you've played
function tremor(jolts){const W=1680,at=[.2,.5,.8],up=[],dn=[];
 for(let x=0,k=0;x<=W;x+=7,k++){let a=1.2+Math.abs(Math.sin(k*12.9898)*43758.5453%1)*1.6;
  at.slice(0,jolts).forEach(c=>{const d=Math.abs(x/W-c)*W/62;a+=24*Math.exp(-d*d*2.2)});
  const y=32+(k%2?1:-1)*a;up.push(x+' '+(y-2).toFixed(1));dn.unshift(x+' '+(y+2).toFixed(1))}
 line.innerHTML=`<svg viewBox="0 0 ${W} 64" preserveAspectRatio="none"><path d="M0 -2H${W}V0L${up.reverse().join('L')}L0 -2Z"/><path d="M0 66H${W}L${dn.join('L')}L0 66Z"/></svg>`}
tremor(0);
function show(){const d=QS[i];stage.classList.remove('done');
 for(const h of document.querySelectorAll('.half')){h.style.setProperty('--img',`url(img/${d.img}.webp)`);h.style.setProperty('--pos',d.pos);h.style.setProperty('--mpos',d.mpos)}
 $('#q').textContent=d.q;$('.pc').textContent=`Photo: ${d.by} / CC BY 2.0`}
function answer(pick){const d=QS[i],ok=pick===d.a;right+=ok;
 $('#you').textContent=ok?'You got it! The answer is':'Good try! The answer is';
 $('#word').textContent=d.a+'!';$('#why').textContent=d.why;$('#src').textContent=d.src;$('#src').href=d.url;
 $('#next').textContent=i<QS.length-1?'Next question':`You got ${right} out of ${QS.length}. Play again?`;
 stage.classList.add('done');
 setTimeout(()=>tremor(i+1),500);
 setTimeout(()=>$('#next').focus({preventScroll:true}),700)}
document.querySelectorAll('.btns button').forEach(b=>b.onclick=()=>answer(b.value));
$('#next').onclick=()=>{i++;if(i===QS.length){i=0;right=0;tremor(0)}show();$('.btns button').focus({preventScroll:true})};
QS.slice(1).forEach(d=>{new Image().src=`img/${d.img}.webp`});
