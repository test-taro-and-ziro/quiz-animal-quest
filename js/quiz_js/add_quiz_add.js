// ==========================================
// 🎒 小クイズデータ追加
// ==========================================
// 💡 親から配列を関数として受け取る
export function loadQuestions_add(targetArray) {

targetArray.push(...[
	//{ grade: 0, genre: "math", type: "select", text: "右図のような三角形があります。図の <u>（あ）</u> の角度は なんでしょう？【triangle_sum】", choices: ["70°", "80°", "60°", "100°"], answer: "70", explanation: "三角形の<b>内角の和（180°）</b>に関する問題です。<br>60°と50° と（あ）の角度を足すと 180° になります。そのため 180° ー（60° ＋ 50°）で計算すると 70° であることがわかります。" },
{ grade: 4, genre: "kanji", type: "select", text: "「会社の <u><b>ふくしゃちょう</b></u> が あいさつをした。」<br>下線のひらがな「ふくしゃちょう」を 漢字で 書くと どれかな？", choices: ["副社長", "福社長", "副社帳", "福社帳"], answer: "副社長", explanation: "副社長（ふくしゃちょう）は、社長を 助（たす）ける 役目（やくめ）の 人です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「休日に <u><b>しょうてんがい</b></u> へ 買い物に 行った。」<br>下線のひらがな「しょうてんがい」を 漢字で 書くと どれかな？", choices: ["商店街", "小店街", "商点街", "商店外"], answer: "商店街", explanation: "商店街（しょうてんがい）は、お店が たくさん 並（なら）んでいる 通りです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「お便りを <u><b>いんさつ</b></u> する。」<br>下線のひらがな「いんさつ」を 漢字で 書くと どれかな？", choices: ["印刷", "印殺", "印察", "印冊"], answer: "印刷", explanation: "印刷（いんさつ）は、文字や 絵を 紙に うつすことです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「交差点で <u><b>うせつ</b></u> する。」<br>下線のひらがな「うせつ」を 漢字で 書くと どれかな？", choices: ["右折", "左折", "右接", "右切"], answer: "右折", explanation: "右折（うせつ）は、右へ 曲（ま）がることです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「<u><b>れいわ</b></u> の 時代になった。」<br>下線のひらがな「れいわ」を 漢字で 書くと どれかな？", choices: ["令和", "命和", "冷和", "令話"], answer: "令和", explanation: "令和（れいわ）は、日本の 元号（げんごう）の 一つです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「小学校を <u><b>そつぎょう</b></u> した。」<br>下線のひらがな「そつぎょう」を 漢字で 書くと どれかな？", choices: ["卒業", "率業", "卒葉", "率葉"], answer: "卒業", explanation: "卒業（そつぎょう）は、学校の 課程（かてい）を 終えることです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「円の <u><b>はんけい</b></u> を 測った。」<br>下線のひらがな「はんけい」を 漢字で 書くと どれかな？", choices: ["半径", "半形", "半計", "半景"], answer: "半径", explanation: "半径（はんけい）は、円の 中心から 円周までの 長さです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「戦国時代の <u><b>かしん</b></u> の 話を 読んだ。」<br>下線のひらがな「かしん」を 漢字で 書くと どれかな？", choices: ["家臣", "家神", "家信", "家親"], answer: "家臣", explanation: "家臣（かしん）は、主君（しゅくん）に 仕（つか）える 人のことです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「海の近くの <u><b>とうだい</b></u> が 光っている。」<br>下線のひらがな「とうだい」を 漢字で 書くと どれかな？", choices: ["灯台", "登台", "灯題", "登題"], answer: "灯台", explanation: "灯台（とうだい）は、船の 安全を 守るために 光を 出す 建物です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「学校で <u><b>えいご</b></u> を 学ぶ。」<br>下線のひらがな「えいご」を 漢字で 書くと どれかな？", choices: ["英語", "栄語", "英後", "映語"], answer: "英語", explanation: "英語（えいご）は、世界で 広く 使われている 言葉です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「図書館で <u><b>さんこう</b></u> に なる 本を 読んだ。」<br>下線のひらがな「さんこう」を 漢字で 書くと どれかな？", choices: ["参考", "参考", "参考", "三考"], answer: "参考", explanation: "参考（さんこう）は、考えるときの 手がかりに することです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「食事の <u><b>えんぶん</b></u> に 気をつける。」<br>下線のひらがな「えんぶん」を 漢字で 書くと どれかな？", choices: ["塩分", "園分", "塩文", "園文"], answer: "塩分", explanation: "塩分（えんぶん）は、食べ物に 含（ふく）まれる 塩の 成分です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「季節の <u><b>へんか</b></u> を 観察（かんさつ）する。」<br>下線のひらがな「へんか」を 漢字で 書くと どれかな？", choices: ["変化", "返化", "変花", "返花"], answer: "変化", explanation: "変化（へんか）は、様子や 状態が 変わることです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「運動会の <u><b>しゅもく</b></u> を 確認した。」<br>下線のひらがな「しゅもく」を 漢字で 書くと どれかな？", choices: ["種目", "酒目", "種木", "酒木"], answer: "種目", explanation: "種目（しゅもく）は、競技（きょうぎ）や 学習内容の 分類です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「明日の テストが 心配で <u><b>ふあん</b></u> になった。」<br>下線のひらがな「ふあん」を 漢字で 書くと どれかな？", choices: ["不安", "不案", "夫安", "夫案"], answer: "不安", explanation: "不安（ふあん）は、心配で 落（お）ち着かない 気持ちのことです。" },

{ grade: 4, genre: "kanji", type: "select", text: "「学級会で <u><b>議題</b></u> を 発表した。」<br>下線の漢字の読み方は どれかな？", choices: ["ぎだい", "ぎたい", "ぎてい", "ぎよう"], answer: "ぎだい", explanation: "議題（ぎだい）は、話し合う 内容（ないよう）や テーマのことです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「テストの 点数には <u><b>大差</b></u> が なかった。」<br>下線の漢字の読み方は どれかな？", choices: ["たいさ", "だいさ", "たいしゃ", "だいしゃ"], answer: "たいさ", explanation: "大差（たいさ）は、大きな ちがいのことです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「旅行の <u><b>記念</b></u> に 写真を とった。」<br>下線の漢字の読み方は どれかな？", choices: ["きねん", "きれん", "きでん", "きなん"], answer: "きねん", explanation: "記念（きねん）は、思い出として のこすことです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「駅の近くは とても <u><b>便利</b></u> だ。」<br>下線の漢字の読み方は どれかな？", choices: ["べんり", "へんり", "べんれい", "へんれい"], answer: "べんり", explanation: "便利（べんり）は、使いやすく 役に立つことです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「休日に <u><b>博物館</b></u> へ 行った。」<br>下線の漢字の読み方は どれかな？", choices: ["はくぶつかん", "はくものかん", "はくぶっかん", "ばくぶつかん"], answer: "はくぶつかん", explanation: "博物館（はくぶつかん）は、資料（しりょう）などを 展示（てんじ）する 施設（しせつ）です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「遠い昔から <u><b>子孫</b></u> が 続（つづ）いている。」<br>下線の漢字の読み方は どれかな？", choices: ["しそん", "こまご", "しさん", "こそん"], answer: "しそん", explanation: "子孫（しそん）は、子どもや 孫（まご）、その先の 家族のことです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「牛がいる <u><b>牧場</b></u> を 見学した。」<br>下線の漢字の読み方は どれかな？", choices: ["ぼくじょう", "もくじょう", "ぼくば", "もくば"], answer: "ぼくじょう", explanation: "牧場（ぼくじょう）は、牛や馬などを 育てる 場所です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「子どもの体が <u><b>発達</b></u> する。」<br>下線の漢字の読み方は どれかな？", choices: ["はったつ", "はつだつ", "ほったつ", "はつたつ"], answer: "はったつ", explanation: "発達（はったつ）は、成長（せいちょう）して よくなることです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「先生が <u><b>例</b></u> を あげて 説明（せつめい）した。」<br>下線の漢字の読み方は どれかな？", choices: ["れい", "れ", "らい", "れつ"], answer: "れい", explanation: "例（れい）は、見本として 示（しめ）す ものです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「辞書（じしょ）で <u><b>五十音順</b></u> に調べる。」<br>下線の漢字の読み方は どれかな？", choices: ["ごじゅうおんじゅん", "ごじゅうねじゅん", "ごじゅうおんじゅ", "ごじゅういんじゅん"], answer: "ごじゅうおんじゅん", explanation: "五十音順（ごじゅうおんじゅん）は、あいうえお の 順番（じゅんばん）に 並（なら）べることです。" },
{ grade: 4, genre: "kanji", type: "select", text: "「わからない言葉を <u><b>辞書</b></u> で調べる。」<br>下線の漢字の読み方は どれかな？", choices: ["じしょ", "じがき", "ししょ", "しがき"], answer: "じしょ", explanation: "辞書（じしょ）は、言葉の意味や 読み方を 調べる本です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「漢字には <u><b>音読み</b></u> が ある。」<br>下線の漢字の読み方は どれかな？", choices: ["おんよみ", "おとよみ", "おんどく", "おとどく"], answer: "おんよみ", explanation: "音読（おんよ）みは、中国から 伝わった 読み方です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「漢字には <u><b>訓読み</b></u> も ある。」<br>下線の漢字の読み方は どれかな？", choices: ["くんよみ", "おしえよみ", "くんどく", "おんよみ"], answer: "くんよみ", explanation: "訓読（くんよ）みは、日本語にもともとあった 読み方です。" },
{ grade: 4, genre: "kanji", type: "select", text: "「その言葉が強い <u><b>印象</b></u> に残（のこ）った。」<br>下線の漢字の読み方は どれかな？", choices: ["いんしょう", "いんぞう", "いんそう", "いんじょう"], answer: "いんしょう", explanation: "印象（いんしょう）は、見たり聞いたりしたときに 心に 残（のこ）る 感じのことです。" },

{ grade: 4, genre: "kanji", type: "which", text: "「海の水が <u><b>満る</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: false, explanation: "正しくは <b>満（み）ちる</b> と書くよ。" },
{ grade: 4, genre: "kanji", type: "which", text: "「学芸会（がくげいかい）で 校歌を <u><b>唱える</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: true, explanation: "唱（とな）えるは、声に出して 言ったり 歌ったりすることです。" },
{ grade: 4, genre: "kanji", type: "which", text: "「国を <u><b>治る</b></u> 王様。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: false, explanation: "正しくは <b>治（おさ）める</b> と書くよ。" },
{ grade: 4, genre: "kanji", type: "which", text: "「雪が たくさん <u><b>積もる</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: true, explanation: "積（つ）もるは、雪や物が 重なって たまることです。" },
{ grade: 4, genre: "kanji", type: "which", text: "「ねん土を <u><b>固る</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: false, explanation: "正しくは <b>固（かた）める</b> と書くよ。" },
{ grade: 4, genre: "kanji", type: "which", text: "「発表したい人が 手を <u><b>挙げる</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: true, explanation: "挙（あ）げるは、上に のばしたり 持ち上げたりすることです。" },
{ grade: 4, genre: "kanji", type: "which", text: "「公園に 新しい 遊具（ゆうぐ）を <u><b>建る</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: false, explanation: "正しくは <b>建（た）てる</b> と書くよ。" },
{ grade: 4, genre: "kanji", type: "which", text: "「図書館（としょかん）は とても <u><b>静か</b></u> だ。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: true, explanation: "静（しず）かは、音が 少なく 落（お）ち着（つ）いている 様子です。" },
{ grade: 4, genre: "kanji", type: "which", text: "「北海道（ほっかいどう）に <u><b>初て</b></u> 行った。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: false, explanation: "正しくは <b>初（はじ）めて</b> と書くよ。" },
{ grade: 4, genre: "kanji", type: "which", text: "「理科の実験（じっけん）で 水の量（りょう）を <u><b>量る</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: true, explanation: "量（はか）るは、重さや 容量（ようりょう）を 調べることです。" },
{ grade: 4, genre: "kanji", type: "which", text: "「新しい方法を <u><b>試める</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: false, explanation: "正しくは <b>試（こころ）みる</b> と書くよ。" },
{ grade: 4, genre: "kanji", type: "which", text: "「地域（ちいき）の人と <u><b>関わる</b></u>。」<br>下線は 正しい書き方である。まるか ばつか？", choices: [true, false], answer: true, explanation: "関わる（かかわる）は、人や 物事と つながりを もつことです。" },

{ grade: 4, genre: "kanji", type: "select", text: "次の中で「熱い」の <b>同音異義語（どうおんいぎご）</b> はどれかな？", choices: ["暑い", "寒い", "温い", "冷たい"], answer: "暑い", explanation: "「暑（あつ）い」の <b>読みは同じでも 意味がちがう</b> 同音異義語（どうおんいぎご）だよ。『熱（あつ）い』は 温度が高いこと、『暑（あつ）い』は 気温が高いことを 表すんだ。" },
{ grade: 4, genre: "kanji", type: "select", text: "次の中で「浅い」の <b>同音異義語（どうおんいぎご）</b> はどれかな？", choices: ["朝い", "麻い", "浅", "同音異義語はない"], answer: "同音異義語はない", explanation: "「浅（あさ）い」と 全く同じ読みで 一般的（いっぱんてき）な 同音異義語（どうおんいぎご）は ないよ。" },
{ grade: 4, genre: "kanji", type: "select", text: "次の中で「城」の <b>同音異義語（どうおんいぎご）</b> はどれかな？", choices: ["白", "代", "広", "黒"], answer: "白", explanation: "「白（しろ）」は 『城（しろ）』と <b>読みは同じでも 意味がちがう</b> 同音異義語（どうおんいぎご）だよ。" },
{ grade: 4, genre: "kanji", type: "select", text: "次の中で「機械」の <b>同音異義語（どうおんいぎご）</b> はどれかな？", choices: ["機会", "器械", "帰会", "記会"], answer: "機会", explanation: "「機会（きかい）」は 『よいタイミング』という意味だよ。『機械（きかい）』と 読みは同じでも 意味がちがうんだ。" },
{ grade: 4, genre: "kanji", type: "select", text: "次の中で「自信」の <b>同音異義語（どうおんいぎご）</b> はどれかな？", choices: ["地震", "地心", "時針", "自進"], answer: "地震", explanation: "「地震（じしん）」は 地面が ゆれることだよ。『自信（じしん）』と 読みは同じでも 意味がちがう 同音異義語（どうおんいぎご）なんだ。" },
]);

}
