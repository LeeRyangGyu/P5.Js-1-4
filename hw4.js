let hueOffset;

function setup() {
  createCanvas(720, 480);
  frameRate(30);
  hueOffset = random(360);
}

function draw() {
  let t = millis() / 1000.0;

  colorMode(HSB, 360, 100, 100);
  let h1 = (hueOffset + t * 10) % 360;
  let h2 = (hueOffset + 60 + t * 10) % 360;
  let skyC1 = color(h1, 40, 95);
  let skyC2 = color(h2, 70, 80);
  let amt = (sin(t * 0.5) + 1) / 2;
  let sky = lerpColor(skyC1, skyC2, amt);
  let ground = color(30, 40, 90);

  noStroke();
  fill(sky);
  rect(0, 0, width, height / 2);
  fill(ground);
  rect(0, height / 2, width, height / 2);

  colorMode(RGB, 255);

  let angle = t * 0.4 - PI / 2;
  let r = width * 0.35;
  let sunX = width / 2 + cos(angle) * r;
  let sunY = height / 2 + sin(angle) * (height * 0.25);
  fill(255, 230, 150);
  circle(sunX, sunY, 50);

  let cx = width / 2;
  let cyBase = height / 2 + 20;
  let bob = sin(t * 2) * 5;
  let cy = cyBase + bob;
  let armSwing = sin(t * 2.5) * 6;

  fill(255);
  ellipse(cx, cy + 35, 160, 190);

  fill(0);
  ellipse(cx - 70, cy + 30 + armSwing, 50, 80);
  ellipse(cx + 70, cy + 30 - armSwing, 50, 80);

  fill(255);
  ellipse(cx, cy - 60, 150, 130);

  fill(0);
  circle(cx - 55, cy - 120, 45);
  circle(cx + 55, cy - 120, 45);

  ellipse(cx - 35, cy - 70, 40, 55);
  ellipse(cx + 35, cy - 70, 40, 55);

  fill(255);
  circle(cx - 35, cy - 70, 18);
  circle(cx + 35, cy -70, 18);

  fill(0);
  circle(cx - 35, cy - 70, 8);
  circle(cx + 35, cy - 70, 8);

  fill(0);
  triangle(cx, cy - 48, cx - 10, cy - 35, cx + 10, cy - 35);

  stroke(0);
  strokeWeight(2);
  line(cx - 10, cy - 30, cx - 2, cy - 25);
  line(cx + 10, cy - 30, cx + 2, cy - 25);
  noStroke();

  fill(230);
  ellipse(cx, cy + 45, 90, 110);

  fill(0, 40);
  ellipse(cx, cy + 130, 150, 28);

  let bx = cx - 70;
  let by = cy + 30;
  let swayAngle = sin(t * 2.5) * PI / 24;

  push();
  translate(bx, by);
  rotate(swayAngle);

  fill(0, 160, 0);
  rect(-6, -60, 12, 120);

  stroke(150, 255, 150);
  strokeWeight(2);
  for (let dy = -50; dy <= 60; dy += 20) {
    line(-6, dy, 6, dy);
  }
  noStroke();

  fill(0, 180, 0);
  triangle(0, 30, -50, 50, -10, 70);
  triangle(0, -20, -40, -40, -5, -60);

  pop();
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('panda_anim', 10);
  }
}
