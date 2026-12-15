import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#d4af37", contrastText: "#0b0b0f" },
    error: { main: "#ef6b6b" },
    background: { default: "#0b0b0f", paper: "#15151c" },
    text: { primary: "#f5f1e8", secondary: "#9a968c" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", system-ui, sans-serif',
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255,255,255,0.03)",
          "& fieldset": { borderColor: "rgba(212,175,55,0.2)" },
          "&:hover fieldset": { borderColor: "rgba(212,175,55,0.5)" },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: "none",
          border: "1px solid rgba(212,175,55,0.25)",
          borderRadius: 20,
          margin: 16,
        },
      },
    },
  },
});

export default theme;