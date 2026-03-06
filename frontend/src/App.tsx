import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { AdminLayout } from "./layouts/AdminLayout";
import { SiteLayout } from "./layouts/SiteLayout";
import { SEOProvider, type SEOContextValue } from "./components/SEO";
import { AboutPage } from "./pages/AboutPage";
import { BlogDetailPage } from "./pages/BlogDetailPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { SkillsPage } from "./pages/SkillsPage";
import { AboutAdminPage } from "./pages/admin/AboutAdminPage";
import { BlogCreateAdminPage } from "./pages/admin/BlogCreateAdminPage";
import { BlogEditAdminPage } from "./pages/admin/BlogEditAdminPage";
import { BlogsAdminPage } from "./pages/admin/BlogsAdminPage";
import { DashboardPage } from "./pages/admin/DashboardPage";
import { LoginPage } from "./pages/admin/LoginPage";
import { ProjectsAdminPage } from "./pages/admin/ProjectsAdminPage";
import { SkillsAdminPage } from "./pages/admin/SkillsAdminPage";

export default function App({ seoContext }: { seoContext?: SEOContextValue }) {
  const location = useLocation();

  return (
    <SEOProvider value={seoContext}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="projects" element={<ProjectsAdminPage />} />
            <Route path="blogs" element={<BlogsAdminPage />} />
            <Route path="blogs/create" element={<BlogCreateAdminPage />} />
            <Route path="blogs/:id/edit" element={<BlogEditAdminPage />} />
            <Route path="skills" element={<SkillsAdminPage />} />
            <Route path="about" element={<AboutAdminPage />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </SEOProvider>
  );
}
