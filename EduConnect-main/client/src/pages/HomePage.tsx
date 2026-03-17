import React from "react";
import { Box, Flex, Text, Button, SimpleGrid } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FaVideo, FaUsers, FaComments, FaChalkboardTeacher } from "react-icons/fa";

const features = [
  {
    icon: FaVideo,
    title: "Video Conferencing",
    description: "High-quality video calls with WebRTC for seamless teaching and learning.",
  },
  {
    icon: FaChalkboardTeacher,
    title: "Screen Sharing",
    description: "Share your screen to present slides, code, or study materials.",
  },
  {
    icon: FaComments,
    title: "Live Chat",
    description: "Real-time messaging during sessions for questions and discussions.",
  },
  {
    icon: FaUsers,
    title: "Multi-Participant",
    description: "Connect multiple students and teachers in a single classroom.",
  },
];

export const HomePage = () => {
  return (
    <Box>
      {/* Hero */}
      <Box
        bg="linear-gradient(180deg, #f0f7f9 0%, #faf9f6 100%)"
        py={{ base: 16, md: 24 }}
        px={6}
      >
        <Flex
          maxW="800px"
          mx="auto"
          direction="column"
          align="center"
          textAlign="center"
        >
          <Text
            fontFamily="heading"
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight={700}
            color="ink.700"
            letterSpacing="-0.02em"
            lineHeight="1.2"
            mb={4}
          >
            Video collaboration built for education
          </Text>
          <Text
            fontSize={{ base: "lg", md: "xl" }}
            color="ink.500"
            mb={8}
            maxW="560px"
          >
            Connect with students and teachers in real time. Host virtual classes,
            share your screen, and collaborate seamlessly.
          </Text>
          <Button
            as={RouterLink}
            to="/classes"
            colorScheme="brand"
            size="lg"
            fontWeight={600}
          >
            Get Started
          </Button>
        </Flex>
      </Box>

      {/* Features */}
      <Box py={16} px={6}>
        <Flex maxW="1200px" mx="auto" direction="column" align="center">
          <Text
            fontFamily="heading"
            fontSize="2xl"
            fontWeight={700}
            color="ink.700"
            mb={2}
          >
            Everything you need
          </Text>
          <Text color="ink.500" mb={12} maxW="500px" textAlign="center">
            Purpose-built tools for remote learning and teaching
          </Text>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={8} w="100%">
            {features.map((feature) => (
              <Box
                key={feature.title}
                p={6}
                borderRadius="8px"
                border="1px solid"
                borderColor="ink.200"
                bg="white"
                _hover={{ borderColor: "brand.300", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}
              >
                <Box mb={4} color="brand.600">
                  {React.createElement(feature.icon, { size: 28 })}
                </Box>
                <Text fontWeight={600} color="ink.700" mb={2}>
                  {feature.title}
                </Text>
                <Text fontSize="sm" color="ink.500" lineHeight="tall">
                  {feature.description}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Flex>
      </Box>

      {/* CTA */}
      <Box bg="ink.800" py={16} px={6} color="white">
        <Flex maxW="600px" mx="auto" direction="column" align="center" textAlign="center">
          <Text fontFamily="heading" fontSize="2xl" fontWeight={700} mb={4}>
            Ready to start teaching?
          </Text>
          <Text color="whiteAlpha.800" mb={6}>
            Create your first class in seconds. No setup required.
          </Text>
          <Button
            as={RouterLink}
            to="/classes"
            colorScheme="brand"
            size="lg"
            bg="brand.500"
            _hover={{ bg: "brand.400" }}
          >
            Create a Class
          </Button>
        </Flex>
      </Box>
    </Box>
  );
};
