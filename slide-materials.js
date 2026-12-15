/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 이론 수업 슬라이드 31장에서 자료 열기 (2026-12-15)

   ▸ 선생님이 띄우는 장(deck.js)마다 공용 뷰어의 「이 장의 활동지」가 생긴다.
     그 활동지는 같은 장의 그림 · 요점 · 「같이 복습하자」 발문을 그대로 쓰는 학생 PC 화면이고,
     같은 화면에서 A4 로 인쇄한다(links/board-pro.js).
   ▸ 여기서는 장마다 고정 주소(materialId = drone-book-번호)와 관련 자료(materials)만 붙인다.
     주차 유인물은 교실 모형 D-2 · 짐벌 G-1 · 연습 기체 D-3 같은 다른 사례이므로 이름 앞에 「응용」을 붙인다.
   ▸ 주소
       index.html?bp-slide=drone-book-6   → 선생님 · 6장(드론에 걸리는 네 가지 힘)을 바로 연다
       index.html?bp-sheet=drone-book-6   → 학생 · 6장의 PC 활동지를 바로 연다(같은 화면에서 A4 인쇄)
       index.html?bp-order=1              → 31장 한 화면 목차
   ▸ 단원 1~6 은 학교 학습지 01~06차시와 같은 순서다.
   ▸ 17주 편성 예시가 출발하는 장
       1주 12장 · 2주 13장 · 3주 15장 · 4주 15장 · 5주 14장 · 6주 14장 · 7주 13장 · 8주 15장
       9주 8장 · 10주 8장 · 11주 7장 · 12주 7장 · 13주 9장 · 14주 19장 · 15주 7장 · 16주 8장 · 17주 31장
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  /* 예전에 공유한 자동 식별자(s-…) 주소는 원래 방식으로 찾게 장 주소를 덮어쓰지 않는다 */
  var q0 = new URLSearchParams(location.search);
  var legacyLink = /^s-/.test(q0.get('bp-slide') || q0.get('bp-sheet') || '');

  var H = 'handout/';
  var WEEK = ['', '기체 사진에서 부품 자리 짚기', '입력·처리·출력으로 부품 기능 나누기', '두 제어기 모형의 단자 표시 비교하기',
    '신호 흐름을 그린 부품 기능도 인계하기', '같은 입력으로 비교할 조건 정하기', '먼저 예상하고 모형 A 읽기', '같은 입력에서 두 모형의 표시 비교하기',
    '신호 누락에서 본 것과 확인할 것 나누기', '짐벌의 두 회전축 찾기', '손으로 돌리는 짐벌 초안과 닿는 곳 찾기', '본체 각도와 카메라 각도로 보정 읽기',
    '범위와 남는 기울기로 동작 설명하기', '시험 전에 역할과 하지 않을 일 정하기', '장면에서 값을 읽고 출처와 시점 붙이기', '예상과 관찰을 같은 시각끼리 맞대기',
    '다른 기록을 원본 장면으로 확인하기', '바꿀 것 하나로 제작 실습 보고서 쓰기'];
  var R = {
    t1: ['보충 설명 · 1차시 드론 개요(배우기와 학습지)', '01-drone-overview.html'],
    t2: ['보충 설명 · 2차시 비행 원리(직접 조종하며 익히기)', '02-flight-principle.html'],
    t3: ['보충 설명 · 3차시 드론의 기본 구조(배우기와 학습지)', '03-drone-structure.html'],
    t4: ['보충 설명 · 4차시 항공안전법(배우기와 학습지)', '04-drone-law.html'],
    t5: ['보충 설명 · 5차시 배터리·센서·검사(배우기와 학습지)', '05-battery-sensor-check.html'],
    t6: ['보충 설명 · 6차시 신고번호와 공역(배우기와 학습지)', '06-registration-airspace.html'],
    px: ['응용 실습 · 픽스호크 드론 만들기 게임', 'build-sim-pixhawk.html'],
    ar: ['응용 실습 · 아두이노 나노 드론 만들기 게임', 'build-sim-arduino.html'],
    ms: ['응용 실습 · 임무장치(에어 드롭·2축 짐벌) 만들기', 'build-mission-device.html'],
    rp: ['제작 실습 보고서 쓰기', 'report.html'],
    m1: ['보충지 1 · 부품 기능과 신호 순서(쉬운 단계와 심화)', H + 'm1-plus.html'],
    m2: ['보충지 2 · 두 모형의 표시 비교(쉬운 단계와 심화)', H + 'm2-plus.html'],
    m3: ['보충지 3 · 짐벌 축과 범위(쉬운 단계와 심화)', H + 'm3-plus.html'],
    m4: ['보충지 4 · 시험 기록과 대조(쉬운 단계와 심화)', H + 'm4-plus.html'],
    pm: ['응용 · 기체 부품 기능도 화면(설명 4장과 파일 과제)', 'parts-map.html#slides'],
    ct: ['응용 · 두 제어기 모형 화면에서 같은 입력 재생하기', 'controller-trace.html#activity'],
    gm: ['응용 · 짐벌 모형을 기울여 보기', 'gimbal-motion.html#move'],
    fe: ['응용 · 시연 장면 읽기 화면(설명 6장과 파일 과제)', 'flight-evidence.html#slides']
  };

  /* 장 번호(1부터) : [장 제목, 관련 자료 키 …] — 장 제목은 deck.js 와 대조해 둔다. 숫자는 주차 유인물 번호 */
  var ROWS = {
    1: ['드론이라는 말은 어디서 왔나', 't1'],
    2: ['UAV · UAS · RPAS — 무엇이 다른가', 't1'],
    3: ['고정익과 회전익 — 무엇을 얻고 무엇을 잃나', 't1'],
    4: ['틸트로터와 하이브리드 — 둘을 합치는 두 가지 길', 't1'],
    5: ['역사에 남은 기체 넷', 't1'],
    6: ['드론에 걸리는 네 가지 힘', 't2'],
    7: ['호버링 — 양력과 중력이 같아지는 지점', 't2 11 12 15 gm m3'],
    8: ['조종기 네 용어 — 어느 스틱, 어느 방향', 't2 9 10 16 ms m3'],
    9: ['시동을 걸 때 스로틀은 맨 아래로', 't2 13 px'],
    10: ['조종은 로터 속도로 한다', 't2 px'],
    11: ['토크 상쇄 — 옆끼리는 반대로 돌린다', 't2 px ar'],
    12: ['다섯 부품이 하는 일', 't3 1 pm m1'],
    13: ['FC — 명령과 센서를 함께 읽는 두뇌', 't3 2 7 pm m1'],
    14: ['센서 다섯 — 무엇을 재는가', 't5 5 6 ct m2'],
    15: ['조종기와 수신기 — 신호가 가는 길', 't3 3 4 8 m1 ar'],
    16: ['GPS·나침반은 왜 위로 올릴까', 't5 px'],
    17: ['드론은 법에서 무엇으로 불리나', 't4 t6'],
    18: ['조종자 증명 1~4종', 't4'],
    19: ['조종자 준수사항', 't4 14'],
    20: ['드론에는 우선권이 없다', 't4'],
    21: ['카메라를 달면 따라오는 책임', 't4 ms'],
    22: ['리포 배터리 — 숫자 넷', 't5 px'],
    23: ['배터리를 다루는 규칙', 't5 13'],
    24: ['안전성인증검사 — 네 가지', 't5'],
    25: ['승인과 처벌 — 숫자로 외운다', 't5 t4'],
    26: ['신고번호가 담고 있는 것', 't6'],
    27: ['첫 자리 — 무게 등급', 't6 t4'],
    28: ['하늘은 넷으로 나뉜다', 't6'],
    29: ['A에서 G까지 — 느슨해지는 순서', 't6'],
    30: ['날리기 전에 확인하는 순서', 't6 13'],
    31: ['오늘 정리', '17 px ar ms fe rp m4']
  };

  function expand(key) {
    var w = Number(key);
    if (!w) return [{ label: R[key][0], url: R[key][1] }];
    var nn = (w < 10 ? '0' : '') + w;      /* 주차 유인물 바로 뒤에 같은 주의 시범 · 짝 PC 실습을 둔다 */
    return [{ label: '응용 · ' + WEEK[w] + ' (' + w + '주 유인물)', url: H + 'w' + nn + '.html' },
            { label: '응용 · ' + w + '주 시범과 짝 PC 실습', url: H + 'class-w' + nn + '.html#practice' }];
  }

  L.forEach(function (s, i) {
    var row = ROWS[i + 1];
    if (!row || row[0] !== s.t) {           /* 원고의 장이 바뀌면 엉뚱한 자료를 붙이지 않는다 */
      if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + s.t);
      return;
    }
    if (!legacyLink) s.materialId = 'drone-book-' + (i + 1);
    var items = [];
    row[1].split(' ').forEach(function (k) { items = items.concat(expand(k)); });
    s.materials = items;
  });

  /* 장 주소로 들어오면 그 화면을 바로 연다(openBoard 는 index.html 본문에 있다). */
  var q = new URLSearchParams(location.search);
  function boot() {
    if ((q.has('bp-slide') || q.has('bp-sheet') || q.get('bp-order') === '1') && q.get('board') !== '1' &&
        typeof W.openBoard === 'function' && W.BoardPro) W.openBoard();
  }
  if (document.readyState === 'complete') boot(); else W.addEventListener('load', boot);
})(window);
