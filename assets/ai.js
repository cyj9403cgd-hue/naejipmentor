/* 블로그 스튜디오 · 카드뉴스 생성기 공통: Claude API 호출 + API 키 보관
   - API 키는 이 브라우저(localStorage)에만 저장되고, Anthropic API 로만 전송됩니다.
   - 홈페이지 서버나 깃허브에는 저장되지 않습니다. */
(function () {
  var KEY_NAME = "nm_anthropic_key";
  var MODEL = "claude-opus-5-5";

  function getKey() { try { return localStorage.getItem(KEY_NAME) || ""; } catch (e) { return ""; } }
  function setKey(v) { try { v ? localStorage.setItem(KEY_NAME, v) : localStorage.removeItem(KEY_NAME); } catch (e) {} }

  var COMPANY = [
    "회사: 내집멘토부동산 (대표공인중개사 최다연, 중개 업력 7년, 2026년 설립, 1인 사무소)",
    "주소: 충남 아산시 둔포면 아산밸리중앙로 58-5, 1층 / 전화 010-2977-8542 / 중개사무소 등록번호 44200-2026-00072",
    "주력: 아산·평택·지방 아파트 매매·전세·월세, 분양권 투자상담, 공인중개사 공동중개. 둔포 이지더원 1~9단지(5,624세대) 주력",
    "유튜브 '내집마련멘토', 네이버 블로그 운영. 슬로건 '좋은 집, 좋은 인연' / '내 집 마련의 시작, 믿을 수 있는 부동산 파트너'"
  ].join("\n");

  var RULES = [
    "작성 원칙:",
    "- 톤은 전문적이고 신뢰감 있게. 과장·단정 금지('무조건 오른다', '최고의 투자처' 같은 표현 쓰지 않음).",
    "- 수익·가격 상승을 보장하거나 예측을 단정하지 않는다. 투자 판단은 고객 본인이 한다는 관점을 지킨다.",
    "- 확인되지 않은 시세·통계·정책 수치를 지어내지 않는다. 구체 숫자가 필요하면 '[최신 시세 확인 필요]'처럼 대괄호로 표시해 대표가 채우게 한다.",
    "- 법령으로 정해진 일반 기준(중개보수 상한 요율, 신고 기한 등)은 써도 되지만, 바뀔 수 있으니 확인을 권한다.",
    "- 세금·대출·법률은 일반 정보로만 쓰고 전문가(세무사·은행·법무사) 확인을 권한다.",
    "- 한국어 맞춤법을 지키고 문장을 짧고 명확하게 쓴다."
  ].join("\n");

  async function callClaude(opts) {
    var key = getKey();
    if (!key) throw new Error("API 키를 먼저 입력해 주세요.");
    var body = {
      model: MODEL,
      max_tokens: 16000,
      output_config: { effort: opts.effort || "medium", format: { type: "json_schema", schema: opts.schema } },
      fallbacks: "default",
      system: opts.system,
      messages: [{ role: "user", content: opts.prompt }]
    };
    var res;
    try {
      res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": key,
          "anthropic-version": "2026-10-21",
          "anthropic-beta": "server-side-fallback-2026-07-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify(body)
      });
    } catch (e) {
      throw new Error("인터넷 연결을 확인해 주세요. (" + e.message + ")");
    }
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
      var msg = (data.error && data.error.message) || ("HTTP " + res.status);
      if (res.status === 401) msg = "API 키가 올바르지 않습니다. 키를 다시 확인해 주세요.";
      else if (res.status === 429) msg = "요청이 많아 잠시 제한되었습니다. 1분 뒤 다시 시도해 주세요.";
      else if (res.status === 402 || /credit|balance/i.test(msg)) msg = "API 크레딧이 부족합니다. console.anthropic.com 에서 결제 정보를 확인해 주세요.";
      else if (res.status >= 500) msg = "Claude 서버가 일시적으로 응답하지 않습니다. 잠시 뒤 다시 시도해 주세요.";
      throw new Error(msg);
    }
    if (data.stop_reason === "refusal") throw new Error("이 주제로는 글을 만들 수 없다는 응답을 받았습니다. 주제를 바꿔 다시 시도해 주세요.");
    if (data.stop_reason === "max_tokens") throw new Error("글이 너무 길어 중간에 끊겼습니다. 분량을 줄여 다시 시도해 주세요.");
    var text = (data.content || []).filter(function (b) { return b.type === "text"; }).map(function (b) { return b.text; }).join("");
    try { return JSON.parse(text); } catch (e) { throw new Error("결과를 읽지 못했습니다. 다시 시도해 주세요."); }
  }

  // API 키 입력 상자 연결
  function bindKeyBox() {
    var input = document.getElementById("apiKey"), save = document.getElementById("saveKey"),
        clear = document.getElementById("clearKey"), state = document.getElementById("keyState"), box = document.getElementById("keyBox");
    if (!input) return;
    function refresh() {
      var k = getKey();
      state.textContent = k ? "저장됨 (…" + k.slice(-4) + ")" : "저장된 키 없음";
      state.className = "font-label text-label-md " + (k ? "text-success" : "text-on-surface-variant");
      if (k && box) box.removeAttribute("open");
    }
    save.onclick = function () { var v = input.value.trim(); if (!v) return; setKey(v); input.value = ""; refresh(); };
    clear.onclick = function () { setKey(""); refresh(); if (box) box.setAttribute("open", ""); };
    refresh();
  }

  function setBusy(btn, busy, label) {
    btn.disabled = busy;
    btn.dataset.label = btn.dataset.label || btn.innerHTML;
    btn.innerHTML = busy ? '<span class="material-symbols-outlined animate-spin" aria-hidden="true">progress_activity</span>' + (label || "만드는 중… (30초~1분)") : btn.dataset.label;
    btn.classList.toggle("opacity-60", busy);
  }

  window.NM = { callClaude: callClaude, COMPANY: COMPANY, RULES: RULES, bindKeyBox: bindKeyBox, setBusy: setBusy, getKey: getKey };
})();
