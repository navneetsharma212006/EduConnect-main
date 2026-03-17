import React from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@chakra-ui/react";

interface SessionEndedOrLeftDialogProps {
  isMeetingEnded: boolean;
  isLeftMeeting: boolean;
}

export const SessionEndedOrLeftDialog = (
  props: SessionEndedOrLeftDialogProps
) => {
  const { isMeetingEnded, isLeftMeeting } = props;

  const onClose = () => {
    window.close();
  };

  return (
    <Modal
      isOpen={isMeetingEnded || isLeftMeeting}
      onClose={onClose}
      closeOnOverlayClick={false}
      size="sm"
    >
      <ModalOverlay bg="blackAlpha.700" />
      <ModalContent
        mx={4}
        borderRadius="8px"
        border="1px solid"
        borderColor="whiteAlpha.16"
        bg="ink.800"
        color="white"
      >
        <ModalHeader
          fontFamily="heading"
          fontWeight={600}
          borderBottom="1px solid"
          borderColor="whiteAlpha.12"
        >
          {isMeetingEnded
            ? "Meeting ended"
            : "You left the meeting"}
        </ModalHeader>

        <ModalBody py={6} />
        <ModalFooter borderTop="1px solid" borderColor="whiteAlpha.12">
          <Button colorScheme="brand" onClick={onClose} fontWeight={600}>
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
