
const micButton = document.getElementById("micButton");
const statusText = document.getElementById("status");
const chat = document.getElementById("chat");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition;
let listening = false;

function addMessage(message, type) {
  const p = document.createElement("p");
  p.className = type;
  p.textContent = message;
  p.style.marginBottom = "12px";
  chat.appendChild(p);
}

function speak(message) {
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = "hi-IN";
  utterance.rate = 0.95;
  utterance.pitch = 1.1;

  const voices = speechSynthesis.getVoices();

  const hindiVoice = voices.find(v =>
    v.lang.toLowerCase().startsWith("hi") &&
    /female|woman|google/i.test(v.name)
  );

  if (hindiVoice) {
    utterance.voice = hindiVoice;
  }

  speechSynthesis.speak(utterance);
}

function reply(text) {
  const message = text.toLowerCase();
  let answer = "";

  if (message.includes("hello") ||
      message.includes("नमस्ते") ||
      message.includes("हेलो")) {
    answer = "नमस्ते! मैं आन्या हूँ। बताइए, मैं आपकी क्या मदद कर सकती हूँ?";
  }
  else if (message.includes("तुम्हारा नाम") ||
           message.includes("your name")) {
    answer = "मेरा नाम आन्या है। मैं आपकी पर्सनल AI असिस्टेंट हूँ।";
  }
  else if (message.includes("समय") ||
           message.includes("time")) {
    answer = "अभी समय है " +
      new Date().toLocaleTimeString("hi-IN");
  }
  else if (message.includes("तारीख") ||
           message.includes("date")) {
    answer = "आज की तारीख है " +
      new Date().toLocaleDateString("hi-IN");
  }
  else if (message.includes("youtube")) {
    answer = "YouTube खोल रही हूँ।";
    window.open("https://www.youtube.com/", "_blank");
  }
  else if (message.includes("धन्यवाद") ||
           message.includes("thank you")) {
    answer = "आपका स्वागत है!";
  }
  else {
    answer = "मैंने आपकी बात सुन ली है। अभी मेरा AI Brain तैयार नहीं है। इसे अगले स्टेप में जोड़ेंगे।";
  }

  addMessage("AANYA: " + answer, "bot");
  speak(answer);
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "hi-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    listening = true;
    statusText.textContent = "Listening... बोलिए";
    micButton.textContent = "🔴";
  };

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;

    addMessage("You: " + text, "user");
    reply(text);
  };

  recognition.onerror = (event) => {
    statusText.textContent = "Mic error: " + event.error;
  };

  recognition.onend = () => {
    listening = false;
    micButton.textContent = "🎙";
    statusText.textContent = "Tap the button and talk to me";
  };

  micButton.addEventListener("click", () => {
    if (listening) {
      recognition.stop();
    } else {
      speechSynthesis.cancel();
      recognition.start();
    }
  });

} else {
  statusText.textContent =
    "Voice recognition is not supported in this browser.";
  micButton.disabled = true;
    }
