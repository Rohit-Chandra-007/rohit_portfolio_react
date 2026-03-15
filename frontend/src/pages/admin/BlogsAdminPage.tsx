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
      <div className="border border-white/5 bg-[#151515] p-6 font-mono">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#a5a5a5]">Blog Index</p>
            <h2 className="mt-2 text-3xl font-bold text-white">Manage articles</h2>
            <p className="mt-2 max-w-2xl text-[#a5a5a5]">Keep listing, creation, and editing separate so the content workflow stays focused.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-500">
              <Sparkles size={14} />
              {blogs.length} posts
            </span>
            <Link to="/admin/blogs/create" className="inline-flex items-center gap-2 border border-white/10 bg-[#111] px-4 py-2 text-sm font-semibold text-white hover:bg-white/5 transition-colors">
              <Plus size={16} />
              New article
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {blogs.map((blog) => (
          <article key={blog.id} className="border border-white/5 bg-[#151515] p-5 font-mono">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#a5a5a5]">
                  {blog.published ? "Published" : "Draft"}
                </p>
                <h3 className="mt-3 text-xl font-bold text-white">{blog.title}</h3>
              </div>
              <span className="border border-white/10 bg-[#111] px-3 py-1 text-xs text-[#a5a5a5]">
                {blog.published_at ? new Date(blog.published_at).toLocaleDateString() : "No date"}
              </span>
            </div>
            <p className="mt-4 min-h-[7rem] text-sm leading-relaxed text-[#b6b6b6]">{blog.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate(`/admin/blogs/${blog.id}/edit`)}
                className="text-green-500 hover:text-green-400 uppercase text-xs font-bold tracking-wider"
              >
                Edit article
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(blog.id)}
                className="text-red-500 hover:text-red-400 uppercase text-xs font-bold tracking-wider"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
        {blogs.length === 0 ? (
          <div className="border border-dashed border-white/15 bg-white/5 p-6 text-[#a5a5a5] font-mono">
            No blog posts yet. Create your first article from the button above.
          </div>
        ) : null}
      </div>
    </div>
  );
}
