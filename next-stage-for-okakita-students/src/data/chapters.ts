import { Chapter } from "../types";

export const chapters: Chapter[] = [
  {
    id: "tense",
    title: "Chapter 1: 時制 (Tense)",
    questions: [
      { id: "t1", question: "Glen and Wilma usually (　　　) their washing on weekends.", options: ["are done", "do", "have been doing", "have done"], correct: 1, explanation: "習慣を表す現在形なので do が正しい。", translation: "グレンとウィルマはふだん、週末に洗濯をします。", onePoint: "usuallyなどの頻度を表す副詞がある時は現在形を疑いましょう。" },
      { id: "t2", question: "“What did you do last night?” “I watched TV, practiced the piano, and (　　　) my homework.”", options: ["did", "have done", "would do", "do"], correct: 0, explanation: "過去の出来事なので過去形 did を使う。", translation: "「昨夜は何をしましたか？」「テレビを見て、ピアノを練習して、宿題をしました。」", onePoint: "過去の動作を並べる時はすべて過去形に揃えます。" },
      { id: "t3", question: "If you turn left and go straight, you (　　　) the station on your right.", options: ["are found", "found", "have found", "will find"], correct: 3, explanation: "条件文で未来の結果を表すため will find を使う。", translation: "左に曲がって真っ直ぐ行けば、右手に駅が見えますよ。", onePoint: "if節（もし〜なら）の中は現在形ですが、結果を述べる主節は未来形になります。" },
      { id: "t4", question: "When Tom came home, Mary (　　　) a book in the living room.", options: ["has read", "is reading", "reads", "was reading"], correct: 3, explanation: "過去のある時点で進行中だった動作なので過去進行形 was reading。", translation: "トムが帰宅したとき、メアリーは居間で本を読んでいました。", onePoint: "「〜した時、ちょうど〜していた」はwhen+過去形, 過去進行形のコンビが多いです。" },
      { id: "t5", question: "I (　　　) for a trading company in Tokyo at this time next year.", options: ["have been working", "will be working", "have worked", "was working"], correct: 1, explanation: "未来のある時点で進行中の動作なので未来進行形 will be working。", translation: "来年の今ごろ、私は東京の商社で働いているでしょう。", onePoint: "at this time next yearのような「未来の特定の瞬間」は未来進行形が馴染みます。" },
      { id: "t6", question: "Listen! I (　　　) a funny noise outside.", options: ["hear", "am hearing", "had been hearing", "had heard"], correct: 0, explanation: "知覚動詞 hear は通常進行形にしないので現在形。", translation: "聞いて！外で変な音が聞こえるよ。", onePoint: "状態を表す動詞（know, like, hearなど）は進行形にしないのが原則です。" },
      { id: "t7", question: "We (　　　) each other since we met in junior high school six years ago.", options: ["were known", "were knowing", "have known", "have been knowing"], correct: 2, explanation: "since があるため現在完了 have known。", translation: "私たちは6年前に中学で会って以来、お互いを知っています。", onePoint: "since（〜以来）は現在完了形（継続）の強力なヒントです。" },
      { id: "t8", question: "“Are John and Mary still living in New York?” “No, they (　　　) to Dallas.”", options: ["are just moved", "had just moved", "have just moved", "will just move"], correct: 2, explanation: "「ちょうど〜したところ」は現在完了 have just moved。", translation: "「ジョンとメアリーはまだニューヨークに住んでいますか？」「いいえ、ちょうどダラスへ引っ越したところです。」", onePoint: "just（ちょうど）は完了を表す現在完了形と一緒に使われます。" },
      { id: "t9", question: "Next Sunday he (　　　) in Kobe for three years.", options: ["has stayed", "stays", "will stay", "will have stayed"], correct: 3, explanation: "未来のある時点までの継続なので未来完了 will have stayed。", translation: "次の日曜日で、彼は神戸に3年滞在したことになります。", onePoint: "未来のある時点までの期間（for ...）を言う時は未来完了を使います。" },
      { id: "t10", question: "When we arrived at the hotel, the wedding (　　　) already.", options: ["started", "starts", "had started", "has started"], correct: 2, explanation: "過去のある時点より前なので過去完了 had started。", translation: "私たちがホテルに到着したとき、結婚式はすでに始まっていました。", onePoint: "到着した（過去）時点で既に終わっていたので、さらに過去（大過去）を表す had を使います。" },
      { id: "t11", question: "When I went back to the town I (　　　) eight years before, everything was different.", options: ["was leaving", "have left", "had left", "was left"], correct: 2, explanation: "8年前にすでに去っていたので過去完了 had left。", translation: "8年前に去った町に戻ったとき、すべてが変わっていました。", onePoint: "beforeがあると過去完了が使われやすいです。" },
      { id: "t12", question: "Sandy (　　　) in the library when I saw her two hours ago.", options: ["has studied", "was studying", "has been studying", "is studying"], correct: 1, explanation: "過去のある時点で進行中なので過去進行形。", translation: "2時間前に私が見たとき、サンディは図書館で勉強していました。", onePoint: "特定の過去の瞬間での動作は進行形にします。" },
      { id: "t13", question: "I haven’t seen Tom for a long time. When (　　　) him last?", options: ["have you seen", "had you seen", "do you see", "did you see"], correct: 3, explanation: "last があるため過去形 did you see が正しい。", translation: "トムに長い間会っていません。最後に彼に会ったのはいつですか？", onePoint: "When疑問文では現在完了形を使わないのが原則です。" },
      { id: "t14", question: "I have just (　　　) to the airport to see my friends off.", options: ["been", "gone", "come", "arrived"], correct: 0, explanation: "行って戻ってきた場合は have been を使う。", translation: "友達を見送りに空港へ行ってきたところです。", onePoint: "have gone toだと「行ってしまって今はここにいない」になります。" },
      { id: "t15", question: "Mary is absent today. She (　　　) to Hokkaido.", options: ["comes", "has been", "has gone", "has arrived"], correct: 2, explanation: "行ってまだ戻っていないので has gone。", translation: "メアリーは今日欠席です。彼女は北海道へ行ってしまいました。", onePoint: "「今はもういない」という結果を含みます。" },
      { id: "t16", question: "I (　　　) for a present for my teacher since last week, but I can’t find one.", options: ["had been looking", "have been looking", "am looking", "was looking"], correct: 1, explanation: "since があるので現在完了進行形 have been looking。", translation: "先週からずっと先生へのプレゼントを探していますが、見つかりません。", onePoint: "動作の継続を強調したいときは完了進行形を使います。" },
      { id: "t17", question: "We (　　　) for nearly thirty minutes when the train arrived.", options: ["had been waiting", "have been waiting", "have waited", "will have waited"], correct: 0, explanation: "到着前までの継続なので過去完了進行形。", translation: "列車が到着したとき、私たちは30分近くずっと待っていました。", onePoint: "「過去のある時点までずっと〜していた」を表します。" },
      { id: "t18", question: "We (　　　) each other since we entered this college.", options: ["are knowing", "knew", "have known", "would know"], correct: 2, explanation: "since により現在完了 have known。", translation: "この大学に入学して以来、私たちはお互いを知っています。", onePoint: "knowは状態動詞なので進行形にしません。" },
      { id: "t19", question: "I’ll be at home watching TV until (　　　).", options: ["you come back", "you be back", "you will be back", "you will have been back"], correct: 0, explanation: "時・条件節では未来のことでも現在形。", translation: "あなたが帰ってくるまで、私は家でテレビを見ています。", onePoint: "untilの後ろは未来のことでも現在形にします。" },
      { id: "t20", question: "When I (　　　) a thousand English words, will I be able to read an English newspaper?", options: ["am learning", "have learned", "will have learned", "will learn"], correct: 1, explanation: "完了した条件を表すので現在完了 have learned。", translation: "1000個の英単語を覚えたら、英字新聞が読めるようになるでしょうか？", onePoint: "未来完了の意味でも時制の一致で現在完了になります。" },
      { id: "t21", question: "Can you give me a call when you (　　　) at the airport?", options: ["arrive", "arrived", "will arrive", "are arrived"], correct: 0, explanation: "when節内は未来でも現在形。", translation: "空港に到着したら電話をくれますか？", onePoint: "「〜するとき」という副詞節のルールです。" },
      { id: "t22", question: "Mr. Tanaka is out now, and I don’t know when he (　　　) in the office.", options: ["will be back", "is back", "is being back", "be back"], correct: 0, explanation: "いつ戻るかという名詞節なので will が必要。", translation: "田中さんは今外出しています。いつオフィスに戻るか分かりません。", onePoint: "名詞節のwhenにはwillが使えます。" },
      { id: "t23", question: "We will go to the open market tomorrow if the weather (　　　) nice.", options: ["will have been", "is", "were", "had been"], correct: 1, explanation: "if節（条件）内は未来でも現在形。", translation: "もし明日天気が良ければ、オープンマーケットに行きましょう。", onePoint: "副詞節のifではwillを使いません。" },
      { id: "t24", question: "She is not sure if he (　　　) to today’s welcome party for the overseas students.", options: ["comes", "had come", "will come", "would come"], correct: 2, explanation: "「〜かどうか」という名詞節なので will を使う。", translation: "彼女は、彼が今日の留学生歓迎会に来るかどうか確信がありません。", onePoint: "名詞節のifにはwillが使えます。" },
      { id: "t25", question: "Will you hand this message to her when she (　　　) home?", options: ["will come", "came", "comes", "is coming"], correct: 2, explanation: "when節内は未来でも現在形。", translation: "彼女が家に帰ってきたら、このメッセージを渡してくれますか？", onePoint: "副詞節の時制ルールを再確認しましょう。" },
      { id: "t26", question: "Last year I gave him a book for his birthday, but at the party next week I (　　　) him a CD.", options: ["am going to give", "give", "have given", "will have given"], correct: 0, explanation: "未来の予定なので be going to。", translation: "去年は彼の誕生日に本をあげましたが、来週のパーティーではCDをあげるつもりです。", onePoint: "決まっている予定はbe going toが適しています。" }
    ]
  },
  {
    id: "passive",
    title: "Chapter 2: 受動態 (Passive Voice)",
    questions: [
      { id: "p1", question: "“This temple is beautiful. How old is it?” “It (　　　) in 1343.”", options: ["was built", "built", "was building", "build"], correct: 0, explanation: "受動態。1343年なので過去形 was built。", translation: "「このお寺は美しいですね。どれくらい古いのですか？」「1343年に建てられました。」", onePoint: "be + 過去分詞 で「〜される」。" },
      { id: "p2", question: "The music at the dance was very loud and (　　　) from far away.", options: ["can hear", "can have heard", "could be heard", "could be hearing"], correct: 2, explanation: "受動態。過去なので could be heard。", translation: "ダンスパーティーの音楽はとても大きく、遠くからでも聞こえました。", onePoint: "助動詞の受動態は「助動詞 + be + 過去分詞」。" },
      { id: "p3", question: "The temperature in the refrigerator (　　　) low so that the food there will not go bad.", options: ["should kept", "should be kept", "should keeping", "should be keeping"], correct: 1, explanation: "受動態。べきであるの should を伴う。", translation: "食品が傷まないように、冷蔵庫の温度は低く保たれるべきです。", onePoint: "keep O C の受動態は O be kept C です。" },
      { id: "p4", question: "I have to find a policeman as soon as possible because my bag (　　　).", options: ["has been stealing", "has been stolen", "has stolen", "was being stolen"], correct: 1, explanation: "完了の受動態 has been stolen。", translation: "バッグが盗まれてしまったので、できるだけ早く警察官を見つけなければなりません。", onePoint: "現在完了の受動態は have been p.p. です。" },
      { id: "p5", question: "While the presentation (　　　), the teachers were taking notes.", options: ["was being given", "has been given", "was giving", "gave"], correct: 0, explanation: "進行形の受動態 was being given。", translation: "プレゼンテーションが行われている間、先生方はメモを取っていました。", onePoint: "進行形の受動態は be being p.p. です。" },
      { id: "p6", question: "On his way home, Taro was (　　　) a stranger.", options: ["spoken at", "spoken to by", "spoken by", "spoken with by"], correct: 1, explanation: "speak to の塊を受動態にする。", translation: "家に帰る途中、タロウは見知らぬ人に話しかけられました。", onePoint: "群動詞は前置詞を落とさないよう注意。" },
      { id: "p7", question: "He has never (　　　) Alaska.", options: ["been heard from since he left for", "heard from been since he left for", "been hearing from since he left for", "heard since he left from for"], correct: 0, explanation: "hear from の受動態。", translation: "アラスカに向けて出発して以来、彼からは一度も連絡がありません。", onePoint: "特殊な受動態表現です。" },
      { id: "p8", question: "To tell the truth, I’m not much (　　　) in your story.", options: ["interest", "interesting", "interestingly", "interested"], correct: 3, explanation: "人の感情は過去分詞で表す。", translation: "実を言うと、あなたの話にはあまり興味がありません。", onePoint: "be interested in は定番です。" },
      { id: "p9", question: "She was caught (　　　) home.", options: ["in a shower on her way", "on her way in a shower", "in her way on a shower", "on a shower in her way"], correct: 0, explanation: "be caught in a shower（雨にあう）。", translation: "彼女は帰宅途中ににわか雨にあいました。", onePoint: "by以外の前置詞を使う例です。" }
    ]
  },
  {
    id: "auxiliary",
    title: "Chapter 3: 助動詞 (Auxiliary Verbs)",
    questions: [
      { id: "a1", question: "“Have you seen Jim?” “No, but he (　　　) be at his desk.”", options: ["may", "ought", "must not", "can’t"], correct: 0, explanation: "「〜かもしれない」という推量を表す may が適当です。", translation: "「ジムを見かけましたか？」「いいえ、でも彼は机にいるかもしれません。」", onePoint: "不確実な推量は may です。" },
      { id: "a2", question: "“(　　　) you succeed!” he said to me.", options: ["May", "Wanting", "Had", "Wished"], correct: 0, explanation: "祈願文なので May を用いる。", translation: "「あなたが成功しますように！」と彼は私に言った。", onePoint: "祈願文ではMayが文頭に来ます。" },
      { id: "a3", question: "He (　　　) be over thirty; he must still be in his twenties.", options: ["may", "must", "can’t", "oughtn’t"], correct: 2, explanation: "強い否定の推量なので can’t。", translation: "彼が30歳を超えているはずがありません。まだ20代のはずです。", onePoint: "「〜のはずがない」は can't。" },
      { id: "a4", question: "The boy solved the problem faster than anybody else. He (　　　) be very intelligent.", options: ["had better", "must", "ought", "can’t"], correct: 1, explanation: "強い確信の推量は must。", translation: "その少年は誰よりも早く問題を解いた。彼はとても知能が高いに違違いありません。", onePoint: "「〜に違いない」は must。" },
      { id: "a5", question: "Hurry! The meeting starts at seven. We (　　　) be late.", options: ["needn’t", "don’t have to", "have to", "mustn’t"], correct: 3, explanation: "「〜してはいけない」は mustn’t。", translation: "急いで！会議は7時に始まります。遅れてはいけません。", onePoint: "禁止を表す助動詞です。" },
      { id: "a6", question: "I couldn’t go out with my friends last night because I (　　　) finish my homework.", options: ["had to", "must", "must have", "might"], correct: 0, explanation: "過去の義務なので had to。", translation: "昨昨夜は宿題を終わらせなければならなかったので、友達と外出できませんでした。", onePoint: "mustの過去は had to。" },
      { id: "a7", question: "You (　　　) go to university today because all the lectures are cancelled.", options: ["don’t have to", "may", "ought to", "should"], correct: 0, explanation: "「〜する必要がない」は don’t have to。", translation: "今日は講義がすべて休講なので、大学に行く必要はありません。", onePoint: "不必要を表します。" },
      { id: "a8", question: "In order to know the applicant, we have (　　　) (　　　) talk with her face to face for half an hour.", options: ["only to", "just for", "must to", "need to"], correct: 0, explanation: "「〜するだけでよい」は only to。", translation: "応募者のことを知るためには、30分間彼女と面と向かって話しさえすればよい。", onePoint: "have only to do の形。" },
      { id: "a9", question: "You (　　　) leave your heavy clothing here as it is warmer there.", options: ["don’t have to", "has to", "won’t", "should"], correct: 3, explanation: "助言なので should。", translation: "あちらは暖かいので、厚手の服はここに置いていくべきです。", onePoint: "義務・助言のshould。" },
      { id: "a10", question: "He (　　　) such a rude thing to her.", options: ["ought not to say", "ought not say", "should not to say", "must not to say"], correct: 0, explanation: "ought not to do の形。", translation: "彼は彼女にそんな失礼なことを言うべきではありません。", onePoint: "否定の位置に注意。" },
      { id: "a11", question: "We (　　　) call him “Sir.”", options: ["don’t need", "not need", "need not to", "needn’t"], correct: 3, explanation: "助動詞 need の否定は needn’t。", translation: "彼を「サー」と呼ぶ必要はありません。", onePoint: "助動詞needは原形が続きます。" },
      { id: "a12", question: "We (　　　) not suggest something that would unnecessarily hurt him.", options: ["dare", "need", "must", "should"], correct: 0, explanation: "dare は助動詞的に使える（dare not）。", translation: "私たちは、彼を不必要に傷つけるようなことをあえて提案すべきではありません。", onePoint: "「あえて〜しない」は dare not。" },
      { id: "a13", question: "How dare you (　　　) to me like that!", options: ["speaking", "to speak", "spoken", "speak"], correct: 3, explanation: "dare の後は原形 speak。", translation: "よくもまあ私にそんな口が利けるわね！", onePoint: "慣用的な強調表現。" },
      { id: "a14", question: "If you (　　　) introduce me to Mr. White, I’ll be much obliged.", options: ["shall", "are", "will", "to"], correct: 2, explanation: "意志を表す if節では will。", translation: "もしホワイト氏に紹介してくださるつもりなら、大変ありがたいです。", onePoint: "意志を表すwill。" },
      { id: "a15", question: "She (　　　) not give up smoking, although I told her to many times.", options: ["must", "need", "should", "would"], correct: 3, explanation: "過去の習慣的拒否は would not。", translation: "何度も言ったのに、彼女はどうしてもタバコをやめようとしませんでした。", onePoint: "どうしても〜しようとしなかった。" },
      { id: "a16", question: "“Why don’t you come along with me?” “I (　　　) rather stay here.”", options: ["will", "could", "must", "would"], correct: 3, explanation: "would rather の形。", translation: "「一緒に行きませんか？」「私はむしろここにいたいです。」", onePoint: "むしろ〜したい。" },
      { id: "a17", question: "I would (　　　) not leave this assignment till tomorrow.", options: ["rather", "better", "should", "must"], correct: 0, explanation: "would rather の語順。", translation: "この宿題は明日まで残しておきたくありません。", onePoint: "否定はratherの後ろ。" },
      { id: "a18", question: "You (　　　) go and see a doctor right away.", options: ["are better", "do better", "had better", "would better"], correct: 2, explanation: "助言は had better。", translation: "すぐに医者に診てもらったほうがいいですよ。", onePoint: "〜したほうがよい。" },
      { id: "a19", question: "We (　　　) bother Father now. He seems to be very busy.", options: ["don’t have better", "had better not", "had no better", "had not better"], correct: 1, explanation: "had better not の形。", translation: "今は父を邪魔しないほうがいい。とても忙しそうだ。", onePoint: "否定はnotの位置に注意。" },
      { id: "a20", question: "I suppose this is where an old church (　　　) be.", options: ["was used to", "used to", "would often", "was kept"], correct: 1, explanation: "過去の習慣（状態）は used to。", translation: "ここは昔、古い教会があった場所だと思います。", onePoint: "状態にはused toを使用。" },
      { id: "a21", question: "She (　　　) often come to see us when she was a child.", options: ["has", "should", "would", "would have"], correct: 2, explanation: "過去の習慣は would。", translation: "彼女が子供のころ、よく私たちに会いに来たものでした。", onePoint: "動作の反復はwould。" },
      { id: "a22", question: "The street is all wet; it (　　　) during the night.", options: ["must have rained", "should rain", "cannot have rained", "may rain"], correct: 0, explanation: "強い推量（過去）は must have p.p.。", translation: "通りが濡れている。夜の間に雨が降ったに違いない。", onePoint: "〜したに違いない。" },
      { id: "a23", question: "The thief (　　　) through this window. It’s much too small.", options: ["can’t have escaped", "must have escaped", "mustn’t escape", "should have escaped"], correct: 0, explanation: "強い否定の推量は can’t have p.p.。", translation: "泥棒がこの窓から逃げたはずがない。小さすぎる。", onePoint: "〜したはずがない。" },
      { id: "a24", question: "I (　　　) the movie, but I don’t remember whether I have.", options: ["should not have seen", "need not have seen", "may have seen", "cannot have seen"], correct: 2, explanation: "「〜したかもしれない」は may have p.p.。", translation: "その映画を見たかもしれませんが、見たかどうか覚えていません。", onePoint: "過去の不確実な推量。" },
      { id: "a25", question: "Tom (　　　) there yesterday, but we didn’t see him.", options: ["should be", "might have been", "may not have been", "must be"], correct: 1, explanation: "過去の可能性は might have been。", translation: "昨日トムはそこにいたかもしれませんが、私たちは彼を見かけませんでした。", onePoint: "may have p.p.より控えめな推測。" },
      { id: "a26", question: "You (　　　) for help before you gave up.", options: ["should ask", "should have asked", "would ask", "would have asked"], correct: 1, explanation: "過去の後悔は should have p.p.。", translation: "諦める前に助けを求めるべきだったのに。", onePoint: "〜すべきだったのに。" },
      { id: "a27", question: "I (　　　) an e-mail from Jane in the morning but it hasn’t come yet.", options: ["could have received", "must have received", "ought to have received", "may have received"], correct: 2, explanation: "「〜するはずだった」は ought to have p.p.。", translation: "午前中にジェーンからメールが届くはずだったのですが、まだ届いていません。", onePoint: "当然の期待。" },
      { id: "a28", question: "I hurt my back. I (　　　) that heavy box up two flights of stairs.", options: ["should be carrying", "should carry", "should have carried", "should not have carried"], correct: 3, explanation: "過去の後悔（すべきでなかった）は should not have p.p.。", translation: "腰を痛めた。あの重い箱を2階分も運ぶべきではなかった。", onePoint: "すべきでなかったのに。" },
      { id: "a29", question: "You (　　　) her waiting on such a cold night.", options: ["ought not to have kept", "should not keep", "must not keep", "could not keep"], correct: 0, explanation: "ought not to have p.p. の形。", translation: "こんな寒い夜に彼女を待たせておくべきではなかったのに。", onePoint: "否定の位置に注意。" },
      { id: "a30", question: "You (　　　) me an expensive birthday present.", options: ["needn’t have bought", "should not buy", "must not buy", "did not need buy"], correct: 0, explanation: "「する必要はなかったのにした」は needn’t have p.p.。", translation: "高価な誕生日プレゼントを買ってくれる必要はなかったのに。", onePoint: "不必要な行為への言及。" },
      { id: "a31", question: "It is necessary that every member (　　　) inform himself of the rules of the club.", options: ["would", "should", "might", "could"], correct: 1, explanation: "仮定法現在で should を用いる。", translation: "すべてのメンバーがクラブの規則を熟知していることが必要です。", onePoint: "necessaryの後のthat節。" },
      { id: "a32", question: "You (　　　) be too careful in your choice of friends.", options: ["aren’t", "don’t", "can’t", "ought not to"], correct: 2, explanation: "「いくら〜してもしすぎることはない」は can’t ... too。", translation: "友人を選ぶ際にはいくら注意してもしすぎることはありません。", onePoint: "慣用表現です。" },
      { id: "a33", question: "I know it’s not important, but I can’t help (　　　) about it.", options: ["but to think", "think", "but thinking", "thinking"], correct: 3, explanation: "can’t help doing の形。", translation: "重要でないとは分かっているが、それについて考えずにはいられない。", onePoint: "〜せずにはいられない。" },
      { id: "a34", question: "She (　　　) leave.", options: ["could not but", "should not could", "must not but", "would not but"], correct: 0, explanation: "「〜せざるを得ない」は could not but。", translation: "彼女は立ち去らざるを得なかった。", onePoint: "cannot but + 原形。" },
      { id: "a35", question: "He (　　　) complain about the treatment.", options: ["may well", "should well", "must well", "can well"], correct: 0, explanation: "「〜するのももっともだ」は may well。", translation: "彼がその待遇について不平を言うのももっともだ。", onePoint: "納得のいく推量。" },
      { id: "a36", question: "We might as (　　　) for the few customers we are likely to get.", options: ["well close the shop as keep it open", "close the shop well as keep it open", "well keep it open as close the shop", "keep it open well as close the shop"], correct: 0, explanation: "might as well A as B の構文。", translation: "客がほとんど来そうにないのなら、店を開けておくより閉めたほうがマシだ。", onePoint: "BよりAの方がマシ。" },
      { id: "a37", question: "We (　　　).", options: ["might as well walk", "might well as walk", "as well might walk", "walk might as well"], correct: 0, explanation: "「〜したほうがよい」は might as well。", translation: "歩いたほうがよさそうだね。", onePoint: "控えめな提案。" }
    ]
  },
  {
    id: "subjunctive",
    title: "Chapter 4: 仮定法 (Subjunctive Mood)",
    questions: [
      { id: "s1", question: "Tom would answer the phone himself if he (　　　) at home.", options: ["is", "were", "would be", "would have been"], correct: 1, explanation: "仮定法過去なので were を使う。", translation: "トムが家にいれば、自分で電話に出るだろうに。", onePoint: "現在の事実に反する仮定は過去形です。" },
      { id: "s2", question: "If my sister were here, she (　　　) me on what to do to solve this problem.", options: ["has advised", "will advise", "would advise", "will have advised"], correct: 2, explanation: "仮定法過去の帰結なので would advise。", translation: "もし姉がここにいたら、この問題を解決するために何をすべきか助言してくれるだろうに。", onePoint: "if節が過去形なら帰結は助動詞の過去形。" },
      { id: "s3", question: "(　　　) the news?", options: ["What would Mary do if she heard", "What Mary would do if she heard", "What would Mary did if she heard", "What Mary did if she would hear"], correct: 0, explanation: "仮定法過去の語順は What would S do if S 過去形。", translation: "もしそのニュースを聞いたら、メアリーはどうするでしょうか？", onePoint: "疑問文の語順に注意。" },
      { id: "s4", question: "If I (　　　) more time then, I could have checked my report again.", options: ["have", "would have", "had", "had had"], correct: 3, explanation: "仮定法過去完了なので had had。", translation: "あの時もっと時間があったら、レポートをもう一度チェックできたのに。", onePoint: "過去の事実に反する仮定は過去完了形。" },
      { id: "s5", question: "If we had known your new address, we (　　　) to see you.", options: ["came", "will come", "would come", "would have come"], correct: 3, explanation: "仮定法過去完了の帰結は would have p.p.。", translation: "あなたの新しい住所を知っていたら、会いに行ったのに。", onePoint: "過去の帰結は助動詞の過去形+have+p.p.。" },
      { id: "s6", question: "If I had been told so then, I (　　　) happier now.", options: ["would be", "will be", "am", "have been"], correct: 0, explanation: "過去の条件＋現在の結果（混合仮定）なので would be。", translation: "あの時そう言われていたら、今はもっと幸せだろうに。", onePoint: "時制が混ざるパターン（過去の条件、現在の結果）。" },
      { id: "s7", question: "If I (　　　) a computer last year, I’d still be using my old typewriter.", options: ["hadn’t bought", "haven’t bought", "shouldn’t buy", "wouldn’t buy"], correct: 0, explanation: "過去の事実に反する仮定なので had not bought。", translation: "去年コンピュータを買っていなかったら、今でも古いタイプライターを使っているだろう。", onePoint: "これも混合仮定です。" },
      { id: "s8", question: "Even if the sun (　　　) in the west, he would not change his mind.", options: ["would arise", "were to rise", "might raise", "were to rouse"], correct: 1, explanation: "非現実的な仮定は were to。", translation: "たとえ太陽が西から昇るようなことがあっても、彼は決心を変えないだろう。", onePoint: "未来の強い仮定 were to。" },
      { id: "s9", question: "But if he (　　　) while I’m out, give him more information.", options: ["came", "will come", "should come", "had come"], correct: 2, explanation: "万一〜ならばは should を使う。", translation: "万一、私の留守中に彼が来たら、もっと情報を伝えてください。", onePoint: "万一の should。" },
      { id: "s10", question: "Jim wishes he (　　　) better grades.", options: ["got", "have got", "gets", "has"], correct: 0, explanation: "現在の事実に反する願望は過去形。", translation: "ジムはもっと良い成績だったらいいのにと思っている。", onePoint: "wish S 過去形。" },
      { id: "s11", question: "I wish I (　　　) enough money to buy the house around this time last year.", options: ["had", "could have", "had had", "should have"], correct: 2, explanation: "過去の事実に反する願望は had had。", translation: "去年の今ごろ、その家を買えるだけのお金があったらよかったのに。", onePoint: "wish S 過去完了形。" },
      { id: "s12", question: "I (　　　) by Friday.", options: ["wish you would finish the work", "wish you finish the work", "wish you will finish the work", "wish you finished the work"], correct: 0, explanation: "丁寧な依頼や未来への願望は wish + would。", translation: "金曜日までにその仕事を終わらせていただければと思います。", onePoint: "wish S would do。" },
      { id: "s13", question: "If (　　　) there were forty-eight hours in a day!", options: ["only", "merely", "little", "greatly"], correct: 0, explanation: "願望表現 If only。", translation: "1日に48時間あればいいのに！", onePoint: "If only 〜! で強い願望。" },
      { id: "s14", question: "I (　　　) on the radio.", options: ["would rather you didn’t turn", "would rather you don’t turn", "would rather you won’t turn", "would rather you not to turn"], correct: 0, explanation: "would rather + S + 過去形。", translation: "ラジオをつけないでいただきたいのですが。", onePoint: "丁寧な拒絶・要望。" },
      { id: "s15", question: "It is time she (　　　) to think about her future.", options: ["begin", "begins", "is beginning", "began"], correct: 3, explanation: "It is time + 過去形。", translation: "彼女は自分の将来について考え始めてもよい時期だ。", onePoint: "もう〜してもよい時間だ。" },
      { id: "s16", question: "He talks (　　　) about Australia.", options: ["as if he knew everything", "as if he knows everything", "as if he had known everything", "as if he will know everything"], correct: 0, explanation: "as if + 仮定法過去。", translation: "彼はまるでオーストラリアについて何でも知っているかのように話す。", onePoint: "まるで〜であるかのように。" },
      { id: "s17", question: "If (　　　) not for his faults, I would marry Paul at once.", options: ["it is", "it were", "there are", "there were"], correct: 1, explanation: "If it were not for の形。", translation: "彼の欠点がなければ、すぐにでもポールと結婚するのに。", onePoint: "「もし〜がなければ」の定型句。" },
      { id: "s18", question: "If it (　　　) for his help, I could not have succeeded.", options: ["had not been", "was not", "were not", "has not been"], correct: 0, explanation: "仮定法過去完了なので had not been。", translation: "彼の助けがなかったら、私は成功できなかっただろう。", onePoint: "過去の事実に反する「〜がなかったら」。" },
      { id: "s19", question: "(　　　) his recommendation, I would not have got a promotion.", options: ["But for", "Because of", "Thanks to", "Due to"], correct: 0, explanation: "仮定の条件は But for。", translation: "彼の推薦がなかったら、私は昇進できなかっただろう。", onePoint: "But for / Without ＝ If it were not for。" },
      { id: "s20", question: "(　　　) in your place, I would not forgive him.", options: ["I were", "If were I", "Were I", "Were if I"], correct: 2, explanation: "倒置の仮定法は Were I。", translation: "もし私があなたの立場なら、彼のことは許さないだろう。", onePoint: "Ifの省略による倒置。" },
      { id: "s21", question: "(　　　) he read my letter then, he would have understood me.", options: ["If", "Were", "Did", "Had"], correct: 3, explanation: "仮定法過去完了の倒置は Had。", translation: "もしあの時彼が私の手紙を読んでいたら、私のことを理解してくれただろうに。", onePoint: "If he had read... ＝ Had he read..." },
      { id: "s22", question: "(　　　), the government would have to act swiftly.", options: ["If a serious crisis will arise", "A serious crisis were to arise", "Were a serious crisis to arise", "Were a serious crisis arisen"], correct: 2, explanation: "倒置の仮定法 Were S to do。", translation: "万一、重大な危機が起こるようなことがあれば、政府は迅速に行動しなければならないだろう。", onePoint: "were to の倒置形。" },
      { id: "s23", question: "(　　　) you notice any suspicious bags, please inform the conductor.", options: ["Could", "Might", "Should", "Would"], correct: 2, explanation: "万一〜ならばは Should。", translation: "万一、不審なカバンを見かけましたら、車掌にお知らせください。", onePoint: "Should S do... の倒置。" },
      { id: "s24", question: "(　　　) that time, I would have given up the idea of studying abroad.", options: ["Had it not been for Michael’s help at", "If it is not for Michael’s help at", "Had it not been Michael’s help at", "If it were not Michael’s help at"], correct: 0, explanation: "仮定法過去完了の倒置表現。", translation: "あの時マイケルの助けがなかったら、私は留学を諦めていただだろう。", onePoint: "If it had not been for... の倒置。" },
      { id: "s25", question: "A better bridge could have been built (　　　).", options: ["if they didn’t assist us", "had it been not for their help", "having had them help us", "had they offered assistance"], correct: 3, explanation: "仮定法過去完了の倒置。", translation: "もし彼らが援助を申し出てくれていたら、もっと良い橋が建てられただろうに。", onePoint: "文末に来る仮定条件の倒置。" },
      { id: "s26", question: "(　　　), he would have passed the examination.", options: ["With a little more effort", "If more little effort", "With little more a effort", "If a little more effort with"], correct: 0, explanation: "with による仮定表現。", translation: "もう少し努力していれば、彼は試験に合格していただだろうに。", onePoint: "前置詞句がIf節の代わりになります。" },
      { id: "s27", question: "I wrote to my parents; (　　　) they would have worried about me.", options: ["if", "likewise", "otherwise", "therefore"], correct: 2, explanation: "「さもなければ」は otherwise。", translation: "私は両親に手紙を書いた。さもなければ、彼らは私のことを心配しただろう。", onePoint: "otherwise ＝ if I had not written..." },
      { id: "s28", question: "A (　　　) the trouble.", options: ["careful salesperson could have avoided", "careful salesperson avoided could have", "could have avoided careful salesperson", "salesperson careful could have avoided"], correct: 0, explanation: "語順は S + could have p.p.。", translation: "注意深い販売員なら、そのトラブルを避けられただろうに。", onePoint: "主語(S)に仮定の意味が含まれる場合。" },
      { id: "s29", question: "If (　　　) us walking together, they would take you for my sister.", options: ["they have seen", "they saw", "they would see", "they will see"], correct: 1, explanation: "仮定法過去なので saw。", translation: "もし私たちが一緒に歩いているのを見たら、彼らはあなたを私の姉妹だと思うだろう。", onePoint: "現在の推測の仮定。" },
      { id: "s30", question: "You (　　　) mine. I wasn’t using it.", options: ["could borrow", "could have borrowed", "may borrow", "may have borrowed"], correct: 1, explanation: "過去の可能だった行為は could have p.p.。", translation: "私のを使えばよかったのに（借りることができたのに）。使っていなかったんだから。", onePoint: "「〜できたのに（実際はしなかった）」" }
    ]
  },
  {
    id: "infinitive",
    title: "Chapter 5: 不定詞 (Infinitives)",
    questions: [
      { id: "i1", question: "My plan ( for / to / paying / finish / is ) my car before I buy a house.", options: ["is for to finish paying", "is to finish paying for", "is paying to finish for", "is to paying finish for"], correct: 1, explanation: "「is to + 動詞」で不定詞を使い、「pay for ~」の形になるため is to finish paying for が正しい。", translation: "私の計画は、家を買う前に車の支払いを終えることです。", onePoint: "be to doで「〜すること（補語）」になります。" },
      { id: "i2", question: "For the first time in his life, Mike didn’t know what (　　　).", options: ["do", "to do", "done", "doing"], correct: 1, explanation: "疑問詞 + to不定詞の形で「何をすべきか」という意味になる。", translation: "人生で初めて、マイクは何をすべきか分かりませんでした。", onePoint: "what to do ＝ what he should do。" },
      { id: "i3", question: "We ( the / think / to / man / wrong / it / punish ).", options: ["think it wrong to punish the man", "think wrong it to punish the man", "think to punish the man it wrong", "think the man wrong to punish it"], correct: 0, explanation: "形式目的語 it を使い、think it + 形容詞 + to不定詞の形になる。", translation: "私たちは、その男を罰するのは間違っていると思う。", onePoint: "SVitC to do の重要構文です。" },
      { id: "i4", question: "This apron has no ( things / put / in / pockets / to ).", options: ["things to put in pockets", "pockets to put things in", "to put things in pockets", "pockets putting things in"], correct: 1, explanation: "名詞 + to不定詞で「〜するためのポケット」→ pockets to put things in。", translation: "このエプロンには物を入れるポケットがありません。", onePoint: "形容詞的用法の不定詞. 前置詞のinを忘れないように。" },
      { id: "i5", question: "( you / happy / tell / am / to / I ) that you have passed all the tests.", options: ["I am happy to tell you", "I happy am to tell you", "I am to happy tell you", "Am I happy to tell you"], correct: 0, explanation: "be動詞 + 形容詞 + to不定詞で感情の理由を表す。", translation: "あなたがすべてのテストに合格したことをお伝えできて嬉しいです。", onePoint: "感情を表す形容詞 + to do（感情の原因）。" },
      { id: "i6", question: "The story of Anne’s terrible accident was painful (　　　).", options: ["of listening", "to be listened", "to have listened to", "to listen to"], correct: 3, explanation: "形容詞 + to不定詞で「〜して…だ」。listen to の形になる。", translation: "アンの悲惨な事故の話は、聞いていて辛いものでした。", onePoint: "It is painful to listen to the story. の書き換え。" },
      { id: "i7", question: "I woke up to (　　　) (　　　) in the hospital.", options: ["find myself", "find me", "finding myself", "to find myself"], correct: 0, explanation: "wake up to find oneself の形で「目が覚めると〜に気づく」。", translation: "目が覚めると、私は病院にいることに気づきました。", onePoint: "不定詞の結果的用法（目が覚めた、その結果〜と分かった）。" },
      { id: "i8", question: "I went to your house in the rain, (　　　) find that you were out.", options: ["as to", "enough to", "only to", "so to"], correct: 2, explanation: "only to do で「〜したが結局…だった（残念な結果）」を表す。", translation: "雨の中あなたの家に行きましたが、結局あなたは外出中だと分かっただけでした。", onePoint: "結果を表すonly to。" },
      { id: "i9", question: "The theater’s staff members told us (　　　) during the performance.", options: ["don’t open the door", "not opening the door", "not to open the door", "not to opening the door"], correct: 2, explanation: "tell 人 not to do の形で「〜しないように言う」。", translation: "劇場のスタッフは、上演中にドアを開けないように私たちに言いました。", onePoint: "不定詞の否定形は not to do です。" },
      { id: "i10", question: "It is ( an / a person / easy / lead / natural for / to / to / want ) life.", options: ["natural for a person to want to lead an easy", "natural to a person for want to lead easy", "a person natural to want to lead easy", "natural for person to lead to want easy"], correct: 0, explanation: "It is natural for A to do の形。さらに want to lead an easy life。", translation: "人が楽な生活を送りたいと思うのは当然のことです。", onePoint: "不定詞の意味上の主語 for A。" },
      { id: "i11", question: "He ( father / it / his / to / about / thought / not / speak / best / for ) it.", options: ["thought it best for his father not to speak about", "thought best it for his father not speak about", "thought it best not for his father to speak about", "thought for his father best it not to speak about"], correct: 0, explanation: "think it + 形容詞 + for A to do の形。否定は not to の前。", translation: "彼は、父親がそれについて話さないのが一番良いと考えた。", onePoint: "形式目的語＋意味上の主語＋否定のフルセット。" },
      { id: "i12", question: "(　　　) (　　　) careless (　　　) him to make the same mistake.", options: ["It was of", "It is for", "That was of", "This is for"], correct: 0, explanation: "It was careless of him to do の形（人の性質を表す場合は of）。", translation: "同じ間違いをするなんて、彼は不注意だった。", onePoint: "性質を表す形容詞（careless, kind等）の時はofを使います。" },
      { id: "i13", question: "He seemed (　　　) his homework.", options: ["to finish", "to have finished", "finishing", "finished"], correct: 1, explanation: "seem to have + 過去分詞で「すでに〜してしまっていたようだ」。", translation: "彼は宿題を終えてしまったようでした。", onePoint: "完了不定詞（to have p.p.）は述語動詞より前の時間を表します。" },
      { id: "i14", question: "The boys decided to fight, but the girls begged them (　　　).", options: ["not to", "to not", "not", "no"], correct: 0, explanation: "beg 人 not to do の形。", translation: "少年たちは戦うことに決めたが、少女たちは彼らにそうしないように頼んだ。", onePoint: "代不定詞（toの後の動詞の省略）。" },
      { id: "i15", question: "The book was (　　　) difficult (　　　) (　　　) to understand.", options: ["too / for us", "so / that we", "very / for us", "enough / for us"], correct: 0, explanation: "too ... for 人 to do の構文。", translation: "その本は私たちには難しすぎて理解できませんでした。", onePoint: "too 〜 to ...（〜すぎて…できない）。" },
      { id: "i16", question: "John is only thirteen. He is (　　　) to get a driver’s license.", options: ["not old enough", "not too young", "too old", "young enough"], correct: 0, explanation: "not old enough to do で「〜するほど年を取っていない」。", translation: "ジョンはまだ13歳です。運転免許を取れる年齢ではありません。", onePoint: "enough to do の否定パターン。" },
      { id: "i17", question: "He is (　　　) vote for such a dishonest candidate in the election.", options: ["enough intelligent not to", "intelligent enough not to", "intelligent to not enough", "not enough intelligent to"], correct: 1, explanation: "形容詞 + enough + to do の語順. 否定は not to。", translation: "彼は選挙であんな不誠実な候補者に投票しないほど賢い。", onePoint: "形容詞 enough to do の順序に注意。" },
      { id: "i18", question: "Would you be (　　　) kind (　　　) to direct me to the library?", options: ["so / as", "too / to", "enough / to", "very / to"], correct: 0, explanation: "so kind as to do は丁寧表現。", translation: "すみませんが、図書館への道を教えていただけますか？", onePoint: "so 〜 as to ...（…するほど〜だ）。" },
      { id: "i19", question: "(　　　) go safely through this jungle of life, you must equip yourself with the proper weapons.", options: ["Whoever", "So that", "For the purpose of", "In order to"], correct: 3, explanation: "目的を表す in order to。", translation: "この人生のジャングルを安全に進むためには、適切な武器を装備しなければならない。", onePoint: "目的を強調する不定詞。" },
      { id: "i20", question: "Please pack your suitcases and leave here immediately (　　　) miss the next bus.", options: ["not so as to", "as you don’t", "not because you", "so as not to"], correct: 3, explanation: "so as not to do で「〜しないように」。", translation: "次のバスに乗り遅れないように、荷物をまとめてすぐに出発してください。", onePoint: "目的の否定表現。" }
    ]
  },
  {
    id: "gerund",
    title: "Chapter 6: 動名詞 (Gerunds)",
    questions: [
      { id: "g1", question: "In many ways, riding a motorcycle is quite different from (　　　).", options: ["to drive a car", "you drive a car", "driving a car", "when driving a car"], correct: 2, explanation: "from は前置詞なので後ろは動名詞になる。driving a car が正しい。", translation: "多くの点で、オートバイに乗ることは車を運転することとはかなり異なります。", onePoint: "前置詞の後は不定詞ではなく動名詞が基本です。" },
      { id: "g2", question: "My mother complains of (　　　) too lazy.", options: ["I am", "I being", "me to be", "my being"], correct: 3, explanation: "動名詞の意味上の主語は所有格（my）を使うのが基本。", translation: "母は私が怠けすぎだと文句を言います。", onePoint: "complains of (my) being... 「私の〜であること」に文句を言う。" },
      { id: "g3", question: "I ( am / been / part / this / of / having / proud of ) team.", options: ["am proud of having been part of this", "am proud having been of part this", "proud am of having been part this", "am having been proud of part this"], correct: 0, explanation: "be proud of + 動名詞。「having been」で完了の意味を表す。", translation: "私はこのチームの一員であったことを誇りに思っています。", onePoint: "完了動名詞（having p.p.）は「過去に〜したこと」を表します。" },
      { id: "g4", question: "I am ashamed (　　　) kind to the old woman on the train.", options: ["not of having been", "of having been not", "of having not been", "of not having been"], correct: 3, explanation: "否定は not having been の位置に置く。", translation: "私は電車であの老婦人に親切にしなかったことを恥じています。", onePoint: "動名詞の否定形は not 〜ing です。" },
      { id: "g5", question: "(a) It is useless to try to overtake them. (b) It is (　　　) use (　　　) to overtake them.", options: ["no / trying", "not / trying", "no / to try", "not / to try"], correct: 0, explanation: "It is no use ~ing の構文。", translation: "彼らに追いつこうとするのは無駄だ。", onePoint: "It is no use 〜ing = 「〜しても無駄だ」。" },
      { id: "g6", question: "There is (　　　) in discussing this matter with them.", options: ["no point", "no problem", "no difference", "no more"], correct: 0, explanation: "There is no point in ~ing で「〜しても無駄」。", translation: "彼らとこの件について話し合っても意味がない（無駄だ）。", onePoint: "no point (in) 〜ing の慣用句です。" },
      { id: "g7", question: "There ( in / be / appears / sense / to / no ) waiting for him.", options: ["appears to be no sense in", "appears no sense to be in", "no sense appears to be in", "appears to no be sense in"], correct: 0, explanation: "There appears to be no sense in ~ing の形。", translation: "彼を待っていても無意味なようだ。", onePoint: "There is no sense in 〜ing 「〜しても意味がない」。" },
      { id: "g8", question: "I’m looking forward (　　　) my friends then.", options: ["see", "seeing", "to see", "to seeing"], correct: 3, explanation: "look forward to ~ing の形。to は前置詞。", translation: "そのとき友達に会えるのを楽しみにしています。", onePoint: "最重要の「to が前置詞」な慣用句です。" },
      { id: "g9", question: "I’m not used (　　　) to a large audience.", options: ["to speaking", "to speak", "in speaking", "of speaking"], correct: 0, explanation: "be used to ~ing（〜することに慣れている）。", translation: "大勢の聴衆の前で話すことには慣れていません。", onePoint: "be used to 〜ing = 「〜に慣れている」。" },
      { id: "g10", question: "The main reason is that ( accustomed / participating / in / are / to / they / not ) a class discussion.", options: ["they are not accustomed to participating in", "they not are accustomed to participating in", "they are not participating accustomed to in", "they are accustomed not to participating in"], correct: 0, explanation: "be accustomed to ~ing の形。", translation: "主な理由は、彼らがクラス討論に参加することに慣れていないことです。", onePoint: "be accustomed to 〜ing も「慣れている」です。" },
      { id: "g11", question: "My mother objected (　　　) the mountain alone.", options: ["to my climbing", "on my climbing", "for me to climb", "me in climbing"], correct: 0, explanation: "object to ~ing の形。意味上の主語は my。", translation: "母は私が一人でその山に登ることに反対した。", onePoint: "object to (名詞/動名詞) 「〜に反対する」。" },
      { id: "g12", question: "( comes / married / when / to / it / getting ), what does a man really think?", options: ["When it comes to getting married", "When it getting comes to married", "It comes when to getting married", "Getting married when it comes to"], correct: 0, explanation: "When it comes to ~ing で「〜のこととなると」。", translation: "結婚のこととなると、男性は本当はどう考えているのでしょうか？", onePoint: "When it comes to 〜ing = 「〜の話になれば」。" },
      { id: "g13", question: "What do you say (　　　) tennis on Sunday?", options: ["about play", "to play", "for playing", "to playing"], correct: 3, explanation: "What do you say to ~ing? の形。", translation: "日曜日にテニスをするのはどうですか？", onePoint: "What do you say to 〜ing? = 「〜しませんか（勧誘）」。" },
      { id: "g14", question: "I had some difficulty (　　　) one student from another.", options: ["and telling", "in telling", "to telling", "on telling"], correct: 1, explanation: "have difficulty (in) ~ing の形。", translation: "私は学生たちの区別をつけるのに少し苦労しました。", onePoint: "tell A from B = 「AとBを区別する」。" },
      { id: "g15", question: "It is a very unusual coat, so I ( don’t / have / suppose / will / finding / you / any / trouble ) it.", options: ["don’t suppose you will have any trouble finding", "don’t suppose you have will any trouble finding", "don’t suppose will you have any trouble finding", "don’t suppose you will finding have any trouble"], correct: 0, explanation: "have trouble ~ing の形を使う。", translation: "とても珍しいコートなので、見つけるのに苦労はしないと思います。", onePoint: "have trouble 〜ing = 「〜するのに苦労する」。" },
      { id: "g16", question: "Mrs. Robinson was busy (　　　) her daughter cook in the kitchen.", options: ["help", "to help", "helping", "for helping"], correct: 2, explanation: "be busy ~ing の形。", translation: "ロビンソン夫人は、キッチンで娘の料理を手伝うのに忙しかった。", onePoint: "be busy 〜ing = 「〜するのに忙しい」。" },
      { id: "g17", question: "There is (　　　) what will happen to us tomorrow.", options: ["no having told", "no telling", "not telling", "not to tell"], correct: 1, explanation: "There is no telling で「〜は分からない」。", translation: "明日私たちに何が起こるかは分からない。", onePoint: "There is no 〜ing = 「〜できない、わからない」。" },
      { id: "g18", question: "It goes (　　　) saying that hunger is the best sauce.", options: ["without", "no", "not", "never"], correct: 0, explanation: "It goes without saying that ...（言うまでもなく）。", translation: "「空腹は最高の調味料である」ということは言うまでもありません。", onePoint: "It goes without saying that... の決まり文句。" },
      { id: "g19", question: "I have a slight headache, so I ( going / feel / out / like / don’t ) today.", options: ["don’t feel like going out", "don’t like feel going out", "feel don’t like going out", "don’t going feel like out"], correct: 0, explanation: "feel like ~ing で「〜したい気がする」。否定で「したくない」。", translation: "少し頭が痛いので、今日は外出したい気分ではありません。", onePoint: "feel like 〜ing = 「〜したい気分だ」。" },
      { id: "g20", question: "(　　　) at the station, I was able to find him.", options: ["In arriving", "On arriving", "With arriving", "Without arriving"], correct: 1, explanation: "On ~ing で「〜するとすぐに」。", translation: "駅に着くとすぐに、私は彼を見つけることができました。", onePoint: "On 〜ing = As soon as ... の意味です。" }
    ]
  },
  {
    id: "participle",
    title: "Chapter 7: 分詞 (Participles)",
    questions: [
      { id: "pt1", question: "This is in part due to the (　　　) demand of society.", options: ["grow", "grew", "grown", "growing"], correct: 3, explanation: "現在分詞 growing は「増大している」という意味で名詞 demand を修飾する。", translation: "これは部分的には社会の増大する需要によるものです。", onePoint: "growing demand（増大する需要）のように、現在分詞が名詞を修飾します。" },
      { id: "pt2", question: "A ship (　　　) more than 500 passengers is missing.", options: ["carry", "carrying", "carried", "is carried"], correct: 1, explanation: "現在分詞 carrying で「〜を乗せている船」と後ろから修飾する。", translation: "500人以上の乗客を乗せている船が行方不明です。", onePoint: "carrying ...（〜を乗せている）が後ろからshipを修飾しています。" },
      { id: "pt3", question: "The main languages (　　　) in Canada are English and French.", options: ["spoken", "spoke", "speaking", "to speak"], correct: 0, explanation: "過去分詞 spoken で受動「話されている言語」。", translation: "カナダで話されている主な言語は英語とフランス語です。", onePoint: "spoken in ...（〜で話されている）という過去分詞の形容詞的用法です。" },
      { id: "pt4", question: "Who is ( a man / with / the / woman / to / talking ) a flower in his hand?", options: ["the woman talking to a man with", "the woman to talking a man with", "talking the woman to a man with", "the woman with talking to a man"], correct: 0, explanation: "the woman talking to a man with a flower in his hand の語順。", translation: "手に花を持っている男性と話している女性は誰ですか？", onePoint: "talking to ...（〜と話している）がwomanを修飾しています。" },
      { id: "pt5", question: "There was a parade (　　　) by at the time.", options: ["has gone", "goes", "going", "will go"], correct: 2, explanation: "going by で「通り過ぎているところ」。", translation: "その時、パレードが通り過ぎていました。", onePoint: "There is A doing... で「Aが〜している」という状態を表します。" },
      { id: "pt6", question: "There was a frightening sound (　　　) in the distance.", options: ["hear", "on hearing", "heard", "hearing"], correct: 2, explanation: "sound は「聞かれるもの」なので過去分詞 heard。", translation: "遠くで恐ろしい音が聞こえました。", onePoint: "soundは「聞かれる」ものなので過去分詞heardを使います。" },
      { id: "pt7", question: "George looked (　　　) when I asked him to sing.", options: ["embarrassed", "embarrasses", "embarranging", "embarrassment"], correct: 0, explanation: "人の感情は過去分詞（〜された状態）で表す。", translation: "歌ってほしいと頼んだとき、ジョージは当惑した様子でした。", onePoint: "embarrassed（当惑した）のように、人の感情は過去分詞で表します。" },
      { id: "pt8", question: "The driver kept the engine (　　　) while we waited.", options: ["run", "to run", "running", "ran"], correct: 2, explanation: "keep + O + doing の形で「〜し続けさせる」。", translation: "私たちが待っている間、運転手はエンジンをかけっぱなしにしました。", onePoint: "keep O doing で「Oを〜している状態にしておく」です。" },
      { id: "pt9", question: "I cannot keep my eyes (　　　) to his terrible situation.", options: ["to close", "close", "closing", "closed"], correct: 3, explanation: "keep + O + 過去分詞で「〜された状態にしておく」。", translation: "彼の悲惨な状況に目を背けることはできません。", onePoint: "keep my eyes closed で「目を閉じたままにする」です。" },
      { id: "pt10", question: "I heard him (　　　) a song in the bathroom.", options: ["singing", "having sung", "to sing", "to be singing"], correct: 0, explanation: "hear + O + doing で「〜しているのを聞く」。", translation: "彼が浴室で歌を歌っているのが聞こえました。", onePoint: "hear O doing で「Oが〜しているのが聞こえる」です。" },
      { id: "pt11", question: "I heard my name (　　　) while I was sleeping.", options: ["calling", "calls", "called", "call"], correct: 2, explanation: "name は呼ばれる対象なので過去分詞 called。", translation: "寝ている間に自分の名前が呼ばれるのが聞こえました。", onePoint: "hear O done で「Oが〜されるのが聞こえる」です。" },
      { id: "pt12", question: "She was seen (　　　) into the theater with her boyfriend.", options: ["go", "going", "gone", "went"], correct: 1, explanation: "be seen + doing の形。", translation: "彼女がボーイフレンドと劇場に入っていくのが目撃されました。", onePoint: "see O doing の受動態 be seen doing です。" },
      { id: "pt13", question: "I could not make myself (　　　) in English.", options: ["to understand", "understand", "understanding", "understood"], correct: 3, explanation: "make + O + 過去分詞で「〜されるようにする」。", translation: "私の英語は通じませんでした。", onePoint: "make oneself understood で「自分の考えを理解してもらう」という慣用表現です。" },
      { id: "pt14", question: "The noise in the street was such that I couldn’t make myself (　　　).", options: ["to hear", "have heard", "hearing", "heard"], correct: 3, explanation: "自分の声が「聞かれる」なので過去分詞 heard。", translation: "通りの騒音がひどくて、私の声は届きませんでした。", onePoint: "make oneself heard で「自分の声を届かせる」です。" },
      { id: "pt15", question: "(　　　) from a big city, I don’t mind the street noise so much.", options: ["Coming", "To come", "I come", "Came"], correct: 0, explanation: "分詞構文で理由を表す。", translation: "大都市の出身なので、通りの騒音はそれほど気になりません。", onePoint: "分詞構文の基本形。理由（〜なので）を表します。" },
      { id: "pt16", question: "(　　　) what to say, I kept silent.", options: ["Knowing", "Knowing not", "Not knowing", "Known"], correct: 2, explanation: "分詞の否定は Not を前に置く。", translation: "何と言えばいいか分からず、私は黙っていました。", onePoint: "分詞構文の否定形は Not を分詞の前に置きます。" },
      { id: "pt17", question: "(　　　) his work, Peter went home and took a long hot shower.", options: ["All finishing", "Finished", "Having finished", "Have finishing"], correct: 2, explanation: "Having + 過去分詞で完了「〜してから」。", translation: "仕事を終えてから、ピーターは家に帰ってゆっくりシャワーを浴びました。", onePoint: "完了分詞構文（Having p.p.）は主節より前の時間を表します。" },
      { id: "pt18", question: "(　　　) that night, we could not observe the moon.", options: ["Having rained", "It was raining", "It having rained", "Raining"], correct: 2, explanation: "独立分詞構文（主語 it を含む）。", translation: "その夜は雨が降っていたので、月を観測することができませんでした。", onePoint: "独立分詞構文。主節と主語が異なる場合、分詞の前に主語を残します。" },
      { id: "pt19", question: "(　　　) in easy Japanese, this textbook is good for school children.", options: ["Wrote", "Written", "Writing", "To write"], correct: 1, explanation: "過去分詞 Written で「書かれている」。", translation: "易しい日本語で書かれているので、この教科書は小学生に向いています。", onePoint: "受動の分詞構文。Beingが省略されて過去分詞から始まります。" },
      { id: "pt20", question: "All things (　　　), she is still in the wrong.", options: ["considering", "considered", "were considered", "being considering"], correct: 1, explanation: "All things considered は慣用表現。", translation: "すべてを考慮しても、やはり彼女が間違っています。", onePoint: "All things considered（すべてを考慮すると）は独立分詞構文の慣用表現です。" },
      { id: "pt21", question: "Standing as it (　　　) on a hill, the restaurant commands a fine view.", options: ["could", "does", "has", "was"], correct: 1, explanation: "as it does は強調的な表現。", translation: "丘の上に立っているので、そのレストランは眺めが良いです。", onePoint: "as it does は分詞構文の意味を強調する慣用的な表現です。" },
      { id: "pt22", question: "Generally (　　　), a dog is called man’s best friend.", options: ["speaking", "to speak", "spoken", "speak"], correct: 0, explanation: "Generally speaking（一般的に言って）。", translation: "一般的に言って、犬は人間の最良の友と呼ばれています。", onePoint: "Generally speaking は独立分詞構文の慣用表現です。" },
      { id: "pt23", question: "He lay on the sofa with his (　　　) and soon fell asleep.", options: ["arms folded", "arms folding", "fold arms", "folding arms"], correct: 0, explanation: "with + 名詞 + 過去分詞で付帯状況。", translation: "彼は腕を組んでソファに横になり、すぐに眠ってしまいました。", onePoint: "with + O + p.p. で「Oを〜した状態で」という付帯状況を表します。" },
      { id: "pt24", question: "I ( a song / can’t / standing / with / sing / you ) there.", options: ["can’t sing a song with you standing", "can’t standing sing a song with you", "with you standing can’t sing a song", "can’t sing with you a song standing"], correct: 0, explanation: "with + O + doing で「〜している状態で」。", translation: "あなたがそこに立っている状態では、私は歌を歌えません。", onePoint: "with + O + doing で「Oが〜している状態で」という付帯状況です。" }
    ]
  },
  {
    id: "comparison",
    title: "Chapter 8: 比較 (Comparison)",
    questions: [
      { id: "c1", question: "He is (　　　) as (　　　) (　　　) he looks.", options: ["not / old / as", "not / as / old", "no / as / old", "not / older / than"], correct: 0, explanation: "「見かけほど〜ではない」は not as ~ as を使い、not as old as he looks となる。", translation: "彼は見かけほど老けてはいません。", onePoint: "not as ~ as ... で「…ほど〜ではない」という同等比較の否定を表します。" },
      { id: "c2", question: "My brother works longer but doesn’t earn ( money / as / do / as / you / much ).", options: ["as much money as you do", "as money much as you do", "much as money as you do", "as much money you do as"], correct: 0, explanation: "比較は as much money as + 主語 + 動詞。", translation: "私の兄はより長く働いていますが、あなたほど多くのお金を稼いでいません。", onePoint: "as + 形容詞 + 名詞 + as ... の語順に注意しましょう。" },
      { id: "c3", question: "The new factory ( times / large as / as / three / is ) the old one.", options: ["is three times as large as", "three times as large as is", "is as large as three times", "is three times large as"], correct: 0, explanation: "「〜倍の大きさ」は three times as large as ... と表現する。", translation: "新しい工場は古い工場の3倍の大きさです。", onePoint: "倍数表現は「倍数 + as ~ as ...」の形が基本です。" },
      { id: "c4", question: "This box is (　　　) as that one.", options: ["twice as heavy", "twice heavier", "as twice heavy", "heavy as twice"], correct: 0, explanation: "「2倍重い」は twice as heavy as ...。", translation: "この箱はあの箱の2倍の重さです。", onePoint: "twice（2倍）も as ~ as の前に置きます。" },
      { id: "c5", question: "He is (　　　) than I am.", options: ["more older", "older", "more old", "elder"], correct: 1, explanation: "old の比較級は older。more older は二重比較なので不可。", translation: "彼は私よりも年上です。", onePoint: "1音節の形容詞は通常 -er をつけて比較級にします。" },
      { id: "c6", question: "This book is (　　　) than that one.", options: ["more useful", "usefuler", "most useful", "useful"], correct: 0, explanation: "useful のような長い単語は more をつけて比較級にする。", translation: "この本はあの本よりも役に立ちます。", onePoint: "長い形容詞（通常2音節以上）は more を使います。" },
      { id: "c7", question: "The population of Tokyo is (　　　) than (　　　) of Osaka.", options: ["larger / that", "larger / those", "more / that", "more / those"], correct: 0, explanation: "人口が多いは large を使い、繰り返しを避けるために that を使う。", translation: "東京の人口は大阪の人口よりも多いです。", onePoint: "population（人口）の大小は large / small で表します。" },
      { id: "c8", question: "He is (　　　) of the two boys.", options: ["the taller", "taller", "the tallest", "tallest"], correct: 0, explanation: "「2人のうちでより〜」は the + 比較級を使う。", translation: "彼は2人の少年のうちで背が高い方です。", onePoint: "2人の比較で the をつける特殊なパターンです。" },
      { id: "c9", question: "The (　　　) you study, the (　　　) you will learn.", options: ["more / more", "most / most", "harder / more", "hardest / most"], correct: 2, explanation: "the + 比較級, the + 比較級で「〜すればするほど、ますます…」。", translation: "勉強すればするほど、より多くのことを学ぶでしょう。", onePoint: "比例関係を表す重要な構文です。" },
      { id: "c10", question: "It is getting (　　　) and (　　　) every day.", options: ["warmer / warmer", "warm / warm", "warmest / warmest", "more warm / more warm"], correct: 0, explanation: "比較級 + and + 比較級で「ますます〜」。", translation: "毎日ますます暖かくなってきています。", onePoint: "変化の進行を表す表現です。" },
      { id: "c11", question: "He is (　　　) than (　　　).", options: ["taller / me", "more tall / me", "tallest / I", "taller / I"], correct: 0, explanation: "口語では than の後ろに目的格（me）がよく使われる。", translation: "彼は私よりも背が高いです。", onePoint: "than I (am) が正式ですが、than me も一般的です。" },
      { id: "c12", question: "This is the (　　　) movie I have ever seen.", options: ["best", "better", "goodest", "most good"], correct: 0, explanation: "good の最上級は best。", translation: "これは私が今まで見た中で最高の映画です。", onePoint: "have ever seen（今まで見た中で）は最上級と相性が良いです。" },
      { id: "c13", question: "He is (　　　) player (　　　) the team.", options: ["the best / in", "the best / of", "best / in", "best / of"], correct: 0, explanation: "最上級には the をつけ、範囲を表す時は in を使う。", translation: "彼はチームで最高の選手です。", onePoint: "範囲（単数名詞）なら in、複数を比べるなら of を使います。" },
      { id: "c14", question: "Mount Fuji is (　　　) mountain in Japan.", options: ["the highest", "higher", "highest", "the most high"], correct: 0, explanation: "最上級 the highest。", translation: "富士山は日本で最も高い山です。", onePoint: "最上級の基本形です。" },
      { id: "c15", question: "She is (　　　) of the three sisters.", options: ["the youngest", "youngest", "the younger", "younger"], correct: 0, explanation: "3人以上の比較なので最上級 the youngest。", translation: "彼女は3人姉妹の中で一番若いです。", onePoint: "of the three（3人の中で）は最上級の合図です。" },
      { id: "c16", question: "No other river in the world is (　　　) as the Nile.", options: ["as long", "longer", "longest", "so long"], correct: 0, explanation: "No other ... as ~ as ... で「…ほど〜なものはない（＝…が一番〜だ）」。", translation: "世界でナイル川ほど長い川はありません。", onePoint: "比較級や原級を使って最上級の意味を表す書き換え表現です。" },
      { id: "c17", question: "No other mountain in Japan is (　　　) than Mount Fuji.", options: ["higher", "as high", "highest", "the highest"], correct: 0, explanation: "No other ... 比較級 than ... で「…より〜なものはない」。", translation: "日本で富士山より高い山はありません。", onePoint: "これも最上級の意味になる比較級の構文です。" },
      { id: "c18", question: "Mount Fuji is higher than (　　　) other mountain in Japan.", options: ["any", "all", "some", "no"], correct: 0, explanation: "比較級 + than any other + 単数名詞で「他のどの〜よりも…」。", translation: "富士山は日本の他のどの山よりも高いです。", onePoint: "any other の後は単数名詞（mountain）になるのがポイントです。" },
      { id: "c19", question: "He is (　　　) than (　　　).", options: ["more intelligent / wise", "more intelligent / than wise", "intelligent / than wise", "more intelligent than wise"], correct: 0, explanation: "同一人物の性質を比べる時は、短い単語でも more ~ than ... を使う。", translation: "彼は賢いというよりは知的だ。", onePoint: "more A than B（BというよりむしろA）という構文です。" },
      { id: "c20", question: "He is (　　　) a poet (　　　) a novelist.", options: ["not so much / as", "not as much / as", "more / as", "less / than"], correct: 0, explanation: "not so much A as B で「AというよりむしろB」。", translation: "彼は詩人というよりはむしろ小説家だ。", onePoint: "more B than A と書き換え可能です。" },
      { id: "c21", question: "I am (　　　) than (　　　).", options: ["less / tall", "not / tall", "no / tall", "less / taller"], correct: 0, explanation: "less + 原級 + than ... で「…ほど〜ではない（劣等比較）」。", translation: "私は彼ほど背が高くありません。", onePoint: "not as ~ as ... とほぼ同じ意味になります。" },
      { id: "c22", question: "He is (　　　) to me.", options: ["senior", "older", "superior", "junior"], correct: 0, explanation: "senior, junior, superior, inferior は than ではなく to を使う。", translation: "彼は私より年上（先輩）です。", onePoint: "ラテン系比較級と呼ばれる単語は to を使います。" },
      { id: "c23", question: "I prefer tea (　　　) coffee.", options: ["to", "than", "for", "as"], correct: 0, explanation: "prefer A to B で「BよりAを好む」。", translation: "私はコーヒーより紅茶が好きです。", onePoint: "これも than ではなく to を使う重要表現です。" },
      { id: "c24", question: "He has (　　　) as five hundred books.", options: ["as many", "as much", "so many", "so much"], correct: 0, explanation: "数（books）を強調する時は as many as ...（〜もの数）。", translation: "彼は500冊もの本を持っています。", onePoint: "量を強調する時は as much as を使います。" },
      { id: "c25", question: "He paid (　　　) as 10,000 yen for the ticket.", options: ["as much", "as many", "so much", "so many"], correct: 0, explanation: "金額（yen）を強調する時は as much as ...（〜もの金額）。", translation: "彼はチケットに1万円もの金額を払いました。", onePoint: "不可算名詞的な扱い（金額、重さ等）には much を使います。" },
      { id: "c26", question: "As (　　　) as (　　　), he didn’t show up.", options: ["far / I know", "long / I know", "far / I am concerned", "long / I am concerned"], correct: 0, explanation: "As far as I know で「私の知る限り」。", translation: "私の知る限り、彼は現れませんでした。", onePoint: "範囲を表す as far as と、時間を表す as long as を区別しましょう。" },
      { id: "c27", question: "You can stay here as (　　　) as you like.", options: ["long", "far", "much", "soon"], correct: 0, explanation: "as long as ... で「〜する間は、〜しさえすれば」。", translation: "好きなだけここにいていいですよ。", onePoint: "条件や期間を表す時に使われます。" },
      { id: "c28", question: "He is (　　　) than (　　　).", options: ["no less / rich", "no more / rich", "not less / rich", "not more / rich"], correct: 0, explanation: "no less than ... で「〜に劣らず（〜も）」。", translation: "彼は彼に劣らず金持ちだ（彼と同様に金持ちだ）。", onePoint: "no + 比較級 は「差がゼロ」であることを強調します。" },
      { id: "c29", question: "I have (　　　) than 1,000 yen.", options: ["no more", "no less", "not more", "not less"], correct: 0, explanation: "no more than ... で「たったの〜（only）」。", translation: "私はたった1,000円しか持っていません。", onePoint: "「〜しかない」という少なさを強調する表現です。" },
      { id: "c30", question: "I have (　　　) than 1,000 yen.", options: ["no less", "no more", "not less", "not more"], correct: 0, explanation: "no less than ... で「〜も（as much as）」。", translation: "私は1,000円も持っています。", onePoint: "「〜もある」という多さを強調する表現です。" },
      { id: "c31", question: "A whale is (　　　) a fish (　　　) a horse is.", options: ["no more / than", "no less / than", "not more / than", "not less / than"], correct: 0, explanation: "no more A than B で「Bが〜でないのと同様にAも〜でない」。", translation: "クジラが魚でないのは、馬が魚でないのと同様だ。", onePoint: "クジラの公式と呼ばれる有名な構文です。" },
      { id: "c32", question: "He is (　　　) a gentleman (　　　) his brother is.", options: ["no less / than", "no more / than", "not less / than", "not more / than"], correct: 0, explanation: "no less A than B で「Bが〜であるのと同様にAも〜である」。", translation: "彼が紳士なのは、彼の兄が紳士なのと同じだ。", onePoint: "肯定的な内容を強調する構文です。" },
      { id: "c33", question: "He is (　　　) than (　　　).", options: ["none the / wiser", "none the / wise", "none / wiser", "none / wise"], correct: 0, explanation: "none the + 比較級 + for ... で「〜だからといって少しも…ない」。", translation: "彼はいくら勉強しても少しも賢くなりません。", onePoint: "理由があっても結果が変わらないことを表します。" },
      { id: "c34", question: "I like him (　　　) (　　　) (　　　) for his faults.", options: ["all the better", "all the best", "none the better", "none the best"], correct: 0, explanation: "all the + 比較級 + for ... で「〜なのでますます…」。", translation: "欠点があるからこそ、私はますます彼が好きだ。", onePoint: "理由によって程度が増すことを表します。" },
      { id: "c35", question: "He (　　　) knows (　　　) (　　　) his own name.", options: ["much less / how to write", "much more / how to write", "still less / how to write", "still more / how to write"], correct: 0, explanation: "much less ... で「まして〜ない（否定文の後）」。", translation: "彼は自分の名前の書き方さえ知らない、ましてや難しい漢字など書けるはずがない。", onePoint: "否定をさらに強調する表現です。" },
      { id: "c36", question: "He can speak English, (　　　) French.", options: ["much more", "much less", "still less", "no more"], correct: 0, explanation: "much more ... で「まして〜（肯定文の後）」。", translation: "彼は英語が話せる、ましてやフランス語ならなおさらだ。", onePoint: "肯定をさらに強調する表現です。" },
      { id: "c37", question: "He is (　　　) (　　　) (　　　) a genius.", options: ["nothing less than", "nothing more than", "no more than", "no less than"], correct: 0, explanation: "nothing less than ... で「〜に他ならない、まさに〜だ」。", translation: "彼はまさに天才に他ならない。", onePoint: "強い肯定を表す慣用句です。" },
      { id: "c38", question: "It is (　　　) (　　　) (　　　) a joke.", options: ["nothing more than", "nothing less than", "no more than", "no less than"], correct: 0, explanation: "nothing more than ... で「〜にすぎない（only）」。", translation: "それは単なる冗談にすぎない。", onePoint: "「〜以上のものではない」というニュアンスです。" },
      { id: "c39", question: "He is (　　　) the last person to tell a lie.", options: ["by far", "much", "very", "the very"], correct: 0, explanation: "最上級を強調する by far。", translation: "彼は絶対に嘘をつくような人ではありません（嘘をつく可能性が最も低い人です）。", onePoint: "the last person to do（決して〜しない人）は最上級相当の表現です。" },
      { id: "c40", question: "This is (　　　) the best book I have ever read.", options: ["by far", "much", "very", "so"], correct: 0, explanation: "最上級を強調する by far / much。", translation: "これは私が今まで読んだ中で断然最高の本です。", onePoint: "最上級の強調には by far や much がよく使われます。" }
    ]
  },
  {
    id: "pronouns",
    title: "Chapter 9: 代名詞 (Pronouns)",
    questions: [
      { id: "pr1", question: "“Have you ever seen a bear?” “Yes, I saw (　　　) in Ueno Zoo three years ago.”", options: ["it", "that", "one", "him"], correct: 2, explanation: "同種の別のものを指すときは one を使う。", translation: "「クマを見たことがありますか？」「はい、3年前に上野動物園で1頭見ました。」", onePoint: "不特定の「1つ（1頭）」を指すときは one を使います。" },
      { id: "pr2", question: "I will lend Jane the money if she needs (　　　).", options: ["one", "it", "the one", "so"], correct: 1, explanation: "特定の「そのお金」を指すので it。", translation: "もしジェーンがお金を必要としているなら、貸してあげよう。", onePoint: "前に出た特定の名詞を指すときは it を使います。" },
      { id: "pr3", question: "“What kind of watch shall I buy?” “Get (　　　).”", options: ["one Swiss", "French one", "a Japanese one", "American watch"], correct: 2, explanation: "a + 形容詞 + one の形で表す。", translation: "「どんな時計を買えばいいかな？」「日本製のものを買いなよ。」", onePoint: "「形容詞＋one」で「〜なもの」という意味になります。" },
      { id: "pr4", question: "“Then why don’t you use (　　　) you were using before?”", options: ["a one", "it", "one another", "the one"], correct: 3, explanation: "特定の「以前使っていたもの」は the one。", translation: "「じゃあ、どうして以前使っていたものを使わないの？」", onePoint: "修飾語がついて特定される場合は the one を使います。" },
      { id: "pr5", question: "Yoshiko likes red wine better than (　　　).", options: ["a white one", "white one", "white", "the white one"], correct: 2, explanation: "wine は不可算名詞なので one は不要。", translation: "ヨシコは白ワインよりも赤ワインの方が好きです。", onePoint: "one は数えられる名詞の代わりなので、不可算名詞には使いません。" },
      { id: "pr6", question: "These shirts are too expensive. May I see some cheaper (　　　)?", options: ["ones", "one", "any", "other"], correct: 0, explanation: "複数形の代名詞は ones。", translation: "これらのシャツは高すぎます。もっと安いものをいくつか見せてもらえますか？", onePoint: "複数名詞の代わりは ones を使います。" },
      { id: "pr7", question: "The new designs are more elegant than the old (　　　).", options: ["it", "that", "ones", "them"], correct: 2, explanation: "複数の design を受けるので ones。", translation: "新しいデザインは古いものよりもエレガントです。", onePoint: "designs を受けているので複数形の ones です。" },
      { id: "pr8", question: "The population of Tokyo is larger than (　　　) of Osaka.", options: ["those", "which", "one", "that"], correct: 3, explanation: "不可算名詞の代用は that。", translation: "東京の人口は大阪の人口よりも多いです。", onePoint: "「A of B」の繰り返しを避ける that は頻出です。" },
      { id: "pr9", question: "The educational system of Japan is ( from / different / quite / the / of / that / United States ).", options: ["quite different from that of the United States", "different quite from that of the United States", "quite from different that of the United States", "different from quite that of the United States"], correct: 0, explanation: "that of ～で「〜のもの」。", translation: "日本の教育制度はアメリカのそれとはかなり異なっています。", onePoint: "that of the United States = the educational system of the United States。" },
      { id: "pr10", question: "Cars imported from other countries are a lot better than (　　　) made in the country.", options: ["all", "them", "those", "which"], correct: 2, explanation: "複数の cars を受けるので those。", translation: "他国から輸入された車は、国内で作られたものよりもずっと良いです。", onePoint: "複数名詞の繰り返しを避けるときは those を使います。" },
      { id: "pr11", question: "(　　　) present at the meeting supported the plan.", options: ["They", "That", "Who", "Those"], correct: 3, explanation: "those present（出席していた人々）。", translation: "会議に出席していた人々はその計画を支持しました。", onePoint: "those who were present の who were が省略された形です。" },
      { id: "pr12", question: "Americans expect honest answers and will take answers as (　　　).", options: ["it", "so", "such", "well"], correct: 2, explanation: "such は「そのようなもの」。", translation: "アメリカ人は正直な答えを期待し、答えをそのようなものとして受け取ります。", onePoint: "as such で「それ自体として、そのようなものとして」という意味です。" },
      { id: "pr13", question: "( it / that / to / Tom / realize / surprised ) he hadn’t thought about the importance of the plan.", options: ["It surprised Tom to realize that", "Tom surprised it to realize that", "It Tom surprised to realize that", "Surprised Tom it to realize that"], correct: 0, explanation: "形式主語 it の構文。", translation: "その計画の重要性について考えていなかったことに気づき、トムは驚きました。", onePoint: "It surprises A to do... 「〜することはAを驚かせる」。" },
      { id: "pr14", question: "I thought ( for / that / America / strange / she / it / without saying / had left ) good-bye.", options: ["it strange that she had left for America without saying", "that strange it she had left for America without saying", "it that strange she had left for America without saying", "strange it that she had left for America without saying"], correct: 0, explanation: "it + 形容詞 + that節。", translation: "彼女がさよならも言わずにアメリカへ発ったのは奇妙だと私は思いました。", onePoint: "think it C that... の形式目的語構文です。" },
      { id: "pr15", question: "I ( my uncle / it / owe / succeeded / that / to / in / I ) business.", options: ["owe it to my uncle that I succeeded in", "I owe to my uncle it that succeeded in", "owe my uncle it that I succeeded in", "I owe it that my uncle succeeded in"], correct: 0, explanation: "owe it to A that S（SはAのおかげ）。", translation: "私がビジネスで成功したのは叔父のおかげです。", onePoint: "owe it to A that... 「〜なのはAのおかげだ」。" },
      { id: "pr16", question: "They let him borrow (　　　).", options: ["their", "theirs", "them", "themselves"], correct: 1, explanation: "所有代名詞は theirs。", translation: "彼らは彼に自分たちのものを貸してあげました。", onePoint: "theirs = their + 名詞（ここでは車や道具など）。" },
      { id: "pr17", question: "(　　　) was a present from my father.", options: ["My old camera of this", "My old this camera", "This my old camera", "This old camera of mine"], correct: 3, explanation: "a friend of mine 型。", translation: "この私の古いカメラは父からのプレゼントでした。", onePoint: "this や my を並べて使うことはできないので、this ... of mine の形にします。" },
      { id: "pr18", question: "(　　　) of us had enough money.", options: ["either", "neither", "no one", "no"], correct: 1, explanation: "2人とも〜ない → neither。", translation: "私たちのどちらも十分なお金を持っていませんでした。", onePoint: "2つのうち「どちらも〜ない」は neither です。" },
      { id: "pr19", question: "I don’t want (　　　), thanks.", options: ["both", "either", "neither", "none of these"], correct: 1, explanation: "どちらもいらない → not either。", translation: "どちらもいりません、ありがとう。", onePoint: "not either = neither です。" },
      { id: "pr20", question: "There are many shops on (　　　) side of the road.", options: ["any", "another", "either", "both"], correct: 2, explanation: "either side = 両側。", translation: "道路の両側にたくさんの店があります。", onePoint: "either side は「どちらか一方の側」から転じて「両側」を意味します。" },
      { id: "pr21", question: "(　　　) of the three children were hurt.", options: ["either", "neither", "nobody", "none"], correct: 3, explanation: "3人以上 → none。", translation: "3人の子供のうち誰も怪我をしませんでした。", onePoint: "3つ以上のうち「どれも〜ない」は none です。" },
      { id: "pr22", question: "There was (　　　) left.", options: ["none", "no", "any", "much"], correct: 0, explanation: "none = 何もない。", translation: "何も残っていませんでした。", onePoint: "none は代名詞として「何も〜ない」を表します。" },
      { id: "pr23", question: "(　　　) of these four students has written an essay.", options: ["Both", "Every", "Each", "Some"], correct: 2, explanation: "each は単数扱い。", translation: "これら4人の学生のそれぞれがエッセイを書きました。", onePoint: "each of ... は単数扱いで動詞も has になります。" },
      { id: "pr24", question: "(　　　) parents will come next Monday.", options: ["His both", "Both his", "His both of", "Both his of"], correct: 1, explanation: "Both + 所有格 + 名詞。", translation: "彼の両親は来週の月曜日に来ます。", onePoint: "both の位置（所有格の前）に注意しましょう。" },
      { id: "pr25", question: "You can catch (　　　) of these buses.", options: ["any", "every", "most", "some"], correct: 0, explanation: "どれでも → any。", translation: "これらのバスのどれにでも乗れますよ。", onePoint: "肯定文の any は「どれでも」という意味になります。" },
      { id: "pr26", question: "Tom and Mary became (　　　) through mutual friends.", options: ["acquainted each other", "acquainted themselves", "acquainted with", "acquainted with each other"], correct: 3, explanation: "be acquainted with each other。", translation: "トムとメアリーは共通の友人を通じて知り合いになりました。", onePoint: "become acquainted with each other で「お互いに知り合いになる」。" },
      { id: "pr27", question: "I would like to visit (　　　) in the world.", options: ["every country", "all country", "every countries", "every places"], correct: 0, explanation: "every + 単数名詞。", translation: "私は世界のすべての国を訪れたいです。", onePoint: "every の後は必ず単数名詞が来ます。" },
      { id: "pr28", question: "Please take one of these pills (　　　) (　　　) hours.", options: ["every six", "each six", "six every", "six each"], correct: 0, explanation: "every six hours（6時間ごと）。", translation: "これらの錠剤を6時間おきに1錠飲んでください。", onePoint: "every + 数 + 複数名詞 で「〜ごとに」を表します。" },
      { id: "pr29", question: "Susan has a lesson (　　　) weekday.", options: ["every one", "every other", "every third", "day after"], correct: 1, explanation: "every other day（1日おき）。", translation: "スーザンは1日おきにレッスンがあります。", onePoint: "every other ... で「1つおきの〜」という意味です。" },
      { id: "pr30", question: "I can’t tell one from (　　　).", options: ["another", "other", "others", "the other"], correct: 3, explanation: "one ... the other。", translation: "私には一方ともう一方の区別がつきません。", onePoint: "2つのうち「一方は〜、もう一方は…」は one ... the other です。" },
      { id: "pr31", question: "I’m going to get (　　　) one.", options: ["another", "new", "different", "other"], correct: 0, explanation: "another = もう一つの。", translation: "別のものを手に入れるつもりです。", onePoint: "another は an + other で「もう1つの別のもの」です。" },
      { id: "pr32", question: "One lives in Chicago and (　　　) live in New York.", options: ["other", "others", "another", "the others"], correct: 3, explanation: "残り全部 → the others。", translation: "1人はシカゴに住んでいて、残りの人たちはニューヨークに住んでいます。", onePoint: "特定のグループの「残りの全員」は the others です。" },
      { id: "pr33", question: "Some like volleyball and (　　　) enjoy tennis.", options: ["another", "other", "others", "the other"], correct: 2, explanation: "others = 他の人々。", translation: "バレーボールが好きな人もいれば、テニスを楽しむ人もいます。", onePoint: "some ... others ... で「〜な人もいれば、…な人もいる」。" },
      { id: "pr34", question: "Passengers came in one after (　　　).", options: ["another", "one", "others", "two"], correct: 0, explanation: "one after another（次々に）。", translation: "乗客が次から次へと入ってきました。", onePoint: "one after another は「続々と、次々に」という熟語です。" },
      { id: "pr35", question: "You’ll have to pay (　　　) ten dollars.", options: ["another", "other", "others", "the another"], correct: 0, explanation: "another + 数 = さらに〜。", translation: "さらに10ドル支払わなければなりません。", onePoint: "another + 数詞 + 複数名詞 で「さらに〜」を表します。" },
      { id: "pr36", question: "He doesn’t understand the feelings of (　　　).", options: ["other", "others", "peoples", "another"], correct: 1, explanation: "others = 他人。", translation: "彼は他人の気持ちが理解できません。", onePoint: "others で「他人、他の人々」を指します。" },
      { id: "pr37", question: "He can answer (　　　) questions I ask him.", options: ["almost", "almost of", "all most", "most of the"], correct: 3, explanation: "most of the + 名詞。", translation: "彼は私が尋ねる質問のほとんどに答えることができます。", onePoint: "most of the ... で「〜の大部分」です。" },
      { id: "pr38", question: "(　　　) the seats are reserved today.", options: ["Almost all of", "Almost of", "Almost", "The most of"], correct: 0, explanation: "almost all of。", translation: "今日はほとんどすべての席が予約されています。", onePoint: "almost all of the ... で「〜のほとんどすべて」です。" },
      { id: "pr39", question: "(　　　) Japanese like to eat rice.", options: ["Almost all", "Most of", "Almost", "Almost of"], correct: 0, explanation: "Almost all + 複数名詞。", translation: "ほとんどすべての日本人が米を食べるのが好きです。", onePoint: "almost は副詞なので直接名詞を修飾できません。" },
      { id: "pr40", question: "“Will the library be open?” “(　　　)”", options: ["To get some books.", "I love to read.", "I suppose so.", "Not many people."], correct: 2, explanation: "I suppose so（そう思う）。", translation: "「図書館は開いているかな？」「そう思うよ。」", onePoint: "肯定の応答として I suppose so はよく使われます。" },
      { id: "pr41", question: "That wasn’t wise, was it? I (　　　).", options: ["don’t suppose", "don’t suppose it", "suppose it not", "suppose not"], correct: 3, explanation: "I suppose not（そうは思わない）。", translation: "「あれは賢明じゃなかったね？」「そうは思わないよ（＝賢明だったと思う）。」", onePoint: "否定の応答は I suppose not です。" },
      { id: "pr42", question: "He had (　　　) to do with it.", options: ["nobody", "anything", "anybody", "nothing"], correct: 3, explanation: "have nothing to do with。", translation: "彼はそれとは全く関係がありませんでした。", onePoint: "have nothing to do with ... で「〜と無関係だ」。" },
      { id: "pr43", question: "I got the book for nothing.", options: ["free of charge", "for a charge", "at a charge", "with a charge"], correct: 0, explanation: "for nothing = 無料で。", translation: "私はその本を無料で手に入れました。", onePoint: "for nothing は「無料で」または「無駄に」という意味があります。" },
      { id: "pr44", question: "There is something (　　　) (　　　) my computer.", options: ["wrong with", "bad with", "wrong to", "bad to"], correct: 0, explanation: "something wrong with。", translation: "私のコンピュータはどこか調子が悪いです。", onePoint: "There is something wrong with ... で「〜の調子が悪い」。" },
      { id: "pr45", question: "We enjoyed (　　　) very much.", options: ["us", "with us", "ourselves", "by ourselves"], correct: 2, explanation: "enjoy oneself。", translation: "私たちはとても楽しみました。", onePoint: "enjoy oneself で「楽しむ」という再帰代名詞の用法です。" },
      { id: "pr46", question: "Please help (　　　) to some cakes.", options: ["myself", "itself", "yourself", "ourselves"], correct: 2, explanation: "help yourself（ご自由に）。", translation: "ケーキをご自由にどうぞ。", onePoint: "help yourself to ... で「〜を自由に取って食べる」。" },
      { id: "pr47", question: "Just (　　　) at home.", options: ["you’re supposed", "you’re leaving", "make yourself", "get used to"], correct: 2, explanation: "make yourself at home。", translation: "どうぞおくつろぎください。", onePoint: "make yourself at home で「自分の家にいるようにくつろぐ」。" },
      { id: "pr48", question: "I’ve been living (　　　) myself.", options: ["from", "at", "into", "by"], correct: 3, explanation: "by oneself（一人で）。", translation: "私はずっと一人で暮らしています。", onePoint: "by oneself で「独力で」または「一人で」です。" },
      { id: "pr49", question: "(　　　) ourselves, I’d rather stay home.", options: ["As", "With", "From", "Between"], correct: 3, explanation: "between ourselves（ここだけの話）。", translation: "ここだけの話ですが、私はむしろ家にいたいです。", onePoint: "between ourselves で「内緒の話だが」という意味です。" },
      { id: "pr50", question: "He was beside himself with rage.", options: ["a bit angry", "a bit relieved", "very relieved", "very angry"], correct: 3, explanation: "beside oneself = 我を忘れるほど。", translation: "彼は怒りで我を忘れていました。", onePoint: "beside oneself with ... で「〜で我を忘れる」。" },
      { id: "pr51", question: "Hard work (　　　) itself is a rich source of happiness.", options: ["in", "by", "with", "for"], correct: 0, explanation: "in itself（それ自体）。", translation: "勤めることそれ自体が、幸福の豊かな源泉です。", onePoint: "in itself で「それ自体、本来」という意味です。" }
    ]
  },
  {
    id: "relatives",
    title: "Chapter 10: 関係詞 (Relatives)",
    questions: [
      {
        id: "r1",
        question: "The teacher told some students (　　　) made mistakes in their spelling to remain after class.",
        options: ["which", "who", "whom", "whose"],
        correct: 1,
        explanation: "先行詞はstudents（人）で主語なのでwho。",
        translation: "先生は、綴りの間違いをした数人の生徒に放課後残るように言いました。",
        onePoint: "先行詞が「人」で、空所の後ろに動詞が続く場合は主格の who を使います。"
      },
      {
        id: "r2",
        question: "She is a girl (　　　) it is difficult to get to know well.",
        options: ["as", "whose", "what", "whom"],
        correct: 3,
        explanation: "knowの目的語になるためwhom。",
        translation: "彼女は、親しくなるのが難しい女の子です。",
        onePoint: "knowの目的語が欠けているので目的格の whom を使います。口語では who が使われることも多いです。"
      },
      {
        id: "r3",
        question: "We are approaching another revolution (　　　) will rival the Industrial Revolution.",
        options: ["which", "what", "who", "it"],
        correct: 0,
        explanation: "revolution（モノ）を説明する主語なのでwhich。",
        translation: "私たちは、産業革命に匹敵するような新たな革命に近づいています。",
        onePoint: "先行詞が「物」で、主語の働きをする場合は which を使います。"
      },
      {
        id: "r4",
        question: "He is ( taught / I / of / English / students / one / my ) twenty years ago.",
        options: [
          "one of my students I taught English",
          "one my students of I taught English",
          "I taught one of my students English",
          "one of students my I taught English"
        ],
        correct: 0,
        explanation: "「私が英語を教えた学生の1人」＝one of my students (whom) I taught English。",
        translation: "彼は、私が20年前に英語を教えた教え子の一人です。",
        onePoint: "関係代名詞の目的格は省略されることが非常に多いです。"
      },
      {
        id: "r5",
        question: "A doctor (　　　) job is operating on patients is called a surgeon.",
        options: ["who", "whose", "whom", "that"],
        correct: 1,
        explanation: "所有関係なのでwhose。",
        translation: "患者の手術をすることが仕事である医師は、外科医と呼ばれます。",
        onePoint: "「〜の仕事」という所有の関係を表す場合は whose を使います。"
      },
      {
        id: "r6",
        question: "Let’s build a tower (　　　) top will reach up to heaven.",
        options: ["which", "whose", "whom", "that"],
        correct: 1,
        explanation: "towerの所有＝whose top。",
        translation: "頂上が天まで届くような塔を建てましょう。",
        onePoint: "無生物の所有格も whose で表すことができます。"
      },
      {
        id: "r7",
        question: "That restaurant the roof (　　　) (　　　) is painted yellow is going out of business.",
        options: ["of which", "which of", "whose", "of that"],
        correct: 0,
        explanation: "the roof of which = whose roof。",
        translation: "屋根が黄色く塗られているあのレストランは、廃業する予定です。",
        onePoint: "「the + 名詞 + of which」は「whose + 名詞」と同じ意味になります。"
      },
      {
        id: "r8",
        question: "She has a clever son (　　　).",
        options: ["of whom she is proud", "she is proud of", "of that she is proud", "that she is proud of"],
        correct: 0,
        explanation: "前置詞の後にthatは使えない。",
        translation: "彼女には自慢の賢い息子がいます。",
        onePoint: "関係代名詞 that は前置詞の直後に置くことはできません。"
      },
      {
        id: "r9",
        question: "Flying ( only / he / the / interested / thing / was / in / was ).",
        options: [
          "was the only thing he was interested in",
          "the only thing was he interested in",
          "he was the only thing interested in",
          "was only the thing he interested in"
        ],
        correct: 0,
        explanation: "the only thing (that) he was interested in。",
        translation: "飛行機を操縦することだけが、彼の興味のあることでした。",
        onePoint: "先行詞に only がつく場合、関係代名詞は that が好まれます（ここでは省略されています）。"
      },
      {
        id: "r10",
        question: "These are the tools (　　　) he built his own house.",
        options: ["which", "that", "with which", "with that"],
        correct: 2,
        explanation: "with which = 道具で。thatは不可。",
        translation: "これらは、彼が自分の家を建てるのに使った道具です。",
        onePoint: "「その道具を使って」という意味なので with which となります。"
      },
      {
        id: "r11",
        question: "This is the park (　　　) Mozart used to take a walk.",
        options: ["that", "where", "which", "why"],
        correct: 1,
        explanation: "場所なのでwhere。",
        translation: "ここはモーツァルトがかつて散歩をしていた公園です。",
        onePoint: "先行詞が場所で、関係詞節の中で副詞の働き（そこで）をする場合は where を使います。"
      },
      {
        id: "r12",
        question: "The mountain (　　　) you climbed is the second highest.",
        options: ["what", "whom", "which", "where"],
        correct: 2,
        explanation: "目的語になる関係代名詞which。",
        translation: "あなたが登った山は、2番目に高い山です。",
        onePoint: "climb の目的語が欠けているので、関係副詞 where ではなく関係代名詞 which を使います。"
      },
      {
        id: "r13",
        question: "The time will soon come (　　　) the war will end.",
        options: ["when", "what", "why", "how"],
        correct: 0,
        explanation: "timeに対応→when。",
        translation: "その戦争が終わる時がまもなく来るでしょう。",
        onePoint: "先行詞が time なので、関係副詞 when を使います。"
      },
      {
        id: "r14",
        question: "There are reasons (　　　) we should not agree.",
        options: ["how", "where", "which", "why"],
        correct: 3,
        explanation: "reason → why。",
        translation: "私たちが同意すべきではない理由がいくつかあります。",
        onePoint: "先行詞が reason なので、関係副詞 why を使います。"
      },
      {
        id: "r15",
        question: "There is a linguistic ( in / expressed / difference / be / subjects / can / how ).",
        options: [
          "difference in how subjects can be expressed",
          "difference how subjects can be expressed in",
          "how subjects difference can be expressed",
          "difference in subjects how can be expressed"
        ],
        correct: 0,
        explanation: "how S can be expressed の形。",
        translation: "主語がどのように表現されるかという点に、言語的な違いがあります。",
        onePoint: "how は「どのように〜か」という名詞節を作ります。"
      },
      {
        id: "r16",
        question: "( the / he / from / speaks / way / judging ), I’m sure he is not from Osaka.",
        options: [
          "Judging from the way he speaks",
          "From judging the way he speaks",
          "Judging he speaks from the way",
          "From the way judging he speaks"
        ],
        correct: 0,
        explanation: "Judging from〜（〜から判断すると）。",
        translation: "彼の話し方から判断すると、彼は大阪出身ではないと確信しています。",
        onePoint: "the way (that) he speaks で「彼の話し方」という意味になります。"
      },
      {
        id: "r17",
        question: "Put the book back ( was / when / where / to / you’re / it ) through with it.",
        options: [
          "to where it was when you're",
          "where it was when you're to",
          "to when it was where you're",
          "where to it was when you're"
        ],
        correct: 0,
        explanation: "元あった場所へ→to where it was。",
        translation: "その本を読み終えたら、元あった場所に戻しておいてください。",
        onePoint: "be through with ... で「〜を終える」という意味です。"
      },
      {
        id: "r18",
        question: "He is always saying bad things. That (　　　) (　　　) I don’t like him.",
        options: ["is why", "why is", "because is", "is because"],
        correct: 0,
        explanation: "That is why〜。",
        translation: "彼はいつも悪いことばかり言っています。それが、私が彼のことを好きではない理由です。",
        onePoint: "That is why ... で「そういうわけで…だ」という結果を表します。"
      },
      {
        id: "r19",
        question: "I live in Yokohama, (　　　) is Japan’s second largest city.",
        options: ["where", "that", "what", "which"],
        correct: 3,
        explanation: "カンマ後→which。",
        translation: "私は横浜に住んでいますが、そこは日本で2番目に大きな都市です。",
        onePoint: "非制限用法（カンマ付き）では that を使うことはできません。"
      },
      {
        id: "r20",
        question: "I met my future husband, (　　　) was also working there.",
        options: ["when", "which", "that", "who"],
        correct: 3,
        explanation: "人＋非制限用法→who。",
        translation: "私は将来の夫に出会いましたが、彼もそこで働いていました。",
        onePoint: "先行詞が人で、補足説明を加える非制限用法です。"
      },
      {
        id: "r21",
        question: "Last winter I went to Hong Kong, (　　　) as warm as expected.",
        options: ["when wasn’t", "where it wasn’t", "where wasn’t", "which it wasn’t"],
        correct: 1,
        explanation: "場所＋it補う→where it wasn’t。",
        translation: "去年の冬、私は香港に行きましたが、そこは期待していたほど暖かくありませんでした。",
        onePoint: "where は副詞なので、後ろに主語 it が必要です。"
      },
      {
        id: "r22",
        question: "She had three sons, all (　　　) became doctors.",
        options: ["of whom", "which", "who", "of which"],
        correct: 0,
        explanation: "all of whom。",
        translation: "彼女には3人の息子がいましたが、彼らは全員医者になりました。",
        onePoint: "「代名詞 + of + 関係代名詞」の形です。"
      },
      {
        id: "r23",
        question: "He lent me two books, neither of (　　　) I have read.",
        options: ["that", "which", "what", "them"],
        correct: 1,
        explanation: "neither of which。",
        translation: "彼は私に2冊の本を貸してくれましたが、私はそのどちらも読んでいません。",
        onePoint: "neither of which で「そのどちらも〜ない」という意味になります。"
      },
      {
        id: "r24",
        question: "We got stuck in a traffic jam, (　　　) made us late.",
        options: ["which", "that", "it", "as"],
        correct: 0,
        explanation: "文全体→which。",
        translation: "私たちは交通渋滞に巻き込まれましたが、そのせいで遅刻してしまいました。",
        onePoint: "カンマ + which は、直前の語だけでなく文全体を先行詞にすることができます。"
      },
      {
        id: "r25",
        question: "I tried to solve it, (　　　) I found a waste of time.",
        options: ["what", "which", "that", "when"],
        correct: 1,
        explanation: "which＝前文全体。",
        translation: "私はそれを解こうとしましたが、それは時間の無駄だと分かりました。",
        onePoint: "which が「それを解こうとすること」全体を指しています。"
      },
      {
        id: "r26",
        question: "I was told to take a bath, (　　　) advice I followed.",
        options: ["which", "whose", "its", "what"],
        correct: 0,
        explanation: "which advice。",
        translation: "私はお風呂に入るように言われ、そのアドバイスに従いました。",
        onePoint: "which が形容詞のように名詞 advice を修飾する関係形容詞の用法です。"
      },
      {
        id: "r27",
        question: "(　　　) seems easy at first turns difficult.",
        options: ["It", "That", "What", "Which"],
        correct: 2,
        explanation: "What＝〜すること。",
        translation: "最初は簡単そうに見えることが、難しくなることがあります。",
        onePoint: "what は先行詞を含む関係代名詞で「〜すること、もの」という意味になります。"
      },
      {
        id: "r28",
        question: "He spends (　　　) he earns.",
        options: ["as", "but", "that", "what"],
        correct: 3,
        explanation: "what＝稼ぐもの全部。",
        translation: "彼は稼いだお金をすべて使ってしまいます。",
        onePoint: "what he earns で「彼が稼ぐもの（お金）」を指します。"
      },
      {
        id: "r29",
        question: "Mary lost (　　　) little money she had.",
        options: ["which", "whose", "how", "what"],
        correct: 3,
        explanation: "what＝すべて。",
        translation: "メアリーは持っていたわずかなお金をすべて失いました。",
        onePoint: "what little money で「少ないながらも持っているすべてのお金」という意味になります。"
      },
      {
        id: "r30",
        question: "Jack owes (　　　) he is to his wife.",
        options: ["as", "that", "what", "which"],
        correct: 2,
        explanation: "what he is＝今の彼。",
        translation: "ジャックが今日あるのは妻のおかげです。",
        onePoint: "what one is で「現在のその人の姿、人格」を表します。"
      },
      {
        id: "r31",
        question: "He is not (　　　) he was ten years ago.",
        options: ["what", "that", "which", "as"],
        correct: 0,
        explanation: "what＝〜だった姿。",
        translation: "彼は10年前の彼ではありません。",
        onePoint: "what he was で「過去の彼」を表します。"
      },
      {
        id: "r32",
        question: "Exercise is to the body (　　　) reading is to the brain.",
        options: ["what", "as", "which", "that"],
        correct: 0,
        explanation: "what＝関係代名詞的。",
        translation: "運動の身体に対する関係は、読書の脳に対する関係と同じです。",
        onePoint: "A is to B what C is to D（AのBに対する関係は、CのDに対する関係と同じだ）。"
      },
      {
        id: "r33",
        question: "It was getting dark, and (　　　) was worse, we couldn’t find the hotel.",
        options: ["which", "that", "what", "but"],
        correct: 2,
        explanation: "what is worse。",
        translation: "暗くなってきて、さらに悪いことには、ホテルが見つかりませんでした。",
        onePoint: "what is worse で「さらに悪いことには」という慣用表現です。"
      },
      {
        id: "r34",
        question: "You should remember it, and (　　　), understand it.",
        options: ["nevertheless", "what’s more", "however", "on time"],
        correct: 1,
        explanation: "さらに→what’s more。",
        translation: "それを覚えるべきですし、さらには、理解すべきです。",
        onePoint: "what is more で「その上、さらには」という意味です。"
      },
      {
        id: "r35",
        question: "The position was filled by a man (　　　) she thought competent.",
        options: ["of which", "who", "whose", "whom"],
        correct: 1,
        explanation: "主語になるのでwho。",
        translation: "その職には、彼女が有能だと思った男性が就きました。",
        onePoint: "she thought が挿入されており、who が節の主語になっています。"
      },
      {
        id: "r36",
        question: "Are you doing what (　　　)?",
        options: ["you think you are right", "you think it is right", "you think is right", "it is you think right"],
        correct: 2,
        explanation: "you think が挿入。",
        translation: "自分が正しいと思うことをしていますか？",
        onePoint: "what (you think) is right という構造です。"
      },
      {
        id: "r37",
        question: "She is a promising swimmer whom we think will win.（誤り）",
        options: ["whom→who", "win→wins", "think→thinks", "promising→promise"],
        correct: 0,
        explanation: "主語なのでwho。",
        translation: "彼女は私たちが勝つと思っている、前途有望な水泳選手です。",
        onePoint: "we think が挿入されているため、関係代名詞は主格の who にする必要があります。"
      },
      {
        id: "r38",
        question: "There is no one (　　　) has weaknesses.",
        options: ["but", "who", "that", "than"],
        correct: 0,
        explanation: "no one but＝〜でない人はいない。",
        translation: "弱点のない人はいません。",
        onePoint: "but は「〜ない」という否定の意味を含む擬似関係代名詞として使われます。"
      },
      {
        id: "r39",
        question: "Derek found an environment (　　　).",
        options: [
          "in which foreign languages to be learned",
          "in which to learn foreign languages",
          "learning foreign languages in",
          "which to learn foreign languages in"
        ],
        correct: 1,
        explanation: "in which to V。",
        translation: "デレクは外国語を学ぶための環境を見つけました。",
        onePoint: "「前置詞 + 関係代名詞 + to不定詞」の形です。"
      },
      {
        id: "r40",
        question: "She helps (　　　) needs her help.",
        options: ["those", "whatever", "whoever", "whom"],
        correct: 2,
        explanation: "whoever＝〜する人は誰でも。",
        translation: "彼女は助けを必要としている人なら誰でも助けます。",
        onePoint: "whoever は anyone who と書き換え可能です。"
      },
      {
        id: "r41",
        question: "Policy remains the same, (　　　) party is in power?",
        options: ["whoever", "however", "whichever", "wherever"],
        correct: 2,
        explanation: "whichever＝どちらでも。",
        translation: "どちらの政党が政権を握っても、政策は変わりませんか？",
        onePoint: "whichever party で「どちらの政党が〜しても」という譲歩を表します。"
      },
      {
        id: "r42",
        question: "I will go with you (　　　) you go.",
        options: ["whatever", "wherever", "whichever", "whoever"],
        correct: 1,
        explanation: "wherever＝どこでも。",
        translation: "あなたがどこへ行こうとも、私は一緒に行きます。",
        onePoint: "wherever は no matter where と書き換え可能です。"
      },
      {
        id: "r43",
        question: "(　　　) busy you are, sleep at least six hours.",
        options: ["However", "Whoever", "Whatever", "Whenever"],
        correct: 0,
        explanation: "However＋形容詞。",
        translation: "どんなに忙しくても、少なくとも6時間は寝なさい。",
        onePoint: "however + 形容詞 + S + V で「どんなに〜でも」を表します。"
      },
      {
        id: "r44",
        question: "(　　　) difficult it may be, you must master it.",
        options: ["No matter however", "No matter how", "No how", "No matter"],
        correct: 1,
        explanation: "No matter how。",
        translation: "それがどんなに困難であっても、習得しなければなりません。",
        onePoint: "no matter how は however と同じ意味です。"
      }
    ]
  },
  {
    id: "adjectives",
    title: "Chapter 11: 形容詞・副詞 (Adjectives & Adverbs)",
    questions: [
      { id: "adj1", question: "He is (　　　) taller than his brother.", options: ["much", "very", "more", "so"], correct: 0, explanation: "比較級の強調には much を使う。", translation: "彼は弟よりもずっと背が高いです。", onePoint: "比較級を強調するときは much, far, even, still, a lot などを使います。" },
      { id: "adj2", question: "This is (　　　) the most interesting book I’ve ever read.", options: ["by far", "much", "very", "more"], correct: 0, explanation: "最上級の強調には by far や much を使う。", translation: "これは私が今まで読んだ中でずば抜けて面白い本です。", onePoint: "最上級を強調するときは by far the 最上級 や the very 最上級 を使います。" },
      { id: "adj3", question: "She is (　　　) kind a girl that everyone likes her.", options: ["so", "such", "very", "too"], correct: 0, explanation: "so + 形容詞 + a + 名詞の語順。", translation: "彼女はとても親切な女の子なので、みんな彼女のことが好きです。", onePoint: "so ... that 構文の語順（so + 形容詞 + a + 名詞）に注意しましょう。" },
      { id: "adj4", question: "He was (　　　) tired to walk any further.", options: ["too", "so", "very", "much"], correct: 0, explanation: "too ... to 〜（あまりに〜すぎて…できない）。", translation: "彼はあまりに疲れすぎていて、これ以上歩けませんでした。", onePoint: "too + 形容詞 + to不定詞 の定番表現です。" },
      { id: "adj5", question: "The movie was (　　　) interesting.", options: ["very", "much", "so as", "too for"], correct: 0, explanation: "形容詞の強調には very を使う。", translation: "その映画はとても面白かったです。", onePoint: "原級の形容詞を強調するときは very を使います。" },
      { id: "adj6", question: "I have (　　　) friends in this city, so I feel lonely.", options: ["few", "a few", "little", "a little"], correct: 0, explanation: "数がほとんどないときは few。", translation: "この街には友達がほとんどいないので、寂しいです。", onePoint: "few は「ほとんどない」、a few は「少しある」という意味です。" },
      { id: "adj7", question: "There is (　　　) water in the bottle.", options: ["little", "few", "a few", "many"], correct: 0, explanation: "量がほとんどないときは little。", translation: "ボトルには水がほとんど入っていません。", onePoint: "little は不可算名詞（数えられない名詞）に使います。" },
      { id: "adj8", question: "He speaks English (　　　) well for a beginner.", options: ["fairly", "much", "even", "still"], correct: 0, explanation: "「かなり、まずまず」という意味の fairly。", translation: "初心者のわりには、彼は英語をかなり上手に話します。", onePoint: "fairly は好ましい意味で「かなり」というときに使われます。" },
      { id: "adj9", question: "She is (　　　) beautiful in that dress.", options: ["extremely", "much", "even", "still"], correct: 0, explanation: "「非常に」という意味の extremely。", translation: "そのドレスを着た彼女は非常に美しいです。", onePoint: "extremely は「極めて、非常に」という強い強調です。" },
      { id: "adj10", question: "The work is (　　　) finished.", options: ["almost", "mostly", "nearly", "hardly"], correct: 0, explanation: "「ほとんど〜」という意味の almost。", translation: "その仕事はほとんど終わっています。", onePoint: "almost は「あともう少しで」という状態を表します。" },
      { id: "adj11", question: "He is (　　　) a genius when it comes to computers.", options: ["quite", "very", "so", "too"], correct: 0, explanation: "quite a + 名詞（かなりの〜、全くの〜）。", translation: "コンピュータのこととなると、彼はかなりの天才です。", onePoint: "quite a(n) + 名詞 の語順に注意しましょう。" },
      { id: "adj12", question: "I (　　　) ever go to the cinema these days.", options: ["hardly", "almost", "nearly", "mostly"], correct: 0, explanation: "hardly ever で「めったに〜ない」。", translation: "最近はめったに映画館に行きません。", onePoint: "hardly ever は頻度が極めて低いことを表します。" },
      { id: "adj13", question: "She (　　　) goes out at night alone.", options: ["seldom", "almost", "nearly", "mostly"], correct: 0, explanation: "seldom で「めったに〜ない」。", translation: "彼女は夜に一人で外出することはめったにありません。", onePoint: "seldom は hardly ever と同様に否定的な頻度を表します。" },
      { id: "adj14", question: "He is (　　　) enough to solve the difficult problem.", options: ["clever", "cleverly", "so clever", "too clever"], correct: 0, explanation: "形容詞 + enough to V（〜するのに十分…）。", translation: "彼はその難しい問題を解くのに十分賢いです。", onePoint: "enough は形容詞や副詞の後ろから修飾します。" },
      { id: "adj15", question: "This is (　　　) better than that one.", options: ["even", "very", "so", "more"], correct: 0, explanation: "比較級の強調に even を使う。", translation: "これはあれよりもさらに良いです。", onePoint: "even は比較級をさらに強調して「さらに、いっそう」という意味になります。" },
      { id: "adj16", question: "I’m (　　　) sorry for the delay.", options: ["terribly", "much", "even", "still"], correct: 0, explanation: "「ひどく、大変」という意味の terribly。", translation: "遅れてしまって大変申し訳ありません。", onePoint: "terribly は口語で「非常に」という意味でよく使われます。" },
      { id: "adj17", question: "The results were (　　　) satisfactory.", options: ["highly", "much", "even", "still"], correct: 0, explanation: "「非常に」という意味の highly。", translation: "結果は非常に満足のいくものでした。", onePoint: "highly は「高度に、非常に」という意味の副詞です。" },
      { id: "adj18", question: "He (　　　) missed the train this morning.", options: ["nearly", "almost", "mostly", "hardly"], correct: 0, explanation: "「危うく〜するところだった」という意味の nearly。", translation: "今朝、彼は危うく電車に乗り遅れるところでした。", onePoint: "nearly は「もう少しで〜しそうになる」というときに使います。" },
      { id: "adj19", question: "She is (　　　) a beautiful woman that everyone notices her.", options: ["such", "so", "very", "too"], correct: 0, explanation: "such a + 形容詞 + 名詞の語順。", translation: "彼女はとても美しい女性なので、誰もが彼女に注目します。", onePoint: "such a(n) + 形容詞 + 名詞 の語順を確認しましょう。" },
      { id: "adj20", question: "It is (　　　) hot today, isn’t it?", options: ["unusually", "much", "even", "still"], correct: 0, explanation: "「異常に、並外れて」という意味の unusually。", translation: "今日は異常に暑いですね。", onePoint: "unusually は「いつもと違って、異常に」という意味です。" }
    ]
  },
  {
    id: "prepositions",
    title: "Chapter 12: 前置詞 (Prepositions)",
    questions: [
      { id: "prep1", question: "The next committee meeting will be held (　　　) the 7th of January.", options: ["at", "of", "on", "in"], correct: 2, explanation: "特定の日付には on を使う。", translation: "次の委員会は1月7日に開催されます。", onePoint: "日付や特定の曜日には on を使います。" },
      { id: "prep2", question: "He started for London (　　　) the morning of the seventh.", options: ["in", "on", "to", "at"], correct: 1, explanation: "特定の日の朝は on the morning of〜。", translation: "彼は7日の朝にロンドンへ向けて出発しました。", onePoint: "「特定の日の朝・午後・夜」は on を使います。" },
      { id: "prep3", question: "I parked my car (　　　) the corner where the bank is.", options: ["upon", "into", "at", "for"], correct: 2, explanation: "場所の一点は at。", translation: "銀行のある角に車を停めました。", onePoint: "場所の「点」を表すときは at を使います。" },
      { id: "prep4", question: "Ted Carson was born (　　　) at 10:30 in the morning.", options: ["on New York by August 7, 1944", "in New York in August 7, 1944", "in New York on August 7, 1944", "on New York at August 7, 1944"], correct: 2, explanation: "場所は in、日付は on を使う。", translation: "テッド・カーソンは1944年8月7日の午前10時30分にニューヨークで生まれました。", onePoint: "都市名などの広い場所は in、日付は on です。" },
      { id: "prep5", question: "I will go now and will be back (　　　) about an hour.", options: ["with", "in", "by", "on"], correct: 1, explanation: "未来の時間後は in。", translation: "今から出かけて、1時間ほどで戻ります。", onePoint: "「（今から）〜後で」という未来の時間は in を使います。" },
      { id: "prep6", question: "Fred is a friend I’ve known (　　　) ten years.", options: ["since", "of", "during", "for"], correct: 3, explanation: "期間は for。", translation: "フレッドは10年来の友人です。", onePoint: "「〜の間」という期間の長さは for で表します。" },
      { id: "prep7", question: "(　　　) my stay in the hospital, I learned how important it is to be patient.", options: ["During", "While", "In", "For"], correct: 0, explanation: "名詞の前なので During。", translation: "入院中、忍耐強くあることがいかに重要かを学びました。", onePoint: "特定の期間（名詞）を表すときは during を使います。" },
      { id: "prep8", question: "\"How long did you wait?\" \"(　　　) six o’clock.\"", options: ["For", "On", "Until", "By"], correct: 2, explanation: "〜までずっとは until。", translation: "「どのくらい待ったの？」「6時までだよ。」", onePoint: "「〜までずっと（継続）」は until です。" },
      { id: "prep9", question: "Please finish the essay (　　　) the end of the class.", options: ["by", "during", "until", "while"], correct: 0, explanation: "期限「〜までに」は by。", translation: "授業が終わるまでにエッセイを完成させてください。", onePoint: "「〜までに（期限）」は by です。" },
      { id: "prep10", question: "This is the heaviest snowfall (　　　) twenty years.", options: ["after", "at", "in", "on"], correct: 2, explanation: "期間内で最上級は in。", translation: "これはこの20年間で最も激しい降雪です。", onePoint: "「〜の期間で」という範囲を表す in です。" },
      { id: "prep11", question: "There was a full moon (　　　) the forest.", options: ["into", "on", "above", "out"], correct: 2, explanation: "〜の上にあるは above。", translation: "森の上に満月が出ていました。", onePoint: "「〜の（真）上に」は above を使います。" },
      { id: "prep12", question: "She is putting a lot of posters (　　　) the walls of her room.", options: ["at", "by", "in", "on"], correct: 3, explanation: "接触しているので on。", translation: "彼女は部屋の壁にたくさんのポスターを貼っています。", onePoint: "壁や天井などへの「接触」は on です。" },
      { id: "prep13", question: "I went skiing (　　　) Mt. Zao last weekend.", options: ["until", "at", "to", "for"], correct: 1, explanation: "場所（スキー場）は at。", translation: "先週末、蔵王山へスキーに行きました。", onePoint: "地点としての場所は at を使います。" },
      { id: "prep14", question: "The land will be sold only (　　　).", options: ["for an acre", "to acres", "in acre", "by the acre"], correct: 3, explanation: "単位ごとに売るは by the acre。", translation: "その土地はエーカー単位でしか売られません。", onePoint: "「〜の単位で」は by を使います。" },
      { id: "prep15", question: "She is older than Jane (　　　) three years.", options: ["by", "with", "for", "in"], correct: 0, explanation: "差は by。", translation: "彼女はジェーンより3歳年上です。", onePoint: "年齢や数量の「差」を表すときは by を使います。" },
      { id: "prep16", question: "Are you (　　　) or (　　　) his proposal?", options: ["for / against", "with / to", "on / at", "by / for"], correct: 0, explanation: "賛成か反対かは for / against。", translation: "彼の提案に賛成ですか、それとも反対ですか？", onePoint: "for（賛成）、against（反対）は対照的な前置詞です。" },
      { id: "prep17", question: "Don’t talk (　　　) your mouth full.", options: ["during", "with", "when", "over"], correct: 1, explanation: "状態を表す with。", translation: "口に食べ物を入れたまま話してはいけません。", onePoint: "付帯状況（〜の状態で）を表す with です。" },
      { id: "prep18", question: "The question is (　　　) great importance.", options: ["of", "in", "with", "for"], correct: 0, explanation: "be of importance（重要である）。", translation: "その問題は非常に重要です。", onePoint: "of + 抽象名詞 = 形容詞（of importance = important）です。" },
      { id: "prep19", question: "The wall was so low that they could jump over it (　　　).", options: ["in ease", "to ease", "of ease", "with ease"], correct: 3, explanation: "with ease（簡単に）。", translation: "壁がとても低かったので、彼らは簡単に飛び越えることができました。", onePoint: "with + 抽象名詞 = 副詞（with ease = easily）です。" },
      { id: "prep20", question: "That girl (　　　) the red sweat suit runs around the track every morning.", options: ["at", "for", "in", "to"], correct: 2, explanation: "服装は in。", translation: "赤いスウェットを着たあの女の子は、毎朝トラックを走っています。", onePoint: "「〜を身につけて」という着用は in を使います。" },
      { id: "prep21", question: "Let’s talk (　　　) a cup of tea, shall we?", options: ["in", "at", "on", "over"], correct: 3, explanation: "〜しながらは over。", translation: "お茶でも飲みながら話しませんか？", onePoint: "食事や飲み物を「しながら」は over を使います。" },
      { id: "prep22", question: "It is very mild (　　　) the middle of January.", options: ["for", "with", "on", "of"], correct: 0, explanation: "〜のわりにはは for。", translation: "1月中旬にしては、とても穏やかな気候です。", onePoint: "「〜のわりには」という基準を表す for です。" },
      { id: "prep23", question: "Sally is rather tall (　　　) her age.", options: ["at", "of", "to", "for"], correct: 3, explanation: "年齢のわりには for。", translation: "サリーは年齢のわりには背が高いです。", onePoint: "これも基準を表す for です。" },
      { id: "prep24", question: "(　　　) my surprise, she didn’t come to their wedding party.", options: ["At", "By", "To", "With"], correct: 2, explanation: "To my surprise（驚いたことに）。", translation: "驚いたことに、彼女は彼らの結婚式に来ませんでした。", onePoint: "To one's + 感情名詞 で「〜したことに」を表します。" },
      { id: "prep25", question: "The judge finally settled everything (　　　) everyone’s satisfaction.", options: ["with", "from", "in", "to"], correct: 3, explanation: "to one's satisfaction。", translation: "裁判官は最終的に、全員が満足するようにすべてを解決しました。", onePoint: "to one's satisfaction で「人が満足するように」です。" },
      { id: "prep26", question: "He has two other children (　　　) Alan.", options: ["besides", "except", "without", "on"], correct: 0, explanation: "〜に加えては besides。", translation: "彼にはアランの他に2人の子供がいます。", onePoint: "「〜に加えて、〜の他に」は besides です。" },
      { id: "prep27", question: "You could visit me any day (　　　) Sunday.", options: ["of", "with", "on", "but"], correct: 3, explanation: "〜を除いては but。", translation: "日曜日以外ならいつでも遊びに来ていいですよ。", onePoint: "「〜を除いて」という意味の but です。" },
      { id: "prep28", question: "Do you have something to write (　　　)?", options: ["by", "to", "with", "for"], correct: 2, explanation: "書く道具は write with。", translation: "何か書くもの（筆記用具）を持っていますか？", onePoint: "道具を表す with です。write with a pen の形を意識しましょう。" },
      { id: "prep29", question: "Unfortunately, we do not have any apartments available (　　　) furniture.", options: ["at", "in", "on", "with"], correct: 3, explanation: "家具付きは with furniture。", translation: "あいにく、家具付きの空き部屋はございません。", onePoint: "「〜が付いている、〜を伴う」の with です。" },
      { id: "prep30", question: "I can’t understand this mathematics problem; it is (　　　) me.", options: ["ahead", "beyond", "up to", "all over"], correct: 1, explanation: "能力を超えているは beyond。", translation: "この数学の問題が理解できません。私の能力を超えています。", onePoint: "「〜を超えて、〜の及ばない」の beyond です。" },
      { id: "prep31", question: "The beauty of the sunset was (　　　) description.", options: ["over", "beyond", "above", "across"], correct: 1, explanation: "言葉では表せないは beyond description。", translation: "夕日の美しさは言葉では表せないほどでした。", onePoint: "beyond description で「言葉では言い表せないほど」という決まり文句です。" }
    ]
  },
  {
    id: "agreement",
    title: "Chapter 13: 主語と動詞の一致 (Subject-Verb Agreement)",
    questions: [
      { id: "agr1", question: "Neither my parents nor my brother (　　　) here.", options: ["is", "are not", "is not", "were not"], correct: 0, explanation: "neither A nor B はB（my brother）に一致 → 単数扱いで is。", translation: "私の両親も兄もここにはいません。", onePoint: "neither A nor B の動詞は B に合わせます。" },
      { id: "agr2", question: "As far as I understand, either you or he (　　　) to blame for the accident.", options: ["are", "were", "is", "be"], correct: 2, explanation: "either A or B はB（he）に一致 → 単数なので is。", translation: "私が理解している限り、あなたか彼のどちらかにその事故の責任があります。", onePoint: "either A or B も動詞は B に合わせます。" },
      { id: "agr3", question: "You as well as I (　　　) in the wrong.", options: ["is", "was", "am", "are"], correct: 3, explanation: "as well as は主語に影響しない → You が主語なので are。", translation: "私だけでなくあなたも間違っています。", onePoint: "A as well as B は A が主語の中心になります。" },
      { id: "agr4", question: "Most of the people (　　　) gathering around the little girl sleeping on the bench.", options: ["was", "were", "is", "be"], correct: 1, explanation: "people は複数名詞 → were gathering。", translation: "ほとんどの人々が、ベンチで眠っている小さな女の子の周りに集まっていました。", onePoint: "people は常に複数扱いです。" },
      { id: "agr5", question: "Most people do not know (　　　) beautiful rivers near my house.", options: ["there is", "there are", "it is", "they are"], correct: 1, explanation: "rivers が複数 → there are。", translation: "ほとんどの人は、私の家の近くに美しい川があることを知りません。", onePoint: "there is/are 構文の動詞は後ろの名詞に合わせます。" },
      { id: "agr6", question: "There (　　　) a lot of snow in this area.", options: ["is", "are", "has", "have"], correct: 0, explanation: "snow は不可算名詞 → is。", translation: "この地域にはたくさんの雪が降ります。", onePoint: "不可算名詞（数えられない名詞）は単数扱いです。" },
      { id: "agr7", question: "The number of the participants (　　　) much smaller than we had expected.", options: ["has", "have", "was", "were"], correct: 2, explanation: "the number of は単数扱い → was。", translation: "参加者の数は、私たちが予想していたよりもずっと少なかったです。", onePoint: "the number of ... は「〜の数」という意味で単数扱いです。" },
      { id: "agr8", question: "Although a number of police officers (　　　) guarding the priceless treasures, the director worried.", options: ["was", "were", "is", "be"], correct: 1, explanation: "a number of は複数扱い → were。", translation: "多くの警察官が非常に高価な宝物を守っていましたが、館長は心配していました。", onePoint: "a number of ... は「多くの〜」という意味で複数扱いです。" },
      { id: "agr9", question: "Mathematics (　　　) a compulsory subject in American high schools.", options: ["have", "are", "is", "has"], correct: 2, explanation: "学問名は単数扱い → is。", translation: "数学はアメリカの高校では必修科目です。", onePoint: "学問名（-icsで終わるものが多い）は単数扱いです。" },
      { id: "agr10", question: "The United Nations (　　　) going to send a relief party to that country.", options: ["are", "were", "is", "be"], correct: 2, explanation: "組織としての国連は単数扱い → is。", translation: "国際連合はその国に救済部隊を派遣する予定です。", onePoint: "組織名や国名は、sで終わっていても単数扱いになることが多いです。" },
      { id: "agr11", question: "Five months (　　　) time to carry out the plan.", options: ["are too a short", "are too short a", "is too short a", "is too a short"], correct: 2, explanation: "期間は1つのまとまり → 単数扱いで is。", translation: "5ヶ月という期間は、その計画を実行するにはあまりにも短すぎます。", onePoint: "時間・距離・金額などは、1つのまとまりとして単数扱いします。" },
      { id: "agr12", question: "Anybody who (　　　) to Japan must feel that he has entered a semi-Western environment.", options: ["travel", "travels", "traveling", "traveled"], correct: 1, explanation: "Anybody は単数 → 動詞は travels。", translation: "日本を旅する人は誰でも、半西洋的な環境に入ったと感じるに違いありません。", onePoint: "-body, -one, -thing で終わる代名詞は単数扱いです。" },
      { id: "agr13", question: "Most people trying to win others to their way of thinking (　　　) too much talking.", options: ["does", "do", "is", "has"], correct: 1, explanation: "Most people は複数 → do。", translation: "他人を自分の考え方に引き込もうとするほとんどの人は、しゃべりすぎます。", onePoint: "Most people は複数扱いです。" }
    ]
  },
  {
    id: "interrogatives",
    title: "Chapter 14: 疑問文・倒置・語順 (Interrogatives, Inversion, and Word Order)",
    questions: [
      { id: "int1", question: "I don’t understand (　　　) you had to do it yourself.", options: ["what", "which", "who", "why"], correct: 3, explanation: "理由を問う内容なので「why」が正しい。", translation: "なぜあなたがそれを自分でする必要があったのか、私には理解できません。", onePoint: "why は「なぜ〜か」という理由を表す間接疑問文を作ります。" },
      { id: "int2", question: "It is difficult to say (　　　) the plan would cost.", options: ["how many expenses", "how much", "no matter what", "whatever"], correct: 1, explanation: "費用（不可算）についてなので「how much」が適切。", translation: "その計画にどれくらいの費用がかかるか言うのは難しいです。", onePoint: "費用（お金）は不可算名詞なので how much を使います。" },
      { id: "int3", question: "“(　　　) do you eat out?” “Twice a month.”", options: ["What time", "Where", "How often", "How come"], correct: 2, explanation: "頻度を聞くので「How often」。", translation: "「どのくらいの頻度で外食しますか？」「月に2回です。」", onePoint: "How often ...? は頻度を尋ねる表現です。" },
      { id: "int4", question: "How (　　　) does it take to get to Oxford University?", options: ["much", "long", "far", "many"], correct: 1, explanation: "時間を尋ねるので「How long」。", translation: "オックスフォード大学に着くまでにどれくらい時間がかかりますか？", onePoint: "How long does it take ...? は所要時間を尋ねる定番表現です。" },
      { id: "int5", question: "We are supposed to go out for dinner tonight. How (　　　) can you finish the report?", options: ["often", "long", "much", "soon"], correct: 3, explanation: "どれくらい早く、の意味で「How soon」が適切。", translation: "今夜は夕食に出かけることになっています。あとどれくらいでレポートを終わらせられますか？", onePoint: "How soon ...? は「（今から）あとどれくらいで」という期限や早さを尋ねます。" },
      { id: "int6", question: "I wanted to know (　　　) the problem.", options: ["how she could be solved", "how she solved", "how could she solve", "how did she solve"], correct: 1, explanation: "間接疑問文では平叙文の語順になるため「how she solved」。", translation: "彼女がどうやってその問題を解決したのか知りたかったのです。", onePoint: "間接疑問文（文の一部になった疑問文）は「疑問詞 + S + V」の語順になります。" },
      { id: "int7", question: "Please tell me (　　　) from your new apartment to the station.", options: ["how long is it", "how far is it", "how far it is", "how long it is"], correct: 2, explanation: "距離を尋ねる＋間接疑問文なので「how far it is」。", translation: "あなたの新しいアパートから駅までどれくらい距離があるか教えてください。", onePoint: "距離を尋ねる how far を使った間接疑問文です。" },
      { id: "int8", question: "Do you ( what / is / the / know / of / population / Mexico )?", options: ["know what is the population of Mexico", "know what the population of Mexico is", "know the population what is of Mexico", "know is what the population of Mexico"], correct: 1, explanation: "間接疑問文なので「what + 主語 + 動詞」の語順。", translation: "メキシコの人口がどれくらいか知っていますか？", onePoint: "what the population ... is という語順に注意しましょう。" },
      { id: "int9", question: "Listen, ( called / do / think / who / Yoko / you ) yesterday?", options: ["who do you think called Yoko", "who you think do called Yoko", "do you think who called Yoko", "who called do you think Yoko"], correct: 0, explanation: "挿入疑問文は「疑問詞 + do you think + 主語 + 動詞」。", translation: "ねえ、昨日誰がヨコに電話したと思う？", onePoint: "Do you think ...? を含む疑問文では、疑問詞が文頭に来ます。" },
      { id: "int10", question: "Some people don’t have any place to sleep, (　　　) they?", options: ["are", "do", "don’t", "will"], correct: 1, explanation: "主文がdon’tなので付加疑問は肯定の「do they」。", translation: "眠る場所がない人々もいますよね？", onePoint: "否定文の付加疑問は肯定形（..., do they?）になります。" },
      { id: "int11", question: "All the students understood the lecture, (　　　)?", options: ["didn’t they", "do they", "don’t they", "weren’t they"], correct: 0, explanation: "過去形なので「didn’t they」。", translation: "生徒全員がその講義を理解しましたよね？", onePoint: "肯定文の付加疑問は否定形（..., didn't they?）になります。" },
      { id: "int12", question: "He has kept his promise to come to the party, (　　　)?", options: ["hasn’t he", "didn’t he", "did he", "has he"], correct: 0, explanation: "現在完了なので「hasn’t he」。", translation: "彼はパーティーに来るという約束を守りましたよね？", onePoint: "現在完了形の付加疑問は hasn't / haven't を使います。" },
      { id: "int13", question: "Please say hello to your family for me, (　　　) you?", options: ["do", "don’t", "won’t", "have"], correct: 2, explanation: "命令文の付加疑問は「will you / won’t you」。ここは依頼なので「won’t you」。", translation: "ご家族によろしくお伝えくださいね。", onePoint: "命令文の後に won't you? を付けると、丁寧な依頼のニュアンスになります。" },
      { id: "int14", question: "Let’s have lunch at the Italian restaurant, (　　　)?", options: ["don’t you", "will we", "will you", "shall we"], correct: 3, explanation: "Let’s の付加疑問は「shall we」。", translation: "あのイタリアンレストランでランチにしましょうよ？", onePoint: "Let's ... の付加疑問は shall we? です。" },
      { id: "int15", question: "“Where (　　　) you come from?” “Oh, I’m English.”", options: ["did", "have", "do", "are"], correct: 2, explanation: "現在の出身を聞くので現在形「do」。", translation: "「どちらのご出身ですか？」「ああ、イギリス人です。」", onePoint: "Where do you come from? は現在の出身を尋ねる表現です。" },
      { id: "int16", question: "How come (　　　) bring your wife?", options: ["did you", "did you not", "didn’t you", "you didn’t"], correct: 3, explanation: "How come の後は平叙文の語順なので「you didn’t」。", translation: "どうして奥さんを連れてこなかったのですか？", onePoint: "How come S V ...? は「なぜ〜なのですか」という意味ですが、語順は倒置しません。" },
      { id: "int17", question: "“Why (　　　) we go to the movies?”", options: ["do", "did", "didn’t", "don’t"], correct: 3, explanation: "提案の「Why don’t we ~?」。", translation: "「映画に行きませんか？」", onePoint: "Why don't we ...? は「〜しませんか」という提案の表現です。" },
      { id: "int18", question: "Nobody knows the answer to that question. (　　　) knows the answer to that question?", options: ["Who", "What", "Which", "Where"], correct: 0, explanation: "人について問うので「Who」。", translation: "誰もその質問の答えを知りません。誰がその質問の答えを知っていますか？", onePoint: "主語を尋ねる Who は単数扱いが基本です。" },
      { id: "int19", question: "Never (　　　) such an interesting novel.", options: ["have I read", "have read I", "I have read", "read I have"], correct: 0, explanation: "否定語が文頭→倒置で「have I read」。", translation: "こんなに面白い小説は一度も読んだことがありません。", onePoint: "Never などの否定語が文頭に来ると、疑問文と同じ語順（倒置）になります。" },
      { id: "int20", question: "At (　　　) time in my life have I been busier than I am today.", options: ["any", "no", "other", "some"], correct: 1, explanation: "否定語「no」で倒置を起こす。", translation: "これまでの人生で、今日ほど忙しかったことはありません。", onePoint: "At no time（一度も〜ない）という否定の副詞句が文頭にあるため倒置しています。" },
      { id: "int21", question: "Not only (　　　) also sick when I met her last time.", options: ["Elizabeth was tired but she was", "Elizabeth was tired but was she", "was Elizabeth tired but she was", "was Elizabeth tired but was she"], correct: 2, explanation: "Not onlyで倒置→「was Elizabeth tired」。", translation: "前回彼女に会ったとき、エリザベスは疲れていただけでなく、病気でもありました。", onePoint: "Not only A but (also) B の A の部分が文頭に来ると倒置が起こります。" },
      { id: "int22", question: "Only after a close re-examination of the material from Mars (　　　) possible water flows.", options: ["did the research staff at NASA discover", "the research staff at NASA did discover", "the research staff at NASA discovered", "was the research staff at NASA discovered"], correct: 0, explanation: "Only + 副詞句で倒置→「did + 主語 + 動詞」。", translation: "火星からの資料を綿密に再調査した後になって初めて、NASAの研究スタッフは水の流れの可能性を発見しました。", onePoint: "Only after ...（〜して初めて）という句が文頭に来ると倒置が起こります。" },
      { id: "int23", question: "“Peter won’t be ready by six.” “(　　　)”", options: ["So will Mary.", "Neither will Mary.", "So won’t Mary.", "Mary will too."], correct: 1, explanation: "否定に同意→「Neither will Mary」。", translation: "「ピーターは6時までには準備ができないでしょう。」「メアリーもそうです。」", onePoint: "否定文に対して「〜もまた…ない」と言うときは Neither + 助動詞 + S を使います。" },
      { id: "int24", question: "Bill has not saved much money yet. (　　　) has his brother.", options: ["So", "Or", "Either", "Nor"], correct: 3, explanation: "否定に続くので「Nor」。", translation: "ビルはまだあまりお金を貯めていません。彼の弟も同様です。", onePoint: "Nor + 助動詞 + S も「〜もまた…ない」を表します。" },
      { id: "int25", question: "“This watch always keeps good time.” “So (　　　) mine.”", options: ["does", "do", "did", "is"], correct: 0, explanation: "So + 助動詞 + 主語で「does」。", translation: "「この時計はいつも正確です。」「私のもそうです。」", onePoint: "肯定文に対して「〜もまたそうだ」と言うときは So + 助動詞 + S を使います。" },
      { id: "int26", question: "She was (　　　) student that all the teachers admired her.", options: ["so bright", "so bright a", "too bright", "too bright a"], correct: 1, explanation: "so + 形容詞 + a + 名詞の語順。", translation: "彼女は非常に聡明な生徒だったので、先生方全員が彼女を称賛しました。", onePoint: "so + 形容詞 + a + 名詞 という語順に注意しましょう。" },
      { id: "int27", question: "I have never read (　　　).", options: ["such an interesting book", "such interesting a book", "a such interesting book", "such a book interesting"], correct: 0, explanation: "such + a + 形容詞 + 名詞。", translation: "こんなに面白い本は読んだことがありません。", onePoint: "such + a + 形容詞 + 名詞 という語順が一般的です。" },
      { id: "int28", question: "She leaves her toys all over the floor and I have to pick (　　　).", options: ["them up", "themselves up", "up them", "up themselves"], correct: 0, explanation: "目的語が代名詞のときは「them up」。", translation: "彼女はおもちゃを床中に散らかしっぱなしにするので、私がそれらを拾い上げなければなりません。", onePoint: "動詞 + 副詞 の成句で目的語が代名詞の場合、間に挟みます（pick them up）。" },
      { id: "int29", question: "(　　　) it ever so humble, there is no place like home.", options: ["Be", "Have", "Let", "Make"], correct: 0, explanation: "譲歩構文「Be it ever so ~」。", translation: "どんなにみすぼらしくても、我が家に勝る場所はありません。", onePoint: "Be it ever so ... は「たとえどんなに…であっても」という古風な譲歩表現です。" }
    ]
  },
  {
    id: "negation",
    title: "Chapter 15: 否定・強調 (Negation and Emphasis)",
    questions: [
      { id: "neg1", question: "I am acquainted with (　　　) of them.", options: ["none", "all", "some", "any"], correct: 0, explanation: "「誰も知らない」という完全否定なので none を用いる。", translation: "私は彼らのうちの誰とも知り合いではありません。", onePoint: "none は「誰も〜ない」という完全否定を表します。" },
      { id: "neg2", question: "I am not acquainted with (　　　) of them.", options: ["none", "all", "some", "any"], correct: 1, explanation: "not と all で部分否定「みんなを知っているわけではない」。", translation: "私は彼ら全員と知り合いというわけではありません。", onePoint: "not ... all で「すべてが〜というわけではない」という部分否定になります。" },
      { id: "neg3", question: "Not (　　　); my father often flies in airplanes on business.", options: ["either", "any", "all", "both"], correct: 3, explanation: "「2人ともというわけではない」→ not both。", translation: "2人ともというわけではありません。父は仕事でよく飛行機に乗ります。", onePoint: "not both で「両方とも〜というわけではない」という部分否定になります。" },
      { id: "neg4", question: "Cheap things are not (　　　) economical.", options: ["always", "neither", "hardly", "scarcely"], correct: 0, explanation: "not always で「必ずしも〜ではない」。", translation: "安いものが必ずしも経済的であるとは限りません。", onePoint: "not always で「いつも〜とは限らない」という部分否定になります。" },
      { id: "neg5", question: "The students did not understand that lecture in the (　　　).", options: ["least", "less", "little", "few"], correct: 0, explanation: "in the least で「少しも〜ない」。", translation: "生徒たちはその講義を少しも理解していませんでした。", onePoint: "not ... in the least で「少しも〜ない」という強い否定を表します。" },
      { id: "neg6", question: "Playing sports ( a waste / is / means / by / of / time / no ).", options: ["is by no means a waste of time", "is no means by a waste of time", "means by no is a waste of time", "is by means no a waste of time"], correct: 0, explanation: "by no means で「決して〜ではない」。", translation: "スポーツをすることは決して時間の無駄ではありません。", onePoint: "by no means で「決して〜ではない」という強い否定を表します。" },
      { id: "neg7", question: "I have no doubt (　　　) about his ability.", options: ["nothing", "quite", "whatever", "least"], correct: 2, explanation: "no doubt whatever で「まったく疑いがない」。", translation: "彼の能力については、まったく疑いを持っていません。", onePoint: "no ... whatever で「まったく〜ない」と否定を強調します。" },
      { id: "neg8", question: "Canada does not require visas, and (　　　).", options: ["neither the U.S. does", "the U.S. does neither", "the U.S. doesn’t, either", "the U.S. doesn’t, too"], correct: 2, explanation: "否定文の後の「〜もまた…ない」は doesn’t, either。", translation: "カナダはビザを必要としませんし、アメリカも同様です。", onePoint: "否定文に続いて「〜もまた…ない」と言うときは doesn't, either を使います。" },
      { id: "neg9", question: "He ( last / the / his / person / who / betray / would / is ) friends.", options: ["is the last person who would betray his", "is the person last who would betray his", "is the last person who betray would his", "is last the person who would betray his"], correct: 0, explanation: "the last person who would で「決して〜しない人」。", translation: "彼は友達を裏切るような人では決してありません。", onePoint: "the last person who would ... で「決して〜しそうにない人」を表します。" },
      { id: "neg10", question: "The message was (　　　) but clear.", options: ["anything", "everything", "nothing", "something"], correct: 0, explanation: "anything but で「決して〜ではない」。", translation: "そのメッセージは決して明快ではありませんでした。", onePoint: "anything but ... で「決して〜ではない」という意味になります。" },
      { id: "neg11", question: "His answer was (　　　) from satisfactory.", options: ["far", "much", "very", "so"], correct: 0, explanation: "far from で「まったく〜ではない」。", translation: "彼の答えはまったく満足のいくものではありませんでした。", onePoint: "far from ... で「〜からほど遠い、まったく〜ではない」を表します。" },
      { id: "neg12", question: "The new theory has (　　　) to be proved.", options: ["already", "become", "been", "yet"], correct: 3, explanation: "not ... yet で「まだ〜ない」。", translation: "その新しい理論はまだ証明されていません。", onePoint: "have yet to V で「まだ〜していない」という否定の意味になります。" },
      { id: "neg13", question: "It (　　　) to be seen whether the operation was successful.", options: ["proves", "stays", "turns", "remains"], correct: 3, explanation: "It remains to be seen で「まだ分からない」。", translation: "その手術が成功したかどうかは、まだわかりません。", onePoint: "It remains to be seen whether ... で「〜かどうかはまだわからない」という慣用表現です。" },
      { id: "neg14", question: "He ( books / read / than / he / can / has / not / more / comic ).", options: ["has more comic books than he can read", "has comic books more than he can read", "has more books comic than he can read", "has more comic books than can he read"], correct: 0, explanation: "more A than B「Bより多くのA」。not は不要。", translation: "彼は読みきれないほど多くの漫画本を持っています。", onePoint: "more ... than one can ~ で「〜できないほど多くの…」という意味になります。" },
      { id: "neg15", question: "The couple ( taking / go abroad / without / never ) their children with them.", options: ["never go abroad without taking", "go never abroad without taking", "never abroad go without taking", "never go abroad taking without"], correct: 0, explanation: "never ... without ~ing で「必ず〜する」。", translation: "その夫婦は海外へ行くときは必ず子供たちを連れて行きます。", onePoint: "never ... without ~ing で「〜すれば必ず…する」という二重否定の強調です。" },
      { id: "neg16", question: "It never rains (　　　) it pours.", options: ["when", "that", "as", "but"], correct: 3, explanation: "not A but B の形で「〜どころか」。ことわざ。", translation: "降れば必ず土砂降りになる（悪いことは重なるものだ）。", onePoint: "It never rains but it pours. は有名なことわざです。" },
      { id: "neg17", question: "Lung cancer can be cured if (　　　) in time.", options: ["discover", "to discover", "discovered", "discovering"], correct: 2, explanation: "if節の省略で過去分詞 discovered を用いる。", translation: "肺がんは、もし手遅れでなければ治すことができます。", onePoint: "if discovered in time で「もし間に合って発見されれば」という意味です。" },
      { id: "neg18", question: "There is little, (　　　), hope of recovering the data.", options: ["if any", "if ever", "if only", "if some"], correct: 0, explanation: "if any で「たとえあるにしても」。", translation: "データを復旧できる見込みは、たとえあるにしても、ほとんどありません。", onePoint: "if any は「たとえあるにしても」と数量の少なさを強調します。" },
      { id: "neg19", question: "I seldom, (　　　), go to my hometown.", options: ["if any", "if ever", "if never", "if rarely"], correct: 1, explanation: "if ever で「たとえあるにしても（ほとんどない）」。", translation: "私は故郷に帰ることは、たとえあるにしても、めったにありません。", onePoint: "if ever は「たとえあるにしても」と頻度の少なさを強調します。" },
      { id: "neg20", question: "John isn’t a bad boy. If (　　　), he’s a pretty good one.", options: ["anybody", "anything", "nobody", "nothing"], correct: 1, explanation: "if anything で「どちらかといえば」。", translation: "ジョンは悪い子ではありません。どちらかといえば、かなり良い子です。", onePoint: "if anything で「どちらかといえば、むしろ」という意味になります。" },
      { id: "neg21", question: "You should stay here at least a week, (　　　) a month.", options: ["if not", "as well as", "as long as", "even if"], correct: 0, explanation: "if not で「〜とは言わないまでも」。", translation: "1ヶ月とは言わないまでも、少なくとも1週間はここに滞在すべきです。", onePoint: "if not ... で「〜ではないにしても、〜とは言わないまでも」を表します。" },
      { id: "neg22", question: "Was (　　　) Jack that sent me the book?", options: ["he", "it", "who", "him"], correct: 1, explanation: "強調構文 It was ... that を使う。", translation: "私にその本を送ってくれたのはジャックだったのですか？", onePoint: "強調構文 It is ... that ~ の疑問文の形です。" },
      { id: "neg23", question: "It was only when I read her letter (　　　) I realized what was happening.", options: ["how", "that", "why", "which"], correct: 1, explanation: "強調構文なので that を用いる。", translation: "彼女の手紙を読んで初めて、私は何が起きているのかに気づきました。", onePoint: "It is only when ... that ~ で「〜して初めて…する」という強調です。" },
      { id: "neg24", question: "It ( the / I / Monday / not / that / office / phoned / was / until ).", options: ["was not until Monday that I phoned the office", "was until not Monday that I phoned the office", "not was until Monday that I phoned the office", "was not Monday until that I phoned the office"], correct: 0, explanation: "It was not until A that B「Aして初めてBした」。", translation: "月曜日になって初めて、私は事務所に電話をしました。", onePoint: "It was not until ... that ~ も「〜して初めて…する」という強調表現です。" },
      { id: "neg25", question: "(　　　) (　　　) (　　　) that read my diary while I was out?", options: ["Who was it", "Who it was", "Was who it", "It was who"], correct: 0, explanation: "強調疑問文 Who was it that ~。", translation: "私が外出している間に私の日記を読んだのは、いったい誰ですか？", onePoint: "疑問詞を強調する Who was it that ~? という形です。" },
      { id: "neg26", question: "It ( who / I / is / am / you / but / are / not ) wrong.", options: ["is not I but you who are", "is not you but I who are", "is I not but you who are", "is not I but you who is"], correct: 0, explanation: "強調構文＋主語一致（you に合わせて are）。", translation: "間違っているのは私ではなく、あなたです。", onePoint: "not A but B を強調構文に組み込んだ形です。" },
      { id: "neg27", question: "She doesn’t talk much, but once she (　　　) speak she is eloquent.", options: ["has", "had", "does", "did"], correct: 2, explanation: "強調の do を用いる（does speak）。", translation: "彼女はあまり話しませんが、いざ話すとなると雄弁です。", onePoint: "動詞を強調する助動詞 does を使っています。" },
      { id: "neg28", question: "( did / earth / for / me / on / take / you / what )?", options: ["What on earth did you take me for", "What did you take me for on earth", "On earth what did you take me for", "What on earth you did take me for"], correct: 0, explanation: "What on earth で「いったい何を」。疑問文の語順。", translation: "いったい私を何だと思っているのですか？", onePoint: "on earth は疑問文を強調して「いったい全体」という意味になります。" }
    ]
  },
  {
    id: "narration",
    title: "Chapter 16: 話法 (Narration)",
    questions: [
      {
        id: "nar1",
        question: "He (　　　) me that (　　　) (　　　) be sorry for it.",
        options: [
          "told / I / would",
          "said to / I / will",
          "told / me / would",
          "said / I / would"
        ],
        correct: 0,
        explanation: "tell + 人 + that節 を使い、時制の一致で will → would にする。",
        translation: "彼は私に、私がそれを後悔することになるだろうと言いました。",
        onePoint: "伝達動詞 tell の使い方と時制の一致に注意しましょう。"
      },
      {
        id: "nar2",
        question: "He told me (　　　) (　　　) call (　　　) after ten.",
        options: [
          "not / to / him",
          "to / not / him",
          "not / calling / him",
          "to / not / me"
        ],
        correct: 0,
        explanation: "tell 人 not to do で「〜しないように言う」。me → him に変える。",
        translation: "彼は私に、10時以降は彼に電話しないように言いました。",
        onePoint: "不定詞の否定形 not to do の位置に注意しましょう。"
      },
      {
        id: "nar3",
        question: "He (　　　) me (　　　) (　　　) the window.",
        options: [
          "asked / to / close",
          "told / closing / to",
          "asked / closing / to",
          "told / to / close"
        ],
        correct: 0,
        explanation: "asked 人 to do で「〜するように頼む」。",
        translation: "彼は私に窓を閉めるように頼みました。",
        onePoint: "依頼を表す話法の書き換え（ask 人 to do）です。"
      },
      {
        id: "nar4",
        question: "He asked me (　　　) (　　　) (　　　) the movie.",
        options: [
          "if / I / had seen",
          "that / I / saw",
          "if / I / saw",
          "whether / I / see"
        ],
        correct: 0,
        explanation: "疑問文の間接話法では if / whether を使い、時制を一つ戻す。",
        translation: "彼は私に、その映画を見たことがあるかどうか尋ねました。",
        onePoint: "疑問詞のない疑問文は if/whether を使って繋ぎます。"
      },
      {
        id: "nar5",
        question: "He asked me (　　　) (　　　) (　　　) to the party.",
        options: [
          "who / would / come",
          "who / will / come",
          "that / who / would come",
          "if / who / would come"
        ],
        correct: 0,
        explanation: "疑問詞のある疑問文は疑問詞をそのまま使い、時制を一致させる。",
        translation: "彼は私に、誰がパーティーに来るのか尋ねました。",
        onePoint: "疑問詞がある場合は、if/whether ではなく疑問詞を接続詞として使います。"
      },
      {
        id: "nar6",
        question: "She (　　　) that she (　　　) (　　　) her keys.",
        options: [
          "said / had / lost",
          "told / has / lost",
          "said / has / lost",
          "told / had / lost"
        ],
        correct: 0,
        explanation: "伝達動詞 say を使い、時制を過去完了にする。",
        translation: "彼女は鍵を失くしてしまったと言いました。",
        onePoint: "「〜と言った」は said (that) ... です。"
      },
      {
        id: "nar7",
        question: "He (　　　) me (　　　) (　　　) (　　　) the next day.",
        options: [
          "told / he / would / come",
          "said / he / will / come",
          "told / him / would / come",
          "said to / him / will / come"
        ],
        correct: 0,
        explanation: "tomorrow は the next day に変え、will は would にする。",
        translation: "彼は私に、翌日来ると言いました。",
        onePoint: "話法の転換では、時を表す副詞（tomorrow → the next day 等）も変わります。"
      }
    ]
  },
  {
    id: "conjunctions",
    title: "Chapter 17: 接続詞 (Conjunctions)",
    questions: [
      {
        id: "con1",
        question: "I’ll wait here (　　　) you come back.",
        options: ["until", "by", "since", "while"],
        correct: 0,
        explanation: "「〜までずっと」という継続を表す until が正しい。",
        translation: "あなたが戻ってくるまでここで待っています。",
        onePoint: "until は継続（〜までずっと）、by は期限（〜までに）を表します。"
      },
      {
        id: "con2",
        question: "He had no sooner seen me (　　　) he ran away.",
        options: ["than", "when", "before", "that"],
        correct: 0,
        explanation: "no sooner ... than 〜 で「〜するとすぐに」。",
        translation: "彼は私を見るなり逃げ出しました。",
        onePoint: "no sooner A than B の構文です。Aには過去完了形がよく使われます。"
      },
      {
        id: "con3",
        question: "Hardly had I reached the station (　　　) it began to rain.",
        options: ["when", "than", "as", "since"],
        correct: 0,
        explanation: "hardly ... when 〜 で「〜するとすぐに」。",
        translation: "駅に着くか着かないうちに雨が降り出しました。",
        onePoint: "hardly / scarcely ... when / before 〜 の構文です。"
      },
      {
        id: "con4",
        question: "It has been ten years (　　　) my grandfather died.",
        options: ["since", "when", "after", "before"],
        correct: 0,
        explanation: "It has been ... since 〜 で「〜してから…になる」。",
        translation: "祖父が亡くなってから10年になります。",
        onePoint: "時間の経過を表す定番の表現です。"
      },
      {
        id: "con5",
        question: "We had not gone far (　　　) it began to snow.",
        options: ["before", "since", "until", "after"],
        correct: 0,
        explanation: "not ... far before 〜 で「〜しないうちに…」。",
        translation: "あまり遠くへ行かないうちに雪が降り始めました。",
        onePoint: "It was not long before ... と似た時間関係を表します。"
      },
      {
        id: "con6",
        question: "I will go (　　　) you go.",
        options: ["wherever", "whenever", "however", "whatever"],
        correct: 0,
        explanation: "wherever で「どこへ〜しようとも」。",
        translation: "あなたがどこへ行こうとも、私は行きます。",
        onePoint: "複合関係副詞の譲歩的用法です。"
      },
      {
        id: "con7",
        question: "You may leave (　　　) you like.",
        options: ["whenever", "wherever", "however", "whatever"],
        correct: 0,
        explanation: "whenever で「〜するときはいつでも」。",
        translation: "好きなときにいつでも出発していいですよ。",
        onePoint: "「〜するときはいつでも」という意味の whenever です。"
      },
      {
        id: "con8",
        question: "He is rich, (　　　) he is not happy.",
        options: ["yet", "and", "so", "for"],
        correct: 0,
        explanation: "逆接を表す yet（しかし）。",
        translation: "彼は金持ちだが、幸せではない。",
        onePoint: "yet は文中で「しかし」という逆接の接続詞として使われます。"
      },
      {
        id: "con9",
        question: "I don’t like him, (　　　) do I like his brother.",
        options: ["nor", "and", "so", "but"],
        correct: 0,
        explanation: "否定の追加を表す nor（〜もまた…ない）。",
        translation: "私は彼が好きではないし、彼の兄も好きではない。",
        onePoint: "nor の後は「助動詞 + S」の倒置が起こります。"
      },
      {
        id: "con10",
        question: "It is (　　　) (　　　) (　　　) that I can’t read it.",
        options: ["so small a book", "a so small book", "such small a book", "so a small book"],
        correct: 0,
        explanation: "so + 形容詞 + a + 名詞の語順。",
        translation: "それはあまりに小さな本なので、私は読むことができません。",
        onePoint: "so ... that 構文の語順に注意しましょう。"
      },
      {
        id: "con11",
        question: "It was (　　　) (　　　) (　　　) that I couldn’t read it.",
        options: ["such a small book", "so small a book", "a so small book", "small such a book"],
        correct: 0,
        explanation: "such + a + 形容詞 + 名詞の語順。",
        translation: "それはあまりに小さな本だったので、私は読むことができませんでした。",
        onePoint: "such ... that 構文の語順も確認しておきましょう。"
      },
      {
        id: "con12",
        question: "He had (　　　) (　　　) (　　　) that he couldn’t buy it.",
        options: ["so little money", "such little money", "little so money", "money so little"],
        correct: 0,
        explanation: "little は不可算名詞なので so little money となる。",
        translation: "彼はあまりにお金を持っていなかったので、それを買うことができませんでした。",
        onePoint: "much, many, little, few の場合は so を使います。"
      },
      {
        id: "con13",
        question: "I’ll give you my phone number (　　　) you can call me.",
        options: ["so that", "in order to", "because", "unless"],
        correct: 0,
        explanation: "目的を表す so that 〜 can ...（〜するために）。",
        translation: "あなたが電話できるように、私の電話番号を教えましょう。",
        onePoint: "so that S can ... で目的を表します。"
      },
      {
        id: "con14",
        question: "Take an umbrella with you (　　　) it should rain.",
        options: ["in case", "unless", "if", "whether"],
        correct: 0,
        explanation: "「万一〜するといけないから」という in case。",
        translation: "万一雨が降るといけないから、傘を持っていきなさい。",
        onePoint: "in case S should ... で「万一〜の場合に備えて」を表します。"
      },
      {
        id: "con15",
        question: "He is (　　　) a teacher (　　　) a scholar.",
        options: ["both / and", "either / or", "neither / nor", "not only / but"],
        correct: 0,
        explanation: "both A and B（AもBも両方）。",
        translation: "彼は教師でもあり学者でもあります。",
        onePoint: "相関接続詞の基本です。"
      },
      {
        id: "con16",
        question: "He is (　　　) a teacher (　　　) a scholar.",
        options: ["not only / but also", "both / and also", "either / or also", "neither / nor also"],
        correct: 0,
        explanation: "not only A but also B（AだけでなくBも）。",
        translation: "彼は教師であるだけでなく学者でもあります。",
        onePoint: "B as well as A と書き換え可能です。"
      },
      {
        id: "con17",
        question: "You can (　　　) stay here (　　　) go home.",
        options: ["either / or", "both / and", "neither / nor", "not only / but"],
        correct: 0,
        explanation: "either A or B（AかBのどちらか）。",
        translation: "ここに残るか家に帰るか、どちらか選べます。",
        onePoint: "選択を表す相関接続詞です。"
      },
      {
        id: "con18",
        question: "He (　　　) drinks (　　　) smokes.",
        options: ["neither / nor", "either / or", "both / and", "not only / but"],
        correct: 0,
        explanation: "neither A nor B（AもBも〜ない）。",
        translation: "彼はお酒も飲まないしタバコも吸いません。",
        onePoint: "否定の相関接続詞です。"
      },
      {
        id: "con19",
        question: "It is not (　　　) he is poor (　　　) I don’t like him.",
        options: ["because / that", "since / because", "as / that", "for / because"],
        correct: 0,
        explanation: "not because A but because B（AだからではなくBだから）。",
        translation: "彼が貧乏だから嫌いなのではありません。",
        onePoint: "理由を否定して別の理由を述べる形です。"
      },
      {
        id: "con20",
        question: "I don’t know (　　　) he will come or not.",
        options: ["whether", "if", "that", "since"],
        correct: 0,
        explanation: "whether ... or not で「〜かどうか」。",
        translation: "彼が来るかどうかはわかりません。",
        onePoint: "if ... or not は文末に or not が来る場合は使えますが、whether の方が一般的です。"
      },
      { id: "conj1", question: "Jim’s Japanese was not very good, (　　　) his speech still impressed the audience.", options: ["because", "but", "so", "therefore"], correct: 1, explanation: "逆接なので but（しかし）が適切。", translation: "ジムの日本語はあまり上手ではありませんでしたが、彼のスピーチは依然として聴衆に感銘を与えました。", onePoint: "butは「しかし」という意味の逆接の接続詞です。" },
      { id: "conj2", question: "I can’t speak French, (　　　) can I read it.", options: ["but", "also", "nor", "although"], correct: 2, explanation: "否定文の後で「〜もない」は nor。", translation: "私はフランス語を話せませんし、読むこともできません。", onePoint: "norは否定文の後に続けて「〜もまた…ない」という意味を表し、後ろが倒置（助動詞+S）になります。" },
      { id: "conj3", question: "I was not familiar with the town, (　　　) I managed to get to the hotel.", options: ["already", "so", "then", "yet"], correct: 3, explanation: "逆接の意味で yet（それでも）。", translation: "私はその町に詳しくありませんでしたが、なんとかホテルにたどり着きました。", onePoint: "yetは接続詞として「それにもかかわらず、しかし」という意味で使われます。" },
      { id: "conj4", question: "Let him start the work at once, (　　　) he won’t be able to finish it by five.", options: ["and", "but", "or", "so"], correct: 2, explanation: "「さもないと」は or / otherwise。", translation: "彼にすぐ仕事を始めさせなさい。さもないと、5時までに終わらせることができないでしょう。", onePoint: "命令文 + or ... で「〜しなさい、さもないと…」という警告を表します。" },
      { id: "conj5", question: "Study harder, (　　　) you will pass the examination.", options: ["and", "or", "but", "if"], correct: 0, explanation: "命令文 + and で「そうすれば〜」。", translation: "もっと一生懸命勉強しなさい。そうすれば試験に合格するでしょう。", onePoint: "命令文 + and ... で「〜しなさい、そうすれば…」という結果を表します。" },
      { id: "conj6", question: "Smoking is (　　　) expensive and bad for your health.", options: ["both", "either", "neither", "also"], correct: 0, explanation: "both A and B の形。", translation: "喫煙はお金がかかるし、健康にも悪いです。", onePoint: "both A and B で「AもBも両方」という意味になります。" },
      { id: "conj7", question: "He is not a scholar (　　　) a writer.", options: ["and", "also", "but", "than"], correct: 2, explanation: "not A but B（AではなくB）。", translation: "彼は学者ではなく作家です。", onePoint: "not A but B で「AではなくB」という対照を表します。" },
      { id: "conj8", question: "This book is not only more instructive (　　　) more interesting than that book.", options: ["that", "or", "nor", "but"], correct: 3, explanation: "not only A but B。", translation: "この本はあの本よりも有益なだけでなく、より面白いです。", onePoint: "not only A but (also) B で「AだけでなくBも」という意味になります。" },
      { id: "conj9", question: "To get to the sports arena, you can take (　　　) the bus or the train.", options: ["either", "neither", "both", "nor"], correct: 0, explanation: "either A or B（どちらでも）。", translation: "スポーツアリーナに行くには、バスか電車のどちらかを利用できます。", onePoint: "either A or B で「AかBのどちらか一方」を選択します。" },
      { id: "conj10", question: "(　　　) my father nor my brother smokes.", options: ["Either", "Both", "Neither", "Not only"], correct: 2, explanation: "Neither A nor B（どちらも〜ない）。", translation: "父も兄もタバコを吸いません。", onePoint: "Neither A nor B で「AもBもどちらも〜ない」という強い否定を表します。" },
      { id: "conj11", question: "Do you have to eat the whole of a bad egg to know (　　　) it is bad?", options: ["when", "that", "what", "which"], correct: 1, explanation: "know that〜 の形。", translation: "腐った卵が腐っていると知るために、その全部を食べなければなりませんか？", onePoint: "know that ... で「…ということを知る」という名詞節を作ります。" },
      { id: "conj12", question: "I could not believe the fact (　　　) California used to belong to Mexico.", options: ["why", "how", "that", "which"], correct: 2, explanation: "fact that〜 同格のthat。", translation: "カリフォルニアがかつてメキシコに属していたという事実が信じられませんでした。", onePoint: "the fact that ... で「…という事実」という同格の節を作ります。" },
      { id: "conj13", question: "I doubt (　　　) we’ll finish in time for Christmas.", options: ["how", "if", "when", "why"], correct: 1, explanation: "doubt if〜（〜かどうか疑う）。", translation: "クリスマスに間に合うかどうか疑わしいです。", onePoint: "doubt if/whether ... で「…かどうか疑う（怪しいと思う）」という意味になります。" },
      { id: "conj14", question: "(　　　) you should stop smoking is the biggest decision you have to make.", options: ["If", "Unless", "While", "Whether"], correct: 3, explanation: "Whether〜（〜かどうか）。", translation: "タバコをやめるべきかどうかは、あなたが下さなければならない最大の決断です。", onePoint: "Whether S V ... で「〜かどうか」という名詞節を作り、主語になることができます。" },
      { id: "conj15", question: "He is a good writer (　　　) he has an elegant style.", options: ["that", "in which", "if that", "in that"], correct: 3, explanation: "in that（〜という点で）。", translation: "彼は優雅な文体を持っているという点で、優れた作家です。", onePoint: "in that ... は「…という点において、…なので」という理由や根拠を表す接続詞です。" },
      { id: "conj16", question: "Let me know at once (　　　) you have finished it.", options: ["when", "until", "for", "so that"], correct: 0, explanation: "when（〜したとき）。", translation: "それが終わったらすぐに知らせてください。", onePoint: "when は「〜のとき」という時を表す副詞節を作ります。" },
      { id: "conj17", question: "I haven’t seen Rich (　　　) he returned from New Zealand.", options: ["as", "since", "when", "until"], correct: 1, explanation: "since（〜以来）。", translation: "リッチがニュージーランドから戻ってきて以来、彼に会っていません。", onePoint: "since は「〜以来ずっと」という継続の意味で、現在完了形と共に使われます。" },
      { id: "conj18", question: "It’s been ages (　　　).", options: ["since I last played tennis", "that I haven’t played tennis", "after I didn’t play tennis", "that I don’t play tennis"], correct: 0, explanation: "It’s been ages since〜。", translation: "最後にテニスをしてからずいぶん経ちます。", onePoint: "It has been (時間) since S 過去形 で「〜してから（時間）が経つ」という定番表現です。" },
      { id: "conj19", question: "You had better write it down (　　　) you forget it.", options: ["after", "before", "whether", "while"], correct: 1, explanation: "before（〜する前に）。", translation: "忘れる前に書き留めておいたほうがいいですよ。", onePoint: "before は「〜する前に」という時を表す接続詞です。" },
      { id: "conj20", question: "It (　　　) I catch up with him.", options: ["won’t be long before", "will be long before", "is long after", "won’t be after"], correct: 0, explanation: "won’t be long before〜（まもなく〜する）。", translation: "まもなく彼に追いつくでしょう。", onePoint: "It won't be long before ... で「まもなく…するだろう」という慣用表現です。" },
      { id: "conj21", question: "(　　　) I met John, he was still a college student.", options: ["At first", "For the first time", "In the first", "The first time"], correct: 3, explanation: "The first time（初めて〜したとき）。", translation: "初めてジョンに会ったとき、彼はまだ大学生でした。", onePoint: "The first time S V ... で「初めて〜したとき」という接続詞的に使われます。" }
    ]
  }
];
