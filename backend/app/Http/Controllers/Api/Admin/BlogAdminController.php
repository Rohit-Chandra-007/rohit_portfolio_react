<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BlogAdminController extends Controller
{
    public function index()
    {
        return response()->json(Blog::query()->orderByDesc('published_at')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate($this->rules());
        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['title']);

        return response()->json(Blog::query()->create($validated), 201);
    }

    public function show(Blog $blog)
    {
        return response()->json($blog);
    }

    public function update(Request $request, Blog $blog)
    {
        $validated = $request->validate($this->rules($blog->id));
        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['title']);
        $blog->update($validated);

        return response()->json($blog->fresh());
    }

    public function destroy(Blog $blog)
    {
        $blog->delete();

        return response()->json(status: 204);
    }

    private function rules(?int $blogId = null): array
    {
        return [
            'title' => ['required', 'string', 'max:180'],
            'slug' => ['nullable', 'string', 'max:190', 'unique:blogs,slug'.($blogId ? ','.$blogId : '')],
            'excerpt' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'cover_image_url' => ['nullable', 'url'],
            'published' => ['nullable', 'boolean'],
            'published_at' => ['nullable', 'date'],
        ];
    }
}
