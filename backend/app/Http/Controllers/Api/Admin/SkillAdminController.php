<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\Request;

class SkillAdminController extends Controller
{
    public function index()
    {
        return response()->json(Skill::query()->orderBy('category')->orderBy('sort_order')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate($this->rules());

        return response()->json(Skill::query()->create($validated), 201);
    }

    public function show(Skill $skill)
    {
        return response()->json($skill);
    }

    public function update(Request $request, Skill $skill)
    {
        $validated = $request->validate($this->rules());
        $skill->update($validated);

        return response()->json($skill->fresh());
    }

    public function destroy(Skill $skill)
    {
        $skill->delete();

        return response()->json(status: 204);
    }

    private function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'category' => ['required', 'string', 'max:80'],
            'proficiency' => ['required', 'integer', 'min:1', 'max:100'],
            'icon' => ['nullable', 'string', 'max:40'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
