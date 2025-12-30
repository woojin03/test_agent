const chatBody = document.getElementById("chatBody");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const resetBtn = document.getElementById("resetChat");
const scenarioCards = document.querySelectorAll(".scenario-card");
const statePanel = document.getElementById("statePanel");
const scorePanel = document.getElementById("scorePanel");
const scoreNote = document.getElementById("scoreNote");

const state = {
  drink: null,
  size: null,
  temp: null,
  confirmed: false,
};

const responses = {
  greet: "안녕하세요. 어떤 메뉴를 시키겠습니까?",
  askSize: "사이즈는 어떻게 드릴까요?",
  askTemp: "따뜻한 걸로 드릴까요, 아이스로 드릴까요?",
  confirm: (order) =>
    `네, ${order.temp} ${order.drink} ${order.size} 사이즈로 맞으실까요?`,
  done: "주문이 끝났습니다. 잠시만 기다려주세요.",
  eval: "지금 나눈 대화를 평가 중입니다.",
};

const fakeScore = () => `${Math.floor(Math.random() * 2) + 4}점`;

const addBubble = (text, who = "agent") => {
  const bubble = document.createElement("div");
  bubble.className = `bubble ${who}`;
  bubble.textContent = text;
  chatBody.appendChild(bubble);
  chatBody.scrollTop = chatBody.scrollHeight;
};

const updateStatePanel = () => {
  const values = [state.drink, state.size, state.temp];
  [...statePanel.querySelectorAll("strong")].forEach((el, idx) => {
    el.textContent = values[idx] || "-";
  });
};

const setScore = (value) => {
  scorePanel.querySelector("strong").textContent = value;
  scoreNote.textContent = "평가가 완료되었습니다.";
};

const resetChat = () => {
  chatBody.innerHTML = "";
  state.drink = null;
  state.size = null;
  state.temp = null;
  state.confirmed = false;
  updateStatePanel();
  setScore("대기 중");
  scoreNote.textContent = "주문 확인 이후 평가가 출력됩니다.";
  addBubble(responses.greet, "agent");
};

const handleFlow = (input) => {
  if (!state.drink) {
    state.drink = input;
    updateStatePanel();
    addBubble(responses.askSize, "agent");
    return;
  }
  if (!state.size) {
    state.size = input;
    updateStatePanel();
    addBubble(responses.askTemp, "agent");
    return;
  }
  if (!state.temp) {
    state.temp = input;
    updateStatePanel();
    addBubble(responses.confirm(state), "agent");
    state.confirmed = true;
    return;
  }
  if (state.confirmed) {
    addBubble(responses.done, "agent");
    addBubble(responses.eval, "agent");
    setTimeout(() => {
      setScore(fakeScore());
      addBubble("평가가 끝났습니다.", "agent");
    }, 900);
  }
};

sendBtn.addEventListener("click", () => {
  const text = chatInput.value.trim();
  if (!text) return;
  addBubble(text, "user");
  chatInput.value = "";
  setTimeout(() => handleFlow(text), 300);
});

chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendBtn.click();
  }
});

resetBtn.addEventListener("click", resetChat);

scenarioCards.forEach((card) => {
  card.addEventListener("click", () => {
    scenarioCards.forEach((item) => item.classList.remove("is-active"));
    card.classList.add("is-active");
  });
});

resetChat();
