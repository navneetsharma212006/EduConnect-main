import { Tooltip, IconButton } from "@chakra-ui/react";
import React from "react";
import { BsChatLeftTextFill, BsChatLeftText } from "react-icons/bs";
import { PanelType } from "../../MainView";

interface ChatButtonProps {
  onIconClick: (panel: PanelType) => void;
  isChatPanelActive: boolean;
}

export const ChatButton = (props: ChatButtonProps) => {
  const { onIconClick, isChatPanelActive } = props;

  return (
    <Tooltip label="Chat" hasArrow placement="bottom" bg="ink.700" color="white">
      <IconButton
        isRound
        variant="ghost"
        color={isChatPanelActive ? "brand.400" : "whiteAlpha.800"}
        bg={isChatPanelActive ? "whiteAlpha.12" : "transparent"}
        size="md"
        _hover={{ bg: "whiteAlpha.12", color: "white" }}
        icon={
          isChatPanelActive ? (
            <BsChatLeftTextFill size={20} />
          ) : (
            <BsChatLeftText size={20} />
          )
        }
        onClick={() => onIconClick(PanelType.chat)}
        aria-label="Chat"
      />
    </Tooltip>
  );
};
