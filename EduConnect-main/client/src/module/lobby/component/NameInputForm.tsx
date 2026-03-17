import {
  FormControl,
  Input,
  FormErrorMessage,
  Box,
} from "@chakra-ui/react";
import React from "react";

interface NameInputFormProps {
  name: string;
  handleNameChange: (event: any) => void;
  nameValidationError: string;
}

export const NameInputForm: React.FC<NameInputFormProps> = ({
  name,
  handleNameChange,
  nameValidationError,
}) => {
  return (
    <Box mt={6} w="100%">
      <FormControl isInvalid={!!nameValidationError}>
        <Input
          type="text"
          id="name"
          placeholder="Enter your name"
          value={name}
          onChange={handleNameChange}
          size="md"
          borderColor="ink.200"
          _placeholder={{ color: "ink.300" }}
          _focus={{
            borderColor: "brand.600",
            boxShadow: "0 0 0 1px var(--chakra-colors-brand-600)",
          }}
        />
        <FormErrorMessage>{nameValidationError}</FormErrorMessage>
      </FormControl>
    </Box>
  );
};
