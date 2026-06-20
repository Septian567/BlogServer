import type { Article } from "./types";

const article2: Article = {
    id: 2,
    title: "Biaya Server untuk Website Frontend Statis",
    date: "19/06/2026",
    content: [
        {
            type: "text",
            value:
                "Sebelum melakukan deploy website frontend statis, penting untuk memahami biaya yang mungkin diperlukan. Kabar baiknya, sebagian besar platform hosting modern menyediakan paket gratis yang cukup untuk kebutuhan belajar, portofolio, maupun proyek skala kecil.",
        },
        {
            type: "text",
            value:
                "Website statis adalah website yang terdiri dari file HTML, CSS, JavaScript, gambar, dan aset lainnya tanpa memerlukan server backend yang berjalan terus-menerus.",
        },
        {
            type: "text",
            value:
                "Berikut beberapa platform populer beserta gambaran biaya yang umum ditawarkan:",
        },
        {
            type: "text",
            value:
                "1. GitHub Pages - Gratis untuk website statis yang di-host dari repository GitHub. Cocok untuk portofolio pribadi dan proyek pembelajaran.",
        },
        {
            type: "text",
            value:
                "2. Vercel - Menyediakan paket gratis untuk proyek pribadi dan skala kecil. Paket berbayar biasanya digunakan ketika membutuhkan performa lebih tinggi atau fitur tim.",
        },
        {
            type: "text",
            value:
                "3. Netlify - Memiliki paket gratis yang cukup lengkap untuk deploy website statis. Biaya tambahan hanya diperlukan jika penggunaan bandwidth dan build melebihi batas paket gratis.",
        },
        {
            type: "text",
            value:
                "4. Cloudflare Pages - Menawarkan layanan deploy website statis secara gratis dengan jaringan CDN global yang membantu mempercepat akses website.",
        },
        {
            type: "text",
            value:
                "5. Firebase Hosting - Menyediakan kuota gratis untuk hosting website statis. Jika trafik meningkat, biaya akan mengikuti penggunaan resource yang dipakai.",
        },
        {
            type: "text",
            value:
                "Untuk sebagian besar siswa, mahasiswa, atau developer pemula, paket gratis dari platform-platform tersebut biasanya sudah cukup untuk menjalankan website portofolio, landing page, blog sederhana, maupun proyek tugas.",
        },
        {
            type: "text",
            value:
                "Biaya mulai perlu dipertimbangkan ketika website memiliki banyak pengunjung, membutuhkan domain khusus dalam jumlah banyak, atau memerlukan fitur tambahan seperti analitik lanjutan dan kolaborasi tim.",
        },
        {
            type: "text",
            value:
                "Selain biaya hosting, kamu juga dapat membeli nama domain agar website terlihat lebih profesional. Harga domain umumnya berkisar antara Rp150.000 hingga Rp300.000 per tahun tergantung ekstensi yang dipilih.",
        },
        {
            type: "text",
            value:
                "Contoh perkiraan biaya website portofolio sederhana:",
        },
        {
            type: "code",
            language: "text",
            value: `Hosting: Gratis( Vercel / Netlify / GitHub Pages )
Domain: Rp150.000 - Rp300.000 / tahun
SSL: Gratis
Total: Sekitar Rp150.000 - Rp300.000 / tahun`,
        },
        {
            type: "text",
            value:
                "Dengan memanfaatkan paket gratis dan hanya membeli domain, kamu sudah bisa memiliki website profesional yang dapat diakses dari seluruh dunia.",
        },
    ],
};

export default article2;
