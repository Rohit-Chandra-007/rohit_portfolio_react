<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\Message;
use App\Models\Project;
use App\Models\Skill;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'projects' => Project::count(),
            'blogs' => Blog::count(),
            'skills' => Skill::count(),
            'messages' => Message::count(),
            'unreadMessages' => Message::query()->where('is_read', false)->count(),
        ]);
    }
}
