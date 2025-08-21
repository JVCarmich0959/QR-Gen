import { Type, Link, Mail, MessageCircle, Wifi } from 'lucide-react';

export const QR_TYPES = [
  { id: 'text', label: 'Text', icon: Type, placeholder: 'Enter any text...' },
  { id: 'url', label: 'URL', icon: Link, placeholder: 'https://example.com' },
  { id: 'email', label: 'Email', icon: Mail, placeholder: 'name@example.com' },
  { id: 'sms', label: 'SMS', icon: MessageCircle, placeholder: '+1234567890' },
  { id: 'wifi', label: 'WiFi', icon: Wifi, placeholder: 'Network:Password:Security' }
];