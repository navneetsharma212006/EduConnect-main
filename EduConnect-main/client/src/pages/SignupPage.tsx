import React, { useState } from "react";
import {
  Box,
  Flex,
  Text,
  Button,
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Link,
} from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    const success = await signup(email, password, name);
    if (success) {
      navigate("/classes");
    } else {
      setError("Something went wrong");
    }
  };

  return (
    <Flex minH="calc(100vh - 200px)" align="center" justify="center" px={6} py={12}>
      <Box w="100%" maxW="400px">
        <Text
          fontFamily="heading"
          fontSize="2xl"
          fontWeight={700}
          color="ink.700"
          mb={2}
        >
          Create an account
        </Text>
        <Text color="ink.500" mb={8}>
          Join EduConnect to start teaching and learning
        </Text>
        <form onSubmit={handleSubmit}>
          <FormControl isInvalid={!!error} mb={4}>
            <FormLabel fontSize="sm" fontWeight={500}>
              Name
            </FormLabel>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              borderColor="ink.200"
              _focus={{ borderColor: "brand.600" }}
            />
          </FormControl>
          <FormControl isInvalid={!!error} mb={4}>
            <FormLabel fontSize="sm" fontWeight={500}>
              Email
            </FormLabel>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              borderColor="ink.200"
              _focus={{ borderColor: "brand.600" }}
            />
          </FormControl>
          <FormControl isInvalid={!!error} mb={6}>
            <FormLabel fontSize="sm" fontWeight={500}>
              Password
            </FormLabel>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              borderColor="ink.200"
              _focus={{ borderColor: "brand.600" }}
            />
            <FormErrorMessage>{error}</FormErrorMessage>
          </FormControl>
          <Button type="submit" colorScheme="brand" w="100%" fontWeight={600}>
            Sign up
          </Button>
        </form>
        <Text mt={6} color="ink.500" fontSize="sm" textAlign="center">
          Already have an account?{" "}
          <Link as={RouterLink} to="/login" color="brand.600" fontWeight={500}>
            Log in
          </Link>
        </Text>
      </Box>
    </Flex>
  );
};
