type EditorJsTextData = {
  code?: string;
  text?: string;
  level?: number;
  style?: string;
  caption?: string;
  items?: Array<string | { content?: string; items?: unknown[]; checked?: boolean }>;
};

export type EditorJsBlock = {
  id?: string;
  type: string;
  data: EditorJsTextData & Record<string, unknown>;
};

export type EditorJsDocument = {
  time?: number;
  version?: string;
  blocks: EditorJsBlock[];
};

export function isEditorJsDocument(value: string): boolean {
  try {
    const parsed = JSON.parse(value) as Partial<EditorJsDocument>;
    return Array.isArray(parsed.blocks);
  } catch {
    return false;
  }
}

export function toEditorJsDocument(value: string): EditorJsDocument {
  if (isEditorJsDocument(value)) {
    return JSON.parse(value) as EditorJsDocument;
  }

  return legacyTextToDocument(value);
}

export function legacyTextToDocument(value: string): EditorJsDocument {
  const sections = value
    .split(/\n{2,}/)
    .map((section) => section.trim())
    .filter(Boolean);

  const blocks = sections.map<EditorJsBlock>((section) => {
    if (section.startsWith("### ")) {
      return { type: "header", data: { text: section.slice(4), level: 3 } };
    }

    if (section.startsWith("## ")) {
      return { type: "header", data: { text: section.slice(3), level: 2 } };
    }

    if (section.startsWith("# ")) {
      return { type: "header", data: { text: section.slice(2), level: 1 } };
    }

    const lines = section.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length > 1 && lines.every((line) => line.startsWith("- ") || line.startsWith("* "))) {
      return {
        type: "list",
        data: {
          style: "unordered",
          items: lines.map((line) => line.replace(/^[-*]\s+/, "")),
        },
      };
    }

    return {
      type: "paragraph",
      data: { text: section.replace(/\n/g, "<br />") },
    };
  });

  return {
    time: Date.now(),
    blocks: blocks.length > 0 ? blocks : [{ type: "paragraph", data: { text: "" } }],
    version: "2.30.0",
  };
}
