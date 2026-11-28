"use server";
/* eslint-disable @typescript-eslint/no-explicit-any */
import TagTypes from "@/helpers/config/TagTypes";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { updateTag } from "next/cache";

export const createConversation = async (req: { body: any; params: any }) => {
  try {
    const { body } = req; // ✅ destructure
    const res = await fetchWithAuth(
      `/chat/create`, // now correct
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // Add content type header for JSON
        },
        body: JSON.stringify(body) as any,
      }
    );
    const result = await res.json();
    updateTag(TagTypes.conversation);

    return result;
  } catch (error: any) {
    return Error(error);
  }
};

export const sendFiles = async (req: { body: any; params: any }) => {
  try {
    const { body } = req; // ✅ destructure
    const res = await fetchWithAuth(
      `/message/file-upload`, // now correct
      {
        method: "POST",
        body: body,
      }
    );
    const result = await res.json();

    return result;
  } catch (error: any) {
    return Error(error);
  }
};

// The user's chat list straight from the server (not cached), to bring the list on screen up to date
// after a message the socket may have missed. Returns null on any failure so the caller keeps its list.
export const getMyChatList = async (search = ""): Promise<any[] | null> => {
  try {
    const res = await fetchWithAuth(
      `/chat/my-chat-list?search=${encodeURIComponent(search)}`,
      { cache: "no-store" },
      { logoutOnAuthFailure: false }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data?.data) ? data?.data : null;
  } catch {
    return null;
  }
};

// Total unread messages over all of the user's conversations, for the navbar badge. It is the
// same per-conversation `unreadMessageCount` the chat list shows. Returns null on any failure so
// the caller keeps the badge it already has.
export const getUnreadMessageCount = async (): Promise<number | null> => {
  try {
    const res = await fetchWithAuth(
      `/chat/my-chat-list`,
      { cache: "no-store" },
      { logoutOnAuthFailure: false }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const list: any[] = Array.isArray(data?.data) ? data?.data : [];
    return list?.reduce((sum, item) => sum + (Number(item?.unreadMessageCount) || 0), 0);
  } catch {
    return null;
  }
};
