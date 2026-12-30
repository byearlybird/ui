import {
  ArchiveIcon,
  MagnifyingGlassIcon,
  PaperPlaneTiltIcon,
  TrayIcon,
} from "@phosphor-icons/react";
import {
  Button,
  EmptyState,
  Input,
  InputGroup,
  InputIcon,
  ListRow,
  ListRowContent,
  ListRowDetail,
  ListRowLeading,
  ListRowMeta,
  ListRowTitle,
  SidebarNav,
  SidebarNavItem,
} from "@byearlybird/ui";
import { useState } from "react";

import { Avatar } from "./avatar";
import { Conversation } from "./conversation";
import type { ChatMessage } from "./conversation";

type Folder = "inbox" | "sent" | "archive";

interface Thread {
  id: string;
  folder: Folder;
  name: string;
  sentAt: string;
  messages: ChatMessage[];
}

const folders = [
  { id: "inbox", label: "Inbox", icon: <TrayIcon /> },
  { id: "sent", label: "Sent", icon: <PaperPlaneTiltIcon /> },
  { id: "archive", label: "Archive", icon: <ArchiveIcon /> },
] as const;

const initialThreads: Thread[] = [
  {
    id: "launch",
    folder: "inbox",
    name: "Isla Heron",
    sentAt: "9:41",
    messages: [
      { from: "them", text: "Is the launch still on for Thursday?" },
      { from: "me", text: "It is. The last review is tomorrow." },
      { from: "them", text: "Great, I'll get the announcement ready." },
    ],
  },
  {
    id: "invoice",
    folder: "inbox",
    name: "Will Swift",
    sentAt: "8:15",
    messages: [
      { from: "them", text: "Could you resend the June invoice?" },
      { from: "them", text: "The link in the first email has expired." },
    ],
  },
  {
    id: "lunch",
    folder: "inbox",
    name: "Olive Martin",
    sentAt: "Tue",
    messages: [{ from: "them", text: "Lunch on Friday? My treat." }],
  },
  {
    id: "photos",
    folder: "sent",
    name: "Jackson Finch",
    sentAt: "Mon",
    messages: [{ from: "me", text: "Here are the photos from the offsite." }],
  },
  {
    id: "welcome",
    folder: "archive",
    name: "Sofia Lark",
    sentAt: "May 2",
    messages: [{ from: "them", text: "Welcome! Ask me anything, any time." }],
  },
];

export function Inbox() {
  const [threads, setThreads] = useState(initialThreads);
  const [folder, setFolder] = useState<Folder>("inbox");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState("launch");

  const matching = threads.filter(
    (thread) =>
      thread.folder === folder &&
      thread.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const openThread =
    matching.find((thread) => thread.id === openId) ?? matching[0];

  function updateThread(id: string, change: Partial<Thread>) {
    setThreads(
      threads.map((thread) =>
        thread.id === id ? { ...thread, ...change } : thread,
      ),
    );
  }

  return (
    <div className="@container">
      <div className="flex flex-col overflow-hidden rounded-content border border-border bg-surface @2xl:h-150 @2xl:flex-row">
        <SidebarNav
          aria-label="Folders"
          className="shrink-0 gap-1 border-b border-border p-3 @2xl:w-40 @2xl:border-e @2xl:border-b-0"
        >
          {folders.map(({ id, label, icon }) => (
            <SidebarNavItem
              key={id}
              active={id === folder}
              href={`#${id}`}
              onClick={(event) => {
                event.preventDefault();
                setFolder(id);
              }}
            >
              {icon}
              {label}
            </SidebarNavItem>
          ))}
        </SidebarNav>

        <div className="flex shrink-0 flex-col gap-3 border-b border-border p-3 @2xl:w-60 @2xl:overflow-y-auto @2xl:border-e @2xl:border-b-0 @5xl:w-80">
          <InputGroup>
            <InputIcon>
              <MagnifyingGlassIcon />
            </InputIcon>
            <Input
              aria-label="Search by name"
              placeholder="Search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </InputGroup>
          <ul className="flex flex-col">
            {matching.map(({ id, name, sentAt, messages }) => (
              <li key={id}>
                <ListRow
                  aria-current={id === openThread?.id ? "page" : undefined}
                  ground="surface"
                  href={`#${id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenId(id);
                  }}
                >
                  <ListRowLeading>
                    <Avatar name={name} />
                  </ListRowLeading>
                  <ListRowContent>
                    <ListRowTitle>{name}</ListRowTitle>
                    <ListRowMeta>{sentAt}</ListRowMeta>
                    <ListRowDetail>{messages.at(-1)?.text}</ListRowDetail>
                  </ListRowContent>
                </ListRow>
              </li>
            ))}
          </ul>
        </div>

        {openThread ? (
          <section
            key={openThread.id}
            aria-label={`Conversation with ${openThread.name}`}
            className="flex min-w-0 flex-1 flex-col gap-4 p-4 @2xl:overflow-y-auto"
          >
            <header className="flex items-center justify-between gap-3">
              <h2 className="truncate text-subhead text-text">
                {openThread.name}
              </h2>
              {openThread.folder !== "archive" && (
                <Button
                  intent="secondary"
                  size="sm"
                  onClick={() =>
                    updateThread(openThread.id, { folder: "archive" })
                  }
                >
                  <ArchiveIcon />
                  Archive
                </Button>
              )}
            </header>
            <Conversation
              messages={openThread.messages}
              onSend={(text) =>
                updateThread(openThread.id, {
                  messages: [...openThread.messages, { from: "me", text }],
                  sentAt: "Now",
                })
              }
            />
          </section>
        ) : (
          <div className="flex min-h-60 flex-1 flex-col">
            <EmptyState
              icon={TrayIcon}
              title="No conversations"
              detail="Try another folder or search."
            />
          </div>
        )}
      </div>
    </div>
  );
}
