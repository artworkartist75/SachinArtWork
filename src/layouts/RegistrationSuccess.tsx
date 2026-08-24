import { Button, Typography, Box, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTheme as useAppTheme } from "../ThemeContext";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";

const RegistrationSuccess = () => {
  const navigate = useNavigate();
  const { theme } = useAppTheme();
  const isDark = theme === "dark";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: { xs: 2, sm: 3 },
        py: 3,
        backgroundColor: isDark ? "#000" : "#fff",
      }}
    >
      <Paper
        elevation={isDark ? 0 : 3}
        sx={{
          width: "100%",
          maxWidth: { xs: 380, sm: 480 },
          p: { xs: 3, sm: 5 },
          borderRadius: { xs: 3, sm: 4 },
          textAlign: "center",
          backgroundColor: isDark ? "#111" : "#fff",
          border: isDark ? "1px solid #2a2a2a" : "none",
        }}
      >
        {/* Success Icon */}
        <CheckCircleOutlineIcon
          sx={{
            fontSize: { xs: 65, sm: 80 },
            color: "success.main",
            mb: { xs: 1.5, sm: 2 },
          }}
        />

        {/* Heading */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1.7rem", sm: "2.125rem" },
            color: isDark ? "#fff" : "#111",
            mb: 1,
          }}
        >
          Registration Successful!
        </Typography>

        {/* Message */}
        <Typography
          sx={{
            color: isDark ? "#bdbdbd" : "text.secondary",
            fontSize: { xs: "0.95rem", sm: "1rem" },
            lineHeight: 1.6,
            mb: 3,
          }}
        >
          Your registration has been submitted successfully.
          <br />
          We will contact you soon with further updates.
        </Typography>

        {/* Button */}
        <Button
          fullWidth
          variant="contained"
          onClick={() => navigate("/")}
          sx={{
            minHeight: 48,
            borderRadius: 2,
            fontWeight: 600,
            fontSize: { xs: "0.95rem", sm: "1rem" },
            textTransform: "none",
          }}
        >
          Go to Home
        </Button>
      </Paper>
    </Box>
  );
};

export default RegistrationSuccess;