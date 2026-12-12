
document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("archive-search-input");
    const category = document.getElementById("archive-search-category");
    const searchButton = document.getElementById("archive-search-button");
    const results = document.getElementById("archive-search-results");
    const count = document.getElementById("archive-search-count");

    if (!input || !category || !searchButton || !results || !count) {
        return;
    }

    // 現在登録されている資料を取得
    const documents = Array.from(
        document.querySelectorAll("[data-document]")
    ).map(function (button) {

        const information = button.querySelector(".document-information");
        const classElement = button.closest(".personal-document-class");

        return {
            button: button,
            id: button.dataset.document,
            number: button.querySelector(".document-number")?.textContent || "",
            title: information?.querySelector("h4")?.textContent || "",
            description: information?.querySelector("p")?.textContent || "",
            metadata: information?.querySelector("small")?.textContent || "",
            status: button.querySelector(".document-status")?.textContent || "",
            category: classElement?.id || ""
        };

    });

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
                doc.status
            ].join(" ").toLowerCase();

            const matchesKeyword =
                keyword === "" || searchableText.includes(keyword);

            const matchesCategory =
                selectedCategory === "all" ||
                doc.category === selectedCategory;

            return matchesKeyword && matchesCategory;

        });

        count.textContent = matched.length + " 件の資料が見つかりました。";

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

            // 既存の資料ポップアップを利用
            item.addEventListener("click", function () {
                doc.button.click();
            });

            results.appendChild(item);

        });

    }

    searchButton.addEventListener("click", searchDocuments);

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchDocuments();
        }
    });

    category.addEventListener("change", searchDocuments);

});
