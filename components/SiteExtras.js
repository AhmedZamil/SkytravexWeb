import Icon from './Icons';
import { whatsappLink } from '@/lib/site';

export function WhatsAppFloat() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a className="wa-float" href={href} target="_blank" rel="noreferrer" aria-label="Chat with SkyTravex on WhatsApp">
      <span className="wa-ring" aria-hidden="true" />
      <Icon name="whatsapp" size={26} strokeWidth={1.7} />
      <span className="wa-tip">Chat with us</span>
    </a>
  );
}
