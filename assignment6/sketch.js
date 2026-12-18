let scene = "sky";
let sceneStart = 0;

let clouds = [];
let currentCloud;
let cloudIndex = 0;

let washCourse = 1;   // 0 섬세, 1 표준, 2 강력
let waterTemp = 0;    // 0 찬물, 1 미온수
let spinLevel = 1;    // 0 약, 1 보통, 2 강
let useBleach = false;

let washProgress = 0;
let resultCloud = null;

let records = [];
let discovered = [];
let resultParticles = [];

let FONT_TITLE = 26;
let FONT_HEAD = 18;
let FONT_BODY = 13;
let FONT_SMALL = 10;


function setup() {
  createCanvas(1000, 700);
  textFont("Arial");
  textStyle(NORMAL);

  clouds = [
    {
      id: "jeju",
      name: "제주에서 올라온 구름",
      route: ["제주", "부산", "서울"],
      shape: 23,

      notes: [
        "제주 바다에서 수분을 머금음",
        "부산 앞바다에서 따뜻한 공기가 더해짐",
        "서울에 도착하며 먼지가 쌓임"
      ],

      moisture: 82,
      warmth: 68,
      cold: 12,
      dust: 20,

      extras: ["바닷바람", "소금기"],
      recommendation: "표준 세탁 · 약한 탈수"
    },

    {
      id: "gangwon",
      name: "강원도를 넘어온 구름",
      route: ["강릉", "대관령", "춘천"],
      shape: 31,

      notes: [
        "강릉 앞바다에서 수분을 머금음",
        "대관령을 넘으며 차가워짐",
        "춘천에 도착하며 눈 결정을 머금음"
      ],

      moisture: 67,
      warmth: 12,
      cold: 86,
      dust: 6,

      extras: ["눈 결정", "솔잎 향"],
      recommendation: "찬물 · 약한 탈수"
    },

    {
      id: "hangang",
      name: "한강을 따라온 구름",
      route: ["인천", "한강", "여의도"],
      shape: 18,

      notes: [
        "인천 앞바다에서 서울로 들어옴",
        "한강을 따라 천천히 이동함",
        "여의도에서 불빛과 꽃잎을 머금음"
      ],

      moisture: 58,
      warmth: 46,
      cold: 28,
      dust: 66,

      extras: ["도시의 불빛", "벚꽃잎"],
      recommendation: "섬세 세탁 · 보통 탈수"
    },

    {
      id: "westsea",
      name: "서해에서 밤을 보낸 구름",
      route: ["목포", "서해", "서울"],
      shape: 27,

      notes: [
        "목포 앞바다에서 출발함",
        "서해 위에서 밤을 보냄",
        "새벽 무렵 서울에 도착함"
      ],

      moisture: 72,
      warmth: 26,
      cold: 56,
      dust: 11,

      extras: ["노을빛", "별빛"],
      recommendation: "섬세 세탁 · 강한 탈수"
    }
  ];

  currentCloud = clouds[0];
}


function draw() {
  textStyle(NORMAL);

  if (scene === "sky") drawSky();
  else if (scene === "rise") drawRise();
  else if (scene === "exterior") drawLaundryExterior();
  else if (scene === "guide") drawEntranceGuide();
  else if (scene === "arrival") drawArrival();
  else if (scene === "route") drawRoute();
  else if (scene === "laundry") drawLaundry();
  else if (scene === "washing") drawWashing();
  else if (scene === "result") drawResult();
  else if (scene === "shipping") drawShipping();
  else if (scene === "ground") drawGround();
  else if (scene === "records") drawRecords();
}


// 처음 하늘
function drawSky() {
  drawSkyBackground();
  drawTinyCity();

  drawCloud(150, 145, 0.8, "cumulus");
  drawCloud(430, 110, 0.65, "thin");
  drawCloud(810, 170, 0.85, "layer");

  let floatY = 315 + sin(frameCount * 0.025) * 5;
  drawCloud(500, floatY, 1.05, "incoming");

  fill(255);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text("오늘 17:42", 42, 42);
  text("서울 상공", 42, 62);

  fill(255, 255, 255, 235);
  noStroke();
  rect(585, 270, 205, 105, 10);

  fill(120);
  textSize(FONT_SMALL);
  text("구름 상태", 605, 296);

  fill(45);
  textSize(FONT_BODY);
  text("형태 유지율", 605, 325);

  fill(162, 90, 78);
  textSize(FONT_HEAD);
  text(currentCloud.shape + "%", 720, 325);

  fill(140);
  textSize(FONT_SMALL);
  text("세탁 예정", 605, 351);

  drawButton(585, 395, 205, 40, "구름 따라가기 ↑");
}


// 구름층으로 이동
function drawRise() {
  let elapsed = millis() - sceneStart;
  let p = constrain(elapsed / 3000, 0, 1);

  background(
    lerpColor(
      color(158, 199, 226),
      color(198, 220, 233),
      p
    )
  );

  push();
  translate(0, p * 450);
  drawTinyCity();
  pop();

  let cy = lerp(390, 200, p);
  drawCloud(500, cy, 1.05, "incoming");

  if (p > 0.35) {
    drawCloud(160, 120, 1.2, "cumulus");
    drawCloud(820, 100, 1.1, "cumulus");
  }

  fill(255, 255, 255, 210);
  noStroke();
  rect(390, 55, 220, 38, 19);

  fill(75);
  textAlign(CENTER, CENTER);
  textSize(FONT_SMALL);
  text("구름층으로 이동 중", 500, 74);

  if (p >= 1) {
    changeScene("exterior");
  }
}


// 세탁방 외관
function drawLaundryExterior() {
  background(194, 218, 232);

  noStroke();
  fill(170, 198, 215);
  rect(0, 520, width, 180);

  fill(105, 125, 137, 120);

  for (let x = 0; x < width; x += 45) {
    let h = 10 + (x % 40);
    rect(x, 700 - h, 35, h);
  }

  drawCloud(80, 510, 1.8, "cumulus");
  drawCloud(280, 540, 2.1, "cumulus");
  drawCloud(550, 520, 2.2, "cumulus");
  drawCloud(820, 535, 2.0, "cumulus");

  noStroke();
  fill(242, 239, 229);
  rect(260, 150, 480, 330, 18);

  fill(74, 91, 96);

  beginShape();
  vertex(230, 165);
  vertex(500, 80);
  vertex(770, 165);
  endShape(CLOSE);

  fill(143, 192, 219);
  rect(310, 250, 120, 105, 5);
  rect(570, 250, 120, 105, 5);

  fill(85, 99, 101);
  rect(460, 280, 80, 200, 6);

  fill(215);
  ellipse(520, 380, 7);

  fill(53, 70, 73);
  rect(355, 165, 290, 62, 5);

  fill(245);
  textAlign(CENTER, CENTER);
  textSize(22);
  text("구름 세탁방", 500, 190);

  textSize(FONT_SMALL);
  text("하늘 관리 구역 3번", 500, 214);

  drawCloud(125, 155, 0.55, "thin");
  drawCloud(870, 220, 0.65, "cumulus");

  fill(255, 255, 255, 220);
  rect(355, 575, 290, 48, 24);

  fill(70);
  textSize(FONT_SMALL);
  text("입고 · 세탁 · 형태 관리 · 출고", 500, 599);

  drawButton(405, 640, 190, 40, "들어가기");
}


// 세계관 안내
function drawEntranceGuide() {
  drawLaundryBackground();
  drawLaundrySign();
  drawSkyWindow();

  fill(255, 253, 247);
  noStroke();
  rect(100, 145, 800, 390, 12);

  fill(45);
  textAlign(LEFT);
  textSize(FONT_TITLE);
  text("구름 관리 안내", 145, 190);

  fill(120);
  textSize(FONT_SMALL);
  text(
    "하늘을 여행한 구름은 이곳에서 다시 형태를 찾습니다.",
    147,
    218
  );

  let xs = [205, 400, 600, 795];

  let titles = [
    "여행",
    "입고",
    "관리",
    "출고"
  ];

  let descriptions = [
    "하늘을 떠돌며\n수분과 흔적을\n머금습니다.",
    "무거워져\n형태를 잃으면\n세탁방으로 옵니다.",
    "세탁과 온도,\n탈수로 다시\n형태를 잡습니다.",
    "완성된 구름은\n다시 하늘로\n돌아갑니다."
  ];

  stroke(205);
  strokeWeight(2);
  line(205, 325, 795, 325);
  noStroke();

  for (let i = 0; i < 4; i++) {
    fill(69, 101, 111);
    ellipse(xs[i], 325, 42);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(FONT_BODY);
    text(i + 1, xs[i], 325);

    fill(45);
    textSize(FONT_HEAD);
    text(titles[i], xs[i], 375);

    fill(100);
    textSize(11);
    textLeading(18);
    text(descriptions[i], xs[i], 425);
  }

  drawCloud(205, 270, 0.35, "cumulus");
  drawCloud(400, 270, 0.35, "incoming");
  drawCloud(600, 270, 0.35, "incoming");
  drawCloud(795, 270, 0.35, "cumulus");

  fill(130);
  textAlign(CENTER);
  textSize(9);
  text(
    "세탁 방법에 따라 구름의 모양과 성질이 달라집니다.",
    500,
    505
  );

  drawButton(390, 570, 220, 42, "입고실로 가기");
}


// 입고표
function drawArrival() {
  drawLaundryBackground();
  drawLaundrySign();
  drawSkyWindow();

  drawCloud(250, 255, 1.2, "incoming");

  fill(115);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text("오늘의 입고 구름", 70, 365);

  fill(45);
  textSize(FONT_HEAD);
  text(currentCloud.name, 70, 395);

  fill(252);
  noStroke();
  rect(520, 115, 405, 445, 12);

  fill(45);
  textAlign(LEFT);
  textSize(22);
  text("입고표", 555, 155);

  fill(130);
  textSize(FONT_SMALL);
  text(
    "입고번호  " + nf(cloudIndex + 1, 3),
    555,
    182
  );

  fill(55);
  textSize(15);
  text(
    currentCloud.route.join("  →  "),
    555,
    220
  );

  drawDivider(555, 242, 890);

  fill(120);
  textSize(FONT_SMALL);
  text("형태 유지율", 555, 270);

  fill(162, 90, 78);
  textSize(FONT_HEAD);
  text(currentCloud.shape + "%", 650, 270);

  fill(120);
  textSize(FONT_SMALL);
  text("현재 상태", 555, 305);

  drawDotMeter(
    555,
    337,
    "수분",
    currentCloud.moisture
  );

  drawDotMeter(
    555,
    370,
    "온기",
    currentCloud.warmth
  );

  drawDotMeter(
    555,
    403,
    "냉기",
    currentCloud.cold
  );

  drawDotMeter(
    555,
    436,
    "먼지",
    currentCloud.dust
  );

  drawDivider(555, 460, 890);

  fill(120);
  textSize(FONT_SMALL);
  text("묻어온 것", 555, 485);

  fill(55);
  textSize(FONT_BODY);
  text(
    currentCloud.extras.join(" · "),
    555,
    510
  );

  fill(120);
  textSize(FONT_SMALL);
  text("권장 관리", 555, 538);

  fill(55);
  textSize(FONT_BODY);
  text(
    currentCloud.recommendation,
    640,
    538
  );

  drawButton(
    620,
    590,
    230,
    42,
    "이동 기록 확인"
  );
}


// 이동 관측도
function drawRoute() {
  background(239, 237, 228);

  fill(45);
  textAlign(LEFT);
  textSize(FONT_TITLE);
  text("구름 이동 관측도", 50, 55);

  fill(115);
  textSize(FONT_SMALL);
  text(
    currentCloud.route.join("  →  "),
    52,
    82
  );

  fill(255);
  noStroke();
  rect(40, 105, 550, 540, 12);

  drawMap();

  fill(255);
  rect(615, 105, 340, 540, 12);

  fill(45);
  textAlign(LEFT);
  textSize(FONT_HEAD);
  text(currentCloud.name, 645, 150);

  fill(120);
  textSize(FONT_SMALL);
  text("이동 기록", 645, 185);

  for (
    let i = 0;
    i < currentCloud.notes.length;
    i++
  ) {

    fill(67, 98, 108);
    ellipse(
      660,
      225 + i * 67,
      25
    );

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(9);
    text(
      i + 1,
      660,
      225 + i * 67
    );

    fill(65);
    textAlign(LEFT, CENTER);
    textSize(12);
    text(
      currentCloud.notes[i],
      687,
      225 + i * 67
    );
  }

  fill(244, 239, 220);
  rect(645, 430, 280, 82, 8);

  fill(120);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text("묻어온 것", 665, 456);

  fill(55);
  textSize(FONT_BODY);
  text(
    currentCloud.extras.join(" · "),
    665,
    484
  );

  drawButton(
    665,
    550,
    240,
    42,
    "세탁실로 가기"
  );
}


// 구름 이동 지도
function drawMap() {
  let positions = {
    "서울": [300, 245],
    "인천": [275, 250],
    "한강": [310, 270],
    "여의도": [292, 267],
    "춘천": [342, 242],

    "강릉": [392, 265],
    "대관령": [370, 275],

    "부산": [380, 420],
    "목포": [275, 415],

    "서해": [220, 345],
    "제주": [320, 525]
  };

  fill(125);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text("입고 전 이동 경로", 75, 140);

  noStroke();
  fill(243, 247, 246);
  rect(65, 160, 500, 440, 8);

  fill(180);
  textSize(9);
  text("서해", 120, 350);
  text("동해", 470, 320);

  // 한반도
  fill(220, 225, 217);
  stroke(194, 201, 193);
  strokeWeight(1.5);

  beginShape();

  vertex(300, 190);
  vertex(335, 197);
  vertex(368, 213);
  vertex(395, 238);
  vertex(410, 268);
  vertex(415, 302);
  vertex(410, 337);
  vertex(420, 370);
  vertex(410, 400);
  vertex(388, 430);

  vertex(365, 445);
  vertex(340, 440);
  vertex(315, 450);
  vertex(290, 445);
  vertex(265, 430);

  vertex(250, 410);
  vertex(255, 390);
  vertex(245, 370);
  vertex(255, 350);
  vertex(248, 330);
  vertex(255, 310);
  vertex(250, 290);
  vertex(260, 270);
  vertex(255, 250);
  vertex(270, 225);

  endShape(CLOSE);

  // 제주
  fill(220, 225, 217);
  ellipse(320, 525, 68, 22);

  // 이동 경로
  noFill();
  stroke(70, 119, 143);
  strokeWeight(3);

  beginShape();

  for (
    let place of currentCloud.route
  ) {

    let p = positions[place];

    if (p) {
      vertex(p[0], p[1]);
    }
  }

  endShape();

  // 위치 표시
  for (
    let i = 0;
    i < currentCloud.route.length;
    i++
  ) {

    let place =
      currentCloud.route[i];

    let p =
      positions[place];

    if (!p) continue;

    noStroke();

    if (
      i ===
      currentCloud.route.length - 1
    ) {

      fill(51, 87, 102);
      ellipse(p[0], p[1], 18);
    }

    else {

      fill(93, 140, 158);
      ellipse(p[0], p[1], 14);
    }

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(8);
    text(i + 1, p[0], p[1]);

    fill(55);
    textSize(FONT_SMALL);
    textAlign(CENTER, BOTTOM);

    let lx = p[0];
    let ly = p[1] - 11;

    if (place === "부산") {
      lx += 18;
      ly += 5;
    }

    if (place === "목포") {
      lx -= 18;
      ly += 5;
    }

    if (place === "서해") {
      lx -= 5;
      ly -= 5;
    }

    if (place === "제주") {
      ly -= 7;
    }

    text(place, lx, ly);
  }

  let first =
    currentCloud.route[0];

  let last =
    currentCloud.route[
      currentCloud.route.length - 1
    ];

  noStroke();

  fill(255, 255, 255, 235);
  rect(85, 540, 105, 45, 6);

  fill(120);
  textAlign(LEFT);
  textSize(8);
  text("출발", 100, 557);

  fill(45);
  textSize(11);
  text(first, 100, 576);

  fill(255, 255, 255, 235);
  rect(200, 540, 105, 45, 6);

  fill(120);
  textSize(8);
  text("도착", 215, 557);

  fill(45);
  textSize(11);
  text(last, 215, 576);
}


// 세탁실
function drawLaundry() {
  drawLaundryBackground();
  drawLaundrySign();
  drawSkyWindow();

  drawCloud(
    205,
    225,
    1.05,
    "incoming"
  );

  fill(120);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text("세탁 대기", 65, 325);

  fill(45);
  textSize(FONT_HEAD);
  text(currentCloud.name, 65, 355);

  // 세탁기 사용 안내
  fill(255, 253, 247);
  noStroke();
  rect(45, 390, 330, 225, 8);

  fill(45);
  textSize(FONT_BODY);
  text("3호기 사용 안내", 70, 420);

  fill(90);
  textSize(10);

  text(
    "세탁   먼지와 불순물을 제거합니다.",
    70,
    452
  );

  text(
    "온도   구름 속 공기의 성질을 조절합니다.",
    70,
    480
  );

  text(
    "탈수   수분량과 형태를 조절합니다.",
    70,
    508
  );

  text(
    "표백제   먼지와 여행의 흔적을 씻어냅니다.",
    70,
    536
  );

  fill(130);
  textSize(9);

  text(
    "※ 과도한 탈수 시 구름이 흩어질 수 있습니다.",
    70,
    570
  );

  text(
    "※ 표백하지 않은 흔적은 출고 후에도 남을 수 있습니다.",
    70,
    592
  );

  drawWasher();

  // 조작부
  fill(255);
  noStroke();
  rect(405, 465, 540, 190, 10);

  fill(80);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text("세탁 코스", 430, 495);

  drawOption(
    515,
    475,
    75,
    36,
    "섬세",
    washCourse === 0
  );

  drawOption(
    600,
    475,
    75,
    36,
    "표준",
    washCourse === 1
  );

  drawOption(
    685,
    475,
    75,
    36,
    "강력",
    washCourse === 2
  );

  fill(80);
  text("물 온도", 430, 540);

  drawOption(
    515,
    520,
    100,
    36,
    "찬물",
    waterTemp === 0
  );

  drawOption(
    625,
    520,
    100,
    36,
    "미온수",
    waterTemp === 1
  );

  fill(80);
  text("탈수", 430, 585);

  drawOption(
    515,
    565,
    75,
    36,
    "약",
    spinLevel === 0
  );

  drawOption(
    600,
    565,
    75,
    36,
    "보통",
    spinLevel === 1
  );

  drawOption(
    685,
    565,
    75,
    36,
    "강",
    spinLevel === 2
  );

  // 표백제
  fill(80);
  text("구름 표백제", 430, 630);

  drawOption(
    515,
    610,
    100,
    36,
    "사용 안 함",
    !useBleach
  );

  drawOption(
    625,
    610,
    100,
    36,
    "사용",
    useBleach
  );

  drawButton(
    790,
    590,
    130,
    45,
    "세탁 시작"
  );
}


// 세탁 중
function drawWashing() {
  drawLaundryBackground();
  drawLaundrySign();
  drawSkyWindow();
  drawWasher();

  washProgress += 0.42;
  washProgress =
    min(washProgress, 100);

  push();

  translate(695, 330);
  rotate(frameCount * 0.05);

  for (
    let i = 0;
    i < 14;
    i++
  ) {

    let a =
      TWO_PI / 14 * i;

    let xx =
      cos(a) * 62;

    let yy =
      sin(a) * 62;

    noStroke();
    fill(245, 250, 250, 180);

    ellipse(
      xx,
      yy,
      12 + (i % 3) * 3
    );
  }

  pop();

  fill(255);
  noStroke();
  rect(350, 510, 300, 90, 10);

  fill(45);
  textAlign(CENTER);
  textSize(FONT_BODY);
  text("구름 세탁 중", 500, 538);

  fill(225);
  rect(390, 565, 220, 10, 5);

  fill(66, 101, 112);

  rect(
    390,
    565,
    220 * washProgress / 100,
    10,
    5
  );

  fill(130);
  textSize(9);

  text(
    floor(washProgress) + "%",
    500,
    585
  );

  if (washProgress >= 100) {
    determineCloudResult();
    scene = "result";
  }
}


// 세탁 결과
function drawResult() {
  drawLaundryBackground();
  drawLaundrySign();
  drawSkyWindow();

  fill(120);
  textAlign(CENTER);
  textSize(FONT_SMALL);
  text("입고", 260, 155);

  drawCloud(
    260,
    260,
    0.85,
    "incoming"
  );

  fill(145);
  textSize(28);
  text("→", 500, 260);

  fill(120);
  textSize(FONT_SMALL);
  text("세탁 후", 740, 155);

  drawCloud(
    740,
    260,
    1.15,
    resultCloud.type
  );

  fill(45);
  textSize(FONT_TITLE);
  text(
    resultCloud.name,
    740,
    370
  );

  fill(90);
  textSize(11);
  text(
    resultCloud.description,
    740,
    402
  );

  if (resultCloud.special) {
    fill(244, 237, 210);
    rect(630, 425, 220, 36, 18);

    fill(75);
    textSize(FONT_SMALL);
    text(
      "관측 기록에 없는 구름",
      740,
      443
    );
  }

  fill(255, 255, 255, 220);
  rect(330, 500, 340, 58, 8);

  fill(80);
  textSize(FONT_SMALL);
  text("형태 유지율", 400, 528);

  if (
    resultCloud.name ===
    "형태 불안정"
  ) {

    fill(165, 90, 80);
    textSize(FONT_HEAD);

    text(
      currentCloud.shape +
      "%  →  42%",
      545,
      529
    );

    drawButton(
      390,
      585,
      220,
      42,
      "다시 세탁하기"
    );
  }

  else {

    fill(65, 105, 112);
    textSize(FONT_HEAD);

    text(
      currentCloud.shape +
      "%  →  100%",
      545,
      529
    );

    drawButton(
      390,
      585,
      220,
      42,
      "출고 준비"
    );
  }
}


// 출고표
function drawShipping() {
  drawLaundryBackground();
  drawLaundrySign();
  drawSkyWindow();

  drawCloud(
    260,
    280,
    1.25,
    resultCloud.type
  );

  fill(120);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text("출고 대기", 100, 400);

  fill(45);
  textSize(FONT_HEAD);
  text(resultCloud.name, 100, 430);

  fill(252);
  noStroke();
  rect(545, 125, 370, 420, 12);

  fill(45);
  textAlign(LEFT);
  textSize(22);
  text("구름 출고표", 580, 165);

  fill(130);
  textSize(FONT_SMALL);

  text(
    "출고번호  " +
    nf(records.length + 1, 3),
    580,
    192
  );

  drawDivider(580, 215, 880);

  drawShippingRow(
    580,
    250,
    "구름 종류",
    resultCloud.name
  );

  drawShippingRow(
    580,
    295,
    "출고 위치",
    "서울 상공"
  );

  drawShippingRow(
    580,
    340,
    "형태 유지율",
    "100%"
  );

  let rainExpected =
    (
      resultCloud.name === "비구름" ||
      resultCloud.name === "먹구름" ||
      resultCloud.name === "적란운" ||
      resultCloud.name === "눈구름"
    )
    ? "있음"
    : "없음";

  drawShippingRow(
    580,
    385,
    "예상 강수",
    rainExpected
  );

  drawDivider(580, 415, 880);

  fill(120);
  textSize(FONT_SMALL);

  text(
    useBleach
      ? "표백 후 남은 흔적"
      : "남겨둔 여행의 흔적",
    580,
    447
  );

  fill(55);
  textSize(FONT_BODY);

  text(
    useBleach
      ? "대부분 제거됨"
      : currentCloud.extras.join(" · "),
    580,
    475
  );

  drawButton(
    620,
    500,
    220,
    40,
    "하늘로 출고"
  );
}


// 출고된 구름
function drawGround() {
  if (
    resultCloud.name === "먹구름"
  ) {
    background(117, 132, 145);
  }

  else if (
    resultCloud.name === "적란운"
  ) {
    background(137, 158, 174);
  }

  else if (
    resultCloud.name === "노을구름"
  ) {
    background(236, 179, 164);
  }

  else if (
    resultCloud.name === "야광구름"
  ) {
    background(82, 93, 126);
  }

  else if (
    resultCloud.name === "파도구름"
  ) {
    background(154, 204, 220);
  }

  else if (
    resultCloud.name === "눈구름"
  ) {
    background(188, 211, 224);
  }

  else {
    background(160, 204, 230);
  }

  drawCityBuildings();

  drawCloud(
    500,
    165,
    1.8,
    resultCloud.type
  );

  drawWeatherFromCloud();

  noStroke();
  fill(255, 255, 255, 225);
  rect(40, 38, 260, 110, 10);

  fill(125);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text(
    "서울 상공 · 18:21",
    60,
    67
  );

  fill(45);
  textSize(FONT_HEAD);
  text(
    resultCloud.name,
    60,
    100
  );

  fill(110);
  textSize(FONT_SMALL);
  text(
    "구름 세탁방 3호기 출고",
    60,
    127
  );

  drawButton(
    780,
    625,
    170,
    40,
    "세탁 기록 보기"
  );
}


// 세탁 기록
function drawRecords() {
  background(239, 236, 226);

  fill(45);
  textAlign(LEFT);
  textSize(FONT_TITLE);
  text("오늘의 세탁 기록", 50, 55);

  fill(115);
  textSize(FONT_SMALL);
  text(
    "하늘로 돌아간 구름",
    52,
    82
  );

  for (
    let i = 0;
    i < records.length;
    i++
  ) {

    let r = records[i];
    let y = 120 + i * 90;

    fill(255);
    noStroke();
    rect(50, y, 680, 70, 8);

    fill(55);
    textSize(FONT_BODY);
    text(
      r.from,
      75,
      y + 26
    );

    fill(115);
    textSize(FONT_SMALL);

    text(
      r.course +
      " · " +
      r.temp +
      " · 탈수 " +
      r.spin +
      " · 표백제 " +
      r.bleach,
      75,
      y + 50
    );

    fill(45);
    textAlign(RIGHT);
    textSize(FONT_HEAD);

    text(
      r.result,
      700,
      y + 40
    );

    textAlign(LEFT);
  }

  fill(255);
  noStroke();
  rect(765, 105, 190, 455, 8);

  fill(45);
  textSize(FONT_BODY);
  text("출고 구름", 790, 140);

  let cloudTypes = [
    "뭉게구름",
    "층운",
    "비구름",
    "새털구름",
    "먹구름",
    "적란운",
    "눈구름",
    "노을구름",
    "야광구름",
    "파도구름"
  ];

  for (
    let i = 0;
    i < cloudTypes.length;
    i++
  ) {

    let name =
      cloudTypes[i];

    fill(
      discovered.includes(name)
      ? 55
      : 175
    );

    textSize(10);

    text(
      discovered.includes(name)
      ? "✓  " + name
      : "□  ???",
      790,
      178 + i * 31
    );
  }

  drawButton(
    780,
    590,
    160,
    42,
    "다음 구름"
  );
}


// 세탁 결과 결정
function determineCloudResult() {
  let moisture =
    currentCloud.moisture;

  let warmth =
    currentCloud.warmth;

  let cold =
    currentCloud.cold;

  let dust =
    currentCloud.dust;

  // 세탁 코스
  if (washCourse === 0) {
    dust -= 15;
    moisture -= 5;
  }

  else if (washCourse === 1) {
    dust -= 35;
    moisture -= 15;
  }

  else {
    dust -= 60;
    moisture -= 30;
  }

  // 표백제를 사용하면 먼지와 흔적이 더 많이 빠진다.
  if (useBleach) {
    dust -= 30;
  }

  // 온도
  if (waterTemp === 0) {
    cold += 15;
    warmth -= 10;
  }

  else {
    warmth += 20;
    cold -= 15;
  }

  // 탈수
  if (spinLevel === 0) {
    moisture -= 5;
  }

  else if (spinLevel === 1) {
    moisture -= 20;
  }

  else {
    moisture -= 45;
  }

  moisture =
    constrain(
      moisture,
      0,
      100
    );

  warmth =
    constrain(
      warmth,
      0,
      100
    );

  cold =
    constrain(
      cold,
      0,
      100
    );

  dust =
    constrain(
      dust,
      0,
      100
    );


  // 여행의 흔적을 남겨야 특수 구름이 만들어진다.

  // 야광구름
  if (
    !useBleach &&
    currentCloud.extras.includes(
      "도시의 불빛"
    ) &&
    spinLevel === 2 &&
    moisture <= 35
  ) {

    resultCloud = {
      name: "야광구름",
      type: "glow",
      special: true,

      description:
        "도시의 불빛이 남은 채 얇게 펼쳐졌다.",

      groundText:
        "어두워질수록 가장자리가 희미하게 빛난다."
    };

    return;
  }


  // 노을구름
  if (
    !useBleach &&
    currentCloud.extras.includes(
      "노을빛"
    ) &&
    waterTemp === 1 &&
    spinLevel === 0
  ) {

    resultCloud = {
      name: "노을구름",
      type: "sunset",
      special: true,

      description:
        "서해에서 머금은 노을빛이 그대로 남았다.",

      groundText:
        "구름 끝이 분홍빛과 주황빛으로 물든다."
    };

    return;
  }


  // 파도구름
  if (
    !useBleach &&
    currentCloud.extras.includes(
      "바닷바람"
    ) &&
    currentCloud.extras.includes(
      "소금기"
    ) &&
    waterTemp === 0 &&
    spinLevel === 1
  ) {

    resultCloud = {
      name: "파도구름",
      type: "wave",
      special: true,

      description:
        "바닷바람과 소금기가 남아 물결처럼 일렁인다.",

      groundText:
        "구름 아래쪽이 파도처럼 천천히 흔들린다."
    };

    return;
  }


  // 눈구름
  if (
    !useBleach &&
    currentCloud.extras.includes(
      "눈 결정"
    ) &&
    cold >= 80 &&
    moisture >= 35
  ) {

    resultCloud = {
      name: "눈구름",
      type: "snow",
      special: false,

      description:
        "찬 공기와 눈 결정이 남아 차갑고 푸르게 변했다.",

      groundText:
        "구름 아래로 작은 눈송이가 떨어진다."
    };

    return;
  }


  // 적란운
  if (
    moisture >= 60 &&
    warmth >= 65
  ) {

    resultCloud = {
      name: "적란운",
      type: "storm",
      special: false,

      description:
        "수분과 따뜻한 공기가 많아 위로 크게 부풀었다.",

      groundText:
        "높게 자란 구름에서 천둥소리가 들린다."
    };

    return;
  }


  // 먹구름
  if (
    moisture >= 45 &&
    dust >= 30
  ) {

    resultCloud = {
      name: "먹구름",
      type: "dark",
      special: false,

      description:
        "먼지와 수분이 많이 남아 짙고 무거워졌다.",

      groundText:
        "하늘빛이 어두워지고 굵은 비가 내린다."
    };

    return;
  }


  // 비구름
  if (
    moisture >= 45 &&
    cold >= 45
  ) {

    resultCloud = {
      name: "비구름",
      type: "rain",
      special: false,

      description:
        "수분을 충분히 남긴 채 차갑게 관리되었다.",

      groundText:
        "구름 아래로 천천히 비가 내린다."
    };

    return;
  }


  // 새털구름
  if (
    moisture <= 30 &&
    spinLevel === 2
  ) {

    resultCloud = {
      name: "새털구름",
      type: "thin",
      special: false,

      description:
        "수분이 빠지면서 얇고 가벼운 형태로 늘어났다.",

      groundText:
        "높은 하늘에서 길고 가볍게 흘러간다."
    };

    return;
  }


  // 층운
  if (
    moisture >= 30 &&
    moisture <= 65 &&
    spinLevel === 0
  ) {

    resultCloud = {
      name: "층운",
      type: "layer",
      special: false,

      description:
        "수분을 남긴 채 넓고 낮은 형태로 퍼졌다.",

      groundText:
        "옅은 구름이 낮은 하늘을 넓게 덮는다."
    };

    return;
  }


  // 뭉게구름
  if (
    moisture >= 25 &&
    moisture <= 55 &&
    warmth >= 25 &&
    warmth <= 70 &&
    spinLevel === 1
  ) {

    resultCloud = {
      name: "뭉게구름",
      type: "cumulus",
      special: false,

      description:
        "수분과 공기의 균형이 맞아 몽글몽글하게 부풀었다.",

      groundText:
        "하얀 구름이 천천히 하늘을 떠다닌다."
    };

    return;
  }


  resultCloud = {
    name: "형태 불안정",
    type: "unstable",
    special: false,

    description:
      "수분과 공기의 균형이 맞지 않아 형태가 잡히지 않았다.",

    groundText:
      "얼마 지나지 않아 다시 형태가 흐트러진다."
  };
}


// 구름 모양
function drawCloud(
  x,
  y,
  s,
  type
) {

  push();

  translate(x, y);
  scale(s);

  noStroke();


  // 세탁 전 구름
  if (type === "incoming") {

    fill(173, 181, 184);

    ellipse(0, 10, 110, 48);
    ellipse(-35, 12, 65, 38);
    ellipse(35, 15, 70, 40);
    ellipse(-5, -15, 60, 48);
    ellipse(-25, 32, 45, 28);
    ellipse(25, 34, 50, 30);

    fill(115, 124, 126, 70);

    ellipse(-28, 8, 13);
    ellipse(25, 20, 10);
    ellipse(4, -10, 8);

    pop();
    return;
  }


  // 형태가 잡히지 않은 구름
  if (type === "unstable") {

    fill(155, 161, 164, 210);

    ellipse(-45, 0, 70, 35);
    ellipse(5, -15, 85, 42);
    ellipse(55, 10, 65, 32);
    ellipse(-10, 25, 55, 25);

    fill(155, 161, 164, 100);

    ellipse(-85, -5, 20);
    ellipse(90, 15, 16);
    ellipse(65, -35, 13);

    pop();
    return;
  }


  // 종류별 색
  if (type === "cumulus") {
    fill(252, 248, 235);
  }

  else if (type === "layer") {
    fill(195, 210, 216);
  }

  else if (type === "rain") {
    fill(126, 151, 168);
  }

  else if (type === "dark") {
    fill(72, 83, 96);
  }

  else if (type === "storm") {
    fill(216, 222, 225);
  }

  else if (type === "thin") {
    fill(247, 250, 252, 205);
  }

  else if (type === "snow") {
    fill(218, 235, 242);
  }

  else if (type === "sunset") {
    fill(245, 189, 166);
  }

  else if (type === "glow") {
    fill(205, 201, 220);
  }

  else if (type === "wave") {
    fill(164, 211, 222);
  }

  else {
    fill(250);
  }


  // 새털구름
  if (type === "thin") {

    ellipse(-30, 0, 135, 20);
    ellipse(35, -10, 120, 16);
    ellipse(15, 13, 155, 13);
  }


  // 층운
  else if (type === "layer") {

    ellipse(-55, 0, 130, 38);
    ellipse(40, 0, 150, 42);
    ellipse(0, 14, 185, 32);
  }


  // 적란운
  else if (type === "storm") {

    fill(126, 140, 151);
    ellipse(0, 25, 135, 55);

    fill(216, 222, 225);

    ellipse(-30, -20, 80, 90);
    ellipse(20, -65, 100, 125);
    ellipse(45, -15, 90, 90);
  }


  // 파도구름
  else if (type === "wave") {

    ellipse(-40, -5, 85, 45);
    ellipse(10, -15, 100, 55);
    ellipse(55, 0, 75, 40);

    fill(119, 184, 204, 150);

    arc(
      -35,
      22,
      70,
      30,
      0,
      PI
    );

    arc(
      20,
      22,
      70,
      30,
      0,
      PI
    );

    arc(
      70,
      20,
      55,
      25,
      0,
      PI
    );
  }


  // 나머지
  else {

    ellipse(0, 0, 100, 50);
    ellipse(-35, 5, 60, 40);
    ellipse(35, 8, 65, 42);
    ellipse(-10, -25, 65, 55);
    ellipse(25, -18, 60, 50);
  }


  // 눈구름
  if (type === "snow") {

    fill(255, 255, 255, 200);

    ellipse(-28, 23, 6);
    ellipse(0, 30, 5);
    ellipse(28, 21, 6);
  }


  // 노을구름
  if (type === "sunset") {

    fill(247, 169, 135, 150);
    ellipse(0, 15, 110, 38);

    fill(245, 194, 205, 130);
    ellipse(-10, -20, 75, 45);

    fill(255, 222, 185, 100);
    ellipse(30, -10, 55, 35);
  }


  // 야광구름
  if (type === "glow") {

    fill(255, 239, 153, 105);
    ellipse(0, 0, 120, 65);

    fill(255, 245, 180, 200);

    ellipse(-28, -10, 5);
    ellipse(18, 8, 4);
    ellipse(40, -12, 5);
    ellipse(-5, -25, 4);
  }

  pop();
}


// 세탁기
function drawWasher() {

  stroke(150);
  strokeWeight(2);

  fill(226);
  rect(470, 130, 450, 315, 18);

  fill(205);
  rect(490, 150, 410, 60, 8);

  noStroke();

  fill(55);
  textAlign(LEFT);
  textSize(FONT_BODY);

  text(
    "구름 전용 세탁기 3호",
    515,
    175
  );

  fill(115);
  textSize(FONT_SMALL);

  text(
    "구름 전용 · 최대 2덩이",
    515,
    195
  );

  // 작동 표시
  if (scene === "washing") {
    fill(89, 137, 103);
  }

  else {
    fill(155);
  }

  ellipse(800, 180, 12);

  // 다이얼
  fill(75);
  ellipse(850, 180, 30);

  fill(190);
  ellipse(850, 180, 7);

  // 드럼
  fill(65, 69, 70);
  ellipse(695, 330, 220);

  fill(119, 164, 184);
  ellipse(695, 330, 180);

  // 세탁기 안 구름
  if (
    scene === "laundry" ||
    scene === "washing"
  ) {

    push();
    translate(695, 330);

    if (scene === "washing") {
      rotate(frameCount * 0.025);
    }

    drawCloud(
      0,
      0,
      0.48,
      "incoming"
    );

    pop();
  }

  fill(60);
  rect(800, 270, 10, 115, 5);
}


// 출고 후 날씨
function drawWeatherFromCloud() {

  let raining =
    (
      resultCloud.name === "비구름" ||
      resultCloud.name === "먹구름" ||
      resultCloud.name === "적란운"
    );


  if (raining) {

    if (
      resultParticles.length < 90
    ) {

      resultParticles.push({
        x: random(300, 700),
        y: random(220, 260),
        speed: random(3, 7)
      });
    }


    for (
      let p of resultParticles
    ) {

      p.y += p.speed;

      stroke(83, 124, 165);
      strokeWeight(2);

      line(
        p.x,
        p.y,
        p.x - 3,
        p.y + 14
      );


      // 표백제를 쓰지 않았을 때 여행의 흔적이 남는다.
      if (!useBleach) {

        if (
          currentCloud.extras.includes(
            "소금기"
          ) &&
          random(1) < 0.012
        ) {

          noStroke();
          fill(245, 245, 235, 200);

          rect(
            p.x + 5,
            p.y,
            3,
            3
          );
        }


        if (
          currentCloud.extras.includes(
            "도시의 불빛"
          ) &&
          random(1) < 0.02
        ) {

          noStroke();
          fill(255, 235, 150, 190);

          ellipse(
            p.x + 7,
            p.y,
            5
          );
        }


        if (
          currentCloud.extras.includes(
            "별빛"
          ) &&
          random(1) < 0.015
        ) {

          noStroke();
          fill(255, 248, 200, 200);

          ellipse(
            p.x,
            p.y,
            4
          );
        }
      }


      if (p.y > height) {
        p.y = random(220, 250);
      }
    }
  }


  // 눈
  if (
    resultCloud.name ===
    "눈구름"
  ) {

    for (
      let i = 0;
      i < 35;
      i++
    ) {

      let xx =
        300 +
        (
          (
            i * 79 +
            frameCount
          ) %
          400
        );

      let yy =
        220 +
        (
          (
            i * 53 +
            frameCount * 0.7
          ) %
          370
        );

      noStroke();
      fill(255);

      ellipse(
        xx,
        yy,
        5
      );
    }
  }


  // 노을빛
  if (
    resultCloud.name ===
    "노을구름"
  ) {

    noStroke();
    fill(255, 196, 158, 28);

    ellipse(
      500,
      210,
      500,
      230
    );
  }


  // 야광 효과
  if (
    resultCloud.name ===
    "야광구름"
  ) {

    noStroke();

    for (
      let i = 0;
      i < 20;
      i++
    ) {

      let xx =
        330 +
        (i * 47) % 340;

      let yy =
        120 +
        (i * 31) % 150;

      fill(
        255,
        245,
        175,
        100 +
        70 *
        sin(
          frameCount * 0.04 + i
        )
      );

      ellipse(
        xx,
        yy,
        4
      );
    }
  }


  // 파도구름 아래의 옅은 물결
  if (
    resultCloud.name ===
    "파도구름"
  ) {

    noFill();
    stroke(225, 245, 250, 120);
    strokeWeight(2);

    for (
      let i = 0;
      i < 4;
      i++
    ) {

      arc(
        390 + i * 75,
        245 +
        sin(
          frameCount * 0.03 + i
        ) * 4,
        80,
        25,
        0,
        PI
      );
    }
  }
}


// 하늘 배경
function drawSkyBackground() {
  background(158, 199, 226);

  noStroke();

  fill(171, 208, 231);
  rect(0, 0, width, 250);

  fill(155, 198, 226);
  rect(0, 250, width, 250);

  fill(218, 219, 211);
  rect(0, 500, width, 200);
}


// 세탁방 내부
function drawLaundryBackground() {
  background(224, 235, 239);

  noStroke();

  fill(239, 241, 236);
  rect(0, 0, width, 540);

  fill(197, 207, 205);
  rect(0, 525, width, 15);

  fill(192, 211, 218);
  rect(0, 540, width, 160);

  stroke(169, 191, 198);
  strokeWeight(1);

  for (
    let x = 0;
    x < width;
    x += 100
  ) {
    line(x, 540, x, height);
  }

  for (
    let y = 540;
    y < height;
    y += 60
  ) {
    line(0, y, width, y);
  }
}


// 세탁방 간판
function drawLaundrySign() {
  noStroke();

  fill(53, 70, 73);
  rect(45, 30, 300, 68, 5);

  fill(245);

  textAlign(LEFT, CENTER);
  textSize(FONT_HEAD);

  text(
    "구름 세탁방",
    75,
    57
  );

  textSize(FONT_SMALL);

  text(
    "하늘 관리 구역 3번",
    76,
    82
  );
}


// 창밖 하늘
function drawSkyWindow() {
  noStroke();

  fill(151, 199, 224);
  rect(735, 25, 220, 150, 5);

  drawCloud(
    790,
    75,
    0.25,
    "cumulus"
  );

  drawCloud(
    905,
    120,
    0.2,
    "thin"
  );

  fill(90, 112, 125, 80);

  for (
    let x = 755;
    x < 940;
    x += 18
  ) {

    let h =
      5 + (x % 13);

    rect(
      x,
      160 - h,
      13,
      h
    );
  }

  stroke(245);
  strokeWeight(5);

  line(
    845,
    25,
    845,
    175
  );

  line(
    735,
    100,
    955,
    100
  );

  noStroke();

  fill(255, 255, 255, 190);
  rect(755, 135, 95, 24, 12);

  fill(80);

  textAlign(CENTER, CENTER);
  textSize(8);

  text(
    "현재 고도 2,400m",
    802,
    147
  );
}


function drawShippingRow(
  x,
  y,
  label,
  value
) {

  fill(120);
  textAlign(LEFT);
  textSize(FONT_SMALL);
  text(label, x, y);

  fill(50);
  textSize(FONT_BODY);
  text(value, x + 115, y);
}


function drawDivider(
  x1,
  y,
  x2
) {

  stroke(225);
  strokeWeight(1);
  line(x1, y, x2, y);
  noStroke();
}


function drawDotMeter(
  x,
  y,
  label,
  value
) {

  fill(75);

  textAlign(LEFT, CENTER);
  textSize(FONT_SMALL);
  text(label, x, y);

  let count =
    round(
      map(
        value,
        0,
        100,
        0,
        5
      )
    );

  for (
    let i = 0;
    i < 5;
    i++
  ) {

    if (i < count) {
      fill(73, 105, 115);
    }

    else {
      fill(225);
    }

    ellipse(
      x + 100 + i * 24,
      y,
      13
    );
  }
}


function drawOption(
  x,
  y,
  w,
  h,
  label,
  selected
) {

  noStroke();

  if (selected) {
    fill(58, 78, 82);
    rect(x, y, w, h, 7);
    fill(255);
  }

  else {
    fill(221);
    rect(x, y, w, h, 7);
    fill(70);
  }

  textAlign(CENTER, CENTER);
  textSize(FONT_SMALL);

  text(
    label,
    x + w / 2,
    y + h / 2
  );
}


function drawButton(
  x,
  y,
  w,
  h,
  label
) {

  noStroke();

  fill(55, 75, 79);
  rect(x, y, w, h, 8);

  fill(255);

  textAlign(CENTER, CENTER);
  textSize(11);

  text(
    label,
    x + w / 2,
    y + h / 2
  );
}


function drawTinyCity() {
  noStroke();

  fill(108, 120, 128);

  for (
    let x = 0;
    x < width;
    x += 55
  ) {

    let h =
      30 + (x % 80);

    rect(
      x,
      700 - h,
      45,
      h
    );
  }
}


function drawCityBuildings() {
  noStroke();

  fill(92, 103, 113);

  rect(0, 430, 130, 270);
  rect(145, 500, 160, 200);
  rect(320, 380, 120, 320);
  rect(455, 470, 170, 230);
  rect(640, 400, 140, 300);
  rect(795, 510, 205, 190);

  fill(230, 216, 151);

  for (
    let x = 20;
    x < width;
    x += 50
  ) {

    for (
      let y = 450;
      y < 680;
      y += 45
    ) {

      rect(
        x,
        y,
        12,
        17
      );
    }
  }
}


// 세탁 기록 저장
function saveRecord() {
  let courses = [
    "섬세",
    "표준",
    "강력"
  ];

  let temps = [
    "찬물",
    "미온수"
  ];

  let spins = [
    "약",
    "보통",
    "강"
  ];

  records.push({
    from: currentCloud.name,
    course: courses[washCourse],
    temp: temps[waterTemp],
    spin: spins[spinLevel],
    bleach: useBleach ? "사용" : "미사용",
    result: resultCloud.name
  });

  if (
    resultCloud.name !==
    "형태 불안정" &&
    !discovered.includes(
      resultCloud.name
    )
  ) {

    discovered.push(
      resultCloud.name
    );
  }
}


// 다음 입고 구름
function nextCloud() {
  cloudIndex++;

  if (
    cloudIndex >=
    clouds.length
  ) {
    cloudIndex = 0;
  }

  currentCloud =
    clouds[cloudIndex];

  washCourse = 1;
  waterTemp = 0;
  spinLevel = 1;
  useBleach = false;

  resultCloud = null;
  resultParticles = [];

  scene = "sky";
}


function changeScene(next) {
  scene = next;
  sceneStart = millis();
}


// 마우스 클릭
function mousePressed() {

  if (scene === "sky") {

    if (
      inside(
        585,
        395,
        205,
        40
      )
    ) {
      changeScene("rise");
    }
  }


  else if (scene === "exterior") {

    if (
      inside(
        405,
        640,
        190,
        40
      )
    ) {
      scene = "guide";
    }
  }


  else if (scene === "guide") {

    if (
      inside(
        390,
        570,
        220,
        42
      )
    ) {
      scene = "arrival";
    }
  }


  else if (scene === "arrival") {

    if (
      inside(
        620,
        590,
        230,
        42
      )
    ) {
      scene = "route";
    }
  }


  else if (scene === "route") {

    if (
      inside(
        665,
        550,
        240,
        42
      )
    ) {
      scene = "laundry";
    }
  }


  else if (scene === "laundry") {

    // 세탁 코스
    if (
      inside(
        515,
        475,
        75,
        36
      )
    ) {
      washCourse = 0;
    }

    if (
      inside(
        600,
        475,
        75,
        36
      )
    ) {
      washCourse = 1;
    }

    if (
      inside(
        685,
        475,
        75,
        36
      )
    ) {
      washCourse = 2;
    }


    // 물 온도
    if (
      inside(
        515,
        520,
        100,
        36
      )
    ) {
      waterTemp = 0;
    }

    if (
      inside(
        625,
        520,
        100,
        36
      )
    ) {
      waterTemp = 1;
    }


    // 탈수
    if (
      inside(
        515,
        565,
        75,
        36
      )
    ) {
      spinLevel = 0;
    }

    if (
      inside(
        600,
        565,
        75,
        36
      )
    ) {
      spinLevel = 1;
    }

    if (
      inside(
        685,
        565,
        75,
        36
      )
    ) {
      spinLevel = 2;
    }


    // 표백제
    if (
      inside(
        515,
        610,
        100,
        36
      )
    ) {
      useBleach = false;
    }

    if (
      inside(
        625,
        610,
        100,
        36
      )
    ) {
      useBleach = true;
    }


    // 세탁 시작
    if (
      inside(
        790,
        590,
        130,
        45
      )
    ) {

      washProgress = 0;
      resultParticles = [];
      scene = "washing";
    }
  }


  else if (scene === "result") {

    if (
      inside(
        390,
        585,
        220,
        42
      )
    ) {

      if (
        resultCloud.name ===
        "형태 불안정"
      ) {
        scene = "laundry";
      }

      else {
        scene = "shipping";
      }
    }
  }


  else if (scene === "shipping") {

    if (
      inside(
        620,
        500,
        220,
        40
      )
    ) {

      resultParticles = [];
      scene = "ground";
    }
  }


  else if (scene === "ground") {

    if (
      inside(
        780,
        625,
        170,
        40
      )
    ) {

      saveRecord();
      scene = "records";
    }
  }


  else if (scene === "records") {

    if (
      inside(
        780,
        590,
        160,
        42
      )
    ) {
      nextCloud();
    }
  }
}


function inside(
  x,
  y,
  w,
  h
) {

  return (
    mouseX >= x &&
    mouseX <= x + w &&
    mouseY >= y &&
    mouseY <= y + h
  );
}