import { Flex } from "@chakra-ui/react";
import React from "react";
import { InfoDialog } from "./InfoDialog";
import { PanelType } from "../../MainView";
import { ChatButton } from "./ChatButton";
import { PeoplePanelButton } from "./PeoplePanelButton";

interface TopBarProps {
  onIconClick: (panel: PanelType) => void;
  activePanel: PanelType;
}

export const TopBar = ({ onIconClick, activePanel }: TopBarProps) => {
  const isPeoplePanelActive = activePanel === PanelType.people;
  const isChatPanelActive = activePanel === PanelType.chat;

  return (
    <Flex
      justify="space-between"
      align="center"
      px={6}
      py={4}
      bg="ink.900"
      borderBottom="1px solid"
      borderColor="whiteAlpha.12"
    >
      <Flex align="center" gap={4}>
        <InfoDialog />
      </Flex>
      <Flex gap={1}>
        <PeoplePanelButton
          onIconClick={onIconClick}
          isPeoplePanelActive={isPeoplePanelActive}
        />
        <ChatButton
          onIconClick={onIconClick}
          isChatPanelActive={isChatPanelActive}
        />
      </Flex>
    </Flex>
  );
};
