import { CloseIcon } from "@chakra-ui/icons";
import { useDisclosure, Tooltip, IconButton } from "@chakra-ui/react";
import React, { useCallback } from "react";
import { SessionEndedOrLeftDialog } from "../dialog/SessionEndedOrLeftDialog";
import { LeaveOrEndSessionDialog } from "../dialog/LeaveOrEndSessionDialog";
import { useMeetingService } from "../../../../meeting/MeetingProvider";

interface LeaveButtonProps {
  onLeaveSession: () => void;
  onEndSession: () => void;
  isMeetingEnded: boolean;
}

export const LeaveButton = ({
  onLeaveSession,
  onEndSession,
  isMeetingEnded,
}: LeaveButtonProps) => {
  const {
    isOpen: isConfirmOpen,
    onOpen: onConfirmOpen,
    onClose: onConfirmClose,
  } = useDisclosure();
  const {
    isOpen: isResultOpen,
    onOpen: onResultOpen,
  } = useDisclosure();
  const { isOrganizer } = useMeetingService();

  const handleConfirm = useCallback(() => {
    if (isOrganizer) {
      onEndSession();
    } else {
      onLeaveSession();
    }
    onConfirmClose();
    onResultOpen();
  }, [isOrganizer, onConfirmClose, onEndSession, onLeaveSession, onResultOpen]);

  return (
    <>
      <Tooltip
        label={isOrganizer ? "End meeting" : "Leave meeting"}
        hasArrow
        placement="top"
        bg="ink.700"
        color="white"
      >
        <IconButton
          isRound
          icon={<CloseIcon />}
          bg="red.500"
          color="white"
          onClick={onConfirmOpen}
          variant="solid"
          size="md"
          _hover={{ bg: "red.600" }}
          aria-label={isOrganizer ? "End meeting" : "Leave meeting"}
        />
      </Tooltip>
      <LeaveOrEndSessionDialog
        isOpen={isConfirmOpen}
        isOrgnizer={isOrganizer}
        onClose={onConfirmClose}
        onConfirm={handleConfirm}
      />
      <SessionEndedOrLeftDialog
        isMeetingEnded={isMeetingEnded}
        isLeftMeeting={isResultOpen}
      />
    </>
  );
};
