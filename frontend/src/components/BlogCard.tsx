import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Blog } from "../types";

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <motion.article whileHover={{ y: -6 }} className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-glow">
      <img className="h-52 w-full object-cover" src={blog.cover_image_url ?? ""} alt={blog.title} />
      <div className="p-6">
        <p className="text-sm uppercase tracking-[0.25em] text-aqua">
          {blog.published_at ? new Date(blog.published_at).toLocaleDateString() : "Draft"}
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-white">{blog.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">{blog.excerpt}</p>
        <Link to={`/blog/${blog.slug}`} className="mt-6 inline-flex text-sm font-medium text-coral">
          Read article
        </Link>
      </div>
    </motion.article>
  );
}
