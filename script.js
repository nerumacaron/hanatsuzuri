
// ===== スクロール時のフェードイン =====

const fadeElements = document.querySelectorAll(
    ".hero-label, .hero h2, .hero-text, .more-button, .information"
);

fadeElements.forEach((element, index) => {
    element.classList.add("fade-in");

    // 少しずつ表示タイミングをずらす
    element.style.transitionDelay = `${index * 0.15}s`;
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

fadeElements.forEach((element) => {
    observer.observe(element);
});

// ==============================
// 審神者診断
// ==============================

const diagnosisContent = document.getElementById("diagnosis-content");
const startButton = document.getElementById("start-diagnosis");

// 質問と分岐先
const diagnosisQuestions = {
    0: {
        text: "審神者の歴史を知る覚悟がある？",
        comment: "この先には、いろんな審神者の記録が残されてるんだ。ちょっと変わった話もあるけど……見ていく？",
        yes: 1,
        no: "return"
    },

    1: {
        text: "戦力において成果をあげた審神者の話を読みたい？",
        comment: "まずは、戦場で名を残した審神者の記録から見てみようか。",
        yes: 2,
        no: 5
    },

    2: {
        text: "政府の過去の動向についても知りたい？",
        comment: "審神者を支える政府にも、いろいろな歴史があるんだよ。",
        yes: 8,
        no: 3
    },

    3: {
        text: "審神者自身は戦場に立つべきではないと思う？",
        comment: "審神者は本丸を守る立場。それでも、自ら戦場へ赴く人はいるんだ。",
        yes: 4,
        no: "波斯"
    },

    4: {
        text: "本丸襲撃って本当にあると思う？",
        comment: "本丸は安全な場所……そう言い切れるのかな。",
        yes: "空木",
        no: "四葩"
    },

    5: {
        text: "一つの目的のためなら、ある程度の他者の犠牲は避けられないと思う？",
        comment: "大きな目的を前にしたとき、何を優先するべきなんだろうね。",
        yes: "曙",
        no: 6
    },

    6: {
        text: "空想上の物語が好きだ",
        comment: "現実にはない世界や、そこに生きる人たちの物語っていいよね。",
        yes: "待雪",
        no: 7
    },

    7: {
        text: "何気ない日常に浸りたい",
        comment: "特別な出来事がなくても、穏やかな時間には価値があると思わない？",
        yes: "沙華",
        no: "四葩"
    },

    8: {
        text: "一つの目的のためなら、ある程度の他者の犠牲は避けられないと思う？",
        comment: "その目的を果たすために、誰かが犠牲になることも仕方ないのかな。",
        yes: "曙",
        no: "姫紫"
    }
};


// 診断開始
if (startButton && diagnosisContent) {

    startButton.addEventListener("click", function () {
        showQuestion(0);
    });

}


// 質問を表示する
function showQuestion(questionNumber) {

    const question = diagnosisQuestions[questionNumber];

    diagnosisContent.innerHTML = `
        <p class="diagnosis-number">QUESTION ${String(questionNumber).padStart(2, "0")}</p>

        <p class="diagnosis-comment">${question.comment}</p>

        <h3 class="diagnosis-question">${question.text}</h3>

        <div class="diagnosis-buttons">
            <button class="diagnosis-answer" onclick="answerQuestion(${questionNumber}, true)">
                YES
            </button>

            <button class="diagnosis-answer" onclick="answerQuestion(${questionNumber}, false)">
                NO
            </button>
        </div>
    `;

}


// 回答によって次の質問・結果へ進む
function answerQuestion(questionNumber, answer) {

    const question = diagnosisQuestions[questionNumber];
    const next = answer ? question.yes : question.no;

    if (next === "return") {
        showReturn();
    } else if (typeof next === "number") {
        showQuestion(next);
    } else {
        showResult(next);
    }

}


// 帰宅ルート
function showReturn() {

    diagnosisContent.innerHTML = `
        <p class="diagnosis-number">THANK YOU FOR VISITING</p>

        <h3 class="diagnosis-question">今日はここまでにしておこうか。</h3>

        <p class="diagnosis-comment">
            そっか。無理に見るものでもないしね。
            また気が向いたらおいでよ。
        </p>

        <a class="diagnosis-link" href="special.html">特別収蔵室へ戻る</a>
    `;

}



// 診断結果コメント
const resultComments = {
    "四葩": "へえ、あの人の記録に興味があるんだ。四葩さんって、周りから頼られてる人なんだよね。俺もあの人のことは結構知ってるよ。……ふふ、読んでみたら？",

    "空木": "空木さんかあ。あの人の記録は、ちょっと考えさせられるかもね。審神者って、ただ強ければいいってわけでもないんだよなあ。",

    "波斯": "波斯さんね！ あの人はなかなか面白いよ。審神者自身が戦場に立つっていうのも、珍しい話じゃないけど……その記録には、ちゃんと目を通しておいた方がいいと思うな。",

    "姫紫": "姫紫さんか。……そっか。あの人の記録を選んだんだね。きっと、知れば知るほど気になることが増えると思うよ。",

    "曙": "曙さんの記録かあ。……あの人のこと、どこまで知ることになるんだろうね。ま、研究者の記録っていうのは、読めば読むほど奥が深いものだよ。",

    "待雪": "待雪さんね。……そっか、あの人に辿り着いたんだ。あの子に関する記録は少ないけど、読むときは、少しだけ丁寧に読んであげてよ。",

    "沙華": "……そっか。ふふ、うん。いいと思うよ。アイツが残したもの、ちゃんと見ていってあげて。"
};


// 診断結果
function showResult(character) {

    const comment = resultComments[character];

    diagnosisContent.innerHTML = `
        <p class="diagnosis-number">YOUR ARCHIVE</p>

        <p class="diagnosis-comment">
            あんたがたどり着いたのは、この人の記録みたいだね。
        </p>

        <h3 class="diagnosis-result">${character}</h3>

        <div class="diagnosis-result-comment">
            <p class="diagnosis-comment-label">案内人より</p>
            <p class="diagnosis-comment-text">${comment}</p>
        </div>

        <a class="diagnosis-link" href="character.html">
            収蔵記録を見る
        </a>

        <button class="diagnosis-retry" onclick="location.reload()">
            もう一度診断する
        </button>
    `;

}

// ==============================
// CHARACTER DATA
// ==============================

const characterRecords = {

    // 001 四葩
    yohira: {
        number: "RECORD No.001",
        name: "四葩",
        reading: "YOHIRA",
        gender: "女性",
        affiliation: "時の政府 審神者 代目(審神者育成学校 5期生)",
        initialSword: "加州清光",
        chronology: ["未定"],
        profile: "時間遡行軍の襲撃に巻き込まれた友人の死、そして同期の殉職を乗り越え、多くの審神者の師範となった人物。後輩たちの成長を見守り、その育成に携わった。",
        appearance: "記録なし",
        relationships: "彼女の刀である宗三左文字とは恋仲であったとされる。二人の間に生まれた子供も、審神者業に従事していた。",
        notes: "審神者名である「四葩」は、アジサイの別名である。もとは「四片」と表記され、平安時代末期の歌集『散木奇歌集』にも用例が見られる。俳句では夏の季語として用いられる。"
    },

    // 002 空木
    utsugi: {
        number: "RECORD No.002",
        name: "空木",
        reading: "UTSUGI",
        gender: "男性",
        affiliation: "時の政府 審神者19代目（審神者養成学校 5期生）",
        initialSword: "蜂須賀虎徹",
        chronology: [
            "2220年：審神者養成学校入学",
            "2223年：審神者業に従事",
            "2234年：本丸襲撃により殉職"
        ],
        profile: "霊力が不安定な特異体質を持ち、試験的に審神者業に従事していた人物。霊力の暴走を起こす危険性があったとされる。本丸襲撃に遭い、命を落とした。",
        appearance: "常に顔を布で覆っていたようだ。",
        relationships: "審神者・姫紫の実兄。同田貫正国とは深い絆で結ばれていたようだ。",
        notes: "審神者名である「空木」は、幹や枝の内部が空洞になっていることに由来する落葉低木の名である。初夏に白い花を咲かせ、別名「卯の花」としても親しまれる。"
    },

    // 003 波斯
    hashi: {
        number: "RECORD No.003",
        name: "波斯",
        reading: "HASHI",
        gender: "男性",
        affiliation: "時の政府 審神者 代目（審神者育成学校 5期生）",
        initialSword: "陸奥守吉行",
        chronology: [
            "2220年：審神者養成学校入学",
            "2223年：審神者業に従事",
            "2239年：陸奥守吉行により殺害"],
        profile: "霊力を利用した形代を用い、審神者自らも戦場に立った人物。同じ5期生であった空木の殉職後は、特に戦場へ赴く回数が増えたとされる。最期は自身の刀剣男士である陸奥守吉行によって殺害された。",
        appearance: "薄紫の瞳。癖のある黒髪をしていた。",
        relationships: "初期刀は陸奥守吉行。陸奥守吉行との間には特別な関係があったとされる。殉職後、陸奥守吉行は政府から刀解処分を命じられた。",
        notes: "審神者名は「波斯菊」に由来すると見られる。波斯菊は北アメリカ原産のキク科ハルシャギク属の一年草。「波斯（ハルシャ）」はペルシャを指す漢字であり、明治初期に観賞用として日本へ渡来したとされる。"
    },

    // 004 珊瑚
    sango: {
        number: "RECORD No.004",
        name: "珊瑚",
        reading: "SANGO",
        gender: "女性",
        affiliation: "時の政府 審神者35代目(審神者養成学校 12期生",
        initialSword: "記録なし",
        chronology: [
            "2227年：審神者養成学校入学",
            "2239年：波斯から本丸を引き継ぐ。審神者業に従事",],
        profile: "幼少期から5期生・波斯の保護のもとで育ち、幼いうちから審神者育成学校に通っていた。波斯の殉職後は、彼が遺した本丸を引き継いだ。",
        appearance: "少し焦げた茶髪、墨色の瞳。",
        relationships: "波斯に保護され、親のようであり兄のようでもある存在として慕っていた。",
        notes: "審神者名の珊瑚に由来するものはいくつか挙げられる。刺胞動物門・花虫綱に属するポリプが集まって石灰質の骨格を形成する海洋動物。また、海中の珊瑚が長い年月をかけて硬化した有機宝石。珊瑚花は、ブラジル原産のキツネノマゴ科の常緑小低木で、鮮やかなピンク色の筒状花を咲かせる観賞用植物である。"
    },

    // 005 青瑪
    seima: {
        number: "RECORD No.005",
        name: "青瑪",
        reading: "SEIBA",
        gender: "女性",
        affiliation: "時の政府 審神者28代目(審神者養成学校 14期生)",
        initialSword: "山姥切国広",
        chronology: [
            "2229年：審神者養成学校入学",
            "2232年：審神者業に従事",],
        profile: "在学時から生徒会長として慕われ、審神者となってからも穏やかに本丸を運営していた人物。寺院に関わる家系の出身である。",
        appearance: "記録なし",
        relationships: "数珠丸恒次と生涯を共にしたとされる。",
        notes: "審神者名である「青瑪」は、瑪瑙（アゲート）のうち、青色や緑色を示す天然石を指す。瑪瑙は微細な石英の結晶が集まってできた鉱物である。"
    },

    // 006 待雪
    matsuyuki: {
        number: "RECORD No.006",
        name: "待雪",
        reading: "MATSUYUKI",
        gender: "記録なし",
        affiliation: "審神者養成学校 14期生（推定）",
        initialSword: "記録なし",
        chronology: ["記録なし"],
        profile: "彼女に関する記述は少なく、公的な資料は政府には存在しない。",
        appearance: "記録なし",
        relationships: "記録なし",
        notes: "審神者名である「待雪」は、主にヒガンバナ科ガランサス属の球根植物、別名スノードロップを指す言葉である。冬の終わりから早春にかけて、白い花を下向きに咲かせる。"
    },

    // 007 姫紫
    himemurasaki: {
        number: "RECORD No.007",
        name: "姫紫",
        reading: "HIMEMURASAKI",
        gender: "女性",
        affiliation: "時の政府 審神者29代目(審神者養成学校 15期生)",
        initialSword: "歌仙兼定",
        chronology: [
            "2230年：審神者養成学校入学",
            "2233年：審神者業に従事"],
        profile: "政府管轄の孤児院で育った人物。霊力の暴走時に適切な対処ができるよう、試験的な運用を想定した教育を受けていた。15期生の中では群を抜く才覚を持っていたとされる。",
        appearance: "緋色の瞳。漆黒の長髪。黒い羽織をよく羽織っていた。",
        relationships: "同じく審神者業に従事していた空木の実妹。兄の殉職後は、彼の本丸に所属していた一部の刀剣男士を保護下に置き、活動を支えていた。",
        notes: "審神者名である「姫紫」は、主に勿忘草の別名として使われる言葉である。また、類似した花として、春先に小さな十字形の花をつける「姫紫花菜」などが挙げられる。"
    },

    // 008 沙華
    sage: {
        number: "RECORD No.008",
        name: "沙華",
        reading: "SYAGE",
        gender: "女性",
        affiliation: "時の政府 審神者 代目(審神者養成学校 15期生)",
        initialSword: "加州清光",
        chronology: [
            "2230年：審神者養成学校入学",
            "2233年：審神者業に従事"],
        profile: "在学時は成績不振な生徒であったが、本丸での体験記や他の審神者の記録など、審神者に関する歴史書を数多く遺した人物。神隠しについての論文も残されている。",
        appearance: "象牙色の瞳。黒紅色の髪。",
        relationships: "加州清光を心の拠り所としていた。",
        notes: "審神者名である「沙華」は、彼岸花の別名「曼珠沙華」を構成する言葉であると推測される。"
    },

    // 009 澪朧
    mioro: {
        number: "RECORD No.009",
        name: "澪朧",
        reading: "MIORO",
        gender: "未定",
        affiliation: "時の政府 審神者 代目",
        initialSword: "未定",
        chronology: ["未定"],
        profile: "現在、公開できる情報が不足しています。",
        appearance: "未定",
        relationships: "未定",
        notes: "未定"
    },

    // 010 子燕
    shien: {
        number: "RECORD No.010",
        name: "子燕",
        reading: "SHIEN",
        gender: "未定",
        affiliation: "時の政府 審神者 代目",
        initialSword: "未定",
        chronology: ["未定"],
        profile: "現在、公開できる情報が不足しています。",
        appearance: "未定",
        relationships: "未定",
        notes: "未定"
    },

    // 011 子紫
    shiran: {
        number: "RECORD No.011",
        name: "子紫",
        reading: "SHIRAN",
        gender: "未定",
        affiliation: "時の政府 審神者 代目",
        initialSword: "未定",
        chronology: ["未定"],
        profile: "現在、公開できる情報が不足しています。",
        appearance: "未定",
        relationships: "未定",
        notes: "未定"
    },

    // 012 ？？？
    unknown: {
        number: "RECORD No.012",
        name: "？？？",
        reading: "未定",
        gender: "未定",
        affiliation: "時の政府 審神者 代目",
        initialSword: "未定",
        chronology: ["未定"],
        profile: "現在、公開できる情報が不足しています。",
        appearance: "未定",
        relationships: "未定",
        notes: "未定"
    },

    // 013 暁
    akira: {
        number: "RECORD No.013",
        name: "暁",
        reading: "AKIRA",
        gender: "男性",
        affiliation: "時の政府 審神者2代目",
        initialSword: "加州清光",
        chronology: [
            "2217年：審神者に任命",
            "2222年：本丸襲撃に遭い、初期刀以外の本丸が全廃",
            "2223年：本丸再立ち上げ",
            "2227年3月15日：死去",
        ],
        profile: "陰陽道において期待される家系に生まれた人物。家の力が弱まったことで、長男として周囲から重圧を受けていたとされる。根は優しく、明や妹の澪との関わりもあり、性格が歪むことはなかった。本丸襲撃後は明るい一面を押さえ込むようになった。",
        appearance: "未定",
        relationships: "三日月宗近を伴侶としていた。明および澪とは幼少期からの交流がある。妹の澪は、暁の死後に後継人となった。",
        notes: "刀剣男士たちを月のように静かに見守っていたとされる。一振り一振りに護符を封じたお守りを持たせていた。また、他の審神者との交流も欠かさなかった。"
    },

    // 014 澪
    mio: {
        number: "RECORD No.014",
        name: "澪",
        reading: "MIO",
        gender: "女性",
        affiliation: "時の政府 審神者13代目",
        initialSword: "加州清光",
        chronology: [
            "暁の死後：後継人となる",
            "その後消息不明"
        ],
        profile: "穏やかで物静か、誰にでも優しい人物。少し世間知らずなところがある一方、内面には芯の強さを持つ。一度大切だと決めたことは簡単に手放さず、悲しいことがあっても優しさを忘れなかった。心を許した相手には甘えん坊な一面もあったとされる。",
        appearance: "未定",
        relationships: "暁の実妹であり、明に憧れていた。伴侶は一期一振。最期が近づいた際、一期一振によって神隠しに遭ったとされる。",
        notes: "生まれながらにして、夢や幻影を通じて未来の断片を見る「天視」の能力を持っていた。能力の使用には身体的な負担が伴い、疲労や頭痛を引き起こす。大切な人の未来だけは見ることができなかった。本人に関する史料は少ない。"
    },

    // 015 明
    mei: {
        number: "RECORD No.015",
        name: "明",
        reading: "MEI",
        gender: "女性",
        affiliation: "元時の政府研究者 時の政府 審神者16代目",
        initialSword: "歌仙兼定",
        chronology: [
            "2217年：時の政府にスカウト・研究員として従事。",
            "2220年：審神者業務へ異動",
        ],
        profile: "本丸の刀剣男士を家族のように思い、笑顔で皆を照らす人物。「太陽の審神者」とも形容される。陽気でフレンドリーな性格で、審神者として模範的な姿を見せていた。",
        appearance: "未定",
        relationships: "暁および澪とは幼少期からの幼馴染。刀剣男士一振りずつをイメージしたお守りを持たせていた。",
        notes: "現代にひっそりと現存していた陰陽道を継ぐ家系の当主として生まれた。公務の外では愛読家としての一面もあったとされる。【研究内容について】①審神者による刀剣男士達の顕現方法と効率化について②結界術の強固化、審神者の攻撃術について"
    },

    // 016 曙
    akebono: {
        number: "RECORD No.016",
        name: "曙",
        reading: "AKEBONO",
        gender: "女性",
        affiliation: "政府所属研究員",
        initialSword: "該当なし",
        chronology: ["未定"],
        profile: "審神者や刀剣男士に関連する研究を行っていた研究員。研究を通じて、審神者および政府の技術の進歩に貢献した。",
        appearance: "記録なし",
        relationships: "記録なし",
        notes: "曙とは、日の出直前に東の空がほんのりと赤く染まり、夜が明け始める頃を指す言葉である。平安時代中期に清少納言が著した随筆『枕草子』の冒頭にも用いられている。"
    },

    // 017 宵
    yoi: {
        number: "RECORD No.017",
        name: "宵",
        reading: "YOI",
        gender: "未定",
        affiliation: "時の政府職員",
        initialSword: "該当なし",
        chronology: ["未定"],
        profile: "現在、公開できる情報が不足しています。",
        appearance: "未定",
        relationships: "曙の配下にあたる政府職員。",
        notes: "未定",
    },

    // 018 秋天
    syuten: {
        number: "RECORD No.018",
        name: "秋天",
        reading: "SYUTEN",
        gender: "男性",
        affiliation: "時の政府職員 監査局 上級監査官",
        initialSword: "該当なし",
        chronology: ["未定"],
        profile: "現在、公開できる情報が不足しています。",
        appearance: "未定",
        relationships: "波斯と珊瑚から慕われている。",
        notes: "未定",
    }
};



// ==============================
// GOVERNMENT ARCHIVE DATA
// ==============================

// 政府が保有する人物情報
const GOVERNMENT_PASSWORD = "MONOGATARI";

const governmentRecords = {

    // 001 四葩
    yohira: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "紫堂 葵（しどう あおい）",
        birthDate: "2205年",
        other: "記載なし"
    },

    // 002 空木
    utsugi: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "黎苑 庵（れいえん いおり）",
        birthDate: "1☓☓☓年　年　日",
        other: "過去の時代からの実験協力者。姫紫（緒環緋菜）との血縁関係は無い。記憶操作により当人たちは血縁関係にあると認識をしている。"
    },

    // 003 波斯
    hashi: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "佐々木 卯龍（ささき うりゅう）",
        birthDate: "2208年　年　日",
        other: "天皇家から派生した武家の生まれ。霊力が非常に高く、気配にも敏感である。その一方で身体自体は虚弱。"
    },

    // 004 珊瑚
    sango: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "？？？",
        other: "出自が不明。"
    },

    // 005 青瑪
    seima: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "久遠 智剣（くおん ちはや）",
        birthDate: "？？？",
        other: "記載なし"
    },

    // 006 待雪
    matsuyuki: {
        summary: "政府内部資料を閲覧できます。",
        warning: "当記録は、膨大な欠損資料を寄せ集めて断定した整合性の取れない不確かな情報である。あくまで憶測の域を出ないことに留意せよ。",
        trueName: "楽々浦 翠（ささうら すい）",
        birthDate: "2214年9月3日",
        other: "神力の感受性が豊かな審神者。神力の強い場所の側にいることで本来の力を発揮することができる。右手には常に陋堺ｸｸの神力が込められた指輪をしていたようだ。荳ｻ縺輔ｓ縲∽ｻ翫?繧医￥逵?ｌ縺ｦ繧九ｈ縲ゅ□縺九ｉ縲√ｂ縺?ｰ代＠蠕?▲縺ｦ縺ｦ縺ゅ￡縺ｦ縲?"
    },

    // 007 姫紫
    himemurasaki: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "緒環 緋菜（おだまき ひな）",
        birthDate: "2215年6月2日",
        other: "反応性アタッチメント障害（反応性愛着症・RAD）の傾向あり。空木（黎苑庵）との血縁関係は無い。記憶操作により当人たちは血縁関係にあると認識をしている。政府職員が情報を漏らしたことにより、混乱する様子を見せた時期もあったが、実験結果に影響はない。"
    },

    // 008 沙華
    sage: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "菅野 沙記（すがの さき）",
        birthDate: "2214年9月20日",
        other: "研究者・曙（菅野美玲）の実娘。当人は実母のことを叔母だと認識している。"
    },

    // 009 澪朧
    mioro: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "？？？",
        other: "？？？"
    },

    // 010 子燕
    shien: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "？？？",
        other: "？？？"
    },

    // 011 子紫
    shiran: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "？？？",
        other: "？？？"
    },

    // 012 ？？？
    unknown: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "？？？",
        other: "？？？"
    },

    // 013 暁
    akira: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "加茂 灯真（かも とうま）",
        birthDate: "2197年6月15日",
        other: "一度本丸が全廃。【死因】命を落とす際、重傷の三日月を守るために最期の力を使い体が崩壊。",

    },

    // 014 澪
    mio: {
        summary: "政府内部資料を閲覧できます。",
        warning: "当記録は、膨大な欠損資料を寄せ集めて断定した整合性の取れない不確かな情報である。あくまで憶測の域を出ないことに留意せよ。",
        trueName: "加茂 深月（かも みづき）",
        birthDate: "？？？",
        other: "？？？"
    },

    // 015 明
    mei: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "土御門 清藍（つちみかど せいらん）",
        birthDate: "2202年3月3日",
        other: "※極秘【研究内容】①審神者による刀剣男士達の顕現方法と効率化について　②結界術の強固化、審神者の攻撃術について　全本丸を包む、大型結界の研究(以降、天蓋と呼称）この天蓋は広範囲の霊的異常を察知し、一時的に防御、危険な干渉の遮断分析を行う。尚効力が強い。"
    },

    // 016 曙
    akebono: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "菅野 美玲（すがの みれい）",
        birthDate: "2193年　月　日",
        other: "沙華（菅野沙記）の実母。本人はその事実を認めようとはしない。"
    },

    // 017 宵
    yoi: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "？？？",
        other: "時の政府所属ではない。",
    },

    // 018 秋天
    syuten: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "2188年　月　日",
        other: "元時の政府 審神者14代目(審神者養成学校 0期生)。初期刀は歌仙兼定。近侍は日本号。"
    }
};


// ==============================
// CHARACTER DETAIL
// ==============================

const characterModal = document.getElementById("character-modal");

if (characterModal) {

    const modalBody = document.getElementById("modal-body");
    const modalNumber = document.getElementById("modal-number");
    const modalName = document.getElementById("modal-name");
    const modalReading = document.getElementById("modal-reading");
    const modalLabel = document.querySelector(".character-modal-label");

    // ページ全体の閲覧モード切替
    const personalButton = document.getElementById("personal-mode");
    const governmentButton = document.getElementById("government-mode");
    const modeDescription = document.getElementById("archive-mode-description");

    // 人物詳細内の閲覧モード切替
    const characterPersonalButton = document.getElementById("character-personal-mode");
    const characterGovernmentButton = document.getElementById("character-government-mode");

    // 政府認証画面
    const authModal = document.getElementById("government-auth-modal");
    const authForm = document.getElementById("government-auth-form");
    const authInput = document.getElementById("government-password");
    const authError = document.getElementById("auth-error");
    const authCancel = document.getElementById("auth-cancel");
    const authOverlay = document.getElementById("auth-overlay");

    const modalContent = characterModal.querySelector(".character-modal-content");

    // 認証状態
    let governmentAuthenticated = false;

    // 認証後に実行する処理
    let authPurpose = null;

    // 現在の閲覧モード
    let currentArchiveMode = "personal";
    let currentCharacterMode = "personal";

    // 現在開いている人物
    let currentCharacterId = null;


    // 人物カードの公開資料説明文を保存
    document.querySelectorAll(".character-card").forEach(card => {

        const description = card.querySelector(".character-description");

        if (description) {
            card.dataset.personalDescription = description.textContent.trim();
        }

    });


    // ==============================
    // 人物詳細の表示
    // ==============================

    function renderCharacterRecord(id) {

        const personalData = characterRecords[id];

        if (!personalData) {
            console.error("該当する人物データがありません:", id);
            return;
        }

        const isPersonal = currentCharacterMode === "personal";
        const governmentData = governmentRecords[id];

        modalNumber.textContent = personalData.number;
        modalName.textContent = personalData.name;
        modalReading.textContent = personalData.reading;

        modalLabel.textContent = isPersonal
            ? "PERSONAL ARCHIVE"
            : "GOVERNMENT ARCHIVE";

        // 詳細画面のボタン表示
        characterPersonalButton.classList.toggle("active", isPersonal);
        characterGovernmentButton.classList.toggle("active", !isPersonal);

        // 政府資料の場合は暗い配色に変更
        modalContent.classList.toggle("government-mode", !isPersonal);


        // ==============================
        // 政府内部資料
        // ==============================

        if (!isPersonal) {

            if (!governmentData) {

                modalBody.innerHTML = `
                    <div class="government-empty">
                        内部資料は現在整理中です。
                    </div>
                `;

                return;
            }

          
            modalBody.innerHTML = `
                <div class="government-notice">
                    GOVERNMENT CONFIDENTIAL
                    <br>
                    UNAUTHORIZED DISCLOSURE PROHIBITED
                </div>

                ${governmentData.warning ? `
                    <div class="government-warning">
                        <strong>【注意】資料の信頼性について</strong>
                        <p>${governmentData.warning}</p>
                    </div>
                ` : ""}

                <span class="government-status">
                    INTERNAL RECORD
                </span>

                <section class="modal-section">
                    <h3>真名</h3>
                    <p>${governmentData.trueName}</p>
                </section>

                <section class="modal-section">
                    <h3>生年月日</h3>
                    <p>${governmentData.birthDate}</p>
                </section>

                <section class="modal-section">
                    <h3>その他</h3>
                    <p>${governmentData.other}</p>
                </section>
            `;

            return;

        }


        // ==============================
        // 一般公開資料
        // ==============================

        const chronologyHTML = personalData.chronology?.length
            ? personalData.chronology.map(item => `<p>${item}</p>`).join("")
            : "<p>記録なし</p>";

        modalBody.innerHTML = `
            <section class="modal-section">
                <h3>基本情報</h3>
                <p>性別：${personalData.gender || "記録なし"}</p>
                <p>所属：${personalData.affiliation || "記録なし"}</p>
                <p>初期刀：${personalData.initialSword || "記録なし"}</p>
            </section>

            <section class="modal-section">
                <h3>年表</h3>
                ${chronologyHTML}
            </section>

            <section class="modal-section">
                <h3>人物概要</h3>
                <p>${personalData.profile || "記録なし"}</p>
            </section>

            <section class="modal-section">
                <h3>容姿・特徴</h3>
                <p>${personalData.appearance || "記録なし"}</p>
            </section>

            <section class="modal-section">
                <h3>関係人物・刀剣男士</h3>
                <p>${personalData.relationships || "記録なし"}</p>
            </section>

            <section class="modal-section">
                <h3>備考・関連資料</h3>
                <p>${personalData.notes || "記録なし"}</p>
            </section>
        `;

    }


    // ==============================
    // 人物詳細の閲覧モード切替
    // ==============================

    function switchCharacterMode(mode) {

        currentCharacterMode = mode;

        renderCharacterRecord(currentCharacterId);

    }


    // ==============================
    // 人物詳細を開く・閉じる
    // ==============================

    function openCharacterRecord(id) {

        currentCharacterId = id;

        // ページ全体の閲覧モードに合わせる
        currentCharacterMode = currentArchiveMode;

        renderCharacterRecord(id);

        characterModal.classList.add("active");
        characterModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");

    }


    function closeCharacterRecord() {

        characterModal.classList.remove("active");
        characterModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");

        currentCharacterId = null;

    }


    // ==============================
    // ページ全体の閲覧モード切替
    // ==============================

    function switchArchiveMode(mode) {

        currentArchiveMode = mode;

        const isPersonal = mode === "personal";

        personalButton.classList.toggle("active", isPersonal);
        governmentButton.classList.toggle("active", !isPersonal);

        modeDescription.textContent = isPersonal
            ? "先代の審神者が収集し、記録した審神者たちの資料。"
            : "時の政府が保有する審神者および関係者の公的資料。";


        // 人物カードの説明文を切り替える
        document.querySelectorAll(".character-card").forEach(card => {

            const link = card.querySelector(".character-link");
            const description = card.querySelector(".character-description");

            if (!link || !description) return;

            const id = link.dataset.character;

            if (isPersonal) {

                description.textContent = card.dataset.personalDescription;
                link.textContent = "記録を閲覧する →";

            } else {

                const governmentData = governmentRecords[id];

                description.textContent = governmentData?.summary
                    || "政府保有情報は現在公開されていません。";

                link.textContent = "政府資料を閲覧する →";

            }

        });


        // 詳細画面を開いている場合も切り替える
        if (currentCharacterId) {

            currentCharacterMode = mode;
            renderCharacterRecord(currentCharacterId);

        }

    }


    // ==============================
    // GOVERNMENT AUTHENTICATION
    // ==============================

    // 認証画面を開く
    function openAuthModal(purpose) {

        if (!authModal || !authInput || !authError) return;

        authPurpose = purpose;

        authModal.classList.add("active");
        authModal.setAttribute("aria-hidden", "false");

        authInput.value = "";
        authError.classList.remove("visible");

        authInput.focus();

    }


    // 認証画面を閉じる
    function closeAuthModal() {

        if (!authModal) return;

        authModal.classList.remove("active");
        authModal.setAttribute("aria-hidden", "true");

        authInput.value = "";
        authError.classList.remove("visible");

    }


    // ==============================
    // ページ全体の閲覧モードボタン
    // ==============================

    if (personalButton && governmentButton) {

        personalButton.addEventListener("click", () => {
            switchArchiveMode("personal");
        });


        governmentButton.addEventListener("click", () => {

            if (governmentAuthenticated) {
                switchArchiveMode("government");
                return;
            }

            openAuthModal("archive");

        });

    }


    // ==============================
    // 人物詳細内の閲覧モードボタン
    // ==============================

    if (characterPersonalButton && characterGovernmentButton) {

        characterPersonalButton.addEventListener("click", () => {

            switchCharacterMode("personal");

        });


        characterGovernmentButton.addEventListener("click", () => {

            if (governmentAuthenticated) {
                switchCharacterMode("government");
                return;
            }

            openAuthModal("character");

        });

    }


    // ==============================
    // パスワード認証
    // ==============================

    if (authForm) {

        authForm.addEventListener("submit", event => {

            event.preventDefault();

            if (authInput.value === GOVERNMENT_PASSWORD) {

                governmentAuthenticated = true;

                closeAuthModal();

                // 認証を要求した場所に応じて切り替える
                if (authPurpose === "archive") {

                    switchArchiveMode("government");

                } else if (authPurpose === "character") {

                    switchCharacterMode("government");

                }

                authPurpose = null;

            } else {

                authError.classList.add("visible");
                authInput.value = "";
                authInput.focus();

            }

        });

    }


    // 戻るボタン
    if (authCancel) {
        authCancel.addEventListener("click", closeAuthModal);
    }


    // 背景クリックでも閉じる
    if (authOverlay) {
        authOverlay.addEventListener("click", closeAuthModal);
    }


    // ==============================
    // 人物一覧のリンク
    // ==============================

    document.querySelectorAll(".character-link").forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();
            openCharacterRecord(link.dataset.character);

        });

    });


    // ==============================
    // 詳細画面を閉じる
    // ==============================

    document.getElementById("modal-close")
        .addEventListener("click", closeCharacterRecord);

    document.getElementById("modal-bottom-close")
        .addEventListener("click", closeCharacterRecord);

    document.querySelector(".character-modal-overlay")
        .addEventListener("click", closeCharacterRecord);


    // Escapeキーでも閉じる
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            if (authModal && authModal.classList.contains("active")) {
                closeAuthModal();
                return;
            }

            if (characterModal.classList.contains("active")) {
                closeCharacterRecord();
            }

        }

    });

}



// ===== WORLD ARCHIVE =====

// 資料データ
const worldDocuments = {

   // 01｜歴史防衛の概要

"001": {
    title: "時の政府の道筋",
    status: "一般公開",
    restricted: false,
    content: `
<h3>記録冒頭　歴史防衛の発端</h3>

<p>西暦2205年。歴史修正主義者による過去への攻撃が始まった。</p>
<p>時の政府は歴史改変を阻止するため、審神者と呼ばれる者を過去へ派遣する体制を整えた。</p>
<p>審神者とは、眠れる物の想いや心を呼び覚まし、自ら戦う力を与える術を持つ者である。</p>
<p>その術によって刀剣から顕現した付喪神「刀剣男士」とともに、審神者は歴史を守るための任務に従事する。</p>

<h3>序文　審神者の定義と世代区分</h3>

<p>審神者とは、物に宿る心を励起させ、人の姿を与える術を持つ者を指す。</p>
<p>時の政府より任を受け、刀剣に宿る付喪神を刀剣男士として顕現させ、歴史修正を目論む時間遡行軍に対抗する役割を担う。</p>
<p>時間遡行軍の存在が確認された2205年以降、数多くの審神者が誕生し、刀剣男士と共に歴史を守るための戦いに身を投じてきた。</p>
<p>審神者の世代区分は2205年に任命された者を初代とし、以降、任命された年代に応じて二代、三代と数える。</p>
<p>また、後進の育成と審神者の安定的な確保を目的として、2215年には審神者養成機関が設立された。これにより、第四世代から第五世代にかけて、養成機関を修了した者が審神者全体の大半を占めるようになった。</p>

<h3>第一章　時の政府の成立</h3>

<p>時の政府とは、歴史の連続性を維持し、歴史改変を防止することを目的として設立された統治機関である。</p>
<p>歴史修正主義者による過去への干渉が確認されたことを受け、政府は歴史防衛体制の構築を進めた。</p>

<h3>第二章　歴史防衛体制</h3>

<p>歴史防衛においては、霊力を有する人間を審神者として任用し、刀剣の付喪神を刀剣男士として顕現させる制度が整備された。</p>
<p>審神者は本丸を拠点として、刀剣男士とともに歴史防衛任務に従事する。</p>

<h3>第三章　制度の変遷</h3>

<p>2205年、歴史防衛に関する制度の整備が進められ、審神者の任用と刀剣男士の運用が体系化された。</p>
<p>2215年には審神者候補者の育成を目的とした教育機関が設立され、任用前教育の制度化が進んだ。</p>
<p>以降、審神者制度は時代の情勢に応じて改定され、現在の運用体制に至る。</p>
`
    },

    
"002": {
    title: "歴史修正主義者",
    status: "一般公開",
    restricted: false,

    content: `
<h3>記録冒頭　歴史修正主義者の出現</h3>

<p>西暦2205年。過去の歴史に対する不自然な干渉が確認された。</p>
<p>調査の結果、これらの干渉は歴史の改変を目的とする勢力によるものであることが判明した。時の政府は当該勢力を「歴史修正主義者」と呼称し、以降、継続的な監視および対抗措置を開始した。</p>
<p>歴史修正主義者は時間遡行軍を率いて過去へ介入し、歴史の連続性を損なう行動を行う。</p>

<h3>第一章　歴史修正主義者の概要</h3>

<p>歴史修正主義者とは、過去への干渉を通じて既存の歴史を改変しようとする勢力の総称である。</p>
<p>その目的や組織の全容については不明な点が多く、時の政府による調査が継続されている。</p>
<p>彼らの活動は特定の時代や地域に限定されず、歴史上の重要な出来事を中心に確認されている。</p>

<h3>第二章　時間遡行軍</h3>

<p>時間遡行軍とは、歴史修正主義者の指揮下で行動する戦闘部隊である。</p>
<p>時間遡行の術を用いて過去の時代へ出現し、歴史上の人物や出来事に干渉することで、歴史改変を実行する。</p>
<p>その姿や能力は通常の人間とは大きく異なり、刀剣男士との交戦においても高い危険性を有する。</p>
<p>時間遡行軍の出現は歴史改変の前兆、あるいはその進行を示すものとして扱われる。</p>

<h3>第三章　歴史改変の危険性</h3>

<p>歴史改変は、特定の出来事の変化にとどまらず、その後の時代や社会のあり方にまで影響を及ぼす可能性がある。</p>
<p>そのため、時の政府は歴史上の重要な出来事を防衛対象として指定し、時間遡行軍による干渉を阻止するための体制を整えている。</p>
<p>歴史防衛任務においては、改変の兆候を早期に発見し、対象となる歴史の連続性を維持することが求められる。</p>

<h3>第四章　時の政府による対応</h3>

<p>時の政府は、歴史修正主義者および時間遡行軍への対抗手段として、審神者と刀剣男士による歴史防衛体制を構築した。</p>
<p>審神者は刀剣男士を率いて過去の戦場へ出陣し、時間遡行軍の撃破および歴史改変の阻止にあたる。</p>
<p>現在も歴史修正主義者の活動は完全には終息しておらず、各本丸における歴史防衛任務が継続されている。</p>
`
},


    // 02｜審神者制度

    "003": {
        title: "審神者任用制度",
        status: "一般公開",
        restricted: false,
        content: `
<h3>第一章　審神者の定義</h3>
<p>審神者とは、霊力を用いて刀剣の付喪神を顕現させ、刀剣男士とともに歴史防衛任務に従事する者を指す。</p>
<p>審神者は時の政府によって任用され、任用後は政府の定める規定および指揮系統に従う。</p>

<h3>第二章　任用の基本条件</h3>
<p>審神者の任用にあたっては、霊力の有無およびその性質を確認する。</p>
<p>ただし、霊力の保有量のみをもって任用の可否を判断するものではない。霊力の制御能力、精神的な安定性、任務への適性等を総合的に評価する。</p>

<h3>第三章　任用までの流れ</h3>
<p>任用候補者は、必要に応じて審神者学校等の教育課程を修了し、所定の審査を受ける。</p>
<p>審査の結果、任用が適当と判断された者には、政府より任用通知が交付される。</p>

<h3>第四章　任用後の身分</h3>
<p>任用後の審神者は、担当する本丸の管理および歴史防衛任務について責任を負う。</p>
<p>任用は任務の遂行能力を保証するものではなく、継続的な教育および適性確認の対象となる。</p>
`
    },

    "004": {
        title: "審神者学校",
        status: "一般公開",
        restricted: false,
        content: `
<h3>第一章　設立目的</h3>
<p>審神者学校は、審神者候補者に対して必要な知識および技能を教授し、任用後の円滑な任務遂行を支援することを目的とする教育機関である。</p>
<p>2215年、審神者制度の整備に伴い、候補者の育成を目的として設立された。</p>

<h3>第二章　教育課程</h3>
<p>教育課程では、主に以下の内容を取り扱う。</p>
<ul>
<li>霊力の基礎知識および制御訓練</li>
<li>刀剣および刀剣男士に関する知識</li>
<li>顕現に関する基礎技術</li>
<li>歴史および歴史防衛に関する知識</li>
<li>歴史修正主義者への対応</li>
<li>本丸の管理および運営</li>
<li>刀剣男士との関係構築</li>
</ul>

<h3>第三章　修了および任用</h3>
<p>所定の教育課程を修了した者は、任用審査の対象となる。</p>
<p>教育課程の修了は審神者への任用を確約するものではなく、最終的な判断は政府が行う。</p>

<h3>第四章　補足</h3>
<p>候補者の能力や適性に応じて、教育内容および訓練期間が調整される場合がある。</p>
`
    },

    "011": {
        title: "審神者任用における適性と責務",
        status: "一般公開",
        restricted: false,
        content: `
<h3>第一章　任用における適性</h3>
<p>審神者の任用にあたっては、霊力の性質および制御能力に加え、任務を継続するうえで必要となる複数の適性を確認する。</p>
<p>評価対象には、判断力、状況把握能力、精神的安定性、他者との協調性および危機対応能力等が含まれる。</p>

<h3>第二章　適性評価</h3>
<p>適性評価は、候補者の能力を単一の基準で測定するものではない。</p>
<p>特定の能力が高い場合であっても、他の評価項目との均衡を欠く場合には、追加の訓練または再審査を行うことがある。</p>

<h3>第三章　審神者の責務</h3>
<p>審神者は、担当する本丸の管理者として、刀剣男士の状態および本丸の運営状況を把握する責務を負う。</p>
<p>また、歴史防衛任務においては、任務の目的を理解し、必要な判断を適切に行わなければならない。</p>

<h3>第四章　継続的な適性確認</h3>
<p>任用後も、任務遂行状況や霊力の状態等について、必要に応じて確認を行う。</p>
<p>適性に問題が認められた場合には、訓練、任務内容の調整、休養等の措置を検討する。</p>
`
    },

    "012": {
        title: "審神者任用後の初期登録及び着任手順",
        status: "一般公開",
        restricted: false,
        content: `
<h3>第一章　任用通知</h3>
<p>審神者として任用された者には、時の政府より任用通知が交付される。</p>
<p>通知には、任用に関する基本事項および初期登録に必要な手続きが記載される。</p>

<h3>第二章　初期登録</h3>
<p>任用者は、政府の指定する窓口において本人確認および霊力情報の登録を行う。</p>
<p>登録項目には、氏名、任用番号、霊力の基本情報、緊急連絡先等が含まれる。</p>
<p>登録情報は任務管理および緊急時の連絡に使用され、所定の管理規定に従って保管される。</p>

<h3>第三章　本丸の割り当て</h3>
<p>初期登録の完了後、任用者には担当する本丸が割り当てられる。</p>
<p>本丸の設備および管理状況について説明を受け、必要な物資や設備の確認を行う。</p>

<h3>第四章　初期刀の選定および顕現</h3>
<p>任用者は、所定の手順に従って初期刀を選定する。</p>
<p>顕現に際しては、霊力の状態を確認し、安全を確保したうえで実施すること。</p>

<h3>第五章　着任完了</h3>
<p>本丸の設備確認および初期登録に関する手続きが完了した時点で、正式な着任とする。</p>
<p>着任後は、担当本丸の管理および任務遂行に必要な説明を受けるものとする。</p>

<h3>付記</h3>
<p>個別の事情により標準手順を適用できない場合は、担当部署の判断により別途対応する。</p>
`
    },


    // 03｜刀剣男士と本丸

    "005": {
        title: "刀剣男士",
        status: "一般公開",
        restricted: false,
        content: `
<h3>第一章　刀剣男士の定義</h3>
<p>刀剣男士とは、刀剣に宿る付喪神が、審神者の霊力によって人の姿を得た存在である。</p>
<p>顕現した刀剣男士は、歴史防衛任務において審神者とともに活動する。</p>

<h3>第二章　個体の性質</h3>
<p>刀剣男士の性格や振る舞いには、元となる刀剣の歴史、伝承、所有者との関係等が影響するとされる。</p>
<p>また、顕現時の霊力や審神者との関係、顕現後の経験によっても個体差が生じる。</p>

<h3>第三章　個体差について</h3>
<p>同一の刀剣を由来とする場合であっても、顕現した刀剣男士が必ずしも同一の性質を示すとは限らない。</p>
<p>そのため、刀剣男士の状態や意思を一律に判断することは避け、個体ごとの特性を把握することが望ましい。</p>

<h3>第四章　審神者との関係</h3>
<p>審神者は刀剣男士の顕現者であり、同時に本丸の管理者でもある。</p>
<p>任務を円滑に遂行するためには、相互の意思疎通と信頼関係の構築が重要となる。</p>
`
    },

    "006": {
        title: "霊力と顕現",
        status: "一般公開",
        restricted: false,
        content: `
<h3>第一章　霊力の概要</h3>
<p>霊力とは、審神者が刀剣の付喪神に干渉し、顕現を可能にする力である。</p>
<p>その性質や保有量には個人差があり、発現の仕方も一様ではない。</p>

<h3>第二章　霊力の性質</h3>
<p>霊力は、単純な保有量のみで評価できるものではない。</p>
<p>制御能力、安定性、対象との相性等が顕現に影響するため、総合的な判断が必要となる。</p>

<h3>第三章　顕現</h3>
<p>顕現とは、審神者の霊力によって刀剣に宿る付喪神を人の姿として現出させる現象を指す。</p>
<p>顕現の際には、審神者の霊力と刀剣に宿る存在との間に一定の相互作用が生じる。</p>

<h3>第四章　顕現後の管理</h3>
<p>顕現後の刀剣男士については、霊力の状態や身体的な損耗等を適切に把握すること。</p>
<p>過度な霊力の使用は審神者の負担となる場合があるため、必要に応じて休養および調整を行う。</p>
`
    },

    "007": {
        title: "本丸の運営",
        status: "一般公開",
        restricted: false,
        content: `
<h3>第一章　本丸の定義</h3>
<p>本丸とは、審神者および刀剣男士が生活し、歴史防衛任務を遂行するための拠点である。</p>
<p>原則として時の政府より提供され、任用者は担当本丸の管理責任を負う。</p>

<h3>第二章　施設および設備</h3>
<p>本丸には、居住空間、執務空間、鍛刀設備、手入れ設備、資材保管場所等が設けられる。</p>
<p>設備の規模や構成は本丸ごとに異なる場合がある。</p>

<h3>第三章　管理責任</h3>
<p>審神者は、本丸の設備および資材の管理、任務の調整、刀剣男士の状態把握等を行う。</p>
<p>また、必要に応じて政府への報告および定期的な状況確認に応じなければならない。</p>

<h3>第四章　生活環境</h3>
<p>本丸は任務遂行の拠点であると同時に、審神者および刀剣男士の生活空間でもある。</p>
<p>安全性と衛生環境を維持し、継続的な活動が可能な状態を保つことが求められる。</p>
`
    },


    // 04｜審神者に関する規定

    "008": {
        title: "審神者の引退・失踪",
        status: "閲覧制限",
        restricted: true,
        password: "HIKITSUGI",
        content: `
<h3>第一章　任務の終了</h3>
<p>審神者が任務の継続を困難と判断した場合、所定の手続きにより引退を申請することができる。</p>
<p>引退に際しては、担当本丸の管理状況および刀剣男士の処遇について確認を行う。</p>

<h3>第二章　引き継ぎ</h3>
<p>本丸の運営を継続する場合、後任者への引き継ぎを行う。</p>
<p>引き継ぎには、顕現済みの刀剣男士に関する記録、資材の管理状況、任務履歴等が含まれる。</p>
<p>後任者への情報提供にあたっては、個人情報および機密情報の取り扱いに十分留意すること。</p>

<h3>第三章　失踪時の対応</h3>
<p>審神者との連絡が一定期間途絶え、所在の確認が困難となった場合、政府は状況調査を開始する。</p>
<p>本丸の状態、刀剣男士からの聞き取り、霊力反応等を確認し、必要に応じて調査対象を拡大する。</p>

<h3>第四章　記録の保管</h3>
<p>引退および失踪に関する記録は、所定の管理部署において保管する。</p>
<p>個別事案の詳細については、閲覧権限を有する者に限り確認を認める。</p>
`
    },

    "009": {
        title: "神隠し",
        status: "閲覧制限",
        restricted: true,
        password: "2205",
        content: `
<h3>第一章　現象の概要</h3>
<p>神隠しとは、刀剣男士が審神者を本来の生活圏から連れ去り、通常の手段では所在の確認が困難となる現象の総称である。</p>
<p>発生後の状況には個体差があり、事例の全容が確認されていないものも存在する。</p>

<h3>第二章　発生要因</h3>
<p>神隠しの発生には、刀剣男士と審神者の間に形成された強い結びつきや、刀剣男士側の執着が関係すると考えられている。</p>
<p>ただし、発生条件は完全には解明されておらず、単一の要因によって説明することはできない。</p>

<h3>第三章　審神者への影響</h3>
<p>神隠しは、審神者本人の意思に反して発生する場合がある。</p>
<p>発生後の所在確認や帰還の可否については、事例ごとに状況が異なる。</p>

<h3>第四章　政府の対応</h3>
<p>神隠しが疑われる場合、政府は関係者への聞き取りおよび霊力反応の調査を実施する。</p>
<p>当該本丸については、状況に応じて任務停止、記録保全、関係刀剣男士の調査等の措置を講じる。</p>

<h3>付記</h3>
<p>本資料は確認済みの事例をもとに作成されたものであり、神隠しの全容を示すものではない。</p>
`
    },

    "010": {
        title: "真名に関する禁則事項",
        status: "機密資料",
        restricted: true,
        password: "HONMYO",
        content: `
<h3>第一章　真名の定義</h3>
<p>真名とは、個人の存在と深く結びついた固有の名称を指す。</p>
<p>通常の氏名とは異なり、霊的な性質を有する情報として取り扱われる。</p>

<h3>第二章　情報管理</h3>
<p>審神者の真名は、極めて慎重に取り扱うべき情報である。</p>
<p>政府の許可なく第三者へ開示すること、記録媒体に不用意に記載すること、外部へ漏洩させることを禁ずる。</p>

<h3>第三章　刀剣男士との関係</h3>
<p>真名を知られることにより、審神者と刀剣男士の間に通常とは異なる霊的な結びつきが生じる可能性がある。</p>
<p>特に、神隠しとの関連が疑われる事例が報告されているため、取り扱いには十分な注意を要する。</p>

<h3>第四章　違反時の対応</h3>
<p>真名の漏洩または不正取得が確認された場合、速やかに担当部署へ報告すること。</p>
<p>政府は必要に応じて関係者への聞き取り、霊力反応の確認、接触履歴の調査等を実施する。</p>

<h3>付記</h3>
<p>本資料の内容は機密情報に該当する。許可のない複製、転送および第三者への開示を禁ずる。</p>
`
    }

};


// 現在閲覧中の資料
let currentWorldDocument = null;

// 一覧画面のスクロール位置
let worldListScrollPosition = 0;


// 資料を開く
function openWorldDocument(number) {

    const documentData = worldDocuments[number];

    if (!documentData) {
        console.error("資料が見つかりません:", number);
        return;
    }

    // 現在のスクロール位置を保存
    worldListScrollPosition = window.scrollY;

    // 一覧を非表示
    document.getElementById("world-records").style.display = "none";

    const introduction = document.querySelector(".world-introduction");
    if (introduction) {
        introduction.style.display = "none";
    }

    const ending = document.querySelector(".world-ending");
    if (ending) {
        ending.style.display = "none";
    }

    // 詳細画面の情報を設定
    currentWorldDocument = number;

    document.getElementById("world-detail-number").textContent =
        "WORLD-" + number;

    document.getElementById("world-detail-status").textContent =
        documentData.status;

    document.getElementById("world-detail-title").textContent =
        documentData.title;

    // 本文をリセット
    document.getElementById("world-detail-body").innerHTML = "";

    // パスワード関連をリセット
    document.getElementById("world-password-input").value = "";
    document.getElementById("world-password-error").textContent = "";

    const passwordArea = document.getElementById("world-password-area");

    // 閲覧制限の有無を確認
    if (documentData.restricted) {
        passwordArea.style.display = "block";
    } else {
        passwordArea.style.display = "none";

        document.getElementById("world-detail-body").innerHTML =
            documentData.content;
    }

    // 詳細画面を表示
    document.getElementById("world-detail").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "auto"
    });
}


// パスワードを確認
function checkWorldPassword() {

    if (!currentWorldDocument) return;

    const documentData = worldDocuments[currentWorldDocument];

    const input = document.getElementById("world-password-input").value;
    const error = document.getElementById("world-password-error");

    if (input === documentData.password) {

        // パスワードが正しい場合
        document.getElementById("world-password-area").style.display = "none";

        document.getElementById("world-detail-body").innerHTML =
            documentData.content;

        error.textContent = "";

    } else {

        // パスワードが間違っている場合
        error.textContent = "認証に失敗しました。入力内容を確認してください。";

    }
}


// 資料を閉じて一覧へ戻る
function closeWorldDocument() {

    document.getElementById("world-detail").style.display = "none";

    document.getElementById("world-records").style.display = "grid";

    const introduction = document.querySelector(".world-introduction");
    if (introduction) {
        introduction.style.display = "block";
    }

    const ending = document.querySelector(".world-ending");
    if (ending) {
        ending.style.display = "block";
    }

    // 閲覧状態をリセット
    currentWorldDocument = null;

    document.getElementById("world-password-input").value = "";
    document.getElementById("world-password-error").textContent = "";

    // 元のスクロール位置へ戻る
    window.scrollTo({
        top: worldListScrollPosition,
        behavior: "auto"
    });

}

function openPersonalDocument(id) {

    const modal = document.getElementById("personal-document-modal");
    const modalContent = document.getElementById("personal-document-modal-content");
    const sourceDocument = document.getElementById("document-" + id);

    if (!modal || !modalContent || !sourceDocument) {
        console.error("資料が見つかりません:", id);
        return;
    }

    const modalWindow = modal.querySelector(".personal-document-modal-window");

    modalContent.innerHTML = sourceDocument.innerHTML;

    if (modalWindow) {
        modalWindow.scrollTop = 0;
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}

function closePersonalDocument() {

    const modal = document.getElementById("personal-document-modal");
    const modalContent = document.getElementById("personal-document-modal-content");

    if (!modal || !modalContent) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    modalContent.innerHTML = "";

    document.body.classList.remove("modal-open");
}

document.addEventListener("click", function(event) {

    const modal = document.getElementById("personal-document-modal");

    if (event.target === modal) {
        closePersonalDocument();
    }

});

document.addEventListener("keydown", function(event) {

    const modal = document.getElementById("personal-document-modal");

    if (event.key === "Escape" && modal && modal.classList.contains("active")) {
        closePersonalDocument();
    }

});

