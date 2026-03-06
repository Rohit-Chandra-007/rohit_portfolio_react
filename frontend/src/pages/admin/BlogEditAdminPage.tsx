import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { BlogEditorWorkspace } from "../../components/admin/BlogEditorWorkspace";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { Blog } from "../../types";

export function BlogEditAdminPage() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [draft, setDraft] = useState<Partial<Blog> | null>(null);

  useEffect(() => {
    if (!token || !id) {
      return;
    }

    void api.getAdminBlog(token, Number(id)).then(setDraft).catch(() => setDraft(null));
  }, [id, token]);

  async function handleSubmit() {
    if (!token || !draft) return;
    await api.saveBlog(token, {
      ...draft,
      published_at: draft.published_at ?? new Date().toISOString(),
    });
    navigate("/admin/blogs");
  }

  if (!id || Number.isNaN(Number(id))) {
    return <Navigate to="/admin/blogs" replace />;
  }

  if (!draft) {
    return (
      <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-slate-300 shadow-glow">
        Loading article...
      </div>
    );
  }

  return <BlogEditorWorkspace draft={draft} mode="edit" onChange={setDraft} onSubmit={() => void handleSubmit()} />;
}
