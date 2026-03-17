import React from "react";
import { Box, Flex, Text, Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

export const Footer = () => {
  return (
    <Box
      as="footer"
      bg="ink.800"
      color="whiteAlpha.800"
      py={12}
      mt="auto"
    >
      <Flex
        maxW="1200px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align="center"
        gap={6}
      >
        <Text fontFamily="heading" fontWeight={600} color="white">
          EduConnect
        </Text>
        <Flex gap={8}>
          <Link as={RouterLink} to="/" _hover={{ color: "white" }}>
            Home
          </Link>
          <Link as={RouterLink} to="/about" _hover={{ color: "white" }}>
            About
          </Link>
          <Link as={RouterLink} to="/classes" _hover={{ color: "white" }}>
            Classes
          </Link>
        </Flex>
        <Text fontSize="sm" color="whiteAlpha.600">
          © {new Date().getFullYear()} EduConnect. All rights reserved.
        </Text>
      </Flex>
    </Box>
  );
};
