import { ArrowUpIcon } from "@phosphor-icons/react";
import { Input, InputAction, InputGroup } from "@byearlybird/ui";
import { cx } from "class-variance-authority";
import { useState } from "react";

export interface ChatMessage {
  from: "them" | "me";
  text: string;
}

interface ConversationProps {
  messages: ChatMessage[];
  onSend: (text: string) => void;
}

export function Conversation({ messages, onSend }: ConversationProps) {
  const [draft, setDraft] = useState("");

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <ul aria-label="Messages" className="flex flex-col gap-2 text-label">
        {messages.map(({ from, text }, index) => (
          <li
            key={index}
            className={cx(
              "max-w-4/5 rounded-content px-3 py-2",
              from === "me"
                ? "self-end bg-action text-on-action"
                : "self-start bg-surface-hover text-text",
            )}
          >
            {text}
          </li>
        ))}
      </ul>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const text = draft.trim();
          if (text === "") return;
          onSend(text);
          setDraft("");
        }}
      >
        <InputGroup>
          <Input
            aria-label="Message"
            autoComplete="off"
            placeholder="Write a message"
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
          />
          <InputAction aria-label="Send" intent="primary" type="submit">
            <ArrowUpIcon />
          </InputAction>
        </InputGroup>
      </form>
    </div>
  );
}
