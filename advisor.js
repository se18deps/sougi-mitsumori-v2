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
        { id: "farewell",label: "儀式は控えめにして、お花を手向ける時間を持ちたい", kind: "farewell", image: "img/direct12.jpg" },
        { id: "direct",  label: "儀式を行わず、火葬を中心にしたい", kind: "direct", image: "img/format-direct.jpg" },
        { id: "consult", label: "どのような方法がよいか相談したい", kind: "consult" }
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

  // 大切にしたいこと → 提案に加える内容（理由の文と、見積もりに含める項目）
  valueEffects: {
    cost:      { reason: "必要なものを中心に、無理のない費用で整えたお葬式", point: "必要なものを中心に構成し、費用を抑えます" },
    time:      { reason: "ご家族だけで落ち着いて過ごせる空間", point: "貸切の式場で、ご家族の時間をゆっくりお取りいただけます" },
    flowers:   { reason: "故人様をお花で囲んでお見送りできる祭壇", point: "生花祭壇に加え、最後にお花を手向けるお別れの時間を設けます", stepUp: 1 },
    personal:  { reason: "故人様らしさを大切にしたお別れ", point: "思い出の写真や愛用品、お好きだった音楽でお別れの場をつくります" },
    tradition: { reason: "宗教儀礼やしきたりに沿った、ていねいなお式", point: "ご宗派に合わせた儀式の進行をお手伝いします（お布施は含まれておりません）" },
    burden:    { reason: "ご家族のご負担を減らすサポート", point: "役所手続きの代行をはじめ、ご家族の準備や移動の負担を減らすお手伝いをします" },
    hospitality: { reason: "参列してくださる方へのおもてなし", point: "会葬御礼品と会葬礼状を参列人数分お見積もりに含めています", gifts: true },
    entrust:   { reason: "迷われても安心な、標準的なお葬式", point: "多くのご家族が選ばれている標準的な内容でご提案します" }
  },

  // 形式ごとの提案文
  kinds: {
    twoday:  { label: "お通夜とお葬式を行う家族葬", reason: "お通夜からお葬式まで、ゆっくりと過ごせる時間" },
    oneday:  { label: "一日で行うお葬式", reason: "お通夜を行わず、一日でお見送りするため、ご遺族のご負担が少ない" },
    farewell:{ label: "お花を手向ける火葬式", reason: "儀式は控えめに、ご面会とお花を手向ける時間をお取りできる" },
    direct:  { label: "火葬を中心にしたお見送り", reason: "儀式を行わず、火葬を中心に心を込めてお見送りする" }
  }
};
