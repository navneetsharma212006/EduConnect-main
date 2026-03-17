import { useState, useEffect } from "react";
import { useMeetingService } from "../../meeting/MeetingProvider";
import { createRandomMeetingId } from "../utils/createMeeting";
import { useMember } from "../../members/MemberServiceContext";
import { useRTC } from "../../rtc/RtcProvider";
import { useAuth } from "../../../context/AuthContext";

interface UseLobbyHooksProps {
  initialMeetingId?: string;
  initialJoinId?: string;
}

export const useLobbyHooks = (props?: UseLobbyHooksProps) => {
  const { initialMeetingId, initialJoinId } = props || {};
  const { user } = useAuth();
  const { send } = useRTC();
  const { setMeetingId, setMeetingStatus, setIsOrganizer } = useMeetingService();
  const [nameValidationError, setNameValidationError] = useState("");
  const [name, setName] = useState(user?.name || "");

  const { updateMember, localSocketId } = useMember();

  useEffect(() => {
    if (user?.name && !name) setName(user.name);
  }, [user?.name]);

  const updateName = () => {
    if (localSocketId) {
      updateMember({ memberId: localSocketId, updatedDetails: { name } });
    }
  };

  const handleNameChange = (event: any) => {
    setName(event.target.value);
    setNameValidationError("");
  };

  const validateName = () => {
    if (!name.trim()) {
      setNameValidationError("Name cannot be empty");
      return false;
    }
    updateName();
    return true;
  };

  const handleCreateMeeting = () => {
    if (!validateName()) return;
    const meetingId = createRandomMeetingId();
    setMeetingId(meetingId);
    setIsOrganizer(true);
    setMeetingStatus("created");
    send("create-meeting", { meetingId, name: name.trim() });
  };

  const handleResumeMeeting = (meetingId: string) => {
    if (!validateName()) return;
    setMeetingId(meetingId);
    setIsOrganizer(true);
    setMeetingStatus("created");
    send("create-meeting", { meetingId, name: name.trim() });
  };

  return {
    handleCreateMeeting,
    handleResumeMeeting,
    name,
    handleNameChange,
    nameValidationError,
    validateName,
  };
};
