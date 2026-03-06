<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\Skill;

class SkillController extends Controller
{
    public function index()
    {
        return response()->json(
            Skill::query()
                ->orderBy('category')
                ->orderBy('sort_order')
                ->get()
                ->groupBy('category')
        );
    }
}
