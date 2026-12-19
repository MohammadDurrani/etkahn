export const RESPONSE_TIME = 'Instant, Always.';
export const WHATSAPP_NUMBER = '+923350071888';
export const MESSENGER_PAGE = '';
export const INSTAGRAM_HANDLE = '@etkahn';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/etkahn/';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61597314729694';
const whatsapp = WHATSAPP_NUMBER.replace(/\D/g, '');
export const socialLinks = [
  { icon: 'whatsapp', label: 'WhatsApp', href: whatsapp && 'https://wa.me/' + whatsapp },
  { icon: 'linkedin', label: 'LinkedIn', href: LINKEDIN_URL },
  { icon: 'instagram', label: 'Instagram', href: INSTAGRAM_HANDLE && 'https://ig.me/m/' + encodeURIComponent(INSTAGRAM_HANDLE.replace(/^@/, '')) },
  { icon: 'facebook', label: 'Facebook', href: FACEBOOK_URL },
] as const;

export const BOOKING_URL = 'www.etkahn.com/contact';
export const STARTING_PRICES = 'We’ll discuss scope and pricing with you before work begins.';
export const TURNSTILE_AND_EMAIL_SENDING_SET_UP = 'no';
