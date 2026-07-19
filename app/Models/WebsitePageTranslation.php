<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WebsitePageTranslation extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'locale',
        'title',
        'meta_description',
        'content',
    ];

    protected $casts = [
        'content' => 'array',
    ];

    public function websitePage(): BelongsTo
    {
        return $this->belongsTo(WebsitePage::class);
    }
}
