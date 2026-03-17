import React from "react";
import { Box, Flex } from "@chakra-ui/react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface MainLayoutProps {
  children: React.ReactNode;
  noFooter?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  noFooter,
}) => {
  return (
    <Flex direction="column" minH="100vh">
      <Header />
      <Box flex={1}>{children}</Box>
      {!noFooter && <Footer />}
    </Flex>
  );
};
