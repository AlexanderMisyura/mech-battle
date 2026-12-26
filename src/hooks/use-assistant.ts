import { useState, useEffect } from 'react';
import Cerebras from '@cerebras/cerebras_cloud_sdk';
import type { ChatMessage, Mecha } from '../types/mecha';
import {
  SYSTEM_PROMPT,
  CONVERSATION_STORAGE_KEY,
  MODEL,
} from '../constants';
import { LLM_API_KEY } from '../config';
import { loadHistory, saveHistory } from '../utils/store-messages';

const ERROR_MESSAGE = /* 'Pilot, neural link unstable. Retry command.' */'Can\'t connect';

type UseAssistantReturn = {
  messages: ChatMessage[];
  sendMessage: (userMessage: string, mechas: Mecha[]) => Promise<void>;
  clearHistory: () => void;
  isLoading: boolean;
  error: string | null;
};

function buildMechContext(mechas: Mecha[]): string {
  if (mechas.length === 0) return 'No mechs loaded.';

  const mechList = mechas
    .map((mecha, i) => `  [${i}] ${mecha.name} (ID: ${mecha.id})`)
    .join('\n');

//   return `CURRENT MECH ARRAY (${mechas.length} mechs, odd count confirmed):\n${mechList}\n\n
// Note: The combat matrix is cyclic. Each mech is effective against one other type and vulnerable to one other type. The pilot can rearrange, rename, and add/remove mechs (keeping odd count, minimum 3).`;
    return `CURRENT MOVES ARRAY (${mechas.length} moves):\n${mechList}\n\n
Note: The moves list is cyclic. Each move is effective against one half of others and vulnerable to another half. The player can rearrange, rename, and add/remove moves (keeping odd count, minimum 3).`;
}

export function useAssistant(): UseAssistantReturn {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const history = loadHistory();
    return [{ role: 'system', content: SYSTEM_PROMPT }, ...history];
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const userAndAssistantMessages = messages.filter(
      (message) => message.role !== 'system',
    );
    saveHistory(userAndAssistantMessages);
  }, [messages]);

  const client = new Cerebras({ apiKey: LLM_API_KEY });

  const sendMessage = async (userMessage: string, mechas: Mecha[]) => {
    const mechContext = buildMechContext(mechas);

    const messagesWithContext: ChatMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'system', content: `CONTEXT: ${mechContext}` },
      ...messages.filter((m) => m.role !== 'system'), // старые user/assistant
      { role: 'user', content: userMessage },
    ];

    setMessages(messagesWithContext);
    setIsLoading(true);
    setError(null);

    try {
      const completion = await client.chat.completions.create({
        model: MODEL,
        messages: messagesWithContext.map(({ role, content }) => ({
          role,
          content,
        })),
        max_completion_tokens: 1500,
        temperature: 0.7,
        reasoning_effort: 'low',
      });

      if ('error' in completion) {
        const errorMessage = completion.error.message ?? ERROR_MESSAGE;
        throw new Error(errorMessage);
      }

      let content: string;
      if (!completion.choices || !('message' in completion.choices[0])) {
        content = ERROR_MESSAGE;
      } else {
        content =
          completion.choices[0]?.message?.content ?? 'Assistant offline.';
      }

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content,
      };

      setMessages((messages) => [...messages, assistantMessage]);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : ERROR_MESSAGE;
      console.error('Neural assistant error:', error);
      setError(errorMessage);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: ERROR_MESSAGE,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    setMessages([{ role: 'system', content: SYSTEM_PROMPT }]);
    localStorage.removeItem(CONVERSATION_STORAGE_KEY);
  };

  return { messages, sendMessage, clearHistory, isLoading, error };
}
