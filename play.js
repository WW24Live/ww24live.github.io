const QS=[
 {q:"A baby puffin is called a puffling",a:"TRUE",why:"And a group of puffins can be called a circus!",src:"Wikipedia",url:"https://en.wikipedia.org/wiki/Puffin"},
 {q:"Goldfish forget everything in three seconds",a:"FALSE",why:"They can remember things for weeks, months and even years.",src:"Live Science",url:"https://www.livescience.com/goldfish-memory.html"},
 {q:"An octopus has three hearts",a:"TRUE",why:"Two pump blood through the gills. The third looks after the rest of the body.",src:"Natural History Museum",url:"https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html"}
];
// your chicken grows with each right answer, and goes back to a chick after a wrong one
const GROW=['chick','hen','rooster','pirate'],$=s=>document.querySelector(s),box=$('.go');
let i=0,run=0,right=0;
function show(){box.classList.remove('done');$('#q').textContent=QS[i].q;$('#me').src=`img/${GROW[run]}.webp`}
function answer(pick){const d=QS[i],ok=pick===d.a;run=ok?run+1:0;right+=ok;
 $('#r').textContent=ok?`${d.a}! You get to eat!`:`It's ${d.a}. You're dinner!`;$('#w').textContent=d.why;$('#src').textContent=d.src;$('#src').href=d.url;
 $('#me').src=`img/${ok?GROW[run]:'roast'}.webp`;$('#next').textContent=i<QS.length-1?'Next question':`You got ${right} out of ${QS.length}. Play again?`;
 box.classList.add('done');$('#next').focus({preventScroll:true})}
document.querySelectorAll('.pick button').forEach(b=>b.onclick=()=>answer(b.value));
$('#next').onclick=()=>{if(++i===QS.length)i=run=right=0;show();$('.pick button').focus({preventScroll:true})};
show();
