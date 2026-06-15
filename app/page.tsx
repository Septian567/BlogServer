import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { articles } from "./data/articles";

export default function Home()
{
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-black">
      <Header />

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-zinc-900">
          <h2 className="mb-5 text-xl font-semibold text-zinc-900 dark:text-white">
            Daftar Artikel
          </h2>

          <div className="space-y-3">
            { articles.map( ( article ) => (
              <Link
                key={ article.id }
                href={ `/articles/${ article.id }` }
                className="block rounded-lg border border-zinc-200 p-4 transition hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-base font-medium text-zinc-900 dark:text-white sm:text-lg">
                    { article.id }. { article.title }
                  </h3>

                  <span className="text-sm text-zinc-500">
                    { article.date }
                  </span>
                </div>
              </Link>
            ) ) }
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}