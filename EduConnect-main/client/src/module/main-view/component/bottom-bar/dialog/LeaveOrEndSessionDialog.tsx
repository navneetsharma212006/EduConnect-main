import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  Text,
} from "@chakra-ui/react";
import React from "react";

interface LeaveOrEndSessionDialogProps {
  isOpen: boolean;
  isOrgnizer: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const LeaveOrEndSessionDialog = (
  props: LeaveOrEndSessionDialogProps
) => {
  const { isOpen, isOrgnizer, onClose, onConfirm } = props;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      closeOnOverlayClick={false}
      size="md"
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
          {isOrgnizer ? "End meeting?" : "Leave meeting?"}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody py={6}>
          <Text color="whiteAlpha.800" fontSize="md" lineHeight="tall">
            {isOrgnizer
              ? "This will end the meeting for everyone. You can also just leave if you don't want to end it for others."
              : "Are you sure you want to leave this meeting?"}
          </Text>
        </ModalBody>
        <ModalFooter
          borderTop="1px solid"
          borderColor="whiteAlpha.12"
          gap={3}
        >
          <Button
            variant="outline"
            borderColor="whiteAlpha.24"
            color="white"
            _hover={{ bg: "whiteAlpha.08" }}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            bg="red.500"
            color="white"
            _hover={{ bg: "red.600" }}
            onClick={onConfirm}
          >
            {isOrgnizer ? "End meeting" : "Leave"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
