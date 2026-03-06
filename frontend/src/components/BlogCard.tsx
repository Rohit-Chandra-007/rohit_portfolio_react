import { Link } from "react-router-dom";
import type { Blog } from "../types";

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article data-reveal className="terminal-card">
      <div className="terminal-card__top">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-[#a9a9a9]">
            {blog.published_at ? new Date(blog.published_at).toLocaleDateString() : "Draft"}
          </p>
          <h3 className="mt-3 font-mono text-[2rem] font-semibold leading-tight text-[#f4f1eb]">{blog.title}</h3>
          <p className="mt-3 text-base leading-7 text-[#b8b8b8]">{blog.excerpt}</p>
        </div>
      </div>
      <img className="terminal-card__image" src={blog.cover_image_url ?? ""} alt={blog.title} />
      <div className="terminal-card__meta">
        <p className="text-sm uppercase tracking-[0.25em] text-[#8dff7f]">
          {blog.published_at ? new Date(blog.published_at).toLocaleDateString() : "Draft"}
        </p>
        <Link to={`/blog/${blog.slug}`} className="mt-4 inline-flex text-sm font-semibold text-[#f4f1b5]">
          Read article
        </Link>
      </div>
    </article>
  );
}
