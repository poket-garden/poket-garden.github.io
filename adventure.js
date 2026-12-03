Object.assign(globalThis.GardenMessages, {
  "개발자 후원하기": ["Support the developer", "開発者を応援", "支持开发者"],
  "후원 준비 중 · 지금은 개발자 GitHub로 연결돼요.": ["Sponsorships are coming soon. For now, this opens the developer’s GitHub profile.", "スポンサー受付は準備中です。現在は開発者のGitHubが開きます。", "赞助功能筹备中，暂时跳转到开发者的 GitHub 主页。"],
  "메가레쿠쟈": [
    "Mega Rayquaza",
    "メガレックウザ",
    "超级烈空坐"
  ],
  "메가리자몽X": [
    "Mega Charizard X",
    "メガリザードンX",
    "超级喷火龙X"
  ],
  "거다이맥스 팬텀": [
    "Gigantamax Gengar",
    "キョダイマックスゲンガー",
    "超极巨化耿鬼"
  ],
  "기술을 고르고 상점과 모닥불을 거쳐 메가진화·거다이맥스 보스 84종에 도전하세요.": [
    "Choose moves, visit shops and rest at campfires on your way to one of 84 Mega or Gigantamax bosses.",
    "技を選び、お店やたき火で準備を整えよう。待ち受けるボスはメガシンカとキョダイマックス合わせて84種類。",
    "选择招式，沿途逛商店、在篝火旁休整，挑战 84 种超级进化和超极巨化首领。"
  ],
  "진행 상황은 앱과 별도로 저장돼요. 1.x 사용자는 이 페이지에서 2.0을 한 번 설치해 주세요. 이후에는 앱에서 업데이트를 확인할 수 있어요.": [
    "Your save lives separately from the app. On 1.x, install 2.0 from this page once. Future updates are available in the app.",
    "セーブデータはアプリとは別に保存されます。1.xの方はこのページから2.0を一度インストールしてください。以降はアプリ内で更新できます。",
    "存档独立保存。使用 1.x 的玩家请先从本页安装 2.0，之后即可在应用内检查更新。"
  ],
  "Claude Code와 Codex에서 쓴 토큰이": [
    "Use tokens in Claude Code or Codex",
    "Claude CodeやCodexで使ったトークンが",
    "在 Claude Code 或 Codex 中使用的 token"
  ],
  "포켓몬의 경험치와 포획권으로 쌓여요.": [
    "to earn XP and catch tickets.",
    "ポケモンの経験値と捕獲チケットに。",
    "会转化为宝可梦经验值和捕捉券。"
  ],
  "5만 토큰마다": [
    "Every 50K tokens",
    "5万トークンごとに",
    "每 5 万 token"
  ],
  "30만 토큰마다": [
    "Every 300K tokens",
    "30万トークンごとに",
    "每 30 万 token"
  ],
  "포획권 1장": [
    "1 catch ticket",
    "捕獲チケット1枚",
    "1 张捕捉券"
  ],
  "친구와 떠나는 60곳의 탐사": [
    "Explore 60 places together",
    "仲間と巡る60のエリア",
    "和伙伴探索 60 个地区"
  ],
  "탐사를 떠나고 평소처럼 작업하세요. 토큰이 쌓이면 친구들이 다음 구간으로 나아가요.": [
    "Send your Pokémon out and get back to work. As you use tokens, they move on to the next leg of their journey.",
    "探検に送り出したら、いつも通り作業を。トークンがたまると仲間が次の区間に進みます。",
    "派伙伴出发后，照常工作就好。随着 token 累积，伙伴们会进入下一段旅程。"
  ],
  "기념품 3종을 하나씩 써서 풀숲을 흔들어 보세요. 그 지역에 사는 포켓몬과 함께라면 색이 다른 친구를 만날 확률이 올라가요.": [
    "Spend one of each souvenir to check the tall grass. Bring a local Pokémon for better odds of finding a Shiny.",
    "3種類のおみやげを1つずつ使って草むらへ。その土地にすむポケモンと一緒なら、色違いに出会う確率がアップ。",
    "消耗三种纪念品各一个，去草丛里看看。带上当地栖息的宝可梦，遇到异色宝可梦的概率更高。"
  ],
  "탐사 중 만난 색이 다른 피카츄": [
    "A Shiny Pikachu on an expedition",
    "探検で出会った色違いのピカチュウ",
    "探索时遇到的异色皮卡丘"
  ],
  "매주 바뀌는 위클리 레이드": [
    "A new raid every week",
    "週替わりのレイドに挑戦",
    "每周挑战全新团体战"
  ],
  "레이드에서 올린 레벨과 기술은 정원에 영향을 주지 않아요.": [
    "Levels and moves stay in the raid. Your garden team stays as you left it.",
    "レイドで上げたレベルや覚えた技は、庭には引き継がれません。",
    "团体战中的等级和招式不会影响花园里的伙伴。"
  ]
});
document.addEventListener('DOMContentLoaded', () => {
 const arena = document.querySelector('.arena');
 const buttons = document.querySelectorAll('[data-boss]');
 for (const button of buttons) button.addEventListener('click', () => {
  for (const pick of buttons) pick.setAttribute('aria-pressed', String(pick === button));
  arena.classList.toggle('max', button.dataset.boss === '94-gigantamax');
  arena.querySelector('img').src = 'assets/' + button.dataset.boss + '.webp';
  arena.querySelector('strong').textContent = button.textContent;
 });
});
