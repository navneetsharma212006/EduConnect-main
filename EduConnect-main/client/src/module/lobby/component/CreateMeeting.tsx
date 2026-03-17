import { Button } from "@chakra-ui/react";
import React from "react";

interface CreateMeetingProps {
  onClick: () => void;
}

export const CreateMeeting: React.FC<CreateMeetingProps> = ({ onClick }) => {
  return (
    <Button
      colorScheme="brand"
      onClick={onClick}
      size="md"
      flex={1}
      minW="140px"
      fontWeight={600}
      _hover={{ transform: "translateY(-1px)" }}
      transition="all 0.15s ease"
    >
      Create Meeting
    </Button>
  );
};
