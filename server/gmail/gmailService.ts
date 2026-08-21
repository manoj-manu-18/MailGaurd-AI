import { gmail_v1 } from 'googleapis';
import { parseGmailMessage } from './gmailParser.js';
import { NormalizedEmail } from '../../src/types.js';

export async function getGmailProfile(gmailClient: gmail_v1.Gmail) {
  const response = await gmailClient.users.getProfile({ userId: 'me' });
  return {
    emailAddress: response.data.emailAddress || 'connected-user@gmail.com',
    messagesTotal: response.data.messagesTotal || 0,
    threadsTotal: response.data.threadsTotal || 0,
    historyId: response.data.historyId || '0'
  };
}

export async function getRecentMessageSummaries(gmailClient: gmail_v1.Gmail, maxResults = 5) {
  const listResponse = await gmailClient.users.messages.list({
    userId: 'me',
    maxResults
  });

  return listResponse.data.messages || [];
}

export async function getNormalizedMessageById(gmailClient: gmail_v1.Gmail, messageId: string): Promise<NormalizedEmail> {
  const messageResponse = await gmailClient.users.messages.get({
    userId: 'me',
    id: messageId,
    format: 'full'
  });

  return parseGmailMessage(messageResponse.data);
}

export async function getRecentNormalizedMessages(gmailClient: gmail_v1.Gmail, maxResults = 5): Promise<NormalizedEmail[]> {
  const messagesList = await getRecentMessageSummaries(gmailClient, maxResults);
  const normalizedList: NormalizedEmail[] = [];

  for (const item of messagesList) {
    if (item.id) {
      try {
        const email = await getNormalizedMessageById(gmailClient, item.id);
        normalizedList.push(email);
      } catch (err) {
        console.error(`Failed to fetch and parse Gmail message ID ${item.id}:`, err);
      }
    }
  }

  return normalizedList;
}

/**
 * Moves a message to Spam/Quarantine in Gmail by adding SPAM label and removing INBOX label.
 */
export async function moveGmailMessageToSpam(gmailClient: gmail_v1.Gmail, rawMessageId: string) {
  const response = await gmailClient.users.messages.modify({
    userId: 'me',
    id: rawMessageId,
    requestBody: {
      addLabelIds: ['SPAM'],
      removeLabelIds: ['INBOX']
    }
  });
  return response.data;
}

/**
 * Marks a message safe in Gmail by removing SPAM label and ensuring INBOX label is present.
 */
export async function markGmailMessageSafe(gmailClient: gmail_v1.Gmail, rawMessageId: string) {
  const response = await gmailClient.users.messages.modify({
    userId: 'me',
    id: rawMessageId,
    requestBody: {
      addLabelIds: ['INBOX'],
      removeLabelIds: ['SPAM']
    }
  });
  return response.data;
}

