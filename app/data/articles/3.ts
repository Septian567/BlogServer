import type { Article } from "./types";

const article3: Article = {
    id: 3,
    title: "Pentingnya Server untuk Aplikasi Web atau Android",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Server merupakan komputer atau layanan yang bertugas menyimpan, mengelola, dan menyediakan data yang dibutuhkan oleh aplikasi web maupun aplikasi Android.",
        },
        {
            type: "text",
            value:
                "Ketika pengguna membuka aplikasi, aplikasi tersebut biasanya akan berkomunikasi dengan server untuk mengambil atau mengirim data.",
        },
        {
            type: "text",
            value:
                "Tanpa server, data hanya tersimpan di perangkat pengguna sehingga sulit digunakan bersama oleh banyak pengguna.",
        },
        {
            type: "code",
            language: "text",
            value: `Pengguna
    ↓
Aplikasi
    ↓
Server
    ↓
Database`,
        },
        {
            type: "text",
            value:
                "Sebagai contoh, saat login ke sebuah aplikasi, username dan password akan dikirim ke server untuk diverifikasi sebelum pengguna dapat masuk ke sistem.",
        },
        {
            type: "text",
            value:
                "Server juga berfungsi sebagai tempat penyimpanan data penting seperti akun pengguna, produk, transaksi, pesan, dan berbagai informasi lainnya.",
        },
        {
            type: "code",
            language: "text",
            value: `Data yang umum disimpan di server:
- Data pengguna
    - Data produk
        - Data transaksi
            - File gambar
                - Riwayat aktivitas`,
        },
        {
            type: "text",
            value:
                "Pada aplikasi Android, server sering digunakan melalui API (Application Programming Interface) yang menjadi jembatan komunikasi antara aplikasi dan database.",
        },
        {
            type: "text",
            value:
                "Misalnya pada aplikasi toko online, daftar produk tidak disimpan langsung di aplikasi, melainkan diambil dari server setiap kali pengguna membuka halaman produk.",
        },
        {
            type: "code",
            language: "text",
            value: `Android App
    ↓ Request
API Server
    ↓
Database
    ↓ Response
Android App`,
        },
        {
            type: "text",
            value:
                "Pada aplikasi web, server tidak hanya mengirim data tetapi juga dapat menjalankan logika bisnis seperti menghitung total pembayaran, memvalidasi data, dan mengelola hak akses pengguna.",
        },
        {
            type: "text",
            value:
                "Keuntungan menggunakan server adalah data dapat diakses dari berbagai perangkat selama pengguna memiliki koneksi internet.",
        },
        {
            type: "text",
            value:
                "Server juga membantu menjaga keamanan data karena informasi penting tidak disimpan langsung di aplikasi yang digunakan pengguna.",
        },
        {
            type: "code",
            language: "text",
            value: `Keuntungan Server:
✓ Data terpusat
✓ Dapat diakses banyak pengguna
✓ Lebih aman
✓ Mudah diperbarui
✓ Mendukung sinkronisasi data`,
        },
        {
            type: "text",
            value:
                "Saat jumlah pengguna bertambah, server dapat ditingkatkan kapasitasnya agar aplikasi tetap berjalan dengan baik dan cepat.",
        },
        {
            type: "text",
            value:
                "Karena itu, server menjadi komponen penting dalam pengembangan aplikasi modern, baik untuk website, aplikasi Android, maupun aplikasi lintas platform lainnya.",
        },
        {
            type: "text",
            value:
                "Memahami fungsi server akan membantu developer merancang aplikasi yang dapat menyimpan data, melayani banyak pengguna, dan bekerja secara efisien di dunia nyata.",
        },
    ],
};

export default article3;
