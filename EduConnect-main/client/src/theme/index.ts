import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  fonts: {
    heading: '"DM Sans", system-ui, sans-serif',
    body: '"Source Sans 3", system-ui, sans-serif',
  },
  colors: {
    brand: {
      50: "#e8f4f7",
      100: "#c5e3ea",
      200: "#9ed0db",
      300: "#77bccb",
      400: "#5aadbf",
      500: "#3d9eb2",
      600: "#1e5f74",
      700: "#1a5466",
      800: "#154958",
      900: "#0d2e39",
    },
    surface: {
      light: "#faf9f6",
      cream: "#f5f3ee",
      warm: "#ebe8e0",
    },
    ink: {
      50: "#f7f8f9",
      100: "#eef0f2",
      200: "#d4d9de",
      300: "#9fa8b4",
      400: "#6b7785",
      500: "#4a5568",
      600: "#2c2c2c",
      700: "#1a2332",
      800: "#141b27",
      900: "#0f131b",
    },
  },
  styles: {
    global: {
      body: {
        bg: "surface.light",
        color: "ink.600",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 600,
        borderRadius: "6px",
      },
      variants: {
        solid: {
          bg: "brand.600",
          color: "white",
          _hover: {
            bg: "brand.700",
          },
        },
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            borderColor: "ink.200",
            _focus: {
              borderColor: "brand.600",
              boxShadow: "0 0 0 1px var(--chakra-colors-brand-600)",
            },
          },
        },
      },
    },
  },
});

export default theme;
