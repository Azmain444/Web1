/* ===============
  EVERYTHING Bee version:
  - cycles CSS -> Hybrid -> Three (or user-selected)
  - loader -> bee entrance -> CTA -> typing view -> 10s timer
  =============== */

const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const hackerText = document.getElementById('hackerText');
const splash = document.getElementById('splash');
const typingView = document.getElementById('typingView');
const ctaBtn = document.getElementById('ctaBtn');
const beeBubble = document.getElementById('beeBubble');

const cssBee = document.getElementById('cssBee');
const hybridBee = document.getElementById('hybridBee');
const threeWrap = document.getElementById('threeBeeWrap');
const threeCanvas = document.getElementById('threeCanvas');
const beeModeSelect = document.getElementById('beeModeSelect');

const typedLine = document.getElementById('typedLine');
const caret = document.getElementById('caret');
const keyboard = document.getElementById('keyboard');
const timerWrap = document.getElementById('timerWrap');
const timerValue = document.getElementById('timerValue');

const messages = [
  "checking modules... ok",
  "allocating GPU cores",
  "loading shaders",
  "authenticating hive-net",
  "decrypting wing-propulsion",
  "calibrating neon-lights",
  "finalizing launch sequence"
];

const profileText = `Hii This Website Was Made By Azmain. Here are somethings about myself

My favourite colour is Green & Blue. My favourite games is Minecraft, Call Of Duty Mobile, Clash Of Clans. My favourite sports are Football.
I love to eat Pizza🍕.

My social account:

FB: Azmain Ahmed
Insta: ironshade_444
Github: Azmain Ahmed
Medium.com: Azmain Ahmed
Threads: jesryzerox
Discord: azmain444
Telegram: @azmain444
Whatsapp: +88017********

All are some info of myself`;

/* ---------- loader ---------- */
let loaderProgress = 0;
function startLoader(){
  const interval = setInterval(()=>{
    loaderProgress += Math.random() * 8 + 3;
    if(loaderProgress >= 100){
      loaderProgress = 100;
      clearInterval(interval);
      progressBar.style.width = '100%';
      progressText.textContent = '100%';
      setTimeout(()=> startBeeSequence(), 700);
    } else {
      progressBar.style.width = loaderProgress.toFixed(0) + '%';
      progressText.textContent = Math.floor(loaderProgress) + '%';
      hackerText.textContent = messages[Math.floor(Math.random()*messages.length)] + " • " + Math.floor(Math.random()*0xFFFF).toString(16);
    }
  }, 220);
}

/* ---------- bee control ---------- */
let cycleInterval = null;
let currentMode = 'all';
let cycleOrder = ['css','hybrid','three'];
let cycleIndex = 0;

beeModeSelect.addEventListener('change', (e)=>{
  currentMode = e.target.value;
});

function showActor(name){
  // hide all
  [cssBee, hybridBee, threeWrap].forEach(el=>{ el.style.opacity = '0'; el.style.pointerEvents='none'; });
  if(name === 'css') { cssBee.style.opacity='1'; cssBee.style.pointerEvents='auto'; cssBee.classList.add('flap'); }
  if(name === 'hybrid'){ hybridBee.style.opacity='1'; hybridBee.style.pointerEvents='auto'; hybridBee.classList.add('fly'); }
  if(name === 'three'){ threeWrap.style.opacity='1'; threeWrap.style.pointerEvents='auto'; }
}

/* start sequence (depending on selection) */
function startBeeSequence(){
  if(currentMode === 'css'){
    showActor('css');
    finalizeBeeEntrance();
  } else if(currentMode === 'hybrid'){
    showActor('hybrid');
    finalizeBeeEntrance();
  } else if(currentMode === 'three'){
    showActor('three');
    finalizeBeeEntrance();
  } else {
    // cycle all modes every 2.6s then stop on last
    cycleIndex = 0;
    showActor(cycleOrder[cycleIndex]);
    cycleInterval = setInterval(()=>{
      cycleIndex++;
      if(cycleIndex >= cycleOrder.length){
        clearInterval(cycleInterval);
        // keep last mode visible
        showActor(cycleOrder[cycleOrder.length-1]);
        finalizeBeeEntrance();
      } else {
        showActor(cycleOrder[cycleIndex]);
      }
    }, 2600);
  }
}

/* bee movement + show bubble */
function finalizeBeeEntrance(){
  // subtle scale/float in
  const actor = document.querySelector('.bee-actor[style*="opacity: 1"], .bee-actor[style*="opacity:1"]');
  // show bubble after short delay
  setTimeout(()=> {
    beeBubble.classList.remove('hidden');
    beeBubble.animate([{transform:'translateY(6px)'},{transform:'translateY(0)'}],{duration:600,iterations:Infinity,direction:'alternate'});
  }, 700);
}

/* ---------- Three.js mini bee (primitive) ---------- */
let threeReady = false;
let threeScene, threeCamera, threeRenderer, threeMesh, wingL, wingR, light;
function initThree(){
  try {
    const W = threeCanvas.clientWidth || 180;
    const H = threeCanvas.clientHeight || 180;
    threeRenderer = new THREE.WebGLRenderer({canvas: threeCanvas, alpha:true, antialias:true});
    threeRenderer.setSize(W,H);
    threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    threeScene = new THREE.Scene();
    threeCamera = new THREE.PerspectiveCamera(50, W/H, 0.1, 1000);
    threeCamera.position.set(0,0,80);

    // bee body
    const bodyGeo = new THREE.SphereGeometry(12, 28, 28);
    const bodyMat = new THREE.MeshStandardMaterial({color:0xffd54a, metalness:0.2, roughness:0.4});
    threeMesh = new THREE.Mesh(bodyGeo, bodyMat);
    threeScene.add(threeMesh);

    // stripes (simple)
    for(let i=0;i<3;i++){
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(18,6,1.5), new THREE.MeshStandardMaterial({color:0x111111}));
      stripe.position.set(-6 + i*6,0,10); stripe.rotation.set(0,0.2,0);
      threeMesh.add(stripe);
    }

    // wings (transparent)
    const wingGeo = new THREE.PlaneGeometry(30,18);
    const wingMat = new THREE.MeshStandardMaterial({color:0xffffff, transparent:true, opacity:0.85, side:THREE.DoubleSide});
    wingL = new THREE.Mesh(wingGeo, wingMat); wingL.position.set(-10,8,0); wingL.rotation.set(0,0.6,-0.2);
    wingR = new THREE.Mesh(wingGeo, wingMat); wingR.position.set(10,8,0); wingR.rotation.set(0,-0.6,0.2);
    threeMesh.add(wingL); threeMesh.add(wingR);

    light = new THREE.DirectionalLight(0xffffff, 0.9);
    light.position.set(80,120,100);
    threeScene.add(light);
    threeScene.add(new THREE.AmbientLight(0x404050, 0.8));
    threeReady = true;
    animateThree();
  } catch(err){
    console.warn('Three init failed', err);
  }
}
let threeAngle = 0;
function animateThree(){
  if(!threeReady) return;
  threeAngle += 0.06;
  threeMesh.rotation.y = Math.sin(threeAngle*0.12) * 0.18;
  threeMesh.position.y = Math.sin(threeAngle*0.08) * 2.4;
  wingL.rotation.z = Math.sin(threeAngle*1.8) * 0.9 - 0.2;
  wingR.rotation.z = -Math.sin(threeAngle*1.8) * 0.9 + 0.2;
  threeRenderer.render(threeScene, threeCamera);
  requestAnimationFrame(animateThree);
}
window.addEventListener('resize', ()=>{
  if(threeRenderer && threeCamera){
    const W = threeCanvas.clientWidth || 180;
    const H = threeCanvas.clientHeight || 180;
    threeRenderer.setSize(W,H);
    threeCamera.aspect = W/H; threeCamera.updateProjectionMatrix();
  }
});

/* ---------- CTA click -> typing view ---------- */
ctaBtn.addEventListener('click', ()=>{
  document.querySelector('.view.active').classList.remove('active');
  typingView.classList.add('active');
  buildKeyboard();
  setTimeout(()=> startTyping(profileText), 500);
});

/* ---------- keyboard builder ---------- */
function buildKeyboard(){
  const rows = [
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L'],
    ['Z','X','C','V','B','N','M']
  ];
  keyboard.innerHTML = '';
  rows.forEach(r=>{
    const rowEl = document.createElement('div'); rowEl.className='keys-row';
    r.forEach(k=>{
      const keyEl = document.createElement('div'); keyEl.className='key'; keyEl.textContent=k;
      rowEl.appendChild(keyEl);
    });
    keyboard.appendChild(rowEl);
  });
}

/* ---------- typing effect ---------- */
function startTyping(text){
  let i = 0; const keys = Array.from(document.querySelectorAll('.key'));
  typedLine.textContent = '';
  caret.style.display = 'inline-block';
  function tick(){
    if(i > text.length-1){ caret.style.display='none'; showTimer(); return; }
    const ch = text[i];
    typedLine.textContent += ch;
    const charUpper = ch.toUpperCase();
    const candidate = keys.find(k=>k.textContent === charUpper);
    if(candidate){
      candidate.classList.add('active'); setTimeout(()=> candidate.classList.remove('active'), 120);
    } else {
      if(Math.random()<0.14){
        const r = keys[Math.floor(Math.random()*keys.length)];
        r.classList.add('active'); setTimeout(()=> r.classList.remove('active'), 100);
      }
    }
    i++;
    let delay = 28 + Math.random()*70;
    if(ch === ' ') delay = 18 + Math.random()*40;
    if(/[.,:;!?]/.test(ch)) delay += 120;
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- timer ---------- */
function showTimer(){
  timerWrap.classList.add('show');
  timerValue.textContent = '10';
  let t = 10;
  const countdown = setInterval(()=>{
    t--; timerValue.textContent = String(t);
    if(t <= 0){
      clearInterval(countdown);
      document.body.animate([{filter:'none'},{filter:'grayscale(0.6) blur(1px)'}],{duration:700,fill:'forwards'});
    }
  }, 1000);
}

/* ---------- bee idle orbit for CSS/hybrid ---------- */
let idleAngle = 0;
setInterval(()=>{
  idleAngle += 10;
  const x = Math.cos(idleAngle*Math.PI/180)*18;
  const y = Math.sin(idleAngle*Math.PI/180)*8;
  // move CSS bee
  cssBee.style.transform = `translate(-50%,-50%) translateZ(0) translateX(${x}px) translateY(${y}px) rotate(${Math.sin(idleAngle*0.04)*8}deg)`;
  hybridBee.style.transform = `translate(-50%,-50%) translateZ(0) translateX(${-x}px) translateY(${y}px) rotate(${Math.cos(idleAngle*0.03)*6}deg)`;
}, 140);

/* ---------- init ---------- */
(function init(){
  // hide hybrid/three initially
  cssBee.style.opacity = '0'; hybridBee.style.opacity='0'; threeWrap.style.opacity='0';
  // kickoff loader
  startLoader();
  // init three in background (so it's ready)
  initThree();
})();