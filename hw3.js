let xOffset = 0;
let hasCircle = false;
let circleX, circleY, circleSize, circleColor;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(245);
  push();
  translate(xOffset, 0);
  noStroke();

  fill(255, 220, 185);
  ellipse(300, 200, 170, 210);
  ellipse(210, 200, 40, 60);
  ellipse(390, 200, 40, 60);

  fill(40, 25, 15);
  arc(300, 150, 180, 180, PI, 0, CHORD);
  rect(210, 150, 180, 20);
  
  noFill();
  stroke(0);
  strokeWeight(4);
  arc(300, 150, 180, 180, PI, 0, CHORD);
  rect(210, 150, 180, 20);

  noStroke();
  fill(20);
  rect(250, 165, 45, 10, 5);
  rect(305, 165, 45, 10, 5);
  
  fill(255);
  textSize(48);
  textAlign(CENTER, CENTER);
  text("N", 300, 125);

  stroke(30);
  strokeWeight(4);
  noFill();
  arc(270, 190, 40, 15, 0, PI);
  arc(330, 190, 40, 15, 0, PI);

  noStroke();
  fill(255, 160, 140);
  ellipse(300, 215, 25, 35);
  fill(255, 120, 120, 150);
  ellipse(250, 225, 35, 20);
  ellipse(350, 225, 35, 20);

  stroke(30);
  strokeWeight(5);
  noFill();
  arc(300, 250, 90, 30, 0, PI);

  noStroke();
  fill(255, 220, 185);
  rect(270, 280, 60, 50);
  fill(30);
  rect(230, 310, 140, 120, 60);
  pop();

  if (hasCircle) {
    noStroke();
    fill(circleColor);
    ellipse(circleX, circleY, circleSize);
  }
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    xOffset -= 15;
  } else if (keyCode === RIGHT_ARROW) {
    xOffset += 15;
  } else if (key === 's') { 
    saveGif('my_caricature', 10);           
  }
}

function mousePressed() {
  hasCircle = true;
  circleX = mouseX;
  circleY = mouseY;
  circleSize = random(5, 20);
  circleColor = color(random(255), random(255), random(255));
}
