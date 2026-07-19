NOBLEGATE LEGAL
{{ $sw ? 'Mawasiliano ya Siri ya Mteja' : 'Confidential Client Communication' }}

{{ $sw ? 'Mpendwa' : 'Dear' }} {{ $serviceRequest->name }},

{{ $sw ? 'Kumbukumbu' : 'Reference' }}: {{ $serviceRequest->reference }}
{{ $sw ? 'Huduma' : 'Service' }}: {{ $serviceRequest->service_category }}
{{ $sw ? 'Hali' : 'Status' }}: {{ $statusLabel }}

{{ $response->body }}

{{ $sw ? 'HATUA INAYOFUATA' : 'NEXT STEP' }}
{{ $nextStep }}

Noblegate Legal
{{ $settings['office_address'] }}
{{ $settings['office_phone'] }}
{{ $settings['office_email'] }}

{{ $sw ? 'Email hii inaweza kuwa na taarifa za siri. Mawasiliano haya hayatengenezi uhusiano wa wakili na mteja isipokuwa uthibitishwe kwa maandishi.' : 'This email may contain confidential information. This communication does not create a lawyer-client relationship unless confirmed in writing.' }}
