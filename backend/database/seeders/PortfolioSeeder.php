<?php

namespace Database\Seeders;

use App\Models\About;
use App\Models\Blog;
use App\Models\Project;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'admin@portfolio.dev'],
            [
                'name' => 'Developer Admin',
                'password' => Hash::make('password123'),
            ]
        );

        About::query()->updateOrCreate(
            ['id' => 1],
            [
                'headline' => 'Backend-focused software developer',
                'subheadline' => 'I design reliable Laravel APIs and ship polished product experiences with React.',
                'bio' => 'I specialize in backend architecture, API design, data modeling, and the practical frontend work needed to turn systems into products. My focus is shipping maintainable software with clear boundaries, fast interfaces, and dependable deployment workflows.',
                'location' => 'Remote / WSL-first workflow',
                'years_of_experience' => 6,
                'avatar_url' => 'http://localhost:5173/avatar-dev.svg',
                'resume_url' => 'https://example.com/resume.pdf',
                'stats' => [
                    ['label' => 'Years building APIs', 'value' => '6+'],
                    ['label' => 'Projects shipped', 'value' => '24'],
                    ['label' => 'Primary stack', 'value' => 'Laravel + React'],
                ],
                'timeline' => [
                    ['period' => '2024 - Present', 'title' => 'Senior Backend Engineer', 'description' => 'Lead API platform work, developer tooling, and content architecture for SaaS teams.'],
                    ['period' => '2021 - 2024', 'title' => 'Full Stack Engineer', 'description' => 'Built admin dashboards, internal platforms, and product experiments with Laravel, React, and MySQL.'],
                    ['period' => '2019 - 2021', 'title' => 'Software Developer', 'description' => 'Delivered PHP applications, optimized queries, and improved team CI pipelines.'],
                ],
                'social_links' => [
                    ['label' => 'GitHub', 'url' => 'https://github.com/example'],
                    ['label' => 'LinkedIn', 'url' => 'https://linkedin.com/in/example'],
                    ['label' => 'Email', 'url' => 'mailto:admin@portfolio.dev'],
                ],
            ]
        );

        $skills = [
            ['name' => 'Laravel', 'category' => 'Backend', 'proficiency' => 95, 'sort_order' => 1],
            ['name' => 'PHP', 'category' => 'Backend', 'proficiency' => 94, 'sort_order' => 2],
            ['name' => 'REST APIs', 'category' => 'Backend', 'proficiency' => 96, 'sort_order' => 3],
            ['name' => 'MySQL', 'category' => 'Backend', 'proficiency' => 91, 'sort_order' => 4],
            ['name' => 'Database Design', 'category' => 'Backend', 'proficiency' => 93, 'sort_order' => 5],
            ['name' => 'React', 'category' => 'Frontend', 'proficiency' => 88, 'sort_order' => 1],
            ['name' => 'TypeScript', 'category' => 'Frontend', 'proficiency' => 87, 'sort_order' => 2],
            ['name' => 'HTML', 'category' => 'Frontend', 'proficiency' => 89, 'sort_order' => 3],
            ['name' => 'CSS', 'category' => 'Frontend', 'proficiency' => 84, 'sort_order' => 4],
            ['name' => 'Tailwind', 'category' => 'Frontend', 'proficiency' => 86, 'sort_order' => 5],
            ['name' => 'Git', 'category' => 'Tools', 'proficiency' => 92, 'sort_order' => 1],
            ['name' => 'GitHub', 'category' => 'Tools', 'proficiency' => 90, 'sort_order' => 2],
            ['name' => 'Linux', 'category' => 'Tools', 'proficiency' => 89, 'sort_order' => 3],
            ['name' => 'WSL', 'category' => 'Tools', 'proficiency' => 90, 'sort_order' => 4],
            ['name' => 'VS Code', 'category' => 'Tools', 'proficiency' => 91, 'sort_order' => 5],
        ];

        foreach ($skills as $skill) {
            Skill::query()->updateOrCreate(
                ['name' => $skill['name'], 'category' => $skill['category']],
                $skill
            );
        }

        $projects = [
            [
                'title' => 'OrderFlow API Platform',
                'slug' => 'orderflow-api-platform',
                'summary' => 'A modular Laravel API for orders, warehouses, and reporting.',
                'description' => 'Designed a multi-tenant order management platform with queue-backed imports, role-aware reporting, and a React admin for operations teams.',
                'tech_stack' => ['Laravel', 'MySQL', 'Redis', 'React', 'TailwindCSS'],
                'github_url' => 'https://github.com/example/orderflow',
                'demo_url' => 'https://demo.example.com/orderflow',
                'image_urls' => ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'],
                'featured' => true,
                'published' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'OpsBoard Dashboard',
                'slug' => 'opsboard-dashboard',
                'summary' => 'Operational dashboard with analytics, queues, and release metrics.',
                'description' => 'Built a dashboard for internal engineering teams to monitor service health, deployment throughput, and backlog movement.',
                'tech_stack' => ['Laravel', 'REST API', 'TypeScript', 'Framer Motion'],
                'github_url' => 'https://github.com/example/opsboard',
                'demo_url' => 'https://demo.example.com/opsboard',
                'image_urls' => ['https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80'],
                'featured' => true,
                'published' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'ContentForge CMS',
                'slug' => 'contentforge-cms',
                'summary' => 'Headless CMS workflow for blog and portfolio content.',
                'description' => 'Created a lightweight content system with revision-friendly schemas, media references, and role-based publishing workflows.',
                'tech_stack' => ['PHP', 'MySQL', 'REST APIs', 'Docker'],
                'github_url' => 'https://github.com/example/contentforge',
                'demo_url' => 'https://demo.example.com/contentforge',
                'image_urls' => ['https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80'],
                'featured' => false,
                'published' => true,
                'sort_order' => 3,
            ],
        ];

        foreach ($projects as $project) {
            Project::query()->updateOrCreate(['slug' => $project['slug']], $project);
        }

        $blogs = [
            [
                'title' => 'Designing Laravel APIs for Long-Term Change',
                'slug' => 'designing-laravel-apis-for-long-term-change',
                'excerpt' => 'Patterns for versioning, resource boundaries, and pragmatic validation.',
                'content' => "## Why this matters\nStable APIs are product surfaces.\n\n## A practical approach\nStart with explicit resources, consistent error shapes, and migrations that preserve compatibility.\n\n## Shipping better\nDocument tradeoffs and bias toward predictable contracts.",
                'cover_image_url' => 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
                'published' => true,
                'published_at' => now()->subDays(10),
            ],
            [
                'title' => 'React Admin Panels That Stay Maintainable',
                'slug' => 'react-admin-panels-that-stay-maintainable',
                'excerpt' => 'A dashboard architecture that avoids component sprawl.',
                'content' => "## Start with information architecture\nAdmin software fails when every page is bespoke.\n\n## Reuse patterns\nUse shared form sections, table cards, and a single API client.\n\n## Treat admins like products\nOperational UIs deserve motion, hierarchy, and clear feedback.",
                'cover_image_url' => 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
                'published' => true,
                'published_at' => now()->subDays(3),
            ],
        ];

        foreach ($blogs as $blog) {
            Blog::query()->updateOrCreate(['slug' => $blog['slug']], $blog);
        }
    }
}
