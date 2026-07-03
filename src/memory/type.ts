import type { MessageParam } from "@anthropic-ai/sdk/resources/messages";
export type Session = {
  sessionId: string;
  createdAt: string;
  updatedAt: string;
  messages: MessageParam[];
};

export type ConversationStore = {
  sessions: Record<string, Session>;
};
