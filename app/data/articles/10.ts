import type { Article } from "./types";

const article10: Article = {
    id: 10,
    title: "Arsitektur Proyek Next.js",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Arsitektur proyek Next.js adalah cara struktur folder dan komponen diatur agar aplikasi mudah dikembangkan, scalable, dan mudah dipelihara.",
        },
        {
            type: "text",
            value:
                "Next.js modern (App Router) menggunakan pendekatan berbasis folder yang merepresentasikan routing secara langsung, sehingga setiap folder dapat menjadi sebuah halaman atau layout.",
        },
        {
            type: "text",
            value:
                "Struktur dasar proyek Next.js biasanya terdiri dari beberapa folder utama seperti app, components, lib, hooks, dan public.",
        },
        {
            type: "code",
            language: "text",
            value: `project-root
├── app
├── components
├── lib
├── hooks
├── services
├── styles
├── public
└── types`,
        },
        {
            type: "text",
            value:
                "Folder app digunakan untuk routing, layout, dan halaman utama aplikasi. Setiap folder di dalam app dapat menjadi route otomatis.",
        },
        {
            type: "text",
            value:
                "Di dalam folder app, biasanya terdapat file layout.tsx, page.tsx, dan file pendukung lain seperti loading.tsx atau error.tsx.",
        },
        {
            type: "code",
            language: "text",
            value: `app
├── layout.tsx
├── page.tsx
├── loading.tsx
├── error.tsx
└── dashboard
    ├── layout.tsx
    └── page.tsx`,
        },
        {
            type: "text",
            value:
                "Folder components digunakan untuk menyimpan komponen UI yang dapat digunakan kembali di berbagai halaman.",
        },
        {
            type: "text",
            value:
                "Komponen biasanya dibagi menjadi dua kategori yaitu UI Components (button, input, card) dan Feature Components (navbar, sidebar, footer).",
        },
        {
            type: "code",
            language: "text",
            value: `components
├── ui
│   ├── Button.tsx
│   ├── Input.tsx
│   └── Card.tsx
└── layout
    ├── Navbar.tsx
    ├── Sidebar.tsx
    └── Footer.tsx`,
        },
        {
            type: "text",
            value:
                "Folder lib biasanya digunakan untuk menyimpan helper, utilitas, atau konfigurasi seperti koneksi database dan fungsi reusable.",
        },
        {
            type: "text",
            value:
                "Folder services digunakan untuk memisahkan logic API request agar tidak bercampur dengan komponen UI.",
        },
        {
            type: "code",
            language: "text",
            value: `services
├── auth.service.ts
├── user.service.ts
└── product.service.ts`,
        },
        {
            type: "text",
            value:
                "Folder hooks digunakan untuk custom React hooks yang berisi logic reusable seperti useAuth, useFetch, atau useDebounce.",
        },
        {
            type: "text",
            value:
                "Folder public digunakan untuk menyimpan aset statis seperti gambar, favicon, dan file yang dapat diakses langsung melalui URL.",
        },
        {
            type: "text",
            value:
                "Folder styles digunakan untuk menyimpan global CSS atau konfigurasi styling seperti Tailwind atau SCSS.",
        },
        {
            type: "text",
            value:
                "Folder types digunakan untuk menyimpan definisi TypeScript agar struktur data lebih konsisten dan mudah dikelola.",
        },
        {
            type: "text",
            value:
                "Dalam arsitektur Next.js modern, konsep penting lainnya adalah pemisahan Server Component dan Client Component.",
        },
        {
            type: "text",
            value:
                "Server Component digunakan untuk rendering di server, sedangkan Client Component digunakan untuk interaksi seperti event handler dan state.",
        },
        {
            type: "code",
            language: "tsx",
            value: `"use client";

import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            Count: {count}
        </button>
    );
}`,
        },
        {
            type: "text",
            value:
                "Next.js juga mendukung arsitektur API Layer menggunakan Route Handlers di dalam folder app/api.",
        },
        {
            type: "code",
            language: "text",
            value: `app/api/users/route.ts`,
        },
        {
            type: "text",
            value:
                "Dengan struktur ini, backend sederhana dapat dibangun langsung dalam satu project tanpa perlu server terpisah.",
        },
        {
            type: "text",
            value:
                "Arsitektur yang baik dalam Next.js biasanya mengikuti prinsip separation of concerns, yaitu memisahkan UI, business logic, dan data layer.",
        },
        {
            type: "text",
            value:
                "Contoh arsitektur sederhana Next.js modern dapat digambarkan sebagai berikut:",
        },
        {
            type: "code",
            language: "text",
            value: `UI Layer (components)
        ↓
Page Layer (app)
        ↓
Service Layer (services)
        ↓
Data Layer (API / Database)`,
        },
        {
            type: "text",
            value:
                "Dengan arsitektur yang rapi, proyek Next.js akan lebih mudah dikembangkan, diuji, dan diskalakan untuk kebutuhan aplikasi besar.",
        },
    ],
};

export default article10;