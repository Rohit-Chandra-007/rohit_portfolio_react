import { useEffect, useRef } from "react";
import { legacyTextToDocument, toEditorJsDocument } from "../../lib/blogContent";

type EditorInstance = {
  blocks: {
    render: (data: unknown) => Promise<void>;
  };
  destroy?: () => void;
  isReady: Promise<void>;
  save: () => Promise<unknown>;
};

export function EditorJsInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const holderRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<EditorInstance | null>(null);
  const onChangeRef = useRef(onChange);
  const initialValueRef = useRef(value);
  const isApplyingExternalValueRef = useRef(false);
  const lastSerializedValueRef = useRef(value);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (typeof window === "undefined" || !holderRef.current) {
      return;
    }

    let cancelled = false;

    async function init() {
      const [
        { default: EditorJS },
        { default: Header },
        { default: Paragraph },
        { default: List },
        { default: Quote },
        { default: Checklist },
        { default: Delimiter },
        { default: CodeTool },
        { default: Marker },
        { default: InlineCode },
      ] = await Promise.all([
        import("@editorjs/editorjs"),
        import("@editorjs/header"),
        import("@editorjs/paragraph"),
        import("@editorjs/list"),
        import("@editorjs/quote"),
        // @ts-ignore
        import("@editorjs/checklist"),
        import("@editorjs/delimiter"),
        import("@editorjs/code"),
        // @ts-ignore
        import("@editorjs/marker"),
        // @ts-ignore
        import("@editorjs/inline-code"),
      ]);

      if (cancelled) {
        return;
      }

      const editor = new EditorJS({
        autofocus: true,
        data: initialValueRef.current.trim() ? toEditorJsDocument(initialValueRef.current) : legacyTextToDocument(""),
        holder: holderRef.current as HTMLDivElement,
        inlineToolbar: true,
        placeholder: "Write your post like a Notion page...",
        tools: {
          checklist: { class: Checklist as any, inlineToolbar: true },
          code: CodeTool,
          delimiter: Delimiter,
          header: { class: Header as any, inlineToolbar: ["marker", "link"] },
          inlineCode: InlineCode,
          list: { class: List as any, inlineToolbar: true },
          marker: Marker,
          paragraph: { class: Paragraph as any, inlineToolbar: true },
          quote: { class: Quote as any, inlineToolbar: true },
        },
        async onChange() {
          if (!editorRef.current || isApplyingExternalValueRef.current) {
            return;
          }

          const output = await editorRef.current.save();
          const serialized = JSON.stringify(output);

          if (serialized !== lastSerializedValueRef.current) {
            lastSerializedValueRef.current = serialized;
            onChangeRef.current(serialized);
          }
        },
      });

      editorRef.current = editor as EditorInstance;
      await editor.isReady;

      if (cancelled) {
        editor.destroy?.();
      }
    }

    void init();

    return () => {
      cancelled = true;
      editorRef.current?.destroy?.();
      editorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) {
      return;
    }

    const nextValue = value.trim() ? value : JSON.stringify(legacyTextToDocument(""));
    if (nextValue === lastSerializedValueRef.current) {
      return;
    }

    lastSerializedValueRef.current = nextValue;
    isApplyingExternalValueRef.current = true;

    void editor.isReady
      .then(() => editor.blocks.render(toEditorJsDocument(nextValue)))
      .finally(() => {
        isApplyingExternalValueRef.current = false;
      });
  }, [value]);

  return <div ref={holderRef} className="blog-editor min-h-[420px] rounded-[28px] border border-white/10 bg-ink/60 px-5 py-4 text-slate-100" />;
}
