import {
  Button,
  Flex,
  IconButton,
  Text,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
  Tooltip,
  useClipboard,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { FaInfo } from "react-icons/fa";
import { useMeetingService } from "../../../meeting/MeetingProvider";

export const InfoDialog = () => {
  const { meetingId } = useMeetingService();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { hasCopied, onCopy } = useClipboard(meetingId || "");

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const formattedId = meetingId?.replace(/(\d{3})/g, "$1-").replace(/-$/, "") ?? "";

  return (
    <Popover isOpen={isOpen} onOpen={handleToggle} onClose={handleToggle}>
      <Tooltip label="Meeting info" hasArrow placement="bottom" bg="ink.700" color="white">
        <PopoverTrigger>
          <IconButton
            isRound
            variant="ghost"
            icon={<FaInfo size={18} />}
            size="sm"
            color="whiteAlpha.900"
            _hover={{ bg: "whiteAlpha.12", color: "white" }}
            aria-label="Meeting info"
          />
        </PopoverTrigger>
      </Tooltip>
      <PopoverContent
        ml={4}
        bg="white"
        border="1px solid"
        borderColor="ink.200"
        borderRadius="8px"
        boxShadow="0 4px 24px rgba(0,0,0,0.12)"
        _focus={{ outline: "none" }}
      >
        <PopoverHeader
          fontFamily="heading"
          fontWeight={600}
          color="ink.700"
          borderBottom="1px solid"
          borderColor="ink.200"
        >
          Meeting Info
        </PopoverHeader>
        <PopoverArrow bg="white" />
        <PopoverCloseButton />

        <PopoverBody py={4}>
          <Flex direction="row" align="center" justify="space-between" gap={4}>
            <Text fontSize="md" fontWeight={600} fontFamily="mono" color="ink.700">
              {formattedId}
            </Text>
            <Button
              size="sm"
              onClick={onCopy}
              variant="outline"
              borderColor="ink.200"
              colorScheme="brand"
              fontWeight={500}
            >
              {hasCopied ? "Copied" : "Copy"}
            </Button>
          </Flex>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
};
