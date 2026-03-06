<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'description',
        'summary',
        'tech_stack',
        'github_url',
        'demo_url',
        'image_urls',
        'featured',
        'published',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'tech_stack' => 'array',
            'image_urls' => 'array',
            'featured' => 'boolean',
            'published' => 'boolean',
        ];
    }

}
