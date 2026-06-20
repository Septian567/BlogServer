import type { Article } from "./types";

const article1: Article = {
    id: 1,
    title: "Macam-Macam Server untuk Deploy Frontend (Website Statis)",
    date: "15/06/2026",
    content: [
        {
            type: "text",
            value:
                "Setelah selesai membuat website frontend, langkah berikutnya adalah melakukan deploy agar website dapat diakses secara online oleh siapa saja melalui internet.",
        },
        {
            type: "text",
            value:
                "Ada banyak layanan hosting yang bisa digunakan untuk deploy website statis seperti HTML, CSS, JavaScript, React, Vue, maupun hasil build dari Next.js.",
        },
        {
            type: "text",
            value:
                "Berikut beberapa server atau platform yang paling sering digunakan untuk deploy frontend:",
        },
        {
            type: "text",
            value:
                "1. Vercel - Platform yang dibuat khusus untuk framework modern seperti Next.js. Proses deploy sangat mudah karena terintegrasi langsung dengan GitHub.",
        },
        {
            type: "text",
            value:
                "2. Netlify - Cocok untuk website statis dan Single Page Application (SPA). Menyediakan fitur deploy otomatis setiap kali ada perubahan pada repository Git.",
        },
        {
            type: "text",
            value:
                "3. GitHub Pages - Layanan gratis dari GitHub yang memungkinkan hosting website statis langsung dari repository GitHub.",
        },
        {
            type: "text",
            value:
                "4. Firebase Hosting - Layanan hosting dari Google yang cepat dan mudah digunakan untuk aplikasi frontend modern.",
        },
        {
            type: "text",
            value:
                "5. Cloudflare Pages - Platform deploy frontend dengan CDN global dari Cloudflare sehingga website dapat diakses lebih cepat dari berbagai negara.",
        },
        {
            type: "text",
            value:
                "Contoh perintah build sebelum deploy pada project React atau Next.js:",
        },
        {
            type: "code",
            language: "bash",
            value: `npm run build`,
        },
        {
            type: "text",
            value:
                "Hasil build biasanya akan menghasilkan folder yang berisi file website siap deploy ke server hosting.",
        },
        {
            type: "text",
            value:
                "Untuk deploy menggunakan Vercel, kamu bisa menghubungkan repository GitHub lalu klik tombol Deploy.",
        },
        {
            type: "text",
            value:
                "Untuk GitHub Pages, file website akan diambil dari branch tertentu dan dipublikasikan menjadi website yang dapat diakses secara online.",
        },
        {
            type: "text",
            value:
                "Pemula biasanya disarankan menggunakan Vercel atau Netlify karena proses setup yang sangat sederhana dan tersedia paket gratis.",
        },
        {
            type: "text",
            value:
                "Dengan memahami berbagai pilihan server deploy frontend, kamu dapat memilih platform yang paling sesuai dengan kebutuhan proyek yang sedang dikerjakan.",
        },
    ],
};

export default article1;