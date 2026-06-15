import type { Article } from "./types";

const article1: Article = {
    id: 1,
    title: "Cara Memulai React JS",
    date: "15/06/2026",
    content: [
        {
            type: "text",
            value:
                "Buka Visual Studio Code, siapkan folder proyek misalnya 'Belajar React', lalu buka terminal di VS Code",
        },
        {
            type: "image",
            src: "/images/terminal.PNG",
            alt: "Terminal VS Code",
        },
        {
            type: "text",
            value:
                "Kemudian ketik perintah berikut untuk membuat project Next.js",
        },
        {
            type: "code",
            language: "javascript",
            value: `npm create next-app@latest my-app`,
        },
        {
            type: "text",
            value:
                "Saat muncul beberapa pertanyaan (setup form), kamu bisa jawab seperti ini: pilih Yes untuk ESLint, App Router, dan pilih No untuk TypeScript jika masih pemula",
        },
        {
            type: "text",
            value:
                "Setelah proses selesai, masuk ke folder project dengan perintah berikut",
        },
        {
            type: "code",
            language: "javascript",
            value: `cd my-app`,
        },
        {
            type: "text",
            value:
                "Lalu jalankan project dengan perintah berikut",
        },
        {
            type: "code",
            language: "javascript",
            value: `npm run dev`,
        },
        {
            type: "text",
            value:
                "Jika berhasil, buka browser dan akses http://localhost:3000 untuk melihat tampilan awal Next.js",
        },
        {
            type: "text",
            value:
                "Selanjutnya kamu bisa mulai mengedit halaman utama di file app/page.js",
        },
        {
            type: "code",
            language: "javascript",
            value: `export default function Home() {
    return (
        <div>
            <h1>Halo, saya sedang belajar Next.js 🚀</h1>
        </div>
    );
}`,
        },
        {
            type: "text",
            value:
                "Setiap perubahan di file akan otomatis tampil di browser (hot reload), jadi kamu tidak perlu refresh manual",
        },
    ],
};

export default article1;