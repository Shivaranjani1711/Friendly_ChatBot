// const chatBox = document.getElementById("chatBox");
// const chatInput = document.getElementById("chatInput");
// const sendBtn = document.getElementById("sendBtn");

// // function addMessage(text, className) {
// //     const div = document.createElement("div");
// //     div.className = className;
// //     div.innerText = text;
// //     chatBox.appendChild(div);
// //     chatBox.scrollTop = chatBox.scrollHeight;
// // }


// function addMessage(text, sender) {
//     const msg = document.createElement("div");
//     msg.classList.add("message", sender, "fade-in");
//     msg.innerText = text;
//     chatBox.appendChild(msg);

//     setTimeout(() => {
//         msg.classList.add("show");
//         chatBox.scrollTop = chatBox.scrollHeight;
//     }, 50);
// }

// function showTyping() {
//     const typing = document.createElement("div");
//     typing.classList.add("message", "bot");
//     typing.id = "typing";
//     typing.innerText = "MindMate is typing...";
//     chatBox.appendChild(typing);
//     chatBox.scrollTop = chatBox.scrollHeight;
// }

// function removeTyping() {
//     const typing = document.getElementById("typing");
//     if (typing) typing.remove();
// }



// async function sendMessage() {
//     const message = chatInput.value.trim();
//     if (!message) return;

//     addMessage(message, "user");
//     chatInput.value = "";

//     showTyping();

//     try {
//         const response = await fetch("http://127.0.0.1:5001/predict", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ message })
//         });

//         const data = await response.json();

//         removeTyping();
//         addMessage(data.reply, "bot");

//     } catch (error) {
//         removeTyping();
//         addMessage("Server error 😢", "bot");
//     }
// }


// sendBtn.addEventListener("click", sendMessage);

// chatInput.addEventListener("keydown", (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//         e.preventDefault();
//         sendMessage();
//     }
// });










