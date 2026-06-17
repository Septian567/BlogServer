import type { Article } from "./types";

const article3: Article = {
    id: 3,
    title: "Mengenal Props di React JS",
    date: "17/06/2026",
    content: [
        {
            type: "text",
            value:
                "Props (Properties) adalah cara React mengirim data dari parent component ke child component. Dengan props, component menjadi lebih fleksibel dan dapat digunakan kembali dengan data yang berbeda.",
        },
        {
            type: "text",
            value:
                "Props dikirim saat component dipanggil menggunakan atribut seperti pada HTML.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function App() {
    return <Welcome name="Budi" />;
}`,
        },
        {
            type: "text",
            value:
                "Data yang dikirim melalui props dapat diterima sebagai parameter pada function component.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Welcome(props) {
    return <h1>Halo, {props.name}</h1>;
}`,
        },
        {
            type: "text",
            value:
                "Saat component dijalankan, nilai props.name akan berisi data yang dikirim dari parent component.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function App() {
    return <Welcome name="Budi" />;
}

// Output:
// Halo, Budi`,
        },
        {
            type: "text",
            value:
                "Props juga dapat langsung di-destructuring agar kode lebih ringkas dan mudah dibaca.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Welcome({ name }) {
    return <h1>Halo, {name}</h1>;
}`,
        },
        {
            type: "text",
            value:
                "Sebuah component dapat menerima lebih dari satu props sekaligus.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function User({ name, age }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Umur: {age} tahun</p>
        </div>
    );
}

function App() {
    return <User name="Siti" age={20} />;
}`,
        },
        {
            type: "text",
            value:
                "Props tidak hanya berupa string, tetapi juga dapat berupa angka, boolean, array, object, bahkan function.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Product({ name, price }) {
    return (
        <p>
            {name} - Rp{price}
        </p>
    );
}

function App() {
    return (
        <Product
            name="Keyboard"
            price={250000}
        />
    );
}`,
        },
        {
            type: "text",
            value:
                "Props bersifat read-only, artinya child component tidak boleh mengubah nilai props yang diterimanya.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Counter({ count }) {
    // Jangan lakukan ini
    count = count + 1;

    return <p>{count}</p>;
}`,
        },
        {
            type: "text",
            value:
                "Jika ingin mengubah data, gunakan State. Props hanya digunakan untuk menerima data dari component lain.",
        },
        {
            type: "text",
            value:
                "Props juga dapat digunakan untuk mengirim function dari parent ke child component.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Button({ onClick }) {
    return (
        <button onClick={onClick}>
            Klik Saya
        </button>
    );
}

function App() {
    function handleClick() {
        alert("Button diklik");
    }

    return (
        <Button onClick={handleClick} />
    );
}`,
        },
        {
            type: "text",
            value:
                "Dengan props, satu component dapat digunakan berulang kali dengan data yang berbeda tanpa membuat component baru.",
        },
        {
            type: "code",
            language: "javascript",
            value: `function Card({ title }) {
    return <h2>{title}</h2>;
}

function App() {
    return (
        <div>
            <Card title="Artikel React" />
            <Card title="Artikel JavaScript" />
            <Card title="Artikel TypeScript" />
        </div>
    );
}`,
        },
        {
            type: "text",
            value:
                "Props merupakan konsep penting dalam React karena memungkinkan komunikasi data antar component secara terstruktur.",
        },
        {
            type: "text",
            value:
                "Setelah memahami Props, materi berikutnya yang perlu dipelajari adalah State untuk mengelola data yang dapat berubah dan membuat tampilan menjadi interaktif.",
        },
    ],
};

export default article3;