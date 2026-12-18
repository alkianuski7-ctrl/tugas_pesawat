let posX = 300;
let posY = 200;
let angle = 0;
let scaleVal = 1;
let flipX = 1;
let shearVal = 0;

function setup() {
  createCanvas(600, 400);
  angleMode(DEGREES);
}

function draw() {
  background(240);

  push();
  // 1. Translasi (W, A, S, D)
  translate(posX, posY);
  // 2. Rotasi (R)
  rotate(angle);
  // 3. Refleksi horizontal (X) & Skala (+ / -)
  scale(scaleVal * flipX, scaleVal);
  // 4. Kemiringan / Shearing (H)
  shearX(shearVal);

  drawPlane();
  pop();

  handleHeldKeys();
}

function drawPlane() {
  fill(70, 130, 180);
  // Badan pesawat (persegi panjang)
  rectMode(CENTER);
  rect(0, 0, 120, 24);

  // Hidung pesawat (segitiga)
  fill(220, 80, 60);
  triangle(60, -12, 95, 0, 60, 12);

  // Sayap utama (segitiga)
  fill(100, 160, 210);
  triangle(-10, -12, -35, -65, 25, -12);
  triangle(-10, 12, -35, 65, 25, 12);

  // Ekor vertikal (segitiga)
  triangle(-60, 0, -85, -30, -40, 0);
}

function handleHeldKeys() {
  const speed = 4;
  if (keyIsDown(87)) posY -= speed; // W
  if (keyIsDown(83)) posY += speed; // S
  if (keyIsDown(65)) posX -= speed; // A
  if (keyIsDown(68)) posX += speed; // D
}

function keyPressed() {
  if (key === 'r' || key === 'R') {
    angle += 15;
  } else if (key === '+' || key === '=') {
    scaleVal = min(scaleVal + 0.1, 3);
  } else if (key === '-') {
    scaleVal = max(scaleVal - 0.1, 0.3);
  } else if (key === 'x' || key === 'X') {
    flipX *= -1;
  } else if (key === 'h' || key === 'H') {
    shearVal = shearVal === 0 ? 15 : 0;
  }
}