import type { Article } from "./types";

const article9: Article = {
    id: 9,
    title: "Biaya Minimal Aplikasi Fullstack (Frontend + Backend + Database + File Storage + Hosting + Domain)",
    date: "19/06/2026",
    content: [
        {
            type: "text",
            value:
                "Dalam aplikasi fullstack modern, selain frontend, backend, dan database, kita juga membutuhkan penyimpanan file (object storage) untuk gambar, video, dan file lainnya.",
        },
        {
            type: "text",
            value:
                "Contohnya: foto profil, gambar produk, video, atau dokumen yang diupload oleh user.",
        },
        {
            type: "text",
            value:
                "Struktur sistem fullstack modern biasanya seperti ini:",
        },
        {
            type: "code",
            language: "text",
            value: `Frontend (Vercel / Netlify)
        ↓
Backend API (VPS / Render / Railway)
        ↓
Database (PostgreSQL)
        ↓
Object Storage (Gambar / Video / File)
        ↓
Frontend menampilkan data + file`,
        },
        {
            type: "text",
            value:
                "Object storage adalah layanan untuk menyimpan file dalam bentuk URL yang bisa diakses oleh frontend.",
        },
        {
            type: "text",
            value:
                "Contoh layanan object storage yang sering digunakan:",
        },
        {
            type: "text",
            value:
                "1. Cloudinary - Fokus untuk gambar dan video. Memiliki fitur resize otomatis, optimasi gambar, dan CDN.",
        },
        {
            type: "text",
            value:
                "2. Supabase Storage - Terintegrasi dengan PostgreSQL, cocok untuk project fullstack modern.",
        },
        {
            type: "text",
            value:
                "3. AWS S3 - Standar industri untuk file storage dengan skalabilitas sangat besar.",
        },
        {
            type: "text",
            value:
                "4. Firebase Storage - Mudah digunakan untuk aplikasi mobile dan web.",
        },
        {
            type: "text",
            value:
                "5. Cloudflare R2 - Alternatif S3 dengan biaya lebih murah dan tanpa egress fee.",
        },
        {
            type: "text",
            value:
                "Estimasi biaya object storage:",
        },
        {
            type: "code",
            language: "text",
            value: `Cloudinary        : Gratis - $10+/bulan
Supabase Storage   : Gratis - $25/month
Firebase Storage   : Gratis - pay per usage
AWS S3             : ~$0.02 per GB
Cloudflare R2      : lebih murah dari S3 (tanpa biaya download)`,
        },
        {
            type: "text",
            value:
                "Contoh data file yang disimpan di object storage biasanya berupa URL:",
        },
        {
            type: "code",
            language: "json",
            value: `{
    "id": 1,
    "name": "Produk A",
    "image": "https://cdn.example.com/images/produk-a.jpg",
    "video": "https://cdn.example.com/video/demo.mp4"
}`,
        },
        {
            type: "text",
            value:
                "Frontend tidak menyimpan file langsung, tetapi hanya menyimpan URL dari file yang ada di object storage.",
        },
        {
            type: "text",
            value:
                "Estimasi biaya minimal aplikasi fullstack untuk pelajar:",
        },
        {
            type: "code",
            language: "text",
            value: `1. Frontend Hosting:
- Vercel / Netlify / Cloudflare Pages → GRATIS

2. Backend Hosting:
- Render / Railway (free tier) → GRATIS
- VPS kecil → Rp50.000 - Rp150.000 / bulan

3. Database PostgreSQL:
- Supabase / Neon → GRATIS - Rp50.000+

4. File Storage (Gambar/Video):
- Cloudinary / Supabase Storage → GRATIS - Rp50.000+

5. Domain:
- .com → Rp150.000 - Rp250.000 / tahun

TOTAL MINIMAL:
→ Rp0 - Rp150.000 / bulan (pakai free tier)
→ Rp50.000 - Rp300.000 / bulan (setup kecil realistis)`,
        },
        {
            type: "text",
            value:
                "Kesimpulannya, aplikasi fullstack modern tidak hanya butuh database, tetapi juga object storage untuk menangani file seperti gambar dan video.",
        },
        {
            type: "text",
            value:
                "Untuk pelajar, hampir semua komponen bisa gratis menggunakan free tier seperti Vercel, Supabase, Render, dan Cloudinary sebelum perlu upgrade ke versi berbayar.",
        },
    ],
};

export default article9;