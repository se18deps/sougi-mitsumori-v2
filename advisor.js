/*
 * 「わが家に合ったお葬式がわかる、かんたん5つの質問」の設定
 * 質問文・選択肢・判定ルール・提案文はこのファイルだけで変更できます。
 * 金額は pricing.js から計算するので、ここには金額を書きません。
 */
window.FUNERAL_ADVISOR = {
  title: "わが家に合ったお葬式がわかる、かんたん5つの質問",

  // 匿名の回答データの送り先（URL）。空なら送信しません。保存先が決まったら設定します。
  analytics: { endpoint: "https://script.google.com/macros/s/AKfycbwUWKrGqsYZjHycqVJNRLDUCC6DentWgf_m7G4BDa-vHWumjox6bhSlEt5PCCUalpUI/exec" },

  // 入口（トップ画面）
  home: {
    heading: "どのようなお葬式をお考えですか？",
    lead: "ご家族に合ったお葬式と、必要な費用を分かりやすくご案内いたします。",
    noInput: "お名前・電話番号・メールアドレスの入力は不要です。",
    advisor: { title: "自分たちに合ったお葬式を知りたい", sub: "かんたん5つの質問からご提案します（30秒〜1分）" },
    simulator: { title: "葬儀費用を自分で計算したい", sub: "プランと項目を選んで、お見積もりを試算できます" },
    urgent: { title: "お急ぎの方・ご逝去された方", sub: "お電話ください。お迎えについてご案内いたします" }
  },

  questions: [
    { id: "scope", title: "どなたと一緒にお見送りしたいですか？", type: "single",
      choices: [
        { id: "close",   label: "ごく身近なご家族だけで" },
        { id: "family",  label: "ご家族・ご親族を中心に" },
        { id: "friends", label: "親しかったご友人にも来てほしい" },
        { id: "wide",    label: "お世話になった方々にも広く来てほしい" },
        { id: "undecided", label: "まだ決めていない" }
      ] },
    { id: "people", title: "何名くらいでのお見送りをお考えですか？", note: "ご家族を含む人数です。あとから変更できます。", type: "single",
      // guests: 見積もりに使う人数の目安 / hallPlan: 二日葬の場合に基準とするプラン
      choices: [
        { id: "p5",   label: "1〜5名",   guests: 5,  hallPlan: "hall30" },
        { id: "p10",  label: "6〜10名",  guests: 10, hallPlan: "hall30" },
        { id: "p20",  label: "11〜20名", guests: 20, hallPlan: "hall40" },
        { id: "p30",  label: "21〜30名", guests: 30, hallPlan: "hall50" },
        { id: "p50",  label: "31〜50名", guests: 50, hallPlan: "hall60" },
        { id: "p51",  label: "51名以上", guests: 60, hallPlan: "hall70" },
        { id: "unknown", label: "まだ分からない", guests: 20, hallPlan: "hall40" }
      ] },
    { id: "style", title: "どのようなお別れの時間を過ごしたいですか？", type: "single",
      // kind: 内部で判定する葬儀形式
      choices: [
        { id: "twoday",  label: "お通夜とお葬式を行い、ゆっくりお別れしたい", kind: "twoday", image: "img/format-hall.jpg" },
        { id: "oneday",  label: "お葬式を一日で行いたい", kind: "oneday", image: "img/hall40.jpg" },
        { id: "farewell",label: "儀式は控えめにして、お花を手向ける時間を持ちたい", kind: "farewell", image: "img/style-farewell.jpg" },
        { id: "direct",  label: "儀式を行わず、火葬を中心にしたい", kind: "direct", image: "img/format-direct.jpg" },
        { id: "consult", label: "どのような方法がよいか相談したい", kind: "consult", image: "img/style-consult.jpg" }
      ] },
    { id: "values", title: "お葬式で特に大切にしたいことは何ですか？", note: "2つまでお選びいただけます。", type: "multi", max: 2,
      choices: [
        { id: "cost",     label: "できるだけ費用を抑えたい" },
        { id: "time",     label: "家族だけでゆっくりお別れしたい" },
        { id: "flowers",  label: "お花をたくさん飾ってあげたい" },
        { id: "personal", label: "故人らしいお葬式にしたい" },
        { id: "tradition",label: "宗教や昔ながらのしきたりを大切にしたい" },
        { id: "burden",   label: "家族や親族の負担を減らしたい" },
        { id: "hospitality", label: "参列してくださる方へのおもてなしを大切にしたい" },
        { id: "entrust",  label: "何も分からないので、お任せしたい" }
      ] },
    // max: 「◯万円未満」の上限。概算総額がこの金額と同額以上なら予算外として扱います
    { id: "budget", title: "お葬式の費用について、どのようにお考えですか？", type: "single", skippable: true,
      note: "ご希望のご予算に合わせて、無理のないお葬式をご提案いたします。ご予算がお決まりでなくてもご安心ください。",
      // max: 上限の目安（円）。表示金額は予算の回答で変わりません
      choices: [
        { id: "b30",  label: "30万円未満", max: 300000 },
        { id: "b50",  label: "30〜50万円未満", max: 500000 },
        { id: "b70",  label: "50〜70万円未満", max: 700000 },
        { id: "b100", label: "70〜100万円未満", max: 1000000 },
        { id: "b100p",label: "100万円以上" },
        { id: "content", label: "金額よりも希望する内容を優先したい" },
        { id: "suggest", label: "相場が分からないので提案してほしい" }
      ] }
  ],

  // 二日葬のプランの並び（安い順）。「費用を抑えた」「充実させた」は前後のプランを使います
  hallLadder: ["hall30", "hall40", "hall50", "hall60", "hall70", "hall80", "hall100", "hall150"],

  /*
   * 大切にしたいこと → 提案文
   * included: 見積もりに含まれる内容として出す文（条件を満たすときだけ）
   * suggest: 追加のご提案・ご相談として出す文（見積もりには含まれません）
   * 条件は index.html の valueReason() で、選んだプランに実際に含まれる品目（pricing.js の includes）から判定します
   */
  valueTexts: {
    cost:      { included: "必要なものを中心にした、無理のない構成" },
    time:      { included: "ご家族で落ち着いて過ごせる時間", includedMeet: "ご面会の時間を持てる（面会ありのプラン）", suggest: "ご家族でゆっくり過ごす時間の取り方は、スタッフにご相談ください" },
    flowers:   { includedAltar: "故人様をお花で囲んでお見送りできる生花祭壇", includedBouquet: "棺の上の花束で、お花を手向けてお見送りできる", suggest: "お花を増やしたい場合は、供物生花の追加や、お花の多いプランへの変更ができます" },
    personal:  { included: "思い出コーナーや、故人様がお好きだった音楽を流す演出に、どのプランでも対応できる", suggest: "思い出コーナーや音楽の演出は、ご希望をスタッフにお聞かせください" },
    tradition: { included: "儀式進行が含まれ、しきたりに沿ったお式を行える", suggest: "宗教儀礼やご寺院の手配をご希望の場合はご相談ください（お布施は含まれておりません）" },
    burden:    { included: "役所手続きの代行が含まれ、ご家族のご負担を減らせる" },
    hospitality: { included: "参列の方への会葬御礼品と会葬礼状を見積もりに含めている", suggest: "お料理（仕出弁当）は詳細見積もりで追加できます" },
    entrust:   { included: "迷われても安心な、標準的な内容" }
  },

  // 人数が推奨人数・収容上限を超える場合の案内
  overGuests: {
    plan: "ご希望の人数が、このプランの想定人数（{n}名程度）を超えています。",
    capacity: "より大きなプランや会場について、スタッフがご案内いたします。", // 最大人数の目安を超えた場合に付け足す（人数は表示しません）
    directPlan: "ご希望の人数が、このプランの想定人数（{n}名程度）を超えています。10名程度までは直葬12プランがおすすめです。",
    directLimit: 10, // 直葬でこの人数を超えると個別相談を案内
    direct: "ご希望の人数でのお見送りについては、会場や火葬場の利用条件を確認する必要があります。ご希望に近いお見送り方法をスタッフがご案内いたします。"
  },

  // 一日葬と二日葬の比較（折りたたみ表示）。金額は pricing.js から表示します
  dayCompare: [
    ["お通夜", "あり", "なし"],
    ["葬儀・告別式", "あり", "あり"],
    ["基本料金", "{price}", "二日葬と同額（{price}）\n※24時間安置のため"],
    ["会場使用料", "{venue}", "二日葬と同額（{venue}）\n※24時間安置のため"],
    ["通夜の御礼品", "通夜の参列人数分（ご希望の場合）", "なし"],
    ["通夜の飲食費", "通夜弁当など（ご希望の場合）", "なし"],
    ["お別れの時間", "お通夜と葬儀の2日間", "葬儀当日の1日"]
  ],

  // 会葬御礼品の注釈
  giftNote: "会葬御礼品の配り方や数量は、ご相談の際に調整できます。",

  // 安らぎ会（会員の確認）
  member: {
    question: "安らぎ会の会員ですか？",
    scope: "会員特典は、会員ご本人から3親等までのご親族のお葬式に適用できます。",
    status: [
      { id: "self",     label: "本人が会員" },
      { id: "relative", label: "親族に会員がいる" },
      { id: "no",       label: "会員ではない" },
      { id: "unknown",  label: "分からない" }
    ],
    purposeQuestion: "今回のお見積もりについてお聞かせください",
    purpose: [
      { id: "pre",      label: "将来に備えた見積もり" },
      { id: "deceased", label: "すでにご逝去されている" },
      { id: "skip",     label: "回答せずに進む" }
    ],
    relativeNote: "3親等以内のご親族が会員の場合に、会員価格が適用されます。",
    refNote: "会員価格は、ご本人または3親等以内のご親族が会員の場合の参考価格です。",
    joinConsult: "入会について相談する"
  },

  // 全プラン共通のサービス紹介（スタッフの対応など）。items が空なら表示しません
  commonService: { title: "すべてのプランに共通するサービス", items: [] },

  // 回答データの統計利用の説明（url が空ならリンクは出しません）
  privacy: {
    text: "ご回答は、個人を特定できない形で集計し、サービスの改善に利用します。お名前や連絡先は記録しません。",
    linkLabel: "プライバシーポリシー",
    url: "https://www.lupinushall.com/j/privacy"
  },

  // 形式ごとの提案文
  kinds: {
    twoday:  { label: "お通夜とお葬式を行う家族葬", reason: "お通夜からお葬式まで、ゆっくりと過ごせる時間" },
    oneday:  { label: "一日で行うお葬式", reason: "お通夜を行わず一日でお見送りするため、ご遺族の時間的なご負担が少ない" },
    farewell:{ label: "お花を手向ける火葬式", reason: "儀式は控えめに、ご面会とお花を手向ける時間をお取りできる", reasonPlain: "儀式は控えめに、火葬を中心にお見送りする" },
    direct:  { label: "火葬を中心にしたお見送り", reason: "儀式を行わず、火葬を中心に心を込めてお見送りする" }
  }
};
