import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  Input,
  ModalFooter,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useMeetingService } from "../../../meeting/MeetingProvider";
import { joinMeetingUtils } from "./utils/joinMeetingUtils";
import { useJoinMeetingHooks } from "./hooks/useJoinMeetingHooks";

interface JoinMeetingProps {
  validateName: () => boolean;
  initialJoinId?: string;
}

export const JoinMeeting: React.FC<JoinMeetingProps> = ({
  validateName,
  initialJoinId,
}) => {
  const [isJoinMeetingDialogOpen, setJoinMeetingDialogOpen] = useState<boolean>(
    !!initialJoinId
  );

  const { setMeetingId } = useMeetingService();
  const [textMeetingId, setTextMeetingId] = useState<string>(
    initialJoinId?.replace(/(\d{3})/g, "$1-").replace(/-$/, "") || ""
  );

  useEffect(() => {
    if (initialJoinId) {
      setJoinMeetingDialogOpen(true);
      setTextMeetingId(initialJoinId.replace(/(\d{3})/g, "$1-").replace(/-$/, ""));
    }
  }, [initialJoinId]);
  const { handlemeetingIdChange, validatemeetingId } = joinMeetingUtils();
  const {
    joinMeetingSender,
    validationError,
    setValidationError,
  } = useJoinMeetingHooks();

  const onClick = () => {
    if (!validateName()) {
      return;
    }
    setJoinMeetingDialogOpen(true);
  };

  const onChange = (event: any) => {
    setValidationError("");
    const id = handlemeetingIdChange(event);
    setTextMeetingId(id);
  };

  const handleOnJoin = () => {
    if (!validateName()) return;
    if (!validatemeetingId(textMeetingId)) {
      setValidationError("Invalid Meeting ID");
      return;
    }
    setValidationError("");
    const meetingId = textMeetingId.replaceAll("-", "");
    setMeetingId(meetingId);
    joinMeetingSender(meetingId);
  };

  return (
    <>
      <Button
        flex={1}
        minW="140px"
        variant="outline"
        onClick={onClick}
        borderColor="ink.300"
        color="ink.600"
        fontWeight={600}
        _hover={{ bg: "ink.50", borderColor: "ink.400" }}
      >
        Join Meeting
      </Button>
      <Modal
        isOpen={isJoinMeetingDialogOpen}
        onClose={() => setJoinMeetingDialogOpen(false)}
      >
        <ModalOverlay bg="blackAlpha.600" />
        <ModalContent
          mx={4}
          borderRadius="8px"
          border="1px solid"
          borderColor="ink.200"
          boxShadow="0 4px 24px rgba(26, 35, 50, 0.12)"
        >
          <ModalHeader
            fontFamily="heading"
            fontWeight={600}
            color="ink.700"
            borderBottom="1px solid"
            borderColor="ink.200"
          >
            Join Meeting
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody py={6}>
            <FormControl isInvalid={!!validationError}>
              <FormLabel fontSize="sm" fontWeight={500} color="ink.600">
                Meeting ID
              </FormLabel>
              <Input
                maxLength={11}
                type="text"
                id="meeting-id"
                placeholder="e.g. 123-456-789"
                value={textMeetingId}
                onChange={onChange}
                borderColor="ink.200"
                _focus={{
                  borderColor: "brand.600",
                  boxShadow: "0 0 0 1px var(--chakra-colors-brand-600)",
                }}
              />
              <FormErrorMessage>{validationError}</FormErrorMessage>
            </FormControl>
          </ModalBody>
          <ModalFooter
            borderTop="1px solid"
            borderColor="ink.200"
            pt={4}
          >
            <Button
              variant="outline"
              mr={3}
              onClick={() => setJoinMeetingDialogOpen(false)}
              borderColor="ink.200"
            >
              Cancel
            </Button>
            <Button colorScheme="brand" onClick={handleOnJoin} fontWeight={600}>
              Join
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
