import { Tooltip, IconButton } from "@chakra-ui/react";
import React from "react";
import { MdOutlineScreenShare, MdOutlineStopScreenShare } from "react-icons/md";

interface ScreenShareButtonProps {
  isDisplaySharing: boolean;
  handleScreenShareButton: () => void;
}

export const ScreenShareButton = (props: ScreenShareButtonProps) => {
  const { isDisplaySharing, handleScreenShareButton } = props;

  return (
    <Tooltip
      label={
        isDisplaySharing ? "Stop sharing screen" : "Share screen"
      }
      hasArrow
      placement="top"
      bg="ink.700"
      color="white"
    >
      <IconButton
        isRound
        icon={
          isDisplaySharing ? (
            <MdOutlineStopScreenShare size={22} />
          ) : (
            <MdOutlineScreenShare size={22} />
          )
        }
        bg={isDisplaySharing ? "whiteAlpha.16" : "whiteAlpha.08"}
        color={isDisplaySharing ? "white" : "whiteAlpha.800"}
        onClick={handleScreenShareButton}
        variant="ghost"
        size="md"
        _hover={{ bg: "whiteAlpha.24" }}
        aria-label={
          isDisplaySharing ? "screen sharing on" : "screen sharing off"
        }
      />
    </Tooltip>
  );
};
