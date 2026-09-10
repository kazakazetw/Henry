// ============================================================
// 價格・條件設定檔：日文版 index.html 與中文版 index.zh-TW.html 共用。
// 改這裡就會同時反映到兩個語言版本；{ ja, zh } 代表兩種語言各自的文字。
// ============================================================
const CONFIG = {
  version: "v2.0（2026-09-10）",
  eventName: {
    ja: "福岡バイオコミュニティ 海外商談会 in 台北（2026.9.10）",
    zh: "福岡生技社群 海外商談會 in 台北（2026.9.10）",
  },
  validUntil: "2026年10月31日",

  // テスト販売パッケージ（3ヶ月・一括・税別）
  priceRegular: "480,000",
  priceSpecial: "380,000",

  // 販売手数料（純売上に対する段階制・月間出荷件数ベース）
  commission: [
    { range: "1〜150 件", rate: "32%" },
    { range: "151〜300 件", rate: "31%" },
    { range: "301〜500 件", rate: "29%" },
    { range: "500 件以上", rate: "27%" },
  ],

  // 食品・化粧品 法規対応オプション（税別・〜）
  optionPriceFrom: "120,000",

  // テスト後：年間EC運営契約の年間運営費レンジ（通常価格ベース）
  annualFeeRange: "NT$108,000 〜 238,000",

  // 連絡先
  companyName: { ja: "潮風間家居有限公司（KAZAKAZE）", zh: "潮風間家居有限公司（KAZAKAZE）" },
  contactName: { ja: "林 政宏（Lin Cheng-Hung）", zh: "林政宏（Lin Cheng-Hung）" },
  contactEmail: "[メールアドレスを入力]",
  contactNote: { ja: "日本語でお問い合わせいただけます", zh: "可以日文聯繫" },
};

function applyConfig(lang) {
  const pick = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? "") : (v ?? "");
  document.querySelectorAll("[data-cfg]").forEach(el => { el.textContent = pick(CONFIG[el.dataset.cfg]); });
  const t = document.getElementById("commTable");
  if (t) t.innerHTML = CONFIG.commission.map(r => `<tr><td>${r.range}</td><td>${r.rate}</td></tr>`).join("");
}
