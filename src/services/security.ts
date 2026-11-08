/**
 * Tactical Security Suite
 * Provides enterprise-grade input validation, sanitization against XSS/injection,
 * anti-bot validation, and friendly rate limiting.
 */

export interface SanitizedTransmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export class TacticalSecurity {
  private static lastSubmissionTime = 0;
  private static readonly RATE_LIMIT_COOLDOWN_MS = 3000; // 3s between submissions to prevent spam while allowing easy testing

  /**
   * Sanitizes input strings by neutralizing HTML tags and escaping dangerous characters
   */
  public static sanitize(input: string): string {
    if (!input) return '';
    return input
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script blocks entirely
      .replace(/<[^>]*>?/gm, '') // Strip remaining HTML tags
      .replace(/[<>'"]/g, (char) => {
        switch (char) {
          case '<': return '&lt;';
          case '>': return '&gt;';
          case "'": return '&#39;';
          case '"': return '&quot;';
          default: return char;
        }
      })
      .trim();
  }

  /**
   * Validates standard email address format
   */
  public static isValidEmail(email: string): boolean {
    if (!email) return false;
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    return emailRegex.test(email.trim());
  }

  /**
   * Checks whether the user is rate-limited
   */
  public static checkRateLimit(): { allowed: boolean; remainingSeconds: number } {
    const now = Date.now();
    const elapsed = now - this.lastSubmissionTime;
    if (elapsed < this.RATE_LIMIT_COOLDOWN_MS) {
      const remainingSeconds = Math.ceil((this.RATE_LIMIT_COOLDOWN_MS - elapsed) / 1000);
      return { allowed: false, remainingSeconds };
    }
    return { allowed: true, remainingSeconds: 0 };
  }

  /**
   * Records successful submission timestamp for rate limiting
   */
  public static recordSubmission(): void {
    this.lastSubmissionTime = Date.now();
  }

  /**
   * Validates and cleans form data
   */
  public static validateAndSanitize(data: {
    name: string;
    email: string;
    subject?: string;
    message: string;
    honeypot?: string;
  }): { isValid: boolean; error?: string; cleanData?: SanitizedTransmission } {
    // 1. Honeypot check (ignore if empty or whitespace)
    if (data.honeypot && data.honeypot.trim().length > 0) {
      return { isValid: false, error: 'Automated submission detected. Please submit manually.' };
    }

    // 2. Rate limiting check
    const rateCheck = this.checkRateLimit();
    if (!rateCheck.allowed) {
      return {
        isValid: false,
        error: `Submission frequency limit: Please wait ${rateCheck.remainingSeconds}s before sending another message.`,
      };
    }

    // 3. Name validation
    const cleanName = this.sanitize(data.name || '');
    if (!cleanName || cleanName.length < 2) {
      return { isValid: false, error: 'Please enter your name (minimum 2 characters).' };
    }
    if (cleanName.length > 100) {
      return { isValid: false, error: 'Name must be under 100 characters.' };
    }

    // 4. Email validation
    const cleanEmail = (data.email || '').trim();
    if (!this.isValidEmail(cleanEmail)) {
      return { isValid: false, error: 'Please provide a valid email address (e.g., name@example.com).' };
    }

    // 5. Subject validation
    const cleanSubject = this.sanitize(data.subject || 'GENERAL INQUIRY');

    // 6. Message validation
    const cleanMessage = this.sanitize(data.message || '');
    if (!cleanMessage || cleanMessage.length < 5) {
      return { isValid: false, error: 'Please enter a message (minimum 5 characters).' };
    }
    if (cleanMessage.length > 3000) {
      return { isValid: false, error: 'Message cannot exceed 3,000 characters.' };
    }

    return {
      isValid: true,
      cleanData: {
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
        timestamp: new Date().toISOString(),
      },
    };
  }
}
