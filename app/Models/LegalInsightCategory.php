<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
class LegalInsightCategory extends Model { protected $guarded = []; protected $casts = ['is_active' => 'boolean']; public function translations(): HasMany { return $this->hasMany(LegalInsightCategoryTranslation::class); } public function insights(): HasMany { return $this->hasMany(LegalInsight::class); } public function translation(string $locale): ?LegalInsightCategoryTranslation { return $this->translations->firstWhere('locale', $locale) ?? $this->translations->firstWhere('locale', 'en'); } }
