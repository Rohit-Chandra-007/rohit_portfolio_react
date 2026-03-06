<?php

use App\Http\Controllers\Api\Admin\AboutAdminController;
use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\BlogAdminController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\ProjectAdminController;
use App\Http\Controllers\Api\Admin\SkillAdminController;
use App\Http\Controllers\Api\Public\AboutController;
use App\Http\Controllers\Api\Public\BlogController;
use App\Http\Controllers\Api\Public\ContactController;
use App\Http\Controllers\Api\Public\ProjectController;
use App\Http\Controllers\Api\Public\SkillController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function (): void {
    Route::post('/login', [AuthController::class, 'login']);
    Route::middleware('auth.token')->post('/logout', [AuthController::class, 'logout']);
    Route::middleware('auth.token')->get('/me', [AuthController::class, 'me']);
});

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{slug}', [ProjectController::class, 'show']);
Route::get('/blogs', [BlogController::class, 'index']);
Route::get('/blogs/{slug}', [BlogController::class, 'show']);
Route::get('/skills', [SkillController::class, 'index']);
Route::get('/about', [AboutController::class, 'show']);
Route::post('/contact', [ContactController::class, 'store']);

Route::middleware('auth.token')->prefix('admin')->group(function (): void {
    Route::get('/dashboard', [DashboardController::class, 'index']);

    Route::apiResource('projects', ProjectAdminController::class)->parameters([
        'projects' => 'project',
    ]);

    Route::apiResource('blogs', BlogAdminController::class)->parameters([
        'blogs' => 'blog',
    ]);

    Route::apiResource('skills', SkillAdminController::class)->parameters([
        'skills' => 'skill',
    ]);

    Route::get('/about', [AboutAdminController::class, 'show']);
    Route::put('/about', [AboutAdminController::class, 'update']);
});
