import { Flex, Input, IconButton } from "@chakra-ui/react";
import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import { ChatMessage } from "./Types";
import { useChatMessage } from "./useChatMessage";
import { useMember } from "../../../members/MemberServiceContext";

export const ChatInputBox = () => {
  const [newMessage, setNewMessage] = useState("");
  const { sendChatMessage } = useChatMessage();
  const { members } = useMember();

  const handleMessageSend = () => {
    if (newMessage.trim() === "") return;

    const newChatMessage: ChatMessage = {
      memberId: members[0].memberId,
      textMessage: newMessage.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    sendChatMessage(newChatMessage);
    setNewMessage("");
  };

  return (
    <Flex
      p={3}
      borderTop="1px solid"
      borderColor="whiteAlpha.12"
      gap={2}
      align="center"
      bg="ink.800"
    >
      <Input
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleMessageSend();
          }
        }}
        placeholder="Type a message..."
        size="md"
        flex={1}
        bg="white"
        border="1px solid"
        borderColor="ink.200"
        color="ink.700"
        _placeholder={{ color: "ink.400" }}
        _focus={{
          borderColor: "brand.500",
          boxShadow: "0 0 0 1px var(--chakra-colors-brand-500)",
        }}
      />
      <IconButton
        onClick={handleMessageSend}
        colorScheme="brand"
        size="md"
        icon={<FaPaperPlane size={16} />}
        aria-label="Send message"
      />
    </Flex>
  );
};
