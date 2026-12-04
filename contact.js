
const GAS_URL = "https://script.google.com/macros/s/AKfycbyJwK6AlRWs2pnfyMRpGAM4HynAqn8j57xZ_LxtLo5ZCzer8zaJIjbMzfEutWCowmh_/exec";

const contactStart = document.getElementById("contact-start");
const contactInput = document.getElementById("contact-input");
const contactSend = document.getElementById("contact-send");
const contactMessages = document.getElementById("contact-messages");
const contactStatus = document.querySelector(".contact-status-label");

let isConnected = false;
let isWaiting = false;

// Geminiとの会話ID
let previousInteractionId = "";

function addMessage(sender, message) {
    const messageBox = document.createElement("div");
    messageBox.classList.add("chat-message");

    const senderName = document.createElement("p");
    senderName.classList.add("chat-sender");
    senderName.textContent = sender;

    const messageText = document.createElement("p");
    messageText.classList.add("chat-text");
    messageText.textContent = message;

    messageBox.appendChild(senderName);
    messageBox.appendChild(messageText);

    contactMessages.appendChild(messageBox);
    contactMessages.scrollTop = contactMessages.scrollHeight;
}

// 交信開始
contactStart.addEventListener("click", () => {
    if (isConnected) return;

    isConnected = true;
    previousInteractionId = "";

    contactStatus.textContent = "交信中";
    contactStart.disabled = true;
    contactStart.textContent = "交信中";
    contactMessages.innerHTML = "";

    addMessage(
        "沙華",
        "えっと……これを見てくださっている、ということは審神者史を読んでくださったのですか。ありがとうございますっ"
    );

    contactInput.disabled = false;
    contactSend.disabled = false;
    contactInput.focus();
});

// GASからの返答を受け取る
window.addEventListener("message", (event) => {
    const data = event.data;

    if (!data || data.type !== "hanatsuzuri-reply") return;

    if (data.interactionId) {
        previousInteractionId = data.interactionId;
    }

    addMessage("沙華", data.reply);

    isWaiting = false;
    contactSend.disabled = false;
    contactInput.disabled = false;
    contactInput.focus();
});

// メッセージ送信
function sendMessage() {
    const message = contactInput.value.trim();

    if (!message || !isConnected || isWaiting) return;

    addMessage("来館者", message);
    contactInput.value = "";

    isWaiting = true;
    contactSend.disabled = true;
    contactInput.disabled = true;

    const form = document.createElement("form");
    form.method = "POST";
    form.action = GAS_URL;
    form.target = "gas-response";
    form.style.display = "none";

    const messageInput = document.createElement("input");
    messageInput.type = "hidden";
    messageInput.name = "message";
    messageInput.value = message;

    const idInput = document.createElement("input");
    idInput.type = "hidden";
    idInput.name = "previousInteractionId";
    idInput.value = previousInteractionId;

    form.appendChild(messageInput);
    form.appendChild(idInput);

    document.body.appendChild(form);
    form.submit();
    form.remove();
}

contactSend.addEventListener("click", sendMessage);

contactInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});
