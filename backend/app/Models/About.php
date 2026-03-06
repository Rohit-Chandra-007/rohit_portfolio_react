<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class About extends Model
{
    protected $table = 'about';
    protected $fillable = [
        'headline',
        'subheadline',
        'bio',
        'location',
        'years_of_experience',
        'avatar_url',
        'resume_url',
        'stats',
        'timeline',
        'social_links',
    ];

    protected function casts(): array
    {
        return [
            'stats' => 'array',
            'timeline' => 'array',
            'social_links' => 'array',
        ];
    }
}
