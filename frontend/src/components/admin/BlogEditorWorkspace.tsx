import { Eye, FileText, LayoutPanelLeft, Save, Sparkles } from "lucide-react";
import { useState } from "react";
import { EditorJsRenderer } from "../EditorJsRenderer";
import { EditorJsInput } from "./EditorJsInput";
import type { Blog } from "../../types";

const toolbarItems = ["Paragraph", "Heading", "Checklist", "Quote", "Code", "Divider"];

export const emptyBlogDraft: Partial<Blog> = { title: "", excerpt: "", content: "", published: true };

export function BlogEditorWorkspace({
  draft,
  mode,
  onChange,
  onSubmit,
}: {
  draft: Partial<Blog>;
  mode: "create" | "edit";
  onChange: (draft: Partial<Blog>) => void;
  onSubmit: () => void;
}) {
  const [previewVisible, setPreviewVisible] = useState(true);

  return (
    <div className={`grid gap-6 ${previewVisible ? "xl:grid-cols-[minmax(0,1fr)_420px]" : "xl:grid-cols-1"}`}>
      <div className="blog-workspace overflow-hidden rounded-[30px] border border-slate-200 bg-[#f5f3ef] shadow-[0_28px_80px_rgba(3,8,20,0.35)]">
        <div className="blog-workspace__header">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Writing Studio</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900">
              {mode === "edit" ? "Edit article" : "Create article"}
            </h2>
            <p className="mt-2 text-sm text-slate-500">Write in blocks, tune the summary, and watch the reader view update live.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="blog-workspace__status">
              <Sparkles size={14} />
              Editing flow
            </span>
            <button
              type="button"
              onClick={() => setPreviewVisible((current) => !current)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#5368f5] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(83,104,245,0.28)]"
            >
              <Eye size={16} />
              {previewVisible ? "Hide Preview" : "Show Preview"}
            </button>
            <button type="button" onClick={onSubmit} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              <Save size={15} />
              {mode === "edit" ? "Update Post" : "Save Draft"}
            </button>
          </div>
        </div>

        <div className="blog-workspace__toolbar">
          <div className="flex flex-wrap items-center gap-2">
            <span className="blog-workspace__label">
              <LayoutPanelLeft size={14} />
              Block tools
            </span>
            {toolbarItems.map((item) => (
              <span key={item} className="blog-workspace__chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white">
          <div className="space-y-8 px-8 py-8 md:px-10">
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
              <label className="blog-field">
                <span className="blog-field__label">Post title</span>
                <input
                  value={draft.title ?? ""}
                  onChange={(event) => onChange({ ...draft, title: event.target.value })}
                  placeholder="Designing WYSIWYG systems that feel effortless"
                  className="blog-field__input blog-field__input--display"
                />
              </label>
              <label className="blog-field">
                <span className="blog-field__label">Publish date</span>
                <input
                  type="datetime-local"
                  value={draft.published_at ? new Date(draft.published_at).toISOString().slice(0, 16) : ""}
                  onChange={(event) => onChange({ ...draft, published_at: event.target.value ? new Date(event.target.value).toISOString() : null })}
                  className="blog-field__input"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
              <label className="blog-field">
                <span className="blog-field__label">Excerpt</span>
                <textarea
                  value={draft.excerpt ?? ""}
                  onChange={(event) => onChange({ ...draft, excerpt: event.target.value })}
                  placeholder="Give readers a concise summary that feels like the first paragraph of a polished essay."
                  rows={3}
                  className="blog-field__input min-h-[118px] resize-none"
                />
              </label>
              <div className="grid gap-4">
                <label className="blog-field">
                  <span className="blog-field__label">Cover image URL</span>
                  <input
                    value={draft.cover_image_url ?? ""}
                    onChange={(event) => onChange({ ...draft, cover_image_url: event.target.value })}
                    placeholder="https://..."
                    className="blog-field__input"
                  />
                </label>
                <label className="blog-field">
                  <span className="blog-field__label">Visibility</span>
                  <select
                    value={draft.published ? "published" : "draft"}
                    onChange={(event) => onChange({ ...draft, published: event.target.value === "published" })}
                    className="blog-field__input"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="rounded-[26px] border border-slate-200 bg-[#fbfaf8] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Editor canvas</p>
                  <p className="mt-1 text-sm text-slate-500">Structured writing with headings, checklists, quotes, code, and lists.</p>
                </div>
                <div className="hidden items-center gap-2 text-xs text-slate-400 md:flex">
                  <FileText size={14} />
                  Live block editing
                </div>
              </div>
              <EditorJsInput value={draft.content ?? ""} onChange={(content) => onChange({ ...draft, content })} />
            </div>
          </div>
        </div>
      </div>

      {previewVisible ? (
        <aside className="rounded-[30px] border border-slate-200 bg-[#f6f3ef] shadow-[0_22px_64px_rgba(3,8,20,0.22)] xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)]">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Live preview</p>
              <p className="mt-1 text-sm text-slate-500">Reader view</p>
            </div>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500">
              {draft.published ? "Published" : "Draft"}
            </span>
          </div>
          <div className="max-h-[78vh] overflow-y-auto px-6 py-6 xl:max-h-[calc(100vh-8rem)]">
            {draft.cover_image_url ? (
              <img src={draft.cover_image_url} alt={draft.title ?? "Blog cover"} className="h-44 w-full rounded-[24px] object-cover" />
            ) : (
              <div className="flex h-44 w-full items-center justify-center rounded-[24px] border border-dashed border-slate-300 bg-white text-sm text-slate-400">
                Cover image preview
              </div>
            )}
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Preview headline</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-slate-900">
              {draft.title || "Your article title appears here"}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              {draft.excerpt || "A sharp excerpt helps readers decide whether to keep going."}
            </p>
            <div className="blog-paper mt-8 rounded-[28px] border border-slate-200 bg-white px-6 py-7">
              <EditorJsRenderer content={draft.content ?? ""} />
            </div>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
