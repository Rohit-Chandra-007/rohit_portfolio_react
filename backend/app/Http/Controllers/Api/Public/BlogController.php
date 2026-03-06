<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Blog;

class BlogController extends Controller
{
    public function index()
    {
        return response()->json(
            Blog::query()
                ->where('published', true)
                ->orderByDesc('published_at')
                ->get()
        );
    }

    public function show(string $slug)
    {
        $blog = Blog::query()->where('slug', $slug)->firstOrFail();
        abort_unless($blog->published, 404);

        return response()->json($blog);
    }
}
