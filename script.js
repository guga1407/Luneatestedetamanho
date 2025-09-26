let currentStep = 1;

// cartão fixo na largura, ajusta só altura
let cardWidth = 85.6; // mm real
let cardHeight = 54;  // mm real

function updateCard(scale) {
  const cardElement = document.getElementById("card");
  const minScale = 0.7;
  const maxScale = 1.3;
  const appliedScale = minScale + (scale * (maxScale - minScale));
  cardElement.style.width = cardWidth + "px";
  cardElement.style.height = (cardHeight * appliedScale) + "px";
}

function adjustCard(delta) {
  const slider = document.getElementById("cardSlider");
  slider.value = Math.min(100, Math.max(0, parseInt(slider.value) + delta*2));
  updateCard(slider.value/100);
}
document.getElementById("cardSlider").addEventListener("input", e => {
  updateCard(e.target.value/100);
});
updateCard(0.5);

// anel
function updateRing(scale) {
  const ringElement = document.getElementById("ring");
  const minSize = 10;
  const maxSize = 30;
  const appliedSize = minSize + (scale * (maxSize - minSize));
  ringElement.style.width = appliedSize * 3 + "px";
  ringElement.style.height = appliedSize * 3 + "px";
  ringElement.dataset.size = appliedSize.toFixed(1);
}

function adjustRing(delta) {
  const slider = document.getElementById("ringSlider");
  slider.value = Math.min(100, Math.max(0, parseInt(slider.value) + delta*2));
  updateRing(slider.value/100);
}
document.getElementById("ringSlider").addEventListener("input", e => {
  updateRing(e.target.value/100);
});
updateRing(0.5);

// navegação
function nextStep() {
  document.getElementById(`step${currentStep}`).classList.remove("active");
  document.getElementById(`page${currentStep}`).classList.remove("active");
  currentStep++;
  if (currentStep > 3) currentStep = 3;
  document.getElementById(`step${currentStep}`).classList.add("active");
  document.getElementById(`page${currentStep}`).classList.add("active");

  if (currentStep === 3) {
    const result = document.getElementById("ring").dataset.size || "?";
    document.getElementById("finalResult").innerText = "Nº " + result;
    startConfetti();
  }
}

// confetes
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let confettis = Array.from({length: 150}).map(() => ({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*6+4,
    d: Math.random()*10+5,
    color: `hsl(${Math.random()*360},100%,50%)`,
    tilt: Math.random()*10-10
  }));

  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confettis.forEach(c => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 2*Math.PI);
      ctx.fillStyle = c.color;
      ctx.fill();
    });
    update();
    requestAnimationFrame(draw);
  }

  function update() {
    confettis.forEach(c => {
      c.y += c.d*0.1;
      if(c.y > canvas.height) c.y = -10;
    });
  }
  draw();
}
