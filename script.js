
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
        affiliation: "審神者育成学校 5期生",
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
        affiliation: "審神者養成学校 5期生",
        initialSword: "蜂須賀虎徹",
        chronology: [
            "2220年：審神者養成学校入学",
            "2224年：審神者業に従事",
            "2234年：殉職"
        ],
        profile: "霊力が不安定な特異体質を持ち、試験的に審神者業に従事していた人物。霊力の暴走を起こす危険性があったとされる。本丸襲撃に遭い、命を落とした。",
        appearance: "常に顔を布で覆っていたようだ。",
        relationships: "18代目審神者・姫紫の実兄。同田貫正国とは深い絆で結ばれていたようだ。",
        notes: "審神者名である「空木」は、幹や枝の内部が空洞になっていることに由来する落葉低木の名である。初夏に白い花を咲かせ、別名「卯の花」としても親しまれる。"
    },

    // 003 波斯
    hashi: {
        number: "RECORD No.003",
        name: "波斯",
        reading: "HASHI",
        gender: "男性",
        affiliation: "審神者育成学校 5期生",
        initialSword: "陸奥守吉行",
        chronology: ["未定"],
        profile: "霊力を利用した形代を用い、審神者自らも戦場に立った人物。同じ5期生であった空木の殉職後は、特に戦場へ赴く回数が増えたとされる。最期は自身の刀剣男士である陸奥守吉行によって殺害された。",
        appearance: "記録なし",
        relationships: "初期刀は陸奥守吉行。陸奥守吉行との間には特別な関係があったとされる。殉職後、陸奥守吉行は政府から刀解処分を命じられた。",
        notes: "審神者名は「波斯菊」に由来すると見られる。波斯菊は北アメリカ原産のキク科ハルシャギク属の一年草。「波斯（ハルシャ）」はペルシャを指す漢字であり、明治初期に観賞用として日本へ渡来したとされる。"
    },

    // 004 珊瑚
    sango: {
        number: "RECORD No.004",
        name: "珊瑚",
        reading: "SANGO",
        gender: "女性",
        affiliation: "審神者養成学校 12期生",
        initialSword: "記録なし",
        chronology: ["未定"],
        profile: "幼少期から5期生・波斯の保護のもとで育ち、幼いうちから審神者育成学校に通っていた。波斯の殉職後は、彼が遺した本丸を引き継いだ。",
        appearance: "記録なし",
        relationships: "波斯に保護され、親のようであり兄のようでもある存在として慕っていた。",
        notes: "その他の資料は現在整理中。"
    },

    // 005 青瑪
    seima: {
        number: "RECORD No.005",
        name: "青瑪",
        reading: "SEIBA",
        gender: "女性",
        affiliation: "審神者養成学校 14期生",
        initialSword: "山姥切国広",
        chronology: ["未定"],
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
        affiliation: "審神者養成学校 15期生",
        initialSword: "歌仙兼定",
        chronology: [
            "2230年：審神者養成学校入学",
            "2233年：審神者業に従事"
        ],
        profile: "政府管轄の孤児院で育った人物。霊力の暴走時に適切な対処ができるよう、試験的な運用を想定した教育を受けていた。15期生の中では群を抜く才覚を持っていたとされる。",
        appearance: "記録なし",
        relationships: "同じく審神者業に従事していた空木の実妹。兄の殉職後は、彼の本丸に所属していた一部の刀剣男士を保護下に置き、活動を支えていた。",
        notes: "審神者名である「姫紫」は、主に勿忘草の別名として使われる言葉である。また、類似した花として、春先に小さな十字形の花をつける「姫紫花菜」などが挙げられる。"
    },

    // 008 沙華
    sage: {
        number: "RECORD No.008",
        name: "沙華",
        reading: "SYAGE",
        gender: "女性",
        affiliation: "審神者養成学校 15期生",
        initialSword: "加州清光",
        chronology: ["未定"],
        profile: "在学時は成績不振な生徒であったが、本丸での体験記や他の審神者の記録など、審神者に関する歴史書を数多く遺した人物。神隠しについての論文も残されている。",
        appearance: "記録なし",
        relationships: "加州清光を心の拠り所としていた。",
        notes: "審神者名である「沙華」は、彼岸花の別名「曼珠沙華」を構成する言葉であると推測される。"
    },

    // 009 澪朧
    mioro: {
        number: "RECORD No.009",
        name: "澪朧",
        reading: "MIORO",
        gender: "未定",
        affiliation: "未定",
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
        affiliation: "未定",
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
        affiliation: "未定",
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
        affiliation: "未定",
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
        affiliation: "時の政府にスカウトされ、20歳で審神者に任命",
        initialSword: "加州清光",
        chronology: [
            "20歳：審神者に任命",
            "25歳：本丸襲撃に遭い、初期刀とともに本丸が全廃",
            "本丸襲撃後：三日月宗近に救われ、政府へ到達",
            "その後：曙から禁呪を学ぶ",
            "最期：禁呪を使用し、身体は砂のように溶けた"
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
        affiliation: "未定",
        initialSword: "加州清光",
        chronology: [
            "暁の死後：後継人となる",
            "最期が近づいた頃：一期一振によって神隠しに遭う"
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
        affiliation: "時の政府職員を経て審神者に任命",
        initialSword: "歌仙兼定",
        chronology: [
            "18歳：時の政府にスカウトされる",
            "18〜20歳：政府職員として刀剣男士の研究に従事",
            "20歳：審神者に転職",
            "23歳時点：暁28歳、澪18歳"
        ],
        profile: "本丸の刀剣男士を家族のように思い、笑顔で皆を照らす人物。「太陽の審神者」とも形容される。陽気でフレンドリーな性格で、審神者として模範的な姿を見せていた。",
        appearance: "未定",
        relationships: "暁および澪とは幼少期からの幼馴染。刀剣男士一振りずつをイメージしたお守りを持たせていた。",
        notes: "現代にひっそりと現存していた陰陽道を継ぐ家系の当主として生まれた。公務の外では愛読家としての一面もあったとされる。"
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
        notes: "未定"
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

    // 詳細画面を開く
    function openCharacterRecord(id) {

        const data = characterRecords[id];

        if (!data) {
            console.error("該当する人物データがありません:", id);
            return;
        }

        modalNumber.textContent = data.number;
        modalName.textContent = data.name;
        modalReading.textContent = data.reading;

        const chronologyHTML = data.chronology.length
            ? data.chronology.map(item => `<p>${item}</p>`).join("")
            : "<p>記録なし</p>";

        modalBody.innerHTML = `
            <section class="modal-section">
                <h3>基本情報</h3>
                <p>性別：${data.gender}</p>
                <p>所属：${data.affiliation}</p>
                <p>初期刀：${data.initialSword}</p>
            </section>

            <section class="modal-section">
                <h3>年表</h3>
                ${chronologyHTML}
            </section>

            <section class="modal-section">
                <h3>人物概要</h3>
                <p>${data.profile}</p>
            </section>

            <section class="modal-section">
                <h3>容姿・特徴</h3>
                <p>${data.appearance}</p>
            </section>

            <section class="modal-section">
                <h3>関係人物・刀剣男士</h3>
                <p>${data.relationships}</p>
            </section>

            <section class="modal-section">
                <h3>備考・関連資料</h3>
                <p>${data.notes}</p>
            </section>
        `;

        characterModal.classList.add("active");
        characterModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    // 一覧のリンクをクリックしたとき
    document.querySelectorAll(".character-link").forEach(link => {

        link.addEventListener("click", event => {
            event.preventDefault();
            openCharacterRecord(link.dataset.character);
        });

    });

    // 詳細画面を閉じる
    function closeCharacterRecord() {
        characterModal.classList.remove("active");
        characterModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    }

    document.getElementById("modal-close")
        .addEventListener("click", closeCharacterRecord);

    document.getElementById("modal-bottom-close")
        .addEventListener("click", closeCharacterRecord);

    document.querySelector(".character-modal-overlay")
        .addEventListener("click", closeCharacterRecord);

    // Escapeキーでも閉じる
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && characterModal.classList.contains("active")) {
            closeCharacterRecord();
        }
    });

}

// ==============================
// WORLD ARCHIVE
// ==============================

// 資料データ
const worldDocuments = {

    "001": {
        title: "審神者制度",
        status: "一般公開",
        restricted: false,
        content: `
            <p>
                審神者とは、物に宿る心を励起させ、人の姿を与える術を持つ者を指す。
            </p>

            <p>
                時の政府より任を受け、刀剣に宿る付喪神を刀剣男士として顕現させ、
                歴史修正を目論む時間遡行軍に対抗する役割を担う。
            </p>

            <p>
                時間遡行軍の存在が確認された2205年以降、
                数多くの審神者が誕生し、刀剣男士と共に歴史を守るための戦いに身を投じてきた。
            </p>

            <p>
                審神者の世代区分は2205年に任命された者を初代とし、
                以降、任命された年代に応じて二代、三代と数える。
            </p>

            <p>
                また、後進の育成と審神者の安定的な確保を目的として、
                2215年には審神者養成機関が設立された。
                これにより、第四世代から第五世代にかけて、
                養成機関を修了した者が審神者全体の大半を占めるようになった。
            </p>
        `
    },

    "002": {
        title: "刀剣男士",
        status: "一般公開",
        restricted: false,
        content: `
            <p>
                刀剣男士とは、審神者の霊力によって人の身を得た刀剣の付喪神である。
            </p>

            <p>
                歴史上に存在した刀剣を依代とし、
                その刀剣に宿る記憶や性質を基盤として人の姿を取る。
            </p>

            <p>
                刀剣男士の人格形成については、現在も研究が進められているものの、
                未だ解明されていない部分が多い。
            </p>

            <p>
                その性格や気質は依代となった刀剣の性質のみで決定されるものではなく、
                顕現を行った審神者の霊力的性質や人格、
                顕現後に得た経験・体験など、複数の要因が関係していると考えられている。
            </p>

            <p>
                そのため、同一の刀剣を依代とする場合であっても、
                顕現した刀剣男士の人格や気質が必ずしも一致するとは限らない。
            </p>
        `
    },

    "003": {
        title: "霊力と顕現",
        status: "一般公開",
        restricted: false,
        content: `
            <p>
                審神者が有する霊力は、刀剣に宿る付喪神の存在を励起させ、
                人の姿として顕現させるために必要な力である。
            </p>

            <p>
                霊力には個人差があり、その総量や性質、制御能力は審神者によって異なる。
            </p>

            <p>
                顕現には一定以上の霊力を必要とするほか、
                審神者と刀剣との間に生じる霊的な親和性も影響するとされている。
            </p>

            <p>
                なお、霊力の総量が多いことが、
                必ずしも優れた審神者としての適性を示すものではない。
                霊力の安定性や制御能力もまた、審神者として重要な資質の一つである。
            </p>
        `
    },

    "004": {
        title: "本丸の運営",
        status: "一般公開",
        restricted: false,
        content: `
            <p>
                本丸とは、審神者および顕現した刀剣男士が活動するために
                政府より提供される拠点である。
            </p>

            <p>
                本丸には執務・生活・鍛刀・手入れ等に必要な設備が備えられており、
                審神者は所属する刀剣男士の管理および任務の遂行を行う。
            </p>

            <p>
                本丸の運営方針や生活環境については、
                審神者の裁量に委ねられる部分も多く、
                刀剣男士との関係性や本丸の規模によってその形態は異なる。
            </p>

            <p>
                なお、本丸は単なる戦闘拠点ではなく、
                刀剣男士が日常生活を送る場所でもある。
                そのため、政府は戦力の維持のみならず、
                所属する刀剣男士の生活環境についても一定の管理基準を設けている。
            </p>
        `
    },

    "005": {
        title: "審神者学校",
        status: "一般公開",
        restricted: false,
        content: `
            <p>
                審神者学校とは、将来的に審神者として任命される者を対象とした養成機関である。
            </p>

            <p>
                2215年、審神者の人材育成および任務遂行能力の均質化を目的として設立された。
            </p>

            <p>
                在学中は霊力の基礎知識や制御方法、刀剣に関する歴史、
                顕現術式、時間遡行軍への対応、政府機関との連携等、
                審神者として必要な知識と技術を学ぶ。
            </p>

            <p>
                また、実習を通じて刀剣男士との関係構築や
                本丸運営についても学習する。
            </p>

            <p>
                修了後は適性および成績等を踏まえ、
                審神者としての任命が検討される。
            </p>
        `
    },

    "006": {
        title: "神隠し",
        status: "閲覧制限",
        restricted: true,
        password: "2205",
        content: `
            <p>
                神隠しとは、刀剣男士が審神者を神域へと連れ去る現象の通称である。
            </p>

            <p>
                発生要因については未だ不明な点が多いものの、
                刀剣男士が審神者に対して抱く強い独占欲や執着心が
                関係している事例が多く報告されている。
            </p>

            <p>
                神域へ連れ去られた審神者の所在や生存状況については、
                通常の手段による確認が困難であり、
                事例ごとにその経過や結果も異なる。
            </p>

            <p>
                本現象は審神者本人の意思に反して発生する場合もあり、
                政府は重大な管理上の問題として取り扱っている。
            </p>
        `
    },

    "007": {
        title: "真名に関する禁則事項",
        status: "機密資料",
        restricted: true,
        password: "HONMYO",
        content: `
            <h4>第一節　真名の定義</h4>
            <p>
                真名とは、審神者が生来有する固有の名前を指す。
                一般に使用される氏名や審神者名とは異なり、
                個人の存在を特定する霊的な意味合いを持つものとされる。
            </p>

            <h4>第二節　真名の秘匿</h4>
            <p>
                審神者は、自身の真名を第三者に開示してはならない。
                特に刀剣男士に対する真名の開示は、
                重大な危険を伴うものとして厳重に禁じられている。
            </p>

            <h4>第三節　禁則の理由</h4>
            <p>
                真名を把握した刀剣男士は、
                当該審神者に対して神隠しを行うことが可能になるとされている。
                このため、真名の管理は審神者本人の安全を守るうえで重要な事項である。
            </p>

            <h4>第四節　違反時の対応</h4>
            <p>
                真名の漏洩が確認された場合、
                速やかに政府への報告を行い、
                対象となる刀剣男士との接触状況を確認すること。
            </p>

            <p>
                なお、真名を知るに至った経緯や漏洩の程度によっては、
                通常の対応では不十分となる可能性がある。
            </p>
        `
    },

    "008": {
        title: "審神者の引退・失踪",
        status: "閲覧制限",
        restricted: true,
        password: "HIKITSUGI",
        content: `
            <p>
                審神者の引退とは、政府より任命された審神者としての職務を終了し、
                当該任務から離れることを指す。
            </p>

            <p>
                引退に際しては、原則として本丸の管理権限および
                所属刀剣男士の処遇について、
                政府への報告と所定の手続きを必要とする。
            </p>

            <p>
                審神者の引退後における本丸の取り扱いについては、
                後任者への引き継ぎ、所属刀剣男士の移籍、
                あるいは本丸の閉鎖等、状況に応じた対応が取られる。
            </p>

            <p>
                なお、後任者への本丸の引き継ぎや、
                顕現済みの刀剣男士の所属変更については、
                一定の条件下で認められる場合がある。
            </p>

            <p>
                一方、政府への報告なく連絡が途絶えた場合や、
                所在の確認が困難となった場合は、
                失踪事案として別途調査の対象となる。
            </p>
        `
    }

};


// 現在閲覧しようとしている資料
let currentWorldDocument = null;


// 資料を開く
function openWorldDocument(number) {

    const data = worldDocuments[number];

    if (!data) {
        console.error("資料が見つかりません:", number);
        return;
    }

    currentWorldDocument = number;

    const recordList = document.getElementById("world-records");
    const detail = document.getElementById("world-detail");
    const intro = document.querySelector(".world-introduction");
    const ending = document.querySelector(".world-ending");

    if (!recordList || !detail) return;

    recordList.style.display = "none";
    if (intro) intro.style.display = "none";
    if (ending) ending.style.display = "none";

    document.getElementById("world-detail-number").textContent =
        "DOCUMENT " + number;

    document.getElementById("world-detail-title").textContent =
        data.title;

    document.getElementById("world-detail-status").textContent =
        data.status;

    const body = document.getElementById("world-detail-body");
    const passwordArea = document.getElementById("world-password");

    // 一覧を開くたびに表示状態をリセット
    body.innerHTML = "";
    body.style.display = "none";

    passwordArea.style.display = "none";

    const input = document.getElementById("world-password-input");
    const error = document.getElementById("world-password-error");

    input.value = "";
    error.textContent = "";

    if (data.restricted) {

        passwordArea.style.display = "block";

    } else {

        body.innerHTML = data.content;
        body.style.display = "block";

    }

    detail.style.display = "block";

    window.scrollTo({
        top: detail.offsetTop - 30,
        behavior: "smooth"
    });

}


// パスコード認証
function checkWorldPassword() {

    const data = worldDocuments[currentWorldDocument];

    if (!data || !data.restricted) return;

    const input = document.getElementById("world-password-input");
    const error = document.getElementById("world-password-error");

    if (input.value === data.password) {

        document.getElementById("world-password").style.display = "none";

        const body = document.getElementById("world-detail-body");

        body.innerHTML = data.content;
        body.style.display = "block";

    } else {

        error.textContent = "認証に失敗しました。パスコードを確認してください。";
        input.value = "";

    }

}


// 一覧に戻る
function closeWorldDocument() {

    const recordList = document.getElementById("world-records");
    const detail = document.getElementById("world-detail");
    const intro = document.querySelector(".world-introduction");
    const ending = document.querySelector(".world-ending");

    if (!recordList || !detail) return;

    detail.style.display = "none";
    recordList.style.display = "grid";

    if (intro) intro.style.display = "block";
    if (ending) ending.style.display = "block";

    currentWorldDocument = null;

    document.getElementById("world-password-input").value = "";
    document.getElementById("world-password-error").textContent = "";

    window.scrollTo({
        top: document.querySelector(".world-heading").offsetTop - 20,
        behavior: "smooth"
    });

}
