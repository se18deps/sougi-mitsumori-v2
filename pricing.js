/*
 * 葬儀見積もりシミュレーター 料金データ
 * 出典: 請求書Excel（ホール葬30〜150プラン、直葬8・12プラン）2026-12-04 読み取り
 * 金額はすべて税込（円）。会員の会場使用料（memberFree）は無料。enabled:false の項目は画面に出しません。
 * 画面（index.html）はこのデータだけを見て計算するので、料金改定はこのファイルの修正だけで済みます。
 * image には写真のパス（index.html から見た相対パス。例: "img/hall50.jpg"）を入れます。空なら写真なしで表示します。
 * 写真は img フォルダにあり、プラン 720×288、形式・納棺 640×360、項目 320×240 に揃えています。
 * 将来アプリ化する際は、この FUNERAL_PRICING の中身をそのまま JSON として使えます。
 */
window.FUNERAL_PRICING = {
  version: "2026-12-04",
  // ルピナス安らぎ会の入会案内ページ（①の「会員とは？」とお見積結果の入会ボタンのリンク先）
  membershipUrl: "https://www.lupinushall.com/%E3%81%8A%E8%91%AC%E5%BC%8F%E8%B2%BB%E7%94%A8%E3%81%8C%E3%81%8A%E5%AE%89%E3%81%8F%E3%81%AA%E3%82%8B%E3%81%8A%E5%BE%97%E3%81%AA%E4%BC%9A%E5%93%A1%E5%88%B6%E5%BA%A6-%E3%83%AB%E3%83%94%E3%83%8A%E3%82%B9%E5%AE%89%E3%82%89%E3%81%8E%E4%BC%9A/",
  // お見積結果の相談ボタン。mail 宛に見積もり内容入りのメールを作成、phone に電話をかけます
  contact: { email: "lupinusstaff@gmail.com", phone: "0120-117-628" },
  // 安らぎ会の会員制度（2026-12-20 会社回答）
  // joinFee: 通常の入会金。campaign に期間と金額を入れると、その期間だけ入会金が変わります（例: { fee: 5000, from: "2027-01-01", until: "2027-03-31", label: "春の入会キャンペーン" }）
  membership: {
    joinFee: 10000,
    campaign: null,
    terms: ["ご利用まで有効期限はありません", "一回のご利用で会員資格は終了します", "会員ご本人から3親等までのご親族に適用できます"]
  },
  memberDiscountRate: 0.2,          // 安らぎ会会員：葬儀一式Aのみ2割引
  taxRates: { A: 0.10, B: 0.10, C: 0.08 }, // その他分（立替）は請求書の税計算の対象外

  formats: [
    { id: "hall",   label: "ホール葬", image: "img/format-hall.jpg", note: "ルピナスホールでお通夜・ご葬儀を行います" },
    { id: "direct", label: "直葬",     image: "img/format-direct.jpg", note: "お通夜・告別式を行わず、火葬のみでお見送りします" },
    // 一日葬：ホール葬のプランを使い、お通夜を行わない形式。料金はホール葬（二日葬）と同額
    // baseFormat: どの形式のプランと項目を使うか / hideItems: この形式では表示しない項目
    { id: "oneday", label: "一日葬", baseFormat: "hall", image: "img/hall40.jpg", note: "お通夜を行わず、一日でご葬儀・告別式を行います",
      hideItems: ["giftWake", "bentoWake", "hallPrev"],
      defaults: { hall7th: false },  // 一日葬では初七日の会場使用料を最初は含めない
      priceNote: "当社では一日葬の場合も、事前の式場準備やご安置などが必要となるため、基本プラン料金は二日葬と同額です。\n※24時間安置のため" }
  ],

  /*
   * guests.recommended: 推奨人数（提案画面で超過の注意を出す目安）
   * guests.capacity: 最大人数の目安（2026-12-20 会社回答。会館により異なる）。null は未設定で判定しません
 * 会館ごとの対応プランは halls を参照
 * 比較表用（空欄の項目は表示しません。内容が決まったら入れてください）:
 *   altar: 祭壇の規模 / flowers: 生花の量 / recommendedFor: おすすめするお客様
   */
  plans: [
    // テスト追加（2026-12-06）：家族葬30プランの内容＋寺院対応費込み。料金は30プランと同じ仮置き
    { id: "family30", enabled: false, guests: { recommended: 10, capacity: 20 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "ルピナス家族会館専用30プラン", tagline: "寺院を呼べる家族葬最安値", badge: "", image: "img/hall30.jpg",  guestGuide: "※会葬者10名程度", price: 330000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式","寺院対応（御本尊・仏具一式・焼香設備）"] },
    { id: "hall30",  guests: { recommended: 10, capacity: 20 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "家族葬30プラン", tagline: "少人数でのお別れ", badge: "", image: "img/hall30.jpg",  guestGuide: "※会葬者10名程度", price: 330000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall40",  guests: { recommended: 20, capacity: 30 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "家族葬40プラン", tagline: "一般的な家族葬", badge: "好評！", image: "img/hall40.jpg",  guestGuide: "※会葬者20名程度", price: 440000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall50",  guests: { recommended: 30, capacity: 50 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "家族葬50プラン", tagline: "ゆったりした家族葬", badge: "推奨！", image: "img/hall50.jpg",  guestGuide: "※会葬者30名程度", price: 550000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall60",  guests: { recommended: 50, capacity: 60 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "お葬式60プラン", tagline: "一般的なお葬式", badge: "", image: "img/hall60.jpg",  guestGuide: "※会葬者50名程度", price: 660000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall70",  guests: { recommended: 60, capacity: 80 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "お葬式70プラン", tagline: "お花の多いお葬式", badge: "", image: "img/hall70.jpg",  guestGuide: "※会葬者60名程度", price: 770000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall80",  guests: { recommended: 60, capacity: 100 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "お葬式80プラン", tagline: "ゆったりしたお葬式", badge: "", image: "img/hall80.jpg",  guestGuide: "※会葬者60名程度", price: 880000,  includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式"] },
    { id: "hall100", guests: { recommended: 80, capacity: 120 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "お葬式100プラン", tagline: "お花のラインが際立つお葬式", badge: "", image: "img/hall100.jpg", guestGuide: "※会葬者80名程度", price: 1100000, includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式","メモリアルメッセージ"] },
    { id: "hall150", guests: { recommended: 100, capacity: 120 }, altar: "", flowers: "", recommendedFor: "", format: "hall",   name: "お葬式150プラン", tagline: "最上級花祭壇でのお葬式", badge: "", image: "img/hall150.jpg", guestGuide: "※会葬者100名程度", price: 1650000, includes: ["祭壇","祭壇生花","お棺","布団","納棺用具","役所手続","線香","ローソク","儀式進行","骨箱","アルバム","後飾り一式","メモリアルメッセージ"] },
    { id: "direct8", guests: { recommended: 5, capacity: null }, altar: "", flowers: "", recommendedFor: "", format: "direct", name: "直葬8プラン", tagline: "小さい火葬式", badge: "", image: "img/direct8.jpg",   guestGuide: "※会葬者5名程度", price: 88000,   includes: ["お棺","布団","納棺用具","役所手続","骨箱"] },
    { id: "direct12",guests: { recommended: 10, capacity: null }, altar: "", flowers: "", recommendedFor: "", format: "direct", name: "直葬12プラン", tagline: "お見送り火葬式（面会あり）", badge: "", image: "img/direct12.jpg",  guestGuide: "※会葬者10名程度", price: 132000,  includes: ["お棺","布団","納棺用具","役所手続","骨箱","線香","ローソク","花束（棺の上）"] }
  ],

  /*
   * 追加項目
   * section: "B" 葬儀その他（10%）/ "C" 軽減税率（8%）/ "other" その他分（立替・税計算外）
   * formats: どの形式で選べるか / plans: 特定プランのみ（省略時は全プラン）
   * saving: 「費用を抑えるための見直し候補」に出すときの説明（見積もりに含まれている場合だけ表示）
 * input: "check" 有無 / "qty" 個数・日数 / "people" 人数連動 / "choice" 択一
   * default: 初期値（check は true/false、qty は数）
   */
  items: [
    { id: "transport1", section: "B", formats: ["hall","direct"], step: "care", label: "ご遺体搬送（病院など → 会館）", image: "img/transport.jpg", unitPrice: 19943, input: "check", default: true,  hint: "早朝・昼間・夜間・深夜とも距離10キロまでの同額を目安として計算しています" },
    { id: "transport2", section: "B", formats: ["hall"],          step: "care", label: "ご遺体搬送（ご自宅 → 会館）",   unitPrice: 19943, input: "check", default: false, hint: "一度ご自宅へお帰りになる場合" },
    { id: "dryice",     section: "B", formats: ["hall","direct"], step: "care", label: "ドライアイス", image: "img/dryice.jpg", unitPrice: 8800, input: "qty", unit: "日分", priceNote: "季節により変動あり", default: 2, max: 7 },
    { id: "deodorant",  section: "B", formats: ["hall","direct"], step: "care", label: "脱臭パック", image: "img/deodorant.jpg", unitPrice: 6600, input: "check", default: true },
    { id: "futon",      section: "B", formats: ["hall","direct"], step: "care", label: "布団使用料", unitPrice: 3300, input: "check", default: true, enabled: false },
    { id: "amenity",    section: "B", formats: ["hall","direct"], step: "care", label: "アメニティ", unitPrice: 1100, input: "check", default: true, enabled: false },

    { id: "encoffin", saving: "通常の納棺の場合は追加料金なし", section: "B", formats: ["hall","direct"], step: "encoffin", label: "納棺の方法", input: "choice", default: "none",
      choices: [
        { id: "none",  label: "通常の納棺（プランに含む）", unitPrice: 0 },
        { id: "biso",  label: "美装納棺", image: "img/biso.jpg", unitPrice: 44000, hint: "お顔やお身体を整えてから納棺します" },
        { id: "yukan", label: "湯灌納棺", image: "img/yukan.jpg", unitPrice: 77000, hint: "湯灌でお身体を清めてから納棺します" }
      ] },

    { id: "hallPrev",   section: "B", formats: ["hall"],   step: "venue", label: "会場使用料（通夜前日より利用）", unitPrice: 22000, input: "check", default: false },
    { id: "hallMain",   section: "B", formats: ["hall"],   step: "venue", label: "会場使用料（通夜・葬儀）", image: "img/venue.jpg", unitPrice: 55000, input: "fixed", default: true, memberFree: true, hint: "安らぎ会会員は会員サービスで無料" },
    { id: "hall7th", saving: "お寺で七日後に行う場合など", section: "B", formats: ["hall"],   step: "venue", label: "会場使用料（初七日）", unitPrice: 11000, input: "check", default: true },
    { id: "keep24",     section: "B", formats: ["direct"], step: "venue", label: "会場使用料（24時間ご遺体お預かり）", unitPrice: 22000, input: "check", default: true, memberFree: true, hint: "安らぎ会会員は会員サービスで無料" },
    { id: "hearseHall", section: "B", formats: ["hall"],   step: "venue", label: "霊柩車（洋型タイプ）", image: "img/hearse.jpg", unitPrice: 38500, input: "check", default: true },
    { id: "hearseDir",  section: "B", formats: ["direct"], step: "venue", label: "斎場までの霊柩車", image: "img/hearse.jpg", unitPrice: 38500, input: "check", default: true },
    // 供物生花（2026-12-20 追加）。1対あたりの金額。ホール葬・一日葬は0〜5対、直葬は0〜3対
    { id: "flowerStd", image: "img/flower-std.jpg", saving: "祭壇のお花で十分な場合など", section: "B", formats: ["hall","direct"], step: "venue", group: "flowers", label: "生花1対（通常タイプ）", unitPrice: 22000, input: "qty", unit: "対", default: 0, max: 5, maxByFormat: { direct: 3 } },
    { id: "flowerL", image: "img/flower-l.jpg", saving: "祭壇のお花で十分な場合など", section: "B", formats: ["hall","direct"], step: "venue", group: "flowers", label: "生花大1対（色花多め）", unitPrice: 33000, input: "qty", unit: "対", default: 0, max: 5, maxByFormat: { direct: 3 } },
    { id: "flowerSp", image: "img/flower-sp.jpg", saving: "祭壇のお花で十分な場合など", section: "B", formats: ["hall","direct"], step: "venue", group: "flowers", label: "生花特1対（胡蝶蘭入）", unitPrice: 55000, input: "qty", unit: "対", default: 0, max: 5, maxByFormat: { direct: 3 } },
    { id: "portrait", saving: "あらかじめご自身でご準備されている場合など", section: "B", formats: ["hall","direct"], step: "venue", label: "遺影写真（額・リボン付き）", image: "img/portrait.jpg", unitPrice: 25300, input: "check", default: true },

    { id: "giftWake", image: "img/gift-wake.jpg", saving: "身内だけなので必要ない場合など", section: "C", formats: ["hall"],          step: "guests", label: "通夜会葬御礼品", input: "people", people: "wake",    options: "gifts", default: "none" },
    { id: "giftFuneral", image: "img/gift-funeral.jpg", saving: "身内だけなので必要ない場合など", section: "C", formats: ["hall","direct"], step: "guests", label: "葬儀会葬御礼品", input: "people", people: "funeral", options: "gifts", default: "none" },
    { id: "letter", image: "img/letter.jpg", saving: "身内だけなので必要ない場合など", section: "B", formats: ["hall","direct"], step: "guests", label: "会葬礼状", unitPrice: 88, input: "people", people: "all", options: "letters", default: "none", plainLabel: true },

    { id: "crematorium", section: "other", formats: ["hall","direct"], step: "other", label: "呉市斎場使用料", input: "choice", default: "kure",
      choices: [
        { id: "kure",  label: "呉市斎場使用料（故人の住民票が呉市の場合）",     unitPrice: 21000 },
        { id: "other", label: "呉市斎場使用料（故人の住民票が呉市以外の場合）", unitPrice: 72000 }
      ] },
    { id: "bentoWake", image: "img/bento-wake.jpg", saving: "身内だけなので必要ない場合など", section: "other", formats: ["hall"],          step: "other", label: "通夜弁当", input: "qty", unit: "個", default: 0, max: 100, options: "bento", optionDefault: "bento1620" },
    { id: "bentoFuneral", image: "img/bento-funeral.jpg", saving: "身内だけなので必要ない場合など", section: "other", formats: ["hall","direct"], step: "other", label: "葬儀弁当", input: "qty", unit: "個", default: 0, max: 100, options: "bento", optionDefault: "bento1620" },
    { id: "bus", image: "img/bus.jpg", saving: "身内の車で斎場に行く場合など", section: "other", formats: ["hall","direct"], step: "other", label: "貸切マイクロバス", unitPrice: 42000, input: "qty", unit: "台", default: 0, max: 3 },
    { id: "taxi", image: "img/taxi.jpg", saving: "身内の車で斎場に行く場合など", section: "other", formats: ["hall","direct"], step: "other", label: "貸切タクシー", unitPrice: 22000, input: "qty", unit: "台", default: 0, max: 5 },
    { id: "temple",      section: "B", formats: ["hall"], plans: ["hall30"], step: "other", label: "寺院対応費（御本尊・仏具一式・焼香設備・儀式進行）", unitPrice: 55000, input: "check", default: false, hint: "家族葬30プランは和室でのお別れルーム葬のため、ご希望の場合のみお選びください。\n※お布施は含まれておりません" }
  ],

  /*
   * 商品の選択肢。section を持つものは、その商品の税区分で計上します
   * （食品は軽減税率8%の C、タオルなど食品以外は10%の B）。
   */
  options: {
    letters: [
      { id: "none",     label: "会葬礼状なし", unitPrice: 0 },
      { id: "letter88", label: "会葬礼状",     unitPrice: 88 }
    ],
    gifts: [
      { id: "none",       label: "会葬品なし",                     unitPrice: 0 },
      { id: "towel660",   label: "フェイスタオル",                 unitPrice: 660,  section: "B" },
      { id: "komeda864",  label: "コメダコーヒークッキーセット",   unitPrice: 864,  section: "C" },
      { id: "komeda1080", label: "コメダコーヒークッキーセット",   unitPrice: 1080, section: "C" },
    ],
    bento: [1620, 2700, 3780].map(p => ({ id: "bento" + p, label: "仕出弁当", unitPrice: p }))
  },

  // 会館ごとの対応プラン（2026-12-20 会社回答。最大人数は考慮していません）
  halls: [
    { name: "ルピナスホール阿賀",   plans: ["hall30","hall40","hall50","hall60","hall70","hall80","hall100","hall150"] },
    { name: "ルピナスホール呉本通", plans: ["direct8","direct12","hall30","hall40","hall50","hall60","hall70","hall80","hall100","hall150"] },
    { name: "ルピナスホール焼山",   plans: ["direct8","direct12","hall30","hall40","hall50","hall60","hall70","hall80","hall100","hall150"] },
    { name: "ルピナス新広",         plans: ["hall30","hall40","hall50","hall60","hall70","hall80","hall100","hall150"] },
    { name: "ルピナス家族会館",     plans: ["direct8","direct12","hall30","hall40"] }
  ],

  guestDefaults: { hall: { wake: 30, funeral: 30 }, direct: { wake: 0, funeral: 0 } }
};
