import type { Article } from "./types";

const article2: Article = {
    id: 2,
    title: "Mengenal Component di React JS",
    date: "15/06/2026",
    content: [
        {
            type: "text",
            value:
                "Component adalah bagian dasar dalam React. Semua tampilan di React dibuat menggunakan component agar kode lebih rapi, mudah dikelola, dan bisa digunakan kembali.",
        },
        {
            type: "text",
            value:
                "Component biasanya dibuat menggunakan function yang mengembalikan JSX.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Header() {
    return <h1>Selamat Datang</h1>;
}`,
        },
        {
            type: "text",
            value:
                "Agar bisa digunakan di file lain, component dapat diekspor menggunakan export default.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Header() {
    return <h1>Selamat Datang</h1>;
}

export default Header;`,
        },
        {
            type: "text",
            value:
                "Untuk menggunakan component yang sudah dibuat, lakukan import terlebih dahulu lalu panggil seperti tag HTML.",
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
                "Nama component harus diawali huruf besar (PascalCase). Jika menggunakan huruf kecil, React akan menganggapnya sebagai tag HTML biasa.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function UserProfile() {
    return <h2>Profil Pengguna</h2>;
}`,
        },
        {
            type: "text",
            value:
                "Satu component dapat berisi component lain. Konsep ini disebut nested component.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Header() {
    return <h1>Website Saya</h1>;
}

function App() {
    return (
        <div>
            <Header />
            <p>Konten utama website</p>
        </div>
    );
}`,
        },
        {
            type: "text",
            value:
                "Component dapat digunakan berkali-kali tanpa menulis ulang kode yang sama.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Button() {
    return <button>Klik Saya</button>;
}

function App() {
    return (
        <div>
            <Button />
            <Button />
            <Button />
        </div>
    );
}`,
        },
        {
            type: "text",
            value:
                "Keuntungan menggunakan component adalah kode menjadi lebih terstruktur, mudah dibaca, mudah dirawat, dan dapat digunakan kembali di banyak halaman.",
        },
        {
            type: "text",
            value:
                "Setelah memahami component, materi berikutnya yang wajib dipelajari adalah Props untuk mengirim data antar component dan State untuk mengelola data yang berubah.",
        },
    ],
};

export default article2;