import { FormEvent, useEffect, useState } from "react";
import { CrudTable } from "../../components/admin/CrudTable";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { Blog } from "../../types";

const emptyBlog: Partial<Blog> = { title: "", excerpt: "", content: "", published: true };

export function BlogsAdminPage() {
  const { token } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [draft, setDraft] = useState<Partial<Blog>>(emptyBlog);

  const refresh = () => token && api.getAdminBlogs(token).then(setBlogs);

  useEffect(() => {
    refresh();
  }, [token]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return;
    await api.saveBlog(token, { ...draft, published_at: draft.published_at ?? new Date().toISOString() });
    setDraft(emptyBlog);
    refresh();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <CrudTable
        title="Blog posts"
        rows={blogs}
        columns={[
          { label: "Title", render: (blog) => blog.title },
          { label: "Excerpt", render: (blog) => blog.excerpt },
        ]}
        onEdit={setDraft}
        onDelete={(blog) => token && void api.deleteBlog(token, blog.id).then(refresh)}
      />
      <form onSubmit={handleSubmit} className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-glow">
        <h2 className="font-display text-2xl font-semibold text-white">{draft.id ? "Edit blog post" : "New blog post"}</h2>
        <input value={draft.title ?? ""} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Title" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <input value={draft.excerpt ?? ""} onChange={(event) => setDraft({ ...draft, excerpt: event.target.value })} placeholder="Excerpt" className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <textarea value={draft.content ?? ""} onChange={(event) => setDraft({ ...draft, content: event.target.value })} placeholder="Content" rows={8} className="mt-4 w-full rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 text-white" />
        <button type="submit" className="mt-5 rounded-full bg-aqua px-5 py-3 font-medium text-ink">Save blog post</button>
      </form>
    </div>
  );
}
