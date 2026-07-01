# 🔐 Modern Login Page

Halaman login modern dengan desain dark mode, animasi halus, dan validasi form client-side.
Pure HTML, CSS, dan JavaScript — tanpa framework atau dependensi eksternal.

## 📁 Struktur File

```
modern-login-page/
├── index.html   # Markup halaman
├── style.css    # Semua styling & animasi
├── script.js    # Validasi, toggle, submit, toast
└── README.md    # Dokumentasi ini
```

## ✨ Fitur

- Desain dark mode dengan efek blob ambient beranimasi
- Validasi real-time — pesan error muncul saat blur / submit
- Toggle sandi — tampilkan atau sembunyikan password
- Loading state — spinner pada tombol saat proses login
- Toast notification — umpan balik sukses / gagal
- Tombol sosial — Google & GitHub (siap dihubungkan)
- Responsif — mobile-friendly hingga 320px
- Aksesibel — keyboard navigasi, ARIA label, reduced-motion

## 🚀 Cara Pakai

1. Letakkan ketiga file dalam satu folder
2. Buka `index.html` di browser — tidak perlu server lokal

## 🔌 Menghubungkan ke Backend

Buka `script.js` dan ganti bagian demo delay dengan fetch nyata:

```js
const res = await fetch("/api/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    username: inputUser.value.trim(),
    password: inputPass.value,
    remember: document.getElementById("remember").checked,
  }),
});

if (!res.ok) throw new Error("Username atau sandi salah.");
const data = await res.json();
window.location.href = data.redirectUrl ?? "/dashboard";
```

## 🎨 Kustomisasi Warna

Edit variabel CSS di bagian `:root` dalam `style.css`:

| Variabel          | Default     | Fungsi              |
|-------------------|-------------|---------------------|
| `--bg`            | `#0f1117`   | Background halaman  |
| `--surface`       | `#16181f`   | Background card     |
| `--accent`        | `#6366f1`   | Warna aksen (ungu)  |
| `--danger`        | `#ef4444`   | Warna error (merah) |
| `--text-primary`  | `#f1f5f9`   | Teks utama          |

## 🌐 Browser Support

Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 📄 Lisensi

MIT — bebas digunakan dan dimodifikasi.
