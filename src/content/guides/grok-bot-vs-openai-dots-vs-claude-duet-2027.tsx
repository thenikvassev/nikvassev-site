import type { ReactNode } from "react";
import Image from "next/image";
import { GuideReveal } from "@/components/GuideReveal";
import { guideSource as source } from "@/content/guides/grok-bot-vs-openai-dots-vs-claude-duet-2027.source";
import { keepLastWordsTogether, shapeLine } from "@/lib/shape-line";

const SITE = "https://nikvassev.com";

type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "link"; text: string; href: string };

type Paragraph = { type: "p"; text: string };
type Heading = { type: "h2"; text: string };
type ListBlock = { type: "ul" | "ol"; items: string[] };
type TableBlock = { type: "table"; headers: string[]; rows: string[][] };
type FigureBlock = { type: "figure"; key: string };
type Block = Paragraph | Heading | ListBlock | TableBlock | FigureBlock;

type FigureSpec = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

const FIGURES: Record<string, FigureSpec> = {
  "ai-agents-comparison-2027": {
    src: "/images/ai-agents-comparison-2027.png",
    alt: "Comparison graphic titled Grok Bot vs. Dots vs. Claude Duet: The 2027 AI Agent Map, with three columns covering how each always-on agent works, what sets it apart, and where it falls short",
    width: 3600,
    height: 3090,
    caption: "Grok Bot vs. Dots vs. Claude Duet: The 2027 AI Agent Map",
  },
};

function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeHref(href: string): string {
  if (href.startsWith(SITE)) {
    return href.slice(SITE.length) || "/";
  }
  return href;
}

function parseInlines(input: string): Inline[] {
  const parts: Inline[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let cursor = 0;
  for (const match of input.matchAll(re)) {
    const index = match.index ?? 0;
    if (index > cursor) {
      parts.push({ type: "text", text: input.slice(cursor, index) });
    }
    if (match[1] != null) {
      parts.push({ type: "strong", text: match[1] });
    } else {
      parts.push({ type: "link", text: match[2], href: match[3] });
    }
    cursor = index + match[0].length;
  }
  if (cursor < input.length) {
    parts.push({ type: "text", text: input.slice(cursor) });
  }
  return parts;
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function parseTable(lines: string[]): TableBlock {
  const rows = lines.map(splitRow).filter((cells) => !cells.every((cell) => /^:?-+:?$/.test(cell)));
  const [headers, ...body] = rows;
  return { type: "table", headers, rows: body };
}

function parseBlocks(md: string): Block[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("# ") || line.startsWith("Meta description:") || line.trim() === "") {
      i += 1;
      continue;
    }
    if (line.startsWith("!figure:")) {
      blocks.push({ type: "figure", key: line.slice(8).trim() });
      i += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      i += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i += 1;
      }
      blocks.push(parseTable(tableLines));
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("## ") &&
      !lines[i].startsWith("!figure:") &&
      !lines[i].startsWith("|") &&
      !lines[i].startsWith("- ") &&
      !/^\d+\.\s/.test(lines[i])
    ) {
      para.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "p", text: para.join(" ") });
  }

  return blocks;
}

function renderInlines(text: string): ReactNode[] {
  const parts = parseInlines(text);
  return parts.map((part, index) => {
    const next = parts[index + 1];
    if (part.type === "strong") {
      return <strong key={index}>{shapeLine(part.text)}</strong>;
    }
    if (part.type === "link") {
      const href = normalizeHref(part.href);
      const external = href.startsWith("http");
      return (
        <a
          key={index}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {shapeLine(part.text)}
        </a>
      );
    }
    let value = part.text;
    if (next && /(?:^|\s)\S{1,3}\s*$/.test(value)) {
      value = value.replace(/\s+$/, "\u00A0");
      if (!value.endsWith("\u00A0")) value = `${value}\u00A0`;
    }
    return <span key={index}>{shapeLine(value)}</span>;
  });
}

function Figure({ figureKey }: { figureKey: string }) {
  const fig = FIGURES[figureKey];
  if (!fig) return null;
  return (
    <figure className="guide-figure">
      <div className="guide-figure-frame">
        <Image
          src={fig.src}
          alt={fig.alt}
          width={fig.width}
          height={fig.height}
          sizes="100vw"
          unoptimized
        />
      </div>
      {fig.caption ? (
        <figcaption>{keepLastWordsTogether(fig.caption, 4)}</figcaption>
      ) : null}
    </figure>
  );
}

function GuideTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="guide-facts guide-compare-four prose-nik">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th scope="col" key={`${header}-${index}`}>
                  {header || "\u00A0"}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th scope="row" key={`${row[0]}-${index}`}>
                      {keepLastWordsTogether(cell, 3)}
                    </th>
                  ) : (
                    <td data-col={headers[index]} key={`${row[0]}-${index}`}>
                      {keepLastWordsTogether(cell, 3)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function renderBlock(block: Block, index: number) {
  if (block.type === "p") {
    return <p key={index}>{renderInlines(keepLastWordsTogether(block.text, 3))}</p>;
  }
  if (block.type === "ul" || block.type === "ol") {
    const Tag = block.type;
    return (
      <Tag className="guide-tick-list" key={index}>
        {block.items.map((item) => (
          <li key={item}>{renderInlines(keepLastWordsTogether(item, 3))}</li>
        ))}
      </Tag>
    );
  }
  if (block.type === "table") {
    return <GuideTable key={index} headers={block.headers} rows={block.rows} />;
  }
  if (block.type === "figure") {
    return <Figure key={index} figureKey={block.key} />;
  }
  return null;
}

const blocks = parseBlocks(source);

export function GuideBody() {
  const groups: { title?: string; blocks: Block[] }[] = [{ blocks: [] }];
  for (const block of blocks) {
    if (block.type === "h2") {
      groups.push({ title: block.text, blocks: [] });
    } else {
      groups[groups.length - 1].blocks.push(block);
    }
  }

  return (
    <>
      {groups.map((group, index) => {
        if (!group.title) {
          return (
            <GuideReveal className="guide-opening" key="opening">
              {group.blocks.map(renderBlock)}
            </GuideReveal>
          );
        }
        const id = headingId(group.title);
        const kicker = String(index).padStart(2, "0");
        return (
          <GuideReveal key={id}>
            <section className="guide-section" aria-labelledby={id}>
              <p className="guide-kicker">{kicker}</p>
              <h2 id={id}>{keepLastWordsTogether(group.title, 3)}</h2>
              {group.blocks.map(renderBlock)}
            </section>
          </GuideReveal>
        );
      })}
    </>
  );
}
