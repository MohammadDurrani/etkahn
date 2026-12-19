export const RESPONSE_TIME = 'Instant, Always.';
export const WHATSAPP_NUMBER = '+923350071888';
export const MESSENGER_PAGE = '';
export const INSTAGRAM_HANDLE = '@etkahn';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/etkahn/';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61597314729694';
export const BOOKING_URL = 'www.etkahn.com/contact';
export const STARTING_PRICES = 'We’ll discuss scope and pricing with you before work begins.';
export const ERP_CLIENT_WRITTEN_APPROVAL: 'yes' | 'no' = 'no';
export const ERP_CLIENT_NAME_ALLOWED: 'yes' | 'no' = 'no';
export interface ApprovedErpCopy {
  name?: string;
  status?: 'Live' | 'In progress';
  summary: string;
  teaser: string;
  problem: string;
  did: string;
  changed?: string;
  hub: string;
  nodes: string[];
}
export const ERP_APPROVED_TEXT: ApprovedErpCopy | '' = '';
export const TURNSTILE_AND_EMAIL_SENDING_SET_UP = 'no';
