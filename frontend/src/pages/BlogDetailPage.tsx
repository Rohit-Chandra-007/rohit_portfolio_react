import { EditorJsRenderer } from "../components/EditorJsRenderer";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PageTransition } from "../components/PageTransition";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import type { Blog } from "../types";

export function BlogDetailPage() {
  const { slug = "" } = useParams();
  const initialData = usePublicSiteData();
  const initialBlog = initialData.blogs.find((entry) => entry.slug === slug) ?? null;
  const [blog, setBlog] = useState<Blog | null>(initialBlog);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const seededBlog = initialData.blogs.find((entry) => entry.slug === slug) ?? null;
    setBlog(seededBlog);
    setNotFound(false);

    void api.getBlog(slug).then(setBlog).catch(() => {
      if (!seededBlog) {
        setNotFound(true);
      }
    });
  }, [initialData.blogs, slug]);

  if (notFound) {
    return (
      <PageTransition>
        <SEO title="Article Not Found" description="The requested blog article could not be found." canonicalPath={`/blog/${slug}`} />
        <section className="py-16">
          <h1 className="font-display text-4xl font-bold text-white">Article not found</h1>
          <p className="mt-4 max-w-2xl text-slate-300">The requested blog post does not exist or is no longer published.</p>
        </section>
      </PageTransition>
    );
  }

  if (!blog) return null;

  return (
    <PageTransition>
      <SEO title={blog.title} description={blog.excerpt} canonicalPath={`/blog/${blog.slug}`} />
      <article className="py-16">
        <img src={blog.cover_image_url ?? ""} alt={blog.title} className="h-[320px] w-full rounded-[32px] object-cover" />
        <p className="mt-8 text-sm uppercase tracking-[0.25em] text-aqua">
          {blog.published_at ? new Date(blog.published_at).toLocaleDateString() : "Draft"}
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white">{blog.title}</h1>
        <div className="mt-8 max-w-3xl">
          <EditorJsRenderer content={blog.content} />
        </div>
      </article>
    </PageTransition>
  );
}
