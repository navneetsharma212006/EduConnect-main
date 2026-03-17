import React, { useEffect } from "react";
import { Box, Flex, Text, Button } from "@chakra-ui/react";
import { CreateMeeting } from "./component/CreateMeeting";
import { StartMeeting } from "./component/StartMeeting";
import { LocalWebCamStreamContainer } from "./component/LocalWebCamStreamContainer";
import { JoinMeeting } from "./component/join-meeting/JoinMeeting";
import { NameInputForm } from "./component/NameInputForm";
import { useLobbyHooks } from "./hooks/useLobbyHooks";
import { useMeetingService } from "../meeting/MeetingProvider";
import { useMeetings } from "../../context/MeetingsContext";

interface LobbyProps {
  onBack?: () => void;
  isEmbedded?: boolean;
  initialMeetingId?: string;
  initialJoinId?: string;
}

export const Lobby = ({
  onBack,
  isEmbedded,
  initialMeetingId,
  initialJoinId,
}: LobbyProps) => {
  const { meetingStatus, meetingId } = useMeetingService();
  const { addMeeting } = useMeetings();

  const {
    handleCreateMeeting,
    handleResumeMeeting,
    name,
    handleNameChange,
    nameValidationError,
    validateName,
  } = useLobbyHooks({ initialMeetingId, initialJoinId });

  useEffect(() => {
    if (meetingStatus === "created" && meetingId) {
      addMeeting(meetingId);
    }
  }, [meetingStatus, meetingId, addMeeting]);

  const isResumeMode = !!initialMeetingId;

  return (
    <Flex
      direction="column"
      minH={isEmbedded ? "auto" : "100vh"}
      bg="surface.light"
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bgImage="radial-gradient(circle at 20% 20%, rgba(30, 95, 116, 0.04) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(30, 95, 116, 0.03) 0%, transparent 50%)"
        pointerEvents="none"
      />

      <Flex
        position="relative"
        justify={isEmbedded && onBack ? "space-between" : "center"}
        align="center"
        py={8}
        px={6}
        borderBottom="1px solid"
        borderColor="ink.200"
      >
        {isEmbedded && onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            position="absolute"
            left={4}
          >
            ← Back
          </Button>
        )}
        <Text
          fontFamily="heading"
          fontSize={{ base: "xl", md: "2xl" }}
          fontWeight={700}
          color="ink.700"
          letterSpacing="-0.02em"
        >
          EduConnect
        </Text>
        <Text
          ml={3}
          fontSize="sm"
          color="ink.400"
          fontWeight={500}
          display={{ base: "none", sm: "block" }}
        >
          Video collaboration for education
        </Text>
      </Flex>

      <Flex
        position="relative"
        flex={1}
        direction="column"
        align="center"
        justify="center"
        px={6}
        py={10}
      >
        <Box
          w="100%"
          maxW="420px"
          bg="white"
          borderRadius="8px"
          border="1px solid"
          borderColor="ink.200"
          boxShadow="0 1px 3px rgba(26, 35, 50, 0.06)"
          p={8}
        >
          <LocalWebCamStreamContainer />

          {meetingStatus === "created" ? (
            <StartMeeting />
          ) : isResumeMode ? (
            <>
              <NameInputForm
                name={name}
                handleNameChange={handleNameChange}
                nameValidationError={nameValidationError}
              />
              <Button
                mt={6}
                w="100%"
                colorScheme="brand"
                onClick={() => handleResumeMeeting?.(initialMeetingId!)}
                fontWeight={600}
              >
                Continue to Meeting
              </Button>
            </>
          ) : (
            <>
              <NameInputForm
                name={name}
                handleNameChange={handleNameChange}
                nameValidationError={nameValidationError}
              />
              <Flex
                direction={{ base: "column", sm: "row" }}
                gap={3}
                mt={6}
                justify="center"
                align="stretch"
              >
                <CreateMeeting onClick={handleCreateMeeting} />
                <JoinMeeting
                  validateName={validateName}
                  initialJoinId={initialJoinId}
                />
              </Flex>
            </>
          )}
        </Box>
      </Flex>
    </Flex>
  );
};
