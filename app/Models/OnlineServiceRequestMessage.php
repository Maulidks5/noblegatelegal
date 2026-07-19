<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OnlineServiceRequestMessage extends Model
{
    protected $fillable = ['online_service_request_id', 'admin_user_id', 'type', 'recipient_email', 'subject', 'body', 'attachment_path', 'attachment_name', 'delivery_status', 'delivery_attempts', 'delivery_error', 'sent_at'];
    protected $casts = ['sent_at' => 'datetime'];
    public function admin(): BelongsTo { return $this->belongsTo(AdminUser::class, 'admin_user_id'); }
    public function serviceRequest(): BelongsTo { return $this->belongsTo(OnlineServiceRequest::class, 'online_service_request_id'); }
}
