<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        return response()->json(
            Project::query()
                ->where('published', true)
                ->orderByDesc('featured')
                ->orderBy('sort_order')
                ->get()
        );
    }

    public function show(string $slug)
    {
        $project = Project::query()->where('slug', $slug)->firstOrFail();
        abort_unless($project->published, 404);

        return response()->json($project);
    }
}
