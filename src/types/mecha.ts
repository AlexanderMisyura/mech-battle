export type Mecha = {
  id: string;
  name: string;
};

export type ChatMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};
