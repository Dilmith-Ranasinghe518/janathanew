New Spare Part Inquiry — Janatha Motors
Received: {{ $received }} (Colombo)

Customer Name: {!! $inquiry->name !!}
Phone / WhatsApp: {!! $inquiry->phone !!}
Vehicle: {!! $vehicle !!}
Chassis Number: {!! $inquiry->chassis_number ?: 'Not provided' !!}
Part Required: {!! $inquiry->part_required !!}
Notes / Message: {!! $inquiry->message ?: 'None' !!}

Manage in Admin Portal: {{ $portal }}
