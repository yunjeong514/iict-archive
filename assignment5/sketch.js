let table;
let gwanakData = [];

let currentDay = 0;
let particles = [];

let playing = false;
let lastChange = 0;


function preload() {
  table = loadTable('assets/air_2025.csv', 'csv', 'header');
}


function setup() {
  createCanvas(800, 650);

  // 관악산 데이터 중 PM10, PM2.5 값이 있는 날짜만 저장
  for (let i = 0; i < table.getRowCount(); i++) {

    let station = table.getString(i, '측정소명');
    let pm10 = table.getString(i, '미세먼지농도(㎍/㎥)');
    let pm25 = table.getString(i, '초미세먼지농도(㎍/㎥)');

    if (
      station === '관악산' &&
      pm10 !== '' &&
      pm25 !== '' &&
      !isNaN(Number(pm10)) &&
      !isNaN(Number(pm25))
    ) {
      gwanakData.push(table.getRow(i));
    }
  }
}


function draw() {

  background(247);

  if (gwanakData.length === 0) {
    return;
  }

  updatePlay();

  let row = gwanakData[currentDay];

  let date = row.getString('측정일시');
  let pm10 = row.getNum('미세먼지농도(㎍/㎥)');
  let pm25 = row.getNum('초미세먼지농도(㎍/㎥)');

  // 제목과 날짜
  noStroke();
  textAlign(LEFT);

  fill(28);
  textSize(30);
  text('관악산의 공기', 50, 48);

  fill(105);
  textSize(10);
  text('365 BREATHS OF GWANAKSAN', 52, 69);

  fill(70);
  textSize(14);
  text(formatDate(date), 52, 94);

  drawControls();
  drawRecentDays();

  // 미세먼지 농도에 따라 산의 움직임을 조금씩 다르게 설정
  let breathAmount = map(
    constrain(pm10, 0, 160),
    0, 160,
    2.2, 0.5
  );

  let breathe =
    sin(frameCount * 0.018) * breathAmount;

  updateParticles(pm10, pm25);

  drawBackParticles();
  drawMountain(breathe);
  drawFrontParticles();

  drawPMData(pm10, pm25);
  drawTimeline();
}


// 최근 7일의 PM10
function drawRecentDays() {

  let startIndex = max(0, currentDay - 6);
  let count = currentDay - startIndex + 1;

  let centerX = 650;
  let y = 185;
  let spacing = 29;

  noStroke();

  fill(90);
  textAlign(CENTER);
  textSize(9);
  text('최근 7일의 공기', centerX, 132);

  fill(150);
  textSize(7);
  text('PM10 μg/m³', centerX, 145);

  let totalWidth = (count - 1) * spacing;
  let firstX = centerX - totalWidth / 2;

  for (let i = startIndex; i <= currentDay; i++) {

    let row = gwanakData[i];

    let pm =
      row.getNum('미세먼지농도(㎍/㎥)');

    let date =
      row.getString('측정일시');

    let position = i - startIndex;
    let x = firstX + position * spacing;

    // 농도가 높을수록 진하게 표시
    let shade = map(
      constrain(pm, 0, 160),
      0, 160,
      215, 55
    );

    fill(shade);
    noStroke();
    circle(x, y, 16);

    // 선택한 날짜
    if (i === currentDay) {
      noFill();
      stroke(35);
      strokeWeight(1.5);
      circle(x, y, 22);
      noStroke();
    }

    fill(85);
    textAlign(CENTER);
    textSize(7);
    text(pm, x, y + 25);

    fill(150);
    textSize(6.5);
    text(shortDate(date), x, y + 38);

    if (i === currentDay) {
      fill(70);
      textSize(6.5);
      text('오늘', x, y + 51);
    }
  }
}


function drawControls() {

  let y = 68;

  drawButton(575, y, 35, 24, '◀');
  drawButton(615, y, 75, 24, playing ? 'PAUSE' : 'PLAY');
  drawButton(695, y, 35, 24, '▶');

  fill(145);
  textAlign(RIGHT);
  textSize(8);
  text('← → 키보드도 사용 가능', 730, 105);
}


function drawButton(x, y, w, h, label) {

  let hover =
    mouseX >= x &&
    mouseX <= x + w &&
    mouseY >= y &&
    mouseY <= y + h;

  noStroke();

  if (hover) {
    fill(80);
  } else {
    fill(220);
  }

  rect(x, y, w, h, 3);

  if (hover) {
    fill(255);
  } else {
    fill(80);
  }

  textAlign(CENTER, CENTER);
  textSize(8);
  text(label, x + w / 2, y + h / 2);
}


// 관악산 그리기
function drawMountain(breathe) {

  push();
  translate(0, breathe);
  noStroke();

  fill(116, 130, 111);

  beginShape();

  vertex(65, 430);

  curveVertex(65, 430);
  curveVertex(65, 430);

  curveVertex(120, 400);
  curveVertex(170, 375);
  curveVertex(215, 390);

  curveVertex(255, 350);
  curveVertex(300, 265);
  curveVertex(340, 315);

  curveVertex(385, 345);
  curveVertex(430, 295);
  curveVertex(470, 330);

  curveVertex(520, 400);
  curveVertex(565, 390);
  curveVertex(620, 350);

  curveVertex(675, 390);
  curveVertex(735, 430);

  curveVertex(735, 430);
  curveVertex(735, 430);

  vertex(735, 445);
  vertex(65, 445);

  endShape(CLOSE);


  fill(82, 99, 78);

  beginShape();

  vertex(65, 430);

  curveVertex(65, 430);
  curveVertex(65, 430);

  curveVertex(120, 410);
  curveVertex(170, 405);
  curveVertex(220, 420);

  curveVertex(275, 405);
  curveVertex(330, 385);
  curveVertex(385, 405);

  curveVertex(440, 390);
  curveVertex(495, 415);
  curveVertex(550, 405);

  curveVertex(610, 395);
  curveVertex(670, 410);
  curveVertex(735, 430);

  curveVertex(735, 430);
  curveVertex(735, 430);

  vertex(735, 445);
  vertex(65, 445);

  endShape(CLOSE);

  fill(255);
  textAlign(CENTER);
  textSize(15);
  text('GWANAKSAN', 400, 420);

  pop();
}


// PM10, PM2.5 막대
function drawPMData(pm10, pm25) {

  let labelX = 65;
  let barX = 200;

  let pm10Y = 500;
  let pm25Y = 545;

  let maxBarWidth = 280;

  textAlign(LEFT);

  fill(35);
  textSize(14);
  text('PM10', labelX, pm10Y);

  fill(120);
  textSize(8);
  text('미세먼지 · 지름 10 μm 이하', labelX, pm10Y + 13);

  noStroke();
  fill(225);
  rect(barX, pm10Y - 11, maxBarWidth, 12);

  let pm10Width = map(
    constrain(pm10, 0, 160),
    0, 160,
    0, maxBarWidth
  );

  fill(85);
  rect(barX, pm10Y - 11, pm10Width, 12);

  fill(40);
  textSize(12);
  text(pm10 + ' μg/m³', 500, pm10Y);


  fill(35);
  textSize(14);
  text('PM2.5', labelX, pm25Y);

  fill(120);
  textSize(8);
  text('초미세먼지 · 지름 2.5 μm 이하', labelX, pm25Y + 13);

  fill(225);
  rect(barX, pm25Y - 11, maxBarWidth, 12);

  let pm25Width = map(
    constrain(pm25, 0, 80),
    0, 80,
    0, maxBarWidth
  );

  fill(150);
  rect(barX, pm25Y - 11, pm25Width, 12);

  fill(40);
  textSize(12);
  text(pm25 + ' μg/m³', 500, pm25Y);


  // 입자 범례
  let lx = 630;

  fill(80);
  circle(lx, pm10Y - 5, 7);

  fill(95);
  textSize(9);
  text('PM10', lx + 12, pm10Y - 1);

  fill(105);
  circle(lx, pm25Y - 5, 3);

  fill(95);
  text('PM2.5', lx + 12, pm25Y - 1);

  fill(145);
  textSize(7);
  text('입자 수는 농도에 비례', lx, pm25Y + 18);
}


// 농도에 따라 입자 수 설정
function updateParticles(pm10, pm25) {

  let bigCount = int(
    map(
      constrain(pm10, 0, 160),
      0, 160,
      2, 42
    )
  );

  let smallCount = int(
    map(
      constrain(pm25, 0, 80),
      0, 80,
      2, 50
    )
  );

  let totalCount = bigCount + smallCount;

  while (particles.length < totalCount) {

    particles.push({
      x: random(65, 735),
      y: random(145, 425),
      speedX: random(-0.22, 0.22),
      speedY: random(-0.08, 0.08),
      phase: random(TWO_PI),
      front: random() < 0.35
    });
  }

  while (particles.length > totalCount) {
    particles.pop();
  }

  for (let p of particles) {

    p.x +=
      p.speedX +
      sin(frameCount * 0.01 + p.phase) * 0.10;

    p.y +=
      p.speedY +
      cos(frameCount * 0.008 + p.phase) * 0.04;

    if (p.x > 745) p.x = 55;
    if (p.x < 55) p.x = 745;

    if (p.y > 435) p.y = 135;
    if (p.y < 135) p.y = 435;
  }

  for (let i = 0; i < particles.length; i++) {

    if (i < bigCount) {
      particles[i].type = 'pm10';
    } else {
      particles[i].type = 'pm25';
    }
  }
}


function drawBackParticles() {

  for (let p of particles) {

    if (!p.front) {
      drawOneParticle(p, 45);
    }
  }
}


function drawFrontParticles() {

  for (let p of particles) {

    if (p.front) {
      drawOneParticle(p, 70);
    }
  }
}


function drawOneParticle(p, alpha) {

  noStroke();

  if (p.type === 'pm10') {

    fill(75, alpha);
    circle(p.x, p.y, 7);

  } else {

    fill(100, alpha);
    circle(p.x, p.y, 3);
  }
}


// 2025년 타임라인
function drawTimeline() {

  let startX = 65;
  let endX = 735;
  let y = 605;

  stroke(205);
  strokeWeight(2);
  line(startX, y, endX, y);

  let monthNames = [
    'JAN', 'FEB', 'MAR', 'APR',
    'MAY', 'JUN', 'JUL', 'AUG',
    'SEP', 'OCT', 'NOV', 'DEC'
  ];

  let monthDays = [
    1, 32, 60, 91,
    121, 152, 182, 213,
    244, 274, 305, 335
  ];

  for (let i = 0; i < monthDays.length; i++) {

    let x = map(
      monthDays[i],
      1, 365,
      startX, endX
    );

    stroke(175);
    strokeWeight(1);
    line(x, y - 5, x, y + 5);

    noStroke();

    fill(115);
    textAlign(CENTER);
    textSize(7);
    text(monthNames[i], x, y + 20);
  }

  let currentDate =
    gwanakData[currentDay].getString('측정일시');

  let dayOfYear =
    getDayOfYear(currentDate);

  let currentX = map(
    dayOfYear,
    1, 365,
    startX, endX
  );

  stroke(65);
  strokeWeight(3);
  line(startX, y, currentX, y);

  noStroke();

  fill(30);
  circle(currentX, y, 11);

  fill(130);
  textAlign(LEFT);
  textSize(7);
  text(
    '타임라인을 클릭하여 날짜 이동',
    startX,
    y - 15
  );
}


// 자동재생
function updatePlay() {

  if (!playing) {
    return;
  }

  if (millis() - lastChange > 120) {

    currentDay++;

    if (currentDay >= gwanakData.length) {
      currentDay = 0;
    }

    lastChange = millis();
  }
}


function formatDate(date) {

  if (date.length >= 8) {

    let year = date.substring(0, 4);
    let month = date.substring(4, 6);
    let day = date.substring(6, 8);

    return year + '. ' + month + '. ' + day;
  }

  return date;
}


function shortDate(date) {

  if (date.length >= 8) {

    let month = date.substring(4, 6);
    let day = date.substring(6, 8);

    return month + '.' + day;
  }

  return date;
}


// 날짜를 1~365 사이의 값으로 바꾸기
function getDayOfYear(date) {

  let month =
    Number(date.substring(4, 6));

  let day =
    Number(date.substring(6, 8));

  let monthLengths = [
    31, 28, 31, 30,
    31, 30, 31, 31,
    30, 31, 30, 31
  ];

  let total = day;

  for (let i = 0; i < month - 1; i++) {
    total += monthLengths[i];
  }

  return total;
}


// 클릭한 위치와 가장 가까운 실제 날짜 찾기
function findClosestDate(targetDay) {

  let closestIndex = 0;
  let smallestDifference = 999;

  for (let i = 0; i < gwanakData.length; i++) {

    let date =
      gwanakData[i].getString('측정일시');

    let day =
      getDayOfYear(date);

    let difference =
      abs(day - targetDay);

    if (difference < smallestDifference) {

      smallestDifference =
        difference;

      closestIndex = i;
    }
  }

  return closestIndex;
}


function nextDay() {

  playing = false;

  currentDay++;

  if (currentDay >= gwanakData.length) {
    currentDay = 0;
  }
}


function previousDay() {

  playing = false;

  currentDay--;

  if (currentDay < 0) {
    currentDay = gwanakData.length - 1;
  }
}


function keyPressed() {

  if (keyCode === RIGHT_ARROW) {

    nextDay();
    return false;
  }

  if (keyCode === LEFT_ARROW) {

    previousDay();
    return false;
  }

  if (key === ' ') {

    playing = !playing;
    lastChange = millis();

    return false;
  }
}


function mousePressed() {

  // 이전
  if (
    mouseX >= 575 &&
    mouseX <= 610 &&
    mouseY >= 68 &&
    mouseY <= 92
  ) {

    previousDay();
    return;
  }


  // 재생 / 정지
  if (
    mouseX >= 615 &&
    mouseX <= 690 &&
    mouseY >= 68 &&
    mouseY <= 92
  ) {

    playing = !playing;
    lastChange = millis();

    return;
  }


  // 다음
  if (
    mouseX >= 695 &&
    mouseX <= 730 &&
    mouseY >= 68 &&
    mouseY <= 92
  ) {

    nextDay();
    return;
  }


  // 타임라인 클릭
  let startX = 65;
  let endX = 735;
  let timelineY = 605;

  if (
    mouseX >= startX &&
    mouseX <= endX &&
    mouseY >= timelineY - 18 &&
    mouseY <= timelineY + 25
  ) {

    playing = false;

    let targetDay = round(
      map(
        mouseX,
        startX,
        endX,
        1,
        365
      )
    );

    currentDay =
      findClosestDate(targetDay);
  }
}