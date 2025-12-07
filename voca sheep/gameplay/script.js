// ===== DATA LEVEL + CÂU HỎI =====
// type: "meaning" (영-한 의미), "odd" (동/반의어), "fill" (빈칸)

const level1Meaning = {
  name: "Level 1: Meaning",
  questions: [
    { type: "meaning", word: "convey",
      question: 'Choose the <b>correct meaning</b> of "<b>convey</b>":',
      choices: ["전달하다", "책임", "관습, 관례", "궁극적으로"],
      correctIndex: 0, explanation: "convey = 전달하다." },
    { type: "meaning", word: "diminish",
      question: 'Choose the <b>correct meaning</b> of "<b>diminish</b>":',
      choices: ["제약하다, 제한하다", "감소하다, 줄이다", "동반하다", "내재하는, 본질적인"],
      correctIndex: 1, explanation: "diminish = 감소하다, 줄이다." },
    { type: "meaning", word: "inherent",
      question: 'Choose the <b>correct meaning</b> of "<b>inherent</b>":',
      choices: ["내재하는, 본질적인", "기여하다, 원인이 되다", "인식하다", "관습, 관례"],
      correctIndex: 0, explanation: "inherent = 내재하는, 본질적인." },
    { type: "meaning", word: "accountability",
      question: 'Choose the <b>correct meaning</b> of "<b>accountability</b>":',
      choices: ["책임", "궁극적으로", "제약하다, 제한하다", "전달하다"],
      correctIndex: 0, explanation: "accountability = 책임." },
    { type: "meaning", word: "accompany",
      question: 'Choose the <b>correct meaning</b> of "<b>accompany</b>":',
      choices: ["함께 하다, 동반하다", "관습, 관례", "인식하다", "기여하다, 원인이 되다"],
      correctIndex: 0, explanation: "accompany = 함께 하다, 동반하다." },
    { type: "meaning", word: "contribute",
      question: 'Choose the <b>correct meaning</b> of "<b>contribute</b>":',
      choices: ["궁극적으로", "기여하다, 원인이 되다", "내재하는, 본질적인", "전달하다"],
      correctIndex: 1, explanation: "contribute = 기여하다, 원인이 되다." },
    { type: "meaning", word: "perceive",
      question: 'Choose the <b>correct meaning</b> of "<b>perceive</b>":',
      choices: ["인식하다", "감소하다, 줄이다", "관습, 관례", "동반하다"],
      correctIndex: 0, explanation: "perceive = 인식하다." },
    { type: "meaning", word: "constrain",
      question: 'Choose the <b>correct meaning</b> of "<b>constrain</b>":',
      choices: ["인식하다", "내재하는, 본질적인", "제약하다, 제한하다", "궁극적으로"],
      correctIndex: 2, explanation: "constrain = 제약하다, 제한하다." },
    { type: "meaning", word: "convention",
      question: 'Choose the <b>correct meaning</b> of "<b>convention</b>":',
      choices: ["관습, 관례", "전달하다", "책임", "기여하다, 원인이 되다"],
      correctIndex: 0, explanation: "convention = 관습, 관례." },
    { type: "meaning", word: "ultimately",
      question: 'Choose the <b>correct meaning</b> of "<b>ultimately</b>":',
      choices: ["궁극적으로", "제약하다, 제한하다", "감소하다, 줄이다", "함께 하다, 동반하다"],
      correctIndex: 0, explanation: "ultimately = 궁극적으로." },
  ],
};

// Level 2: 10 동의어 trước, 10 반의어 sau (không shuffle thứ tự)
const level2SynAnt = {
  name: "Level 2: Synonyms & Antonyms",
  questions: [
    // SYNONYMS 1~10
    { type: "odd", mode: "synonym", base: "convey",
      question: 'Choose the <b>synonym</b> of "<b>convey</b>":',
      choices: ["transmit", "retain", "confine", "initially"],
      correctIndex: 0, explanation: '"transmit" has a similar meaning to "convey".' },
    { type: "odd", mode: "synonym", base: "diminish",
      question: 'Choose the <b>synonym</b> of "<b>diminish</b>":',
      choices: ["decrease", "increase", "constrain", "escort"],
      correctIndex: 0, explanation: '"decrease" has a similar meaning to "diminish".' },
    { type: "odd", mode: "synonym", base: "inherent",
      question: 'Choose the <b>synonym</b> of "<b>inherent</b>":',
      choices: ["intrinsic", "external", "practice", "confine"],
      correctIndex: 0, explanation: '"intrinsic" has a similar meaning to "inherent".' },
    { type: "odd", mode: "synonym", base: "accountability",
      question: 'Choose the <b>synonym</b> of "<b>accountability</b>":',
      choices: ["responsibility", "irresponsibility", "deviation", "release"],
      correctIndex: 0, explanation: '"responsibility" has a similar meaning to "accountability".' },
    { type: "odd", mode: "synonym", base: "accompany",
      question: 'Choose the <b>synonym</b> of "<b>accompany</b>":',
      choices: ["escort", "leave behind", "hinder", "initially"],
      correctIndex: 0, explanation: '"escort" has a similar meaning to "accompany".' },
    { type: "odd", mode: "synonym", base: "contribute",
      question: 'Choose the <b>synonym</b> of "<b>contribute</b>":',
      choices: ["conduce", "hinder", "retain", "practice"],
      correctIndex: 0, explanation: '"conduce" has a similar meaning to "contribute".' },
    { type: "odd", mode: "synonym", base: "perceive",
      question: 'Choose the <b>synonym</b> of "<b>perceive</b>":',
      choices: ["recognize", "overlook", "increase", "deviation"],
      correctIndex: 0, explanation: '"recognize" has a similar meaning to "perceive".' },
    { type: "odd", mode: "synonym", base: "constrain",
      question: 'Choose the <b>synonym</b> of "<b>constrain</b>":',
      choices: ["confine", "release", "increase", "leave behind"],
      correctIndex: 0, explanation: '"confine" has a similar meaning to "constrain".' },
    { type: "odd", mode: "synonym", base: "convention",
      question: 'Choose the <b>synonym</b> of "<b>convention</b>":',
      choices: ["practice", "deviation", "external", "retain"],
      correctIndex: 0, explanation: '"practice" (관행) has a similar meaning to "convention".' },
    { type: "odd", mode: "synonym", base: "ultimately",
      question: 'Choose the <b>synonym</b> of "<b>ultimately</b>":',
      choices: ["eventually", "initially", "overlook", "responsibility"],
      correctIndex: 0, explanation: '"eventually" has a similar meaning to "ultimately".' },

    // ANTONYMS 11~20
    { type: "odd", mode: "antonym", base: "convey",
      question: 'Choose the <b>antonym</b> of "<b>convey</b>":',
      choices: ["retain", "transmit", "recognize", "eventually"],
      correctIndex: 0, explanation: '"retain" is the opposite idea of sending "convey".' },
    { type: "odd", mode: "antonym", base: "diminish",
      question: 'Choose the <b>antonym</b> of "<b>diminish</b>":',
      choices: ["increase", "decrease", "eventually", "intrinsic"],
      correctIndex: 0, explanation: '"increase" is the opposite of "diminish".' },
    { type: "odd", mode: "antonym", base: "inherent",
      question: 'Choose the <b>antonym</b> of "<b>inherent</b>":',
      choices: ["external", "intrinsic", "recognize", "responsibility"],
      correctIndex: 0, explanation: '"external" is the opposite of "inherent".' },
    { type: "odd", mode: "antonym", base: "accountability",
      question: 'Choose the <b>antonym</b> of "<b>accountability</b>":',
      choices: ["irresponsibility", "responsibility", "practice", "transmit"],
      correctIndex: 0, explanation: '"irresponsibility" is the opposite of "accountability".' },
    { type: "odd", mode: "antonym", base: "accompany",
      question: 'Choose the <b>antonym</b> of "<b>accompany</b>":',
      choices: ["leave behind", "escort", "eventually", "transmit"],
      correctIndex: 0, explanation: '"leave behind" is the opposite of "accompany".' },
    { type: "odd", mode: "antonym", base: "contribute",
      question: 'Choose the <b>antonym</b> of "<b>contribute</b>":',
      choices: ["hinder", "conduce", "confine", "transmit"],
      correctIndex: 0, explanation: '"hinder" is the opposite idea of "contribute".' },
    { type: "odd", mode: "antonym", base: "perceive",
      question: 'Choose the <b>antonym</b> of "<b>perceive</b>":',
      choices: ["overlook", "recognize", "responsibility", "intrinsic"],
      correctIndex: 0, explanation: '"overlook" is the opposite of "perceive".' },
    { type: "odd", mode: "antonym", base: "constrain",
      question: 'Choose the <b>antonym</b> of "<b>constrain</b>":',
      choices: ["release", "confine", "conduce", "eventually"],
      correctIndex: 0, explanation: '"release" is the opposite of "constrain".' },
    { type: "odd", mode: "antonym", base: "convention",
      question: 'Choose the <b>antonym</b> of "<b>convention</b>":',
      choices: ["deviation", "practice", "escort", "conduce"],
      correctIndex: 0, explanation: '"deviation" is the opposite idea of "convention".' },
    { type: "odd", mode: "antonym", base: "ultimately",
      question: 'Choose the <b>antonym</b> of "<b>ultimately</b>":',
      choices: ["initially", "eventually", "practice", "retain"],
      correctIndex: 0, explanation: '"initially" is the opposite in time to "ultimately".' },
  ],
};

const level3Fill = {
  name: "Level 3: Fill in the Blank",
  questions: [
    { type: "fill",
      question: 'Fill in the blank: <br><b>"Non-verbal cues often ______ more emotion than spoken words."</b>',
      choices: ["convey", "perceive", "constrain", "contribute"],
      correctIndex: 0, explanation: "convey = 전달하다." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"His initial enthusiasm began to ______ after repeated failures."</b>',
      choices: ["diminish", "accompany", "perceive", "constrain"],
      correctIndex: 0, explanation: "diminish = 감소하다, 줄이다." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"The risks ______ in space exploration are enormous and unavoidable."</b>',
      choices: ["inherent", "conventional", "ultimate", "perceived"],
      correctIndex: 0, explanation: "inherent = 내재하는, 본질적인." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"The lack of financial ______ led to widespread corruption and the collapse of the non-profit organization."</b>',
      choices: ["accountability", "convention", "contribution", "constraint"],
      correctIndex: 0, explanation: "accountability = 책임." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"Technological progress is always found to ______ societal change."</b>',
      choices: ["accompany", "diminish", "perceive", "constrain"],
      correctIndex: 0, explanation: "accompany = 함께 하다, 동반하다." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"Poor dietary choices ______ significantly to chronic diseases."</b>',
      choices: ["contribute", "convey", "perceive", "constrain"],
      correctIndex: 0, explanation: "contribute = 기여하다, 원인이 되다." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"How consumers ______ a brand affects their purchasing decisions."</b>',
      choices: ["perceive", "convey", "accompany", "ultimately"],
      correctIndex: 0, explanation: "perceive = 인식하다." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"Financial limitations often ______ research and development."</b>',
      choices: ["constrain", "contribute to", "accompany", "perceive"],
      correctIndex: 0, explanation: "constrain = 제약하다, 제한하다." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"Diplomatic ______ dictates that ambassadors must maintain strict neutrality in political discourse."</b>',
      choices: ["convention", "accountability", "contribution", "constraint"],
      correctIndex: 0, explanation: "convention = 관습, 관례." },
    { type: "fill",
      question: 'Fill in the blank: <br><b>"All marketing strategies, however creative, must ______ serve the objective of maximizing profit."</b>',
      choices: ["ultimately", "inherently", "externally", "initially"],
      correctIndex: 0, explanation: "ultimately = 궁극적으로." },
  ],
};

// ===== Vocabulary pools for Final Quiz =====
const baseVocab = [
  { word: "convey", ko: "전달하다" },
  { word: "diminish", ko: "감소하다, 줄이다" },
  { word: "inherent", ko: "내재하는, 본질적인" },
  { word: "accountability", ko: "책임" },
  { word: "accompany", ko: "함께 하다, 동반하다" },
  { word: "contribute", ko: "기여하다, 원인이 되다" },
  { word: "perceive", ko: "인식하다" },
  { word: "constrain", ko: "제약하다, 제한하다" },
  { word: "convention", ko: "관습, 관례" },
  { word: "ultimately", ko: "궁극적으로" },
];

const synAntVocab = [
  { word: "transmit", ko: "전송하다" },   { word: "retain", ko: "유지하다" },
  { word: "decrease", ko: "감소하다" },  { word: "increase", ko: "증가하다" },
  { word: "intrinsic", ko: "본질적인" }, { word: "external", ko: "외부의" },
  { word: "responsibility", ko: "책임" },{ word: "irresponsibility", ko: "무책임" },
  { word: "escort", ko: "호위하다" },    { word: "leave behind", ko: "남겨두다" },
  { word: "conduce", ko: "이바지하다" }, { word: "hinder", ko: "방해하다" },
  { word: "recognize", ko: "인지하다" }, { word: "overlook", ko: "간과하다" },
  { word: "confine", ko: "가두다" },     { word: "release", ko: "풀어주다" },
  { word: "practice", ko: "관행" },      { word: "deviation", ko: "일탈" },
  { word: "eventually", ko: "결국" },    { word: "initially", ko: "처음에는" },
];

const vocabPool = [...baseVocab, ...synAntVocab];

// ===== State =====
const baseLevels = [level1Meaning, level2SynAnt, level3Fill];
let levels = [];

let currentLevelIndex = 0;
let currentQuestionIndex = 0;
let currentCloudStep = 0;
let isQuestionLocked = false;

// URL params: ?mode=review&level=2 or ?mode=quiz
const params = new URLSearchParams(window.location.search);
const modeParam = params.get("mode");
const levelParamRaw = params.get("level");

let startLevelIndex = 0;
let quizOnlyMode = false;

if (modeParam === "review") {
  const n = parseInt(levelParamRaw, 10);
  if (!isNaN(n) && n >= 1 && n <= 3) startLevelIndex = n - 1;
} else if (modeParam === "quiz") {
  quizOnlyMode = true;
}

// ===== Helpers =====
function getCurrentLevel() { return levels[currentLevelIndex]; }
function getCurrentQuestion() { return getCurrentLevel().questions[currentQuestionIndex]; }

const progressTextEl = document.getElementById("progress-text");
const messageTextEl  = document.getElementById("message-text");
const questionTitleEl = document.getElementById("question-title");
const questionTextEl  = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackEl = document.getElementById("feedback");

const inputContainerEl = document.getElementById("input-container");
const answerInputEl = document.getElementById("answer-input");
const submitAnswerBtn = document.getElementById("submit-answer-btn");

const sheepLayerEl = document.getElementById("sheep-layer");
const ladderEl = document.getElementById("ladder");

// Scene + hiệu ứng theo từng tầng trời
const sceneEl = document.getElementById("scene");
const planeLayerEl = document.getElementById("plane-layer");
const birdLayerEl = document.getElementById("bird-layer");

const startScreenEl = document.getElementById("start-screen");
const levelScreenEl = document.getElementById("level-screen");
const endScreenEl = document.getElementById("end-screen");
const levelResultTextEl = document.getElementById("level-result-text");
const finalScoreTextEl = document.getElementById("final-score-text");

const startBtn = document.getElementById("start-btn");
const nextLevelBtn = document.getElementById("next-level-btn");
const toMenuBtn = document.getElementById("to-menu-btn");
const homeBtn = document.getElementById("home-btn");

// Final quiz elements
const finalQuizScreenEl = document.getElementById("final-quiz-screen");
const finalQuizTextEl = document.getElementById("final-quiz-text");
const finalQuizInputEl = document.getElementById("final-quiz-input");
const finalQuizFeedbackEl = document.getElementById("final-quiz-feedback");
const finalQuizSubmitBtn = document.getElementById("final-quiz-submit");

let finalQuizItems = [];
let inFinalQuiz = false;
let finalQuizIndex = 0;

const sheepPath = [
  { x: 15, y: 12 }, { x: 30, y: 18 }, { x: 45, y: 22 }, { x: 60, y: 26 }, { x: 75, y: 30 },
  { x: 68, y: 38 }, { x: 52, y: 44 }, { x: 36, y: 50 }, { x: 24, y: 58 }, { x: 32, y: 64 },
  { x: 48, y: 70 }, { x: 62, y: 74 }, { x: 76, y: 78 }, { x: 66, y: 82 }, { x: 52, y: 86 },
  { x: 38, y: 88 }, { x: 26, y: 90 }, { x: 36, y: 92 }, { x: 50, y: 94 }, { x: 64, y: 96 }
];

function updateSheepPosition() {
  const idx = Math.min(currentCloudStep, sheepPath.length - 1);
  const p = sheepPath[idx];
  if (!p) return;
  sheepLayerEl.style.left = p.x + "%";
  sheepLayerEl.style.top  = p.y + "%";
}

function updateSceneVisualByLevel() {
  // reset class & ẩn hiệu ứng
  sceneEl.classList.remove("scene-level-1", "scene-level-2", "scene-level-3");
  planeLayerEl.classList.add("hidden");
  birdLayerEl.classList.add("hidden");

  if (currentLevelIndex === 0) {
    // Level 1: tầng mây cao nhất
    sceneEl.classList.add("scene-level-1");
    messageTextEl.textContent = "가장 높은 구름 위에서 모험이 시작돼요! ✨";
  } else if (currentLevelIndex === 1) {
    // Level 2: tầng máy bay
    sceneEl.classList.add("scene-level-2");
    planeLayerEl.classList.remove("hidden");
    messageTextEl.textContent = "이제 비행기들이 지나는 구름 층이에요. 단어로 양을 더 내려보내요! ✈️";
  } else if (currentLevelIndex === 2) {
    // Level 3: tầng chim bay
    sceneEl.classList.add("scene-level-3");
    birdLayerEl.classList.remove("hidden");
    messageTextEl.textContent = "새들이 날아다니는 구름 층이에요. 마지막까지 힘내요! 🐦";
  }
}

function updateStoryBar() {
  const total = getCurrentLevel().questions.length;
  const qNum = currentQuestionIndex + 1;
  let extra = "";
  if (currentLevelIndex === 1) {
    extra = qNum <= 10 ? " - 동의어 파트 (1~10번)" : " - 반의어 파트 (11~20번)";
  }
  progressTextEl.textContent = `레벨 ${currentLevelIndex + 1}/${levels.length} - 문제 ${qNum}/${total}${extra}`;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
function shuffleChoicesInQuestion(q) {
  if (!q.choices || typeof q.correctIndex !== "number") return;
  const indices = q.choices.map((_, i) => i);
  shuffleArray(indices);
  q.choices = indices.map(i => q.choices[i]);
  q.correctIndex = indices.indexOf(q.correctIndex);
}

function shuffleAllLevels() {
  levels = JSON.parse(JSON.stringify(baseLevels));
  levels.forEach((level, idx) => {
    level.questions.forEach(shuffleChoicesInQuestion);
    if (idx !== 1) shuffleArray(level.questions); // giữ nguyên Level 2 order
  });
}

// ===== Rendering =====
function renderQuestion() {
  const q = getCurrentQuestion();
  isQuestionLocked = false;

  optionsContainerEl.innerHTML = "";
  optionsContainerEl.classList.add("hidden");
  inputContainerEl.classList.add("hidden");
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";

  if (q.type === "meaning") questionTitleEl.textContent = "어휘 - 의미 맞히기";
  else if (q.type === "odd") {
    questionTitleEl.textContent = q.mode === "synonym" ? "어휘 - 동의어 고르기" :
                                  q.mode === "antonym" ? "어휘 - 반의어 고르기" : "어휘";
  } else questionTitleEl.textContent = "어휘 - 빈칸 채우기";

  questionTextEl.innerHTML = q.question;

  if (q.choices) {
    optionsContainerEl.classList.remove("hidden");
    q.choices.forEach((txt, idx) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.textContent = txt;
      btn.addEventListener("click", () => handleChoiceAnswer(idx));
      optionsContainerEl.appendChild(btn);
    });
  }

  messageTextEl.textContent = getCurrentLevel().name;
  updateStoryBar();
}

function handleChoiceAnswer(chosen) {
  if (isQuestionLocked) return;
  const q = getCurrentQuestion();
  const buttons = optionsContainerEl.querySelectorAll(".answer-btn");
  buttons.forEach(b => b.classList.remove("correct", "wrong"));

  if (chosen === q.correctIndex) {
    buttons[chosen].classList.add("correct");
    isQuestionLocked = true;
    onCorrectAnswer(q.explanation);
  } else {
    // Không lộ đáp án đúng — chỉ đánh dấu sai và cho chọn lại
    buttons[chosen].classList.add("wrong");
    onWrongAnswer();
  }
}

function onCorrectAnswer(explanation) {
  feedbackEl.textContent = "정답이에요! 양이 구름 계단을 한 칸 내려왔어요 🐑⬇️";
  feedbackEl.classList.add("good");
  messageTextEl.textContent = explanation || "";

  currentCloudStep++;
  updateSheepPosition();
  updateStoryBar();

  setTimeout(() => {
    currentQuestionIndex++;
    const level = getCurrentLevel();
    if (currentQuestionIndex < level.questions.length) renderQuestion();
    else onLevelComplete();
  }, 700);
}

function onWrongAnswer() {
  feedbackEl.textContent = "틀렸어요. 다시 한 번 골라 보세요!";
  feedbackEl.classList.add("bad");
  messageTextEl.textContent = "다른 선택지를 한 번 더 생각해 보세요!";
}

function onLevelComplete() {
  levelResultTextEl.textContent = `${getCurrentLevel().name}\n레벨을 모두 클리어했어요!`;
  levelScreenEl.classList.remove("hidden");
}

// ===== Final Quiz (pattern + hint) =====
function makeMissingPattern(word, missingCount = 3) {
  const chars = word.split("");
  const len = chars.length;
  const count = Math.min(missingCount, len);
  const idxs = [];
  while (idxs.length < count) {
    const r = Math.floor(Math.random() * len);
    if (!idxs.includes(r) && word[r] !== " ") idxs.push(r);
  }
  idxs.forEach(i => chars[i] = "_");
  return chars.join("");
}

function revealOneMoreChar(item) {
  const ans = item.answer;
  let pat = item.pattern;
  const holes = [];
  for (let i = 0; i < pat.length; i++) if (pat[i] === "_") holes.push(i);
  if (holes.length === 0) return;
  const i = holes[Math.floor(Math.random() * holes.length)];
  item.pattern = pat.slice(0, i) + ans[i] + pat.slice(i + 1);
}

function generateFinalQuizItems() {
  const source = quizOnlyMode ? vocabPool : baseVocab;
  const idxs = source.map((_, i) => i);
  shuffleArray(idxs);
  const selected = idxs.slice(0, 3).map(i => source[i]);
  finalQuizItems = selected.map(it => ({
    answer: it.word,
    pattern: makeMissingPattern(it.word, 3),
    koMeaning: it.ko
  }));
}

function showFinalQuizQuestion() {
  const item = finalQuizItems[finalQuizIndex];
  if (!item) return;
  finalQuizTextEl.innerHTML =
    `숨은 글자를 채워 보세요: <br><b>${item.pattern}</b> (${item.koMeaning})`;
  finalQuizInputEl.value = "";
  finalQuizInputEl.focus();
  finalQuizFeedbackEl.textContent = "";
  finalQuizFeedbackEl.className = "feedback";
}

function startFinalQuiz() {
  inFinalQuiz = true;
  finalQuizIndex = 0;
  generateFinalQuizItems();
  finalQuizScreenEl.classList.remove("hidden");
  showFinalQuizQuestion();
}

function handleFinalQuizSubmit() {
  const item = finalQuizItems[finalQuizIndex];
  if (!item) return;
  const user = finalQuizInputEl.value.trim().toLowerCase();
  if (!user) return;

  if (user === item.answer.toLowerCase()) {
    finalQuizFeedbackEl.textContent = "정답이에요! 잘했어요 🐑";
    finalQuizFeedbackEl.classList.remove("bad");
    finalQuizFeedbackEl.classList.add("good");
    finalQuizIndex++;
    if (finalQuizIndex < finalQuizItems.length) {
      setTimeout(showFinalQuizQuestion, 600);
    } else {
      finalQuizScreenEl.classList.add("hidden");
      inFinalQuiz = false;
      gameWin();
    }
  } else {
    revealOneMoreChar(item);
    finalQuizFeedbackEl.textContent = "틀렸어요. 글자가 하나 더 열렸어요. 다시 써 볼까요? 😊";
    finalQuizFeedbackEl.classList.remove("good");
    finalQuizFeedbackEl.classList.add("bad");
    setTimeout(showFinalQuizQuestion, 600);
  }
}

finalQuizSubmitBtn.addEventListener("click", handleFinalQuizSubmit);
finalQuizInputEl.addEventListener("keydown", e => { if (e.key === "Enter") handleFinalQuizSubmit(); });

// ===== Reset / Win =====
function resetCloudPosition() { currentCloudStep = 0; updateSheepPosition(); }
function resetForNewLevel() { currentQuestionIndex = 0; resetCloudPosition(); }
function resetAll() {
  currentLevelIndex = startLevelIndex;
  currentQuestionIndex = 0;
  resetCloudPosition();
  ladderEl.classList.add("hidden");
  shuffleAllLevels();
  updateSceneVisualByLevel();   // ⭐ set background/plane/bird đúng level bắt đầu
  updateStoryBar();
}

function gameWin() {
  ladderEl.classList.remove("hidden");
  finalScoreTextEl.textContent = `양과 함께 모든 레벨을 클리어했어요! 🐑✨`;
  endScreenEl.classList.remove("hidden");
  localStorage.setItem("sheepGameCleared", "true");
}

// ===== Events =====
document.getElementById("next-level-btn").addEventListener("click", () => {
  levelScreenEl.classList.add("hidden");
  if (currentLevelIndex < levels.length - 1) {
    currentLevelIndex++;
    resetForNewLevel();
    updateSceneVisualByLevel();   // ⭐ đổi map khi qua level mới
    renderQuestion();
  } else {
    startFinalQuiz();
  }
});

document.getElementById("start-btn").addEventListener("click", () => {
  startScreenEl.classList.add("hidden");
  resetAll();
  if (quizOnlyMode) startFinalQuiz();
  else renderQuestion();
});

if (homeBtn) {
  homeBtn.addEventListener("click", () => {
    const ok = confirm("메인 메뉴로 돌아갈까요?\n지금 진행 상황은 저장되지 않을 수 있어요.");
    if (ok) window.location.href = "../menu/menu.html";
  });
}

// ===== Init =====
shuffleAllLevels();
updateStoryBar();
resetCloudPosition();
updateSceneVisualByLevel();   // để khi load trang, scene cũng đúng level start
