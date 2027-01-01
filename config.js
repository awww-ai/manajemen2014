// Semua URL backend (Google Apps Script) diatur di sini.

// Dipakai semua halaman yang tidak punya URL khusus di bawah.
const DEFAULT_BACKEND_URL = 'https://script.google.com/macros/s/AKfycbxr2ICo_C96PDnyqOl4-joM2l6Dy8c-wkfZcSIfgZ88_sto-Mx7PUo3_0ISTtD5Omw/exec';

// Halaman yang masih memakai deployment lain.
// Hapus barisnya kalau halaman itu sudah bisa memakai DEFAULT_BACKEND_URL.
const BACKEND_URL_KHUSUS = {
    absensi: 'https://script.google.com/macros/s/AKfycbyIWvGJ_kMe2ie_SHGd58Khhj_Cov932_dzGZeUTw-Hc5frcMlqPWD-sFAPnlnyBQom/exec',
    anggota: 'https://script.google.com/macros/s/AKfycbyIWvGJ_kMe2ie_SHGd58Khhj_Cov932_dzGZeUTw-Hc5frcMlqPWD-sFAPnlnyBQom/exec',
    login: 'https://script.google.com/macros/s/AKfycbywZvxjwx6ua_-GOsnAnwqwoRVAsQnvXOmWQrVlxl08J4tOlfuq04rDGbqIrwNIb0zB/exec',
    saran: 'https://script.google.com/macros/s/AKfycbzU_Xt19O0l4IJC4fJzK3wh-GyuBIaWjYV0uAjSLIVcM2HTPueFWGrcmjknH_0lLAP6/exec',
    siswa: 'https://script.google.com/macros/s/AKfycbzs4gedUQ79vPlB9huJfI8V577uBZte1eXoHjYHvE5QfJm3JBA1xQInQtm37sUTg_tq/exec',
    tabungan: 'https://script.google.com/macros/s/AKfycbzs4gedUQ79vPlB9huJfI8V577uBZte1eXoHjYHvE5QfJm3JBA1xQInQtm37sUTg_tq/exec',
};

function getBackendUrl(halaman) {
    return BACKEND_URL_KHUSUS[halaman] || DEFAULT_BACKEND_URL;
}
