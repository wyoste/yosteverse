"use client";

import React, { FormEvent, useEffect, useRef, useState } from "react";

interface Message {
  id: string;
  sender: "me" | "ai";
  text: string;
}

export function ChatPane() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Welcome to VirtuWill.\nAsk about music, memories, or ideas.",
    },
  ]);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), sender: "me", text },
      {
        id: crypto.randomUUID(),
        sender: "ai",
        text: "Response placeholder (wire to LLaVA backend next).",
      },
    ]);
    setDraft("");
  }

  return (
    <div className="chat">
      <div ref={listRef} className="messages" aria-live="polite">
        {messages.map((message) => (
          <div key={message.id} className={`bubble ${message.sender}`}>
            {message.text}
          </div>
        ))}
      </div>
      <form className="composer" onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          placeholder="Ask something…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
