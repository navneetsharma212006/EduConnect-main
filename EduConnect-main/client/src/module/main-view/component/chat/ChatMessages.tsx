import { Box, Flex, Text } from "@chakra-ui/react";
import React from "react";
import { ChatMessage } from "./Types";
import { Member } from "../../../members/types";

interface ChatMessagesProps {
  messages: ChatMessage[];
  getMember: (memberId: string) => Member | undefined;
}

export const ChatMessages = (props: ChatMessagesProps) => {
  const { messages, getMember } = props;

  return (
    <Box overflowY="auto" flex={1} p={4} pb={2}>
      {messages.map((message: ChatMessage, index: number) =>
        Message(index, message, getMember)
      )}
    </Box>
  );
};

const Message = (
  index: number,
  message: ChatMessage,
  getMember: (memberId: string) => Member | undefined
) => {
  const member = getMember(message.memberId);
  const name = member?.isLocal ? "You" : member?.name;
  const time = message.time;
  const textMessage = message.textMessage;
  const isLocal = member?.isLocal;

  return (
    <Flex
      key={index}
      direction="column"
      align={isLocal ? "flex-end" : "flex-start"}
      mb={4}
    >
      <Flex
        maxW="85%"
        px={4}
        py={3}
        borderRadius="8px"
        bg={isLocal ? "brand.600" : "whiteAlpha.12"}
        border={isLocal ? "none" : "1px solid"}
        borderColor="whiteAlpha.08"
      >
        <Flex direction="column" align={isLocal ? "flex-end" : "flex-start"}>
          <Text fontSize="xs" color="whiteAlpha.600" mb={1}>
            {name} · {time}
          </Text>
          <Text fontSize="md" color="white">
            {textMessage}
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
};
