// Load saved content
window.onload = () => {
    document.getElementById('title').value = localStorage.getItem('docTitle') || '';
    document.getElementById('content').value = localStorage.getItem('docContent') || '';
};

function saveDoc() {
    localStorage.setItem('docTitle', document.getElementById('title').value);
    localStorage.setItem('docContent', document.getElementById('content').value);
    document.getElementById('status').innerText = '✅ Document saved locally';
}

function shareDoc() {
    navigator.clipboard.writeText(window.location.href);
    document.getElementById('status').innerText = '🔗 Link copied (demo share)';
}
