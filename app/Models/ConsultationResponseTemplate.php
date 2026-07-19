<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class ConsultationResponseTemplate extends Model
{
    protected $fillable=['key','name','en_subject','en_body','sw_subject','sw_body','default_status','sort_order','is_active'];
    protected $casts=['is_active'=>'boolean'];
}
