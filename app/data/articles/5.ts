import type { Article } from "./types";

const article5: Article = {
    id: 5,
    title: "Macam-Macam Server untuk Backend dan Biayanya",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Backend membutuhkan server untuk menjalankan aplikasi, menyimpan data, dan menangani request dari frontend. Server ini bisa berupa VPS, cloud server, atau layanan managed backend.",
        },
        {
            type: "text",
            value:
                "Pemilihan server backend sangat penting karena mempengaruhi performa, skalabilitas, dan biaya aplikasi.",
        },
        {
            type: "text",
            value:
                "Berikut adalah beberapa jenis server backend yang umum digunakan beserta perkiraan biayanya:",
        },
        {
            type: "text",
            value:
                "1. Shared Hosting - Server yang digunakan bersama dengan pengguna lain. Cocok untuk website sederhana atau backend kecil dengan traffic rendah. Biaya sekitar Rp10.000 - Rp50.000 per bulan.",
        },
        {
            type: "text",
            value:
                "2. VPS (Virtual Private Server) - Server virtual yang memberikan kontrol lebih besar dibanding shared hosting. Cocok untuk API, aplikasi backend, dan project menengah. Biaya sekitar Rp50.000 - Rp300.000 per bulan.",
        },
        {
            type: "text",
            value:
                "3. Cloud Server (AWS, Google Cloud, Azure) - Server yang sangat fleksibel dan scalable. Digunakan oleh aplikasi besar yang membutuhkan performa tinggi. Biaya mulai dari Rp100.000 hingga jutaan rupiah tergantung pemakaian.",
        },
        {
            type: "text",
            value:
                "4. Serverless Backend (Vercel Functions, Firebase Functions, AWS Lambda) - Tidak perlu mengelola server secara langsung, hanya menjalankan fungsi saat dibutuhkan. Biaya biasanya berdasarkan jumlah request (pay per use).",
        },
        {
            type: "text",
            value:
                "5. Managed Backend (Firebase, Supabase, Appwrite) - Backend siap pakai yang sudah menyediakan database, authentication, dan API. Cocok untuk pemula dan startup. Banyak yang memiliki paket gratis dengan batas tertentu.",
        },
        {
            type: "text",
            value:
                "Contoh perbandingan biaya sederhana:",
        },
        {
            type: "code",
            language: "text",
            value: `Shared Hosting     : Rp10.000 - Rp50.000 / bulan
VPS                : Rp50.000 - Rp300.000 / bulan
Cloud Server       : Rp100.000 - >Rp1.000.000 / bulan
Serverless         : Gratis - sesuai pemakaian
Managed Backend    : Gratis - berbayar (fitur tambahan)`,
        },
        {
            type: "text",
            value:
                "Shared hosting biasanya kurang cocok untuk backend modern karena keterbatasan performa dan fleksibilitas.",
        },
        {
            type: "text",
            value:
                "VPS menjadi pilihan paling populer untuk pemula yang ingin belajar backend karena harganya murah dan fleksibel.",
        },
        {
            type: "text",
            value:
                "Cloud server digunakan oleh aplikasi besar seperti e-commerce, sosial media, dan aplikasi dengan jutaan pengguna karena bisa diskalakan sesuai kebutuhan.",
        },
        {
            type: "text",
            value:
                "Serverless cocok untuk aplikasi kecil hingga menengah karena tidak perlu mengelola server secara manual dan hanya membayar sesuai penggunaan.",
        },
        {
            type: "text",
            value:
                "Managed backend seperti Firebase dan Supabase sangat membantu developer karena sudah menyediakan banyak fitur siap pakai seperti database, login, dan API.",
        },
        {
            type: "text",
            value:
                "Selain biaya server, backend juga biasanya membutuhkan domain dan database tambahan jika tidak menggunakan layanan terintegrasi.",
        },
        {
            type: "text",
            value:
                "Contoh struktur biaya backend sederhana:",
        },
        {
            type: "code",
            language: "text",
            value: `Server VPS        : Rp50.000 - Rp150.000 / bulan
Domain API        : Rp150.000 / tahun
Database (opsi)   : Gratis - Rp100.000 / bulan
SSL               : Gratis
Total estimasi    : ± Rp60.000 - Rp300.000 / bulan`,
        },
        {
            type: "text",
            value:
                "Memahami jenis server backend dan biayanya membantu developer memilih teknologi yang sesuai dengan kebutuhan dan skala aplikasi.",
        },
        {
            type: "text",
            value:
                "Untuk pemula, disarankan memulai dari VPS murah atau layanan managed backend agar lebih fokus ke pengembangan aplikasi tanpa harus mengurus server terlalu rumit.",
        },
    ],
};

export default article5;