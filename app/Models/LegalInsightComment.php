<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
class LegalInsightComment extends Model { protected $guarded = []; protected $casts = ['is_official' => 'boolean']; public function replies(): HasMany { return $this->hasMany(self::class, 'parent_id')->where('status', 'approved')->oldest(); } public function legalInsight() { return $this->belongsTo(LegalInsight::class); } }
