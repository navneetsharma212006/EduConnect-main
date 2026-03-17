import { Tooltip, IconButton } from "@chakra-ui/react";
import React from "react";
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";

interface MicrophoneButtonProps {
  isMicEnabled: boolean;
  handleMicButton: () => void;
}

export const MicrophoneButton = (props: MicrophoneButtonProps) => {
  const { isMicEnabled, handleMicButton } = props;

  return (
    <Tooltip
      label={isMicEnabled ? "Mute microphone" : "Unmute microphone"}
      hasArrow
      placement="top"
      bg="ink.700"
      color="white"
    >
      <IconButton
        isRound
        icon={isMicEnabled ? <FaMicrophone size={18} /> : <FaMicrophoneSlash size={18} />}
        bg={isMicEnabled ? "whiteAlpha.16" : "red.500"}
        color={isMicEnabled ? "white" : "white"}
        onClick={handleMicButton}
        variant="ghost"
        size="md"
        _hover={{
          bg: isMicEnabled ? "whiteAlpha.24" : "red.600",
        }}
        aria-label={isMicEnabled ? "mic on" : "mic off"}
      />
    </Tooltip>
  );
};
