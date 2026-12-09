// ★ 여기에 Apps Script 웹 앱 배포 URL을 넣어주세요 ★
const GAS_URL = 'https://script.google.com/macros/s/AKfycbxh0b8qz0ZKnouSfTyhXFRh0Dr1VSRYokNPRx86jg6epkrGDeBRV2z-szJu5sLw5fhAGA/exec';

// 시트 연결 전이나 오프라인 테스트용 기본 데이터
const FALLBACK_DATA = {
  config: [
    { category: 'town', text: '파도 소리가 들리는 바닷가 마을', bonus_stat: 'none' },
    { category: 'town', text: '북적북적한 대학가 골목', bonus_stat: 'none' },
    { category: 'cafe', text: '햇살이 잘 드는 느긋한', bonus_stat: 'mood+5' },
    { category: 'cafe', text: '고양이가 낮잠 자는 아늑한', bonus_stat: 'mood+5' },
    { category: 'owner', text: '하루하루가 행복한 사장', bonus_stat: 'none' },
    { category: 'owner', text: '새로운 시작에 설레는 초보 사장', bonus_stat: 'none' },
    { category: 'open_reaction', text: '반응은 생각보다 좋았습니다.', bonus_stat: 'none' },
    { category: 'open_reaction', text: '누군가 SNS에 카페 앞에서 찍은 사진을 올렸습니다.', bonus_stat: 'none' }
  ],
  morningLogs: [
    { action_type: 'coffee', flavor_text: '고소한 원두를 갈았어요. 향이 카페 내부에 퍼지고 있어요.' },
    { action_type: 'tea', flavor_text: '오늘은 페퍼민트로 준비했어요. 상쾌한 박하 향이 머리를 맑게 해줄 거예요.' },
    { action_type: 'book_arrive', flavor_text: '책이 무사히 도착했어요.' },
    { action_type: 'clean', flavor_text: '창틀의 먼지를 닦아내니 햇살이 한결 투명하게 들어오네요.' }
  ],
  dailyLogs: [
    { mood_tag: 'warm', log_text: '길고양이가 카페 앞 햇살이 드는 자리에 식빵을 굽고 낮잠을 자고 있어요.', stat_effect: 'none' },
    { mood_tag: 'fun', log_text: '손님들이 잠깐 줄을 섰어요. 진지하게 아르바이트를 구하는 게 좋겠어요.', stat_effect: 'none' },
    { mood_tag: 'cafe', log_text: '단골손님이 해외여행을 다녀오셨다며 향긋한 원두 한 봉지를 선물해 주셨어요.', stat_effect: 'coffee+10' },
    { mood_tag: 'cafe', log_text: '지인이 향이 정말 좋다며 고급 찻잎 틴케이스를 선물로 보내왔습니다.', stat_effect: 'tea+10' },
    { mood_tag: 'book', log_text: '아는 지인이 북카페 손님들과 함께 읽으라며 재미있게 읽은 책 몇 권을 선물해 주었습니다.', stat_effect: 'book+10' },
    { mood_tag: 'weather', log_text: '창문을 활짝 여니 산뜻한 바람이 불어와 카페 안의 먼지를 기분 좋게 쓸어주는 것 같아요.', stat_effect: 'mood+10' },
    { mood_tag: 'peace', log_text: '오늘은 손님들의 발길이 한산해 카페 안이 무척 평화로워요.', stat_effect: 'none' },
    { mood_tag: 'peace', log_text: '창밖의 햇살만 조용히 머물다 가는 한가로운 오후입니다.', stat_effect: 'none' }
  ],
  guests: [
    {
      guest_story: '교복 차림의 학생이 하품을 참으며 구석 자리에 앉았습니다. 시험 전날이라 긴장한 기색이 역력합니다.',
      coffee_res: '"앗, 저 카페인을 마시면 심장이 너무 뛰어서..." 학생이 난처하게 웃으며 잔을 내려놓았습니다.',
      tea_res: '따뜻한 루이보스 차를 마시자 학생의 굳어 있던 어깨가 스르르 풀리며 노트를 펼쳤습니다.',
      book_res: '학생이 책을 잠깐 훑어보더니 시험 범위가 급하다며 조용히 덮었습니다.',
      talk_res: '{name}의 짧은 격려에 학생이 어색하게 고개를 끄덕였습니다.',
      pass_res: '학생은 조용히 문제집을 정리하더니 가볍게 인사하고 나갔습니다.',
      series_id: 'student_exam',
      step: 1,
      best_choice: 'tea',
      mismatch_choice: 'coffee',
      reward_effect: 'none'
    }
  ],
  closeLogs: [
    { close_text: '해가 저물고 골목에 가로등이 켜졌습니다. {name}이 조용히 카페 간판의 불을 끄며 오늘 하루를 마무리했습니다.' }
  ],
  endingReviews: [
    { condition_type: 'coffee', review_text: '사장님이 내려주시는 커피가 정말 맛있었어요.' },
    { condition_type: 'tea', review_text: '따뜻한 차 한 잔 마시며 마음을 쉬어갈 수 있어 좋았습니다.' },
    { condition_type: 'book', review_text: '사장님이 골라주신 책 덕분에 독서의 즐거움을 다시 알았어요.' },
    { condition_type: 'talk', review_text: '사장님의 다정한 한마디 덕분에 늘 힘을 얻고 갔습니다.' },
    { condition_type: 'pass', review_text: '조용히 눈치 보지 않고 머물다 갈 수 있어서 편했어요.' },
    { condition_type: 'low_mood', review_text: '책이랑 음료는 좋았는데, 조금 정리가 덜 된 느낌이라 아쉬웠어요.' }
  ]
};

const WEATHERS = [
  { icon: '☀️', label: '맑음' },
  { icon: '⛅', label: '구름 조금' },
  { icon: '🌧️', label: '보슬비' },
  { icon: '🍃', label: '선선한 바람' },
  { icon: '🌥️', label: '흐림' }
];

const OPENING_LOADING_MESSAGES = [
  '찻잎과 책장을 준비하는 중입니다...',
  '갓 볶은 원두의 고소한 향을 채우는 중입니다...',
  '오늘의 추천 도서를 서가에 꽂아두는 중입니다...',
  '창가 테이블 위로 따뜻한 햇살을 들이는 중입니다...',
  '찻잔을 따스하게 데우며 첫 손님을 기다리는 중입니다...',
  '책방 문 앞의 작은 입간판을 닦아내는 중입니다...',
  '잔잔한 배경 음악을 고르며 오픈을 준비하는 중입니다...',
  '사장님의 취재 노트와 만년필을 챙기는 중입니다...',
  '골목 어귀에 북카페의 은은한 조명을 켜는 중입니다...',
  '이야기가 머물 자리를 정성껏 정돈하는 중입니다...'
];

let gameData = null;

// 게임 상태 객체
const state = {
  rawName: '초보',
  ownerTitle: '초보 사장님',
  town: '',
  cafeType: '',
  ownerPersonality: '',
  rerollsLeft: 3,

  day: 1,
  maxDay: 20,
  weather: WEATHERS[0],
  isEarlyClosed: false,

  coffee: 20,
  tea: 20,
  book: 20,
  mood: 70,

  bookArrivingTomorrow: false,

  stats: {
    coffee: 0,
    tea: 0,
    book: 0,
    talk: 0,
    pass: 0,
    bestCount: 0,
    morningCoffee: 0,
    morningTea: 0,
    morningBook: 0,
    morningClean: 0,
    coffeeSum: 0,
    teaSum: 0,
    bookSum: 0,
    moodSum: 0,
    recordedDays: 0
  },
  guestStreak: 0,
  peaceStreak: 0,
  usedDailyIndices: new Set(),
  usedPeaceIndices: new Set(),
  usedStandaloneGuestIndices: new Set(),

  seriesProgress: {},
  scheduledGuests: [],

  logs: [],
  selectedLogId: null,
  notes: [],

  endingFeeling: '',
  bookPages: [],
  currentPageIdx: 0
};

// 유틸 함수
const randItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const clamp = (val, min = 0, max = 100) => Math.max(min, Math.min(max, val));
const formatText = (str) => (str || '').replace(/\{name\}/g, state.ownerTitle);
const cleanStr = (val) => (val === undefined || val === null ? '' : String(val).trim());

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function scrollLogToBottom() {
  const container = document.getElementById('log-container');
  if (!container) return;
  container.scrollTop = container.scrollHeight;
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}

// stat_effect / reward_effect 적용 및 뱃지 객체 반환
function applyStatEffect(effectStr) {
  const cleaned = cleanStr(effectStr);
  if (!cleaned || cleaned === 'none') return null;
  const match = cleaned.match(/^(coffee|tea|book|mood)([+-])(\d+)$/);
  if (!match) return null;

  const key = match[1];
  const sign = match[2];
  const amount = parseInt(match[3], 10);
  const delta = sign === '+' ? amount : -amount;
  state[key] = clamp(state[key] + delta);

  const labelMap = {
    coffee: '☕ 원두',
    tea: '🍵 찻잎',
    book: '📚 책',
    mood: '✨ 분위기'
  };
  return {
    type: sign === '+' ? 'gain' : 'loss',
    text: `${labelMap[key]} ${sign}${amount}%`
  };
}

// 초기 데이터 선(先)로딩
async function initApp() {
  const randomLoadingMsg = randItem(OPENING_LOADING_MESSAGES);
  document.getElementById('loading-status').innerHTML =
    `<span class="spinner"></span> ${randomLoadingMsg}`;

  try {
    if (GAS_URL && !GAS_URL.includes('YOUR_SCRIPT_ID')) {
      const res = await fetch(GAS_URL);
      const json = await res.json();
      if (json && json.config && json.config.length > 0) {
        gameData = json;
      } else {
        gameData = FALLBACK_DATA;
      }
    } else {
      await sleep(700);
      gameData = FALLBACK_DATA;
    }
  } catch (err) {
    console.warn('시트 로드 실패, 기본 데이터 사용:', err);
    gameData = FALLBACK_DATA;
  }

  document.getElementById('loading-status').classList.add('hidden');
  document.getElementById('setup-area').classList.remove('hidden');
  rollOpeningBackground();
}

// 랜덤 배경 조합
function rollOpeningBackground() {
  const towns = gameData.config.filter(c => c.category === 'town');
  const cafes = gameData.config.filter(c => c.category === 'cafe');
  const owners = gameData.config.filter(c => c.category === 'owner');

  state.town = randItem(towns).text;
  state.cafeType = randItem(cafes).text;
  state.ownerPersonality = randItem(owners).text;

  updateOpeningPreview();
}

function updateOpeningPreview() {
  const inputVal = document.getElementById('owner-name-input').value.trim();
  const namePart = inputVal ? ` ${inputVal}` : ' (     )';
  document.getElementById('random-setting-text').textContent =
    `'${state.town}의 ${state.cafeType} 북카페, ${state.ownerPersonality}${namePart}.'`;
}

document.getElementById('owner-name-input').addEventListener('input', updateOpeningPreview);

document.getElementById('reroll-btn').addEventListener('click', () => {
  if (state.rerollsLeft <= 0) return;
  state.rerollsLeft--;
  document.getElementById('reroll-count').textContent = state.rerollsLeft;
  if (state.rerollsLeft === 0) {
    document.getElementById('reroll-btn').disabled = true;
  }
  rollOpeningBackground();
});

// 게임 시작
document.getElementById('start-game-btn').addEventListener('click', () => {
  const inputVal = document.getElementById('owner-name-input').value.trim();
  state.rawName = inputVal || '초보';
  state.ownerTitle = inputVal ? `${inputVal} 사장님` : '초보 사장님';

  state.coffee = 20;
  state.tea = 20;
  state.book = 20;
  state.mood = randInt(50, 100);

  state.day = 1;
  state.maxDay = 20;
  state.isEarlyClosed = false;
  state.bookArrivingTomorrow = false;
  state.stats = {
    coffee: 0,
    tea: 0,
    book: 0,
    talk: 0,
    pass: 0,
    bestCount: 0,
    morningCoffee: 0,
    morningTea: 0,
    morningBook: 0,
    morningClean: 0,
    coffeeSum: 0,
    teaSum: 0,
    bookSum: 0,
    moodSum: 0,
    recordedDays: 0
  };
  state.guestStreak = 0;
  state.peaceStreak = 0;
  state.usedDailyIndices.clear();
  state.usedPeaceIndices.clear();
  state.usedStandaloneGuestIndices.clear();
  state.seriesProgress = {};
  state.scheduledGuests = [];
  state.logs = [];
  state.notes = [];
  state.selectedLogId = null;

  document.getElementById('cafe-title').textContent = `${state.ownerTitle}의 북카페`;
  document.getElementById('cafe-subtitle').textContent = `${state.town}의 ${state.cafeType} 북카페`;
  document.getElementById('info-owner').textContent = state.ownerPersonality;
  document.getElementById('log-container').innerHTML = '';
  document.getElementById('scrap-bar').classList.add('hidden');
  renderNotes();
  updateTopBar();

  switchScreen('game-screen');
  startDay(true);
});

function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function updateTopBar() {
  document.getElementById('day-display').textContent = `${state.day}일차`;
  document.getElementById('max-day-display').textContent = `${state.maxDay}일`;
  document.getElementById('weather-badge').textContent = `${state.weather.icon} ${state.weather.label}`;

  ['coffee', 'tea', 'book', 'mood'].forEach(key => {
    const val = state[key];
    document.getElementById(`val-${key}`).textContent = `${val}%`;
    document.getElementById(`bar-${key}`).style.width = `${val}%`;
  });

  document.getElementById('info-delivery').textContent =
    state.bookArrivingTomorrow ? '📦 내일 도착 예정' : '없음';
  const totalGuests = state.stats.coffee + state.stats.tea + state.stats.book + state.stats.talk + state.stats.pass;
  document.getElementById('info-guest-count').textContent = `${totalGuests}명`;
}

// 로그 추가 함수
function addLog(text, options = {}) {
  const container = document.getElementById('log-container');
  const div = document.createElement('div');

  if (options.isDivider) {
    div.className = 'log-item day-divider';
    div.textContent = text;
    container.appendChild(div);
    scrollLogToBottom();
    return null;
  }

  const logObj = {
    id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    day: state.day,
    text: text
  };
  state.logs.push(logObj);

  let classNames = 'log-item';
  if (options.isGuest) classNames += ' guest-highlight';
  if (options.isBonus) classNames += ' bonus-highlight';
  if (options.isPeace) classNames += ' peace-highlight';

  div.className = classNames;
  div.dataset.logId = logObj.id;

  const textEl = document.createElement('div');
  textEl.className = 'log-text';
  textEl.textContent = text;
  div.appendChild(textEl);

  if (options.badges && options.badges.length > 0) {
    const badgeRow = document.createElement('div');
    badgeRow.className = 'log-badges';

    options.badges.forEach(b => {
      const badge = document.createElement('span');
      badge.className = `stat-badge ${b.type}`;
      badge.textContent = b.text;
      badgeRow.appendChild(badge);
    });

    div.appendChild(badgeRow);
  }

  div.addEventListener('click', () => selectLogForScrap(logObj, div));

  container.appendChild(div);
  scrollLogToBottom();
  return logObj;
}

function selectLogForScrap(logObj, element) {
  document.querySelectorAll('.log-item.selected').forEach(el => el.classList.remove('selected'));
  element.classList.add('selected');
  state.selectedLogId = logObj.id;

  const scrapBar = document.getElementById('scrap-bar');
  document.getElementById('scrap-preview-text').textContent = `"${logObj.text}"`;
  scrapBar.classList.remove('hidden');
  scrollLogToBottom();
}

document.getElementById('add-note-btn').addEventListener('click', () => {
  if (!state.selectedLogId) return;
  const targetLog = state.logs.find(l => l.id === state.selectedLogId);
  if (!targetLog) return;

  if (state.notes.some(n => n.id === targetLog.id)) {
    alert('이미 노트에 적힌 문장입니다.');
    return;
  }

  state.notes.push({ ...targetLog });
  const logEl = document.querySelector(`.log-item[data-log-id="${targetLog.id}"]`);
  if (logEl) {
    logEl.classList.add('scrapped');
    logEl.classList.remove('selected');
  }
  document.getElementById('scrap-bar').classList.add('hidden');
  state.selectedLogId = null;
  renderNotes();
});

// 우측 '사장님의 노트' 카드형 렌더링
function renderNotes() {
  const list = document.getElementById('note-list');
  list.innerHTML = '';
  document.getElementById('note-counter').textContent = `${state.notes.length}개 기록됨`;

  const mCount = document.getElementById('mobile-note-count');
  if (mCount) mCount.textContent = state.notes.length;

  state.notes.forEach((note, idx) => {
    const li = document.createElement('li');
    li.className = 'note-card';

    const header = document.createElement('div');
    header.className = 'note-card-header';

    const meta = document.createElement('span');
    meta.textContent = `#${idx + 1} · ${note.day}일차 기록`;

    const delBtn = document.createElement('button');
    delBtn.className = 'note-del-btn';
    delBtn.textContent = '✕';
    delBtn.title = '노트에서 지우기';
    delBtn.addEventListener('click', () => {
      state.notes.splice(idx, 1);
      const logEl = document.querySelector(`.log-item[data-log-id="${note.id}"]`);
      if (logEl) logEl.classList.remove('scrapped');
      renderNotes();
    });

    header.appendChild(meta);
    header.appendChild(delBtn);

    const body = document.createElement('div');
    body.className = 'note-card-body';
    body.textContent = note.text;

    li.appendChild(header);
    li.appendChild(body);
    list.appendChild(li);
  });
}

// 중복 없는 랜덤 일상 로그 추출 (오늘 날씨에 맞는 전용 로그 + 공통 'all' 로그만 사용)
function getUniqueDailyLogs(count) {
  const currentWeather = cleanStr(state.weather && state.weather.label) || '맑음';

  // 전체 풀(peace 제외)을 인덱스 유지한 채 필터링
  const validEntries = [];
  gameData.dailyLogs.forEach((d, originalIdx) => {
    if (cleanStr(d.mood_tag).toLowerCase() === 'peace') return;
    const logWeather = cleanStr(d.weather) || 'all';
    if (logWeather === 'all' || logWeather === currentWeather) {
      validEntries.push({
        item: d,
        idx: originalIdx,
        isWeatherMatch: logWeather === currentWeather
      });
    }
  });

  if (validEntries.length === 0) return [];

  // 아직 안 쓴 로그 목록 (모두 다 썼다면 초기화)
  let unused = validEntries.filter(e => !state.usedDailyIndices.has(e.idx));
  if (unused.length < count) {
    state.usedDailyIndices.clear();
    unused = [...validEntries];
  }

  const picked = [];

  // 1) 오늘 날씨 전용 로그가 남아 있다면 최소 1개 우선 선택
  const weatherSpecificPool = unused.filter(e => e.isWeatherMatch);
  if (weatherSpecificPool.length > 0 && count > 0) {
    const first = randItem(weatherSpecificPool);
    state.usedDailyIndices.add(first.idx);
    picked.push({
      text: formatText(first.item.log_text),
      statEffect: first.item.stat_effect || 'none'
    });
  }

  // 2) 나머지 개수는 오늘 날씨 전용 + 'all' 로그 중에서 중복 없이 랜덤 선택
  while (picked.length < count) {
    const remaining = validEntries.filter(e => !state.usedDailyIndices.has(e.idx));
    if (remaining.length === 0) break;
    const chosen = randItem(remaining);
    state.usedDailyIndices.add(chosen.idx);
    picked.push({
      text: formatText(chosen.item.log_text),
      statEffect: chosen.item.stat_effect || 'none'
    });
  }

  return picked;
}

// 평화로운 날 문구 추출 ('peace' 태그 전용)
function getPeacefulDayMessage() {
  const peacePool = gameData.dailyLogs.filter(
    d => cleanStr(d.mood_tag).toLowerCase() === 'peace'
  );
  if (peacePool.length === 0) {
    return '오늘은 손님들의 발길이 한산해 카페 안이 무척 평화로워요.';
  }
  if (state.usedPeaceIndices.size >= peacePool.length) {
    state.usedPeaceIndices.clear();
  }
  let idx = Math.floor(Math.random() * peacePool.length);
  while (state.usedPeaceIndices.has(idx) && peacePool.length > 1) {
    idx = Math.floor(Math.random() * peacePool.length);
  }
  state.usedPeaceIndices.add(idx);
  return formatText(peacePool[idx].log_text);
}

// 하루 시작 (Phase 1)
async function startDay(isFirstDay = false) {
  if (state.isEarlyClosed) return;
  state.weather = randItem(WEATHERS);
  updateTopBar();

  addLog(`── ${state.day}일차 (${state.weather.label}) ──`, { isDivider: true });
  await sleep(650);
  if (state.isEarlyClosed) return;

  if (isFirstDay) {
    const reactions = gameData.config.filter(c => c.category === 'open_reaction');
    const reactionText = randItem(reactions).text;
    addLog(`${state.ownerTitle}이 ${state.town}의 ${state.cafeType} 북카페를 개업했습니다. ${reactionText}`);
  } else {
    if (state.bookArrivingTomorrow) {
      state.bookArrivingTomorrow = false;
      state.book = clamp(state.book + 30);
      const arrivePool = gameData.morningLogs.filter(m => m.action_type === 'book_arrive');
      const arriveMsg = arrivePool.length ? randItem(arrivePool).flavor_text : '책이 무사히 도착했어요.';
      addLog(`📦 ${arriveMsg} ${state.ownerTitle}이 새 책들을 서가에 꽂았습니다.`, {
        isBonus: true,
        badges: [{ type: 'gain', text: '📚 책 +30%' }]
      });
      updateTopBar();
    } else {
      addLog(`${state.weather.icon} ${state.day}일차 아침이 밝았습니다. ${state.ownerTitle}이 북카페의 문을 열었습니다.`);
    }
  }

  await sleep(750);
  if (state.isEarlyClosed) return;
  renderMorningChoices();
}

function renderMorningChoices() {
  const area = document.getElementById('action-area');
  area.innerHTML = '';

  const isLastDay = state.day === state.maxDay;
  const disableBookOrder = state.bookArrivingTomorrow || isLastDay;
  const bookBtnLabel = state.bookArrivingTomorrow
    ? '📦 책 배송 오는 중'
    : isLastDay
      ? '📚 새 책 구매 (마지막 날 불가)'
      : '📚 새 책 구매하기 (내일 도착)';

  const choices = [
    { label: '☕ 원두 갈기 (+30%)', action: () => handleMorningAction('coffee') },
    { label: '🍵 찻잎 준비하기 (+30%)', action: () => handleMorningAction('tea') },
    { label: bookBtnLabel, disabled: disableBookOrder, action: () => handleMorningAction('book') },
    { label: '🧹 북카페 청소하기 (분위기 +25%)', action: () => handleMorningAction('clean') }
  ];

  choices.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'action-btn';
    btn.textContent = c.label;
    if (c.disabled) btn.disabled = true;
    btn.addEventListener('click', c.action);
    area.appendChild(btn);
  });

  scrollLogToBottom();
}

// 아침 준비 처리 -> 오전 일상 로그 2개 -> 예약 연작 손님 또는 50% 확률 분기
async function handleMorningAction(type) {
  document.getElementById('action-area').innerHTML = '';

  if (type === 'coffee') {
    state.coffee = clamp(state.coffee + 30);
    state.stats.morningCoffee++;
    const pool = gameData.morningLogs.filter(m => m.action_type === 'coffee');
    const flavor = pool.length ? randItem(pool).flavor_text : '';
    addLog(`${state.ownerTitle}이 원두를 갈았습니다. ${flavor}`, {
      badges: [{ type: 'gain', text: '☕ 원두 +30%' }]
    });
  } else if (type === 'tea') {
    state.tea = clamp(state.tea + 30);
    state.stats.morningTea++;
    const pool = gameData.morningLogs.filter(m => m.action_type === 'tea');
    const flavor = pool.length ? randItem(pool).flavor_text : '';
    addLog(`${state.ownerTitle}이 오늘의 찻잎을 준비했습니다. ${flavor}`, {
      badges: [{ type: 'gain', text: '🍵 찻잎 +30%' }]
    });
  } else if (type === 'book') {
    state.bookArrivingTomorrow = true;
    state.stats.morningBook++;
    addLog(`${state.ownerTitle}이 손님들에게 권할 새 책들을 온라인 서점에 주문했습니다. 내일 아침에 도착할 거예요.`);
  } else if (type === 'clean') {
    state.mood = clamp(state.mood + 25);
    state.stats.morningClean++;
    const pool = gameData.morningLogs.filter(m => m.action_type === 'clean');
    const flavor = pool.length ? randItem(pool).flavor_text : '';
    addLog(`${state.ownerTitle}이 북카페 구석구석을 정돈했습니다. ${flavor}`, {
      badges: [{ type: 'gain', text: '✨ 분위기 +25%' }]
    });
  }

  updateTopBar();

  const morningDailies = getUniqueDailyLogs(2);
  for (const item of morningDailies) {
    await sleep(1100);
    if (state.isEarlyClosed) return;
    const bonusBadge = applyStatEffect(item.statEffect);
    if (bonusBadge) updateTopBar();
    addLog(item.text, {
      isBonus: Boolean(bonusBadge),
      badges: bonusBadge ? [bonusBadge] : []
    });
  }

  await sleep(1200);
  if (state.isEarlyClosed) return;

  // 오늘 재방문이 예약된 단골 연작 손님이 있는지 먼저 확인
  const dueIdx = state.scheduledGuests.findIndex(s => s.dueDay <= state.day);
  if (dueIdx !== -1) {
    const scheduled = state.scheduledGuests.splice(dueIdx, 1)[0];
    const seriesGuest = gameData.guests.find(
      g => cleanStr(g.series_id) === scheduled.seriesId && Number(g.step) === scheduled.step
    );
    if (seriesGuest) {
      state.guestStreak++;
      state.peaceStreak = 0;
      presentGuest(seriesGuest, true);
      return;
    }
  }

  // 예약 손님이 없으면 50% 확률 분기 (최대 2일 연속까지만 같은 패턴 허용)
  let isGuestDay = Math.random() < 0.5;
  if (state.guestStreak >= 2) isGuestDay = false;
  if (state.peaceStreak >= 2) isGuestDay = true;

  if (isGuestDay) {
    state.guestStreak++;
    state.peaceStreak = 0;
    spawnNewGuest();
  } else {
    state.peaceStreak++;
    state.guestStreak = 0;
    handlePeacefulDay();
  }
}

// 평화로운 날 처리 (손님 미방문 -> 오후 일상 로그 4~5개 출력 후 마감)
async function handlePeacefulDay() {
  const peaceMsg = getPeacefulDayMessage();
  addLog(`🌿 ${peaceMsg}`, { isPeace: true });

  const afternoonCount = randInt(4, 5);
  const afternoonDailies = getUniqueDailyLogs(afternoonCount);

  for (const item of afternoonDailies) {
    await sleep(1100);
    if (state.isEarlyClosed) return;
    const bonusBadge = applyStatEffect(item.statEffect);
    if (bonusBadge) updateTopBar();
    addLog(item.text, {
      isBonus: Boolean(bonusBadge),
      badges: bonusBadge ? [bonusBadge] : []
    });
  }

  await sleep(1250);
  if (state.isEarlyClosed) return;
  endOfDayProcess();
}

// 신규 손님 등장 (안전장치 강화 버전)
function spawnNewGuest() {
  try {
    if (!gameData || !Array.isArray(gameData.guests) || gameData.guests.length === 0) {
      console.warn('Guests 데이터가 비어 있어 평화로운 날로 전환합니다.');
      handlePeacefulDay();
      return;
    }

    const candidates = [];
    gameData.guests.forEach((g, idx) => {
      if (!g || !g.guest_story) return;
      const sId = cleanStr(g.series_id) || 'none';
      const step = Number(g.step) || 1;
      if (sId === 'none') {
        candidates.push({ guest: g, idx, isSeriesStart: false });
      } else if (step === 1 && !state.seriesProgress[sId]) {
        candidates.push({ guest: g, idx, isSeriesStart: true });
      }
    });

    if (candidates.length === 0) {
      handlePeacefulDay();
      return;
    }

    let unused = candidates.filter(c => !state.usedStandaloneGuestIndices.has(c.idx));
    if (unused.length === 0) {
      state.usedStandaloneGuestIndices.clear();
      unused = candidates;
    }

    const picked = randItem(unused);
    state.usedStandaloneGuestIndices.add(picked.idx);
    presentGuest(picked.guest, false);
  } catch (err) {
    console.error('손님 등장 처리 중 오류:', err);
    addLog(`⚠️ 손님 데이터를 불러오는 중 문제가 발생해 조용한 오후로 넘어갑니다. (${err.message})`);
    handlePeacefulDay();
  }
}

// 손님 지문 출력 및 선택지 표시
function presentGuest(guest, isReturningSeries) {
  try {
    const prefix = isReturningSeries ? '🌟 [단골 재방문] ' : '🔔 ';
    const storyText = formatText(guest.guest_story || '조용한 손님이 북카페 문을 열고 들어왔습니다.');
    addLog(`${prefix}${storyText}`, { isGuest: true });
    renderGuestChoices(guest);
  } catch (err) {
    console.error('손님 화면 표시 중 오류:', err);
    handlePeacefulDay();
  }
}

function renderGuestChoices(guest) {
  const area = document.getElementById('action-area');
  area.innerHTML = '';

  const options = [
    {
      label: '☕ 커피 내어주기 (-10%)',
      disabled: state.coffee < 10,
      action: () => handleGuestResponse(guest, 'coffee')
    },
    {
      label: '🍵 차 우려주기 (-10%)',
      disabled: state.tea < 10,
      action: () => handleGuestResponse(guest, 'tea')
    },
    {
      label: '📚 책 건네주기 (-10%)',
      disabled: state.book < 10,
      action: () => handleGuestResponse(guest, 'book')
    },
    {
      label: '💬 다정하게 말 건네기',
      disabled: state.mood < 30,
      action: () => handleGuestResponse(guest, 'talk')
    },
    {
      label: '🚪 조용히 배웅하기',
      disabled: false,
      secondary: true,
      action: () => handleGuestResponse(guest, 'pass')
    }
  ];

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'action-btn' + (opt.secondary ? ' secondary' : '');
    btn.textContent = opt.label;
    if (opt.disabled) btn.disabled = true;
    btn.addEventListener('click', opt.action);
    area.appendChild(btn);
  });

  scrollLogToBottom();
}

// 손님 응대 처리
async function handleGuestResponse(guest, choice) {
  document.getElementById('action-area').innerHTML = '';

  let resText = '';
  const badges = [];

  if (choice === 'coffee') {
    state.coffee = clamp(state.coffee - 10);
    state.stats.coffee++;
    resText = guest.coffee_res;
    badges.push({ type: 'loss', text: '☕ 원두 -10%' });
  } else if (choice === 'tea') {
    state.tea = clamp(state.tea - 10);
    state.stats.tea++;
    resText = guest.tea_res;
    badges.push({ type: 'loss', text: '🍵 찻잎 -10%' });
  } else if (choice === 'book') {
    state.book = clamp(state.book - 10);
    state.stats.book++;
    resText = guest.book_res;
    badges.push({ type: 'loss', text: '📚 책 -10%' });
  } else if (choice === 'talk') {
    state.stats.talk++;
    resText = guest.talk_res;
  } else {
    state.stats.pass++;
    resText = guest.pass_res;
  }

  const bestChoice = cleanStr(guest.best_choice);
  const mismatchChoice = cleanStr(guest.mismatch_choice);
  const seriesId = cleanStr(guest.series_id) || 'none';
  const currentStep = Number(guest.step) || 1;
  const rewardEffect = cleanStr(guest.reward_effect);

  let isBest = bestChoice && bestChoice !== 'none' && choice === bestChoice;
  let isMismatch = mismatchChoice && mismatchChoice !== 'none' && choice === mismatchChoice;

  if (isBest) {
    state.stats.bestCount++;
    state.mood = clamp(state.mood + 10);
    badges.push({ type: 'gain', text: '💖 찰떡 응대 · 분위기 +10%' });

    const rewardBadge = applyStatEffect(rewardEffect);
    if (rewardBadge) {
      badges.push(rewardBadge);
    }

    if (seriesId !== 'none') {
      const nextStep = currentStep + 1;
      const hasNext = gameData.guests.some(
        g => cleanStr(g.series_id) === seriesId && Number(g.step) === nextStep
      );
      state.seriesProgress[seriesId] = hasNext ? 'in_progress' : 'completed';

      if (hasNext && state.day < state.maxDay) {
        const dueDay = Math.min(state.maxDay, state.day + randInt(2, 3));
        state.scheduledGuests.push({ seriesId, step: nextStep, dueDay });
      }
    }
  } else if (isMismatch) {
    state.mood = clamp(state.mood - 10);
    badges.push({ type: 'loss', text: '💔 엇갈린 응대 · 분위기 -10%' });

    if (seriesId !== 'none') {
      state.seriesProgress[seriesId] = 'ended';
    }
  } else {
    if (seriesId !== 'none' && currentStep > 1) {
      state.seriesProgress[seriesId] = 'ended';
    }
  }

  addLog(formatText(resText), {
    isBonus: isBest,
    badges
  });
  updateTopBar();

  const afternoonCount = randInt(2, 3);
  const afternoonDailies = getUniqueDailyLogs(afternoonCount);
  for (const item of afternoonDailies) {
    await sleep(1100);
    if (state.isEarlyClosed) return;
    const bonusBadge = applyStatEffect(item.statEffect);
    if (bonusBadge) updateTopBar();
    addLog(item.text, {
      isBonus: Boolean(bonusBadge),
      badges: bonusBadge ? [bonusBadge] : []
    });
  }

  await sleep(1250);
  if (state.isEarlyClosed) return;
  endOfDayProcess();
}

// 하루 마감 처리
function endOfDayProcess() {
  state.stats.moodSum += state.mood;
  state.stats.coffeeSum += state.coffee;
  state.stats.teaSum += state.tea;
  state.stats.bookSum += state.book;
  state.stats.recordedDays++;

  const prevCoffee = state.coffee;
  const prevTea = state.tea;
  const prevBook = state.book;
  const prevMood = state.mood;

  const coffeeDrop = randInt(0, 7);
  const teaDrop = randInt(0, 7);
  const bookDrop = randInt(0, 7);
  const moodDrop = randInt(5, 10);

  state.coffee = clamp(state.coffee - coffeeDrop);
  state.tea = clamp(state.tea - teaDrop);
  state.book = clamp(state.book - bookDrop);
  state.mood = clamp(state.mood - moodDrop);

  const usedCoffee = prevCoffee - state.coffee;
  const usedTea = prevTea - state.tea;
  const usedBook = prevBook - state.book;
  const usedMood = prevMood - state.mood;

  updateTopBar();

  const closePool = gameData.closeLogs;
  const closeMsg = closePool.length
    ? formatText(randItem(closePool).close_text)
    : `${state.ownerTitle}이 오늘 하루를 마무리했습니다.`;

  const lossBadges = [
    { type: 'loss', text: `☕ 원두 -${usedCoffee}%` },
    { type: 'loss', text: `🍵 찻잎 -${usedTea}%` },
    { type: 'loss', text: `📚 책 -${usedBook}%` },
    { type: 'loss', text: `✨ 분위기 -${usedMood}%` }
  ];

  addLog(`🌙 ${closeMsg}`, { badges: lossBadges });

  const area = document.getElementById('action-area');
  area.innerHTML = '';
  const finishBtn = document.createElement('button');
  finishBtn.className = 'action-btn';
  finishBtn.textContent = '🌙 오늘 하루를 마무리하기';
  finishBtn.addEventListener('click', onFinishDayClick);
  area.appendChild(finishBtn);

  scrollLogToBottom();
}

function onFinishDayClick() {
  if (state.day === 20 && state.maxDay === 20) {
    startTwentyDayReview();
  } else if (state.day >= state.maxDay) {
    startBookEnding();
  } else {
    state.day++;
    startDay(false);
  }
}

// ================= 중간 끝내기 (조기 폐업) 이벤트 =================
const earlyCloseBtn = document.getElementById('early-close-btn');
if (earlyCloseBtn) {
  earlyCloseBtn.addEventListener('click', () => {
    document.getElementById('close-confirm-modal').classList.remove('hidden');
  });
}

const cancelEarlyCloseBtn = document.getElementById('cancel-early-close-btn');
if (cancelEarlyCloseBtn) {
  cancelEarlyCloseBtn.addEventListener('click', () => {
    document.getElementById('close-confirm-modal').classList.add('hidden');
  });
}

const confirmEarlyCloseBtn = document.getElementById('confirm-early-close-btn');
if (confirmEarlyCloseBtn) {
  confirmEarlyCloseBtn.addEventListener('click', async () => {
    document.getElementById('close-confirm-modal').classList.add('hidden');
    state.isEarlyClosed = true;

    document.getElementById('action-area').innerHTML = '';
    document.getElementById('scrap-bar').classList.add('hidden');

    const earlyCloseMsg = `카페가 부득이한 사정으로 문을 일찍 닫았습니다. ${state.ownerTitle}은 이에 대해 많이 아쉬움을 드러냈습니다.`;
    addLog(`── 조기 폐업 ──`, { isDivider: true });
    const closedLogObj = addLog(earlyCloseMsg, { isGuest: true });

    if (closedLogObj) {
      state.notes.push({ ...closedLogObj });
      renderNotes();
    }

    await sleep(1600);
    startBookEnding();
  });
}

// 20일차 중간 결산 시퀀스
function startTwentyDayReview() {
  document.getElementById('action-area').innerHTML = '';
  addLog(`── 스무 날의 기록 결산 ──`, { isDivider: true });
  addLog(`"약 한 달간의 북카페를 운영했어요. 어떠셨나요?"`);

  const feelings = [
    { label: '😊 행복했어요', text: '행복했다고' },
    { label: '🌿 좋았어요', text: '잔잔하고 좋았다고' },
    { label: '😮‍💨 지쳤어요', text: '조금은 지쳤지만 값진 시간이었다고' },
    { label: '☁️ 별로였어요', text: '생각보다 쉽지 않은 나날이었다고' }
  ];

  const area = document.getElementById('action-area');
  feelings.forEach(f => {
    const btn = document.createElement('button');
    btn.className = 'action-btn';
    btn.textContent = f.label;
    btn.addEventListener('click', () => handleTwentyDayFeeling(f.label, f.text));
    area.appendChild(btn);
  });

  scrollLogToBottom();
}

async function handleTwentyDayFeeling(label, logPhrase) {
  state.endingFeeling = label;
  document.getElementById('action-area').innerHTML = '';

  addLog(`${state.ownerTitle}은 지난 스무 날을 떠올리며 ${logPhrase} 답했습니다.`);
  await sleep(1100);

  addLog(`"서점의 손님들은 북카페가 있어서 어떻냐는 질문에 이렇게 대답했어요."`);
  await sleep(1000);

  const avgMood = state.stats.moodSum / 20;
  let condType = 'talk';

  if (avgMood < 35) {
    condType = 'low_mood';
  } else {
    const counts = [
      { type: 'coffee', val: state.stats.coffee },
      { type: 'tea', val: state.stats.tea },
      { type: 'book', val: state.stats.book },
      { type: 'talk', val: state.stats.talk },
      { type: 'pass', val: state.stats.pass }
    ];
    counts.sort((a, b) => b.val - a.val);
    condType = counts[0].type;
  }

  const reviewPool = gameData.endingReviews.filter(r => r.condition_type === condType);
  const reviewText = reviewPool.length
    ? randItem(reviewPool).review_text
    : '사장님 덕분에 따뜻한 시간을 보낼 수 있었어요.';

  addLog(`💬 "${reviewText}"`, { isGuest: true });
  await sleep(1100);

  addLog(`"북카페, 조금 더 운영해볼까요?"`);

  const area = document.getElementById('action-area');
  const yesBtn = document.createElement('button');
  yesBtn.className = 'action-btn';
  yesBtn.textContent = '✨ 응 (30일까지 연장 운영)';
  yesBtn.addEventListener('click', () => {
    state.maxDay = 30;
    addLog(`손님들의 이야기를 들은 ${state.ownerTitle}은 열흘 더 북카페의 불을 밝히기로 마음먹었습니다.`);
    updateTopBar();
    state.day++;
    setTimeout(() => startDay(false), 1100);
  });

  const noBtn = document.createElement('button');
  noBtn.className = 'action-btn secondary';
  noBtn.textContent = '📖 아니 (20일에서 마무리하기)';
  noBtn.addEventListener('click', () => {
    addLog(`${state.ownerTitle}은 스무 날의 기억을 간직한 채, 조용히 북카페의 문을 닫기로 했습니다.`);
    setTimeout(() => startBookEnding(), 1100);
  });

  area.appendChild(yesBtn);
  area.appendChild(noBtn);
  scrollLogToBottom();
}

// 최종 엔딩 연출 -> 결산 리포트 화면 먼저 표시 -> 버튼 클릭 시 책 뷰어로 이동
async function startBookEnding() {
  document.getElementById('action-area').innerHTML = '';
  addLog(`${state.ownerTitle}은 노트에 적었던 순간들로 책을 쓰기로 했어요. 책을 쓰고 있으니 잠시만 기다려주세요.`);

  await sleep(1600);
  document.getElementById('writing-title').textContent =
    `${state.ownerTitle}이 책을 쓰고 있으니 잠시만 기다려주세요...`;
  switchScreen('writing-screen');

  await sleep(2200);
  renderMonthlyReport();
  switchScreen('report-screen');
  const reportScreen = document.getElementById('report-screen');
  if (reportScreen) reportScreen.scrollTop = 0;
}

// MBTI 스타일 사장님 유형 판정 및 리포트 렌더링
function renderMonthlyReport() {
  const s = state.stats;
  const days = Math.max(1, s.recordedDays);

  const avgCoffee = s.recordedDays > 0 ? Math.round(s.coffeeSum / days) : state.coffee;
  const avgTea = s.recordedDays > 0 ? Math.round(s.teaSum / days) : state.tea;
  const avgBook = s.recordedDays > 0 ? Math.round(s.bookSum / days) : state.book;
  const avgMood = s.recordedDays > 0 ? Math.round(s.moodSum / days) : state.mood;

  const totalGuests = s.coffee + s.tea + s.book + s.talk + s.pass;

  const scores = [
    {
      key: 'coffee',
      score: s.morningCoffee * 3 + s.coffee * 4 + avgCoffee * 0.2,
      emoji: '☕',
      code: 'TYPE · BARI-C',
      name: '장인정신 바리스타형',
      desc: `매일 아침 고소한 원두를 갈며 하루를 연 ${state.ownerTitle}! 진한 커피 향으로 손님들의 피로를 녹여주는 데 누구보다 진심이었던 원두 장인입니다.`
    },
    {
      key: 'tea',
      score: s.morningTea * 3 + s.tea * 4 + avgTea * 0.2,
      emoji: '🍵',
      code: 'TYPE · TEAS-T',
      name: '사색하는 다도 명인형',
      desc: `따뜻한 찻잎을 정성스레 우려내며 지친 마음을 어루만져 준 ${state.ownerTitle}! 급하지 않은 온기로 손님들에게 깊은 쉼표를 선물한 섬세한 치유가입니다.`
    },
    {
      key: 'book',
      score: s.morningBook * 3 + s.book * 4 + avgBook * 0.2,
      emoji: '📚',
      code: 'TYPE · BOOK-R',
      name: '낭만 가득 서점지기형',
      desc: `서가에 새 책을 채우고 손님의 사연에 딱 맞는 한 권을 건네준 ${state.ownerTitle}! 북카페를 이야기가 살아 숨 쉬는 작은 도서관으로 만든 큐레이터입니다.`
    },
    {
      key: 'talk',
      score: s.morningClean * 2 + s.talk * 4.5 + avgMood * 0.25,
      emoji: '💬',
      code: 'TYPE · TALK-H',
      name: '다정한 골목 상담가형',
      desc: `카페의 아늑한 분위기를 지키고 다정한 안부 인사를 건넨 ${state.ownerTitle}! 음료 한 잔보다 따뜻한 말 한마디로 동네 사랑방을 만든 공감 능력자입니다.`
    }
  ];

  scores.sort((a, b) => b.score - a.score);
  let winner = scores[0];

  if (s.pass >= 3 && s.pass >= s.coffee && s.pass >= s.tea && s.pass >= s.book && s.pass >= s.talk) {
    winner = {
      emoji: '🌿',
      code: 'TYPE · FREE-P',
      name: '여백을 지키는 감성 산책자형',
      desc: `무리하게 다가가지 않고 손님이 조용히 머물다 갈 수 있도록 배려한 ${state.ownerTitle}! 북카페만의 고요하고 평화로운 공기를 지켜낸 균형 감각의 소유자입니다.`
    };
  }

  document.getElementById('report-main-title').textContent =
    `${state.ownerTitle}의 ${state.day}일간 북카페 결산`;
  document.getElementById('owner-type-emoji').textContent = winner.emoji;
  document.getElementById('owner-type-code').textContent = winner.code;
  document.getElementById('owner-type-name').textContent = winner.name;
  document.getElementById('owner-type-desc').textContent = winner.desc;

  document.getElementById('rep-total-days').textContent = `${state.day}일`;
  document.getElementById('rep-total-guests').textContent = `${totalGuests}명`;
  document.getElementById('rep-best-count').textContent = `${s.bestCount}회`;
  document.getElementById('rep-note-count').textContent = `${state.notes.length}개`;

  const choiceData = [
    { label: '☕ 커피 내어주기', count: s.coffee, cls: 'coffee' },
    { label: '🍵 차 우려주기', count: s.tea, cls: 'tea' },
    { label: '📚 책 건네주기', count: s.book, cls: 'book' },
    { label: '💬 다정하게 말 건네기', count: s.talk, cls: 'mood' },
    { label: '🚪 조용히 배웅하기', count: s.pass, cls: 'pass' }
  ];
  const maxChoice = Math.max(1, ...choiceData.map(c => c.count));
  const topChoice = [...choiceData].sort((a, b) => b.count - a.count)[0];

  document.getElementById('rep-choice-comment').textContent = totalGuests === 0
    ? '특별 손님 없이 아주 조용하고 평화로운 나날을 보내셨네요.'
    : `가장 자주 선택한 응대는 '${topChoice.label}'(총 ${topChoice.count}회)였습니다.`;

  const choiceChartEl = document.getElementById('rep-choice-chart');
  choiceChartEl.innerHTML = '';
  choiceData.forEach(item => {
    const pct = Math.round((item.count / maxChoice) * 100);
    choiceChartEl.innerHTML += `
      <div class="chart-row">
        <div class="chart-row-top">
          <span>${item.label}</span>
          <span>${item.count}회</span>
        </div>
        <div class="chart-track">
          <div class="chart-fill ${item.cls}" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
  });

  const resourceData = [
    { label: '☕ 원두 평균 보유량', val: avgCoffee, cls: 'coffee' },
    { label: '🍵 찻잎 평균 보유량', val: avgTea, cls: 'tea' },
    { label: '📚 책 평균 보유량', val: avgBook, cls: 'book' },
    { label: '✨ 카페 분위기 평균', val: avgMood, cls: 'mood' }
  ];
  const topRes = [...resourceData].sort((a, b) => b.val - a.val)[0];

  document.getElementById('rep-resource-comment').textContent =
    `운영 기간 동안 '${topRes.label}'(평균 ${topRes.val}%)을 가장 넉넉하고 세심하게 관리하셨어요.`;

  const resChartEl = document.getElementById('rep-resource-chart');
  resChartEl.innerHTML = '';
  resourceData.forEach(item => {
    resChartEl.innerHTML += `
      <div class="chart-row">
        <div class="chart-row-top">
          <span>${item.label}</span>
          <span>평균 ${item.val}%</span>
        </div>
        <div class="chart-track">
          <div class="chart-fill ${item.cls}" style="width: ${item.val}%;"></div>
        </div>
      </div>
    `;
  });
}

// 리포트 하단 '완성된 에세이 책 확인하기' 버튼 클릭 -> 책 뷰어로 이동
const goToBookBtn = document.getElementById('go-to-book-btn');
if (goToBookBtn) {
  goToBookBtn.addEventListener('click', () => {
    buildBookPages();
    state.currentPageIdx = 0;
    renderBookPage();
    switchScreen('book-screen');
  });
}

// 스크랩 개수에 따른 책 분류(단편 / 에세이 / 장편) 및 안내 문구 반환
function getBookEditionInfo(noteCount) {
  if (noteCount <= 10) {
    return {
      genreLabel: '단편 에세이',
      coverTag: state.isEarlyClosed ? '작은 북카페 단편 기록집' : '작은 북카페 단편 에세이',
      comment: '마음에 드는 순간들이 적었지만, 그만큼 섬세한 한 달을 보내셨네요. 하나하나 신중히 골라낸 이 문장들이 오래도록 맑은 여운으로 남을 거예요.'
    };
  }
  if (noteCount <= 20) {
    return {
      genreLabel: '에세이',
      coverTag: state.isEarlyClosed ? '작은 북카페의 짧은 기록집' : '작은 북카페 에세이',
      comment: '좋은 순간들을 꾸준히 적으셨네요. 평범한 하루하루 속에서 빛나는 장면을 놓치지 않고 담아낸 다정한 시선이 책 전체에 따뜻하게 배어 있습니다.'
    };
  }
  return {
    genreLabel: '장편 에세이',
    coverTag: state.isEarlyClosed ? '작은 북카페 장편 기록집' : '작은 북카페 장편 에세이',
    comment: '모든 순간들이 행복하셨나 봐요. 넘치도록 가득 채워진 이 두툼한 페이지들처럼, 북카페에서 보낸 나날의 온기가 앞으로의 시간도 환하게 밝혀줄 것입니다.'
  };
}

function buildBookPages() {
  const pages = [];

  let chapters = state.notes;
  if (chapters.length === 0) {
    chapters = state.logs.slice(0, 3);
  }

  const edition = getBookEditionInfo(state.notes.length);

  const subRecordLabel = state.isEarlyClosed
    ? `${state.town}의 ${state.cafeType} 북카페에서 보낸 ${state.day}일의 짧은 기록 (${chapters.length}편 수록)`
    : `${state.town}의 ${state.cafeType} 북카페에서 보낸 ${state.day}일의 기록 (${chapters.length}편 수록)`;

  pages.push({
    type: 'cover',
    coverTag: edition.coverTag,
    title: `${state.rawName}의 북카페 ${edition.genreLabel}`,
    subtitle: subRecordLabel,
    author: `지은이 : ${state.ownerTitle}`
  });

  chapters.forEach((item, idx) => {
    pages.push({
      type: 'content',
      day: item.day,
      text: item.text,
      pageNum: idx + 1
    });
  });

  const epilogueText = state.isEarlyClosed
    ? `카페가 부득이한 사정으로 문을 일찍 닫았습니다. ${state.ownerTitle}은 이에 대해 많이 아쉬움을 드러냈습니다. ${edition.comment}`
    : `${edition.comment} ${state.day}일 동안 작은 북카페의 불을 밝혀준 ${state.ownerTitle}, 오늘도 고생 많으셨습니다.`;

  pages.push({
    type: 'epilogue',
    feeling: state.endingFeeling || '😊 행복했어요',
    text: epilogueText
  });

  state.bookPages = pages;
}

function renderBookPage() {
  const page = state.bookPages[state.currentPageIdx];
  const container = document.getElementById('book-page');
  const total = state.bookPages.length;

  if (page.type === 'cover') {
    container.innerHTML = `
      <div class="book-cover-tag">${page.coverTag}</div>
      <h1 class="book-cover-title">《${page.title}》</h1>
      <p class="book-cover-sub">${page.subtitle}</p>
      <div class="book-cover-author">${page.author}</div>
    `;
    document.getElementById('page-indicator').textContent = '표지';
  } else if (page.type === 'content') {
    container.innerHTML = `
      <div class="book-day-meta">${page.day}일차의 기록</div>
      <p class="book-sentence">${page.text}</p>
    `;
    document.getElementById('page-indicator').textContent = `${page.pageNum} / ${total - 2} 페이지`;
  } else if (page.type === 'epilogue') {
    container.innerHTML = `
      <div class="book-epilogue-title">작가의 말</div>
      <p class="book-epilogue-text">${page.text}</p>
      <button type="button" id="restart-game-btn" class="btn-restart" data-html2canvas-ignore="true">🌱 북카페 새로 열기</button>
    `;
    document.getElementById('page-indicator').textContent = '마지막 페이지';

    document.getElementById('restart-game-btn').addEventListener('click', () => {
      state.rerollsLeft = 3;
      document.getElementById('reroll-count').textContent = '3';
      document.getElementById('reroll-btn').disabled = false;
      rollOpeningBackground();
      switchScreen('opening-screen');
    });
  }

  document.getElementById('prev-page-btn').disabled = state.currentPageIdx === 0;
  document.getElementById('next-page-btn').disabled = state.currentPageIdx === total - 1;
}

document.getElementById('prev-page-btn').addEventListener('click', () => {
  if (state.currentPageIdx > 0) {
    state.currentPageIdx--;
    renderBookPage();
  }
});

document.getElementById('next-page-btn').addEventListener('click', () => {
  if (state.currentPageIdx < state.bookPages.length - 1) {
    state.currentPageIdx++;
    renderBookPage();
  }
});

// 현재 펼쳐진 책 페이지를 PNG 이미지로 저장
const savePageImgBtn = document.getElementById('save-page-img-btn');
if (savePageImgBtn) {
  savePageImgBtn.addEventListener('click', async () => {
    const bookPageEl = document.getElementById('book-page');
    if (!bookPageEl || typeof html2canvas === 'undefined') {
      alert('이미지 저장 기능을 불러오는 중입니다. 잠시 후 다시 눌러주세요.');
      return;
    }

    const originalText = savePageImgBtn.textContent;
    savePageImgBtn.disabled = true;
    savePageImgBtn.textContent = '⏳ 이미지 만드는 중...';

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(bookPageEl, {
        scale: 2,
        backgroundColor: '#FCF9F2',
        useCORS: true
      });

      const page = state.bookPages[state.currentPageIdx];
      const pageSuffix = page.type === 'cover'
        ? '표지'
        : page.type === 'epilogue'
          ? '작가의말'
          : `${page.pageNum}페이지`;

      const link = document.createElement('a');
      link.download = `${state.rawName}_북카페에세이_${pageSuffix}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('이미지 저장 실패:', err);
      alert('이미지 저장 중 문제가 발생했습니다.');
    } finally {
      savePageImgBtn.disabled = false;
      savePageImgBtn.textContent = originalText;
    }
  });
}

// 모바일 노트 서랍 토글
const mobileNoteToggle = document.getElementById('mobile-note-toggle');
const mobileNoteClose = document.getElementById('mobile-note-close');
const rightPanelEl = document.getElementById('right-panel');

if (mobileNoteToggle && rightPanelEl) {
  mobileNoteToggle.addEventListener('click', () => {
    rightPanelEl.classList.add('open');
  });
}
if (mobileNoteClose && rightPanelEl) {
  mobileNoteClose.addEventListener('click', () => {
    rightPanelEl.classList.remove('open');
  });
}

// 게임 방법 안내(?) 모달 열기 및 닫기 (PC & 모바일 공통)
const helpModalEl = document.getElementById('help-modal');
const pcHelpBtn = document.getElementById('pc-help-btn');
const mobileHelpBtn = document.getElementById('mobile-help-btn');
const closeHelpXBtn = document.getElementById('close-help-x-btn');
const confirmHelpCloseBtn = document.getElementById('confirm-help-close-btn');

const openHelpModal = () => {
  if (helpModalEl) helpModalEl.classList.remove('hidden');
};
const closeHelpModal = () => {
  if (helpModalEl) helpModalEl.classList.add('hidden');
};

if (pcHelpBtn) pcHelpBtn.addEventListener('click', openHelpModal);
if (mobileHelpBtn) mobileHelpBtn.addEventListener('click', openHelpModal);
if (closeHelpXBtn) closeHelpXBtn.addEventListener('click', closeHelpModal);
if (confirmHelpCloseBtn) confirmHelpCloseBtn.addEventListener('click', closeHelpModal);

if (helpModalEl) {
  helpModalEl.addEventListener('click', (e) => {
    if (e.target === helpModalEl) closeHelpModal();
  });
}

// 앱 시작
initApp();
