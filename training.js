
// ===== 新米審神者研修 =====

// 研修問題
const trainingChapters = [
    {
        title: "刀剣乱舞の世界",
        questions: [
            {
                question: "過去への改変が確認されたのは、西暦何年でしょう？",
                options: ["2200年", "2205年", "2210年", "2215年"],
                answer: 1,
                explanation: "過去への改変が確認されたのは、西暦2205年です。",
                comment: "まずは基本からですね。歴史を守ることが、私たちの任務の始まりです。"
            },
            {
                question: "審神者に就任した者をサポートする、狐の名前は何でしょう？",
                options: ["きつね丸", "しろすけ", "こんのすけ", "おこん"],
                answer: 2,
                explanation: "審神者をサポートする狐の名前は、こんのすけです。",
                comment: "こんのすけには、これから何度もお世話になるでしょう。覚えておいてくださいね。"
            },
            {
                question: "審神者の役割として、最も適切なものはどれでしょう？",
                options: [
                    "刀剣を製造し、刀剣男士を鍛える者",
                    "物に眠る想いを呼び起こし、刀剣男士を顕現させる者",
                    "歴史上の人物を管理し、歴史を記録する者",
                    "時間遡行軍を率いて歴史を改変する者"
                ],
                answer: 1,
                explanation: "審神者は物に眠る想いを呼び起こし、刀剣男士を顕現させる力を持つ者です。",
                comment: "審神者の力は、ただ命令を下すためのものではありません。その意味を忘れないように。"
            },
            {
                question: "刀剣男士について、正しい説明はどれでしょう？",
                options: [
                    "歴史上の人物が刀を持って転生した存在",
                    "審神者が作り出した人工生命体",
                    "刀剣に宿る付喪神が人の姿を得た存在",
                    "時間遡行軍から寝返った存在"
                ],
                answer: 2,
                explanation: "刀剣男士は、刀剣に宿る付喪神が人の姿を得た存在です。",
                comment: "彼らは道具ではありません。共に戦い、共に暮らす仲間として接してください。"
            },
            {
                question: "歴史修正主義者の目的は何と考えられているでしょう？",
                options: [
                    "刀剣男士を顕現させること",
                    "歴史を改変すること",
                    "審神者養成機関を設立すること",
                    "本丸を増やすこと"
                ],
                answer: 1,
                explanation: "歴史修正主義者は、歴史を改変することを目的としていると考えられています。",
                comment: "敵の目的を理解することも、任務を遂行するうえでは重要ですよ。"
            }
        ]
    },
    {
        title: "審神者の世界",
        questions: [
            {
                question: "審神者養成機関が設立されたのは、西暦何年でしょう？",
                options: ["2205年", "2210年", "2215年", "2220年"],
                answer: 2,
                explanation: "審神者養成機関が設立されたのは、西暦2215年です。",
                comment: "制度にも歴史があります。年号だけでなく、その背景にも目を向けてみてください。"
            },
            {
                question: "審神者就任時に政府から配布される刀を「始まりの〇〇〇」と呼びます。〇に入る言葉は何でしょう？",
                options: ["一振り", "三振り", "五振り", "十振り"],
                answer: 2,
                explanation: "政府から配布される刀は「始まりの五振り」と呼ばれます。",
                comment: "最初に迎える刀たちです。誰と歩み始めるかは、審神者にとって大切なことですね。"
            },
            {
                question: "本丸とは、どのような場所でしょう？",
                options: [
                    "審神者が政府の任務を受けるためだけの施設",
                    "刀剣男士を保管するための施設",
                    "刀剣男士と生活し、任務を遂行する拠点",
                    "審神者養成機関に所属する学生の寮"
                ],
                answer: 2,
                explanation: "本丸は、刀剣男士と生活しながら任務を遂行する拠点です。",
                comment: "本丸は単なる任務の拠点ではありません。そこに暮らす者たちの居場所でもあるのです。"
            }
        ]
    },
    {
        title: "花綴りの審神者史",
        questions: [
            {
                question: "波斯の本丸を受け継いだ審神者は誰でしょう？",
                options: ["四葩", "珊瑚", "姫紫", "沙華"],
                answer: 1,
                explanation: "波斯の本丸を受け継いだのは、珊瑚です。",
                comment: "記録を読み解くには、人物同士のつながりを知ることも大切ですよ。"
            },
            {
                question: "花綴りに収蔵されている「真名に関する禁則事項」第2章として、正しいものはどれでしょう？",
                options: [
                    "審神者は、許可なしに真名を第三者に開示してはならない。",
                    "審神者は、政府に対して自身の真名を開示してはならない。",
                    "審神者は、自身の審神者同志において自身の真名を開示してはならない。",
                    "審神者は、任務中に限り自身の真名を公開してよい。"
                ],
                answer: 0,
                explanation: "第2節には「審神者は、自身の真名を第三者に開示してはならない。」と記されています。",
                comment: "真名は、その者の根幹に関わるものです。扱いには十分注意してください。"
            },
            {
                question: "審神者の引退・引き継ぎにおける本丸の取り扱いとして、正しいものはどれでしょう？",
                options: [
                    "審神者の引退と同時に、すべての本丸は閉鎖される。",
                    "本丸は必ず血縁者に引き継がなければならない。",
                    "所属刀剣男士はすべて政府に返還される。",
                    "後任者への引き継ぎ、所属刀剣男士の移籍、あるいは本丸の閉鎖等、状況に応じた対応が取られる。"
                ],
                answer: 3,
                explanation: "本丸の状況に応じて、後任者への引き継ぎや刀剣男士の移籍、閉鎖などの対応が取られます。",
                comment: "審神者の任を終えた後にも、そこにいた者たちの時間は続いていきます。覚えておいてください。"
            }
        ]
    }
];


// ===== 研修の進行管理 =====

let currentChapter = 0;
let currentQuestion = 0;
let totalScore = 0;
let chapterScore = 0;

const trainingMain = document.querySelector(".training-page");
const startButton = document.getElementById("training-start");


// ===== 研修開始 =====

if (startButton) {
    startButton.addEventListener("click", () => {
        currentChapter = 0;
        currentQuestion = 0;
        totalScore = 0;
        chapterScore = 0;

        showQuestion();
    });
}


// ===== 問題表示 =====

function showQuestion() {
    const chapter = trainingChapters[currentChapter];
    const question = chapter.questions[currentQuestion];

    const questionNumber = currentQuestion + 1;
    const chapterTotal = chapter.questions.length;

    trainingMain.innerHTML = `
        <section class="training-quiz">

            <p class="hero-label">GOVERNMENT TRAINING PROGRAM</p>

            <p class="training-progress">
                CHAPTER 0${currentChapter + 1}
                <span>${chapter.title}</span>
            </p>

            <div class="training-progress-bar">
                <div style="width: ${
                    (questionNumber / chapterTotal) * 100
                }%;"></div>
            </div>

            <p class="training-question-count">
                QUESTION ${questionNumber} / ${chapterTotal}
            </p>

            <h2 class="training-question">
                ${question.question}
            </h2>

            <div class="training-options">
                ${question.options.map((option, index) => `
                    <button class="training-option" data-index="${index}">
                        <span>${["A", "B", "C", "D"][index]}</span>
                        ${option}
                    </button>
                `).join("")}
            </div>

            <div id="training-feedback"></div>

        </section>
    `;

    document.querySelectorAll(".training-option").forEach(button => {
        button.addEventListener("click", () => {
            checkAnswer(Number(button.dataset.index));
        });
    });
}


// ===== 正誤判定 =====

function checkAnswer(selectedIndex) {
    const chapter = trainingChapters[currentChapter];
    const question = chapter.questions[currentQuestion];

    const isCorrect = selectedIndex === question.answer;

    if (isCorrect) {
        totalScore++;
        chapterScore++;
    }

    document.querySelectorAll(".training-option").forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        } else if (index === selectedIndex && !isCorrect) {
            button.classList.add("incorrect");
        }
    });

    const feedback = document.getElementById("training-feedback");

    feedback.innerHTML = `
        <div class="training-result">
            <h3>${isCorrect ? "正解です。" : "残念。不正解です。"}</h3>

            <p class="training-explanation">
                ${question.explanation}
            </p>

            <div class="training-souza-comment">
                <p>宗三左文字</p>
                <p>${question.comment}</p>
            </div>

            <button id="training-next" class="training-button">
                次へ進む
            </button>
        </div>
    `;

    document.getElementById("training-next").addEventListener("click", nextStep);
}


// ===== 次の問題・章へ =====

function nextStep() {
    const chapter = trainingChapters[currentChapter];

    currentQuestion++;

    if (currentQuestion < chapter.questions.length) {
        showQuestion();
        return;
    }

    showChapterResult();
}


// ===== 章ごとの結果 =====

function showChapterResult() {
    const chapter = trainingChapters[currentChapter];
    const chapterTotal = chapter.questions.length;

    trainingMain.innerHTML = `
        <section class="training-summary">

            <p class="hero-label">CHAPTER COMPLETE</p>

            <h2>${chapter.title}</h2>

            <p class="training-score">
                ${chapterScore}
                <span>/ ${chapterTotal} 問正解</span>
            </p>

            <div class="training-souza-comment">
                <p>宗三左文字</p>
                <p>
                    ${chapterScore === chapterTotal
                        ? "全問正解とは、なかなかですね。"
                        : chapterScore >= Math.ceil(chapterTotal / 2)
                            ? "まずまずの結果ですね。復習も忘れずに。"
                            : "少々心配な結果ですが……学ぶ機会はまだあります。"
                    }
                </p>
            </div>

            <button id="training-chapter-next" class="training-button">
                ${currentChapter === trainingChapters.length - 1
                    ? "最終結果を見る"
                    : "次の章へ進む"
                }
            </button>

        </section>
    `;

    document.getElementById("training-chapter-next")
        .addEventListener("click", () => {
            currentChapter++;
            currentQuestion = 0;
            chapterScore = 0;

            if (currentChapter < trainingChapters.length) {
                showQuestion();
            } else {
                showFinalResult();
            }
        });
}


// ===== 最終結果 =====

function showFinalResult() {
    const totalQuestions = trainingChapters.reduce(
        (sum, chapter) => sum + chapter.questions.length,
        0
    );

    let evaluation = "";

    if (totalScore === totalQuestions) {
        evaluation = "見事な成績です。これなら安心して任務を任せられそうですね。";
    } else if (totalScore >= 8) {
        evaluation = "よく学べていますね。これからの成長にも期待していますよ。";
    } else if (totalScore >= 5) {
        evaluation = "ひとまず研修は終了です。分からなかったところは、記録を読み返しておきなさい。";
    } else {
        evaluation = "……まだまだ勉強が必要なようですね。焦る必要はありません。少しずつ覚えていきましょう。";
    }

    trainingMain.innerHTML = `
        <section class="training-summary">

            <p class="hero-label">TRAINING COMPLETE</p>

            <h2>研修終了</h2>

            <p class="training-score">
                ${totalScore}
                <span>/ ${totalQuestions} 問正解</span>
            </p>

            <div class="training-souza-comment">
                <p>宗三左文字</p>
                <p>${evaluation}</p>
                <p>
                    まだ知らないことも多いでしょうが、
                    焦る必要はありません。
                    記録を読み、知ろうとすること。
                    それもまた、審神者として大切なことですから。
                </p>
            </div>

            <button id="training-restart" class="training-button">
                もう一度研修を受ける
            </button>

            <a href="special.html" class="training-back">
                特別収蔵室へ戻る
            </a>

        </section>
    `;

    document.getElementById("training-restart")
        .addEventListener("click", () => {
            currentChapter = 0;
            currentQuestion = 0;
            totalScore = 0;
            chapterScore = 0;

            showQuestion();
        });
}
