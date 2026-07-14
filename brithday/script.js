// Wrap DOM-dependent code to avoid errors if elements are missing
document.addEventListener('DOMContentLoaded', () => {

    // Get Elements
    const openBtn = document.getElementById("openLetter");
    const letterBox = document.querySelector(".letter-box");
    const typing = document.getElementById("typing");
    const music = document.getElementById("bgmusic");

    // Save original letter (safe guard if `typing` is missing)
    const originalText = typing ? typing.innerText : "";

    // Clear letter initially
    if (typing) typing.innerHTML = "";

        // Open Letter: navigate to a dedicated letter page for a richer experience
        if (openBtn) {
            openBtn.addEventListener('click', () => {
                window.location.href = 'letter.html';
            });
        }

        // Add decorative floating flowers on the home page too
        if (!typing && typeof spawnFlowers === 'function') {
            spawnFlowers(48);
        }

        // If visitor is already on the letter page (has `typing` element), start animations
        if (typing && originalText) {
            // Play Music (handle promise safely)
            if (music && typeof music.play === 'function') {
                const p = music.play();
                if (p && typeof p.catch === 'function') p.catch(() => {});
            }

            // Typing animation with control to reveal full text
            typing.innerHTML = '';
            let i = 0;
            let typingTimer = null;
            let isTyping = true;
            function typeWriter() {
                if (!isTyping) return;
                if (i < originalText.length) {
                    typing.innerHTML += originalText.charAt(i);
                    i++;
                    typingTimer = setTimeout(typeWriter, 35);
                } else {
                    isTyping = false;
                }
            }
            // start typing after a small delay
            typingTimer = setTimeout(typeWriter, 600);

            // Confetti on arrival
            if (typeof confetti === 'function') setTimeout(confetti, 900);
            // Spawn many floating flowers to cover the page with movement
            if (typeof spawnFlowers === 'function') spawnFlowers(64);
        }

    // Close Popup when clicking outside
    if (letterBox) {
        letterBox.addEventListener("click", function(e){
            if(e.target === letterBox){
                letterBox.style.display = "none";
            }
        });
    }

    // ----------------------
    // Floating Petals
    // ----------------------

    setInterval(()=>{
      let petal=document.createElement('div');
      petal.innerHTML='🌸';
      petal.style.position='fixed';
      petal.style.left=Math.random()*window.innerWidth+'px';
      petal.style.top='-40px';
      petal.style.fontSize=(Math.random()*15+15)+'px';
      petal.style.transition='6s linear';
      petal.style.pointerEvents='none';
      petal.style.zIndex='999';
      petal.style.opacity='0.95';
      document.body.appendChild(petal);
      setTimeout(()=>{
        petal.style.top=window.innerHeight+'px';
        petal.style.transform=`translateX(${Math.random()*200-100}px) rotate(360deg)`;
      },50);
      setTimeout(()=>{ petal.remove(); },6500);
    },500);

    // ----------------------
    // Sparkles

    setInterval(()=>{
      let star=document.createElement('div');
      star.innerHTML='✨';
      star.style.position='fixed';
      star.style.left=Math.random()*window.innerWidth+'px';
      star.style.top=Math.random()*window.innerHeight+'px';
      star.style.fontSize='18px';
      star.style.opacity='0';
      star.style.transition='1s';
      star.style.pointerEvents='none';
      star.style.zIndex='999';
      document.body.appendChild(star);
      setTimeout(()=>{ star.style.opacity='1'; },100);
      setTimeout(()=>{ star.style.opacity='0'; },900);
      setTimeout(()=>{ star.remove(); },1500);
    },800);
    // ----------------------

    setInterval(()=>{
      let star=document.createElement('div');
      star.innerHTML='✨';
      star.style.position='fixed';
      star.style.left=Math.random()*window.innerWidth+'px';
      star.style.top=Math.random()*window.innerHeight+'px';
      star.style.fontSize='18px';
      star.style.opacity='0';
      star.style.transition='1s';
      star.style.pointerEvents='none';
      star.style.zIndex='999';
      document.body.appendChild(star);
      setTimeout(()=>{ star.style.opacity='1'; },100);
      setTimeout(()=>{ star.style.opacity='0'; },900);
      setTimeout(()=>{ star.remove(); },1500);
    },800);

});

// ----------------------
// Confetti
// ----------------------

function confetti(){

    for(let i=0;i<120;i++){

        let piece=document.createElement("div");

        piece.className="confetti";

        piece.style.left=Math.random()*window.innerWidth+"px";

        piece.style.background=randomColor();

        piece.style.animationDuration=(Math.random()*3+2)+"s";

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },5000);

    }

}

// Random Colors

function randomColor(){

const colors=[

"#FFD700",
"#FF69B4",
"#C77DFF",
"#FFFFFF",
"#9D4EDD",
"#7B2CBF"

];

return colors[Math.floor(Math.random()*colors.length)];

}

// Spawn multiple floating flower images that drift down the page
function spawnFlowers(count){
    if (!count || count <= 0) count = 20;
    for(let i=0;i<count;i++){
        const f = document.createElement('img');
        f.src = 'flower.png.png';
        f.className = 'floating-flower';
        // random horizontal start
        f.style.left = Math.random()*100 + 'vw';
        // start slightly below viewport so flowers rise upward
        f.style.top = (Math.random()*20 + 105) + 'vh';
        // random size
        const s = Math.random()*40 + 40; // 40-80px
        f.style.width = s + 'px';
        // random animation duration and delay
        const dur = (Math.random()*8 + 6).toFixed(2) + 's';
        const delay = (Math.random()*-6).toFixed(2) + 's';
        f.style.animationDuration = dur;
        f.style.animationDelay = delay;
        // random horizontal drift using transform on animation
        const drift = Math.random()*200 - 100;
        f.style.setProperty('--drift', drift + 'px');
        document.body.appendChild(f);
        // remove after animation ends
        f.addEventListener('animationend', ()=> f.remove());
    }
}

// ----------------------
// Floating Petals
// ----------------------

setInterval(()=>{

let petal=document.createElement("div");

petal.innerHTML="🌸";

petal.style.position="fixed";

petal.style.left=Math.random()*window.innerWidth+"px";

petal.style.top="-40px";

petal.style.fontSize=(Math.random()*15+15)+"px";

petal.style.transition="6s linear";

petal.style.pointerEvents="none";

petal.style.zIndex="999";

document.body.appendChild(petal);

setTimeout(()=>{

petal.style.top=window.innerHeight+"px";

petal.style.transform=`translateX(${Math.random()*200-100}px) rotate(360deg)`;

},50);

setTimeout(()=>{

petal.remove();

},6500);

},500);

// ----------------------
// Sparkles
// ----------------------

setInterval(()=>{

let star=document.createElement("div");

star.innerHTML="✨";

star.style.position="fixed";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top=Math.random()*window.innerHeight+"px";

star.style.fontSize="18px";

star.style.opacity="0";

star.style.transition="1s";

star.style.pointerEvents="none";

document.body.appendChild(star);

setTimeout(()=>{

star.style.opacity="1";

},100);

setTimeout(()=>{

star.style.opacity="0";

},900);

setTimeout(()=>{

star.remove();

},1500);

},800);