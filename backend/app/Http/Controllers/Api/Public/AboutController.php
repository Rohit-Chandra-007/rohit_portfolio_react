<?php

namespace App\Http\Controllers\Api\Public;

use App\Http\Controllers\Controller;
use App\Models\About;

class AboutController extends Controller
{
    public function show()
    {
        return response()->json(About::query()->first());
    }
}
