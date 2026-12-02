import { useEffect, useRef, useState, type FormEvent } from 'react';

import {
  getChatbotAnswer,
} from '../data/chatbotKnowledge';

import '../styles/chatbot.css';

type ChatMessage = {
  id: number;
  role: 'assistant' | 'user';
  text: string;
  suggestions?: string[];
};

const welcomeMessage: ChatMessage = {
  id: 1,
  role: 'assistant',
  text:
    'Welcome to Dejo Assistant! Ask me about image processing, histograms, color models, or how to use Dejo.',
  suggestions: [
    'What is Grayscale?',
    'What is Histogram?',
    'What is RGB?',
    'What is Dejo?',
  ],
};

export default function DejoChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    welcomeMessage,
  ]);

  const nextId = useRef(2);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      bottomRef.current?.scrollIntoView({
        behavior: 'smooth',
      });
    }
  }, [open, messages]);

  function sendMessage(value: string) {
    const text = value.trim();

    if (!text) return;

    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: 'user',
      text,
    };

    const response = getChatbotAnswer(text);

    const assistantMessage: ChatMessage = {
      id: nextId.current++,
      role: 'assistant',
      text: response.text,
      suggestions: response.suggestions,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);

    setInput('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="dejo-chatbot">
      {open && (
        <section
          className="dejo-chat-window"
          aria-label="Dejo Assistant"
        >
          <header className="dejo-chat-header">
            <div>
              <strong>Dejo Assistant</strong>
              <span>Image Processing & Dejo Guide</span>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              ×
            </button>
          </header>

          <div className="dejo-chat-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`dejo-chat-message ${message.role}`}
              >
                <p>{message.text}</p>

                {message.role === 'assistant' &&
                  message.suggestions &&
                  message.suggestions.length > 0 && (
                    <div className="dejo-chat-suggestions">
                      {message.suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => sendMessage(suggestion)}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            <div ref={bottomRef} />
          </div>

          <form
            className="dejo-chat-form"
            onSubmit={handleSubmit}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              placeholder="Ask about Dejo or image processing..."
              maxLength={300}
              aria-label="Your question"
            />

            <button
              type="submit"
              disabled={!input.trim()}
            >
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="dejo-chat-launcher"
        onClick={() => setOpen((previous) => !previous)}
        aria-label={
          open ? 'Close Dejo Assistant' : 'Open Dejo Assistant'
        }
        aria-expanded={open}
      >
        {open ? '×' : '✦'}
        <span>{open ? 'Close' : 'Ask Dejo'}</span>
      </button>
    </div>
  );
}