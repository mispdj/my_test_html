// 랜덤 메시지와 배경 목록
const messages = [
  "오늘도 멋진 하루 되세요! ☀️",
  "당신은 최고의 사람입니다 💪",
  "웃으면 복이 와요 😊",
  "행복은 마음속에 있어요 💖",
  "새로운 시작을 응원합니다 🚀",
  "기회는 준비된 자에게 옵니다 🌈",
  "당신의 가능성은 무한합니다 🌟"
];

const colors = [
  "linear-gradient(135deg, #ff9a9e, #fad0c4)",
  "linear-gradient(135deg, #a18cd1, #fbc2eb)",
  "linear-gradient(135deg, #84fab0, #8fd3f4)",
  "linear-gradient(135deg, #fccb90, #d57eeb)",
  "linear-gradient(135deg, #6a11cb, #2575fc)",
  "linear-gradient(135deg, #ffecd2, #fcb69f)",
  "linear-gradient(135deg, #cfd9df, #e2ebf0)"
];

// 요소 가져오기
const messageDiv = document.getElementById("message");
const changeBtn = document.getElementById("changeBtn");
const clockDiv = document.getElementById("clock");
const startBtn = document.getElementById("startBtn");
const nameInput = document.getElementById("nameInput");
const content = document.getElementById("content");
const welcomeSection = document.getElementById("welcome-section");

// 이름 입력 후 시작
startBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") {
    alert("이름을 입력해주세요 😄");
    return;
  }

  // 이름 저장 (localStorage)
  localStorage.setItem("visitorName", name);

  // 화면 전환
  welcomeSection.style.display = "none";
  content.style.display = "block";

  messageDiv.textContent = `환영합니다, ${name}님! 👋`;
});

// 버튼 클릭 시 메시지 & 배경 변경
changeBtn.addEventListener("click", () => {
  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  messageDiv.textContent = randomMsg;
  document.body.style.background = randomColor;

  // 애니메이션 효과
  messageDiv.classList.add("animate");
  setTimeout(() => messageDiv.classList.remove("animate"), 500);
});

// 시계 표시 함수
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("ko-KR", { hour12: false });
  clockDiv.textContent = `⏰ 현재 시간: ${time}`;
}

setInterval(updateClock, 1000);
updateClock();

// 방문자 이름 자동 복원
window.addEventListener("load", () => {
  const savedName = localStorage.getItem("visitorName");
  if (savedName) {
    welcomeSection.style.display = "none";
    content.style.display = "block";
    messageDiv.textContent = `다시 오셨군요, ${savedName}님! 👋`;
  }
});
