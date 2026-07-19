<?php

return [
    'required' => 'Sehemu ya :attribute inahitajika.',
    'email' => ':attribute lazima iwe anwani sahihi ya barua pepe.',
    'string' => ':attribute lazima iwe maandishi.',
    'max' => ['string' => ':attribute isizidi herufi :max.', 'file' => ':attribute isizidi kilobaiti :max.'],
    'date' => ':attribute lazima iwe tarehe sahihi.',
    'file' => ':attribute lazima iwe faili.',
    'image' => ':attribute lazima iwe picha.',
    'mimes' => ':attribute lazima iwe faili la aina: :values.',
    'mimetypes' => ':attribute lazima iwe faili la aina: :values.',
    'exists' => ':attribute iliyochaguliwa si sahihi.',
    'attributes' => [
        'name' => 'jina', 'email' => 'barua pepe', 'phone' => 'simu', 'location' => 'mahali',
        'subject' => 'kichwa cha habari', 'message' => 'ujumbe', 'service_category' => 'aina ya huduma',
        'consultation_type' => 'aina ya ushauri', 'preferred_date' => 'tarehe unayopendelea', 'document' => 'nyaraka',
    ],
];
