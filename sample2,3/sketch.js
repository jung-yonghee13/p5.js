let x = 0; 
let y = 0;
let eat = false;
let forkY = 240;
let mouthOpen = true; 
let wink = false;
let winkTimer = 0;
let bgColor;
let hairColor;
let smile = false;
let scaleFactor = 1;
let targetColor;
let bgTransition = false;

function setup() {
  createCanvas(600, 400);
  bgColor = color(255);
  targetColor = bgColor;
  hairColor = color(120, 72, 30);
}

function draw() {
  // 배경색 부드러운 전환
  if (bgTransition) {
    bgColor = lerpColor(bgColor, targetColor, 0.03);
    if (dist(red(bgColor), green(bgColor), blue(bgColor), 
             red(targetColor), green(targetColor), blue(targetColor)) < 1) {
      bgTransition = false; // 거의 같아지면 멈춤
    }
  }

  background(bgColor);

  push();
  translate(x, y);
  scale(scaleFactor);
  drawBody();
  drawHead();
  drawHair();
  drawFace();
  drawHands();
  pop();

  // 밥 먹는 애니메이션
  if (eat) {
    if (forkY > 150) {
      forkY -= 4;
      mouthOpen = false;
    } else {
      eat = false;
    }
  } else {
    if (forkY < 240) {
      forkY += 4;
      mouthOpen = true;
    }
  }

  // 윙크 지속 시간
  if (wink) {
    winkTimer++;
    if (winkTimer > 30) {
      wink = false;
      winkTimer = 0;
    }
  }
}

/* 몸통 */
function drawBody() {
  noStroke();
  fill(255, 225, 200);
  rect(width / 2 - 25, 200, 50, 50);
  triangle(width / 2 - 20, 220, width / 2, 240, width / 2 + 20, 220);

  fill(20);
  rect(width / 2 - 90, 220, 180, 150, 15);

  fill(25);
  triangle(width / 2 - 50, 220, width / 2 - 10, 240, width / 2 - 5, 270);
  triangle(width / 2 + 50, 220, width / 2 + 10, 240, width / 2 + 5, 270);

  stroke(40);
  strokeWeight(2);
  line(width / 2, 220, width / 2, 370);

  noStroke();
  fill(220);
  ellipse(width / 2, 250, 10, 10);
  ellipse(width / 2, 290, 10, 10);
  ellipse(width / 2, 330, 10, 10);
  ellipse(width / 2, 360, 10, 10);
}

/* 머리 */
function drawHead() {
  fill(255, 225, 200);
  ellipse(width / 2, 150, 120, 160);
}

/* 머리카락 */
function drawHair() {
  fill(hairColor);
  arc(width / 2, 130, 120, 150, PI, 0);
}

/* 얼굴 */
function drawFace() {
  fill(255);
  if (wink) {
    rect(width / 2 - 50, 150, 40, 3, 3);
    ellipse(width / 2 + 30, 150, 40, 10);
    fill(40, 40, 70);
    ellipse(width / 2 + 30, 150, 10, 10);
  } else {
    ellipse(width / 2 - 30, 150, 40, 10);
    ellipse(width / 2 + 30, 150, 40, 10);
    fill(40, 40, 70);
    ellipse(width / 2 - 30, 150, 10, 10);
    ellipse(width / 2 + 30, 150, 10, 10);
  }

  fill(20);
  rect(width / 2 - 50, 135, 35, 2, 3);
  rect(width / 2 + 10, 135, 35, 2, 3);

  stroke(180, 120, 100);
  line(width / 2, 160, width / 2, 175);
  noStroke();

  if (mouthOpen) {
    if (smile) {
      noFill();
      stroke(150, 30, 40);
      strokeWeight(3);
      arc(width / 2, 195, 70, 50, 0, PI);
      noStroke();
    } else {
      fill(150, 30, 40);
      arc(width / 2, 190, 70, 50, 0, PI, CHORD);
      fill(250);
      rect(width / 2 - 20, 180, 40, 10, 3);
      fill(200, 80, 100);
      arc(width / 2 + 5, 195, 30, 20, 0, PI, CHORD);
    }
  } else {
    fill(150, 30, 40);
    ellipse(width / 2, 195, 25, 15);
  }
}

/* 손 + 포크/스푼 */
function drawHands() {
  fill(255, 225, 200);
  ellipse(width / 2 - 130, 280, 40, 30);
  fill(120);
  rect(width / 2 - 135, forkY, 10, 40);
  rect(width / 2 - 150, forkY - 20, 40, 20, 3);
  stroke(80);
  line(width / 2 - 145, forkY - 20, width / 2 - 145, forkY - 35);
  line(width / 2 - 135, forkY - 20, width / 2 - 135, forkY - 35);
  line(width / 2 - 125, forkY - 20, width / 2 - 125, forkY - 35);
  line(width / 2 - 115, forkY - 20, width / 2 - 115, forkY - 35);
  noStroke();

  fill(255, 225, 200);
  ellipse(width / 2 + 130, 280, 40, 30);
  fill(120);
  rect(width / 2 + 125, 240, 10, 40);
  ellipse(width / 2 + 130, 225, 40, 28);
}




/* 키보드 조작 */
function keyPressed() {
  let moveSpeed = 10;
  if (keyCode === LEFT_ARROW) x -= moveSpeed;
  else if (keyCode === RIGHT_ARROW) x += moveSpeed;
  else if (keyCode === UP_ARROW) y -= moveSpeed;
  else if (keyCode === DOWN_ARROW) y += moveSpeed;

  x = constrain(x, -100, 100);
  y = constrain(y, -30, 30);

  if (key === ' ') wink = true;
  if (key === 'C') bgColor = color(random(255), random(255), random(255));
  if (key === 'M') hairColor = color(random(255), random(255), random(255));
  if (key === 'S') smile = true;
  if (key === 'N') smile = false;
  if (key === 'F') 
    saveGif('20180040 정용희', 10);

  if (key === 'B') {
    targetColor = color(random(255), random(255), random(255));
    bgTransition = true;
  }
}

/* 마우스 클릭 시 밥 먹기 */
function mousePressed() {
  eat = true;
}

function mouseDragged() {
  x = mouseX - width / 2;
  y = mouseY - height / 2;
  x = constrain(x, -120, 120);
  y = constrain(y, -40, 40);
}