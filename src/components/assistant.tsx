import type { Mecha } from '../types/mecha.ts';
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { playSfx } from '@/components/evangelion/sfx';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { useAssistant } from '../hooks/use-assistant.ts';
import { useEffect, useRef, useState } from 'react';
import { cn } from 'cn';
import { EvaProgress } from '@/components/evangelion/progress.tsx';

type AssistantProps = {
  mechas: Mecha[];
};

export function Assistant({ mechas }: AssistantProps) {
  const { messages, sendMessage, clearHistory, isLoading, error } =
    useAssistant();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = (behavior: ScrollOptions['behavior']) =>
    messagesEndRef.current?.scrollIntoView({ behavior });

  useEffect(() => {
    scrollToEnd('smooth');
  }, [messages]);

  const handleSend = async () => {
    const userMessage = input.trim();
    if (!userMessage || isLoading) return;

    setInput('');

    await sendMessage(userMessage, mechas);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Dialog onOpenChangeComplete={() => scrollToEnd('instant')}>
      <DialogTrigger
        data-variant="nominal"
        className="eu-btn pointer-events-auto"
        onClick={() => playSfx('click')}
      >
        ASK ASSISTANT
      </DialogTrigger>
      <DialogBackdrop className="eu-dialog-backdrop" />
      <DialogContent
        className={'eu-dialog pointer-events-auto p-4 w-full! max-w-4xl'}
      >
        <DialogTitle className="eu-sm-title-jp mb-2 text-2xl">
          {/* NEUROMODULAR ASSISTANT */}
          ASSISTANT
        </DialogTitle>
        <div>
          <div className="p-2 bg-[#110a0b] mb-4 max-h-[70dvh] overflow-y-auto font-mono">
            {messages
              .filter((m) => m.role !== 'system')
              .map((msg, index) => (
                <div key={index} className="mb-4">
                  <div
                    className={cn(
                      'text-base mb-4 tracking-widest',
                      `${msg.role === 'user' ? 'text-green-600' : 'text-yellow-600'}`,
                    )}
                  >
                    {msg.role === 'user' ? 'PLAYER' : 'ASSISTANT'}
                  </div>

                  <div className="leading-6 font-light text-base text-gray-300 whitespace-pre-wrap text-left">
                    {msg.content}
                  </div>
                </div>
              ))}

            {isLoading && (
              <div className="mb-4 mt-4 tracking-widest">
                <div className="text-center text-base mb-4 text-yellow-600">
                  ASSISTANT
                </div>
                <div className="flex justify-center">
                  <EvaProgress
                    className="max-w-2xs items-center"
                    indeterminate
                    size="sm"
                    tone="red"
                    label={
                      <div className="text-2xl text-wrap">
                        {/* CONNECTING CORTEX */}
                        THINKING...
                      </div>
                    }
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <Input
            className="eu-input mb-4 max-w-lg"
            value={input}
            onValueChange={(value) => {
              playSfx('click');
              setInput(value);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Command the Assistant..."
            disabled={isLoading}
          />
        </div>
        <div className="flex justify-center gap-2">
          <Button
            className="eu-btn"
            data-variant="emergency"
            onClick={() => {
              playSfx('click');
              clearHistory();
            }}
            title="Clear conversation"
          >
            {/* CLEAR NEURAL LINK */}
            CLEAR CONVERSATION
          </Button>
          <DialogClose
            className="eu-btn pointer-events-auto"
            onClick={() => playSfx('click')}
          >
            {/* DISCONNECT */}
            CLOSE
          </DialogClose>
          <Button
            className="eu-btn"
            data-variant="nominal"
            onClick={() => {
              playSfx('click');
              handleSend();
            }}
            disabled={!input.trim() || isLoading}
          >
            {/* TRANSMIT */}
            SEND
          </Button>
        </div>
        {error && (
          <div className="eu-alert mt-4" data-variant="warning" role="alert">
            <div className="eu-alert-rail" aria-hidden />
            <div className="eu-alert-body">
              <div className="eu-alert-head">
                <span className="eu-alert-title">
                  {/* NEURAL LINK DISRUPTION: {error} */}
                  ERROR: {error}
                </span>
              </div>
              <Button
                className="eu-btn"
                data-variant="emergency"
                onClick={() => window.location.reload()}
                /* title="Reload" */
              >
                {/* RECONNECT */}RELOAD
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
