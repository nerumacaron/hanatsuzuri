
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
        affiliation: "時の政府 審神者 19代目(審神者育成学校 5期生)",
        initialSword: "加州清光",
        chronology: ["2220年：審神者養成学校入学",
           　　　　　 "2223年：審神者業に従事"],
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
        notes: "審神者名である「空木」は、幹や枝の内部が空洞になっていることに由来する落葉低木の名である。初夏に白い花を咲かせ、別名「卯の花」としても親しまれる。",
                documents: [
            {
                documentId: "r002",
                number: "R-002",
                title: "霊力実験計画書",
                category: "第二類　研究・調査史",
                description: "空木および姫紫を対象とした霊力実験"
            },
            {
                documentId: "l001",
                number: "L-001",
                title: "空木遺稿",
                category: "第三類　書簡・遺稿",
                description: "空木が姫紫に宛てた遺言書"
            },
            {
                documentId: "l002",
                number: "L-002",
                title: "兄より妹へ",
                category: "第三類　書簡・遺稿",
                description: "空木が姫紫に宛てた書簡"
            }
        ]
    },

    // 003 波斯
    hashi: {
        number: "RECORD No.003",
        name: "波斯",
        reading: "HASHI",
        gender: "男性",
        affiliation: "時の政府 審神者 19代目（審神者育成学校 5期生）",
        initialSword: "陸奥守吉行",
        chronology: [
            "2220年：審神者養成学校入学",
            "2223年：審神者業に従事",
            "2239年：陸奥守吉行により殺害される"],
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
        notes: "審神者名の珊瑚に由来するものはいくつか挙げられる。刺胞動物門・花虫綱に属するポリプが集まって石灰質の骨格を形成する海洋動物。また、海中の珊瑚が長い年月をかけて硬化した有機宝石。珊瑚花は、ブラジル原産のキツネノマゴ科の常緑小低木で、鮮やかなピンク色の筒状花を咲かせる観賞用植物である。",
         documents: [
            {
                documentId: "h003",
                number: "H-003",
                title: "本丸継承記録",
                category: "第一類　本丸運営史",
                description: "波斯から珊瑚への本丸継承に関する記録"
            }
        ]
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
        affiliation: "時の政府 審神者28代目（審神者養成学校 14期生）（推定）",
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
        notes: "審神者名である「姫紫」は、主に勿忘草の別名として使われる言葉である。また、類似した花として、春先に小さな十字形の花をつける「姫紫花菜」などが挙げられる。",
        documents: [
            {
                documentId: "r002",
                number: "R-002",
                title: "霊力実験計画書",
                category: "第二類　研究・調査史",
                description: "空木および姫紫を対象とした霊力実験"
            },
            {
                documentId: "l001",
                number: "L-001",
                title: "空木遺稿",
                category: "第三類　書簡・遺稿",
                description: "兄・空木が姫紫に宛てた遺言書"
            },
            {
                documentId: "l002",
                number: "L-002",
                title: "兄より妹へ",
                category: "第三類　書簡・遺稿",
                description: "空木が姫紫に宛てた書簡"
            },
            {
                documentId: "l003",
                number: "L-003",
                title: "姫紫遺稿",
                category: "第三類　書簡・遺稿",
                description: "姫紫が弟子に宛てた遺書"
            },
            {
                documentId: "n001",
                number: "N-001",
                title: "花に寄せる詩",
                category: "第六類　非公式報告書",
                description: "姫紫本丸・歌仙兼定による詩作"
            }
        ]
    },

    // 008 沙華
    sage: {
        number: "RECORD No.008",
        name: "沙華",
        reading: "SYAGE",
        gender: "女性",
        affiliation: "時の政府 審神者 29代目(審神者養成学校 15期生)",
        initialSword: "加州清光",
        chronology: [
            "2230年：審神者養成学校入学",
            "2233年：審神者業に従事"],
        profile: "在学時は成績不振な生徒であったが、本丸での体験記や他の審神者の記録など、審神者に関する歴史書を数多く遺した人物。神隠しについての論文も残されている。",
        appearance: "象牙色の瞳。黒紅色の髪。",
        relationships: "加州清光を心の拠り所としていた。",
        notes: "審神者名である「沙華」は、彼岸花の別名「曼珠沙華」を構成する言葉であると推測される。",
                        documents: [
            {
                documentId: "h001",
                number: "H-001",
                title: "沙華本丸日録",
                category: "第一類　本丸運営史",
                description: "沙華本丸の日々の記録"
            },
            {
                documentId: "r001",
                number: "R-001",
                title: "神隠しに関する研究記録",
                category: "第二類　研究・調査史",
                description: "沙華による調査および個人的考察"
            },
            {
                documentId: "p001",
                number: "P-001",
                title: "花晶録",
                category: "第四類　個人記録・覚書",
                description: "沙華が残した個人的な覚書"
            },
            {
                documentId: "p002",
                number: "P-002",
                title: "真菅の綴り",
                category: "第四類　個人記録・覚書",
                description: "沙華の個人的な日々の記録・日記"
            },
        ]
        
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
        gender: "男性",
        affiliation: "時の政府 審神者 代目",
        initialSword: "未定",
        chronology: ["未定"],
        profile: "現在、公開できる情報が不足しています。",
        appearance: "未定",
        relationships: "未定",
        notes: "龍・小紫と兄弟であった。"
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
        relationships: "龍・小燕と兄弟であった。",
        notes: "未定"
    },

    // 012 龍
    unknown: {
        number: "RECORD No.012",
        name: "龍",
        reading: "RIN",
        gender: "男性",
        affiliation: "時の政府 審神者 代目",
        initialSword: "未定",
        chronology: ["未定"],
        profile: "残されている情報が少なく、謎の多い審神者。弟に本丸を預け、凄惨な過去を辿っている。",
        appearance: "笑顔を絶やさない人物であった。",
        relationships: "鶴丸国永と恋仲であったようだ。小紫・小燕と兄弟であった。",
        notes: "龍で「りん」と読ませることは一般的にはしない事から、由来は「竜胆」の「竜」だと考えられる。なお、竜胆の花言葉は、「悲しんでいるあなたを愛する」。"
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
        relationships: "三日月宗近を伴侶としていた。明とは幼少期からの交流がある。妹が、暁の死後に後継人となった。",
        notes: "刀剣男士たちを月のように静かに見守っていたとされる。一振り一振りに護符を封じたお守りを持たせていた。また、他の審神者との交流も欠かさなかった。",
        documents: [
            {
                documentId: "r003",
                number: "R-003",
                title: "審神者・暁に関する記録",
                category: "第二類　研究・調査史",
                description: "時の政府による暁に関する調査記録"
            }
        ]
    },

    // 014 澪
    mio: {
        number: "RECORD No.014",
        name: "澪",
        reading: "MIO",
        gender: "女性",
        affiliation: "時の政府 審神者13代目であったとされる",
        initialSword: "加州清光",
        chronology: [
            "暁の死後に後継人となる",
            "審神者・沙華と学校の制度による関わりがあったようだ。",
            "その後、神隠しにあったとされる。"
        ],
        profile: "彼女に関する記述は少なく、公的な資料は政府には存在しない。",
        appearance: "記述なし",
        relationships: "審神者業に従事する幼馴染がいたようだ。",
        notes: "記述なし"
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
        relationships: "暁とは幼少期からの幼馴染。刀剣男士一振りずつをイメージしたお守りを持たせていた。",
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
        other: "時間遡行軍の襲撃により、友人を亡くしている。仲の良かった同期の審神者もそれぞれ殉職している。伴侶である宗三左文字との間に2人の子どもを授かる。"
    },

    // 002 空木
    utsugi: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "黎苑 庵（れいえん いおり）",
        birthDate: "1☓☓☓年　年　日",
        other: "過去の時代からの実験協力者。姫紫（緒環緋菜）との血縁関係は無い。記憶操作により当人たちは血縁関係があると認識をしている。"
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

    // 012 龍
    unknown: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "？？？",
        birthDate: "？？？",
        other: "弟の手記によると、「傷だらけの手に包帯を巻いている様は、まるで自分のことなど眼中にないようだった。」と記されている。"
    },

    // 013 暁
    akira: {
        summary: "政府内部資料を閲覧できます。",
        trueName: "加茂 灯真（かも とうま）",
        birthDate: "2197年6月15日",
        other: "一度本丸が全廃。【死因】重傷の三日月を守るために最期の力を使い、体が崩壊した。",

    },

    // 014 澪
    mio: {
        summary: "政府内部資料を閲覧できます。",
        warning: "当記録は、膨大な欠損資料を寄せ集めて断定した整合性の取れない不確かな情報である。あくまで憶測の域を出ないことに留意せよ。",
        trueName: "加茂 深月（かも みづき）",
        birthDate: "2207年　月　日",
        other: "暁の実妹であり、明に憧れていた。伴侶は一期一振。何者かによって神隠しに遭ったとされるがおそらく伴侶の一期一振であると推測。穏やかで物静か、誰にでも優しい人物であったようだ。一度大切だと決めたことは簡単に手放さず、悲しいことがあっても優しさを忘れなかったと記述されている。生まれながらにして、夢や幻影を通じて未来の断片を見る「天視」の能力を持っていたようだ。能力の使用には身体的な負担が伴い、疲労や頭痛を引き起こす。大切な人の未来だけは見ることができなかった。"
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

        // 関連史料一覧
        const documentsHTML = personalData.documents?.length
            ? personalData.documents.map(item => `
                <div class="character-document-item">
                    <span class="character-document-number">
                        ${item.number || ""}
                    </span>

                    <div class="character-document-info">
                        <strong>${item.title}</strong>
                        <span>${item.category || ""}</span>
                        <p>${item.description || ""}</p>
                    </div>

                    <a href="personal.html?document=${encodeURIComponent(item.documentId)}">
                        閲覧する →
                    </a>
                </div>
            `).join("")
            : "<p>関連史料は登録されていません。</p>";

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
                <h3>備考</h3>
                <p>${personalData.notes || "記録なし"}</p>
            </section>

            <section class="modal-section character-documents">
                <h3>関連史料</h3>
                <p class="document-introduction">
                    当該人物に関する記録・資料。
                </p>
                <div class="character-document-list">
                    ${documentsHTML}
                </div>
                </section>
        `;

    }

    // ==============================
    // 人物詳細の閲覧モード切替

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

