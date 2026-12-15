/* ══════════════════════════════════════════════════════════════
   드론 제작 마스터 — 수업 슬라이드 원고

   화면은 links 의 공용 board-pro.js 가 그린다. 이 파일은 원고만 담는다.
   저장소 안에 뷰어 사본을 두지 않는다 — 고칠 일이 생기면 links 하나만 고친다.

   ▸ 왜 파일 이름이 lesson.js 가 아닌가
     이 저장소의 `lesson.js` 는 **이미 다른 것**이다 — 이론 6차시를 굴리는
     학습 엔진(Lesson.start)으로, 여섯 개 HTML 이 모두 그것을 부른다.
     같은 이름을 쓸 수 없어 `deck.js` 로 두었다. `slides.js` 도 피했다 —
     그 이름은 「뷰어 사본이 남아 있는가」를 세는 점검에 걸린다.

   ▸ 근거 자료 (실제로 열어서 확인한 것만 옮겼다)
     이 저장소의 이론 6차시 HTML 안에 있는 배우기 카드 데이터 그대로다.
     그 카드들은 차시별 학습지와 교과서(드론 제작)에서 온 것이라고
     README 에 적혀 있다. 새로 지어낸 수치·규정은 하나도 없다.
       · 01-drone-overview.html      → 용어(UAV·UAS·RPAS) · 종류 4 · 역사 기체
       · 02-flight-principle.html    → 네 가지 힘 · 조종 4용어 · 토크 상쇄 · 호버링
       · 03-drone-structure.html     → PARTS 5 · SENSORS 5 · 조종기/수신기
       · 04-drone-law.html           → 초경량비행장치 · 증명 1~4종 · 준수사항
       · 05-battery-sensor-check.html→ 리포 전압 · 안전성인증검사 4종 · 처벌
       · 06-registration-airspace.html→ 신고번호 구조 · 공역 A~G · 통제/주의

   ▸ 그림
     드론 그림은 도구가 이미 가진 `drone-anim.js` 를 그대로 부른다
     (DroneAnim.mount → part). 부품 이름도 그 파일의 것이다.
     나머지(힘 도해 · 조종 스틱 · 무게 등급표 · 공역표)는 표와 도해라
     이 파일에서 SVG 로 새로 그렸다.

   ▸ 이론 6차시 화면과 게임은 그대로 둔다. 슬라이드는 별도의 한 벌이다.
   ══════════════════════════════════════════════════════════════ */
(function () {
'use strict';

var st = document.createElement('style');
st.textContent =
  /* 흰 바탕(12-15) — 그림은 처음부터 크게 보인다. figs.js 를 못 불러올 때의 옛 어두운 그림은 제 안에 바탕을 깐다(svg()). */
  '#bp .bp-fig,#bp-sheet .bp-fig{background:#fff;border-color:#e8ebf2}' +
  '#bp .bp-fig .lfig{flex:1 1 100%;width:100%;min-width:0;display:flex;gap:2vw;' +
  '  align-items:center;justify-content:center;flex-wrap:wrap}' +
  '#bp .bp-fig .lfig>div{flex:1 1 0;min-width:0;text-align:center}' +

  /* ── 그림 높이 ───────────────────────────────────────────────
     공용 뷰어(board-pro.js)의 그림 상한 — 보통 38vh · compact 32vh · tight 24vh · tighter 16vh.
     이 도구는 그림 아래에 설명(.lcap)을 한 줄 붙이므로 그만큼만 뺀다.
     뷰어의 compact 규칙이 나중에 붙어 같은 무게면 이기므로 **#bp 를 앞에 덧붙여** 이긴다. */
  '#bp .bp-fig svg,#bp .bp-fig img{max-height:calc(37vh - 40px)}' +
  '#bp .bp-fig svg{width:100%;height:auto}' +
  '#bp #bp-in.compact .bp-fig svg,#bp #bp-in.compact .bp-fig img{max-height:calc(33vh - 48px)}' +
  '#bp #bp-in.tight .bp-fig svg,#bp #bp-in.tight .bp-fig img{max-height:calc(25vh - 42px)}' +
  '#bp #bp-in.tighter .bp-fig svg,#bp #bp-in.tighter .bp-fig img{max-height:calc(17vh - 34px)}' +
  '#bp #bp-in.compact .bp-fig .lcap,#bp #bp-in.tight .bp-fig .lcap{font-size:12px;margin-top:1px}' +
  /* 조종 여덟 가지(학습지 그림 8장) — 네 장씩 두 줄이 그림칸 안에 다 들어오게 줄마다 절반 높이만 쓴다 */
  '#bp .bp-fig .lfig.g8 img{max-height:calc(17.5vh - 38px)}' +
  '#bp #bp-in.compact .bp-fig .lfig.g8 img{max-height:calc(16vh - 38px)}' +
  '#bp #bp-in.tight .bp-fig .lfig.g8 img{max-height:calc(12.5vh - 32px)}' +
  '#bp #bp-in.tighter .bp-fig .lfig.g8 img{max-height:calc(8.5vh - 24px)}' +
  '#bp .bp-fig .lfig.g8 .lcap{font-size:clamp(10.5px,.95vw,15px);margin-top:0}' +
  '#bp-zin .bp-fig .lfig svg,#bp-zin .bp-fig .lfig img{max-height:none!important}' +
  /* 요점이 다섯 줄 이상인 장 — 그림을 조금 줄여 글자가 작아지지 않게 한다(index.html 의 fig 가 p5 를 붙인다) */
  '#bp #bp-in:not(.compact) .bp-fig .lfig.p5:not(.g8) svg,#bp #bp-in:not(.compact) .bp-fig .lfig.p5:not(.g8) img{max-height:calc(30vh - 42px)}' +
  '#bp #bp-in:not(.compact) .bp-fig .lfig.p5 .dz{max-width:calc((30vh - 42px) * 1.1)}' +
  '#bp .bp-fig .dz{max-width:calc((37vh - 40px) * 1.1)}' +
  '#bp #bp-in.compact .bp-fig .dz{max-width:calc((33vh - 48px) * 1.1)}' +
  '#bp #bp-in.tight .bp-fig .dz{max-width:calc((25vh - 42px) * 1.1)}' +

  '@media(max-width:640px){' +
  '  #bp .bp-fig svg,#bp .bp-fig img{max-height:calc(26vh - 30px)}' +
  '  #bp #bp-in.compact .bp-fig svg,#bp #bp-in.compact .bp-fig img{max-height:calc(21vh - 34px)}' +
  '  #bp .bp-fig .lfig{gap:6px}}' +

  '#bp .bp-fig .dz .cap{display:none}' +
  '#bp .bp-fig .lcap{color:#3d4a63;font-weight:700;margin-top:3px;' +
  '  font-size:clamp(11px,1vw,17px)}';
document.head.appendChild(st);

var C = { ink:'#e8edf6', dim:'#93a2ba', line:'#3c4d68',
          blue:'#4b8ef7', red:'#ef5b52', green:'#3fbf7f', gold:'#e0b246', pu:'#a97bf0' };

function svg(w, h, body) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' +
         'font-family="sans-serif">' +
         '<defs><marker id="dkar" markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto">' +
         '<path d="M0,0 L8,3 L0,6 z" fill="' + C.ink + '"/></marker></defs><rect width="' + w + '" height="' + h + '" rx="10" fill="#0e1524"/>' + body + '</svg>';
}
function tx(x, y, s, o) {
  o = o || {};
  return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '" fill="' +
         (o.c || C.ink) + '" text-anchor="' + (o.a || 'start') + '"' +
         (o.b ? ' font-weight="700"' : '') + '>' + s + '</text>';
}
function box(x, y, w, h, fill, stroke) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
         '" rx="8" fill="' + (fill || '#16203247') + '" stroke="' + (stroke || C.line) +
         '" stroke-width="1.6"/>';
}
function arrow(x1, y1, x2, y2, col) {
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
         '" stroke="' + (col || C.ink) + '" stroke-width="2.4" marker-end="url(#dkar)"/>';
}
function one(html, cap) {
  return '<div class="lfig"><div>' + html +
         (cap ? '<div class="lcap">' + cap + '</div>' : '') + '</div></div>';
}

/* 교재 사진 한 장 */
function pic(f) { return '<img src="images/' + f + '" alt="">'; }

/* 사진 한 장 — 설명은 좁아져도 남기려고 pcap 을 함께 준다 */
function onePic(f, cap) {
  return '<div class="lfig"><div>' + pic(f) +
         '<div class="lcap pcap">' + cap + '</div></div></div>';
}

/* 이미 만든 그림(one 으로 감싼 것) 옆에 사진 한 장을 더 세운다 */
function withPic(html, file, cap) {
  return html.replace(/<\/div>$/, '<div>' + pic(file) +
                      '<div class="lcap pcap">' + cap + '</div></div></div>');
}

/* 나란히 두 장 — .lfig 가 flex 라 반씩 나눠 갖는다 */
function two(a, capA, b, capB) {
  return '<div class="lfig">' +
         '<div>' + a + '<div class="lcap pcap">' + capA + '</div></div>' +
         '<div>' + b + '<div class="lcap pcap">' + capB + '</div></div></div>';
}

/* 조종 여덟 가지 — 학습지 그림 8장을 4장씩 두 줄로 */
function grid8() {
  var G = [['fly-up.png','① 상승 — 넷 모두 고속'],   ['fly-down.png','② 하강 — 넷 모두 저속'],
           ['fly-forward.png','③ 전진 — 앞 저속'],    ['fly-back.png','④ 후진 — 앞 고속'],
           ['fly-right.png','⑤ 우측 — 왼쪽 고속'],    ['fly-left.png','⑥ 좌측 — 오른쪽 고속'],
           ['fly-yaw1.png','⑦ 제자리 회전(요)'],      ['fly-yaw2.png','⑧ 반대로 회전(요)']];
  return '<div class="lfig g8" style="gap:2px .6vw">' + G.map(function (g) {
    return '<div style="flex:1 1 22%;min-width:15%">' + pic(g[0]) +
           '<div class="lcap pcap">' + g[1] + '</div></div>';
  }).join('') + '</div>';
}

/* ── 도구의 드론 그림을 그대로 부른다 ──
   figHtml() 은 innerHTML 로 꽂히므로, 다음 프레임이면 상자가 화면에 있다.
   그때 mount 해야 크기를 재서 제대로 그려진다. */
var seq = 0;
function drone(parts, spin) {
  var id = 'dkz' + (++seq);
  /* 자리(<div>)를 글자로 돌려주고, 화면에 실제로 붙은 뒤에 드론을 그린다.
     한 프레임 뒤에 찾으면 아직 없다 — 뷰어가 글자를 넣는 때가 그보다 늦다.
     (이것 때문에 드론 그림 자리가 빈 상자로 나왔다.) 붙을 때까지 프레임마다 다시 찾는다. */
  (function look(n) {
    var el = document.getElementById(id);
    if (!el || !window.DroneAnim) {
      // 다시 볼 약속을 둘로 건다 — 화면이 숨겨져 있으면 requestAnimationFrame 이
      // 아예 불리지 않는다(다른 창에 가려 두고 열어 둔 교실 화면이 그렇다).
      if (n < 90) {
        requestAnimationFrame(function () { look(n + 1); });
        setTimeout(function () { look(n + 1); }, 60);
      }
      return;
    }
    if (el.childElementCount) return;      // 이미 그렸다
    try {
      var D = DroneAnim.mount(el, { layout:'pixhawk', caption:'' });
      parts.forEach(function (p) { D.part(p, true); });
      if (spin) D.spin(spin);
    } catch (e) {}
  })(0);
  return '<div id="' + id + '"></div>';
}

/* ══════════ 그림 ══════════ */
var FIG = {

  /* 네 가지 힘 */
  forces: function () {
    return one(svg(420, 250,
      box(150, 100, 120, 46, '#1b2740', C.blue) +
      tx(210, 128, '드론', { a:'middle', b:1, size:16, c:C.blue }) +
      arrow(210, 96, 210, 30, C.green) +
      tx(210, 22, '양력 (Lift)', { a:'middle', b:1, size:14, c:C.green }) +
      arrow(210, 150, 210, 216, C.red) +
      tx(210, 238, '중력 (Gravity)', { a:'middle', b:1, size:14, c:C.red }) +
      arrow(276, 123, 400, 123, C.gold) +
      tx(398, 108, '추력', { a:'end', b:1, size:14, c:C.gold }) +
      arrow(144, 123, 20, 123, C.pu) +
      tx(22, 108, '항력', { b:1, size:14, c:C.pu })),
      '위아래로 양력과 중력, 앞뒤로 추력과 항력');
  },

  /* 양력 = 중력 (호버링) */
  hover: function () {
    return one(svg(420, 200,
      tx(210, 30, '호버링 — 제자리에 가만히', { a:'middle', b:1, size:16, c:C.green }) +
      box(120, 70, 180, 56, '#1b2740', C.green) +
      tx(210, 105, '양력  =  중력', { a:'middle', b:1, size:20 }) +
      tx(210, 152, '제자리 정지, 수평 방향의 합력도 0', { a:'middle', size:13, c:C.dim }) +
      tx(210, 180, '바람이 불면 FC 가 센서를 읽어 계속 보정한다', { a:'middle', size:13, c:C.dim })),
      '제자리 정지와 수직력의 평형');
  },

  /* 조종기 두 스틱 */
  sticks: function () {
    var pad = function (x, lab, up, dn, lf, rt, col) {
      return box(x, 40, 150, 150, '#16203a', col) +
        '<circle cx="' + (x + 75) + '" cy="115" r="9" fill="' + col + '"/>' +
        tx(x + 75, 30, lab, { a:'middle', b:1, size:14, c:col }) +
        tx(x + 75, 66, up, { a:'middle', size:12 }) +
        tx(x + 75, 178, dn, { a:'middle', size:12 }) +
        tx(x + 8, 119, lf, { size:12 }) +
        tx(x + 142, 119, rt, { a:'end', size:12 });
    };
    return one(svg(440, 230,
      pad(20, '왼쪽 스틱', '스로틀 ▲ 상승', '스로틀 ▼ 하강', '러더 ◀', '러더 ▶', C.blue) +
      pad(250, '오른쪽 스틱', '엘리베이터 ▲ 전진', '엘리베이터 ▼ 후진', '에일러론 ◀', '에일러론 ▶', C.gold) +
      tx(220, 220, '왼쪽 = 높이와 방향 · 오른쪽 = 앞뒤와 좌우',
         { a:'middle', b:1, size:13, c:C.dim })),
      '조종기 스틱 네 가지 — 이름과 자리');
  },

  /* 토크 상쇄 */
  torque: function () {
    var rotor = function (cx, cy, dir, col) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="34" fill="none" stroke="' + col +
             '" stroke-width="2.6"/>' + tx(cx, cy + 6, dir, { a:'middle', b:1, size:18, c:col });
    };
    return one(svg(360, 300,
      '<line x1="90" y1="80" x2="270" y2="220" stroke="' + C.line + '" stroke-width="8"/>' +
      '<line x1="270" y1="80" x2="90" y2="220" stroke="' + C.line + '" stroke-width="8"/>' +
      rotor(90, 80, '↻', C.blue) + rotor(270, 220, '↻', C.blue) +
      rotor(270, 80, '↺', C.red) + rotor(90, 220, '↺', C.red) +
      tx(180, 268, '대각선끼리 같은 방향 · 옆끼리 반대 방향',
         { a:'middle', b:1, size:14 }) +
      tx(180, 292, '돌리려는 힘이 서로 상쇄된다', { a:'middle', size:13, c:C.dim })),
      '프로펠러가 도는 방향');
  },

  /* 조종자 증명 무게 등급 */
  weight: function () {
    var row = function (y, k, w, extra, col) {
      return box(20, y, 90, 38, '#16203a', col) +
        tx(65, y + 25, k, { a:'middle', b:1, size:15, c:col }) +
        tx(126, y + 25, w, { size:14 }) +
        tx(468, y + 25, extra, { a:'end', size:13, c:C.dim });
    };
    return one(svg(490, 250,
      tx(245, 22, '최대이륙중량으로 나눈다 — 250g · 2kg · 7kg · 25kg',
         { a:'middle', b:1, size:14, c:C.dim }) +
      row(36, '1종', '25kg 초과', '비행경력 20시간', C.red) +
      row(84, '2종', '7kg 초과 ~ 25kg 이하', '10시간', C.gold) +
      row(132, '3종', '2kg 초과 ~ 7kg 이하', '6시간', C.green) +
      row(180, '4종', '250g 초과 ~ 2kg 이하', '온라인 교육 이수', C.blue) +
      tx(245, 240, '250g 이하는 조종자 증명이 필요 없다',
         { a:'middle', b:1, size:13, c:C.dim })),
      '조종자 증명 1~4종');
  },

  /* 준수사항 */
  rules: function () {
    var card = function (x, y, ico, t, s, col) {
      return box(x, y, 150, 74, '#16203a', col) +
        tx(x + 75, y + 26, ico + ' ' + t, { a:'middle', b:1, size:14, c:col }) +
        tx(x + 75, y + 52, s, { a:'middle', size:12, c:C.dim });
    };
    return one(svg(490, 230,
      card(15, 18, '📏', '150m 미만', '넘기면 비행 승인', C.blue) +
      card(172, 18, '🌙', '야간 금지', '특별비행승인 필요', C.pu) +
      card(329, 18, '👁', '육안 범위', '눈에 보이는 곳까지', C.green) +
      card(15, 106, '🚫', '낙하물 금지', '사람 위 위험 비행도', C.red) +
      card(172, 106, '🍺', '음주 금지', '혈중 0.02% 이상', C.red) +
      card(329, 106, '🛫', '진로 양보', '드론에 우선권 없음', C.gold) +
      tx(245, 216, '초경량비행장치는 사람이 탄 비행체에 항상 길을 내준다',
         { a:'middle', b:1, size:13, c:C.dim })),
      '조종자 준수사항');
  },

  /* 리포 전압 */
  lipo: function () {
    var cell = function (x, lab, v, col) {
      return box(x, 46, 104, 62, '#16203a', col) +
        tx(x + 52, 70, lab, { a:'middle', size:12, c:C.dim }) +
        tx(x + 52, 96, v, { a:'middle', b:1, size:19, c:col });
    };
    return one(svg(470, 220,
      tx(235, 28, '리튬 폴리머(Li-Po) 1셀 기준', { a:'middle', b:1, size:15 }) +
      cell(18, '최소', '3.0V', C.red) +
      cell(140, '정격', '3.7V', C.ink) +
      cell(262, 'Fail Safe', '3.5V', C.gold) +
      cell(384, '만충', '4.2V', C.green) +
      tx(235, 148, '3셀(3S) = 3.7 × 3 = 11.1V', { a:'middle', b:1, size:16, c:C.blue }) +
      tx(235, 178, '경고값 예시 3.5V × 셀 수 (3셀 → 10.5V)',
         { a:'middle', size:13, c:C.dim }) +
      tx(235, 206, '3.0V 아래로 방전하면 배터리가 망가진다',
         { a:'middle', b:1, size:13, c:C.red })),
      '셀 하나의 전압 — 숫자를 그대로 외운다');
  },

  /* 안전성인증검사 4종 */
  check: function () {
    var c4 = function (x, y, t, s, col) {
      return box(x, y, 220, 56, '#16203a', col) +
        tx(x + 14, y + 24, t, { b:1, size:15, c:col }) +
        tx(x + 14, y + 45, s, { size:12, c:C.dim });
    };
    return one(svg(480, 220,
      c4(12, 16, '초도검사', '최초로 인증을 받으려 할 때', C.blue) +
      c4(248, 16, '정기검사', '유효기간이 끝나 다시 받을 때', C.green) +
      c4(12, 84, '수시검사', '안전에 영향이 큰 대개조', C.gold) +
      c4(248, 84, '재검사', '불합격 사항을 정비한 뒤', C.red) +
      tx(240, 172, '대상 — 무인동력비행장치 최대이륙중량 25kg 초과',
         { a:'middle', b:1, size:14 }) +
      tx(240, 200, '인증서의 유효기간 확인',
         { a:'middle', size:13, c:C.dim })),
      '검사의 종류 네 가지');
  },

  /* 신고번호 구조 */
  regno: function () {
    var seg = function (x, ch, t, s, col) {
      return box(x, 40, 100, 76, '#16203a', col) +
        tx(x + 50, 74, ch, { a:'middle', b:1, size:26, c:col }) +
        tx(x + 50, 100, t, { a:'middle', b:1, size:12 }) +
        tx(x + 50, 136, s, { a:'middle', size:12, c:C.dim });
    };
    return one(svg(470, 210,
      tx(235, 26, '3 - N - M - 0001', { a:'middle', b:1, size:20, c:C.blue }) +
      seg(20, '3', '무게 등급', '3종 무게', C.gold) +
      seg(140, 'N', '사업 여부', 'N 비사업 · C 사업', C.green) +
      seg(260, 'M', '기체 종류', 'M 멀티콥터', C.pu) +
      seg(380, '0001', '일련번호', '', C.dim) +
      tx(235, 172, 'M 멀티콥터 · H 헬리콥터 · P 동력패러글라이더 · S 비행선',
         { a:'middle', b:1, size:13 }) +
      tx(235, 198, '신고하면 번호를 받고 기체에 표시해야 한다',
         { a:'middle', size:12, c:C.dim })),
      '신고번호가 담고 있는 것');
  },

  /* 공역 4가지 */
  airspace: function () {
    var kind = function (x, y, t, s, col) {
      return box(x, y, 225, 58, '#16203a', col) +
        tx(x + 14, y + 25, t, { b:1, size:15, c:col }) +
        tx(x + 14, y + 46, s, { size:12, c:C.dim });
    };
    return one(svg(490, 200,
      kind(12, 14, '관제공역', 'A · B · C · D · E — 관제를 한다', C.blue) +
      kind(253, 14, '비관제공역', 'F · G — 정보만 준다', C.green) +
      kind(12, 84, '통제공역', '비행금지·비행제한 — 금지구역은 승인', C.red) +
      kind(253, 84, '주의공역', '훈련·군작전·위험·경계 구역', C.gold) +
      tx(245, 178, '어디를 나는지에 따라 승인이 필요한지가 달라진다',
         { a:'middle', b:1, size:13, c:C.dim })),
      '하늘을 넷으로 나눈다');
  },

  /* A~G 등급 */
  grade: function () {
    var r = function (y, g, s, col) {
      return tx(30, y, g, { b:1, size:15, c:col }) + tx(96, y, s, { size:13 });
    };
    return one(svg(490, 235,
      tx(245, 22, '관제공역 — A 에서 E 로 갈수록 느슨해진다',
         { a:'middle', b:1, size:14, c:C.blue }) +
      r(52, 'A', '모든 항공기가 계기비행(IFR) — 가장 엄격', C.blue) +
      r(78, 'B', '모든 항공기에 분리를 포함한 관제업무', C.blue) +
      r(104, 'C', '모두 관제 · 시계비행끼리는 교통정보만', C.blue) +
      r(130, 'D', '모두 관제 · 계기↔시계, 시계끼리는 교통정보', C.blue) +
      r(156, 'E', '계기비행에만 관제 · 시계비행에는 교통정보', C.blue) +
      '<line x1="24" y1="172" x2="466" y2="172" stroke="' + C.line + '" stroke-width="1.4"/>' +
      tx(245, 194, '비관제공역 — 관제를 하지 않는다', { a:'middle', b:1, size:14, c:C.green }) +
      r(220, 'F', '계기 = 비행정보 + 조언 · 시계 = 비행정보', C.green) +
      r(220, 'G', '', C.green)),
      'A~G 일곱 등급');
  },

  /* 드론 그림 — 도구의 drone-anim.js 를 그대로 부른다 */
  dFrame:  function () { return one(drone(['frame']), '프레임 — 모든 부품이 여기 붙는다'); },
  dFull:   function () { return one(drone(['frame','m','p','fc','batt','wire','skid'], 1), '부품이 모두 붙은 모습'); },
  dSensor: function () { return one(drone(['frame','m','p','fc','gps','batt','wire','skid'], 1), 'GPS·나침반은 간섭을 피해 위로 올린다'); },
  dFly:    function () { return one(drone(['frame','m','p','fc','gps','batt','wire','skid','rx','tele'], 2), '조종기 신호는 수신기를 거쳐 FC 로 간다'); },

  /* ── 교재·학습지에서 뽑은 사진 ──────────────────────────────
     설명은 옛 수업모드(class-mode.js)가 달고 있던 것을 그대로 옮겼다.
     교재 쪽수가 적힌 것은 그 세션이 교재에서 확인해 적어 둔 것이다.
     사진은 뷰어가 높이를 막는다(.bp-fig img{max-height:38vh}). */
  pMulti: function () { return onePic('multicopter-types.png', '멀티콥터 종류 — 로터 3·4·6·8개 (트라이 · 쿼드 · 헥사 · 옥토)'); },
  pFc:    function () { return two(pic('fc-kk.jpg'), '비행제어장치(FC) 예 — KK보드',
                                  pic('esc.jpg'),   '변속기(ESC)의 배선 — 배터리 · 모터 · 수신기로 이어진다'); },
  pB6:    function () { return onePic('battery6s.jpg', '6cell 22.2V 22000mAh — 셀 수가 늘면 전압이 올라간다'); },
  pRegno: function () { return withPic(FIG.regno(), 'regnum.png', '사진은 접두 문자를 포함한 예시 · 실제 번호는 신고증명서로 확인'); },
  pShow:  function () { return onePic('droneshow.jpg', '군용으로 시작했지만 지금은 라이트쇼(군집 비행)에도 쓴다'); },
  pMap:   function () { return onePic('nofly-map.png', '빨간 <b>P</b> 는 비행금지구역, 초록 원은 관제권(공항 주변)이다 (교재 34쪽)'); },
  pTxRx:  function () { return two(pic('tx.jpg'), '송신기 — 조종기', pic('rx.jpg'), '수신기 — 기체에 달린다'); },
  pTorque:function () { return withPic(FIG.torque(), 'props-cw-ccw.png', '1·3번 CW · 2·4번 CCW (교재 109쪽)'); },
  pCert:  function () { return withPic(FIG.weight(), 'cert-table.png', '1~4종 응시 기준 (교재 34쪽 · 현행 시간은 왼쪽 그림과 교통안전공단 안내)'); },
  pLipo:  function () { return withPic(FIG.lipo(),   'battery.jpg',    '리튬 폴리머 — 10000mAh · 10C · 11.1V(3S) 표기'); },
  pFrame: function () { return withPic(FIG.dFull(),  'frame.jpg',      '드론 프레임 — 250mm급과 450mm급'); },
  pSticks:function () { return grid8(); }
};

/* ── 배우기와 같은 그림(figs.js) ─────────────────────────────
   그림25(2026-09-30): 위 어두운 그림 10개와 같은 주제를 figs.js 에 흰 종이 규격으로 다시 그렸다.
   슬라이드도 그 그림을 쓴다 — 배우기와 **같은 그림**. figs.js 를 못 불러오면 위 옛 그림으로 돌아간다.
   설명할 때 그림의 이름표가 처음부터 다 보여야 한다(12-15). 퀴즈는 단원 끝 「형성평가」 묶음에서 따로 연다. */
function shared(key, cap, show) {
  var G = window.FIG;
  if (!G || !G.has || !G.has(key)) return '';
  return one(G.svgOf(key, {}), cap);
}
var SAME = {
  forces:   ['forces4',     '드론에 걸리는 네 가지 힘'],
  hover:    ['liftStates',  '상승 · 호버링 · 하강 — 화살표 길이를 비교'],
  sticks:   ['sticks',      '조종기 두 스틱 — 이름과 자리'],
  rules:    ['rules6',      '조종자 준수사항 여섯 가지'],
  torque:   ['torque',      '프로펠러가 도는 방향'],
  weight:   ['weightScale', '무게 경계 — 250g · 2kg · 7kg · 25kg'],
  lipo:     ['lipoScale',   '셀 하나의 전압 — 숫자를 그대로 외운다'],
  check:    ['certFlow',    '검사의 종류 네 가지'],
  regno:    ['regno',       '신고번호가 담고 있는 것'],
  airspace: ['airspace4',   '하늘을 넷으로 나눈다'],
  grade:    ['gradeLadder', 'A~G 일곱 등급 — 아래로 갈수록 느슨하다']
};
Object.keys(SAME).forEach(function (k) {
  var old = FIG[k];
  FIG[k] = function () { return shared(SAME[k][0], SAME[k][1]) || old(); };
});
/* 그림이 없던 슬라이드에 새로 붙인 것 */
FIG.fUav      = function () { return shared('uavUas',     '비행체만 부르는 말과 전체를 부르는 말'); };
FIG.fTilt     = function () { return shared('tiltHybrid', '로터를 기울이는 쪽과 따로 다는 쪽'); };
FIG.fMast     = function () { return shared('magMast',    'GPS·나침반은 마스트 위에'); };
FIG.fLaw      = function () { return shared('ultralight', '초경량비행장치의 종류'); };
FIG.fYield    = function () { return shared('yield',      '항공기를 만났을 때'); };
FIG.dFrame    = (function (old) { return function () { return shared('droneWord', '드론이라는 말 — 처음과 지금') || old(); }; })(FIG.dFrame);
FIG.dFull     = (function (old) { return function () { return shared('parts5', '다섯 부품이 붙은 자리') || old(); }; })(FIG.dFull);
FIG.dSensor   = (function (old) { return function () { return shared('sensors5', '센서가 재는 것과 알아내는 것') || old(); }; })(FIG.dSensor);
FIG.fStart    = function () { return shared('throttleStart', '시동을 걸 때 왼쪽 스틱(스로틀)의 자리'); };
FIG.fCam      = function () { return shared('cameraDuty', '찍히는 범위 안에 누가 들어오는지 먼저 본다'); };
FIG.fPenalty  = function () { return shared('penaltyBars', '과태료 견주기 · 음주 비행은 징역이나 벌금'); };
FIG.fWing     = function () { var h = shared('fixRot', '고정익과 회전익'); return h ? withPic(h, 'multicopter-types.png', '멀티콥터 — 로터 3·4·6·8개') : FIG.pMulti(); };
FIG.fHist     = function () { var h = shared('history', '역사에 남은 기체 넷'); return h ? withPic(h, 'droneshow.jpg', '지금은 라이트쇼(군집 비행)에도 쓴다') : FIG.pShow(); };
FIG.fWeight   = function () { return FIG.weight(); };
FIG.forcesAll = function () { return shared('forces4', '네 가지 힘 — 양력 · 중력 · 추력 · 항력', true) || FIG.forces(); };

/* ══════════ 슬라이드 원고 ══════════ */
var LESSON = [

/* ───────── 1. 드론 개요 (1차시) ───────── */
{ u:'1. 드론 개요', t:'드론이라는 말은 어디서 왔나', fig:'dFrame',
  pts:['조종사가 <b>타지 않고</b> 원격 조종으로 유도하는 항공기·비행체를 <b>드론</b>이라 한다.',
       '원래 뜻은 <b>{{수벌}}</b> — 벌이 윙윙거리는 소리에서 왔다.',
       '군함의 <b>대공포 사격 훈련 표적</b>으로 쓰이던 원격 조종 무인기를 가리키던 말이 굳어졌다.',
       '지금은 사물인터넷(IoT)·디지털 트윈과 이어지며 쓰임이 계속 넓어지고 있다.'],
  ask:'“무인기”라고만 하면 안 되는데 굳이 드론이라는 말이 굳어진 까닭은 무엇일까?',
  ansq:'드론(drone)의 원래 뜻은?',
  anso:['수벌','매','잠자리','바람'], ansa:0,
  anse:'<b>수벌</b>이다. 벌이 윙윙거리는 소리에서 왔다.' },

{ u:'1. 드론 개요', t:'UAV · UAS · RPAS — 무엇이 다른가', reviewReason:"기체에 더해 조종자·통제소·통신 경로의 역할까지 한 체계로 설명하기 위해서다.", fig:'fUav',
  pts:['<b>UAV</b> (Unmanned Aerial Vehicle) — <b>비행체 그 자체</b>. 가장 널리 쓰는 공식 용어다.',
       '<b>UAS</b> (Unmanned Aerial System) — 비행체에 <b>지상통제소·통신 장비·조종자</b>까지 묶은 전체.',
       '<b>RPAS</b> (Remotely Piloted Aircraft System) — <b>사람이 원격으로 조종한다</b>는 점을 분명히 한 말. 국제민간항공기구(ICAO)가 쓴다.',
       '드론 하나만으로는 임무를 못 하기 때문에 <b>{{시스템}}</b>으로 보는 관점이 생긴 것이다.'],
  ask:'조종자와 통제소까지 묶어서 부르는 말이 왜 따로 필요할까?',
  ansq:'지상통제소·통신 장비·조종자까지 <b>전체</b>를 가리키는 용어는?',
  anso:['UAV','UAS','RPAS','IoT'], ansa:1,
  anse:'<b>UAS</b>다. UAV 는 비행체만, RPAS 는 원격 조종이라는 점을 강조한 말이다.' },

{ u:'1. 드론 개요', t:'고정익과 회전익 — 무엇을 얻고 무엇을 잃나', reviewReason:"활주 공간이 충분하고 계속 전진하며 넓게 촬영할 때는 고정익이 효율적이다. 제자리 촬영에는 회전익이 유리하다.", fig:'fWing',
  pts:['<b>고정익</b> — 날개가 고정되어 있고 앞으로 나아가며 양력을 얻는다.',
       '멀리·오래·빠르게 날지만 <b>제자리에 멈출 수 없고</b> 활주로나 발사 장치가 필요하다.',
       '<b>회전익</b> — 프로펠러(로터)를 돌려 양력을 얻는다. 프로펠러가 4개면 <b>쿼드콥터</b>.',
       '수직 이착륙과 <b>호버링</b>이 되지만 에너지를 많이 써 <b>{{체공 시간}}</b>이 짧다.',
       '우리가 만드는 <b>멀티콥터</b>가 회전익이다.'],
  ask:'넓은 농경지를 한 번에 촬영해야 한다면 둘 중 어느 쪽이 맞을까? 그 까닭은?',
  ansq:'좁은 곳에서 제자리에 떠 있어야 하는 임무에 맞는 것은?',
  anso:['고정익','회전익','둘 다 안 된다','활주로가 있어야 한다'], ansa:1,
  anse:'<b>회전익</b>이다. 수직 이착륙과 호버링이 되는 대신 체공 시간이 짧다.' },

{ u:'1. 드론 개요', t:'틸트로터와 하이브리드 — 둘을 합치는 두 가지 길', reviewReason:"회전축을 바꾸는 가동 부품이 줄어 그 기구의 마모와 고장 점검 부담을 덜 수 있다.", fig:'fTilt',
  pts:['<b>틸트로터</b> — 로터를 <b>기울일 수 있다</b>. 뜰 때는 세워 회전익처럼, 순항할 때는 눕혀 고정익처럼.',
       '두 방식의 장점을 합쳤지만 <b>구조가 복잡하고 비싸다</b>.',
       '<b>하이브리드</b> — 고정익 날개에 <b>수직 이착륙용 로터를 따로</b> 달았다.',
       '로터는 뜨고 내릴 때만 쓰고 순항은 날개로 한다. 틸트로터보다 구조가 단순해 <b>산업용으로 많이</b> 쓴다.'],
  ask:'회전축을 기울이는 기구가 필요 없으면 정비에 어떤 이점이 있을까?',
  ansq:'로터를 세웠다 눕혔다 하며 두 방식을 오가는 것은?',
  anso:['하이브리드','고정익','틸트로터','쿼드콥터'], ansa:2,
  anse:'<b>틸트로터</b>다. 하이브리드는 로터를 기울이지 않고 <b>따로</b> 단다.' },

{ u:'1. 드론 개요', t:'역사에 남은 기체 넷', fig:'fHist',
  pts:['<b>파이어비(Firebee)</b> — 드론의 효시. 1950년대 표적용을 제트 추진 <b>정찰용</b>으로 개발, <b>베트남전</b>에서 정찰에 썼다.',
       '<b>록히드 D-21</b> — <b>마하 3 이상</b> 초음속 정찰 드론. 1960년 <b>U-2 격추</b> 사건이 계기가 되어 1962년 개발.',
       '<b>RQ-4 글로벌 호크</b> — 14.6t · 570km/h · <b>32시간 이상</b> 체공 · 최고 1만 8,000m.',
       '<b>블랙 호넷</b> — 길이 16cm · 무게 <b>{{18g}}</b> · 약 25분 비행. 적의 위치와 시설물 파악용.'],
  ask:'거대한 글로벌 호크와 손바닥만 한 블랙 호넷이 같은 “드론”으로 묶이는 까닭은?',
  ansq:'길이 16cm · 무게 18g 의 초소형 정찰 드론은?',
  anso:['파이어비','록히드 D-21','RQ-4 글로벌 호크','블랙 호넷'], ansa:3,
  anse:'<b>블랙 호넷</b>이다. 14.6t · 32시간은 글로벌 호크, 마하 3 은 D-21.' },

/* ───────── 2. 비행 원리와 조종 (2차시) ───────── */
{ u:'2. 비행 원리와 조종', t:'드론에 걸리는 네 가지 힘', reviewReason:"기울면 로터가 만드는 힘에 앞쪽 성분이 생긴다. 앞쪽 힘이 항력보다 크면 전방으로 가속한다.", fig:'forces',
  pts:['<b>양력</b> — 위로 뜨게 하는 힘. 프로펠러가 공기를 아래로 밀어낸 반작용이다.',
       '<b>중력</b> — 아래로 당기는 힘. 그래서 프레임의 <b>{{경량화}}</b>가 중요하다.',
       '<b>추력</b> — 앞으로 나아가게 하는 힘. 멀티콥터는 기체를 <b>기울여</b> 양력의 일부를 앞으로 돌린다.',
       '<b>항력</b> — 추력과 반대로 작용하는 <b>공기 저항</b>. 항력이 추력보다 크면 앞으로 못 간다.'],
  ask:'멀티콥터가 앞으로 갈 때 기체가 살짝 기우는 것을 본 적이 있나요? 왜 그럴까요?',
  ansq:'추력과 <b>반대 방향</b>으로 작용하는 힘은?',
  anso:['양력','중력','항력','부력'], ansa:2,
  anse:'<b>항력</b>이다. 전진할 때 공기와 부딪히며 생기는 저항이다.' },

{ u:'2. 비행 원리와 조종', t:'호버링 — 제자리 정지와 수직력의 평형', reviewReason:"그렇지 않다. 처음 속도가 0이고 모든 방향의 힘과 회전 효과가 균형을 이뤄야 제자리를 유지한다.", fig:'hover',
  pts:['<b>호버링</b>은 제자리에 <b>가만히 떠 있는</b> 상태다.',
       '수직으로 <b>양력 = 중력</b>이며 수평 합력도 0이다. 스로틀 위치는 기체와 모드에 따라 달라진다.',
       '바람이 불면 자세가 흐트러지므로 <b>{{FC}}</b>가 센서를 읽어 계속 보정해 준다.',
       '호버링이 안정되어야 그다음 동작이 가능하다 — 실기의 첫 관문이다.'],
  ask:'바람 한 점 없는 실내라면 조종자가 스틱을 가만히 두어도 계속 떠 있을까요?',
  ansq:'바람 없는 곳에서 제자리에 정지한 드론의 위아래 두 힘은 어떤 관계인가?',
  anso:['양력 > 중력','양력 = 중력','양력 < 중력','추력 = 항력'], ansa:1,
  anse:'이 모형에서는 <b>양력 = 중력</b>이다. 합력이 0이면 속도가 유지되므로 처음부터 정지해 있어야 위치도 그대로다.' },

{ u:'2. 비행 원리와 조종', t:'조종기 네 용어 — 어느 스틱, 어느 방향', reviewReason:"에일러론은 오른쪽으로 기울이고, 러더는 기수가 오른쪽을 향하도록 회전시킨다.", fig:'sticks',
  pts:['<b>스로틀</b> — 모터 <b>속도</b>. 왼쪽 스틱 위아래. 올리면 상승, 내리면 하강.',
       '<b>엘리베이터</b> — <b>피치</b>(앞뒤 기울기). 오른쪽 스틱 위아래. 전진·후진.',
       '<b>에일러론</b> — <b>롤</b>(좌우 기울기). 오른쪽 스틱 좌우. 기수는 그대로 옆으로 미끄러진다.',
       '<b>러더</b> — <b>{{요}}</b>(수직축 회전). 왼쪽 스틱 좌우. 위치는 그대로, 바라보는 방향만 바뀐다.'],
  ask:'에일러론과 러더 둘 다 “오른쪽”으로 넣으면 드론은 각각 어떻게 달라질까요?',
  ansq:'기체의 위치는 그대로 두고 <b>바라보는 방향만</b> 바꾸는 것은?',
  anso:['스로틀','엘리베이터','에일러론','러더'], ansa:3,
  anse:'<b>러더</b>다. 요(Yaw) — 수직축을 중심으로 기수를 돌린다.' },

{ u:'2. 비행 원리와 조종', t:'시동을 걸 때 스로틀은 맨 아래로', reviewReason:"회전부가 손을 다치게 할 수 있다. 실습은 전원을 연결하지 않고 화면에서 진행한다.", fig:'fStart',
  pts:['이 수업의 수동 조종 모형에서 시동 전 스로틀을 <b>맨 아래</b>로 내린다.',
       '올라가 있는 채로 시동을 걸면 프로펠러가 <b>갑자기 세게</b> 돌아 위험하다.',
       '엘리베이터를 앞으로 기울이면 전진, 뒤로 기울이면 후진한다.',
       '에일러론은 <b>기수 방향은 그대로</b>인 채 옆으로 미끄러지는 움직임이다.'],
  ask:'프로펠러가 도는 중에 기체 가까이 손을 대면 안 되는 까닭을 말해 봅시다.',
  ansq:'화면의 수동 조종 모형에서 시동 전 스로틀 스틱의 위치는?',
  anso:['맨 위','한가운데','맨 아래','아무 데나'], ansa:2,
  anse:'이 모형의 답은 <b>맨 아래</b>다. 실제 장비의 절차는 기종별로 다르며 학생은 화면에서만 확인한다.' },

{ u:'2. 비행 원리와 조종', t:'조종은 로터 속도로 한다', reviewReason:"그림의 왼쪽 로터 쪽 힘이 커져 오른쪽으로 기울기 시작한다.", fig:'pSticks',
  pts:['네 로터의 속도를 <b>다르게</b> 주면 기체가 기울고, 기운 쪽으로 움직인다.',
       '<b>고속</b> 쪽이 더 들려서 <b>{{저속}}</b> 쪽으로 기운다 — 기운 방향이 곧 가는 방향이다.',
       '넷을 <b>함께</b> 올리면 상승, 함께 내리면 하강(①②).',
       '앞뒤 차이는 전진·후진(③④), 좌우 차이는 좌·우 이동(⑤⑥).',
       '대각선 두 쌍의 속도 차이로 기수 방향을 바꾼다 — <b>요(yaw)</b>(⑦⑧).'],
  ask:'⑤ 우측으로 가려면 어느 쪽 로터가 빨라야 할까요? 그림에서 찾아봅시다.',
  ansq:'그림에서 제자리 비행 중 기체를 처음 <b>앞으로 기울일 때</b> 상대적으로 빠르게 도는 로터는?',
  anso:['앞쪽 두 개','뒤쪽 두 개','네 개 모두','대각선 한 쌍'], ansa:1,
  anse:'<b>뒤쪽 두 개</b>다. 뒤가 들려 앞으로 기울고, 기운 방향으로 나아간다.' },

{ u:'2. 비행 원리와 조종', t:'토크 상쇄 — 옆끼리는 반대로 돌린다', reviewReason:"해당 위치의 힘과 회전 균형이 깨질 수 있다. 실제 회전 시험은 하지 않는다.", fig:'pTorque',
  pts:['프로펠러가 한 방향으로만 돌면 그 반작용으로 <b>기체가 반대로 돈다</b>.',
       '그래서 <b>{{대각선}}끼리 같은 방향</b>, <b>옆끼리는 반대 방향</b>으로 돌게 만든다.',
       '이렇게 하면 돌리려는 힘이 서로 <b>상쇄</b>되어 기수가 제멋대로 돌지 않는다.',
       '러더로 기수를 돌릴 때는 이 균형을 일부러 깨뜨리는 것이다.'],
  ask:'프로펠러를 조립할 때 방향을 하나만 잘못 끼우면 어떤 일이 생길까요?',
  ansq:'프로펠러를 서로 반대 방향으로 돌리는 까닭은?',
  anso:['양력을 더 얻으려고','기체가 제멋대로 도는 것을 막으려고','배터리를 아끼려고','소리를 줄이려고'], ansa:1,
  anse:'반작용 토크를 <b>상쇄</b>해 기수가 돌지 않게 하려는 것이다.' },

/* ───────── 3. 드론의 기본 구조 (3차시) ───────── */
{ u:'3. 드론의 기본 구조', t:'다섯 부품이 하는 일', reviewReason:"변속기(ESC)가 비행제어장치의 신호에 따라 모터에 전달되는 전력을 조절한다.", fig:'pFrame',
  pts:['<b>프레임</b> — 드론의 <b>뼈대</b>. 모든 부품이 여기에 장착된다.',
       '<b>모터·프로펠러</b> — 변속기·모터·프로펠러가 조합되어 <b>양력</b>을 일으키는 추진 장치.',
       '<b>변속기(ESC)</b> — 모터의 <b>회전 속도</b>를 제어하는 전력 제어 전자회로.',
       '<b>비행제어장치(FC)</b> — 드론의 <b>{{두뇌}}</b>. CPU 와 센서가 들어 있다.',
       '<b>착륙장치</b> — 착륙할 때 지면과 맞닿는 다리(랜딩기어).'],
  ask:'제어기가 보낸 명령에 따라 모터에 전달되는 전력을 조절하는 장치는 무엇일까요?',
  ansq:'모터의 <b>회전 속도</b>를 제어하는 것은?',
  anso:['프레임','변속기(ESC)','착륙장치','프로펠러'], ansa:1,
  anse:'<b>변속기(ESC)</b>다. FC 가 보낸 신호를 받아 매 순간 회전속도를 바꾼다.' },

{ u:'3. 드론의 기본 구조', t:'FC — 명령과 센서를 함께 읽는 두뇌', reviewReason:"자동 수평 모형의 비행제어장치(FC)는 좌우의 힘을 조절해 반대 방향으로 자세를 보정한다.", fig:'pFc',
  pts:['FC 안에는 <b>CPU</b>와 각종 센서가 들어 있다.',
       '조종기에서 온 <b>명령</b>과 센서에서 온 <b>정보</b>를 함께 처리한다.',
       '자세를 바로잡으려면 각 모터의 회전속도를 바꿔야 하므로 <b>{{ESC}}</b>로 신호를 보낸다.',
       '그래서 FC 는 직접 모터를 돌리지 않는다 — <b>이 장치를 통해</b> 돌린다.'],
  ask:'FC 가 “왼쪽으로 기울었다”를 알아챘다면, 다음에 무엇을 어떻게 해야 할까요?',
  ansq:'FC 가 자세를 바로잡으려고 신호를 보내는 곳은?',
  anso:['변속기(ESC)','수신기','프레임','착륙장치'], ansa:0,
  anse:'<b>ESC</b>다. ESC 가 모터의 회전속도를 바꿔 자세가 잡힌다.' },

{ u:'3. 드론의 기본 구조', t:'센서 다섯 — 무엇을 재는가', reviewReason:"아래를 향한 거리 측정 센서로 바닥까지의 거리를 잰다. 위성 위치 정보 전체를 대신하지는 않는다.", fig:'dSensor',
  pts:['<b>기압 센서</b> — 대기압을 재어 <b>고도</b>를 알아낸다.',
       '<b>거리 측정 센서</b> — 초음파·레이저로 <b>거리</b>를 잰다(실내·터널).',
       '<b>GPS</b> — 여러 위성까지의 거리를 이용한 <b>삼변측량</b>으로 위치를 추정한다.',
       '<b>자이로·가속도</b> — 기울기와 회전으로 <b>자세</b>를 파악한다.',
       '<b>지자기 센서</b> — 지구 자기장으로 <b>{{기수 방향}}</b>을 인식한다(나침반).'],
  ask:'GPS 수신이 어려운 실내에서 바닥과의 거리를 재려면 무엇을 쓸까요?',
  ansq:'대기압 변화를 이용해 드론의 <b>상대 고도</b>를 추정하는 센서는?',
  anso:['지자기 센서','기압 센서','GPS','자이로 센서'], ansa:1,
  anse:'<b>기압 센서</b>다. 높이 올라갈수록 기압이 낮아지는 성질을 쓴다.' },

{ u:'3. 드론의 기본 구조', t:'조종기와 수신기 — 신호가 가는 길', reviewReason:"아니다. 새 명령이 전달되지 않는다. 신호 손실 뒤의 동작은 기체와 설정에 따라 달라진다.", fig:'pTxRx',
  pts:['조종기(<b>송신기</b>)가 보낸 신호를 기체의 <b>수신기</b>가 받는다.',
       '수신기는 그 신호를 <b>FC</b>에 전달한다.',
       'FC 가 명령과 센서를 함께 읽어 <b>모터 쪽 장치</b>에 회전속도를 지시한다.',
       '그래서 신호는 <b>조종기 → 수신기 → FC → {{ESC}} → 모터</b> 순으로 흐른다.'],
  ask:'조종기와 수신기 사이가 끊어져도 조종자의 새 명령이 전달될까요?',
  ansq:'조종기 신호가 기체에서 <b>가장 먼저</b> 닿는 곳은?',
  anso:['FC','ESC','수신기','모터'], ansa:2,
  anse:'<b>수신기</b>다. 수신기가 받아 FC 로 넘긴다.' },

{ u:'3. 드론의 기본 구조', t:'GPS·나침반은 왜 위로 올릴까', reviewReason:"예측할 수 없다. 기수 오차와 위치 오차는 다르고 다른 센서의 정보와 제어 방식도 영향을 준다.", fig:'fMast',
  pts:['지자기 센서는 모터·전선 같은 <b>전자장치와 가까우면 간섭</b>을 받는다.',
       '그래서 GPS/나침반 묶음은 <b>마스트 위</b>에 올려 단다.',
       '간섭을 받으면 기체가 <b>{{방향}}</b>을 잘못 알아 엉뚱한 쪽으로 날아간다.',
       '미션 플래너의 <b>나침반 보정</b>이 이 센서를 맞추는 작업이다.'],
  ask:'나침반의 방향 오차만으로 자동 복귀 지점을 예측할 수 있을까요?',
  ansq:'지자기 센서를 마스트 위에 올리는 까닭은?',
  anso:['더 멀리 보려고','전자장치 간섭을 피하려고','무게중심을 맞추려고','보기 좋아서'], ansa:1,
  anse:'모터·전선의 <b>간섭</b>을 피하기 위해서다.' },

/* ───────── 4. 항공안전법과 조종자 증명 (4차시) ───────── */
{ u:'4. 항공안전법', t:'드론은 법에서 무엇으로 불리나', reviewReason:"비사업용 무인멀티콥터로 최대이륙중량이 1.5kg이면 신고 면제다. 사업용으로 바뀌면 신고 대상이다. 비행승인은 별개다.", fig:'fLaw',
  pts:['<b>초경량비행장치</b> — 항공기·경량항공기보다 가벼운 비행장치를 묶어 부르는 법률 용어다.',
       '동력비행장치 · 행글라이더 · 패러글라이더 · 기구류 · <b>무인비행장치</b> · 회전익비행장치 · 동력패러글라이더 · 낙하산류가 들어간다.',
       '우리가 만드는 드론은 무인비행장치 중 <b>{{무인멀티콥터}}</b>다.',
       '최대이륙중량 <b>2kg을 초과</b>하면 <b>신고 대상</b>이고, <b>사업용</b>은 무게와 관계없이 신고한다.'],
  ask:'취미로 날리는 1.5kg 짜리 드론은 신고해야 할까요? 조건이 하나 바뀌면 어떨까요?',
  ansq:'일반 비사업용 무인멀티콥터의 기체 신고 대상이 시작되는 최대이륙중량 기준은?',
  anso:['150g 초과','250g 초과','2kg 초과','7kg 초과'], ansa:2,
  anse:'<b>2kg 초과</b>다. 다만 사업용이면 무게와 관계없이 신고 대상이다. 250g 초과는 조종자 증명 기준이다.' },

{ u:'4. 항공안전법', t:'조종자 증명 1~4종', reviewReason:"최대이륙중량 250g, 2kg, 7kg, 25kg은 무인멀티콥터 조종자 증명 구분의 경계다. 경계값 자체는 가벼운 쪽에 속한다.", fig:'pCert',
  pts:['<b>한국교통안전공단</b>이 발급한다. 1~3종은 만 <b>14세</b>, 4종은 만 <b>10세</b> 이상.',
       '<b>1종</b> 25kg 초과 — 비행경력 <b>20시간</b> (2종 소지 15시간 · 3종 소지 17시간).',
       '<b>2종</b> 7kg 초과 25kg 이하 — <b>10시간</b> (3종 소지 7시간). <b>3종</b> 2kg 초과 7kg 이하 — <b>6시간</b>.',
       '<b>4종</b> 250g 초과 2kg 이하 — 비행경력 없이 <b>온라인 교육 이수</b>만으로 받는다.',
       '<b>{{250g 이하}}</b>는 조종자 증명이 필요 없다.'],
  ask:'경계가 되는 숫자 네 개를 순서대로 말해 봅시다. 왜 이 숫자들일까요?',
  ansq:'비행경력 없이 <b>온라인 교육 이수</b>만으로 받을 수 있는 종은?',
  anso:['1종','2종','3종','4종'], ansa:3,
  anse:'<b>4종</b>(250g 초과 2kg 이하)이다. 1~3종은 비행경력 시간이 필요하다.' },

{ u:'4. 항공안전법', t:'조종자 준수사항', reviewReason:"크기·빛·날씨·배경에 따라 기체와 주변 위험을 눈으로 식별할 수 있는 거리가 달라진다.", fig:'rules',
  pts:['일반 비밀집 평지 예에서 지표면 <b>150m 이상</b>은 비행 승인 대상이다. 밀집 지역은 장애물 기준도 확인한다.',
       '<b>일몰 후부터 일출 전까지</b> 야간 비행 금지 — 국토교통부장관의 <b>특별비행승인</b>이 있어야 한다.',
       '<b>육안으로 볼 수 있는 범위</b> 안에서 조종한다 — 벗어나려면 역시 <b>특별비행승인</b>.',
       '인구 밀집 지역 상공에서 위험한 방법으로 비행 금지 · 인명·재산에 위험을 줄 우려가 있는 <b>{{낙하물 투하}}</b> 금지.',
       '주류·마약류·환각물질의 영향이 있는 상태에서 조종 금지.'],
  ask:'“육안으로 볼 수 있는 범위”라는 기준이 거리(m)가 아니라 눈으로 정해진 까닭은?',
  ansq:'장애물이 없는 비밀집 평지에서 고도만으로 승인 대상이 되지 않는 범위를 정확히 말하면?',
  anso:['50m 미만','100m 미만','150m 미만','300m 미만'], ansa:2,
  anse:'<b>150m 미만</b>이다. 관제권·비행금지구역은 고도와 관계없이 승인이 필요하다.' },

{ u:'4. 항공안전법', t:'드론에는 우선권이 없다', reviewReason:"그렇다. 먼저 도착한 순서보다 충돌 예방이 우선이므로 다른 항공기의 진로를 방해하지 않는다.", fig:'fYield',
  pts:['초경량비행장치는 다른 항공기에 대해 <b>우선권이 없다</b>.',
       '항공기나 경량항공기를 발견하면 <b>{{진로를 양보}}</b>해야 한다.',
       '<b>사람이 탄 비행체</b>의 안전이 항상 먼저다.',
       '안개 등으로 지상 목표물을 <b>육안 식별할 수 없는</b> 상태에서는 날리지 않는다.'],
  ask:'내가 먼저 그 자리를 날고 있었더라도 양보해야 할까요? 왜 그럴까요?',
  ansq:'비행 중 헬리콥터를 발견했다. 드론 조종자가 할 일은?',
  anso:['그대로 진행한다','진로를 양보한다','고도를 더 올린다','신호를 보낸다'], ansa:1,
  anse:'<b>진로를 양보</b>한다. 사람이 탄 비행체가 언제나 우선이다.' },

{ u:'4. 항공안전법', t:'카메라를 달면 따라오는 책임', reviewReason:"학교와 촬영 구역을 협의하고 보호할 개인정보, 촬영 대상의 동의 여부, 공역과 촬영 관련 제한을 따로 확인한다.", fig:'fCam',
  pts:['드론으로 <b>개인정보·개인위치정보</b>를 수집·전송할 때 타인의 자유를 침해해서는 안 된다.',
       '카메라를 달았다면 남의 집·사생활을 촬영하지 않도록 특히 조심한다.',
       '촬영이 목적이 아니어도 <b>{{녹화}}</b>가 켜져 있으면 같은 책임이 따른다.',
       '법을 지키는 것과 남을 배려하는 것은 <b>따로가 아니다</b>.'],
  ask:'학교 운동장에서 촬영할 때 미리 해 두어야 할 일은 무엇일까요?',
  ansq:'드론 촬영에서 지켜야 할 것으로 옳은 것은?',
  anso:['공공장소는 제한이 없다','타인의 자유를 침해하지 않아야 한다','고도가 높으면 괜찮다','촬영이 목적이 아니면 상관없다'], ansa:1,
  anse:'개인정보·개인위치정보를 다룰 때 <b>타인의 자유를 침해해서는 안 된다</b>.' },

/* ───────── 5. 배터리 · 검사 (5차시) ───────── */
{ u:'5. 배터리와 검사', t:'리포 배터리 — 숫자 넷', reviewReason:"정격 3.7×4=14.8V, 만충 4.2×4=16.8V, 예시 경고값 3.5×4=14.0V다. 실제 설정은 제조사 기준을 확인한다.", fig:'pLipo',
  pts:['리튬 폴리머(Li-Po) <b>1셀 = 정격 3.7V</b>.',
       '일반형 예시의 만충은 <b>4.2V</b>이다. 방전 한계는 제품 지침을 확인한다.',
       '3셀(3S)이면 3.7 × 3 = <b>{{11.1V}}</b>.',
       '계산 예시만 <b>셀당 3.5V × 3 = 10.5V</b>로 한다. 실제 경고 전압은 제품 지침에 따른다.'],
  ask:'4셀 직렬 모형에서 정격·만충과 예시 경고 전압은 각각 얼마일까요?',
  ansq:'3셀(3S) 리포 배터리의 <b>정격</b> 전압은?',
  anso:['10.5V','11.1V','12.6V','9.0V'], ansa:1,
  anse:'3.7 × 3 = <b>11.1V</b>. 12.6V 는 만충(4.2×3), 10.5V 는 Fail Safe(3.5×3)다.' },

{ u:'5. 배터리와 검사', t:'배터리를 다루는 규칙', reviewReason:"만충 상태의 장기 보관은 열화를 촉진하고 과방전은 셀을 손상시킬 수 있다. 제품별 보관 지침을 따른다.", fig:'pB6',
  pts:['<b>부풀거나(스웰링) 찌그러진</b> 배터리는 절대 쓰지 않는다.',
       '과충전·과방전·충격·고온에 약하다. <b>충전 중에는 자리를 비우지 않는다</b>.',
       '보관할 때는 만충이 아니라 <b>보관 전압(셀당 {{3.8V}} 정도)</b>으로 맞춰 둔다.',
       '리포는 잘못 다루면 불이 난다 — 실습에서 가장 조심할 부품이다.'],
  ask:'만충 상태로 오래 두면 왜 좋지 않을까요? 반대로 완전 방전은 어떨까요?',
  ansq:'부풀어 오른(스웰링) 리포 배터리를 어떻게 해야 하나?',
  anso:['조금 더 쓴다','바로 충전한다','쓰지 않는다','냉동실에 넣는다'], ansa:2,
  anse:'<b>쓰지 않는다.</b> 스웰링은 내부 손상 신호로, 발화 위험이 있다.' },

{ u:'5. 배터리와 검사', t:'안전성인증검사 — 네 가지', reviewReason:"안전성인증 대상 기체의 비행 안전에 영향을 주는 대개조 후에는 수시인증을 확인한다. 단순 수리와 구분한다.", fig:'check',
  pts:['<b>초도검사</b> — 인증을 받기 위해 <b>최초</b>로 하는 검사.',
       '<b>정기검사</b> — 유효기간이 만료되어 <b>다시</b> 인증을 받기 위한 검사.',
       '<b>수시검사</b> — 인증서를 받은 뒤 비행 안전에 영향을 주는 <b>대개조</b>를 했을 때.',
       '<b>재검사</b> — 앞의 검사에서 <b>불합격</b>된 사항을 정비한 후.',
       '대상은 최대이륙중량 <b>25kg 초과</b>, 검사기관은 <b>항공안전기술원</b>, 만료일은 <b>{{인증서}}</b>에서 확인한다.'],
  ask:'비행 안전에 영향을 미치는 대개조 후에는 어느 인증을 확인할까요?',
  ansq:'인증서를 받은 뒤 비행 안전에 영향을 주는 <b>대개조</b>를 했을 때 받는 검사는?',
  anso:['초도검사','정기검사','수시검사','재검사'], ansa:2,
  anse:'<b>수시검사</b>다. 불합격을 정비한 뒤 다시 받는 것이 재검사.' },

{ u:'5. 배터리와 검사', t:'승인과 처벌 — 숫자로 외운다', reviewReason:"아니다. 형사처벌과 행정상 과태료는 종류와 적용 요건이 다르므로 액수만으로 비교하지 않는다.", fig:'fPenalty',
  pts:['관제권·비행금지구역, 고도 <b>150m 이상</b>, <b>25kg 초과</b> 기체는 <b>비행 승인</b> 대상이다.',
       '신청은 <b>드론 원스톱 민원서비스</b>에서 한다.',
       '<b>음주 비행</b> — 3년 이하 징역 또는 3천만원 이하 벌금. 기준은 혈중알코올농도 <b>{{0.02%}}</b> 이상.',
       '과태료 상한 예시(형사처벌 적용 시 구별) — 준수사항 위반 300만원 · 안전성인증 없이 비행 500만원 · 증명 없이 비행 400만원 · 승인 없이 비행 300만원 이하.',
       '금액은 법이 바뀌면 달라진다 — 최신 항공안전법을 확인한다.'],
  ask:'음주 비행의 형사처벌과 예시 과태료를 같은 것으로 봐도 될까요?',
  ansq:'음주 비행의 단속 기준이 되는 혈중알코올농도는?',
  anso:['0.01% 이상','0.02% 이상','0.03% 이상','0.05% 이상'], ansa:1,
  anse:'<b>0.02% 이상</b>이다. 3년 이하 징역 또는 3천만원 이하 벌금으로 드론에서 가장 무거운 처벌 중 하나다.' },

/* ───────── 6. 신고번호와 공역 (6차시) ───────── */
{ u:'6. 신고번호와 공역', t:'신고번호가 담고 있는 것', reviewReason:"수업용 축약 예에서는 무게 구간·사업 여부·기체 종류를 읽는다. 정확한 무게나 현재 비행승인 여부까지 알 수는 없다.", fig:'pRegno',
  pts:['수업용 축약 표기에서 <b>무게 등급 · 사업 여부 · 기체 종류</b>를 읽는다.',
       '<b>3-N-M-0001</b> 이면 3종 무게 · 사업 여부 N · 멀티콥터라는 뜻이다.',
       '<b>C</b> = Commercial 사업용, <b>N</b> = Non-commercial <b>{{비사업용}}</b>.',
       '<b>M</b> 무인멀티콥터 · <b>H</b> 무인헬리콥터 · <b>P</b> 무인동력패러글라이더 · <b>S</b> 무인비행선.',
       '실제 번호는 <b>신고증명서</b>에서 확인해 기체에 그대로 표시한다.'],
  ask:'번호만 보고 그 기체에 대해 무엇을 알 수 있고, 무엇은 알 수 없을까요?',
  ansq:'수업용 축약 표기 3-N-M-0001의 셋째 칸 <b>M</b> 이 뜻하는 것은?',
  anso:['무인멀티콥터','무인헬리콥터','무인비행선','동력패러글라이더'], ansa:0,
  anse:'<b>M</b> 은 Multicopter — 우리가 만드는 드론이다. H 헬리콥터, P 패러글라이더, S 비행선.' },

{ u:'6. 신고번호와 공역', t:'첫 자리 — 무게 등급', reviewReason:"같은 무게 구간을 바탕으로 설명한 것이다. 장치 신고와 조종자 증명은 별도 요건으로 확인한다.", fig:'fWeight',
  pts:['수업용 축약 표기의 첫 숫자는 <b>최대이륙중량</b> 등급이다.',
       '조종자 증명의 <b>종 구분과 같은 경계</b>를 쓴다 — <b>250g · 2kg · 7kg · 25kg</b>.',
       '무거울수록 숫자가 <b>{{작다}}</b> — 25kg 초과가 가장 위쪽 등급(1종)이다.',
       '사업용은 무게와 관계없이 신고 대상이라는 점을 함께 기억한다.'],
  ask:'경계 숫자 네 개가 조종자 증명과 같다는 것은 무엇을 뜻할까요?',
  ansq:'이 표의 무게 등급 숫자가 가장 <b>작은</b> 기체는?',
  anso:['가장 가벼운 기체','가장 무거운 기체','사업용 기체','멀티콥터'], ansa:1,
  anse:'무거울수록 숫자가 작다 — 25kg 초과가 <b>1종</b>이다.' },

{ u:'6. 신고번호와 공역', t:'하늘은 넷으로 나뉜다', reviewReason:"학교 주소만으로 단정할 수 없다. 드론원스톱 지도에서 해당 좌표와 고도·시간대의 제한을 확인한다.", fig:'airspace',
  pts:['<b>공역</b>은 항공기·드론이 안전하게 날 수 있도록 <b>하늘을 나눠 놓은 구역</b>이다.',
       '<b>관제공역</b>(A~E) · <b>비관제공역</b>(F·G) · <b>통제공역</b> · <b>주의공역</b> 넷으로 나눈다.',
       '<b>통제공역</b> — 비행금지구역(서울 도심 · 휴전선 인근 · 원자력 발전소 등)과 비행제한구역. 비행금지구역은 <b>그냥 날 수 없다</b>.',
       '<b>주의공역</b> — 훈련구역 · 군작전구역 · 위험구역 · 경계구역.',
       '어디를 나는지에 따라 <b>{{승인}}</b>이 필요한지가 달라진다.'],
  ask:'우리 학교 운동장은 어느 공역에 들어갈까요? 어떻게 확인할 수 있을까요?',
  ansq:'비행금지구역과 비행제한구역이 속하는 공역은?',
  anso:['관제공역','비관제공역','통제공역','주의공역'], ansa:2,
  anse:'<b>통제공역</b>이다. 그중 비행금지구역은 반드시 승인을 받아야 한다.' },

{ u:'6. 신고번호와 공역', t:'A에서 G까지 — 느슨해지는 순서', reviewReason:"A등급은 계기비행만 허용하고 관제한다. G등급은 비관제공역이지만 비행 제한과 준수사항도 사라지는 것은 아니다.", fig:'grade',
  pts:['<b>A</b> — 모든 항공기가 계기비행(IFR). 가장 엄격하다.',
       '<b>B</b> — 모든 항공기에 <b>분리를 포함한</b> 항공교통관제업무.',
       '<b>C</b> — 모두 관제하되 <b>시계비행끼리는 교통정보만</b>. <b>D</b> — 계기↔시계, 시계끼리는 교통정보만.',
       '<b>E</b> — 계기비행에만 관제, 시계비행에는 교통정보. 관제공역 중 <b>가장 느슨</b>하다.',
       '<b>F·G</b> — <b>{{비관제공역}}</b>. F 는 계기비행에 비행정보+조언, G 는 모두에게 비행정보만.'],
  ask:'A와 G의 항공교통관제 서비스는 어떻게 다른가요?',
  ansq:'<b>모든 항공기에 비행정보업무만</b> 제공되는 공역은?',
  anso:['A등급','E등급','F등급','G등급'], ansa:3,
  anse:'<b>G등급</b>이다. 관제를 전혀 하지 않는 비관제공역이다.' },

{ u:'6. 신고번호와 공역', t:'날리기 전에 확인하는 순서', reviewReason:"장치 신고, 조종자 증명, 해당 공역과 비행승인, 조종자 준수사항을 각각 확인한다.", fig:'pMap',
  pts:['① 내 기체가 <b>신고 대상</b>인지 — 2kg 초과이거나 사업용인가.',
       '② 내게 맞는 <b>조종자 증명</b>이 있는가 — 무게 등급을 먼저 확인한다.',
       '③ 그곳이 어떤 <b>공역</b>인가 — 관제권·비행금지구역인가.',
       '④ 고도 <b>150m 이상</b>인가, 기체가 <b>25kg 초과</b>인가.',
       '③·④ 중 하나라도 걸리면 <b>{{드론 원스톱 민원서비스}}</b>에서 승인을 신청한다.'],
  ask:'비행 전 조종자가 확인할 조건을 하나씩 짚어 볼까요?',
  ansq:'비행 승인을 신청하는 곳은?',
  anso:['한국교통안전공단','항공안전기술원','드론 원스톱 민원서비스','국토교통부 민원실'], ansa:2,
  anse:'<b>드론 원스톱 민원서비스</b>에서 신청한다. 조종자 증명은 한국교통안전공단, 안전성인증검사는 항공안전기술원이다.' },

/* ───────── 7. 정리 ───────── */
{ u:'7. 정리', t:'오늘 정리', reviewReason:"전원 없는 화면 모형에서 부품의 역할 한 가지와 그 근거를 짝에게 설명하고 역할을 바꾼다.", fig:'forcesAll',
  pts:['드론은 <b>UAV</b>(비행체) · <b>UAS</b>(전체 시스템) · <b>RPAS</b>(원격 조종)로 부른다.',
       '네 가지 힘 — 양력 · 중력 · 추력 · 항력. 제자리 정지 상태를 유지하려면 <b>합력이 0</b>이어야 한다.',
       '신호는 <b>조종기 → 수신기 → FC → ESC → 모터</b> 순으로 흐른다.',
       '무게 경계 <b>250g · 2kg · 7kg · 25kg</b> 이 증명의 종을 정한다. 기체 신고는 <b>2kg 초과</b>(사업용은 전부).',
       '리포 1셀 <b>3.7V</b>(일반형 만충 4.2V) · 검사 <b>4종</b> · 공역 <b>A~G</b>.'],
  ask:'이제 직접 만들어 볼까? (나가기 → 만들기 게임 / 이론 차시)' }
];

window.LESSON  = LESSON;
window.LESSFIG = FIG;
})();
