import Link from "next/link";

export default function ArticleCard({ category, title, text }) {
  return (
    <article className="py-6">
      <p className="border-l-2 border-zinc-200 pl-3 text-sm text-zinc-400 dark:border-zinc-600 dark:text-zinc-500">
        {category}
      </p>
      <h2 className="mt-3 text-base font-semibold text-zinc-800 dark:text-zinc-100">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {text}
      </p>
      <Link
        href="/projects"
        className="mt-3 inline-block text-sm font-medium text-teal-500"
      >
        View project work ›
      </Link>
    </article>
  );
}
