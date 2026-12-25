import { BOT_MESSAGE_STORAGE_LIMIT, CONVERSATION_STORAGE_KEY } from "../constants";
import type { ChatMessage } from "../types/mecha";

export function loadHistory(): ChatMessage[] {
  try {
    const stored = localStorage.getItem(CONVERSATION_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.slice(-BOT_MESSAGE_STORAGE_LIMIT);
    }
  } catch (error) {
    console.warn('Failed to load assistant history:', error);
  }
  return [];
}

export function saveHistory(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(CONVERSATION_STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.warn('Failed to save assistant history:', error);
  }
}
