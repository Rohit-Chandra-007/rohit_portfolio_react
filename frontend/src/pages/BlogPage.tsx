import { useEffect, useState } from "react";
import { BlogCard } from "../components/BlogCard";
import { PageTransition } from "../components/PageTransition";
import { SectionHeading } from "../components/SectionHeading";
import { SEO } from "../components/SEO";
import { api } from "../api/client";
import { usePublicSiteData } from "../context/PublicSiteDataContext";
import type { Blog } from "../types";

export function BlogPage() {
  const initialData = usePublicSiteData();
  const [blogs, setBlogs] = useState<Blog[]>(initialData.blogs);

  useEffect(() => {
    void api.getBlogs().then(setBlogs).catch(() => undefined);
  }, []);

  return (
    <PageTransition>
      <SEO title="Blog" description="Engineering writing from the portfolio backend." canonicalPath="/blog" />
      <section className="py-16">
        <SectionHeading eyebrow="Blog" title="Notes on engineering systems, interfaces, and delivery." />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
        </div>
      </section>
    </PageTransition>
  );
}
