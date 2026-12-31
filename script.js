// Target: 1 January 2027, 12:01 AM Bangladesh time (UTC+6).
const target = Date.UTC(2026,11,31,18,1,0);
function tick(){let t=target-Date.now();if(t<=0){['days','hours','minutes','seconds'].forEach(id=>document.getElementById(id).textContent='00');document.getElementById('newYearMessage').hidden=false;return;}let v=[Math.floor(t/86400000),Math.floor(t%86400000/3600000),Math.floor(t%3600000/60000),Math.floor(t%60000/1000)];['days','hours','minutes','seconds'].forEach((id,i)=>document.getElementById(id).textContent=String(v[i]).padStart(2,'0'));}tick();setInterval(tick,1000);
document.getElementById('surpriseButton').onclick=()=>document.getElementById('surpriseText').hidden=false;
// Gentle original piano-like tones, generated locally. Press Play to start.
let audio=null,timer=null,index=0,playing=false;const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];
function note(freq){const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.0001,audio.currentTime);g.gain.exponentialRampToValueAtTime(.045,audio.currentTime+.04);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.72);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.75);}
function play(){if(!audio)audio=new(window.AudioContext||window.webkitAudioContext)();audio.resume();playing=true;document.getElementById('musicToggle').textContent='Ⅱ Pause Music';const run=()=>{if(playing){note(notes[index%notes.length]);if(index%4===0)note(notes[(index+2)%notes.length]/2);index++;}};run();timer=setInterval(run,650);}
function pause(){playing=false;clearInterval(timer);document.getElementById('musicToggle').textContent='♫ Play Music';}
document.getElementById('musicToggle').onclick=()=>playing?pause():play();
// Decorative firework particles.
const c=document.getElementById('fireworks'),x=c.getContext('2d');let ps=[];function size(){c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}onresize=size;size();
function burst(){let a=Math.random()*innerWidth,b=50+Math.random()*innerHeight*.45;for(let i=0;i<24;i++){let q=Math.PI*2*i/24,s=1+Math.random()*2;ps.push({x:a,y:b,vx:Math.cos(q)*s,vy:Math.sin(q)*s,l:50});}}setInterval(burst,1900);
function draw(){x.clearRect(0,0,innerWidth,innerHeight);ps=ps.filter(p=>p.l>0);for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.vy+=.01;p.l--;x.globalAlpha=p.l/50;x.fillStyle='#f5c879';x.beginPath();x.arc(p.x,p.y,1.5,0,Math.PI*2);x.fill()}x.globalAlpha=1;requestAnimationFrame(draw)}draw();