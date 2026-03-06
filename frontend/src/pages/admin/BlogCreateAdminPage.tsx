import { useNavigate } from "react-router-dom";
import { BlogEditorWorkspace, emptyBlogDraft } from "../../components/admin/BlogEditorWorkspace";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import type { Blog } from "../../types";

export function BlogCreateAdminPage() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [draft, setDraft] = useState<Partial<Blog>>(emptyBlogDraft);

  async function handleSubmit() {
    if (!token) return;
    const created = await api.saveBlog(token, {
      ...draft,
      published_at: draft.published_at ?? new Date().toISOString(),
    });
    navigate(`/admin/blogs/${created.id}/edit`);
  }

  return <BlogEditorWorkspace draft={draft} mode="create" onChange={setDraft} onSubmit={() => void handleSubmit()} />;
}
