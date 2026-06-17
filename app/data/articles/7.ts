import type { Article } from "./types";

const article7: Article = {
    id: 7,
    title: "Menerapkan Clean Code pada Next.js",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Clean Code adalah cara menulis kode yang mudah dibaca, dipahami, dan dirawat oleh diri sendiri maupun programmer lain. Dalam Next.js, Clean Code sangat penting karena aplikasi biasanya berkembang menjadi banyak halaman, component, hook, dan fitur.",
        },
        {
            type: "text",
            value:
                "Tujuan utama Clean Code bukan membuat kode menjadi pendek, tetapi membuat kode mudah dipahami ketika dibuka kembali di masa depan.",
        },
        {
            type: "text",
            value:
                "Salah satu prinsip dasar Clean Code adalah menggunakan nama yang jelas dan deskriptif.",
        },
        {
            type: "code",
            language: "javascript",
            value: `// Kurang baik
const d = new Date();

// Lebih baik
const currentDate = new Date(); `,
        },
        {
            type: "text",
            value:
                "Nama variable, function, dan component harus menjelaskan tujuan penggunaannya tanpa perlu membaca seluruh isi kode.",
        },
        {
            type: "text",
            value:
                "Hindari membuat component yang terlalu besar. Jika sebuah component mulai memiliki banyak tanggung jawab, pecah menjadi beberapa component kecil.",
        },
        {
            type: "code",
            language: "javascript",
            value: `// Kurang baik
function HomePage()
{
    return (
        <>
        <header>...</header>
            <section>...</section>
                <footer>...</footer>
                    </>
    );
} `,
        },
        {
            type: "code",
            language: "javascript",
            value: `// Lebih baik
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

function HomePage()
{
    return (
        <>
        <Header />
        < Hero />
        <Footer />
        </>
    );
} `,
        },
        {
            type: "text",
            value:
                "Setiap component sebaiknya memiliki satu tanggung jawab utama atau mengikuti prinsip Single Responsibility Principle (SRP).",
        },
        {
            type: "text",
            value:
                "Pisahkan logika yang dapat digunakan kembali ke dalam custom hook.",
        },
        {
            type: "code",
            language: "javascript",
            value: `// hooks/useCounter.ts
import { useState } from "react";

export function useCounter()
{
    const [count, setCount] =
        useState( 0 );

    const increment = () =>
    {
        setCount( ( prev ) => prev + 1 );
    };

    return {
        count,
        increment,
    };
} `,
        },
        {
            type: "code",
            language: "javascript",
            value: `// components/Counter.tsx
import { useCounter }
    from "@/hooks/useCounter";

export default function Counter()
{
    const {
        count,
        increment,
    } = useCounter();

    return (
        <button onClick= { increment } >
        { count }
        </button>
    );
} `,
        },
        {
            type: "text",
            value:
                "Dengan cara ini, component fokus pada tampilan sementara hook menangani logika aplikasi.",
        },
        {
            type: "text",
            value:
                "Hindari menulis nilai yang sama berulang kali. Simpan nilai yang sering digunakan dalam constant.",
        },
        {
            type: "code",
            language: "javascript",
            value: `// constants/app.ts
export const APP_NAME =
    "Belajar Next.js"; `,
        },
        {
            type: "code",
            language: "javascript",
            value: `import { APP_NAME }
    from "@/constants/app";

<h1> { APP_NAME } </h1>;`,
        },
{
    type: "text",
        value:
    "Gunakan struktur folder yang konsisten agar file mudah ditemukan.",
        },
{
    type: "code",
        language: "text",
            value: `src/
├── app/
├── components/
├── hooks/
├── lib/
├── types/
├── constants/
└── styles/`,
        },
{
    type: "text",
        value:
    "Pisahkan kode API dan helper function ke folder lib agar tidak bercampur dengan component.",
        },
{
    type: "code",
        language: "javascript",
            value: `// lib/api.ts
export async function getUsers() {
    const response = await fetch(
        "/api/users"
    );

    return response.json();
}`,
        },
{
    type: "text",
        value:
    "Hindari menaruh request API langsung di banyak component karena akan membuat kode sulit dirawat.",
        },
{
    type: "text",
        value:
    "Gunakan TypeScript untuk membantu mendeteksi kesalahan sejak proses development.",
        },
{
    type: "code",
        language: "typescript",
            value: `type User = {
    id: number;
    name: string;
};

type Props = {
    user: User;
};`,
        },
{
    type: "text",
        value:
    "Jangan membuat function yang terlalu panjang. Jika sebuah function memiliki banyak langkah, pertimbangkan untuk memecahnya menjadi beberapa function kecil.",
        },
{
    type: "code",
        language: "javascript",
            value: `// Kurang baik
function handleCheckout() {
    // validasi
    // hitung total
    // simpan transaksi
    // kirim email
    // redirect
}`,
        },
{
    type: "code",
        language: "javascript",
            value: `// Lebih baik
function handleCheckout() {
    validateOrder();
    calculateTotal();
    saveTransaction();
    sendEmail();
    redirectUser();
}`,
        },
{
    type: "text",
        value:
    "Gunakan import alias seperti @ untuk menghindari relative path yang terlalu panjang.",
        },
{
    type: "code",
        language: "javascript",
            value: `// Kurang baik
import Button from
"../../../../components/Button";

// Lebih baik
import Button from
"@/components/Button";`,
        },
{
    type: "text",
        value:
    "Hindari komentar yang menjelaskan sesuatu yang sudah jelas. Lebih baik gunakan nama variable atau function yang deskriptif.",
        },
{
    type: "code",
        language: "javascript",
            value: `// Kurang baik
// Menambah 1 ke count
setCount(count + 1);

// Lebih baik
incrementCount();`,
        },
{
    type: "text",
        value:
    "Gunakan reusable component untuk elemen yang sering digunakan seperti Button, Input, Modal, atau Card.",
        },
{
    type: "code",
        language: "text",
            value: `components/
├── Button.tsx
├── Input.tsx
├── Modal.tsx
└── Card.tsx`,
        },
{
    type: "text",
        value:
    "Semakin banyak kode yang dapat digunakan kembali, semakin sedikit duplikasi yang perlu dirawat.",
        },
{
    type: "text",
        value:
    "Clean Code pada Next.js bukan tentang mengikuti aturan yang kaku, melainkan membuat struktur project, nama file, component, hook, dan function menjadi mudah dipahami oleh siapa pun yang bekerja pada project tersebut.",
        },
{
    type: "text",
        value:
    "Dengan menerapkan Clean Code sejak awal, project akan lebih mudah dikembangkan, diuji, dan dipelihara ketika ukuran aplikasi terus bertambah.",
        },
    ],
};

export default article7;
