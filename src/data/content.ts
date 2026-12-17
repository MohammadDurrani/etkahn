export const RESPONSE_TIME = 'Instant, Always.';
export const WHATSAPP_NUMBER = '+923439855566';
export const MESSENGER_PAGE = '';
export const INSTAGRAM_HANDLE = '@etkahn';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/etkahn/';
export const BOOKING_URL = 'www.etkahn.com/contact';
export const STARTING_PRICES = 'Reach out to get a quote. Our prices are fair and transparent.';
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
