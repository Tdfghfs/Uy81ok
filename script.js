const API_KEY = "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";

const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

sendBtn.onclick = async () => {
    const text = input.value.trim();
    if (!text) return;

    addMessage("أنت", text, "user");
    input.value = "";

    const reply = await askGroq(text);
    addMessage("ايـزن", reply, "ai");
};

function addMessage(sender, msg, cls) {
    const div = document.createElement("div");
    div.className = "msg " + cls;
    div.innerHTML = `<b>${sender}:</b><br>${msg}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function askGroq(message) {
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "mixtral-8x7b-32768",
                messages: [
                    { role: "system", content: "أنت ايـزن – ذكاء صناعي عصري دقيق وسريع." },
                    { role: "user", content: message }
                ]
            })
        });

        const data = await response.json();
        return data.choices[0].message.content;

    } catch (e) {
        return "⚠️ خطأ في الاتصال بالذكاء الصناعي.";
    }
}