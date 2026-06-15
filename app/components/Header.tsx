"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header()
{
    const pathname = usePathname();

    const isHome = pathname === "/";

    return (
        <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-5 sm:px-6">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
                        Blog1 - React Js
                    </h1>
                </div>

                { !isHome && (
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        ← Kembali
                    </Link>
                ) }
            </div>
        </header>
    );
}