// ============================================================================
// UI Layer support — markdown renderer
// The response generator emits light markdown (**bold**, `code`,
// [text](url), "- " lists). This renders that into React nodes without
// pulling in an external markdown library — keeps the assistant 100% free
// and dependency-free.
// ============================================================================

import React from "react";

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  const pushFormatted = (segment: string, keySeed: string) => {
    const parts = segment.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
    parts.forEach((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        nodes.push(
          React.createElement(
            "strong",
            { key: `${keySeed}-b-${i}`, className: "font-semibold text-white" },
            part.slice(2, -2)
          )
        );
      } else if (part.startsWith("`") && part.endsWith("`")) {
        nodes.push(
          React.createElement(
            "code",
            { key: `${keySeed}-c-${i}`, className: "rounded bg-zinc-700 px-1.5 py-0.5 text-xs" },
            part.slice(1, -1)
          )
        );
      } else if (part) {
        nodes.push(part);
      }
    });
  };

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      pushFormatted(text.slice(lastIndex, match.index), `${keyPrefix}-pre-${idx}`);
    }
    nodes.push(
      React.createElement(
        "a",
        {
          key: `${keyPrefix}-link-${idx}`,
          href: match[2],
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-orange-400 underline underline-offset-2 hover:text-orange-300",
        },
        match[1]
      )
    );
    lastIndex = linkPattern.lastIndex;
    idx++;
  }
  if (lastIndex < text.length) {
    pushFormatted(text.slice(lastIndex), `${keyPrefix}-post`);
  }
  return nodes;
}

export function renderMarkdown(text: string): React.ReactNode {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (key: string) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      React.createElement(
        "ul",
        { key, className: "my-2 space-y-2 pl-4 list-disc marker:text-orange-400" },
        listBuffer.map((item, i) =>
          React.createElement("li", { key: `${key}-li-${i}` }, renderInline(item, `${key}-${i}`))
        )
      )
    );
    listBuffer = [];
  };

  lines.forEach((line, i) => {
    const trimmed = line.trim();

    if (trimmed.startsWith("- ")) {
      listBuffer.push(trimmed.slice(2));
      return;
    }
    flushList(`list-${i}`);

    if (trimmed === "") {
      blocks.push(React.createElement("div", { key: `sp-${i}`, className: "h-2" }));
      return;
    }

    blocks.push(React.createElement("p", { key: `p-${i}`, className: "leading-7" }, renderInline(trimmed, `p-${i}`)));
  });
  flushList("list-end");

  return React.createElement(React.Fragment, null, blocks);
}
