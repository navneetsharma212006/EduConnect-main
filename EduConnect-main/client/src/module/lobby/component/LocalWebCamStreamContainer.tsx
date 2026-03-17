import React from "react";
import { Flex, IconButton, Avatar, Box } from "@chakra-ui/react";
import { FaMicrophone, FaMicrophoneSlash, FaVideo, FaVideoSlash } from "react-icons/fa";
import { useMediaService } from "../../media/useMediaService";
import ReactPlayer from "react-player";

export const LocalWebCamStreamContainer = () => {
  const {
    webCamStream,
    isWebCamEnabled,
    isMicEnabled,
    toggleMic,
    toggleWebCam,
  } = useMediaService();

  const aspectRatio = 16 / 9;

  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      border="1px solid"
      borderColor="ink.200"
      borderRadius="6px"
      position="relative"
      overflow="hidden"
      bg="ink.100"
      aspectRatio={aspectRatio}
      w="100%"
    >
      {isWebCamEnabled ? (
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
            url={webCamStream!}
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
        <Flex h="100%" align="center" justify="center" minH="180px">
          <Avatar size="xl" bg="ink.400" color="white" name="You" />
        </Flex>
      )}
      <Flex
        position="absolute"
        bottom={3}
        left="50%"
        transform="translateX(-50%)"
        gap={3}
        bg="blackAlpha.600"
        borderRadius="full"
        p={2}
      >
        <IconButton
          isRound
          size="sm"
          icon={isMicEnabled ? <FaMicrophone size={14} /> : <FaMicrophoneSlash size={14} />}
          bg={isMicEnabled ? "whiteAlpha.900" : "red.500"}
          color={isMicEnabled ? "ink.700" : "white"}
          onClick={toggleMic}
          aria-label={isMicEnabled ? "mic on" : "mic off"}
          _hover={{ opacity: 0.9 }}
        />
        <IconButton
          isRound
          size="sm"
          icon={isWebCamEnabled ? <FaVideo size={14} /> : <FaVideoSlash size={14} />}
          bg={isWebCamEnabled ? "whiteAlpha.900" : "red.500"}
          color={isWebCamEnabled ? "ink.700" : "white"}
          onClick={toggleWebCam}
          aria-label={isWebCamEnabled ? "camera on" : "camera off"}
          _hover={{ opacity: 0.9 }}
        />
      </Flex>
    </Flex>
  );
};
