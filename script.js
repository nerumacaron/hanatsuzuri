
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
            あなたがたどり着いたのは、こちらの記録みたいだね。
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

}// ==============================
// CHARACTER DETAIL
// ==============================

const characterRecords = {

    utsugi: {
        number: "RECORD No.001",
        name: "空木",
        reading: "UTSUGI",
        generation: "第8代審神者",

        chronology: [
            "2220年　審神者養成学校 入学（5期生）",
            "2224年　第8代審神者として従事",
            "2234年　時間遡行軍襲撃により殉職"
        ],

        profile: "研究者・曙による実験の一環で援助を受けながら、妹の姫紫と共に審神者業に従事した。",

        appearance: "顔を布で覆うことが多かったようだ。",

        relationships: "実妹である姫紫と共に審神者業に従事していた。",

        notes: "彼の審神者名である「空木」は、アジサイ科ウツギ属の落葉低木のことだと思われる。"
    },

    yohira: {
        number: "RECORD No.002",
        name: "四葩",
        reading: "YOHIRA",
        generation: "第8代審神者",

        chronology: [
            "2220年　審神者養成学校 入学（5期生）",
            "2224年　第8代審神者として従事"
        ],

        profile: "かつて友を時間遡行軍の襲撃に巻き込まれ失ってから、その喪失を糧に審神者の道を志す。人望に恵まれ、当人の性格も相まって多くの審神者の師範として名を馳せた。",

        appearance: "記録なし",

        relationships: "多くの審神者の師範として、後輩たちの成長を見守った。",

        notes: "四葩とは紫陽花の別名である。"
    },

    hashi: {
        number: "RECORD No.003",
        name: "波斯",
        reading: "HASHI",
        generation: "第8代審神者",

        chronology: [
            "2220年　審神者養成学校 入学（5期生）",
            "2224年　第8代審神者として従事",
            "2239年　時間遡行軍との戦闘中に殉職"
        ],

        profile: "詳細資料未収録",

        appearance: "記録なし",

        relationships: "記録なし",

        notes: "その他の資料は現在整理中。"
    },

    himemurasaki: {
        number: "RECORD No.004",
        name: "姫紫",
        reading: "HIMEMURASAKI",
        generation: "第18代審神者",

        chronology: [
            "2230年　審神者養成学校 入学（15期生）",
            "2233年　第18代審神者として従事"
        ],

        profile: "空木の実妹であり、18代目の中でも群を抜く才覚を持つ審神者。こだわりが強く、特に兄のことになると我を忘れてしまうことが多い性格だったようだ。",

        appearance: "記録なし",

        relationships: "実兄である空木と同じく、審神者業に従事していた。",

        notes: "審神者名である姫紫は、勿忘草の別名である。"
    },

    akebono: {
        number: "RECORD No.005",
        name: "曙",
        reading: "AKEBONO",
        generation: "政府所属研究員",

        chronology: [],

        profile: "審神者や刀剣男士に関連する研究を行い、審神者や政府の技術の進歩に貢献した。",

        appearance: "記録なし",

        relationships: "空木の審神者業に関する実験・援助に関与していた。",

        notes: "審神者養成学校の卒業生ではない。"
    },

    seima: {
        number: "RECORD No.006",
        name: "青瑪",
        reading: "SEIMA",
        generation: "第18代審神者",

        chronology: [
            "2229年　審神者養成学校 入学（15期生）",
            "2232年　第18代審神者として従事"
        ],

        profile: "在学時から生徒会長として慕われ、審神者になってからも穏やかに本丸を運営していた。",

        appearance: "記録なし",

        relationships: "記録なし",

        notes: "その他の資料は現在整理中。"
    },

    matsuyuki: {
        number: "RECORD No.007",
        name: "待雪",
        reading: "MATSUYUKI",
        generation: "第17代審神者（推定）",

        chronology: [
            "2229年　審神者養成学校 入学（15期生・暫定）"
        ],

        profile: "彼女に関する記述は少なく、公的な資料は政府には存在しない。",

        appearance: "記録なし",

        relationships: "記録なし",

        notes: "入学年度・期については暫定情報である。"
    },

    sage: {
        number: "RECORD No.008",
        name: "沙華",
        reading: "SAGE",
        generation: "第18代審神者",

        chronology: [
            "2230年　審神者養成学校 入学（15期生）",
            "2233年　第18代審神者として従事"
        ],

        profile: "本丸での体験記や他審神者の記録など、審神者に関する歴史書を多く遺した。",

        appearance: "記録なし",

        relationships: "記録なし",

        notes: "彼女が遺した記録は、審神者の歴史を知るうえで重要な資料となっている。"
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
                <p>${data.generation}</p>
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
