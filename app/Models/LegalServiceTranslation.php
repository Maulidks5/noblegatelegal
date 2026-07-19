<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LegalServiceTranslation extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'locale',
        'title',
        'summary',
        'description',
        'meta_description',
    ];

    public function legalService(): BelongsTo
    {
        return $this->belongsTo(LegalService::class);
    }
}
