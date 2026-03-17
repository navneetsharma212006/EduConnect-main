import { IconButton, Tooltip } from "@chakra-ui/react";
import React from "react";
import { BsPeopleFill, BsPeople } from "react-icons/bs";
import { PanelType } from "../../MainView";

interface PeoplePanelButtonProps {
  onIconClick: (panel: PanelType) => void;
  isPeoplePanelActive: boolean;
}

export const PeoplePanelButton = (props: PeoplePanelButtonProps) => {
  const { onIconClick, isPeoplePanelActive } = props;

  return (
    <Tooltip label="Participants" hasArrow placement="bottom" bg="ink.700" color="white">
      <IconButton
        isRound
        variant="ghost"
        color={isPeoplePanelActive ? "brand.400" : "whiteAlpha.800"}
        bg={isPeoplePanelActive ? "whiteAlpha.12" : "transparent"}
        size="md"
        _hover={{ bg: "whiteAlpha.12", color: "white" }}
        icon={
          isPeoplePanelActive ? (
            <BsPeopleFill size={22} />
          ) : (
            <BsPeople size={22} />
          )
        }
        onClick={() => onIconClick(PanelType.people)}
        aria-label="Participants"
      />
    </Tooltip>
  );
};
