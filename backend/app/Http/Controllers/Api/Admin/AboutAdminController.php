<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\About;
use Illuminate\Http\Request;

class AboutAdminController extends Controller
{
    public function show()
    {
        return response()->json(About::query()->first());
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'headline' => ['required', 'string', 'max:180'],
            'subheadline' => ['required', 'string', 'max:220'],
            'bio' => ['required', 'string'],
            'location' => ['nullable', 'string', 'max:120'],
            'years_of_experience' => ['required', 'integer', 'min:0', 'max:60'],
            'avatar_url' => ['nullable', 'string'],
            'resume_url' => ['nullable', 'string'],
            'stats' => ['nullable', 'array'],
            'timeline' => ['nullable', 'array'],
            'social_links' => ['nullable', 'array'],
        ]);

        $about = About::query()->firstOrNew([]);
        $about->fill($validated)->save();

        return response()->json($about->fresh());
    }
}
