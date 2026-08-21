import { google } from 'googleapis';
import { StoredTokens } from './gmailTypes.js';

export const REQUIRED_GMAIL_SCOPES = [
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/gmail.modify'
];

export function isOAuthConfigured(): boolean {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  
  if (!clientId || !clientSecret) return false;
  if (clientId.includes('YOUR_') || clientSecret.includes('YOUR_')) return false;
  return true;
}

export function getDefaultRedirectUri(requestHost?: string): string {
  if (process.env.GOOGLE_REDIRECT_URI && !process.env.GOOGLE_REDIRECT_URI.includes('YOUR_')) {
    return process.env.GOOGLE_REDIRECT_URI;
  }
  
  if (process.env.APP_URL) {
    const baseUrl = process.env.APP_URL.replace(/\/$/, '');
    return `${baseUrl}/api/gmail/oauth/callback`;
  }

  if (requestHost) {
    const protocol = requestHost.includes('localhost') ? 'http' : 'https';
    return `${protocol}://${requestHost}/api/gmail/oauth/callback`;
  }

  return 'http://localhost:3000/api/gmail/oauth/callback';
}

export function getOAuth2Client(redirectUriOverride?: string) {
  const clientId = process.env.GOOGLE_CLIENT_ID || '';
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET || '';
  const redirectUri = redirectUriOverride || getDefaultRedirectUri();

  return new google.auth.OAuth2(clientId, clientSecret, redirectUri);
}

export function generateAuthUrl(stateToken: string, redirectUriOverride?: string): string {
  if (!isOAuthConfigured()) {
    throw new Error('Google OAuth 2.0 credentials (GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET) are not configured in environment variables.');
  }

  const oauth2Client = getOAuth2Client(redirectUriOverride);

  return oauth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: REQUIRED_GMAIL_SCOPES,
    state: stateToken
  });
}

export async function exchangeCodeForTokens(code: string, redirectUriOverride?: string): Promise<StoredTokens> {
  if (!isOAuthConfigured()) {
    throw new Error('Google OAuth credentials not configured on server.');
  }

  const oauth2Client = getOAuth2Client(redirectUriOverride);
  const { tokens } = await oauth2Client.getToken(code);
  return tokens as StoredTokens;
}
