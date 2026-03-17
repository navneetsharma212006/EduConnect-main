import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";

export const AboutPage = () => {
  return (
    <Box py={16} px={6}>
      <Flex maxW="720px" mx="auto" direction="column">
        <Text
          fontFamily="heading"
          fontSize="3xl"
          fontWeight={700}
          color="ink.700"
          mb={6}
        >
          About EduConnect
        </Text>
        <Text color="ink.600" lineHeight="tall" mb={6}>
          EduConnect is a real-time video collaboration platform designed for
          remote learning. We believe that distance should never be a barrier to
          quality education.
        </Text>
        <Text color="ink.600" lineHeight="tall" mb={6}>
          Our platform enables seamless communication between teachers and
          students with features like video conferencing, screen sharing, and
          interactive classroom tools. Built on WebRTC technology, EduConnect
          provides low-latency, peer-to-peer connections for smooth real-time
          interaction.
        </Text>
        <Text color="ink.600" lineHeight="tall" mb={6}>
          Whether you&apos;re conducting a lecture, hosting office hours, or
          facilitating group study sessions, EduConnect provides the tools you
          need to create an engaging virtual classroom experience.
        </Text>
        <Box
          p={6}
          bg="brand.50"
          borderRadius="8px"
          border="1px solid"
          borderColor="brand.200"
        >
          <Text fontWeight={600} color="brand.800" mb={2}>
            Our mission
          </Text>
          <Text color="brand.700" lineHeight="tall">
            To make quality education accessible to everyone, anywhere, by
            providing reliable and easy-to-use video collaboration tools for
            educators and learners.
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};
