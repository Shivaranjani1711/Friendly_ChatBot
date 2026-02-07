

// // document.getElementById("chat").addEventListener("click",()=>{
// //     window.location.href="chat.html";
// // });

// document.getElementById("log").addEventListener("click",()=>{
//     window.location.href="login.html";
// });

// document.getElementById("sign").addEventListener("click",()=>{
//     window.location.href="signup.html";
// });

// document.getElementById("signupBtn").addEventListener("click", () => {
//     alert("Button clicked");
// });


const signupBtn = document.getElementById("signupBtn");

if (signupBtn) {
  signupBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !age || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const response = await fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, password })
    });

    const data = await response.json();
    alert(data.message);

    if (response.ok) {
      window.location.href = "chat.html";
    }
  });
}




const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const name = document.getElementById("loginName").value;
    const password = document.getElementById("loginPassword").value;

    if (!name || !password) {
      alert("Please fill all fields");
      return;
    }

    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password })
    });

    const data = await response.json();
    alert(data.message);

    if (response.ok) {
      // Redirect after successful login
      window.location.href = "chat.html";
    }
  });
}





const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");

// function addMessage(text, className) {
//     const div = document.createElement("div");
//     div.className = className;
//     div.innerText = text;
//     chatBox.appendChild(div);
//     chatBox.scrollTop = chatBox.scrollHeight;
// }




//change



function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender, "fade-in");
    msg.innerText = text;
    chatBox.appendChild(msg);

    setTimeout(() => {
        msg.classList.add("show");
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 50);
}

function showTyping() {
    const typing = document.createElement("div");
    typing.classList.add("message", "bot");
    typing.id = "typing";
    typing.innerText = "MindMate is typing...";
    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById("typing");
    if (typing) typing.remove();
}



async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, "user");
    chatInput.value = "";

    showTyping();

    try {
        const response = await fetch("http://127.0.0.1:5001/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        removeTyping();
        addMessage(data.reply, "bot");

    } catch (error) {
        removeTyping();
        addMessage("Server error 😢", "bot");
    }
}


sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});










