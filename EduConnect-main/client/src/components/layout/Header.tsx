import React, { useState } from "react";
import {
  Box,
  Flex,
  Text,
  Button,
  Link,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  useBreakpointValue,
} from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { HamburgerIcon } from "@chakra-ui/icons";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/classes", label: "Classes" },
];

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex="sticky"
      bg="white"
      borderBottom="1px solid"
      borderColor="ink.200"
      boxShadow="0 1px 3px rgba(0,0,0,0.04)"
    >
      <Flex
        maxW="1200px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        py={4}
        align="center"
        justify="space-between"
      >
        <Link as={RouterLink} to="/" _hover={{ textDecoration: "none" }}>
          <Text
            fontFamily="heading"
            fontSize="xl"
            fontWeight={700}
            color="ink.700"
            letterSpacing="-0.02em"
          >
            EduConnect
          </Text>
        </Link>

        {isMobile ? (
          <Menu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
            <MenuButton
              as={IconButton}
              icon={<HamburgerIcon />}
              variant="ghost"
              aria-label="Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
            <MenuList>
              {navLinks.map((link) => (
                <MenuItem
                  key={link.to}
                  as={RouterLink}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </MenuItem>
              ))}
              {user ? (
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              ) : (
                <>
                  <MenuItem as={RouterLink} to="/login">
                    Login
                  </MenuItem>
                  <MenuItem as={RouterLink} to="/signup">
                    Sign Up
                  </MenuItem>
                </>
              )}
            </MenuList>
          </Menu>
        ) : (
          <Flex align="center" gap={8}>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                as={RouterLink}
                to={link.to}
                color="ink.600"
                fontWeight={500}
                _hover={{ color: "brand.600" }}
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <Menu>
                <MenuButton
                  as={Button}
                  variant="ghost"
                  size="sm"
                  fontWeight={500}
                  color="ink.600"
                >
                  {user.name}
                </MenuButton>
                <MenuList>
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </MenuList>
              </Menu>
            ) : (
              <Flex gap={3}>
                <Button
                  as={RouterLink}
                  to="/login"
                  variant="ghost"
                  size="sm"
                  fontWeight={600}
                >
                  Login
                </Button>
                <Button
                  as={RouterLink}
                  to="/signup"
                  colorScheme="brand"
                  size="sm"
                  fontWeight={600}
                >
                  Sign Up
                </Button>
              </Flex>
            )}
          </Flex>
        )}
      </Flex>
    </Box>
  );
};
