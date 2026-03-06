<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Api\Admin\Concerns\NormalizesPortfolioPayload;
use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProjectAdminController extends Controller
{
    use NormalizesPortfolioPayload;

    public function index()
    {
        return response()->json(Project::query()->orderByDesc('featured')->orderBy('sort_order')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate($this->rules());
        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['title']);
        $validated['tech_stack'] = $this->normalizeArrayField($validated['tech_stack'] ?? []);
        $validated['image_urls'] = $this->normalizeArrayField($validated['image_urls'] ?? []);

        return response()->json(Project::query()->create($validated), 201);
    }

    public function show(Project $project)
    {
        return response()->json($project);
    }

    public function update(Request $request, Project $project)
    {
        $validated = $request->validate($this->rules($project->id));
        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['title']);
        $validated['tech_stack'] = $this->normalizeArrayField($validated['tech_stack'] ?? []);
        $validated['image_urls'] = $this->normalizeArrayField($validated['image_urls'] ?? []);

        $project->update($validated);

        return response()->json($project->fresh());
    }

    public function destroy(Project $project)
    {
        $project->delete();

        return response()->json(status: 204);
    }

    private function rules(?int $projectId = null): array
    {
        return [
            'title' => ['required', 'string', 'max:160'],
            'slug' => ['nullable', 'string', 'max:180', 'unique:projects,slug'.($projectId ? ','.$projectId : '')],
            'summary' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'tech_stack' => ['required'],
            'github_url' => ['nullable', 'url'],
            'demo_url' => ['nullable', 'url'],
            'image_urls' => ['nullable'],
            'featured' => ['nullable', 'boolean'],
            'published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
