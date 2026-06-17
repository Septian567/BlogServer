import type { Article } from "./types";

const article8: Article = {
    id: 8,
    title: "Jangkauan dan Kemampuan Next.js",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Next.js adalah framework React yang menyediakan berbagai fitur untuk membangun aplikasi web modern. Dengan Next.js, developer tidak hanya membuat tampilan, tetapi juga dapat mengelola routing, rendering, API, autentikasi, hingga deployment dalam satu project.",
        },
        {
            type: "text",
            value:
                "Next.js dibangun di atas React sehingga semua konsep React seperti Component, Props, State, dan Hooks tetap dapat digunakan.",
        },
        {
            type: "text",
            value:
                "Salah satu kemampuan utama Next.js adalah File-Based Routing. Setiap folder dan file page secara otomatis menjadi route aplikasi.",
        },
        {
            type: "code",
            language: "text",
            value: `app /
├── page.tsx
├── about /
│   └── page.tsx
└── contact /
    └── page.tsx`,
        },
        {
            type: "text",
            value:
                "Struktur tersebut akan menghasilkan route '/', '/about', dan '/contact' tanpa perlu konfigurasi tambahan.",
        },
        {
            type: "text",
            value:
                "Next.js mendukung Server Side Rendering (SSR) sehingga halaman dapat dirender di server sebelum dikirim ke browser.",
        },
        {
            type: "text",
            value:
                "Selain SSR, Next.js juga mendukung Static Site Generation (SSG) untuk menghasilkan halaman statis yang sangat cepat diakses.",
        },
        {
            type: "text",
            value:
                "Developer dapat memilih metode rendering yang paling sesuai untuk kebutuhan aplikasi.",
        },
        {
            type: "text",
            value:
                "Next.js menyediakan API Routes yang memungkinkan pembuatan backend sederhana langsung di dalam project.",
        },
        {
            type: "code",
            language: "text",
            value: `app /
└── api /
    └── users /
        └── route.ts`,
        },
        {
            type: "text",
            value:
                "Dengan fitur ini, frontend dan backend sederhana dapat berada dalam satu codebase.",
        },
        {
            type: "text",
            value:
                "Next.js juga mendukung pengambilan data dari database, REST API, GraphQL, maupun layanan pihak ketiga.",
        },
        {
            type: "code",
            language: "javascript",
            value: `async function getUsers()
{
    const response = await fetch(
        "https://api.example.com/users"
    );

    return response.json();
} `,
        },
        {
            type: "text",
            value:
                "Untuk optimasi performa, Next.js menyediakan komponen Image yang membantu optimasi ukuran gambar secara otomatis.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import Image from "next/image";

<Image
    src="/images/banner.jpg"
alt = "Banner"
width = { 800}
height = { 400}
    />; `,
        },
        {
            type: "text",
            value:
                "Next.js juga memiliki komponen Link yang memungkinkan navigasi antar halaman tanpa melakukan reload penuh.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import Link from "next/link";

<Link href="/about" >
    Tentang Kami
        </Link>;`,
        },
{
    type: "text",
        value:
    "Dalam pengembangan aplikasi besar, Next.js mendukung Layout yang dapat digunakan kembali pada banyak halaman.",
        },
{
    type: "code",
        language: "text",
            value: `app/
├── layout.tsx
└── page.tsx`,
        },
{
    type: "text",
        value:
    "Layout memudahkan penggunaan Navbar, Sidebar, Footer, dan elemen lain yang muncul di banyak halaman.",
        },
{
    type: "text",
        value:
    "Next.js mendukung Client Component dan Server Component sehingga developer dapat memilih lokasi eksekusi kode yang paling efisien.",
        },
{
    type: "text",
        value:
    "Untuk autentikasi, Next.js dapat diintegrasikan dengan berbagai solusi seperti JWT, OAuth, maupun library autentikasi modern.",
        },
{
    type: "text",
        value:
    "Next.js juga mendukung Middleware yang dapat digunakan untuk validasi akses, redirect, atau pengecekan login sebelum halaman ditampilkan.",
        },
{
    type: "text",
        value:
    "Karena mendukung TypeScript secara bawaan, Next.js sangat cocok digunakan untuk project skala kecil hingga enterprise.",
        },
{
    type: "text",
        value:
    "Secara umum, Next.js dapat digunakan untuk berbagai jenis aplikasi seperti Landing Page, Company Profile, Blog, CMS, Dashboard Admin, E-Commerce, Sistem Akademik, Portal Berita, hingga aplikasi SaaS.",
        },
{
    type: "text",
        value:
    "Dengan kombinasi React, Routing, Rendering, API, Optimasi, dan Deployment yang terintegrasi, Next.js menjadi salah satu framework full-stack JavaScript yang paling populer saat ini.",
        },
    ],
};

export default article8;
