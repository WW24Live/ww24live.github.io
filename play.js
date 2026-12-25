const QS=[
 {q:"Reindeer eyes change colour in winter",a:"TRUE",why:"Gold in summer, deep blue in winter. It helps them see in the dark.",src:"University College London",url:"https://www.ucl.ac.uk/news/2022/jul/opinion-how-reindeer-eyes-transform-winter-give-them-twilight-vision",img:"reindeer",pos:"50% 78%",mpos:"62%",by:"Jean"},
 {q:"Goldfish forget everything in three seconds",a:"FALSE",why:"They can remember things for weeks, months and even years.",src:"Live Science",url:"https://www.livescience.com/goldfish-memory.html",img:"goldfish",pos:"50% 50%",mpos:"50%",by:"sarabethadk"},
 {q:"An octopus has three hearts",a:"TRUE",why:"Two pump blood through the gills. The third looks after the rest of the body.",src:"Natural History Museum",url:"https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html",img:"octopus",pos:"50% 45%",mpos:"50%",by:"Ratha Grimes"}
];
const $=s=>document.querySelector(s),stage=$('.stage'),bulbs=$('.bulbs');
let i=0,right=0;
const COL=['#FF3B4E','#FFC24A','#4CE08A','#6EC6FF'];
let s='<path d="M0 8'+Array.from({length:12},(_,k)=>`Q${k*140+70} 34 ${k*140+140} 8`).join('')+'" fill="none" stroke="#1b6b50" stroke-width="3"/>';
for(let k=0;k<36;k++){const x=k*46.6+20,t=(x%140)/140,y=8+52*t*(1-t);s+=`<g><circle cx="${x}" cy="${y+11}" r="17" fill="${COL[k%4]}" opacity=".25"/><ellipse cx="${x}" cy="${y+11}" rx="6" ry="9" fill="${COL[k%4]}"/></g>`}
bulbs.innerHTML=s;
function show(){const d=QS[i];stage.classList.remove('done');
 for(const h of document.querySelectorAll('.half')){h.style.setProperty('--img',`url(img/${d.img}.webp)`);h.style.setProperty('--pos',d.pos);h.style.setProperty('--mpos',d.mpos)}
 $('#q').textContent=d.q;$('.pc').textContent=`Photo: ${d.by} / CC BY 2.0`}
function answer(pick){const d=QS[i],ok=pick===d.a;right+=ok;
 $('#you').textContent=ok?'You got it! The answer is':'Good try! The answer is';
 $('#word').textContent=d.a+'!';$('#why').textContent=d.why;$('#src').textContent=d.src;$('#src').href=d.url;
 $('#next').textContent=i<QS.length-1?'Next question':`You got ${right} out of ${QS.length}. Play again?`;
 stage.classList.add('done');
 [...bulbs.querySelectorAll('g')].forEach((g,k)=>{if(k%QS.length<=i)setTimeout(()=>g.classList.add('on'),500+k*18)});
 setTimeout(()=>$('#next').focus({preventScroll:true}),700)}
document.querySelectorAll('.btns button').forEach(b=>b.onclick=()=>answer(b.value));
$('#next').onclick=()=>{i++;if(i===QS.length){i=0;right=0;bulbs.querySelectorAll('g').forEach(g=>g.classList.remove('on'))}show();$('.btns button').focus({preventScroll:true})};
QS.slice(1).forEach(d=>{new Image().src=`img/${d.img}.webp`});
