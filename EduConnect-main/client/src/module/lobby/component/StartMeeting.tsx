import React from "react";
import { Box, Button, Text, useClipboard } from "@chakra-ui/react";
import { useMeetingService } from "../../meeting/MeetingProvider";
import { useNavigate } from "react-router-dom";
import { useRTC } from "../../rtc/RtcProvider";
import { useMediaService } from "../../media/useMediaService";
import { useMember } from "../../members/MemberServiceContext";

export const StartMeeting = () => {
  const { meetingId, setIsOrganizer, setMeetingStatus } = useMeetingService();
  const { hasCopied, onCopy } = useClipboard(meetingId || "");
  const { members, updateStream } = useMember();
  const { send } = useRTC();
  const navigate = useNavigate();
  const { webCamStream, isWebCamEnabled } = useMediaService();

  const startMeeting = () => {
    send("start-meeting", { meetingId });
    setIsOrganizer(true);
    setMeetingStatus("started");
    updateLocalStream();
    navigate(`/meeting/${meetingId}`);
  };

  const updateLocalStream = () => {
    if (members.length > 0) {
      const { memberId } = members[0];
      updateStream({
        memberId,
        connectionType: "media",
        streamType: "video",
        stream: webCamStream!,
        isEnabled: isWebCamEnabled,
      });
    }
  };

  const formattedId = meetingId?.replace(/(\d{3})/g, "$1-").replace(/-$/, "") ?? "";

  return (
    <Box mt={6}>
      <Text fontSize="md" color="ink.600" mb={4} fontWeight={500}>
        Hi {members[0]?.name}
      </Text>
      <Text fontSize="sm" color="ink.500" mb={2}>
        Meeting ID
      </Text>
      <Box
        display="flex"
        alignItems="center"
        gap={3}
        p={3}
        bg="ink.50"
        borderRadius="6px"
        border="1px solid"
        borderColor="ink.200"
        mb={4}
      >
        <Text fontFamily="mono" fontSize="md" fontWeight={600} color="ink.700">
          {formattedId}
        </Text>
        <Button
          size="sm"
          variant="outline"
          onClick={onCopy}
          borderColor="ink.200"
          color="ink.600"
          _hover={{ bg: "ink.100", borderColor: "ink.300" }}
        >
          {hasCopied ? "Copied" : "Copy"}
        </Button>
      </Box>
      <Text fontSize="sm" color="ink.500" mb={4}>
        Share this ID with participants. Start when everyone is ready.
      </Text>
      <Box
        p={3}
        bg="brand.50"
        borderRadius="6px"
        border="1px solid"
        borderColor="brand.200"
        mb={4}
      >
        <Text fontSize="sm" color="brand.800">
          Meeting created. Only start when you&apos;re ready to begin.
        </Text>
      </Box>
      <Button
        w="100%"
        colorScheme="brand"
        onClick={startMeeting}
        size="md"
        fontWeight={600}
      >
        Start Meeting
      </Button>
    </Box>
  );
};
