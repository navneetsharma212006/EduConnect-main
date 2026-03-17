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

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (!password) {
      setError("Password is required");
      return;
    }
    const success = await login(email, password);
    if (success) {
      navigate("/classes");
    } else {
      setError("Invalid credentials");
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
          Log in
        </Text>
        <Text color="ink.500" mb={8}>
          Welcome back to EduConnect
        </Text>
        <form onSubmit={handleSubmit}>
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
              placeholder="••••••••"
              borderColor="ink.200"
              _focus={{ borderColor: "brand.600" }}
            />
            <FormErrorMessage>{error}</FormErrorMessage>
          </FormControl>
          <Button type="submit" colorScheme="brand" w="100%" fontWeight={600}>
            Log in
          </Button>
        </form>
        <Text mt={6} color="ink.500" fontSize="sm" textAlign="center">
          Don&apos;t have an account?{" "}
          <Link as={RouterLink} to="/signup" color="brand.600" fontWeight={500}>
            Sign up
          </Link>
        </Text>
      </Box>
    </Flex>
  );
};
