/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import ConversationChatListCard from "./ConversationChatListCard";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import {
  selectSelectedChatUser,
  setOnlineUsers,
} from "../../redux/features/conversation/conversationSlice";
import { useSocket } from "../../context/socket-context";
import { IConversation } from "@/types/conversation.type";
import SearchInput from "../ui/Form/ReuseSearchInput";
import { useGetUserData } from "@/context/useGetUserData";
import { getMyChatList } from "@/services/ConversationService/ConversationServiceApi";
import { mergeConversations } from "@/utils/mergeConversations";

const ConversationChatList = ({
  conversation,
  onlineUsers,
}: {
  conversation: IConversation[];
  onlineUsers: any;
}) => {
  console.log(conversation)
  const user = useGetUserData();
  const socket = useSocket()?.socket;
  const dispatch = useAppDispatch();

  const seletedConversation = useAppSelector(selectSelectedChatUser);
  const [chatList, setChatList] = useState<IConversation[]>([]);
  const syncTimer = useRef<number | undefined>(undefined);

  const myUserId = user?.userId;
  const openChatId = seletedConversation?.chat?._id;

  // The open conversation, readable from callbacks that must not be re-created when it changes.
  const openChatIdRef = useRef(openChatId);
  useEffect(() => {
    openChatIdRef.current = openChatId;
  }, [openChatId]);

  // Brings the list up to date with the server (see mergeConversations). The socket is the fast path,
  // but it can miss a message (tab in the background, phone asleep, reconnecting) and a server answer
  // can arrive after a newer socket message, so the unread circle was sometimes missing.
  const syncWithServer = useCallback(async () => {
    const fresh = await getMyChatList(new URLSearchParams(window.location.search).get("search") || "");
    if (!fresh) return;
    setChatList((prev) => mergeConversations(prev, fresh, openChatIdRef.current));
  }, []);

  const handleNewMessage = useCallback((message: any) => {
    const { chatId, text: rawText, sender, time } = message;
    // A picture without text would otherwise show "Žiadne správy" in the list.
    const text = rawText || (message?.images?.length > 0 ? "Obrázok" : "");
    // The unread badge counts messages from the OTHER person only. The socket also delivers the
    // user's own messages (and an open conversation is read as it arrives), so those must not
    // raise the counter.
    const senderId = (sender?._id || sender)?.toString();
    const countsAsUnread =
      !!myUserId && senderId !== myUserId.toString() && chatId !== openChatId;
    const unreadIncrement = countsAsUnread ? 1 : 0;
    // Guarantee a valid, recent timestamp. If the socket payload omits/malforms `time`,
    // an undefined lastMessageCreatedAt sorts as epoch 1970 → the conversation sinks to
    // the bottom instead of rising to the top.
    const messageTime = time || message?.createdAt || new Date().toISOString();

    // Find if this conversation already exists
    setChatList((prevChatList: IConversation[]) => {
      const existingIndex = prevChatList?.findIndex(
        (item) => item?.chat?._id === chatId
      );

      if (existingIndex !== -1) {
        // Update the existing conversation and move it to the top of the list
        const updated: IConversation = {
          ...prevChatList[existingIndex],
          lastMessage: text,
          lastMessageSender: sender?._id,
          lastMessageCreatedAt: messageTime,
          unreadMessageCount:
            (prevChatList[existingIndex]?.unreadMessageCount || 0) + unreadIncrement,
        };

        const rest = prevChatList?.filter((_, index) => index !== existingIndex);
        return [updated, ...rest];
      } else {
        // If this is a new conversation
        const newConversation: IConversation = {
          chat: {
            _id: chatId,
            users: [sender], // you might need to merge with self if needed
            createdBy: sender?._id,
            unreadCounts: unreadIncrement,
            blockedUsers: null,
            createdAt: messageTime,
            updatedAt: messageTime,
            __v: 0,
          },
          lastMessage: text,
          message: text,
          lastMessageSender: sender?._id,
          unreadMessageCount: unreadIncrement,
          lastMessageCreatedAt: messageTime,
        };

        return [newConversation, ...prevChatList];
      }
    });
  }, [myUserId, openChatId]);

  useEffect(() => {
    if (!socket) {
      return;
    }

    if (!socket?.connected) {
      socket?.connect();
    }

    const onNewMessage = (message: any) => {
      if (message?.approvalStatus === "rejected") return;

      if (message?.approvalStatus === "pending") {
        const senderId = message?.sender?._id || message?.sender;
        if (senderId !== user?.userId) {
          return;
        }
      }

      handleNewMessage(message);

      // A moment later, check with the server: it also counts what this event may not have shown.
      window.clearTimeout(syncTimer.current);
      syncTimer.current = window.setTimeout(syncWithServer, 1500);
    };
    const onOnlineUser = (online: any) => {
      dispatch(setOnlineUsers(online));
    };

    // Socket (re)connected: messages sent while it was down never arrived as events.
    const onConnect = () => syncWithServer();
    // Tab or phone app brought back to the front: timers and sockets are throttled in the background.
    const onVisible = () => {
      if (document.visibilityState === "visible") syncWithServer();
    };

    socket?.on(`newMessage`, onNewMessage);
    socket?.on("onlineUser", onOnlineUser);
    socket?.on("connect", onConnect);
    document.addEventListener("visibilitychange", onVisible);

    // Remove only our own handlers: other components (the navbar badge) listen to the same events.
    return () => {
      socket?.off("onlineUser", onOnlineUser);
      socket?.off("newMessage", onNewMessage);
      socket?.off("connect", onConnect);
      document.removeEventListener("visibilitychange", onVisible);
      window.clearTimeout(syncTimer.current);
    };
  }, [dispatch, handleNewMessage, socket, user?.userId, syncWithServer]);

  // The page sends a new list whenever it is rendered again on the server (opening a conversation,
  // sending a message). Merge it instead of replacing, so a message the socket delivered a moment
  // earlier is not lost.
  useEffect(() => {
    if (conversation) {
      setChatList((prev) => mergeConversations(prev, conversation, openChatIdRef.current));
    }
  }, [conversation]);

  // Opening a conversation reads it: clear its unread counter in the list right away (the list
  // only reloads with the page). The server marks it read while the messages load, so a moment
  // later the navbar badge is asked to refresh.
  useEffect(() => {
    if (!openChatId) return;
    setChatList((prev) =>
      prev?.map((item) =>
        item?.chat?._id === openChatId && item?.unreadMessageCount > 0
          ? { ...item, unreadMessageCount: 0 }
          : item
      )
    );
    const timer = setTimeout(
      () => window.dispatchEvent(new Event("frafol:chat-read")),
      1000
    );
    return () => clearTimeout(timer);
  }, [openChatId]);

  // Newest activity first. Fall back to the chat's updatedAt when a conversation has no
  // lastMessageCreatedAt yet, so the initial server list is ordered too.
  const filteredConversations = useMemo(() => {
    return chatList?.slice()?.sort((a: any, b: any) => {
      const dateA = new Date(
        a?.lastMessageCreatedAt || a?.chat?.updatedAt || 0
      ).getTime();
      const dateB = new Date(
        b?.lastMessageCreatedAt || b?.chat?.updatedAt || 0
      ).getTime();
      return dateB - dateA;
    });
  }, [chatList]);

  return (
    <div
      className={`w-full lg:w-[400px] overflow-y-auto px-3 border-r-2 border-secondary-color/20 ${seletedConversation ? "hidden lg:block" : "block lg:block"
        }`}
    >
      <div className="sticky top-0 z-20   pt-5 !bg-primary-color">
        <div className=" flex justify-between items-center pe-4  text-base sm:text-xl md:text-2xl lg:text-3xl text-secondary-color font-bold mt-3">
          Správy
        </div>
        <div className="mt-3 w-full">
          <SearchInput
            placeholder="Hľadať konverzácie"
            className="!w-full gap-0 "
            isPage={false}
            formClassName="!w-full !-mb-2 !h-fit"
            inputClassName="!w-full !bg-[#EFEFEF] text-base-color !py-3 !px-2 w-full !mb-0"
          />
        </div>
      </div>
      <div className="h-fit mb-3">
        <div className=" text-gray-300 bg-white   ">
          {filteredConversations?.map((conversation: IConversation) => {
            // Compute the image source URL
            const chatPartner =
              conversation?.chat?.users?.find(
                (u) => u?._id?.toString() !== user?.userId?.toString()
              ) || conversation?.chat?.users?.[0];
            const imageUrlSrc = chatPartner?.profileImage;

            // Return the JSX
            return (
              <ConversationChatListCard
                key={conversation?.chat?._id}
                conversation={conversation}
                imageUrlSrc={imageUrlSrc}
                onlineUsers={onlineUsers}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ConversationChatList;
