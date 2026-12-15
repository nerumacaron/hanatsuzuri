
document.addEventListener("DOMContentLoaded", function () {

    // ===== HTML要素の取得 =====

    const input = document.getElementById("world-search-input");
    const category = document.getElementById("world-search-category");
    const searchButton = document.getElementById("world-search-button");
    const results = document.getElementById("world-search-results");
    const count = document.getElementById("world-search-count");

    const toggle = document.getElementById("world-search-toggle");
    const panel = document.getElementById("world-search-panel");
    const closeButton = document.getElementById("world-search-close");


    // 必要な要素が存在しない場合は処理を終了

    if (
        !input ||
        !category ||
        !searchButton ||
        !results ||
        !count ||
        !toggle ||
        !panel ||
        !closeButton
    ) {
        return;
    }


    // ===== 登録資料を取得 =====

    const documents = Array.from(
        document.querySelectorAll("#world-records [data-document]")
    ).map(function (button) {

        const information = button.querySelector(".document-information");
        const classElement = button.closest(".world-document-class");

        const number = button.querySelector(".document-number")?.textContent || "";
        const id = button.dataset.document;

        const content = worldDocuments[id]?.content || "";

        // HTMLタグを除去して本文も検索対象にする
        const plainContent = content.replace(/<[^>]*>/g, " ");

        return {
            button: button,
            id: id,
            number: number,
            title: information?.querySelector("h4")?.textContent || "",
            description: information?.querySelector("p")?.textContent || "",
            metadata: information?.querySelector("small")?.textContent || "",
            status: button.querySelector(".document-status")?.textContent || "",
            category: classElement?.id || "",
            content: plainContent
        };

    });


    // ===== 資料検索 =====

    function searchDocuments() {

        const keyword = input.value.trim().toLowerCase();
        const selectedCategory = category.value;

        results.replaceChildren();

        const matched = documents.filter(function (doc) {

            const searchableText = [
                doc.id,
                doc.number,
                doc.title,
                doc.description,
                doc.metadata,
                doc.status,
                doc.content
            ].join(" ").toLowerCase();

            const matchesKeyword =
                keyword === "" || searchableText.includes(keyword);

            const matchesCategory =
                selectedCategory === "all" ||
                doc.category === selectedCategory;

            return matchesKeyword && matchesCategory;

        });


        count.textContent =
            matched.length + " 件の資料が見つかりました。";


        if (matched.length === 0) {

            const empty = document.createElement("p");

            empty.className = "archive-search-empty";
            empty.textContent = "該当する資料は見つかりませんでした。";

            results.appendChild(empty);

            return;

        }


        matched.forEach(function (doc) {

            const item = document.createElement("button");

            item.type = "button";
            item.className = "archive-search-item";


            const number = document.createElement("span");

            number.className = "archive-search-number";
            number.textContent = doc.number;


            const title = document.createElement("strong");

            title.textContent = doc.title;


            const description = document.createElement("span");

            description.textContent = doc.description;


            const metadata = document.createElement("small");

            metadata.textContent = doc.metadata;


            const status = document.createElement("span");

            status.className = "archive-search-status";
            status.textContent = doc.status;


            item.append(
                number,
                title,
                description,
                metadata,
                status
            );


            // 元の資料ボタンをクリック
            item.addEventListener("click", function () {

                doc.button.click();

            });


            results.appendChild(item);

        });

    }


    // ===== 検索機能のイベント =====

    searchButton.addEventListener("click", searchDocuments);


    // Enterキー
    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchDocuments();
        }

    });


    // 分類変更
    category.addEventListener("change", searchDocuments);


    // ===== 検索パネルの開閉 =====

    function openSearch() {

        panel.hidden = false;

        toggle.setAttribute("aria-expanded", "true");

        input.focus();

    }


    function closeSearch() {

        panel.hidden = true;

        toggle.setAttribute("aria-expanded", "false");

    }


    // 検索ボタン
    toggle.addEventListener("click", function () {

        if (panel.hidden) {
            openSearch();
        } else {
            closeSearch();
        }

    });


    // 閉じるボタン
    closeButton.addEventListener("click", closeSearch);


    // パネル外をクリックしたら閉じる
    document.addEventListener("click", function (event) {

        if (
            !panel.hidden &&
            !panel.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            closeSearch();
        }

    });


    // Escapeキーで閉じる
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !panel.hidden) {
            closeSearch();
        }

    });


    // ===== 初期状態 =====

    count.textContent = "キーワードまたは分類を指定して検索できます。";

});
