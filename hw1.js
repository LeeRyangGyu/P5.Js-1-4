function setup() {
  createCanvas(720, 480);
  noLoop();
}

function draw() {
  background(240);

  // --- 배경 ---
  noStroke();
  fill(220, 245, 255); // 하늘색
  rect(0, 0, width, height/2);

  fill(255, 238, 220); // 오렌지
  rect(0, height/2, width, height/2);

  // 원
  fill(255, 99, 132);
  circle(90, 90, 80);

  fill(80, 170, 120);
  circle(width-80, 70, 60);

  // 삼각형
  fill(120, 140, 255);
  triangle(40, height-40, 160, height-60, 100, height-140);

  fill(255, 210, 60);
  triangle(width-60, height-40, width-140, height-80, width-100, height-150);

  // 선
  stroke(50, 50, 70);
  strokeWeight(2);
  line(0, height/2, width, height/2);
  line(60, 0, 60, height);

  // --- 판다 ---
  let cx = width/2;
  let cy = height/2 + 20;

  noStroke();
  // 몸통
  fill(255);
  ellipse(cx, cy+35, 160, 190);

  // 팔
  fill(0);
  ellipse(cx-70, cy+30, 50, 80);
  ellipse(cx+70, cy+30, 50, 80);

  // 머리
  fill(255);
  ellipse(cx, cy-60, 150, 130);

  // 귀
  fill(0);
  circle(cx-55, cy-120, 45);
  circle(cx+55, cy-120, 45);

  // 눈무늬
  ellipse(cx-35, cy-70, 40, 55);
  ellipse(cx+35, cy-70, 40, 55);

  // 눈동자
  fill(255);
  circle(cx-35, cy-70, 18);
  circle(cx+35, cy-70, 18);

  fill(0);
  circle(cx-35, cy-70, 8);
  circle(cx+35, cy-70, 8);

  // 코
  triangle(cx, cy-48, cx-10, cy-35, cx+10, cy-35);

  // 입
  stroke(0);
  strokeWeight(2);
  line(cx-10, cy-30, cx-2, cy-25);
  line(cx+10, cy-30, cx+2, cy-25);

  noStroke();
  // 배 패치
  fill(230);
  ellipse(cx, cy+45, 90, 110);

  // 바닥 그림자
  fill(0, 40);
  ellipse(cx, cy+130, 150, 28);

  // --- 대나무 (왼손에) ---
  let bx = cx-70;
  let by = cy+30;

  // 줄기
  fill(0, 160, 0);
  rect(bx-6, by-60, 12, 120);

  // 마디
  stroke(150, 255, 150);
  strokeWeight(2);
  for (let dy=-50; dy<=60; dy+=20) {
    line(bx-6, by+dy, bx+6, by+dy);
  }

  noStroke();
  fill(0, 180, 0);
  // 잎
  triangle(bx, by+30, bx-50, by+50, bx-10, by+70);
  triangle(bx, by-20, bx-40, by-40, bx-5, by-60);

  // 프레임
  noFill();
  stroke(30, 30, 50);
  strokeWeight(4);
  rect(12, 12, width-24, height-24, 10);
}
