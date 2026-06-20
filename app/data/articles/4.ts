import type { Article } from "./types";

const article4: Article = {
    id: 4,
    title: "Website dengan Backend dan Data Dinamis",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Dalam website modern, data tidak hanya disimpan di frontend, tetapi juga di backend. Backend bertugas mengelola data, menyimpan ke database, dan mengirimkan data ke frontend ketika dibutuhkan.",
        },
        {
            type: "text",
            value:
                "Frontend (React, Vue, atau framework lain) akan menampilkan data yang berasal dari backend melalui API.",
        },
        {
            type: "code",
            language: "text",
            value: `Frontend (Browser)
    ↓ Request (API)
Backend Server
    ↓
Database
    ↓ Response (JSON)
Frontend`,
        },
        {
            type: "text",
            value:
                "Backend biasanya dibuat menggunakan teknologi seperti Node.js, Express, Laravel, Django, atau Spring Boot.",
        },
        {
            type: "text",
            value:
                "Frontend akan mengambil data dari backend menggunakan HTTP request seperti GET, POST, PUT, dan DELETE.",
        },
        {
            type: "code",
            language: "javascript",
            value: `fetch("https://api.example.com/users")
    .then((res) => res.json())
    .then((data) => console.log(data));`,
        },
        {
            type: "text",
            value:
                "Data yang dikirim dari backend biasanya dalam format JSON agar mudah digunakan oleh frontend.",
        },
        {
            type: "code",
            language: "json",
            value: `{
    "name": "Budi",
    "age": 20,
    "isLogin": true
}`,
        },
        {
            type: "text",
            value:
                "Frontend dapat menyimpan data sementara dari backend agar tidak perlu mengambil ulang setiap saat. Konsep ini mirip dengan state di React, tetapi dalam konteks aplikasi web secara umum.",
        },
        {
            type: "text",
            value:
                "Contohnya, data user yang sudah diambil dari backend bisa disimpan di memory aplikasi sementara agar tampilan lebih cepat.",
        },
        {
            type: "code",
            language: "javascript",
            value: `let userData = null;

async function getUser() {
    const response = await fetch("/api/user");
    userData = await response.json();
}

getUser();`,
        },
        {
            type: "text",
            value:
                "Backend juga bertanggung jawab untuk mengelola perubahan data, seperti menambah, mengubah, atau menghapus data di database.",
        },
        {
            type: "code",
            language: "text",
            value: `Contoh operasi backend:
- GET    → mengambil data
- POST   → menambah data
- PUT    → mengubah data
- DELETE → menghapus data`,
        },
        {
            type: "text",
            value:
                "Ketika pengguna melakukan aksi di frontend, seperti klik tombol atau mengisi form, data akan dikirim ke backend untuk diproses.",
        },
        {
            type: "code",
            language: "javascript",
            value: `fetch("/api/user", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        name: "Budi",
        age: 20,
    }),
});`,
        },
        {
            type: "text",
            value:
                "Backend kemudian akan menyimpan data tersebut ke database dan mengembalikan response ke frontend.",
        },
        {
            type: "text",
            value:
                "Dengan adanya backend, website menjadi lebih dinamis karena data dapat berubah sesuai interaksi pengguna dan tersimpan secara permanen.",
        },
        {
            type: "text",
            value:
                "Perbedaan utama frontend dan backend adalah frontend bertugas menampilkan data, sedangkan backend bertugas mengelola dan menyediakan data.",
        },
        {
            type: "text",
            value:
                "Contoh sederhana alur kerja website dengan backend:",
        },
        {
            type: "code",
            language: "text",
            value: `User → Klik tombol
    ↓
Frontend → Kirim request ke backend
    ↓
Backend → Proses data
    ↓
Database → Simpan / ambil data
    ↓
Backend → Kirim response
    ↓
Frontend → Tampilkan data`,
        },
        {
            type: "text",
            value:
                "Setelah memahami konsep backend dan komunikasi dengan frontend, langkah berikutnya adalah mempelajari REST API dan authentication untuk membuat aplikasi yang lebih kompleks dan aman.",
        },
    ],
};

export default article4;