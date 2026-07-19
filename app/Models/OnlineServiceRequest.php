<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OnlineServiceRequest extends Model
{
    protected $fillable = [
        'name',
        'reference',
        'locale',
        'email',
        'phone',
        'location',
        'service_category',
        'consultation_type',
        'preferred_date',
        'message',
        'document_path',
        'status',
    ];

    protected static function booted(): void
    {
        static::created(function (self $request): void {
            if (! $request->reference) {
                $request->updateQuietly(['reference' => sprintf('NLG-%s-%06d', $request->created_at->format('Y'), $request->id)]);
            }
        });
    }

    public function responses(): HasMany
    {
        return $this->hasMany(OnlineServiceRequestMessage::class)->oldest();
    }

    protected $casts = [
        'preferred_date' => 'date',
    ];
}
