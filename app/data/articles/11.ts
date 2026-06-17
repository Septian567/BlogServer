import type { Article } from "./types";

const article11: Article = {
    id: 11,
    title: "Deploy Aplikasi Next.js ke Production",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Deploy adalah proses mempublikasikan aplikasi Next.js agar dapat diakses oleh pengguna melalui internet.",
        },
        {
            type: "text",
            value:
                "Next.js dapat di-deploy dengan sangat mudah karena sudah mendukung berbagai platform hosting modern seperti Vercel, Netlify, dan cloud provider lainnya.",
        },
        {
            type: "text",
            value:
                "Platform paling populer untuk deploy Next.js adalah Vercel karena dibuat oleh tim pengembang Next.js sendiri.",
        },
        {
            type: "text",
            value:
                "Dengan Vercel, proses deployment dapat dilakukan secara otomatis melalui integrasi GitHub, GitLab, atau Bitbucket.",
        },
        {
            type: "text",
            value:
                "Langkah pertama sebelum deploy adalah memastikan aplikasi berjalan dengan baik di local environment.",
        },
        {
            type: "code",
            language: "bash",
            value: `# jalankan project
npm install
npm run dev`,
        },
        {
            type: "text",
            value:
                "Setelah itu, pastikan build production tidak menghasilkan error dengan menjalankan perintah build.",
        },
        {
            type: "code",
            language: "bash",
            value: `# build aplikasi Next.js
npm run build`,
        },
        {
            type: "text",
            value:
                "Jika build berhasil, aplikasi siap untuk di-deploy ke server atau platform hosting.",
        },
        {
            type: "text",
            value:
                "Cara paling mudah adalah menggunakan Vercel. Cukup login menggunakan akun GitHub dan import repository project Next.js.",
        },
        {
            type: "text",
            value:
                "Setelah repository dipilih, Vercel akan secara otomatis mendeteksi framework Next.js dan melakukan konfigurasi build.",
        },
        {
            type: "text",
            value:
                "Setiap kali melakukan push ke repository, Vercel akan melakukan deployment ulang secara otomatis (CI/CD).",
        },
        {
            type: "text",
            value:
                "Selain Vercel, Next.js juga dapat di-deploy ke Netlify dengan konfigurasi build yang mirip.",
        },
        {
            type: "text",
            value:
                "Untuk kebutuhan enterprise, Next.js sering di-deploy ke cloud provider seperti AWS, Google Cloud, atau Azure.",
        },
        {
            type: "text",
            value:
                "Pada AWS, Next.js dapat dijalankan menggunakan layanan seperti EC2, Elastic Beanstalk, atau AWS Amplify.",
        },
        {
            type: "text",
            value:
                "Struktur output build Next.js biasanya berada di folder .next yang berisi hasil optimasi aplikasi.",
        },
        {
            type: "text",
            value:
                "Berikut adalah contoh script build dan start pada Next.js:",
        },
        {
            type: "code",
            language: "json",
            value: `{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}`,
        },
        {
            type: "text",
            value:
                "Perintah next start digunakan untuk menjalankan aplikasi dalam mode production setelah proses build selesai.",
        },
        {
            type: "text",
            value:
                "Sebelum deploy, penting juga untuk mengatur environment variables seperti API URL, database connection, dan secret key.",
        },
        {
            type: "code",
            language: "text",
            value: `# contoh .env.local
DATABASE_URL=your_database_url
NEXT_PUBLIC_API_URL=your_api_url
JWT_SECRET=your_secret_key`,
        },
        {
            type: "text",
            value:
                "Environment variables ini akan berbeda antara development dan production environment.",
        },
        {
            type: "text",
            value:
                "Next.js juga mendukung static export menggunakan next export untuk aplikasi yang tidak membutuhkan server-side rendering.",
        },
        {
            type: "text",
            value:
                "Static export cocok untuk landing page atau website sederhana yang hanya berisi konten statis.",
        },
        {
            type: "text",
            value:
                "Namun untuk aplikasi modern seperti dashboard, e-commerce, atau SaaS, lebih disarankan menggunakan server deployment.",
        },
        {
            type: "text",
            value:
                "Dengan platform seperti :contentReference[oaicite:0]{index=0}, proses deployment menjadi lebih cepat, otomatis, dan scalable.",
        },
        {
            type: "text",
            value:
                "Selain itu, integrasi CDN dari Vercel membantu meningkatkan performa aplikasi secara global.",
        },
        {
            type: "text",
            value:
                "Kesimpulannya, Next.js menyediakan fleksibilitas deployment yang sangat luas mulai dari static hosting hingga cloud infrastructure enterprise.",
        },
        {
            type: "text",
            value:
                "Dengan pipeline deployment yang tepat, aplikasi Next.js dapat berjalan dengan performa tinggi, aman, dan mudah di-maintain.",
        },
    ],
};

export default article11;