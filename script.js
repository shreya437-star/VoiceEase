const startBtn = document.getElementById("startBtn");
const output = document.getElementById("output");
const statusText = document.getElementById("status");

let recognition;

if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-IN";

  recognition.onstart = () => {
    statusText.textContent = "Listening... Speak now 🎤";
    startBtn.disabled = true;
  };

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      transcript += event.results[i][0].transcript;
    }
    output.value = transcript;
  };

  recognition.onerror = (event) => {
    statusText.textContent = "Error: " + event.error;
    startBtn.disabled = false;
  };

  recognition.onend = () => {
    statusText.textContent = "Stopped listening. Click to start again.";
    startBtn.disabled = false;
  };

  startBtn.addEventListener("click", () => {
    recognition.start();
  });
} else {
  statusText.textContent = "Your browser doesn't support voice recognition 😭";
}