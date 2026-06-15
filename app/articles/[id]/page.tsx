// app/articles/[id]/page.tsx
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ZoomableImage from "../../components/ZoomableImage";
import { articles } from "../../data/articles";
import { notFound } from "next/navigation";

// Definisikan tipe blok artikel dengan union
type ArticleBlock =
    | { type: "text"; value: string }
    | { type: "code"; value: string }
    | { type: "image"; src: string; alt: string };

type Article = {
    id: number;
    title: string;
    date: string;
    content: ArticleBlock[];
};

export default async function ArticleDetail( {
    params,
}: {
    params: Promise<{ id: string }>;
} )
{
    const { id } = await params;

    const article: Article | undefined = articles.find(
        ( item ) => item.id === Number( id )
    );

    if ( !article ) return notFound();

    return (
        <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-black">
            <Header />

            <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
                <article className="rounded-xl bg-white p-6 shadow-sm dark:bg-zinc-900">
                    {/* Title */ }
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                        { article.title }
                    </h1>

                    {/* Date */ }
                    <p className="mt-2 text-sm text-zinc-500">{ article.date }</p>

                    {/* Content */ }
                    <div className="mt-6 space-y-6">
                        { article.content.map( ( block, index ) =>
                        {
                            const key = `${ block.type }-${ index }`;

                            switch ( block.type )
                            {
                                case "text":
                                    return (
                                        <p
                                            key={ key }
                                            className="leading-relaxed text-zinc-700 dark:text-zinc-300"
                                        >
                                            { block.value }
                                        </p>
                                    );

                                case "code":
                                    return (
                                        <pre
                                            key={ key }
                                            className="overflow-x-auto rounded-lg border border-zinc-700 bg-[#0d1117] p-4 text-sm text-white"
                                        >
                                            <code>{ block.value }</code>
                                        </pre>
                                    );

                                case "image":
                                    return (
                                        <ZoomableImage
                                            key={ key }
                                            src={ block.src }
                                            alt={ block.alt }
                                        />
                                    );

                                default:
                                    return null;
                            }
                        } ) }
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
