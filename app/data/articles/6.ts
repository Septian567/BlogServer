import type { Article } from "./types";

const article6: Article = {
    id: 6,
    title: "Struktur Proyek Next.js yang Ideal",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Saat membangun aplikasi Next.js, struktur folder yang rapi sangat penting agar kode mudah dikelola, terutama ketika jumlah halaman, component, dan fitur terus bertambah.",
        },
        {
            type: "text",
            value:
                "Tidak ada satu struktur yang wajib digunakan, tetapi ada beberapa pola yang umum dipakai dalam project Next.js modern.",
        },
        {
            type: "text",
            value:
                "Untuk project kecil yang hanya memiliki satu halaman, struktur folder biasanya cukup sederhana.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
└── app /
    ├── layout.tsx
    └── page.tsx`,
        },
        {
            type: "text",
            value:
                "Folder app berisi halaman dan routing. File page.tsx adalah halaman utama, sedangkan layout.tsx digunakan sebagai layout yang membungkus seluruh halaman.",
        },
        {
            type: "text",
            value:
                "Ketika project mulai memiliki banyak halaman, setiap halaman biasanya dibuat dalam folder tersendiri.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
└── app /
    ├── page.tsx
    ├── about /
    │   └── page.tsx
    ├── contact /
    │   └── page.tsx
    └── products /
        └── page.tsx`,
        },
        {
            type: "text",
            value:
                "Struktur di atas akan menghasilkan route /, /about, /contact, dan /products secara otomatis.",
        },
        {
            type: "text",
            value:
                "Ketika jumlah component semakin banyak, sebaiknya component dipindahkan ke folder khusus agar tidak bercampur dengan halaman.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
├── app /
└── components /
    ├── Header.tsx
    ├── Footer.tsx
    └── Button.tsx`,
        },
        {
            type: "text",
            value:
                "Folder components biasanya berisi component yang dapat digunakan kembali di berbagai halaman.",
        },
        {
            type: "text",
            value:
                "Custom Hook juga sebaiknya ditempatkan pada folder khusus agar mudah ditemukan.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
├── app /
├── components /
└── hooks /
    ├── useCounter.ts
    ├── useTheme.ts
    └── useUser.ts`,
        },
        {
            type: "text",
            value:
                "Folder hooks digunakan untuk menyimpan custom hook yang berisi logika yang dapat digunakan oleh banyak component.",
        },
        {
            type: "text",
            value:
                "Aset statis seperti gambar, icon, dan file lainnya biasanya disimpan di folder public.",
        },
        {
            type: "code",
            language: "text",
            value: `public /
├── images /
│   ├── banner.jpg
│   └── logo.png
├── icons /
│   └── search.svg
└── favicon.ico`,
        },
        {
            type: "text",
            value:
                "Semua file dalam folder public dapat diakses langsung melalui URL aplikasi.",
        },
        {
            type: "code",
            language: "javascript",
            value: `< img
src = "/images/logo.png"
alt = "Logo"
    /> `,
        },
        {
            type: "text",
            value:
                "Untuk project yang lebih besar, biasanya dibuat folder khusus untuk utility function.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
└── lib /
    ├── api.ts
    ├── fetcher.ts
    └── formatDate.ts`,
        },
        {
            type: "text",
            value:
                "Folder lib sering digunakan untuk helper, konfigurasi API, formatter, dan berbagai fungsi pendukung lainnya.",
        },
        {
            type: "text",
            value:
                "Jika aplikasi menggunakan TypeScript, tipe data juga biasanya dipisahkan ke folder khusus.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
└── types /
    ├── user.ts
    ├── product.ts
    └── article.ts`,
        },
        {
            type: "text",
            value:
                "Dengan memisahkan tipe data, kode menjadi lebih konsisten dan mudah digunakan kembali.",
        },
        {
            type: "text",
            value:
                "Folder styles dapat digunakan untuk menyimpan file CSS global atau styling tambahan.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
└── styles /
    ├── globals.css
    └── article.css`,
        },
        {
            type: "text",
            value:
                "Berikut contoh struktur yang cukup ideal untuk sebagian besar project Next.js skala kecil hingga menengah.",
        },
        {
            type: "code",
            language: "text",
            value: `src /
├── app /
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about /
│   │   └── page.tsx
│   ├── blog /
│   │   ├── page.tsx
│   │   └──[slug] /
│   │       └── page.tsx
│   └── contact /
│       └── page.tsx
│
├── components /
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── Button.tsx
│
├── hooks /
│   ├── useTheme.ts
│   └── useCounter.ts
│
├── lib /
│   ├── api.ts
│   └── formatDate.ts
│
├── types /
│   ├── article.ts
│   └── user.ts
│
└── styles /
    └── globals.css

public /
├── images /
├── icons /
└── favicon.ico`,
        },
        {
            type: "text",
            value:
                "Struktur tersebut sudah cukup untuk menangani banyak halaman, component yang dapat digunakan kembali, custom hook, aset statis, helper function, dan tipe data tanpa membuat project menjadi berantakan.",
        },
        {
            type: "text",
            value:
                "Seiring bertambahnya ukuran aplikasi, struktur folder dapat disesuaikan dengan kebutuhan tim, namun prinsip utamanya tetap sama yaitu memisahkan halaman, component, hook, aset, dan logika aplikasi agar kode mudah dipahami dan dirawat.",
        },
    ],
};

export default article6;

