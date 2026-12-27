const $ = (s, root=document) => root.querySelector(s);
const screens = [...document.querySelectorAll('.screen')];
const effects = $('#effects');
let gameTimer = null, score = 0, candleDone = false, gameDone = false, magicDone = false;

function showScreen(id){
  screens.forEach(s=>s.classList.toggle('active',s.id===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
function burst(x,y,items=['♡','✦','🌸','✨','🎀'],count=24){
  for(let i=0;i<count;i++){
    const el=document.createElement('span'); el.className='particle';
    el.textContent=items[Math.floor(Math.random()*items.length)];
    el.style.left=x+'px';el.style.top=y+'px';
    el.style.setProperty('--dx',(Math.random()*300-150)+'px');
    el.style.setProperty('--dy',(Math.random()*300-150)+'px');
    el.style.setProperty('--dur',(0.8+Math.random()*1.1)+'s');
    effects.appendChild(el);setTimeout(()=>el.remove(),2100);
  }
}
function centerBurst(items,count){burst(innerWidth/2,innerHeight/2,items,count)}
function goToGift(){showScreen('giftScreen');centerBurst(['♡','✦','🎀','🌷'],25)}

$('#passwordForm').addEventListener('submit',e=>{
  e.preventDefault();
  const input=$('#passwordInput'), msg=$('#passwordMessage'), bunny=$('#loginBunny');
  if(input.value==='28122007'){
    msg.textContent='Yaaay! You found the secret! ♡';
    bunny.textContent='🐰💗';burst(innerWidth/2,innerHeight/2,['💗','🎀','✨','🌸'],35);
    document.querySelector('.login-card').classList.add('unlocking');
    setTimeout(goToGift,950);
  }else{
    msg.textContent='Eitsss, salah! Coba lagi dong! ♡';
    input.value='';input.focus();bunny.textContent='🐰';
    document.querySelector('.login-card').animate([{transform:'translateX(0)'},{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'translateX(-6px)'},{transform:'translateX(0)'}],{duration:420});
  }
});
const giftButton=$('#giftButton');
function openGift(){
  if(giftButton.classList.contains('opening'))return;
  giftButton.classList.add('opening');
  burst(innerWidth/2,innerHeight*.48,['🌸','💗','✦','🎀','✨','🦋'],55);
  setTimeout(()=>{showScreen('letterScreen');revealLetter()},1050);
}
giftButton.addEventListener('click',openGift);$('#tapGift').addEventListener('click',openGift);

function revealLetter(){
  const lines=[...document.querySelectorAll('.type-line')];
  lines.forEach((line,i)=>setTimeout(()=>line.classList.add('revealed'),500+i*620));
  setTimeout(()=>$('#letterActions').classList.add('visible'),500+lines.length*620);
}
$('#hugButton').addEventListener('click',()=>{
  const pop=$('#hugPop');pop.classList.add('show');burst(innerWidth/2,innerHeight/2,['♡','💗','🐾'],24);
  setTimeout(()=>pop.classList.remove('show'),1800);
});
$('#sparkleButton').addEventListener('click',()=>centerBurst(['✧','✨','⭐','♡'],65));
$('#nextSurprise').addEventListener('click',()=>{showScreen('surpriseScreen');centerBurst(['🌷','♡','✦'],18)});

$('#magicButton').addEventListener('click',()=>{
  magicDone=true;$('#magicResult').textContent='You are magical! ♡';
  for(let i=0;i<4;i++)setTimeout(()=>burst(Math.random()*innerWidth,innerHeight-30,['🌸','🌷','💗','✦'],16),i*170);
  checkComplete();
});
function spawnCatch(){
  if(score>=10)return;
  const area=$('#catchArea');const old=area.querySelector('.catch-start');if(old)old.remove();
  const item=document.createElement('button');item.className='catch-item';
  item.textContent=['💗','🌸','⭐','♡'][Math.floor(Math.random()*4)];
  item.style.left=(5+Math.random()*78)+'%';item.style.top='-28px';
  item.addEventListener('click',()=>{
    if(item.dataset.caught)return;item.dataset.caught='1';score++;
    $('#score').textContent=score;const r=item.getBoundingClientRect();burst(r.left,r.top,['✦','♡','✨'],7);item.remove();
    if(score>=10){clearInterval(gameTimer);gameDone=true;$('#gameResult').textContent='YAYYY! YOU COLLECTED 10 HEARTS! You deserve all the love in this world! ♡';checkComplete()}
  });
  area.appendChild(item);setTimeout(()=>item.remove(),2900);
}
$('#startGame').addEventListener('click',()=>{
  if(gameDone)return;
  score=0;$('#score').textContent=score;$('#gameResult').textContent='';
  $('#catchArea').innerHTML='';clearInterval(gameTimer);spawnCatch();gameTimer=setInterval(spawnCatch,650);
});
$('#blowButton').addEventListener('click',()=>{
  if(candleDone)return;candleDone=true;$('#flame').classList.add('out');
  document.body.classList.add('wish-dim');
  $('#wishResult').textContent='May all your wishes come true! ✨';
  burst(innerWidth/2,innerHeight/2,['💗','⭐','✨','♡','🎆'],45);
  setTimeout(()=>document.body.classList.remove('wish-dim'),650);
  checkComplete();
});
function checkComplete(){
  if(magicDone&&gameDone&&candleDone)$('#toFinal').disabled=false;
}
$('#toFinal').addEventListener('click',()=>{if(!$('#toFinal').disabled){showScreen('finalScreen');startFinalMagic()}});
function startFinalMagic(){
  for(let i=0;i<5;i++)setTimeout(()=>burst(Math.random()*innerWidth,Math.random()*innerHeight,['🌸','♡','✨','🦋','🎀'],15),i*250);
}
$('#replayButton').addEventListener('click',()=>{
  clearInterval(gameTimer);score=0;gameDone=false;magicDone=false;candleDone=false;
  $('#score').textContent='0';$('#magicResult').textContent='';$('#gameResult').textContent='';$('#wishResult').textContent='';
  $('#catchArea').innerHTML='<span class="catch-start">Ready, set, catch! ♡</span>';
  $('#flame').classList.remove('out');$('#toFinal').disabled=true;
  $('#passwordInput').value='';$('#passwordMessage').textContent='';$('#loginBunny').textContent='🐰';
  document.querySelector('.login-card').classList.remove('unlocking');
  giftButton.classList.remove('opening');
  document.querySelectorAll('.type-line').forEach(el=>el.classList.remove('revealed'));
  $('#letterActions').classList.remove('visible');showScreen('passwordScreen');
});
/* A restrained layer of floating decorative sparkles; no media or audio. */
setInterval(()=>{
  if(document.hidden)return;
  const el=document.createElement('span');el.className='ambient-bit';
  el.textContent=['✦','♡','✧','·'][Math.floor(Math.random()*4)];
  el.style.left=Math.random()*100+'vw';el.style.animationDuration=(6+Math.random()*5)+'s';
  $('#ambient').appendChild(el);setTimeout(()=>el.remove(),11500);
},900);
