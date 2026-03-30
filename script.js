const btn = document.getElementById("surpriseBtn");
const content = document.getElementById("content");
const message = document.getElementById("message");

const text = "New phone yayyyy 🎉💖 Congratulations love 💕";
let index = 0;

btn.onclick = () => {
  btn.style.display = "none";
  content.style.display = "block";

  startTyping();
  startConfetti();
};

// Typing effect
function startTyping() {
  if (index < text.length) {
    message.innerHTML += text.charAt(index);
    index++;
    setTimeout(startTyping, 50);
  }
}

// Confetti effect
function startConfetti() {
  for (let i = 0; i < 120; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.backgroundColor =
      ["#ff4d4d", "#4dff88", "#ffd24d", "#4dd2ff", "#ff66ff"][
        Math.floor(Math.random() * 5)
      ];

    confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}