let username = "";

function enterChat() {
  const nameInput = document.getElementById("username").value.trim();
  if (!nameInput) return alert("নাম লিখুন!");
  username = nameInput;

  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("chatScreen").classList.remove("hidden");

  loadMessages();
}

function sendMessage() {
  const input = document.getElementById("messageInput");
  const text = input.value.trim();
  if (!text) return;

  push(ref(db, "messages"), {
    user: username,
    text,
    time: Date.now(),
  });

  input.value = "";
}

function loadMessages() {
  const chatArea = document.getElementById("chatArea");
  onValue(ref(db, "messages"), (snapshot) => {
    const data = snapshot.val();
    chatArea.innerHTML = "";
    for (let id in data) {
      const msg = data[id];
      const div = document.createElement("div");
      div.classList.add("message");
      div.classList.add(msg.user === username ? "sent" : "received");
      div.textContent = `${msg.user}: ${msg.text}`;
      chatArea.appendChild(div);
    }
    chatArea.scrollTop = chatArea.scrollHeight;
  });
}
