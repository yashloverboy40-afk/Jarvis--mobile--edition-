const chat = document.getElementById('chat');
const input = document.getElementById('msg');
const SERVER = 'https://jarvis-server-6nck.onrender.com/api/chat';

document.getElementById('send').onclick = async () => {
  const t = input.value.trim();
  if (!t) return;
  add('YOU: ' + t, 'user');
  input.value = '';
  add('J.A.R.V.I.S: Processing...', 'ai');
  try {
    const res = await fetch(SERVER, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: t })
    });
    const data = await res.json();
    chat.lastChild.innerText = 'J.A.R.V.I.S: ' + data.reply; speak(data.reply);
  } catch (e) {
    chat.lastChild.innerText = 'J.A.R.V.I.S: Connection failed, Boss.';
  }
};

function add(text, who) {
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.innerText = text;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
}
function speak(t) {
  const lang = /[\u0C00-\u0C7F]/.test(t) ? 'te-IN' : 'en-US';
  const u = new SpeechSynthesisUtterance(t);
  u.lang = lang;
  const v = speechSynthesis.getVoices().find(v => v.lang.startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  u.rate = 1.05;
  u.pitch = 0.0.9;
  speechSynthesis.speak(u);
}

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const rec = new SR();
rec.lang = 'te-IN';
const micBtn = document.getElementById('mic-btn');
rec.onresult = (e) => {
  input.value = e.results[0][0].transcript;
  document.getElementById('send').click();
};
micBtn.onclick = () => { speechSynthesis.cancel(); rec.start(); micBtn.innerText = 'LISTENING...'; };

rec.onspeechstart = () => speechSynthesis.cancel();
rec.onend = () => { micBtn.innerText = '🎙️'; };
const langBtn = document.getElementById('lang-btn');
langBtn.onclick = () => {
  const isTe = rec.lang === 'te-IN';
  rec.lang = isTe ? 'en-US' : 'te-IN';
  langBtn.innerText = isTe ? 'EN' : 'TE';
};
