/**
 * 파랑성 설문 — 구글 폼 자동 생성 스크립트
 *
 * 사용법 (자세한 설명은 docs/설문_결과보기_안내.md)
 * 1. https://script.google.com 에서 "새 프로젝트"
 * 2. 이 파일 내용을 전부 붙여 넣고 저장
 * 3. 위쪽 함수 선택에서 createParangseongSurvey 를 고르고 "실행"
 * 4. 처음 한 번 권한 허용 (내 구글 계정에 폼·시트를 만드는 권한)
 * 5. 실행 로그에 나오는 폼 편집 링크 / 응답 링크 / 시트 링크 확인
 *
 * 문항 번호·보기는 docs/설문지_문항.md 와 같아요.
 * 결과 대시보드(survey-dashboard)는 질문 제목 앞 번호로 문항을 찾으니 번호를 지우지 마세요.
 */

function createParangseongSurvey() {
  var form = FormApp.create('파랑성 설문');
  form.setDescription('제주 바다를 기억하는 새로운 문구 브랜드를 준비하며 의견을 듣고 있어요. ' +
    '약 5분이 걸리고, 응답은 과제 분석에만 쓰이며 이름·연락처는 묻지 않아요.');
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false); // 로그인 없이 응답할 수 있게
  form.setProgressBar(true);
  form.setConfirmationMessage('참여해 주셔서 고마워요.');

  // ── 1쪽: 연령 / 2쪽: 방문 경험 ──
  // 구글 폼은 한 쪽 안에 분기 문항이 둘이면 아래 문항의 분기만 적용돼요. 그래서 1번과 2번을 다른 쪽에 둬요.
  var q1 = mc(form, '1. 연령대를 알려 주세요.', null, null);
  page(form, '', '');
  var q2 = mc(form, '2. 제주를 여행하거나 방문한 경험이 있나요?', null, null);

  // ── 2쪽: 제주 경험 (2번에서 "없음"이면 건너뜀) ──
  page(form, '', '');
  mc(form, '3. 제주에 방문한 횟수는?', ['1회', '2~3회', '4~6회', '7회 이상']);
  cb(form, '4. 제주 여행에서 가장 기억에 남는 것은?',
    ['바다 풍경', '바다 소리', '음식', '오름·숲', '카페·공간', '함께한 사람', '날씨·바람'],
    { max: 2, other: true, help: '최대 2개' });
  scale(form, '5. 제주에서 돌아온 뒤 일상에서 제주가 그리운 순간이 있나요?', '전혀 없다', '매우 자주 있다');
  cb(form, '6. 제주가 그리울 때 주로 무엇을 하나요?',
    ['사진 다시 보기', '영상 보기', 'SNS 검색', '제주 관련 물건 사용', '음악·영상으로 파도 소리 듣기',
     '다시 갈 계획 세우기', '특별히 하지 않음'],
    { other: true, required: false, help: '여러 개 선택 · 5번에서 "1"(전혀 없다)을 골랐다면 건너뛰어 주세요.' });
  scale(form, '7. 제주 바다의 소리를 따로 기억하고 있나요?', '전혀 기억나지 않는다', '또렷이 기억난다');
  text(form, '8. 제주 바다를 떠올리면 가장 먼저 무엇이 생각나나요?', '선택 응답');

  // ── 3쪽: 기록 습관·도구 ──
  var pRecord = page(form, '', '');
  cb(form, '9. 여행 중 기록을 남기나요?',
    ['사진', '영상', 'SNS 게시물', '메모앱', '손으로 쓰는 일기·여행 노트', '블로그', '남기지 않음'],
    { help: '여러 개 선택' });
  mc(form, '10. 일상에서 일기나 기록을 쓰나요?',
    ['거의 매일', '주 1~3회', '한 달에 몇 번', '예전에 했지만 지금은 안 함', '해 본 적 없음']);
  cb(form, '11. 기록을 오래 이어가기 어려운 이유는?',
    ['시간이 없어서', '귀찮아서', '무엇을 써야 할지 몰라서', '꾸준히 쓸 동기가 없어서',
     '예쁘게 정리하기 부담돼서', '기록을 모아 둘 곳이 마땅치 않아서'],
    { max: 2, other: true, help: '최대 2개' });
  scale(form, '12. 여행이 끝나고 기록을 다시 꺼내 보는 편인가요?', '전혀 보지 않는다', '자주 본다');
  cb(form, '13. 여행 기록에서 부족하다고 느끼는 것은?',
    ['그날의 분위기·감각', '장소 정보', '날씨·시간 같은 정보', '감정', '정리와 보관', '특별히 없음'],
    { max: 2, help: '최대 2개' });
  cb(form, '14. 사용해 본 기록 도구는?',
    ['네이버 블로그', '인스타그램', '노션', '메모앱', '일기 앱 (Day One, 하루콩, Daylio 등)',
     '종이 다이어리', '여행 기록 앱', '사용해 본 적 없음'],
    { other: true, help: '여러 개 선택' });
  cb(form, '15. 지금 쓰는 도구의 불만은?',
    ['기록이 단조롭다', '꾸미기 어렵다', '입력이 번거롭다', '디자인이 취향에 안 맞는다',
     '광고가 많다', '유료 기능이 많다', '여행 정보와 연결되지 않는다', '불만 없음'],
    { help: '여러 개 선택' });
  mc(form, '16. 종이 다이어리·노트를 사용하나요?', ['자주', '가끔', '예전에 사용', '사용 안 함']);
  cb(form, '17. 종이 노트를 고를 때 가장 중요한 기준은?',
    ['디자인', '종이 질감', '크기', '휴대성', '속지 구성', '가격', '브랜드 이야기'],
    { max: 2, other: true, help: '최대 2개' });
  mc(form, '18. 하루에 기록에 쓸 수 있는 시간은?', ['1분 이내', '1~3분', '3~10분', '10분 이상']);

  // ── 4쪽: 컨셉 ──
  page(form, '컨셉 소개',
    "파랑성은 '귓가에 남는 바다 소리'를 기록하는 브랜드예요. 짧은 글은 잔물결, 긴 글은 너울, " +
    '하루에 여러 번 쓰면 물때로 쌓여요. 파도 소리가 귓가에 쌓이듯, 하루를 한 겹씩 남겨요.');
  scale(form, '19. 이 컨셉이 이해되는 정도는?', '전혀 이해되지 않는다', '매우 잘 이해된다');
  scale(form, '20. 이 컨셉에 관심이 가는 정도는?', '전혀 관심이 가지 않는다', '매우 관심이 간다');
  mc(form, '21. 컨셉에서 가장 눈에 띄는 부분은?',
    ['바다 소리를 기록한다는 점', '파도 크기로 기록을 표현하는 점', '한 겹씩 쌓이는 방식', '제주 이야기', '눈에 띄는 부분이 없다']);
  text(form, '22. 컨셉에서 이해가 안 되거나 어색한 부분이 있다면 적어 주세요.', '선택 응답, 없으면 비워 두세요', true);

  // ── 5쪽: 종이 노트 (웹 서비스 소개보다 먼저) ──
  page(form, '제품 소개',
    '잔물결 노트(A6, 짧은 글) / 너울 노트(A5, 긴 글) / 물때 다이어리(A5 슬림, 하루 여러 번)');
  mc(form, '23. 어느 노트에 가장 관심이 가나요?', ['잔물결 노트', '너울 노트', '물때 다이어리', '관심 없음']);
  scale(form, '24. 이런 노트가 판매된다면 구매할 의향이 있나요?', '전혀 없다', '매우 있다');

  // ── 6쪽: 웹 서비스 ──
  page(form, '서비스 소개',
    '파랑성 한 겹은 사진과 글을 입력하면 정해진 틀에 맞춰 기록 페이지가 만들어지는 웹 다이어리예요. ' +
    '제주 바다 15곳과 물때 정보가 함께 표시돼요. 가입 없이 쓰고 기록은 내 브라우저에 저장되며, ' +
    '브라우저 데이터를 지우면 기록이 사라질 수 있어요. 글을 대신 써 주지는 않아요.');
  scale(form, '25. 이 서비스를 써 보고 싶나요?', '전혀 써 보고 싶지 않다', '매우 써 보고 싶다');
  mc(form, '26. 가장 먼저 쓰고 싶은 기능 1개는?',
    ['사진 속 위치 정보로 가까운 바다 자동 선택', '사진 색으로 만드는 나만의 파랑 화면', '그날의 물때 자동 표시',
     '"파랑성의 한 마디" 짧은 문장 표시', '다음에 가 볼 제주 바다 추천', '작년 오늘의 기록 다시 보기',
     '기록을 SNS 공유 카드(4:5)로 만들기', '기록을 파일로 내려받아 보관하기(백업)']);
  mc(form, '27. 어떤 방식을 더 선호하나요?',
    ['가입 없이 바로 쓰지만, 브라우저 데이터를 지우면 기록이 사라질 수 있다',
     '가입(로그인)해야 하지만, 기기를 바꿔도 기록을 볼 수 있다', '상관없다']);
  cb(form, '28. 이 서비스를 쓴다면 주로 언제 쓸 것 같나요?',
    ['제주 여행 중', '여행 직후', '일상에서 제주가 그리울 때', '매일 습관으로', '쓰지 않을 것 같다'],
    { help: '여러 개 선택' });

  // ── 7쪽: 구매 의향 변화와 가격 ──
  page(form, '', '');
  mc(form, '29. 웹에서 먼저 체험할 수 있다면, 종이 노트 구매 의향이 어떻게 달라질 것 같나요?',
    ['크게 낮아진다', '조금 낮아진다', '변화 없다', '조금 높아진다', '크게 높아진다']);
  mc(form, '30. 노트 한 권으로 적당하다고 생각하는 가격은?',
    ['5천 원 미만', '5천~9천 원', '1만~1만 4천 원', '1만 5천~1만 9천 원', '2만 원 이상']);
  mc(form, '31. 가장 사고 싶은 구성은?', ['노트 단품', '노트 + 엽서', '노트 + 도장(波浪聲)', '3종 세트', '사지 않음']);
  cb(form, '32. 구매하게 만드는 요소는?',
    ['제주 느낌', '디자인', '웹 연동 기능', '브랜드 이야기', '가격', '선물하기 좋은 점', '구매하고 싶지 않다'],
    { max: 2, help: '최대 2개' });

  // ── 8쪽: 브랜드 이름·메시지 ──
  page(form, '브랜드 소개',
    '파랑성은 제주 바다를 주제로 준비 중인 문구 브랜드예요. 여기서는 브랜드 이름과 메시지만 보여 드려요. ' +
    '읽고 느낀 그대로 답해 주세요.\n\n' +
    '· 이름: 파랑성\n' +
    '· 메시지: "파도 소리가 귓가에 쌓이듯, 하루를 한 겹씩 남깁니다."');
  text(form, '33. "파랑성"이라는 이름에서 떠오르는 것은?', '짧게', false, true);
  scale(form, '34. 이름이 기억에 남나요?', '전혀 기억에 남지 않는다', '매우 기억에 남는다');
  scale(form, '35. 이름이 제주 바다와 어울린다고 느끼나요?', '전혀 어울리지 않는다', '매우 어울린다');
  // 이름의 뜻은 33~35번에 답한 뒤에 보여줘요.
  form.addSectionHeaderItem().setTitle('이름의 뜻').setHelpText('파랑성(波浪聲): 귓가에 아직까지도 머무르는 물결 소리');
  cb(form, '36. 브랜드 이름과 메시지에서 느껴지는 분위기에 가까운 단어를 골라 주세요.',
    ['차분한', '지루한', '감성적인', '과한', '따뜻한', '차가운', '시원한', '답답한',
     '세련된', '촌스러운', '제주다운', '제주와 상관없어 보이는', '기억에 남는', '평범한'],
    { max: 3, help: '최대 3개' });
  scale(form, '37. 메시지 "파도 소리가 귓가에 쌓이듯, 하루를 한 겹씩 남깁니다."에 공감하는 정도는?',
    '전혀 공감되지 않는다', '매우 공감된다');
  form.addScaleItem().setTitle('38. 이 브랜드를 친구에게 추천할 의향은?')
    .setBounds(0, 10).setLabels('전혀 추천하지 않을 것이다', '적극 추천할 것이다').setRequired(true);
  text(form, '39. 아쉽거나 바꾸고 싶은 점이 있다면 적어 주세요.', '선택 응답, 없으면 비워 두세요', true);

  // ── 9쪽: 응답자 정보 ──
  page(form, '', '');
  mc(form, '40. 성별', ['여성', '남성', '응답하지 않음'], { required: false, help: '선택' });
  mc(form, '41. 거주 지역',
    ['서울·경기·인천', '부산·경남', '대구·경북', '광주·전라', '대전·충청', '강원', '제주', '해외']);
  mc(form, '42. 직업', ['학생', '직장인', '프리랜서', '기타']);
  text(form, '43. 서비스 오픈 시 알림을 받고 싶다면 이메일을 남겨 주세요.',
    '선택 응답, 분석에 쓰지 않고 따로 보관해요');

  // ── 분기: 1번 대상 연령 밖이면 종료, 2번 "없음"이면 3~8번 건너뜀 ──
  var SUBMIT = FormApp.PageNavigationType.SUBMIT, CONT = FormApp.PageNavigationType.CONTINUE;
  q1.setChoices([
    q1.createChoice('만 19세 이하', SUBMIT), q1.createChoice('20~24세', CONT), q1.createChoice('25~29세', CONT),
    q1.createChoice('30~34세', CONT), q1.createChoice('35~39세', CONT), q1.createChoice('40세 이상', SUBMIT)
  ]);
  q2.setChoices([
    q2.createChoice('최근 1년 안에', CONT), q2.createChoice('1~2년 전', CONT),
    q2.createChoice('2년보다 오래전', CONT), q2.createChoice('없음', pRecord)
  ]);

  // ── 응답 시트 + 이메일을 뺀 공개용 시트 ──
  var ss = SpreadsheetApp.create('파랑성 설문 응답');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  var note = '';
  try {
    ss = SpreadsheetApp.openById(ss.getId());
    var resp = ss.getSheets().filter(function (s) { return s.getFormUrl(); })[0];
    if (resp) {
      var pub = ss.insertSheet('공개용(이메일 제외)');
      // 타임스탬프(A) ~ 42번(AQ)만 가져와요. 43번 이메일(AR)은 빠져요.
      pub.getRange('A1').setFormula("={'" + resp.getName() + "'!A:AQ}");
      note = '공개용 시트를 만들었어요: 공개용(이메일 제외)';
    }
  } catch (e) {
    note = '공개용 시트는 자동으로 만들지 못했어요. 안내 문서대로 직접 만들어 주세요.';
  }

  Logger.log('폼 편집 링크: ' + form.getEditUrl());
  Logger.log('응답 링크(배포용): ' + form.getPublishedUrl());
  Logger.log('응답 시트: ' + ss.getUrl());
  Logger.log(note);
  Logger.log('남은 수동 설정: 26·27·32·36번 "옵션 순서 섞기" 켜기, 제품 소개 페이지에 내지 이미지 넣기');
}

/* ───── 도우미 ───── */
function mc(form, title, choices, opt) {
  opt = opt || {};
  var it = form.addMultipleChoiceItem().setTitle(title).setRequired(opt.required !== false);
  if (opt.help) it.setHelpText(opt.help);
  if (choices) it.setChoiceValues(choices);
  return it;
}
function cb(form, title, choices, opt) {
  opt = opt || {};
  var it = form.addCheckboxItem().setTitle(title).setChoiceValues(choices)
    .setRequired(opt.required !== false);
  if (opt.help) it.setHelpText(opt.help);
  if (opt.other) it.showOtherOption(true);
  if (opt.max) it.setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(opt.max).build());
  return it;
}
function scale(form, title, lo, hi) {
  return form.addScaleItem().setTitle(title).setBounds(1, 5).setLabels(lo, hi).setRequired(true);
}
function text(form, title, help, long, required) {
  var it = long ? form.addParagraphTextItem() : form.addTextItem();
  it.setTitle(title).setRequired(!!required);
  if (help) it.setHelpText(help);
  return it;
}
function page(form, title, help) {
  var p = form.addPageBreakItem().setTitle(title || ' ');
  if (help) p.setHelpText(help);
  return p;
}
