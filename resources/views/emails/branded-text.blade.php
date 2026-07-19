NOBLEGATE LEGAL
{{ $eyebrow ?? (($sw ?? false) ? 'Mawasiliano Rasmi' : 'Official Communication') }}

{{ $title }}
@if(!empty($greeting))
{{ $greeting }}
@endif
@if(!empty($reference))
{{ $reference }}
@endif
@foreach(($details ?? []) as $label=>$value)
@if(filled($value)){{ $label }}: {{ $value }}@endif
@endforeach

@foreach(($lines ?? []) as $line)
{{ $line }}

@endforeach
@if(!empty($actionUrl))
{{ $actionLabel }}: {{ $actionUrl }}
@endif

Noblegate Legal
{{ $settings['office_address'] }}
{{ $settings['office_phone'] }}
{{ $settings['office_email'] }}

{{ $notice ?? (($sw ?? false) ? 'Email hii inaweza kuwa na taarifa za siri.' : 'This email may contain confidential information.') }}
