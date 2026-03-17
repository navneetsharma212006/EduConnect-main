import { Tooltip, IconButton } from "@chakra-ui/react";
import React from "react";
import { FaVideo, FaVideoSlash } from "react-icons/fa";

interface WebCamButtonProps {
  isWebCamEnabled: boolean;
  handleWebCamButton: () => void;
}

export const WebCamButton = (props: WebCamButtonProps) => {
  const { isWebCamEnabled, handleWebCamButton } = props;

  return (
    <Tooltip
      label={isWebCamEnabled ? "Turn off camera" : "Turn on camera"}
      hasArrow
      placement="top"
      bg="ink.700"
      color="white"
    >
      <IconButton
        isRound
        icon={isWebCamEnabled ? <FaVideo size={18} /> : <FaVideoSlash size={18} />}
        bg={isWebCamEnabled ? "whiteAlpha.16" : "red.500"}
        color="white"
        onClick={handleWebCamButton}
        variant="ghost"
        size="md"
        _hover={{
          bg: isWebCamEnabled ? "whiteAlpha.24" : "red.600",
        }}
        aria-label={isWebCamEnabled ? "camera on" : "camera off"}
      />
    </Tooltip>
  );
};
