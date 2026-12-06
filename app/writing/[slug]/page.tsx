import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { articles } from "@/lib/articles";
import { Eyebrow } from "@/components/common";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Note unavailable" };
  return {
    title: article.title,
    description: article.summary,
    robots: { index: article.status === "Published" },
  };
}

function CodeBlock({ source, language }: { source: string; language: string }) {
  const tokens =
    language === "TypeScript"
      ? source.split(
          /("[^"\n]*"|\b(?:function|typeof|const|return|if|null|unknown|string)\b)/g,
        )
      : [source];
  return (
    <div className="code-block">
      <div>{language}</div>
      <pre>
        <code>
          {tokens.map((text, index) => {
            if (index % 2 === 0) return text;
            if (text.startsWith('"')) return <em key={index}>{text}</em>;
            if (text === "unknown" || text === "string")
              return <i key={index}>{text}</i>;
            return <b key={index}>{text}</b>;
          })}
        </code>
      </pre>
    </div>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  return (
    <article className="page-pad reading">
      <Link href="/writing" className="return-link">
        <ChevronLeft size={15} />
        Technical notes
      </Link>
      <Eyebrow>
        {article.status} / {article.category}
      </Eyebrow>
      <h1>{article.title}</h1>
      <p className="lede">{article.summary}</p>
      {article.sections.map((s) => (
        <Fragment key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.body}</p>
          {s.code && <CodeBlock {...s.code} />}
        </Fragment>
      ))}
    </article>
  );
}
