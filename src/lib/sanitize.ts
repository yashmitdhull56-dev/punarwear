/**
 * Contact Info & External Link Detection and Sanitization for Punarwear.
 * Rule: Seller identity is NEVER shown to buyers.
 * Block phone numbers, emails, social handles, and links in listing titles and descriptions.
 */

// Phone number regex: 10-digit Indian numbers, optional +91, separated by dashes/spaces/dots
const PHONE_REGEX = /(\+?91[\s.-]?)?(\b[6-9]\d{4}[\s.-]?\d{5}\b|\b[6-9]\d{9}\b)/g;

// Email address regex
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

// Social media handles and chat invitations
const SOCIAL_REGEX = /(?:@[\w_.-]+|(?:insta|ig|whatsapp|wa|telegram|fb|snapchat|dm\s*me|call\s*me|ping\s*me|contact\s*me)[\s:=-]*[\w_.-]+)/gi;

// Web links and domain names
const URL_REGEX = /(?:https?:\/\/|www\.)[^\s/$.?#].[^\s]*|(?:[a-zA-Z0-9-]+\.)+(?:com|in|org|net|co|io|me|ai|app)(?:\/[^\s]*)?/gi;

export interface ContactValidationResult {
  hasContactInfo: boolean;
  errors: string[];
}

export function validateNoContactInfo(text: string): ContactValidationResult {
  const errors: string[] = [];

  if (!text) {
    return { hasContactInfo: false, errors: [] };
  }

  if (PHONE_REGEX.test(text)) {
    errors.push('Phone numbers or numeric contact patterns are strictly prohibited.');
  }

  if (EMAIL_REGEX.test(text)) {
    errors.push('Email addresses are strictly prohibited to protect your privacy.');
  }

  if (SOCIAL_REGEX.test(text)) {
    errors.push('Social media handles (Instagram, WhatsApp, Telegram, etc.) are prohibited.');
  }

  if (URL_REGEX.test(text)) {
    errors.push('External links and website URLs are prohibited.');
  }

  return {
    hasContactInfo: errors.length > 0,
    errors,
  };
}

/**
 * Strips any accidental or attempted contact info from a string before rendering.
 */
export function sanitizeListingText(text: string): string {
  if (!text) return '';
  return text
    .replace(PHONE_REGEX, '[contact hidden]')
    .replace(EMAIL_REGEX, '[email hidden]')
    .replace(SOCIAL_REGEX, '[handle hidden]')
    .replace(URL_REGEX, '[link hidden]');
}

