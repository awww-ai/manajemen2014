// URL backend (Google Apps Script) untuk semua halaman.
const BACKEND_URL = 'https://script.google.com/macros/s/AKfycbzs4gedUQ79vPlB9huJfI8V577uBZte1eXoHjYHvE5QfJm3JBA1xQInQtm37sUTg_tq/exec';

// Pengganti fetch() untuk backend: menyertakan token login, dan kembali ke
// halaman login kalau sesinya sudah tidak berlaku.
async function backendFetch(options) {
    const userData = JSON.parse(localStorage.getItem('userData') || 'null');
    const body = JSON.parse(options.body);
    if (userData && userData.token) body.token = userData.token;

    const response = await fetch(BACKEND_URL, { ...options, body: JSON.stringify(body) });
    const result = await response.clone().json().catch(() => null);
    if (result && result.code === 'UNAUTHORIZED') {
        localStorage.removeItem('userData');
        alert(result.message);
        window.location.href = 'login.html';
        return new Promise(() => {}); // Halaman sedang berpindah, jadi pemanggil tidak perlu lanjut.
    }
    return response;
}
