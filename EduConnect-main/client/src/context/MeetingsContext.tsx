import React, { createContext, useContext, useState, useEffect } from "react";

export interface MeetingItem {
  id: string;
  meetingId: string;
  title: string;
  createdAt: string;
  createdBy: string;
}

const STORAGE_KEY = "edconnect_meetings";

interface MeetingsContextType {
  meetings: MeetingItem[];
  addMeeting: (meetingId: string, title?: string) => void;
  removeMeeting: (id: string) => void;
}

const MeetingsContext = createContext<MeetingsContextType | undefined>(
  undefined
);

export const useMeetings = () => {
  const context = useContext(MeetingsContext);
  if (context === undefined) {
    throw new Error("useMeetings must be used within MeetingsProvider");
  }
  return context;
};

const loadMeetings = (): MeetingItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveMeetings = (meetings: MeetingItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(meetings));
};

export const MeetingsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [meetings, setMeetings] = useState<MeetingItem[]>([]);

  useEffect(() => {
    setMeetings(loadMeetings());
  }, []);

  const addMeeting = (meetingId: string, title?: string) => {
    if (meetings.some((m) => m.meetingId === meetingId)) return;
    const newMeeting: MeetingItem = {
      id: `m_${Date.now()}`,
      meetingId,
      title: title || `Class ${meetingId.slice(0, 9)}`,
      createdAt: new Date().toISOString(),
      createdBy: "current",
    };
    const updated = [newMeeting, ...meetings];
    setMeetings(updated);
    saveMeetings(updated);
  };

  const removeMeeting = (id: string) => {
    const updated = meetings.filter((m) => m.id !== id);
    setMeetings(updated);
    saveMeetings(updated);
  };

  return (
    <MeetingsContext.Provider value={{ meetings, addMeeting, removeMeeting }}>
      {children}
    </MeetingsContext.Provider>
  );
};
