<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('about', function (Blueprint $table): void {
            $table->id();
            $table->string('headline');
            $table->string('subheadline');
            $table->longText('bio');
            $table->string('location')->nullable();
            $table->unsignedTinyInteger('years_of_experience')->default(0);
            $table->string('avatar_url')->nullable();
            $table->string('resume_url')->nullable();
            $table->json('stats')->nullable();
            $table->json('timeline')->nullable();
            $table->json('social_links')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('about');
    }
};
