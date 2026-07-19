<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class MediaAsset extends Model
{
    protected $fillable = [
        'file_path',
        'file_name',
        'mime_type',
        'size',
        'alt_text',
        'used_for',
    ];

    public function url(): string
    {
        return Storage::url($this->file_path);
    }
}
