export type ArticleBlock =
    | { type: "text"; value: string }
    | { type: "code"; value: string; language: string }
    | { type: "image"; src: string; alt: string };

export type Article = {
    id: number;
    title: string;
    date: string;
    content: ArticleBlock[];
};
