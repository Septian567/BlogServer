import type { Article } from "./types";

const article7: Article = {
    id: 7,
    title: "Biaya Hosting API dengan PostgreSQL dan Domain (Studi Kasus Website)",
    date: "19/06/2026",
    content: [
        {
            type: "text",
            value:
                "Dalam sebuah website modern, biasanya kita membutuhkan 3 komponen utama: frontend, backend API, dan database. Salah satu kombinasi paling umum adalah menggunakan backend API dengan database PostgreSQL serta domain sebagai alamat website.",
        },
        {
            type: "text",
            value:
                "Arsitektur ini banyak digunakan pada aplikasi seperti toko online, sistem login, dashboard admin, dan aplikasi berbasis data lainnya.",
        },
        {
            type: "text",
            value:
                "Contoh alur sistemnya adalah sebagai berikut:",
        },
        {
            type: "code",
            language: "text",
            value: `User → Domain (example.com)
        ↓
Frontend (Next.js / React)
        ↓
API Backend (Node.js / Express)
        ↓
Database (PostgreSQL)`,
        },
        {
            type: "text",
            value:
                "Untuk menjalankan sistem seperti ini, kamu membutuhkan beberapa layanan: domain, hosting backend API, dan database PostgreSQL.",
        },
        {
            type: "text",
            value:
                "Berikut adalah tempat umum untuk hosting API backend:",
        },
        {
            type: "text",
            value:
                "1. VPS (DigitalOcean, Hetzner, Linode) - Server paling populer untuk backend Node.js + PostgreSQL. Harga sekitar Rp50.000 - Rp300.000 per bulan.",
        },
        {
            type: "text",
            value:
                "2. Render - Platform cloud yang bisa menjalankan API + PostgreSQL. Memiliki free tier, lalu berbayar mulai sekitar $7 - $25 per bulan.",
        },
        {
            type: "text",
            value:
                "3. Railway - Mudah digunakan untuk deploy backend dan database sekaligus. Biasanya gratis dengan limit kecil, lalu sekitar $5 - $20 per bulan.",
        },
        {
            type: "text",
            value:
                "4. Fly.io - Cocok untuk aplikasi global dengan latency rendah. Harga mulai dari gratis hingga sekitar $5 - $30 per bulan.",
        },
        {
            type: "text",
            value:
                "5. AWS (EC2 + RDS PostgreSQL) - Solusi enterprise yang sangat fleksibel tetapi lebih mahal dan kompleks. Bisa mulai dari Rp100.000 hingga jutaan rupiah per bulan.",
        },
        {
            type: "text",
            value:
                "Untuk database PostgreSQL, kamu bisa menggunakan layanan terpisah atau satu paket dengan backend.",
        },
        {
            type: "text",
            value:
                "Beberapa layanan PostgreSQL hosting:",
        },
        {
            type: "text",
            value:
                "1. Supabase - PostgreSQL managed dengan fitur tambahan seperti authentication dan API otomatis.",
        },
        {
            type: "text",
            value:
                "2. Neon.tech - PostgreSQL serverless dengan sistem pay-per-use.",
        },
        {
            type: "text",
            value:
                "3. Railway PostgreSQL - Database otomatis dari platform Railway.",
        },
        {
            type: "text",
            value:
                "4. AWS RDS PostgreSQL - Database enterprise dengan skalabilitas tinggi.",
        },
        {
            type: "text",
            value:
                "Selain backend dan database, kamu juga membutuhkan domain untuk mengakses aplikasi dengan mudah.",
        },
        {
            type: "text",
            value:
                "Contoh penyedia domain:",
        },
        {
            type: "text",
            value:
                "1. Namecheap - sekitar $8 - $12 per tahun untuk domain .com",
        },
        {
            type: "text",
            value:
                "2. Niagahoster - sekitar Rp150.000 - Rp250.000 per tahun",
        },
        {
            type: "text",
            value:
                "3. Cloudflare Registrar - harga sesuai biaya asli tanpa markup tambahan",
        },
        {
            type: "text",
            value:
                "4. Rumahweb - penyedia domain lokal dengan harga mirip Niagahoster",
        },
        {
            type: "text",
            value:
                "Estimasi biaya lengkap sistem website dengan backend + PostgreSQL:",
        },
        {
            type: "code",
            language: "text",
            value: `DOMAIN:
- .com domain           : Rp150.000 - Rp250.000 / tahun

BACKEND API:
- VPS                   : Rp50.000 - Rp300.000 / bulan
- Render / Railway      : Gratis - $25 / bulan
- AWS / Cloud           : Rp100.000 - >Rp1.000.000 / bulan

DATABASE POSTGRESQL:
- Supabase / Neon       : Gratis - $25 / bulan
- AWS RDS               : Rp100.000 - jutaan / bulan

TOTAL ESTIMASI:
- Pemula                : Rp50.000 - Rp200.000 / bulan
- Menengah              : Rp200.000 - Rp500.000 / bulan
- Skala besar           : >Rp1.000.000 / bulan`,
        },
        {
            type: "text",
            value:
                "Untuk pemula, kombinasi paling ideal adalah menggunakan domain murah + backend di Railway atau Render + PostgreSQL dari Supabase karena sudah memiliki paket gratis.",
        },
        {
            type: "text",
            value:
                "Untuk aplikasi produksi, biasanya developer menggunakan VPS atau AWS agar lebih stabil, aman, dan bisa menangani banyak pengguna.",
        },
        {
            type: "text",
            value:
                "Kesimpulannya, biaya hosting API dengan PostgreSQL sangat fleksibel, mulai dari gratis hingga jutaan rupiah tergantung kebutuhan aplikasi.",
        },
    ],
};

export default article7;