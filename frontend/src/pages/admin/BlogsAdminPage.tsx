import { Plus, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { Blog } from "../../types";

export function BlogsAdminPage() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[]>([]);

  const refresh = () => token && api.getAdminBlogs(token).then(setBlogs);

  useEffect(() => {
    refresh();
  }, [token]);

  async function handleDelete(id: number) {
    if (!token) return;
    await api.deleteBlog(token, id);
    refresh();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[30px] border border-white/10 bg-white/5 p-6 shadow-glow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-aqua/80">Blog Index</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">Manage articles</h2>
            <p className="mt-2 max-w-2xl text-slate-300">Keep listing, creation, and editing separate so the content workflow stays focused.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-aqua/20 bg-aqua/10 px-4 py-2 text-sm font-medium text-aqua">
              <Sparkles size={14} />
              {blogs.length} posts
            </span>
            <Link to="/admin/blogs/create" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900">
              <Plus size={16} />
              New article
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {blogs.map((blog) => (
          <article key={blog.id} className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-glow">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                  {blog.published ? "Published" : "Draft"}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">{blog.title}</h3>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                {blog.published_at ? new Date(blog.published_at).toLocaleDateString() : "No date"}
              </span>
            </div>
            <p className="mt-4 min-h-[7rem] text-base leading-7 text-slate-300">{blog.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate(`/admin/blogs/${blog.id}/edit`)}
                className="rounded-full border border-aqua/30 bg-aqua/10 px-4 py-2 text-sm font-medium text-aqua"
              >
                Edit article
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(blog.id)}
                className="rounded-full border border-coral/30 bg-coral/10 px-4 py-2 text-sm font-medium text-coral"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
        {blogs.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-white/15 bg-white/5 p-6 text-slate-300">
            No blog posts yet. Create your first article from the button above.
          </div>
        ) : null}
      </div>
    </div>
  );
}
