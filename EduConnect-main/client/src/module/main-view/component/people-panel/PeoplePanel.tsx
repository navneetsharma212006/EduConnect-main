import { List, ListItem, Avatar, Text } from "@chakra-ui/react";
import React from "react";
import { Member } from "../../../members/types";
import { useMember } from "../../../members/MemberServiceContext";

export const PeoplePanel = () => {
  const { members } = useMember();

  return (
    <List spacing={0} p={4}>
      {members.map((member: Member) => (
        <ListItem
          key={member.memberId}
          display="flex"
          alignItems="center"
          py={3}
          px={3}
          borderRadius="6px"
          _hover={{ bg: "whiteAlpha.06" }}
          color="white"
        >
          <Avatar
            name={member.name ?? "..."}
            mr={4}
            size="sm"
            bg="brand.500"
          />
          <Text fontSize="md" fontWeight={500}>
            {member.name ?? "Waiting..."}
          </Text>
        </ListItem>
      ))}
    </List>
  );
};
