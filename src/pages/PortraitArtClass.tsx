import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useLocation } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  Container,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  InputLabel,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import qrImage from "../assets/QR.jpg";
import { useArtClassRegister } from "../hooks/useArtClass";
import { useTheme } from "../ThemeContext";

type DrawingLevel = "Beginner" | "Intermediate" | "Advanced";

type ClassType =
  | "Saturday & Sunday – ₹499/class"
  | "Regular Class – ₹799/class";

type ClassFormLocationState = {
  classType?: unknown;
  prefill?: {
    name?: unknown;
    email?: unknown;
    whatsappNumber?: unknown;
  };
};

interface FormDataType {
  name: string;
  studyBackground: string;
  age: string;
  whatsappNumber: string;
  email: string;
  location: string;
  classType: ClassType | "";
  drawingLevel: DrawingLevel | "";
  learningGoals: string[];
  heardFrom: string;
  paymentScreenshot: File | null;
}

const CLASS_OPTIONS: ClassType[] = [
  "Saturday & Sunday – ₹499/class",
  "Regular Class – ₹799/class",
];

const LEARNING_OPTIONS = [
  "Basic Drawing & Sketching",
  "Portrait Drawing",
  "Realistic Shading",
  "Face Proportions & Features",
  "Commission Work",
];

// const HEARD_FROM_OPTIONS = [
//   "Instagram",
//   "Youtube",
//   "WhatsApp",
//   "Friends",
//   "Other",
// ];

const initialFormData: FormDataType = {
  name: "",
  studyBackground: "",
  age: "",
  whatsappNumber: "",
  email: "",
  location: "",
  classType: "",
  drawingLevel: "",
  learningGoals: [],
  heardFrom: "",
  paymentScreenshot: null,
};

const PortraitArtClassesForm = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const location = useLocation();
  const locationState = location.state as ClassFormLocationState | null;
  const requestedClassType = locationState?.classType;
  const initialClassType =
    CLASS_OPTIONS.find((option) => option === requestedClassType) ?? "";
  const prefill = locationState?.prefill;
  const [formData, setFormData] = useState<FormDataType>(() => ({
    ...initialFormData,
    name: typeof prefill?.name === "string" ? prefill.name : "",
    email: typeof prefill?.email === "string" ? prefill.email : "",
    whatsappNumber:
      typeof prefill?.whatsappNumber === "string"
        ? prefill.whatsappNumber
        : "",
    classType: initialClassType,
  }));

  const [error, setError] = useState("");
  const RegisterArtClass = useArtClassRegister();
  const isSubmitting = RegisterArtClass.isPending;
  const fieldSx = {
    "& .MuiInputLabel-root": {
      color: isDark ? "#a3a3a3" : "#52525b",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#f97316",
    },
    "& .MuiOutlinedInput-root": {
      color: isDark ? "#f5f5f5" : "#18181b",
      backgroundColor: isDark ? "#171717" : "#ffffff",
      "& fieldset": {
        borderColor: isDark ? "#404040" : "#d4d4d8",
      },
      "&:hover fieldset": {
        borderColor: isDark ? "#737373" : "#a1a1aa",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#f97316",
      },
    },
  };

  const getFee = () => {
    if (formData.classType.includes("₹499")) {
      return 499;
    }

    if (formData.classType.includes("₹799")) {
      return 799;
    }

    return 0;
  };

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLearningChange = (value: string) => {
    setFormData((prev) => {
      const alreadySelected =
        prev.learningGoals.includes(value);

      return {
        ...prev,
        learningGoals: alreadySelected
          ? prev.learningGoals.filter(
              (item) => item !== value
            )
          : [...prev.learningGoals, value],
      };
    });
  };

  const handleScreenshotChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0] || null;

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file only.");
      event.currentTarget.value = "";
      return;
    }

    setError("");

    setFormData((prev) => ({
      ...prev,
      paymentScreenshot: file,
    }));
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (!formData.classType) {
      setError("Please select a class.");
      return;
    }

    if (!formData.drawingLevel) {
      setError("Please select your drawing level.");
      return;
    }

    if (formData.learningGoals.length === 0) {
      setError(
        "Please select at least one thing you want to learn."
      );
      return;
    }

    if (!formData.paymentScreenshot) {
      setError("Please upload your payment screenshot.");
      return;
    }

    try {
      const submitData = new FormData();

      submitData.append("name", formData.name);
      submitData.append(
        "studyBackground",
        formData.studyBackground
      );
      submitData.append("age", formData.age);
      submitData.append(
        "whatsappNumber",
        formData.whatsappNumber
      );
      submitData.append("email", formData.email);
      submitData.append("location", formData.location);
      submitData.append("classType", formData.classType);
      submitData.append(
        "drawingLevel",
        formData.drawingLevel
      );
      submitData.append(
        "learningGoals",
        JSON.stringify(formData.learningGoals)
      );
      submitData.append("heardFrom", formData.heardFrom);
      submitData.append("fee", String(getFee()));

      submitData.append(
        "paymentScreenshot",
        formData.paymentScreenshot
      );

      await RegisterArtClass.mutateAsync(submitData);
      setFormData(initialFormData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <Box
      sx={{
        pt: { xs: 10, sm: 12 },
        pb: { xs: 5, sm: 7 },
        minHeight: "100vh",
        bgcolor: isDark ? "#090909" : "#f6f4f0",
      }}
    >
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            maxWidth: 1000,
            mx: "auto",
            borderRadius: { xs: 3, sm: 4 },
            overflow: "hidden",
            border: "1px solid",
            borderColor: isDark ? "#292929" : "#e5e1da",
            bgcolor: isDark ? "#111111" : "#ffffff",
            color: isDark ? "#f5f5f5" : "#18181b",
            boxShadow: isDark
              ? "0 24px 80px rgba(0,0,0,0.35)"
              : "0 24px 80px rgba(41,37,31,0.08)",
          }}
        >
          <Box
            sx={{
              p: { xs: 3, sm: 5 },
              background: isDark
                ? "linear-gradient(135deg, #191714 0%, #111111 72%)"
                : "linear-gradient(135deg, #fffaf2 0%, #ffffff 72%)",
              borderBottom: "1px solid",
              borderColor: isDark ? "#292929" : "#eee8df",
            }}
          >
            <Typography
              sx={{
                color: "#c27a32",
                fontSize: "0.72rem",
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              Online art studio · Enrollment
            </Typography>
            <Typography
              component="h1"
              variant="h4"
              sx={{
                mt: 1.5,
                fontWeight: 800,
                fontSize: {
                  xs: "1.85rem",
                  sm: "2.3rem",
                  md: "2.6rem",
                },
              }}
            >
              Portrait Art Classes
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                maxWidth: 650,
                color: isDark ? "#a3a3a3" : "#65615a",
                fontSize: {
                  xs: "0.9rem",
                  sm: "1rem",
                },
                lineHeight: 1.7,
              }}
            >
              Learn portrait drawing from the basics to advanced techniques.
              Choose a schedule, tell us what you want to learn, and complete
              your enrollment below.
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              p: { xs: 2.5, sm: 4, md: 5 },
            }}
          >
            <Stack spacing={{ xs: 2.5, sm: 3 }}>
              {error && (
                <Alert
                  severity="error"
                  onClose={() => setError("")}
                  sx={
                    isDark
                      ? { bgcolor: "#3b1515", color: "#fecaca" }
                      : undefined
                  }
                >
                  {error}
                </Alert>
              )}

              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  Personal details
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mt: 0.5, color: isDark ? "#a3a3a3" : "#71717a" }}
                >
                  Share a few details so we can tailor your class.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "minmax(0, 1fr)",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                <TextField
                  fullWidth
                  required
                  label="Your name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  fullWidth
                  required
                  label="Study background"
                  name="studyBackground"
                  value={formData.studyBackground}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  fullWidth
                  required
                  type="number"
                  label="Age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  slotProps={{
                    htmlInput: {
                      min: 5,
                      max: 100,
                    },
                  }}
                  sx={fieldSx}
                />
                <TextField
                  fullWidth
                  required
                  type="tel"
                  label="WhatsApp number"
                  name="whatsappNumber"
                  autoComplete="tel"
                  value={formData.whatsappNumber}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  fullWidth
                  required
                  type="email"
                  label="Email address"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  sx={fieldSx}
                />
                <TextField
                  fullWidth
                  required
                  label="City / location"
                  name="location"
                  autoComplete="address-level2"
                  value={formData.location}
                  onChange={handleChange}
                  sx={fieldSx}
                />
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "minmax(0, 1fr)",
                    md: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                  alignItems: "start",
                }}
              >
                <FormControl fullWidth required sx={fieldSx}>
                  <InputLabel id="class-type-label">
                    Choose a class
                  </InputLabel>
                  <Select
                    labelId="class-type-label"
                    label="Choose a class"
                    value={formData.classType}
                    MenuProps={{
                      slotProps: {
                        paper: {
                          sx: {
                            bgcolor: isDark ? "#262626" : "#ffffff",
                            color: isDark ? "#f5f5f5" : "#18181b",
                            "& .MuiMenuItem-root:hover": {
                              bgcolor: isDark ? "#404040" : "#f4f4f5",
                            },
                          },
                        },
                      },
                    }}
                    onChange={(event) => {
                      setFormData((prev) => ({
                        ...prev,
                        classType: event.target.value as ClassType,
                      }));
                    }}
                  >
                    {CLASS_OPTIONS.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl required>
                  <Typography
                    component="legend"
                    sx={{
                      mb: 1,
                      fontWeight: 700,
                      color: isDark ? "#e5e5e5" : "#3f3f46",
                    }}
                  >
                    Your drawing level
                  </Typography>
                  <RadioGroup
                    row
                    value={formData.drawingLevel}
                    onChange={(event) => {
                      setFormData((prev) => ({
                        ...prev,
                        drawingLevel: event.target.value as DrawingLevel,
                      }));
                    }}
                    sx={{ flexWrap: "wrap", gap: { xs: 0, sm: 1 } }}
                  >
                    {(["Beginner", "Intermediate", "Advanced"] as const).map(
                      (level) => (
                        <FormControlLabel
                          key={level}
                          value={level}
                          control={
                            <Radio
                              sx={{
                                color: isDark ? "#737373" : "#a1a1aa",
                                "&.Mui-checked": { color: "#f97316" },
                              }}
                            />
                          }
                          label={level}
                          sx={{
                            mr: { xs: 1, sm: 0 },
                            "& .MuiFormControlLabel-label": {
                              color: isDark ? "#d4d4d4" : "#52525b",
                            },
                          }}
                        />
                      ),
                    )}
                  </RadioGroup>
                </FormControl>
              </Box>

              <FormControl
                component="fieldset"
                sx={{
                  border: "1px solid",
                  borderColor: isDark ? "#333" : "#e4e4e7",
                  borderRadius: 3,
                  p: { xs: 2, sm: 2.5 },
                  bgcolor: isDark ? "#141414" : "#fff",
                }}
              >
                <Typography component="legend" sx={{ fontWeight: 800, mb: 1 }}>
                  What would you like to learn?
                </Typography>
                <FormGroup
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "minmax(0, 1fr)",
                      sm: "repeat(2, minmax(0, 1fr))",
                    },
                    gap: { xs: 0, sm: 0.5 },
                  }}
                >
                  {LEARNING_OPTIONS.map((option) => (
                    <FormControlLabel
                      key={option}
                      control={
                        <Checkbox
                          checked={formData.learningGoals.includes(
                            option
                          )}
                          onChange={() =>
                            handleLearningChange(option)
                          }
                          sx={{
                            color: isDark ? "#737373" : "#a1a1aa",
                            "&.Mui-checked": { color: "#f97316" },
                          }}
                        />
                      }
                      label={option}
                      sx={{
                        "& .MuiFormControlLabel-label": {
                          color: isDark ? "#d4d4d4" : "#52525b",
                        },
                      }}
                    />
                  ))}
                </FormGroup>

                {formData.learningGoals.length > 0 && (
                  <Stack
                    direction="row"
                    sx={{
                      mt: 1,
                      flexWrap: "wrap",
                      gap: 1,
                    }}
                  >
                    {formData.learningGoals.map(
                      (goal) => (
                        <Chip
                          key={goal}
                          label={goal}
                          size="small"
                          sx={{
                            bgcolor: isDark ? "#3a2415" : "#fff3e8",
                            color: isDark ? "#fdba74" : "#9a4f0a",
                          }}
                        />
                      )
                    )}
                  </Stack>
                )}
              </FormControl>

              {/* SOURCE */}
              {/* <FormControl fullWidth required>
                <InputLabel>
                  How did you hear about our classes?
                </InputLabel>

                <Select
                  label="How did you hear about our classes?"
                  value={formData.heardFrom}
                  onChange={(event) => {
                    setFormData((prev) => ({
                      ...prev,
                      heardFrom: event.target.value,
                    }));
                  }}
                >
                  {HEARD_FROM_OPTIONS.map((option) => (
                    <MenuItem
                      key={option}
                      value={option}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl> */}

              {/* PAYMENT */}
              <Box
                sx={{
                  p: { xs: 2, sm: 3 },
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: isDark ? "#333" : "#e4e4e7",
                  bgcolor: isDark ? "#141414" : "#fff",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800 }}
                >
                  Payment details
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "minmax(0, 1fr)",
                      md: "0.9fr 1.1fr",
                    },
                    gap: 2.5,
                    alignItems: "stretch",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      borderRadius: 2.5,
                      p: { xs: 2, sm: 2.5 },
                      bgcolor: isDark ? "#1b1b1b" : "#faf8f4",
                    }}
                  >
                    <Typography
                      sx={{
                        color: isDark ? "#a3a3a3" : "#71717a",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      Selected class
                    </Typography>
                    <Typography sx={{ mt: 1, fontWeight: 700, lineHeight: 1.5 }}>
                      {formData.classType || "Choose a class above"}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 3,
                        color: isDark ? "#a3a3a3" : "#71717a",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      Amount per class
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.5,
                        color: "#f97316",
                        fontSize: { xs: "2rem", sm: "2.4rem" },
                        fontWeight: 900,
                        lineHeight: 1.1,
                      }}
                    >
                      {getFee() > 0 ? `₹${getFee()}` : "—"}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      p: { xs: 1.5, sm: 2 },
                      borderRadius: 2.5,
                      border: "1px dashed",
                      borderColor: isDark ? "#454545" : "#d4d4d8",
                      textAlign: "center",
                    }}
                  >
                    <Typography sx={{ fontWeight: 700 }}>
                      Pay using UPI
                    </Typography>
                    <Typography
                      sx={{
                        color: isDark ? "#a3a3a3" : "#71717a",
                        mb: 1.5,
                        fontSize: "0.875rem",
                      }}
                    >
                      Scan the QR code, then upload your payment screenshot.
                    </Typography>
                    <Box
                      component="img"
                      src={qrImage}
                      alt="UPI payment QR code"
                      sx={{
                        display: "block",
                        width: { xs: 190, sm: 220 },
                        maxWidth: "100%",
                        height: "auto",
                        aspectRatio: "1 / 1",
                        objectFit: "contain",
                        borderRadius: 2,
                        mx: "auto",
                        bgcolor: "#fff",
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              {/* SCREENSHOT UPLOAD */}
              <Box
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  border: "1px solid",
                  borderColor: isDark ? "#333" : "#e4e4e7",
                  borderRadius: 3,
                  bgcolor: isDark ? "#141414" : "#fff",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 800,
                    mb: 1,
                  }}
                >
                  Payment screenshot
                </Typography>
                <Typography
                  sx={{
                    mb: 2,
                    color: isDark ? "#a3a3a3" : "#71717a",
                    fontSize: "0.875rem",
                  }}
                >
                  Upload an image of your completed payment. Image files only.
                </Typography>

                <Button
                  component="label"
                  variant="outlined"
                  startIcon={<CloudUploadOutlinedIcon />}
                  fullWidth
                  sx={{
                    py: 1.5,
                    borderStyle: "dashed",
                    borderColor: isDark ? "#525252" : "#d4d4d8",
                    color: isDark ? "#e5e5e5" : "#3f3f46",
                    textTransform: "none",
                    "&:hover": {
                      borderColor: "#f97316",
                      bgcolor: isDark ? "#24180f" : "#fff7ed",
                    },
                  }}
                >
                  {formData.paymentScreenshot
                    ? formData.paymentScreenshot.name
                    : "Choose Payment Screenshot"}

                  <input
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={handleScreenshotChange}
                  />
                </Button>

                {formData.paymentScreenshot && (
                  <FormHelperText
                    sx={{ color: isDark ? "#86efac" : "#15803d" }}
                  >
                    Selected: {formData.paymentScreenshot.name}
                  </FormHelperText>
                )}
              </Box>

              {/* SUBMIT */}
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                sx={{
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  textTransform: "none",
                  bgcolor: "#f97316",
                  boxShadow: "0 8px 20px rgba(249,115,22,0.2)",
                  "&:hover": {
                    bgcolor: "#ea580c",
                    boxShadow: "0 10px 24px rgba(249,115,22,0.28)",
                  },
                  "&.Mui-disabled": {
                    bgcolor: isDark ? "#7c2d12" : "#fdba74",
                    color: "#fff",
                  },
                }}
              >
                {isSubmitting ? (
                  <CircularProgress
                    size={24}
                    color="inherit"
                  />
                ) : (
                  "Submit registration"
                )}
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default PortraitArtClassesForm;