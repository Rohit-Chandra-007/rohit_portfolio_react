import { Fragment } from "react";
import { toEditorJsDocument, type EditorJsBlock } from "../lib/blogContent";

function renderInlineHtml(value: string | undefined) {
  return { __html: value ?? "" };
}

function renderList(items: Array<string | { content?: string; items?: unknown[]; checked?: boolean }> = [], ordered = false) {
  const ListTag = ordered ? "ol" : "ul";

  return (
    <ListTag className={ordered ? "list-decimal pl-6" : "list-disc pl-6"}>
      {items.map((item, index) => {
        if (typeof item === "string") {
          return <li key={`${item}-${index}`} dangerouslySetInnerHTML={renderInlineHtml(item)} />;
        }

        return (
          <li key={`${item.content ?? "item"}-${index}`}>
            <span dangerouslySetInnerHTML={renderInlineHtml(item.content)} />
          </li>
        );
      })}
    </ListTag>
  );
}

function renderBlock(block: EditorJsBlock, index: number) {
  switch (block.type) {
    case "header": {
      const level = Math.min(Math.max(Number(block.data.level ?? 2), 1), 4);
      if (level === 1) {
        return <h1 key={index} dangerouslySetInnerHTML={renderInlineHtml(block.data.text)} />;
      }

      if (level === 2) {
        return <h2 key={index} dangerouslySetInnerHTML={renderInlineHtml(block.data.text)} />;
      }

      if (level === 3) {
        return <h3 key={index} dangerouslySetInnerHTML={renderInlineHtml(block.data.text)} />;
      }

      return <h4 key={index} dangerouslySetInnerHTML={renderInlineHtml(block.data.text)} />;
    }
    case "paragraph":
      return <p key={index} dangerouslySetInnerHTML={renderInlineHtml(block.data.text)} />;
    case "list":
      return (
        <Fragment key={index}>
          {renderList(block.data.items as Array<string | { content?: string; items?: unknown[] }>, block.data.style === "ordered")}
        </Fragment>
      );
    case "checklist":
      return (
        <ul key={index} className="space-y-3 pl-0">
          {(block.data.items as Array<{ text?: string; content?: string; checked?: boolean }> | undefined)?.map((item, itemIndex) => (
            <li key={`${item.text ?? item.content ?? "check"}-${itemIndex}`} className="flex items-start gap-3 list-none">
              <span className={`mt-1 inline-flex h-5 w-5 items-center justify-center rounded-md border ${item.checked ? "border-aqua bg-aqua/20 text-aqua" : "border-white/15 text-transparent"}`}>
                ✓
              </span>
              <span dangerouslySetInnerHTML={renderInlineHtml(item.text ?? item.content)} />
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={index}>
          <p dangerouslySetInnerHTML={renderInlineHtml(block.data.text)} />
          {block.data.caption ? <cite>{block.data.caption}</cite> : null}
        </blockquote>
      );
    case "code":
      return (
        <pre key={index}>
          <code>{String(block.data.code ?? "")}</code>
        </pre>
      );
    case "delimiter":
      return <hr key={index} />;
    default:
      return null;
  }
}

export function EditorJsRenderer({ content }: { content: string }) {
  const document = toEditorJsDocument(content);

  return <div className="blog-content">{document.blocks.map((block, index) => renderBlock(block, index))}</div>;
}
