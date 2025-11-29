
let fx = 0;
let fy = 0;
let fSize = 220;

let bgc = 0;
let bgc2 = 120;
let t0 = 0;

function setup() {
  createCanvas(380, 280);
  pixelDensity(1);
  fx = width / 2;
  fy = height / 2;

  colorMode(HSB, 360, 100, 100);
  bgc = color(180, 50, 100);
  bgc2 = color(200, 50, 100);
}

function draw() {
  // 배경 색 천천히 변화 
  if (millis() - t0 > 1500) {
    bgc2 = color(random(360), 60, 100);
    t0 = millis();
  }
  bgc = lerpColor(bgc, bgc2, 0.015);
  background(bgc);

  // 얼굴 크기 약간 들썩
  let sz = fSize + sin(frameCount * 0.04) * 8;

  // 얼굴 흔들리게
  let dx = sin(frameCount * 0.02) * 6;
  let dy = cos(frameCount * 0.025) * 5;

  drawFace(fx + dx, fy + dy, sz);
}

function drawFace(x, y, s) {
  noStroke();

  // 얼굴
  fill(30, 25, 100);
  ellipse(x, y, s, s);

  // 눈 위치
  let ex = s * 0.17;
  let ey = s * -0.05;
  let ew = s * 0.18;
  let eh = s * 0.07;

  fill(0, 0, 100);
  ellipse(x - ex, y + ey, ew, eh);
  ellipse(x + ex, y + ey, ew, eh);

  // 동공 움직임
  let mv = sin(frameCount * 0.07) * (ew * 0.12);

  fill(0);
  ellipse(x - ex + mv, y + ey, eh * 0.65, eh * 0.65);
  ellipse(x + ex + mv, y + ey, eh * 0.65, eh * 0.65);

  // 코
  fill(30, 20, 90);
  let n = s * 0.08;
  triangle(x, y, x - n / 2, y + n * 1.1, x + n / 2, y + n * 1.1);

  // 입 
  let mY = y + s * 0.18;
  let baseM = s * 0.055;
  let mPulse = sin(frameCount * 0.06) * 0.4 + 1; 
  let ms = baseM * mPulse;

  // 입 색 변화
  fill((frameCount * 2) % 360, 70, 90);
  ellipse(x, mY, ms, ms);
}

function keyPressed() {
  // gif 저장
  if (key === 's' || key === 'S') {
    saveGif("anim", 10);
  }
}
