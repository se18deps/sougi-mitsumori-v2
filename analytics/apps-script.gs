/**
 * かんたん5つの質問 匿名回答データの受け口（Google Apps Script）
 * スプレッドシートの「拡張機能 → Apps Script」に貼り付けて、ウェブアプリとしてデプロイします。
 * 名前・連絡先などの個人情報は送られてきません。
 */
const LABELS = {
  scope: { close: 'ごく身近な家族', family: '家族・親族中心', friends: '友人も', wide: '広く', undecided: '未定' },
  people: { p5: '1〜5名', p10: '6〜10名', p20: '11〜20名', p30: '21〜30名', p50: '31〜50名', p51: '51名以上', unknown: '不明' },
  style: { twoday: '二日葬', oneday: '一日葬', farewell: 'お別れ式・面会火葬', direct: '直葬', consult: '相談したい' },
  values: { cost: '費用', time: 'お別れの時間', flowers: 'お花', personal: '故人らしさ', tradition: 'しきたり', burden: '家族の負担', hospitality: 'おもてなし', entrust: 'お任せ' },
  budget: { b30: '30万未満', b50: '30〜50万', b70: '50〜70万', b100: '70〜100万', b100p: '100万以上', content: '内容優先', suggest: '提案してほしい' }
};
const EVENTS = { start: '質問開始', answer: '回答', result: '提案表示', compare: '比較表', detail: '詳細見積もりへ', consult: 'メール相談', urgent: '緊急電話' };
const HEAD = ['受信日時', '匿名ID', 'できごと', '回答した質問', '参列範囲', '人数', '形式', '大切にしたいこと', '予算', 'おすすめプラン', '提案した3プラン', '選んだプラン'];

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const a = d.answers || {};
  const lab = (k, v) => v == null ? '' : [].concat(v).map(x => (LABELS[k] || {})[x] || x).join('・');
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('回答') || SpreadsheetApp.getActiveSpreadsheet().insertSheet('回答');
  if (sh.getLastRow() === 0) sh.appendRow(HEAD);
  sh.appendRow([new Date(), String(d.sid || ''), EVENTS[d.ev] || d.ev, d.q || '', lab('scope', a.scope), lab('people', a.people), lab('style', a.style),
    lab('values', a.values), lab('budget', a.budget), d.rec || '', (d.opts || []).join('・'), d.plan || '']);
  return ContentService.createTextOutput('ok');
}
