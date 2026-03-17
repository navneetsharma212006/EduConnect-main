import { Avatar, Box, Flex } from "@chakra-ui/react";
import React from "react";
import ReactPlayer from "react-player";

interface StreamPlayerProps {
  stream: MediaStream;
  name: string;
  isEnabled: boolean;
}

export const StreamPlayer = (props: StreamPlayerProps) => {
  const { stream, name, isEnabled } = props;

  return isEnabled ? (
    <Box
      position="relative"
      width="100%"
      style={{
        paddingTop: "75%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ReactPlayer
        url={stream!}
        playing={true}
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />
    </Box>
  ) : (
    <Flex
      width="100%"
      height="100%"
      minH="120px"
      align="center"
      justify="center"
      bg="ink.800"
    >
      <Avatar name={name} size="xl" bg="ink.600" />
    </Flex>
  );
};
