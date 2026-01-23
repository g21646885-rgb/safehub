function toggleTheme() {
    const b = document.body;
    b.setAttribute('data-theme', b.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
}

function upload() {
    const f = document.getElementById('fileInp').files[0];
    if (!f) return;
    const btn = document.getElementById('upBtn'), bar = document.getElementById('progBar'), cont = document.getElementById('progCont');
    btn.disabled = true; cont.style.display = 'block';

    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = e => { if (e.lengthComputable) bar.style.width = (e.loaded/e.total*100)+'%'; };
    xhr.onload = () => { btn.disabled = false; cont.style.display = 'none'; bar.style.width = '0%'; loadFiles(); document.getElementById('fileInp').value=''; };
    xhr.open('POST', '/api/upload');
    xhr.setRequestHeader('x-name', encodeURIComponent(f.name));
    xhr.send(f);
}

async function loadFiles() {
    const res = await fetch('/api/files');
    const files = await res.json();
    document.getElementById('fileList').innerHTML = files.map(f => `
        <div class="item"><span>${decodeURIComponent(f)}</span><a href="/download/${f}" download>Скачать</a></div>
    `).join('');
}

const es = new EventSource('/api/chat/stream');
es.onmessage = e => {
    const d = JSON.parse(e.data);
    const cb = document.getElementById('chatBox');
    cb.innerHTML += `<div><b>${d.user}:</b> ${d.text}</div>`;
    cb.scrollTop = cb.scrollHeight;
};

async function send() {
    const user = document.getElementById('nick').value || 'User', text = document.getElementById('msgInp').value;
    if (!text) return;
    await fetch('/api/chat/send', { method: 'POST', body: JSON.stringify({ user, text }) });
    document.getElementById('msgInp').value = '';
}
window.onload = loadFiles;