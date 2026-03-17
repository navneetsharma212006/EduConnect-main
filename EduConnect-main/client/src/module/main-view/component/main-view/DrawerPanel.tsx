import { Box, CloseButton, Flex } from "@chakra-ui/react";
import React from "react";
import { PanelType } from "../../MainView";
import { ChatPanel } from "../chat/ChatPanel";
import { PeoplePanel } from "../people-panel/PeoplePanel";

interface DrawerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activePanel: PanelType;
}

export const DrawerPanel = (props: DrawerPanelProps) => {
  const { isOpen, onClose, activePanel } = props;

  return (
    <>
      {isOpen && (
        <Box
          position="fixed"
          right={0}
          bottom={0}
          top={0}
          w="360px"
          bg="ink.800"
          color="white"
          boxShadow="-4px 0 24px rgba(0,0,0,0.3)"
          zIndex="overlay"
          borderLeft="1px solid"
          borderColor="whiteAlpha.12"
          overflowY="auto"
        >
          <Flex
            justifyContent="space-between"
            alignItems="center"
            px={5}
            py={4}
            borderBottom="1px solid"
            borderColor="whiteAlpha.12"
          >
            <Box
              fontFamily="heading"
              fontSize="lg"
              fontWeight={600}
              color="white"
            >
              {activePanel === PanelType.people ? "Participants" : "Chat"}
            </Box>
            <CloseButton
              onClick={onClose}
              size="md"
              color="whiteAlpha.700"
              _hover={{ color: "white", bg: "whiteAlpha.12" }}
              borderRadius="6px"
            />
          </Flex>
          <Box height="calc(100% - 65px)" overflow="hidden">
            {activePanel === PanelType.people && <PeoplePanel />}
            {activePanel === PanelType.chat && <ChatPanel />}
          </Box>
        </Box>
      )}
    </>
  );
};
