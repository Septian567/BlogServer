import type { Article } from "./types";

const article4: Article = {
    id: 4,
    title: "Mengenal State di React JS",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "State adalah data yang disimpan di dalam component dan dapat berubah seiring waktu. Ketika state berubah, React akan otomatis memperbarui tampilan yang menggunakan data tersebut.",
        },
        {
            type: "text",
            value:
                "Untuk membuat state pada function component, React menyediakan Hook bernama useState.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return <h1>{count}</h1>;
}`,
        },
        {
            type: "text",
            value:
                "useState mengembalikan dua nilai, yaitu state saat ini dan function untuk mengubah state tersebut.",
        },
        {
            type: "code",
            language: "javascript",
            value: `const [count, setCount] = useState(0);

// count => nilai state
// setCount => function untuk mengubah state`,
        },
        {
            type: "text",
            value:
                "Nilai awal state ditentukan melalui parameter useState. Pada contoh sebelumnya, nilai awal count adalah 0.",
        },
        {
            type: "text",
            value:
                "Untuk mengubah state, gunakan function setter yang diberikan oleh useState.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(1)}>
            Ubah Nilai
        </button>
    );
}`,
        },
        {
            type: "text",
            value:
                "Ketika state berubah, React akan melakukan render ulang component sehingga tampilan selalu sesuai dengan data terbaru.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>{count}</h1>

            <button
                onClick={() => setCount(count + 1)}
            >
                Tambah
            </button>
        </div>
    );
}`,
        },
        {
            type: "text",
            value:
                "State dapat menyimpan berbagai tipe data seperti string, number, boolean, array, maupun object.",
        },
        {
            type: "code",
            language: "javascript",
            value: `const [name, setName] = useState("Budi");
const [age, setAge] = useState(20);
const [isLogin, setIsLogin] = useState(false);`,
        },
        {
            type: "text",
            value:
                "State string sering digunakan untuk menyimpan data dari input pengguna.",
        },
        {
            type: "code",
            language: "javascript",
            value: `import { useState } from "react";

function Form() {
    const [name, setName] = useState("");

    return (
        <input
            type="text"
            value={name}
            onChange={(e) =>
                setName(e.target.value)
            }
        />
    );
}`,
        },
        {
            type: "text",
            value:
                "Saat mengubah state berdasarkan nilai sebelumnya, gunakan callback function agar hasilnya lebih aman.",
        },
        {
            type: "code",
            language: "javascript",
            value: `setCount((prevCount) => {
    return prevCount + 1;
});`,
        },
        {
            type: "text",
            value:
                "State yang berupa object harus diperbarui dengan menyalin data lama terlebih dahulu menggunakan spread operator.",
        },
        {
            type: "code",
            language: "javascript",
            value: `const [user, setUser] = useState({
    name: "Budi",
    age: 20,
});

setUser({
    ...user,
    age: 21,
});`,
        },
        {
            type: "text",
            value:
                "Begitu juga dengan array, sebaiknya membuat array baru saat memperbarui state.",
        },
        {
            type: "code",
            language: "javascript",
            value: `const [items, setItems] = useState([
    "Laptop",
    "Mouse",
]);

setItems([
    ...items,
    "Keyboard",
]);`,
        },
        {
            type: "text",
            value:
                "Perbedaan utama Props dan State adalah Props dikirim dari component lain dan tidak boleh diubah oleh penerima, sedangkan State dimiliki dan dikelola oleh component itu sendiri.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Profile({ name }) {
    const [age, setAge] = useState(20);

    return (
        <div>
            <p>Nama: {name}</p>
            <p>Umur: {age}</p>
        </div>
    );
}`,
        },
        {
            type: "text",
            value:
                "State adalah konsep penting yang membuat aplikasi React menjadi interaktif karena data dapat berubah berdasarkan aksi pengguna.",
        },
        {
            type: "text",
            value:
                "Setelah memahami State, materi berikutnya yang perlu dipelajari adalah Event Handling untuk menangani interaksi pengguna seperti klik tombol, input form, dan berbagai event lainnya.",
        },
    ],
};

export default article4;