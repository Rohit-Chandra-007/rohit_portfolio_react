import { useEffect, useRef, useState } from "react";
import { BlogCard } from "../components/BlogCard";
import { PageTransition } from "../components/PageTransition";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import { useGsapReveal } from "../hooks/useGsapReveal";
import type { Blog } from "../types";

export function BlogPage() {
  const scopeRef = useRef<HTMLElement | null>(null);
  const initialData = usePublicSiteData();
  const [blogs, setBlogs] = useState<Blog[]>(initialData.blogs);

  useGsapReveal(scopeRef, [blogs.length]);

  useEffect(() => {
    void api.getBlogs().then(setBlogs).catch(() => undefined);
  }, []);

  return (
    <PageTransition>
      <SEO title="Blog" description="Engineering notes on APIs, performance, workflows, and backend delivery." canonicalPath="/blog" />
      <section ref={scopeRef} className="space-y-10 px-5 py-10 md:px-12">
        <div data-reveal className="terminal-sheet">
          <p className="terminal-comment">&lt;!-- Writing archive --&gt;</p>
          <h1 className="terminal-section-title mt-5">Notes on workflow design, API performance, integrations, and production backend delivery.</h1>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
        </div>
      </section>
    </PageTransition>
  );
}
