export type Mecha = {
  id: string;
  name: string;
};

export type ChatMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};


export type VerificationState = 'valid' | 'invalid' | 'indeterminate';
