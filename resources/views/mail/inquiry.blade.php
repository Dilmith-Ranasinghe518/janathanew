@php
  $rows = [
      'Customer Name' => $inquiry->name,
      'Phone / WhatsApp' => $inquiry->phone,
      'Vehicle' => $vehicle,
      'Chassis Number' => $inquiry->chassis_number ?: 'Not provided',
      'Part Required' => $inquiry->part_required,
      'Message' => $inquiry->message ?: 'No additional notes',
  ];
  $button = 'display: inline-block; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 13px; padding: 10px 16px; border-radius: 8px; margin-right: 10px;';
@endphp
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
  <div style="background: #0b0e14; color: #ffffff; padding: 20px 24px; border-bottom: 3px solid #e51d24;">
    <div style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #ff6b6b; font-weight: 700;">New Spare Part Inquiry</div>
    <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 800; color: #ffffff;">{{ $inquiry->part_required }}</h2>
    <div style="margin-top: 4px; font-size: 13px; color: #d1d5db;">{{ $vehicle }} · {{ $received }}</div>
  </div>
  <div style="padding: 24px; color: #111827; font-size: 14px; line-height: 1.6;">
    <table style="width: 100%; border-collapse: collapse;">
      @foreach ($rows as $label => $value)
        <tr>
          <td style="padding: 8px 0; color: #6b7280; width: 150px; font-weight: 600; vertical-align: top; border-top: 1px solid #f3f4f6;">{{ $label }}</td>
          <td style="padding: 8px 0; font-weight: 600; white-space: pre-wrap; border-top: 1px solid #f3f4f6;">{{ $value }}</td>
        </tr>
      @endforeach
    </table>
    <div style="margin-top: 22px; padding-top: 18px; border-top: 1px solid #e5e7eb;">
      @if ($whatsapp)
        <a href="{{ $whatsapp }}" style="background: #25d366; {{ $button }}">Reply on WhatsApp</a>
      @endif
      <a href="{{ $portal }}" style="background: #111827; {{ $button }}">Open Admin Portal</a>
    </div>
  </div>
</div>
