import type { Article } from "./types";

const article5: Article = {
    id: 5,
    title: "Membagi Kode ke Dalam Beberapa File",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Seiring bertambahnya ukuran aplikasi React, menulis semua component dan hook dalam satu file akan membuat kode sulit dibaca dan dirawat. Oleh karena itu, React biasanya menggunakan banyak file yang saling terhubung melalui export dan import.",
        },
        {
            type: "text",
            value:
                "Konsep dasarnya adalah membuat module pada file terpisah, kemudian mengekspornya agar bisa digunakan di file lain.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Header() {
    return <h1>Website Saya</h1>;
}

export default Header;`,
        },
        {
            type: "text",
            value:
                "Component yang sudah diekspor dapat digunakan pada file lain dengan import.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import Header from "./Header";

function App() {
    return (
        <div>
            <Header />
        </div>
    );
}`,
        },
        {
            type: "text",
            value:
                "Penulisan './Header' berarti React akan mencari file Header.js, Header.jsx, Header.ts, atau Header.tsx pada folder yang sama.",
        },
        {
            type: "text",
            value:
                "Selain export default, JavaScript juga menyediakan named export.",
        },
        {
            type: "code",
            language: "javascript",
            value: `export function Header() {
    return <h1>Website Saya</h1>;
}`,
        },
        {
            type: "text",
            value:
                "Named export harus di-import menggunakan kurung kurawal.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import { Header } from "./Header";`,
        },
        {
            type: "text",
            value:
                "Satu file dapat memiliki beberapa named export sekaligus.",
        },
        {
            type: "code",
            language: "javascript",
            value: `export function Header() {
    return <h1>Header</h1>;
}

export function Footer() {
    return <h1>Footer</h1>;
}`,
        },
        {
            type: "code",
            language: "javascript",
            value: `import {
    Header,
    Footer,
} from "./Layout";

function App() {
    return (
        <>
            <Header />
            <Footer />
        </>
    );
}`,
        },
        {
            type: "text",
            value:
                "Selain component, custom hook juga sering dipindahkan ke file terpisah agar dapat digunakan oleh banyak component.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import { useState } from "react";

export function useCounter() {
    const [count, setCount] =
        useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    return {
        count,
        increment,
    };
}`,
        },
        {
            type: "text",
            value:
                "File hook biasanya diawali dengan kata 'use' agar mengikuti aturan React Hooks.",
        },
        {
            type: "text",
            value:
                "Hook yang sudah diekspor dapat digunakan pada component lain melalui import.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import { useCounter }
from "./hooks/useCounter";

function Counter() {
    const {
        count,
        increment,
    } = useCounter();

    return (
        <button onClick={increment}>
            {count}
        </button>
    );
}`,
        },
        {
            type: "text",
            value:
                "Struktur folder yang rapi akan memudahkan pengelolaan project React yang besar.",
        },
        {
            type: "code",
            language: "text",
            value: `src/
├── components/
│   ├── Header.jsx
│   └── Footer.jsx
├── hooks/
│   └── useCounter.js
├── pages/
│   └── Home.jsx
└── App.jsx`,
        },
        {
            type: "text",
            value:
                "Untuk mempermudah import, beberapa project membuat file index sebagai pusat export.",
        },
        {
            type: "code",
            language: "javascript",
            value: `export { default as Header }
from "./Header";

export { default as Footer }
from "./Footer";`,
        },
        {
            type: "text",
            value:
                "Dengan cara ini, component dapat di-import dari satu lokasi saja.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import {
    Header,
    Footer,
} from "./components";`,
        },
        {
            type: "text",
            value:
                "Memecah module menjadi beberapa file membuat kode lebih terorganisir, mudah dicari, mudah diuji, dan memudahkan kerja tim dalam project React yang besar.",
        },
        {
            type: "text",
            value:
                "Setelah memahami cara memecah module, materi berikutnya yang penting dipelajari adalah Lifecycle dan Hook seperti useEffect untuk menjalankan kode saat component dirender atau ketika data berubah.",
        },
    ],
};

export default article5;