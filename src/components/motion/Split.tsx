import type { ElementType } from "react";

type Props = {
  /** Wrap words in **double asterisks** to colour them green. */
  text: string;
  as?: ElementType;
  className?: string;
};

/**
 * Headline rendered as masked words. Choreo slides each word up out of its
 * mask on scroll; without JS it is plain, readable, indexable text.
 */
export default function Split({ text, as: Tag = "h2", className = "" }: Props) {
  const words: { w: string; hot: boolean }[] = [];
  for (const chunk of text.split(/(\*\*[^*]+\*\*)/g)) {
    const hot = chunk.startsWith("**");
    for (const w of (hot ? chunk.slice(2, -2) : chunk).split(/\s+/)) if (w) words.push({ w, hot });
  }
  return (
    <Tag data-split className={className}>
      {words.map((t, i) => (
        <span key={i}>
          <span className="split-line">
            <span className={t.hot ? "text-hot" : undefined}>
              {t.w}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
