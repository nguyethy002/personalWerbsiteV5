import { PICTURE } from "./picture";

// Turns a post's plain text into headings, paragraphs and code blocks.
// Posts pasted from a chat carry "ts / Copy / Edit" above each code sample;
// those three lines mark where code starts and are not shown.

type Block = { kind: "heading" | "text" | "item" | "code" | "picture"; text: string; src?: string };

const LANG = /^(tsx?|jsx?|json|html|css|scss|sass|bash|sh|python|py|sql|cpp)$/i;
// Code has no closing mark, so it ends at the first unindented line that
// reads like a sentence, a numbered title, or starts with an emoji.
const PROSE = /^(\p{Extended_Pictographic}|\d+\.\s|[A-Z]\w*\s+\w+)/u;
const TICK = /^✅/;

const isCodeStart = (lines: string[], i: number) =>
  LANG.test(lines[i]?.trim() ?? "") &&
  lines[i + 1]?.trim() === "Copy" &&
  lines[i + 2]?.trim() === "Edit";

const toBlocks = (content: string): Block[] => {
  const lines = content.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    if (isCodeStart(lines, i)) {
      i += 3;
      const code: string[] = [];
      while (
        i < lines.length &&
        !PROSE.test(lines[i]) &&
        !isCodeStart(lines, i)
      )
        code.push(lines[i++]);
      blocks.push({ kind: "code", text: code.join("\n").trimEnd() });
      continue;
    }
    const text = lines[i].trim();
    const picture = text.match(PICTURE);
    if (picture) {
      blocks.push({ kind: "picture", text: picture[1], src: picture[2] });
      i++;
      continue;
    }
    const next = lines[i + 1]?.trim();
    // a short line with something right under it is a heading
    const heading = !!next && text.length < 80 && !/[.:;,]$/.test(text);
    if (text)
      blocks.push({
        kind: heading ? "heading" : TICK.test(text) ? "item" : "text",
        text,
      });
    i++;
  }
  return blocks;
};

const PostBody = ({ content }: { content: string }) => (
  <div className="blog-post-body">
    {toBlocks(content).map(({ kind, text, src }, i) => {
      if (kind === "picture")
        return (
          <figure key={i}>
            <img src={src} alt={text} loading="lazy" />
            <figcaption>{text}</figcaption>
          </figure>
        );
      if (kind === "heading") return <h2 key={i}>{text}</h2>;
      if (kind === "code")
        return (
          <pre key={i} tabIndex={0}>
            <code>{text}</code>
          </pre>
        );
      return (
        <p key={i} className={kind === "item" ? "is-item" : undefined}>
          {text}
        </p>
      );
    })}
  </div>
);

export default PostBody;
