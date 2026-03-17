import React, { useState } from "react";
import {
  Box,
  Flex,
  Text,
  Button,
  Input,
  SimpleGrid,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  IconButton,
  useToast,
} from "@chakra-ui/react";
import { useMeetings } from "../context/MeetingsContext";
import { MainLayout } from "../components/layout/MainLayout";
import { Lobby } from "../module/lobby/Lobby";
import { useMeetingService } from "../module/meeting/MeetingProvider";
import { FaPlus, FaVideo, FaTrash } from "react-icons/fa";

export const ClassesPage = () => {
  const { meetings, removeMeeting } = useMeetings();
  const { setMeetingId, setMeetingStatus, setIsOrganizer } = useMeetingService();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [joinId, setJoinId] = useState("");
  const [showLobby, setShowLobby] = useState(false);
  const [lobbyMode, setLobbyMode] = useState<
    "create" | "resume" | "join"
  >("create");
  const [resumeMeetingId, setResumeMeetingId] = useState<string | undefined>();
  const [joinMeetingId, setJoinMeetingId] = useState<string | undefined>();
  const toast = useToast();

  const handleCreateNew = () => {
    setMeetingId("");
    setMeetingStatus("not-created");
    setIsOrganizer(false);
    setLobbyMode("create");
    setResumeMeetingId(undefined);
    setJoinMeetingId(undefined);
    setShowLobby(true);
  };

  const handleStartMeeting = (meetingId: string) => {
    setMeetingId(meetingId);
    setIsOrganizer(true);
    setMeetingStatus("not-created");
    setLobbyMode("resume");
    setResumeMeetingId(meetingId);
    setJoinMeetingId(undefined);
    setShowLobby(true);
  };

  const handleJoinById = () => {
    const cleanId = joinId.replace(/-/g, "").trim();
    if (!cleanId || cleanId.length < 9) {
      toast({
        title: "Invalid Meeting ID",
        status: "error",
        duration: 3000,
      });
      return;
    }
    setMeetingId(cleanId);
    setIsOrganizer(false);
    setMeetingStatus("not-created");
    setLobbyMode("join");
    setJoinMeetingId(joinId);
    setResumeMeetingId(undefined);
    setShowLobby(true);
    setJoinId("");
    onClose();
  };

  if (showLobby) {
    return (
      <Lobby
        onBack={() => setShowLobby(false)}
        isEmbedded
        initialMeetingId={lobbyMode === "resume" ? resumeMeetingId : undefined}
        initialJoinId={lobbyMode === "join" ? joinMeetingId : undefined}
      />
    );
  }

  return (
    <MainLayout>
      <Box py={12} px={6}>
        <Flex maxW="1000px" mx="auto" direction="column">
          <Flex
            justify="space-between"
            align={{ base: "flex-start", md: "center" }}
            direction={{ base: "column", md: "row" }}
            gap={4}
            mb={10}
          >
            <Box>
              <Text
                fontFamily="heading"
                fontSize="2xl"
                fontWeight={700}
                color="ink.700"
              >
                My Classes
              </Text>
              <Text color="ink.500" mt={1}>
                Create new classes or join existing ones
              </Text>
            </Box>
            <Flex gap={3} flexWrap="wrap">
              <Button
                leftIcon={<FaPlus size={14} />}
                colorScheme="brand"
                onClick={handleCreateNew}
                fontWeight={600}
              >
                Create Class
              </Button>
              <Button variant="outline" borderColor="ink.300" onClick={onOpen}>
                Join by ID
              </Button>
            </Flex>
          </Flex>

          <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent mx={4}>
              <ModalHeader fontFamily="heading">Join a Class</ModalHeader>
              <ModalCloseButton />
              <ModalBody pb={6}>
                <FormControl>
                  <FormLabel>Meeting ID</FormLabel>
                  <Flex gap={2}>
                    <Input
                      placeholder="e.g. 123-456-789"
                      value={joinId}
                      onChange={(e) => setJoinId(e.target.value)}
                      maxLength={11}
                    />
                    <Button colorScheme="brand" onClick={handleJoinById}>
                      Join
                    </Button>
                  </Flex>
                </FormControl>
              </ModalBody>
            </ModalContent>
          </Modal>

          {meetings.length > 0 ? (
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
              {meetings.map((m) => (
                <Box
                  key={m.id}
                  p={5}
                  borderRadius="8px"
                  border="1px solid"
                  borderColor="ink.200"
                  bg="white"
                  _hover={{ borderColor: "brand.300" }}
                >
                  <Flex justify="space-between" align="flex-start" mb={3}>
                    <Box flex={1}>
                      <Text fontWeight={600} color="ink.700">
                        {m.title}
                      </Text>
                      <Text fontSize="sm" color="ink.500" fontFamily="mono">
                        {m.meetingId.replace(/(\d{3})/g, "$1-").replace(/-$/, "")}
                      </Text>
                    </Box>
                    <IconButton
                      aria-label="Remove"
                      icon={<FaTrash size={14} />}
                      size="xs"
                      variant="ghost"
                      color="red.500"
                      onClick={() => removeMeeting(m.id)}
                    />
                  </Flex>
                  <Button
                    size="sm"
                    colorScheme="brand"
                    leftIcon={<FaVideo size={12} />}
                    w="100%"
                    onClick={() => handleStartMeeting(m.meetingId)}
                  >
                    Start / Join
                  </Button>
                </Box>
              ))}
            </SimpleGrid>
          ) : (
            <Box
              p={12}
              textAlign="center"
              borderRadius="8px"
              border="2px dashed"
              borderColor="ink.300"
              bg="ink.50"
            >
              <Text color="ink.500" mb={4}>
                No classes yet. Create your first class or join one with an ID.
              </Text>
              <Button colorScheme="brand" onClick={handleCreateNew}>
                Create Class
              </Button>
            </Box>
          )}
        </Flex>
      </Box>
    </MainLayout>
  );
};
