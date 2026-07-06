const today = new Date();
let calendarViewDate = new Date(today.getFullYear(), today.getMonth(), 1);
const meals = ["아침", "점심", "저녁"];
const courses = {
  convenience: { name: "편의시설 코스", time:'17분', intensity:'★', spots:['금정회관','농협','기계관 A space','넉넉한터'], desc: "일상적으로 들를 수 있는 장소와 연결되는 가벼운 코스예요." },
  rest: { name: "휴식 코스", time:'16분', intensity:'★', spots:['금정회관','민주언덕','조각공원','박물관 새벽뜰','넉넉한터'], desc: "식후에 부담 없이 걷기 좋은 코스예요." },
  museum: { name: "박물관 코스", time:'15분', intensity:'★', spots:['금정회관','지질박물관','박물관','부산대학교 역사관'], desc: "캠퍼스 공간을 둘러보며 걷기 좋은 코스예요." },
  library: { name: "도서관 코스", time:'18분', intensity:'★★', spots:['금정회관','새벽벌도서관','예원정','중앙도서관','미리내열람실'], desc: "비교적 조용한 분위기의 식후 걷기 코스예요." },
  cafe: { name: "카페 코스", time:'18분', intensity:'★★', spots:['금정회관','샛벌회관','예술관 예다방','운죽정'], desc: "카페 주변을 자연스럽게 지나가는 코스예요." },
  slope: { name: "경사 코스", time:'18분', intensity:'★★★', spots:['금정회관','해울못','학생회관','경암체육관'], desc: "조금 더 활동적으로 걷고 싶은 날에 적합한 코스예요." },
  school: { name: "학교시설 코스", time:'18분', intensity:'★★', spots:['금정회관','10·16기념관','인문관 인문마루','문창회관 효원상담원'], desc: "학교 주요 시설을 지나며 걷는 코스예요." }
};

const spotCoords={
  '금정회관':{lat:35.23539,lng:129.08027},
  '농협':{lat:35.23298,lng:129.08022},
  '기계관 A space':{lat:35.23080,lng:129.08063},
  '기계관':{lat:35.23080,lng:129.08063},
  '넉넉한터':{lat:35.23201,lng:129.08219},
  '민주언덕':{lat:35.23538,lng:129.08157},
  '조각공원':{lat:35.23449,lng:129.08117},
  '박물관 새벽뜰':{lat:35.23371,lng:129.08072},
  '지질박물관':{lat:35.23395,lng:129.07950},
  '박물관':{lat:35.23380,lng:129.08041},
  '대학역사관':{lat:35.23275,lng:129.08298},
  '새벽벌도서관':{lat:35.23573,lng:129.08138},
  '예원정':{lat:35.23596,lng:129.08069},
  '중앙도서관':{lat:35.23453,lng:129.07864},
  '법학도서관':{lat:35.23639,lng:129.07843},
  '미리내열람실':{lat:35.23129,lng:129.07990},
  '건설관':{lat:35.23129,lng:129.07990},
  '샛벌회관':{lat:35.23415,lng:129.07969},
  '예술관 예다방':{lat:35.23277,lng:129.07745},
  '운죽정':{lat:35.23130,lng:129.08166},
  '해울못':{lat:35.23321,lng:129.07761},
  '경암체육관':{lat:35.23323,lng:129.07476},
  '학생회관':{lat:35.23501,lng:129.07646},
  '10·16기념관':{lat:35.23171,lng:129.07990},
  '인문관':{lat:35.23259,lng:129.08147},
  '인문관 인문마루':{lat:35.23259,lng:129.08147},
  '인문마루':{lat:35.23259,lng:129.08147},
  '문창회관':{lat:35.23400,lng:129.08194},
  '효원상담원':{lat:35.23399,lng:129.08184},
  '부산대학교 역사관':{lat:35.23275,lng:129.08298},
  '문창회관 효원상담원':{lat:35.23400,lng:129.08194},
};
const SPOT_RADIUS_METERS = 45;

const choices = [
  { text: "가볍게 걷고 싶어요", icon:'🌿', keys: ["convenience", "rest", "museum"] },
  { text: "조용한 곳을 걷고 싶어요", icon:'📚', keys: ["library", "museum"] },
  { text: "카페에 들르고 싶어요", icon:'☕', keys: ["cafe"] },
  { text: "조금 더 활동적으로 걷고 싶어요", icon:'🏃', keys: ["slope"] },
  { text: "캠퍼스를 둘러보고 싶어요", icon:'🧭', keys: ["museum", "convenience", "school"] },
  { text: "직접 고를래요", icon:'🗂️', direct: true }
];

const ONBOARDING_PROFILE_KEY = "sikgongProfile";
const ONBOARDING_ANSWERS_KEY = "sikgongOnboardingAnswers";
const onboardingQuestions = [
  {
    id: "walkFrequency",
    title: "평소 식후 걷기를 얼마나 실천하나요?",
    options: ["거의 하지 않는다", "가끔 한다", "자주 한다"]
  },
  {
    id: "afterMealHabit",
    title: "평소 식사 후 어떤 행동을 주로 하나요?",
    options: ["바로 앉아서 공부하거나 쉰다", "눕거나 휴식한다", "가볍게 걷는다", "카페나 도서관으로 이동한다"]
  },
  {
    id: "purpose",
    title: "앱을 사용하는 주된 목적은 무엇인가요?",
    options: ["식후 졸음 줄이기", "건강한 식습관 만들기", "걷기 습관 만들기", "캠퍼스 코스 둘러보기"]
  }
];
let userProfile = JSON.parse(localStorage.getItem(ONBOARDING_PROFILE_KEY) || "null");
let onboardingAnswers = JSON.parse(localStorage.getItem(ONBOARDING_ANSWERS_KEY) || "{}");
let currentShareText = "";
let currentShareCard = null;

const randomMessages = [
  "식사 후 바로 앉기보다 잠깐 걸어볼까요?",
  "지금은 식후 걷기를 시작하기 좋은 시간이에요.",
  "밥 먹고 쉬기 전 가볍게 움직여볼까요?",
  "식후 10분 가볍게 걸어볼까요?",
  "20분 이내 코스로 부담 없이 실천해보세요.",
  "오늘은 가까운 캠퍼스 코스로 가볍게 걸어보세요.",
  "캠퍼스 안에서 가볍게 걸어보세요.",
  "무리하지 말고 편안한 속도로 걸어보세요.",
  "오늘의 컨디션에 맞는 코스를 선택해보세요.",
  "오늘 식사의 혈당 부담 정도를 확인해보세요.",
  "흰쌀밥, 빵, 떡을 먹었다면 식후 10~20분 걷기를 실천해보세요.",
  "식단 관리와 식후 걷기를 함께 실천해보세요.",
  "같은 탄수화물 음식이라도 혈당 반응은 다를 수 있어요.",
  "흰쌀밥 대신 잡곡밥을 선택해보세요.",
  "단 음료 대신 물이나 무가당 음료를 선택해보세요.",
  "GI 지수는 참고용 정보예요.",
  "실제 혈당 반응은 식사량과 조리법에 따라 달라질 수 있어요.",
  "음식 하나보다 전체 식사 구성을 함께 살펴보는 것이 중요해요.",
  "밥이나 면을 먹기 전 채소를 먼저 챙겨보세요.",
  "식사 순서를 바꾸는 작은 습관도 혈당관리의 시작이 될 수 있어요."
];
function randomMessage(){
  return randomMessages[Math.floor(Math.random()*randomMessages.length)];
}
const bloodMessages = [
  "오늘 식사의 혈당 부담 정도를 확인해보세요.",
  "같은 탄수화물 음식이라도 혈당 반응은 다를 수 있어요.",
  "흰쌀밥 대신 잡곡밥을 선택해보세요.",
  "단 음료 대신 물이나 무가당 음료를 선택해보세요.",
  "흰쌀밥, 빵, 떡을 먹었다면 식후 10~20분 걷기를 실천해보세요.",
  "식단 관리와 식후 걷기를 함께 실천해보세요.",
  "GI 지수는 참고용 정보예요.",
  "실제 혈당 반응은 식사량과 조리법에 따라 달라질 수 있어요.",
  "음식 하나보다 전체 식사 구성을 함께 살펴보는 것이 중요해요.",
  "밥이나 면을 먹기 전 채소를 먼저 챙겨보세요.",
  "식사 순서를 바꾸는 작은 습관도 혈당관리의 시작이 될 수 있어요."
];
function randomBloodMessage(){
  return bloodMessages[Math.floor(Math.random()*bloodMessages.length)];
}
function refreshBloodAdvice(){
  const el=document.getElementById('bloodAdviceText');
  if(el) el.textContent=randomBloodMessage();
}
const dietGuides = {
  highCarb: {
    label: '탄수화물 비중 높음',
    summary: '밥, 면, 빵류가 많은 식사는 식후 혈당 부담이 커질 수 있어요.',
    afterWalk: '오늘처럼 탄수화물이 많은 식사 뒤에는 10~20분 정도 가볍게 걷는 습관이 도움이 될 수 있어요.'
  },
  highSodium: {
    label: '나트륨 주의',
    summary: '국물, 라면, 찌개, 가공식품이 포함된 식사는 나트륨이 높을 수 있어요.',
    afterWalk: '걷기 후에는 물을 천천히 마시고, 다음 식사에서는 국물이나 짠 반찬을 조금 줄여보세요.'
  },
  protein: {
    label: '단백질 포함',
    summary: '단백질이 포함되어 포만감 유지에 도움이 될 수 있어요.',
    afterWalk: '좋은 균형이에요. 다음에도 단백질과 채소를 함께 챙기면 식후 컨디션 관리에 좋아요.'
  },
  veggieLow: {
    label: '채소 보충 추천',
    summary: '채소나 식이섬유가 부족해 보이면 다음 식사에 샐러드나 나물 반찬을 더해보세요.',
    afterWalk: '걷기를 마친 뒤 다음 식사에는 채소를 먼저 챙겨보면 더 안정적인 식습관을 만들 수 있어요.'
  },
  balanced: {
    label: '균형 식사',
    summary: '탄수화물, 단백질, 채소가 함께 들어간 비교적 균형 잡힌 식사로 보여요.',
    afterWalk: '식사 균형도 좋고 걷기까지 완료했어요. 오늘의 건강 루틴을 잘 이어가고 있어요.'
  }
};
function getMealText(meal){
  return getTodayRecord().mealTexts?.[meal] || '';
}
function getMealAnalysis(meal){
  return getTodayRecord().analyses?.[meal] || null;
}
function analyzeDietText(text){
  const lower = String(text || '').toLowerCase();
  const hasAny = words => words.some(word => lower.includes(word));
  const tags = [];
  if(hasAny(['밥','김밥','볶음밥','덮밥','라면','국수','면','빵','떡','파스타','피자','햄버거'])) tags.push('highCarb');
  if(hasAny(['라면','찌개','국','탕','김치','햄','소시지','가공','튀김','짬뽕'])) tags.push('highSodium');
  if(hasAny(['닭','계란','달걀','고기','돼지','소고기','생선','두부','콩','참치','우유','요거트'])) tags.push('protein');
  const hasVeggie = hasAny(['샐러드','채소','야채','나물','브로콜리','양배추','상추','오이','토마토','과일']);
  if(!hasVeggie) tags.push('veggieLow');
  if(tags.includes('protein') && hasVeggie && !tags.includes('highSodium')) tags.unshift('balanced');
  const uniqueTags = [...new Set(tags.length ? tags : ['balanced'])].slice(0,4);
  const guide = uniqueTags.map(tag => dietGuides[tag]);
  return {
    text,
    tags: uniqueTags,
    labels: guide.map(item => item.label),
    summary: guide.map(item => item.summary).join(' '),
    afterWalk: guide[0].afterWalk
  };
}
function renderAnalysisForMeal(meal){
  const box=document.getElementById('dietAnalysisResult');
  const advice=document.getElementById('bloodAdviceText');
  const analysis=getMealAnalysis(meal);
  if(!box || !advice) return;
  if(!analysis){
    box.innerHTML='<p class="analysis-copy">식단을 적고 분석 버튼을 누르면 이곳에 결과가 표시됩니다.</p>';
    advice.textContent='식단을 입력하면 맞춤 건강 안내가 표시됩니다.';
    return;
  }
  box.innerHTML=`<div class="analysis-tags">${analysis.labels.map(label=>`<span>${label}</span>`).join('')}</div><p class="analysis-copy">${analysis.summary}</p>`;
  advice.textContent=analysis.afterWalk;
}
function saveMealTextAndAnalyze(){
  if(!selectedMeal) return;
  const input=document.getElementById('mealTextInput');
  const text=(input?.value || '').trim();
  if(!text){
    alert('먹은 음식을 먼저 적어주세요.');
    return;
  }
  const rec=getTodayRecord();
  const previewSrc=document.getElementById('mealPreview')?.getAttribute('src');
  if(previewSrc) rec.meals[selectedMeal]=previewSrc;
  if(!rec.mealTexts) rec.mealTexts={};
  if(!rec.analyses) rec.analyses={};
  rec.mealTexts[selectedMeal]=text;
  rec.analyses[selectedMeal]=analyzeDietText(text);
  save();
  renderAnalysisForMeal(selectedMeal);
  document.getElementById('adviceCard').classList.remove('hidden');
}
function habitTipForMeal(meal){
  const analysis=getMealAnalysis(meal);
  return analysis?.afterWalk || '식후 걷기를 완료했어요. 다음 식사도 천천히 먹고, 물 한 잔으로 몸을 정리해보세요.';
}
function buildShareText(walk, rec){
  const mealName = normalizeMealName(walk.meal) || walk.meal || '식사';
  const analysis = rec.analyses?.[mealName];
  const tip = analysis?.afterWalk || '식사 후 가벼운 걷기로 건강한 습관을 만들었어요.';
  const dateLabel = shareDateLabel(walk.completedDate || dateKey());
  return `식후 걷기 완료!\n\n오늘은 ${walk.course}를 걸었어요.\n완료 날짜: ${dateLabel}\n${tip}\n\n건강한 식후 습관을 실천했습니다.\n#식공동체 #식후걷기 #건강습관 #캠퍼스걷기`;
}
function copyShareText(key,index){
  const rec=records[key];
  const walk=rec?.walks?.[index];
  if(!rec || !walk) return;
  const text=buildShareText(walk, rec);
  shareText(text);
}
function shareDateLabel(key){
  const [year,month,day] = String(key).split('-').map(Number);
  if(!year || !month || !day) return String(key);
  return new Date(year, month - 1, day).toLocaleDateString('ko-KR', {year:'numeric', month:'long', day:'numeric', weekday:'long'});
}
function renderOnboardingQuestions(){
  const box=document.getElementById('onboardingQuestions');
  if(!box) return;
  box.innerHTML=onboardingQuestions.map(q=>`
    <div class="question-card">
      <h3>${q.title}</h3>
      <div class="option-list">
        ${q.options.map(option=>`<button class="option-button ${onboardingAnswers[q.id]===option?'selected':''}" onclick="selectOnboardingOption('${q.id}','${option}')">${option}</button>`).join('')}
      </div>
    </div>
  `).join('');
  updateOnboardingButton();
}
function handleLogin(){
  const input=document.getElementById('nicknameInput');
  const nickname=(input?.value || '').trim();
  if(!nickname){
    alert('닉네임을 입력해 주세요.');
    input?.focus();
    return;
  }
  userProfile={ nickname, joinedAt:new Date().toISOString(), onboardingDone:false };
  localStorage.setItem(ONBOARDING_PROFILE_KEY, JSON.stringify(userProfile));
  document.getElementById('welcomeName').textContent=`${nickname}님, 반가워요`;
  showScreen('onboarding');
}
function selectOnboardingOption(questionId, option){
  onboardingAnswers[questionId]=option;
  localStorage.setItem(ONBOARDING_ANSWERS_KEY, JSON.stringify(onboardingAnswers));
  renderOnboardingQuestions();
}
function updateOnboardingButton(){
  const btn=document.getElementById('onboardingStartBtn');
  if(!btn) return;
  btn.disabled=!onboardingQuestions.every(q=>onboardingAnswers[q.id]);
}
function finishOnboarding(){
  if(!onboardingQuestions.every(q=>onboardingAnswers[q.id])){
    alert('질문에 모두 답변해 주세요.');
    return;
  }
  userProfile={ ...(userProfile || {}), onboardingDone:true };
  localStorage.setItem(ONBOARDING_PROFILE_KEY, JSON.stringify(userProfile));
  showScreen('home');
}
function openShareCard(key,index){
  const rec=records[key];
  const walk=rec?.walks?.[index];
  if(!rec || !walk) return;
  currentShareText=buildShareText(walk, rec);
  const body=document.getElementById('shareCardBody');
  const mealName = normalizeMealName(walk.meal) || walk.meal || '식사';
  const dateLabel = shareDateLabel(walk.completedDate || key);
  const spots = (walk.spotNames || []).slice(0,3).join(' · ');
  const mealPhoto = rec.meals?.[mealName] || '';
  currentShareCard = { course:walk.course, mealName, dateLabel, intensity:walk.intensity, spots, mealPhoto, includePhoto:false };
  if(body){
    body.innerHTML=`
      <div class="share-hero">
        <span class="share-badge">식후 걷기 완료</span>
        <strong>${walk.course}</strong>
        <p>${mealName} 후 건강한 한 걸음을 남겼어요.</p>
      </div>
      ${mealPhoto?`
        <label class="share-photo-toggle">
          <input type="checkbox" onchange="toggleSharePhoto(this.checked)">
          <span>식단 사진 포함</span>
        </label>
        <img id="shareMealPhoto" class="share-meal-photo hidden" src="${mealPhoto}" alt="${mealName} 식단 사진">
      `:''}
      <div class="share-meta-grid">
        <div><span>날짜</span><strong>${dateLabel}</strong></div>
        <div><span>코스 강도</span><strong>${walk.intensity}</strong></div>
      </div>
      ${spots?`<p class="share-route">오늘의 스팟 · ${spots}</p>`:''}
      <p class="share-message">식사 후 가벼운 걷기로 건강한 습관을 만들었어요.</p>
      <div class="share-brand">식공동체와 함께 만든 식후 걷기 기록</div>
    `;
  }
  document.getElementById('shareModal')?.classList.remove('hidden');
}
function toggleSharePhoto(checked){
  if(currentShareCard) currentShareCard.includePhoto = checked;
  document.getElementById('shareMealPhoto')?.classList.toggle('hidden', !checked);
}
function closeShareCard(){
  document.getElementById('shareModal')?.classList.add('hidden');
}
async function shareText(text){
  if(!text) return;
  if(navigator.share){
    try{
      await navigator.share({title:'식공동체 식후 걷기 기록', text});
      return;
    }catch(err){
      if(err?.name === 'AbortError') return;
    }
  }
  if(navigator.clipboard?.writeText){
    try{
      await navigator.clipboard.writeText(text);
      alert('공유 문구를 복사했어요. 원하는 곳에 붙여넣어 공유해 주세요.');
      return;
    }catch(err){
      // 파일로 직접 실행한 경우 브라우저가 클립보드를 막을 수 있어 아래 창으로 안내합니다.
    }
  }
  prompt('아래 공유 문구를 길게 눌러 복사해 주세요.', text);
}
function loadImageForCanvas(src){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=reject;
    img.src=src;
  });
}
function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight){
  const words=String(text).split(' ');
  let line='';
  words.forEach(word=>{
    const test=line ? `${line} ${word}` : word;
    if(ctx.measureText(test).width > maxWidth && line){
      ctx.fillText(line,x,y);
      line=word;
      y += lineHeight;
    }else{
      line=test;
    }
  });
  if(line) ctx.fillText(line,x,y);
  return y + lineHeight;
}
function canvasToBlob(canvas){
  return new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
}
function roundedRect(ctx,x,y,w,h,r){
  if(ctx.roundRect){
    ctx.roundRect(x,y,w,h,r);
    return;
  }
  ctx.moveTo(x+r,y);
  ctx.lineTo(x+w-r,y);
  ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r);
  ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h);
  ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r);
  ctx.quadraticCurveTo(x,y,x+r,y);
}
async function buildShareCardImage(){
  if(!currentShareCard) return null;
  const includePhoto=currentShareCard.includePhoto && currentShareCard.mealPhoto;
  const width=900;
  const height=includePhoto ? 1280 : 1040;
  const canvas=document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  const ctx=canvas.getContext('2d');

  ctx.fillStyle='#f8fcf8';
  ctx.fillRect(0,0,width,height);

  const hero=ctx.createLinearGradient(64,64,width-64,360);
  hero.addColorStop(0,'#295134');
  hero.addColorStop(.58,'#4f9a5a');
  hero.addColorStop(1,'#f2d46b');
  ctx.fillStyle=hero;
  ctx.beginPath();
  roundedRect(ctx,64,64,width-128,330,32);
  ctx.fill();

  ctx.fillStyle='rgba(255,255,255,.18)';
  ctx.beginPath();
  roundedRect(ctx,100,100,210,48,24);
  ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.font='700 24px sans-serif';
  ctx.fillText('식후 걷기 완료',122,132);
  ctx.font='800 54px sans-serif';
  wrapCanvasText(ctx,currentShareCard.course,100,235,width-200,62);
  ctx.font='500 28px sans-serif';
  ctx.fillText(`${currentShareCard.mealName} 후 건강한 한 걸음을 남겼어요.`,100,340);

  let y=430;
  if(includePhoto){
    const img=await loadImageForCanvas(currentShareCard.mealPhoto);
    const boxW=width-128, boxH=300;
    const scale=Math.max(boxW/img.width, boxH/img.height);
    const sw=boxW/scale, sh=boxH/scale;
    const sx=(img.width-sw)/2, sy=(img.height-sh)/2;
    ctx.save();
    ctx.beginPath();
    roundedRect(ctx,64,y,boxW,boxH,28);
    ctx.clip();
    ctx.drawImage(img,sx,sy,sw,sh,64,y,boxW,boxH);
    ctx.restore();
    y += boxH + 36;
  }

  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  roundedRect(ctx,64,y,width-128,150,28);
  ctx.fill();
  ctx.fillStyle='#6b7a70';
  ctx.font='700 22px sans-serif';
  ctx.fillText('날짜',100,y+48);
  ctx.fillText('코스 강도',560,y+48);
  ctx.fillStyle='#274a2e';
  ctx.font='800 28px sans-serif';
  wrapCanvasText(ctx,currentShareCard.dateLabel,100,y+88,390,34);
  ctx.fillText(currentShareCard.intensity || '-',560,y+88);
  y += 190;

  if(currentShareCard.spots){
    ctx.fillStyle='#ffffff';
    ctx.beginPath();
    roundedRect(ctx,64,y,width-128,88,24);
    ctx.fill();
    ctx.fillStyle='#3d7245';
    ctx.font='700 24px sans-serif';
    wrapCanvasText(ctx,`오늘의 스팟 · ${currentShareCard.spots}`,100,y+54,width-200,30);
    y += 120;
  }

  ctx.fillStyle='#fff7df';
  ctx.beginPath();
  roundedRect(ctx,64,y,width-128,110,24);
  ctx.fill();
  ctx.fillStyle='#6b541b';
  ctx.font='800 26px sans-serif';
  wrapCanvasText(ctx,'식사 후 가벼운 걷기로 건강한 습관을 만들었어요.',100,y+48,width-200,34);

  ctx.fillStyle='#5f7063';
  ctx.font='800 22px sans-serif';
  ctx.textAlign='center';
  ctx.fillText('식공동체와 함께 만든 식후 걷기 기록',width/2,height-56);
  ctx.textAlign='left';
  return canvas;
}
async function shareCurrentText(){
  if(!currentShareText) return;
  try{
    const canvas=await buildShareCardImage();
    const blob=canvas ? await canvasToBlob(canvas) : null;
    if(blob){
      const file=new File([blob],'sikgong-walk-card.png',{type:'image/png'});
      if(navigator.canShare?.({files:[file]}) && navigator.share){
        await navigator.share({title:'식공동체 식후 걷기 기록', text:currentShareText, files:[file]});
        return;
      }
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url;
      a.download='sikgong-walk-card.png';
      a.click();
      URL.revokeObjectURL(url);
      alert('공유카드 이미지를 저장했어요. 저장된 이미지를 공유해 주세요.');
      return;
    }
  }catch(err){
    console.error(err);
  }
  shareText(currentShareText);
}
let selectedMeal = null;
let pendingCourseKey = null;
let afterMealSelect = null;
let selectedCourseKey = null;
let completedSpots = new Set();
let records = JSON.parse(localStorage.getItem("sikgongRecords") || "{}");


function normalizeMealName(value){
  const text = String(value || '');
  if(text.includes('아침')) return '아침';
  if(text.includes('점심')) return '점심';
  if(text.includes('저녁')) return '저녁';
  return '';
}
function completedMealSet(rec){
  return new Set((rec.walks || []).map(w => normalizeMealName(w.meal)).filter(Boolean));
}

function dateKey(d = today){
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
function save(){ localStorage.setItem("sikgongRecords", JSON.stringify(records)); }
function normalizeRecordShape(rec){
  if(!rec.meals) rec.meals={};
  if(!rec.walks) rec.walks=[];
  return rec;
}
function getTodayRecord(){ const key = dateKey(); if(!records[key]) records[key] = { meals:{}, walks:[] }; return normalizeRecordShape(records[key]); }
function showScreen(id){ document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); document.getElementById(id).classList.add('active'); const titles={login:'식공동체',onboarding:'초기 질문',home:'오늘의 식후 걷기',mealDetail:'식단 업로드',mealSelect:'식후 걷기 선택',recommend:'코스 추천',courses:'전체 코스 보기',walk:'스팟 인증',calendar:'달력 기록',reward:'월간 보상'}; document.getElementById('pageTitle').textContent=titles[id]||'오늘의 식후 걷기'; document.body.classList.toggle('onboarding-mode', id==='login' || id==='onboarding'); setActiveNav(id); if(id==='calendar') renderCalendar(); if(id==='reward') renderReward(); if(id==='home') renderHome(); if(id==='onboarding') renderOnboardingQuestions(); window.scrollTo(0,0); }
function setActiveNav(id){ const map={home:'home',mealDetail:'home',mealSelect:'home',recommend:'home',walk:'home',courses:'courses',calendar:'calendar',reward:'reward'}; const target=map[id]; document.querySelectorAll('.bottom-nav button').forEach(btn=>btn.classList.toggle('active', target && btn.dataset.nav===target)); }
function renderHome(){
  document.getElementById('todayText').textContent = today.toLocaleDateString('ko-KR', {month:'long', day:'numeric', weekday:'long'});
  const tip = document.querySelector('.health-tip');
  if(tip) tip.textContent = randomMessage();
  const rec = getTodayRecord();
  const done = rec.walks.length > 0;
  document.getElementById('todayStatus').textContent = done ? '오늘 식후 걷기 완료' : '아직 식후 걷기 미완료';
  const streak = calcStreak();
  document.getElementById('streakDays').textContent = streak;
  const uploadedCount = meals.filter(meal=>rec.meals[meal]).length;
  document.getElementById('mealCount').textContent = `${uploadedCount}/3`;
  document.getElementById('walkDoneText').textContent = done ? '완료' : '미완료';
  document.getElementById('homeMonthCount').textContent = `${monthDoneCount(today)}일`;
  const grid = document.getElementById('mealGrid'); grid.innerHTML='';
  meals.forEach(meal=>{
    const uploaded = rec.meals[meal];
    const card=document.createElement('div'); card.className='meal-card';
    card.innerHTML=`<div class="meal-card-header"><h4>${meal}</h4><span class="meal-state ${uploaded?'done':''}">${uploaded?'업로드 완료':'기록 전'}</span></div>${uploaded?`<img class="home-meal-thumb" src="${uploaded}" alt="${meal} 식단 사진">`:''}<p class="muted">${uploaded?'식단을 확인하고 식후 걷기로 이어가보세요.':'오늘의 식단을 먼저 기록해보세요.'}</p><div class="actions"><button onclick="openMeal('${meal}')">${uploaded?'식단 보기':'식단 업로드'}</button><button class="secondary" onclick="openRecommendForMeal('${meal}')">식후 걷기 시작</button></div>`;
    grid.appendChild(card);
  });
  save();
}
function openMeal(meal){
  selectedMeal=meal;
  document.getElementById('mealTitle').textContent=`${meal} 식단`;
  document.getElementById('mealFile').value='';
  document.getElementById('mealTextInput').value=getMealText(meal);
  document.getElementById('mealPreview').removeAttribute('src');
  document.getElementById('mealPreview').classList.add('hidden');
  document.getElementById('adviceCard').classList.add('hidden');
  renderAnalysisForMeal(meal);
  const img=getTodayRecord().meals[meal];
  if(img){
    document.getElementById('mealPreview').src=img;
    document.getElementById('mealPreview').classList.remove('hidden');
    document.getElementById('adviceCard').classList.remove('hidden');
  }
  if(getMealAnalysis(meal)){
    document.getElementById('adviceCard').classList.remove('hidden');
  }
  showScreen('mealDetail');
}

function openRecommendForMeal(meal){
  // 오늘의 식단 기록이나 식단 보기에서 들어온 경우: 해당 끼니를 그대로 유지
  if(meal) selectedMeal = meal;
  showScreen('recommend');
}
function openRecommendWithoutMeal(){
  // 홈의 코스 추천처럼 어느 끼니인지 모르는 경우
  selectedMeal = null;
  showScreen('recommend');
}
function openCoursesWithoutMeal(){
  // 전체 코스 보기처럼 어느 끼니인지 모르는 경우
  selectedMeal = null;
  showScreen('courses');
}
function requestMealBeforeWalk(courseKey){
  pendingCourseKey = courseKey;
  afterMealSelect = 'walk';
  showScreen('mealSelect');
}
function selectMealAndContinue(meal){
  selectedMeal = meal;
  if(afterMealSelect === 'walk' && pendingCourseKey){
    const key = pendingCourseKey;
    pendingCourseKey = null;
    afterMealSelect = null;
    startWalk(key);
  }else{
    showScreen('recommend');
  }
}
function resizeMealImage(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error('사진을 읽지 못했습니다.'));
    reader.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(new Error('사진 형식을 확인해 주세요.'));
      img.onload=()=>{
        const maxSize=900;
        const scale=Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas=document.createElement('canvas');
        canvas.width=Math.max(1, Math.round(img.width * scale));
        canvas.height=Math.max(1, Math.round(img.height * scale));
        const ctx=canvas.getContext('2d');
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        resolve(canvas.toDataURL('image/jpeg',0.78));
      };
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  });
}
document.getElementById('mealFile').addEventListener('change', async e=>{
  const file=e.target.files[0];
  if(!file || !selectedMeal) return;
  try{
    const imageData=await resizeMealImage(file);
    const rec=getTodayRecord();
    rec.meals[selectedMeal]=imageData;
    try{
      save();
    }catch(storageErr){
      rec.meals[selectedMeal]='';
      alert('사진 용량이 커서 저장하지 못했어요. 화면 캡처나 더 작은 사진으로 다시 시도해 주세요.');
      console.error(storageErr);
      return;
    }
    document.getElementById('mealPreview').src=imageData;
    document.getElementById('mealPreview').classList.remove('hidden');
    renderAnalysisForMeal(selectedMeal);
    document.getElementById('adviceCard').classList.remove('hidden');
  }catch(err){
    alert('사진을 저장하지 못했어요. 더 작은 사진으로 다시 시도해 주세요.');
    console.error(err);
  }
});
function renderChoices(){ const box=document.getElementById('choiceList'); box.innerHTML=''; choices.forEach(c=>{ const btn=document.createElement('button'); btn.className='choice'; btn.innerHTML=`<strong>${c.icon} ${c.text}</strong><span>›</span>`; btn.onclick=()=> c.direct ? showScreen('courses') : recommendCourse(c.keys); box.appendChild(btn); }); }
function recommendCourse(keys){ const key=keys[Math.floor(Math.random()*keys.length)]; selectedCourseKey=key; const c=courses[key]; const result=document.getElementById('recommendResult'); result.classList.remove('hidden'); result.innerHTML=`<h2>추천 코스</h2><p class="random-message">${randomMessage()}</p>${courseHtml(key,c)}<button onclick="startWalk('${key}')">이 코스로 걷기 시작</button><button class="secondary" onclick="recommendCourse(${JSON.stringify(keys).replaceAll('"','&quot;')})">다른 코스 보기</button>`; }
function courseHtml(key,c){ return `<div class="course-card"><h3>${c.name}</h3><div class="course-meta"><span class="pill">${c.time}</span><span class="pill">걷기강도 ${c.intensity}</span></div><p>${c.desc}</p><p class="muted">인증 스팟: ${c.spots.join(' → ')}</p></div>`; }
function renderCourses(){ const list=document.getElementById('courseList'); list.innerHTML=''; Object.entries(courses).forEach(([key,c])=>{ const div=document.createElement('div'); div.innerHTML=courseHtml(key,c)+`<button onclick="startWalk('${key}')">이 코스로 걷기 시작</button>`; list.appendChild(div); }); }

let courseMapInstance = null;
let courseMapLayer = null;

function renderCourseMap(){
  const mapEl=document.getElementById('courseMap');
  if(!mapEl || !selectedCourseKey || typeof L === 'undefined') return;

  const c=courses[selectedCourseKey];
  if(!c) return;

  const points=(c.spots||[])
    .map(name=>{
      const coord=spotCoords[name];
      return coord ? {name, lat:coord.lat, lng:coord.lng} : null;
    })
    .filter(Boolean);

  if(points.length===0) return;

  const center=[points[0].lat, points[0].lng];

  if(!courseMapInstance){
    courseMapInstance=L.map('courseMap', {
      zoomControl:true,
      attributionControl:true
    }).setView(center, 17);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom:19,
      attribution:'&copy; OpenStreetMap'
    }).addTo(courseMapInstance);
  }

  if(courseMapLayer){
    courseMapLayer.remove();
  }

  courseMapLayer=L.layerGroup().addTo(courseMapInstance);

  const latlngs=points.map(p=>[p.lat,p.lng]);

  points.forEach((p,idx)=>{
    L.circle([p.lat,p.lng], {
      radius: SPOT_RADIUS_METERS || 45,
      weight: 2,
      opacity: 0.85,
      fillOpacity: 0.12
    }).addTo(courseMapLayer);

    L.marker([p.lat,p.lng]).addTo(courseMapLayer)
      .bindPopup(`${idx+1}. ${p.name}<br>인증 가능 범위`);
  });

  courseMapInstance.fitBounds(latlngs, {padding:[28,28], maxZoom:18});

  setTimeout(()=>{
    if(courseMapInstance) courseMapInstance.invalidateSize();
  },150);
}


function startWalk(key){
  // 식단 카드에서 들어온 경우에는 selectedMeal이 이미 아침/점심/저녁으로 설정되어 있음.
  // 전체 코스 보기처럼 끼니를 모르는 경우에만 선택 화면을 띄움.
  if(!selectedMeal){
    requestMealBeforeWalk(key);
    return;
  }
  selectedCourseKey=key;
  completedSpots=new Set();
  saveActiveWalkProgress();
  const c=courses[key];
  document.getElementById('walkCourseName').textContent=c.name;
  document.getElementById('walkCourseInfo').textContent=`${selectedMeal} 식후 걷기 · 예상 소요시간 ${c.time} · 걷기강도 ${c.intensity}`;
  renderSpots();
  showScreen('walk');
  renderCourseMap();
}
function renderSpots(){
  const c=courses[selectedCourseKey];
  const list=document.getElementById('spotList');
  list.innerHTML='';
  c.spots.forEach((spot,i)=>{
    const div=document.createElement('div');
    div.className='spot'+(completedSpots.has(i)?' done':'');
    div.innerHTML=`<div><strong>${i+1}. ${spot}</strong><small>${completedSpots.has(i)?'인증 완료':'스팟 주변에서 위치 확인 후 인증'}</small></div><button class="small" onclick="checkSpot(${i})">${completedSpots.has(i)?'완료':'위치 인증'}</button>`;
    list.appendChild(div);
  });
  document.getElementById('completeWalkBtn').classList.toggle('hidden', completedSpots.size !== c.spots.length);
}

function saveActiveWalkProgress(){
  if(!selectedCourseKey) return;
  const rec=getTodayRecord();
  const c=courses[selectedCourseKey];
  rec.currentWalk={
    course:c.name,
    intensity:c.intensity,
    time:c.time,
    totalSpots:c.spots.length,
    completedSpotCount:completedSpots.size,
    meal:normalizeMealName(selectedMeal) || selectedMeal || '식사',
    spotNames:c.spots,
    updatedAt:new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})
  };
  save();
}
function markSpotComplete(i){
  completedSpots.add(i);
  saveActiveWalkProgress();
  renderSpots();
}

function distanceMeters(lat1,lng1,lat2,lng2){
  const R=6371000;
  const toRad=x=>x*Math.PI/180;
  const dLat=toRad(lat2-lat1), dLng=toRad(lng2-lng1);
  const a=Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLng/2)**2;
  return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}
function checkSpot(i){
  const c=courses[selectedCourseKey];
  const spot=c.spots[i];
  const target=spotCoords[spot];
  if(!target){
    markSpotComplete(i);
    return;
  }
  if(!navigator.geolocation){
    alert('이 브라우저에서는 위치 인증을 사용할 수 없어 프로토타입 인증으로 처리합니다.');
    markSpotComplete(i);
    return;
  }
  navigator.geolocation.getCurrentPosition(pos=>{
    const dist=distanceMeters(pos.coords.latitude,pos.coords.longitude,target.lat,target.lng);
    if(dist <= SPOT_RADIUS_METERS){
      markSpotComplete(i);
    }else{
      alert(`${spot} 주변에서 인증할 수 있어요. 현재 예상 거리: 약 ${Math.round(dist)}m`);
    }
  },()=>{
    alert('위치 권한이 필요합니다.');
  },{enableHighAccuracy:true,timeout:7000,maximumAge:0});
}
function completeWalk(){
  const rec=getTodayRecord();
  const c=courses[selectedCourseKey];

  // selectedMeal이 화면 이동 중 흐트러져도 현재 걷기 기록의 meal을 함께 참고
  const mealName = normalizeMealName(selectedMeal || rec.currentWalk?.meal) || selectedMeal || rec.currentWalk?.meal || '식사';
  const habitTip = habitTipForMeal(mealName);

  rec.walks.push({
    course:c.name,
    intensity:c.intensity,
    time:c.time,
    totalSpots:c.spots.length,
    completedSpotCount:completedSpots.size,
    spotNames:c.spots,
    meal:mealName,
    habitTip,
    completedDate:dateKey(),
    completedAt:new Date().toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})
  });
  const completedIndex=rec.walks.length-1;

  delete rec.currentWalk;
  save();
  calendarViewDate = new Date(today.getFullYear(), today.getMonth(), 1);
  showScreen('calendar');
  showDateDetail(dateKey(), today.getDate());
  openShareCard(dateKey(), completedIndex);
}
function changeCalendarMonth(delta){
  calendarViewDate = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + delta, 1);
  renderCalendar();
  const detail=document.getElementById('dateDetail');
  if(detail) detail.textContent='날짜를 선택하면 기록이 표시됩니다.';
}
function renderCalendar(){
  const grid=document.getElementById('calendarGrid');
  grid.innerHTML='';
  const year=calendarViewDate.getFullYear(), month=calendarViewDate.getMonth();
  const first=new Date(year,month,1);
  const last=new Date(year,month+1,0);
  const startDay=first.getDay();
  const label=document.getElementById('calendarMonthLabel');
  if(label) label.textContent=`${year}년 ${month+1}월`;

  for(let i=0;i<startDay;i++){
    const blank=document.createElement('div');
    blank.className='day-blank';
    blank.setAttribute('aria-hidden','true');
    grid.appendChild(blank);
  }

  for(let d=1; d<=last.getDate(); d++){
    const dayDate=new Date(year,month,d);
    const key=dateKey(dayDate);
    const rec=records[key] || {};
    const completedMeals = completedMealSet(rec);
    const walkMealCount = completedMeals.size;
    const mealPhotoCount = meals.filter(meal=>rec.meals?.[meal]).length;
    const done = walkMealCount > 0;
    const hasMealPhoto = mealPhotoCount > 0;
    const div=document.createElement('button');
    div.className='day '+(done?`done done-${Math.min(walkMealCount,3)} `:'')+(hasMealPhoto?'has-meal-photo ':'')+(key===dateKey()?'today':'');
    div.innerHTML = done
      ? `<span class="day-number">${d}</span><span class="day-progress">${walkMealCount}/3</span>`
      : `<span class="day-number">${d}</span>${hasMealPhoto?`<span class="day-progress">사진 ${mealPhotoCount}/3</span>`:''}`;
    div.onclick=()=>showDateDetail(key,d);
    grid.appendChild(div);
  }

  const count=monthDoneCount(calendarViewDate);
  document.getElementById('monthCount').textContent=`${count}일`;
  document.getElementById('calendarStreak').textContent=`${calcStreak()}일`;
  document.getElementById('monthProgress').textContent=`${count} / ${last.getDate()}일`;

  if(year===today.getFullYear() && month===today.getMonth() && records[dateKey()]){
    showDateDetail(dateKey(), today.getDate());
  }
}
function showDateDetail(key,d){
  const rec=records[key];
  const detail=document.getElementById('dateDetail');
  if(!rec){ detail.textContent=`${d}일 기록이 없습니다.`; return; }

  const mealHtml = `<div class="meal-photo-progress">
    ${meals.map(meal=>{
      const img = rec.meals?.[meal];
      return img
        ? `<div class="meal-photo-item done"><img src="${img}" alt="${meal} 식단 사진"><span>${meal}</span></div>`
        : `<div class="meal-photo-item empty"><div class="empty-photo">—</div><span>${meal}</span></div>`;
    }).join('')}
  </div>
  <p class="muted">식단 기록: ${meals.filter(meal=>rec.meals?.[meal]).length}/3</p>`;

  const completedMeals = completedMealSet(rec);
  const mealWalkHtml = `<div class="meal-progress">
    ${meals.map(meal=>{
      const done = completedMeals.has(meal);
      return `<div class="meal-progress-item ${done?'done':''}">
        <span>${meal}</span>
        <strong>${done?'완료':'미완료'}</strong>
      </div>`;
    }).join('')}
  </div>
  <p class="muted">끼니별 식후 걷기 실천: ${completedMeals.size}/3 완료</p>`;

  const completedWalkHtml = rec.walks?.length
    ? rec.walks.map((walk,index)=>{
        const mealName = normalizeMealName(walk.meal) || walk.meal || '식사';
        const analysis = rec.analyses?.[mealName];
        const labels = analysis?.labels?.join(', ') || '식단 분석 없음';
        const tip = walk.habitTip || analysis?.afterWalk || '식후 걷기 습관을 이어가고 있어요.';
        return `<div class="detail-walk"><p><strong>${mealName} 식후 걷기 완료</strong></p><p>완료 코스: ${walk.course} (${walk.intensity})</p><p>완료 시간: ${walk.completedAt}</p><p>식단 분석: ${labels}</p><p class="random-message">건강 습관 추천: ${tip}</p><div class="share-row"><button onclick="openShareCard('${key}',${index})">공유 카드 보기</button><button class="secondary" onclick="copyShareText('${key}',${index})">공유하기</button></div></div>`;
      }).join('')
    : `<p class="muted">완료한 식후 걷기 기록이 없습니다.</p>`;

  detail.innerHTML=`<strong>${d}일 기록</strong><h4>식단 기록</h4>${mealHtml}<h4>끼니별 걷기 기록</h4>${mealWalkHtml}${completedWalkHtml}`;
}
function monthDoneCount(baseDate=calendarViewDate){ const year=baseDate.getFullYear(), month=String(baseDate.getMonth()+1).padStart(2,'0'); return Object.keys(records).filter(k=>k.startsWith(`${year}-${month}`)&&records[k].walks?.length>0).length; }
function calcStreak(){ let streak=0; let d=new Date(today); while(true){ const key=dateKey(d); if(records[key]?.walks?.length>0){ streak++; d.setDate(d.getDate()-1); } else break; } return streak; }
function monthlyCourseRanking(){
  const year=today.getFullYear();
  const month=String(today.getMonth()+1).padStart(2,'0');
  const counts={};
  Object.entries(records).forEach(([key,rec])=>{
    if(!key.startsWith(`${year}-${month}`)) return;
    (rec.walks||[]).forEach(walk=>{
      counts[walk.course]=(counts[walk.course]||0)+1;
    });
  });
  return Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,3);
}
function renderReward(){
  const count=monthDoneCount(today);
  const max=new Date(today.getFullYear(),today.getMonth()+1,0).getDate();
  const pct=Math.min(100, count/max*100);
  document.getElementById('rewardProgressBar').style.width=pct+'%';
  document.getElementById('rewardProgressText').textContent=`${count} / ${max}일 달성`;
  const rankingBox=document.getElementById('courseRanking');
  if(rankingBox){
    const ranking=monthlyCourseRanking();
    rankingBox.innerHTML = ranking.length
      ? ranking.map(([course,n],i)=>`<div class="rank-item"><span>${i+1}</span><strong>${course}</strong><em>${n}회</em></div>`).join('')
      : `<p class="muted">아직 완료한 코스가 없어요. 식후 걷기를 완료하면 순위가 표시됩니다.</p>`;
  }
}
function initApp(){
  renderChoices();
  renderCourses();
  renderOnboardingQuestions();
  if(userProfile?.nickname){
    const input=document.getElementById('nicknameInput');
    if(input) input.value=userProfile.nickname;
    const welcome=document.getElementById('welcomeName');
    if(welcome) welcome.textContent=`${userProfile.nickname}님, 반가워요`;
  }
  if(userProfile?.onboardingDone){
    showScreen('home');
  }else if(userProfile?.nickname){
    showScreen('onboarding');
  }else{
    showScreen('login');
  }
}
initApp();
