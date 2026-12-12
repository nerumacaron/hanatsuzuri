
document.addEventListener("DOMContentLoaded", () => {

    const openButtons = document.querySelectorAll("[data-open]");
    const modals = document.querySelectorAll(".mag-modal");
    let lastFocusedElement = null;

    // モーダルを開く
    openButtons.forEach(button => {
        button.addEventListener("click", () => {

            const modalId = button.dataset.open;
            const modal = document.getElementById(modalId);

            if (!modal) return;

            lastFocusedElement = button;

            modal.classList.add("is-open");
            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add("modal-open");

            const closeButton = modal.querySelector(".modal-close");

            if (closeButton) {
                closeButton.focus();
            }
        });
    });

    // モーダルを閉じる
    function closeModal(modal) {

        if (!modal) return;

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        const anotherOpenModal = document.querySelector(".mag-modal.is-open");

        if (!anotherOpenModal) {
            document.body.classList.remove("modal-open");
        }

        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }

    // 閉じるボタン・背景クリック
    modals.forEach(modal => {

        modal.querySelectorAll("[data-close]").forEach(element => {
            element.addEventListener("click", () => {
                closeModal(modal);
            });
        });

    });

    // Escapeキーで閉じる
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            const openModal = document.querySelector(".mag-modal.is-open");

            if (openModal) {
                closeModal(openModal);
            }
        }

    });

});
