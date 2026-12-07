let 큼 = false;

function 글자바꾸기() {
  let p = document.getElementById("소개글");
  if (!큼) {
    p.style.fontSize = "20px";
    p.style.color = "#FFD700";
    p.style.backgroundColor = "#2b1116";
    p.style.padding = "15px";
    p.style.borderRadius = "8px";
    큼 = true;
  } else {
    p.style.fontSize = "16px";
    p.style.color = "#e0e0e0";
    p.style.backgroundColor = "transparent";
    p.style.padding = "0px";
    큼 = false;
  }
}

let 사진목록 = [
  "image&media/2013우승.jpg",
  "image&media/2015우승.jpg",
  "image&media/2016우승.jpg",
  "image&media/2023우승.jpg",
  "image&media/2024우승.jpg",
  "image&media/2025우승.jpg",
];

let 설명목록 = [
  "2013 월드 챔피언십 우승 - 데뷔 첫 해 우승 (V1)",
  "2015 월드 챔피언십 우승 - 15승 1패 압도적 우승 (V2)",
  "2016 월드 챔피언십 우승 - 사상 최초 2연패 (V3)",
  "2023 월드 챔피언십 우승 - 7년 만에 우승 (V4)",
  "2024 월드 챔피언십 우승 - 통산 5회 우승 및 파이널 MVP (V5)",
  "2025 월드 챔피언십 우승 - 통산 6회 우승 및 쓰리핏 달성 (V6)",
];

let 번호 = 0;

function 다음사진() {
  번호++;
  if (번호 >= 사진목록.length) {
    번호 = 0;
  }
  보여주기();
}

function 이전사진() {
  번호--;
  if (번호 < 0) {
    번호 = 사진목록.length - 1;
  }
  보여주기();
}

function 보여주기() {
  document.getElementById("사진").src = 사진목록[번호];
  document.getElementById("사진설명").innerHTML = 설명목록[번호];
}
