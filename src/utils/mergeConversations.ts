import type { IConversation } from "@/types/conversation.type";

const timeOf = (c?: IConversation) => new Date(c?.lastMessageCreatedAt || c?.chat?.updatedAt || 0).getTime();

// Combines the chat list the server just sent with the one on screen.
//
// The list on screen is updated live by socket messages (unread badge, last message). A server answer
// can be older than that: it was requested a moment before the message arrived, or the socket missed
// the message altogether (tab in the background, phone asleep, reconnecting). Taking either list as is
// made the green unread circle disappear or never appear. So:
//  - the server decides which conversations exist, and their order;
//  - the unread count is the larger of the two, so a fresh message is never "un-counted";
//  - the conversation that is open on screen is read, so its count is 0;
//  - the live copy wins for the last message when it is newer than the server's.
export const mergeConversations = (
  onScreen: IConversation[],
  fromServer: IConversation[],
  openChatId?: string
): IConversation[] => {
  const mine = new Map(onScreen?.map((c) => [c?.chat?._id, c]));

  return fromServer?.map((fresh) => {
    const id = fresh?.chat?._id;
    if (id && id === openChatId) return { ...fresh, unreadMessageCount: 0 };

    const live = mine.get(id);
    if (!live) return fresh;

    const unread = Math.max(Number(fresh?.unreadMessageCount) || 0, Number(live?.unreadMessageCount) || 0);
    return { ...(timeOf(live) > timeOf(fresh) ? live : fresh), unreadMessageCount: unread };
  });
};
