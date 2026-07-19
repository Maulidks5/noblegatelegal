<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LegalInsight extends Model
{
    protected $guarded = [];
    protected $casts = ['is_featured' => 'boolean', 'comments_enabled' => 'boolean', 'published_at' => 'datetime'];

    public function category(): BelongsTo { return $this->belongsTo(LegalInsightCategory::class, 'legal_insight_category_id'); }
    public function translations(): HasMany { return $this->hasMany(LegalInsightTranslation::class); }
    public function documents(): HasMany { return $this->hasMany(LegalInsightDocument::class); }
    public function comments(): HasMany { return $this->hasMany(LegalInsightComment::class); }
    public function translation(string $locale): ?LegalInsightTranslation { return $this->translations->firstWhere('locale', $locale) ?? $this->translations->firstWhere('locale', 'en'); }
    public function scopeVisible(Builder $query): Builder { return $query->where('status', 'published')->where(fn (Builder $q) => $q->whereNull('published_at')->orWhere('published_at', '<=', now())); }
}
