// BẢNG MÀU 
let mauNen = "#FFEEF5";
let mauChamTrangTri = "#FFB4D2";
let mauMay = "#FFFFFF";

let mauTieuDe = "#FF78AA";
let mauChuPhu = "#666666";

let mauNut = "#FF96BE";
let mauNutSang = "#FFD2E1";
let mauChuNut = "#FFFFFF";

let mauBongNgoai = "#FF78AA";
let mauBongTrong = "#FFE65A";
let mauBongSang = "#FFFFFF";

let mauVan = "#78BEFF";
let mauVanSang = "#DCF5FF";

let mauGachHong = "#FF96B4";
let mauGachVang = "#FFD264";
let mauGachXanh = "#82D2FF";
let mauGachSang = "#FFFFFF";

let mauChuGame = "#5A4664";
let mauKhungThua = "#FFFFFF";
let mauGameOver = "#FF648C";
let mauHatVo = "#FFAA50";


// BIẾN GAME
let bongX, bongY;
let tocDoBongX, tocDoBongY;
let kichThuocBong = 18;

let vanX, vanY;
let vanRong = 115;
let vanCao = 18;

let gach = [];
let soHang = 4;
let soCot = 8;
let gachRong = 58;
let gachCao = 24;
let khoangCach = 8;

let diem = 0;
let capDo = 1;
let trangThaiGame = "batdau";

let hatVo = [];
let phaoHoa = [];

let nhacNen;
let amThua;

let daoDongCham;
let daoDongVo;
let envCham;
let envVo;

// LOAD ÂM THANH
function preload() {
  nhacNen = loadSound("nhacnen.mp3");
  amThua = loadSound("thuagame.mp3");
}


// SETUP
function setup() {
  createCanvas(640, 520);
  vanY = height - 50;

  // âm bóng chạm: tự tạo tiếng ngắn
  daoDongCham = new p5.Oscillator("sine");
  daoDongCham.start();
  daoDongCham.amp(0);

  envCham = new p5.Envelope();
  envCham.setADSR(0.001, 0.04, 0, 0.04);
  envCham.setRange(0.22, 0);

  // âm gạch vỡ: tự tạo tiếng pop
  daoDongVo = new p5.Oscillator("triangle");
  daoDongVo.start();
  daoDongVo.amp(0);

  envVo = new p5.Envelope();
  envVo.setADSR(0.001, 0.07, 0, 0.07);
  envVo.setRange(0.3, 0);

  datLaiBong();
  taoGach();
}


// DRAW
function draw() {
  veNen();

  if (trangThaiGame == "batdau") {
    veManHinhBatDau();
  } else if (trangThaiGame == "choi") {
    veVaDiChuyenBong();
    veVaDiChuyenVan();
    veGach();
    veHatVo();
    veThongTin();

    kiemTraTuong();
    kiemTraVan();
    kiemTraGach();
    kiemTraQuaMan();
  } else if (trangThaiGame == "thua") {
    veManHinhThua();
    vePhaoHoa();
  }
}


// ÂM THANH
function phatAmCham() {
  daoDongCham.freq(500);
  envCham.play(daoDongCham);
}

function phatAmVo() {
  daoDongVo.freq(random(750, 1000));
  envVo.play(daoDongVo);
}

function batNhacNen() {
  if (nhacNen && nhacNen.isLoaded()) {
    nhacNen.setVolume(0.35);

    if (!nhacNen.isPlaying()) {
      nhacNen.loop();
    }
  }
}

function dungNhacNen() {
  if (nhacNen && nhacNen.isPlaying()) {
    nhacNen.stop();
  }
}

function phatAmThua() {
  if (amThua && amThua.isLoaded()) {
    amThua.play();
  }
}


// NỀN
function veNen() {
  background(mauNen);

  noStroke();

  // nền chấm tròn vui nhộn
  for (let i = 0; i < 35; i++) {
    let x = (i * 83 + frameCount * 0.5) % width;
    let y = (i * 47) % height;

    fill(mauChamTrangTri + "70");
    circle(x, y, 12);
  }

  // mây trang trí
  fill(mauMay + "B4");
  ellipse(90, 80, 70, 35);
  ellipse(120, 75, 60, 35);
  ellipse(500, 90, 80, 35);
  ellipse(535, 85, 60, 35);
}


// MÀN HÌNH BẮT ĐẦU
function veManHinhBatDau() {
  textAlign(CENTER, CENTER);

  fill(mauTieuDe);
  textSize(55);
  text("벽돌깨기", width / 2, 150);

  fill(mauChuPhu);
  textSize(20);
  text("알록달록한 벽돌을 모두 깨보세요!", width / 2, 220);

  veNut(width / 2 - 90, 260, 180, 58, "시작");

  fill(mauChuPhu);
  textSize(14);
  text("스페이스바 또는 시작 버튼 클릭", width / 2, 345);
}

function veNut(x, y, w, h, chu) {
  noStroke();

  fill(mauNut);
  rect(x, y, w, h, 30);

  fill(mauNutSang);
  rect(x + 8, y + 7, w - 16, 16, 20);

  fill(mauChuNut);
  textSize(24);
  textAlign(CENTER, CENTER);
  text(chu, x + w / 2, y + h / 2 + 2);
}

function batDauGame() {
  trangThaiGame = "choi";
  batNhacNen();
}


// BÓNG
function veVaDiChuyenBong() {
  noStroke();

  fill(mauBongNgoai + "82");
  circle(bongX, bongY, kichThuocBong + 14);

  fill(mauBongTrong);
  circle(bongX, bongY, kichThuocBong);

  fill(mauBongSang);
  circle(bongX - 4, bongY - 4, 5);

  bongX += tocDoBongX;
  bongY += tocDoBongY;
}

function datLaiBong() {
  bongX = width / 2;
  bongY = height - 90;
  tocDoBongX = random(-4, 4);
  if (tocDoBongX > -1 && tocDoBongX < 1) {
    tocDoBongX = 3;
  }
  tocDoBongY = -5 - capDo * 0.25;
}

// VÁN
function veVaDiChuyenVan() {
  vanX = mouseX - vanRong / 2;

  if (keyIsDown(LEFT_ARROW)) {
    vanX -= 8;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    vanX += 8;
  }

  vanX = constrain(vanX, 0, width - vanRong);
  noStroke();
  fill(mauVan);
  rect(vanX, vanY, vanRong, vanCao, 12);
  fill(mauVanSang);
  rect(vanX + 12, vanY + 4, vanRong - 24, 5, 8);
}

// GẠCH
function taoGach() {
  gach = [];
  for (let h = 0; h < soHang; h++) {
    gach[h] = [];
  for (let c = 0; c < soCot; c++) {
      if (capDo % 2 == 1) {
        gach[h][c] = 1;
      } else {
        if ((h + c) % 2 == 0) {
          gach[h][c] = 1;
        } else {
          gach[h][c] = 0;
        }
      }
    }
  }
}

function veGach() {
  let batDauX = 38;
  let batDauY = 82;
  for (let h = 0; h < soHang; h++) {
    for (let c = 0; c < soCot; c++) {
      if (gach[h][c] == 1) {
        let x = batDauX + c * (gachRong + khoangCach);
        let y = batDauY + h * (gachCao + khoangCach);
        stroke("#FFFFFF");
        strokeWeight(2);
        if (h % 3 == 0) {
          fill(mauGachHong);
        } else if (h % 3 == 1) {
          fill(mauGachVang);
        } else {
          fill(mauGachXanh);
        }
        rect(x, y, gachRong, gachCao, 8);
        noStroke();
        fill(mauGachSang + "50");
        rect(x + 6, y + 5, gachRong - 12, 5, 8);
      }
    }
  }
}

// VA CHẠM
function kiemTraTuong() {
  if (bongX - kichThuocBong / 2 < 0 || bongX + kichThuocBong / 2 > width) {
    tocDoBongX *= -1;
    phatAmCham();
  }
  if (bongY - kichThuocBong / 2 < 0) {
    tocDoBongY *= -1;
    phatAmCham();
  }
  if (bongY - kichThuocBong / 2 > height) {
    trangThaiGame = "thua";
    dungNhacNen();
    phatAmThua();
    taoPhaoHoa(width / 2, height / 2 + 10);
  }
}

function kiemTraVan() {
  if (
    bongX > vanX &&
    bongX < vanX + vanRong &&
    bongY + kichThuocBong / 2 > vanY &&
    bongY - kichThuocBong / 2 < vanY + vanCao
  ) {
    tocDoBongY = -abs(tocDoBongY);

    let diemCham = bongX - (vanX + vanRong / 2);
    tocDoBongX = diemCham * 0.08;
    phatAmCham();
  }
}

function kiemTraGach() {
  let batDauX = 38;
  let batDauY = 82;
  for (let h = 0; h < soHang; h++) {
    for (let c = 0; c < soCot; c++) {
      if (gach[h][c] == 1) {
        let x = batDauX + c * (gachRong + khoangCach);
        let y = batDauY + h * (gachCao + khoangCach);
        
        if (
          bongX + kichThuocBong / 2 > x &&
          bongX - kichThuocBong / 2 < x + gachRong &&
          bongY + kichThuocBong / 2 > y &&
          bongY - kichThuocBong / 2 < y + gachCao
        ) {
          gach[h][c] = 0;
          diem += 10;
          tocDoBongY *= -1;
          taoHatVo(x + gachRong / 2, y + gachCao / 2);
          phatAmVo();
        }
      }
    }
  }
}

// HIỆU ỨNG VỠ GẠCH
function taoHatVo(x, y) {
  for (let i = 0; i < 12; i++) {
    hatVo.push([
      x,
      y,
      random(-3, 3),
      random(-3, 3),
      random(15, 28)
    ]);
  }
}

function veHatVo() {
  for (let i = hatVo.length - 1; i >= 0; i--) {
    let p = hatVo[i];
    noStroke();
    fill(mauHatVo);
    circle(p[0], p[1], p[4] / 2);
    p[0] += p[2];
    p[1] += p[3];
    p[4] -= 1;
    if (p[4] <= 0) {
      hatVo.splice(i, 1);
    }
  }
}

// ĐIỂM + LEVEL
function veThongTin() {
  noStroke();
  fill(mauChuGame);
  textSize(18);
  textAlign(LEFT, TOP);
  text("점수: " + diem, 20, 20);
  text("레벨: " + capDo, 530, 20);
}

function kiemTraQuaMan() {
  let dem = 0;
  for (let h = 0; h < soHang; h++) {
    for (let c = 0; c < soCot; c++) {
      if (gach[h][c] == 1) {
        dem++;
      }
    }
  }

  if (dem == 0) {
    capDo++;
    if (soHang < 7) {
      soHang++;
    }

    datLaiBong();
    taoGach();
  }
}

// MÀN HÌNH THUA
function veManHinhThua() {
  textAlign(CENTER, CENTER);
  fill(mauKhungThua + "DC");
  rect(120, 120, 400, 280, 30);
  fill(mauGameOver);
  textSize(34);
  text("GAME OVER", width / 2, 180);
  fill(mauChuPhu);
  textSize(22);
  text("획득 점수: " + diem + "점", width / 2, 235);
  veNut(width / 2 - 90, 285, 180, 58, "다시 시작");
  fill(mauChuPhu);
  textSize(14);
  text("스페이스바 또는 버튼 클릭", width / 2, 365);
}

function taoPhaoHoa(x, y) {
  phaoHoa = [];
  for (let i = 0; i < 40; i++) {
    phaoHoa.push([
      x,
      y,
      random(-5, 5),
      random(-5, 5),
      random(20, 40),
      random(["#FF78AA", "#FFD264", "#82D2FF", "#CDB4DB", "#FFFFFF"])
    ]);
  }
}

function vePhaoHoa() {
  for (let i = phaoHoa.length - 1; i >= 0; i--) {
    let p = phaoHoa[i];
    noStroke();
    fill(p[5]);
    circle(p[0], p[1], 6);
    p[0] += p[2];
    p[1] += p[3];
    p[4] -= 1;
    if (p[4] <= 0) {
      phaoHoa.splice(i, 1);
    }
  }
}

// CHUỘT + PHÍM
function mousePressed() {
  // nút 시작
  if (trangThaiGame == "batdau") {
    if (
      mouseX > width / 2 - 90 &&
      mouseX < width / 2 + 90 &&
      mouseY > 260 &&
      mouseY < 318
    ) {
      batDauGame();
    }
  }

  // nút 다시 시작
  if (trangThaiGame == "thua") {
    if (
      mouseX > width / 2 - 90 &&
      mouseX < width / 2 + 90 &&
      mouseY > 285 &&
      mouseY < 343
    ) {
      choiLai();
    }
  }
}

function keyPressed() {
  if (key == " " && trangThaiGame == "batdau") {
    batDauGame();
  }
  if ((key == " ") && trangThaiGame == "thua") {
    choiLai();
  }
}

function choiLai() {
  diem = 0;
  capDo = 1;
  soHang = 4;
  hatVo = [];
  phaoHoa = [];
  datLaiBong();
  taoGach();
  trangThaiGame = "choi";
  batNhacNen();
}
