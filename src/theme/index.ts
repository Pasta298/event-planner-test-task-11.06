"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7C5CFC",
      light: "#9B80FF",
      dark: "#5B3FD4",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#4FC3F7",
    },
    background: {
      default: "#0F1629",
      paper: "#1E2B4A",
    },
    text: {
      primary: "#F0F2FF",
      secondary: "#8B9CC8",
    },
    error: { main: "#FF5370" },
    warning: { main: "#FFB74D" },
    success: { main: "#69F0AE" },
    divider: "rgba(124, 92, 252, 0.15)",
  },

  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h1: { fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.01em" },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },

  shape: { borderRadius: 12 },

  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 10,
          padding: "10px 20px",
          // Check variant AND color on the ownerState object
          ...(ownerState.variant === "contained" &&
            ownerState.color === "primary" && {
              background: "linear-gradient(135deg, #7C5CFC 0%, #9B80FF 100%)",
              boxShadow: "0 4px 20px rgba(124, 92, 252, 0.35)",
              "&:hover": {
                boxShadow: "0 6px 28px rgba(124, 92, 252, 0.5)",
              },
            }),
        }),
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: "#1E2B4A",
          border: "1px solid rgba(124, 92, 252, 0.12)",
          boxShadow: "0 4px 24px rgba(0, 0, 0, 0.3)",
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "rgba(124, 92, 252, 0.25)" },
            "&:hover fieldset": { borderColor: "rgba(124, 92, 252, 0.5)" },
            "&.Mui-focused fieldset": { borderColor: "#7C5CFC" },
            background: "rgba(15, 22, 41, 0.5)",
          },
        },
      },
    },

    MuiDialog: {
      styleOverrides: {
        paper: {
          background: "#1E2B4A",
          border: "1px solid rgba(124, 92, 252, 0.2)",
        },
      },
    },
  },
});

export const priorityColors = {
  normal: {
    bg: "rgba(79, 195, 247, 0.15)",
    text: "#4FC3F7",
    border: "#4FC3F7",
  },
  important: {
    bg: "rgba(255, 183, 77, 0.15)",
    text: "#FFB74D",
    border: "#FFB74D",
  },
  critical: {
    bg: "rgba(255, 83, 112, 0.15)",
    text: "#FF5370",
    border: "#FF5370",
  },
};
