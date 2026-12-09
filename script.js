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
    chat.lastChild.innerText = 'J.A.R.V.I.S: ' + data.reply;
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
