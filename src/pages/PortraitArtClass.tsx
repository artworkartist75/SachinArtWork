import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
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
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import qrImage from "../assets/QR.jpg";
import { useArtClassRegister } from "../hooks/useArtClass";
// import toast from "react-hot-toast";

type DrawingLevel = "Beginner" | "Intermediate" | "Advanced";

type ClassType =
  | "Saturday & Sunday – ₹499/class"
  | "Regular Class – ₹799/class";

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
  const [formData, setFormData] = useState<FormDataType>(initialFormData);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const RegisterArtClass = useArtClassRegister();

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
    setSuccess("");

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
      setLoading(true);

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

      // Replace this with your actual API call
      RegisterArtClass.mutate(submitData)

      setSuccess(
        "Registration submitted successfully! We will contact you soon."
      );
      
      if(RegisterArtClass.isSuccess){
        setFormData(initialFormData);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        py: { xs: 3, sm: 5, md: 7 },
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              p: { xs: 2.5, sm: 4 },
              textAlign: "center",
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              component="h1"
              variant="h4"
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: "1.6rem",
                  sm: "2rem",
                  md: "2.3rem",
                },
              }}
            >
              Portrait Art Classes
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: "text.secondary",
                fontSize: {
                  xs: "0.9rem",
                  sm: "1rem",
                },
              }}
            >
              Basic to Advanced Portrait Drawing
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                color: "text.secondary",
              }}
            >
              Live Online Classes | Saturday & Sunday /
              Regular Classes
            </Typography>
          </Box>

          {/* FORM */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              p: { xs: 2, sm: 4 },
            }}
          >
            <Stack spacing={3}>
              {error && (
                <Alert severity="error">
                  {error}
                </Alert>
              )}

              {success && (
                <Alert
                  severity="success"
                  icon={<CheckCircleOutlineIcon />}
                >
                  {success}
                </Alert>
              )}

              {/* PERSONAL DETAILS */}
              <Typography
                variant="h6"
                sx={{ fontWeight: 700 }}
              >
                Personal Details
              </Typography>

              <TextField
                fullWidth
                required
                label="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

              <TextField
                fullWidth
                required
                label="Your Study Background"
                name="studyBackground"
                value={formData.studyBackground}
                onChange={handleChange}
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
              />

              <TextField
                fullWidth
                required
                type="tel"
                label="Your WhatsApp Number"
                name="whatsappNumber"
                value={formData.whatsappNumber}
                onChange={handleChange}
              />

              <TextField
                fullWidth
                required
                type="email"
                label="Your Email ID"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

              <TextField
                fullWidth
                required
                label="City / Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />

              {/* CLASS */}
              <FormControl fullWidth required>
                <InputLabel>
                  Which class would you like to join?
                </InputLabel>

                <Select
                  label="Which class would you like to join?"
                  value={formData.classType}
                  onChange={(event) => {
                    setFormData((prev) => ({
                      ...prev,
                      classType:
                        event.target.value as ClassType,
                    }));
                  }}
                >
                  {CLASS_OPTIONS.map((option) => (
                    <MenuItem
                      key={option}
                      value={option}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* DRAWING LEVEL */}
              <FormControl required>
                <Typography
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  What is your current drawing level?
                </Typography>

                <RadioGroup
                  value={formData.drawingLevel}
                  onChange={(event) => {
                    setFormData((prev) => ({
                      ...prev,
                      drawingLevel:
                        event.target.value as DrawingLevel,
                    }));
                  }}
                >
                  <FormControlLabel
                    value="Beginner"
                    control={<Radio />}
                    label="Beginner"
                  />

                  <FormControlLabel
                    value="Intermediate"
                    control={<Radio />}
                    label="Intermediate"
                  />

                  <FormControlLabel
                    value="Advanced"
                    control={<Radio />}
                    label="Advanced"
                  />
                </RadioGroup>
              </FormControl>

              {/* LEARNING GOALS */}
              <FormControl>
                <Typography
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  What do you want to learn?
                </Typography>

                <FormGroup>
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
                        />
                      }
                      label={option}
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
                  borderColor: "divider",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700 }}
                >
                  Payment
                </Typography>

                {getFee() > 0 ? (
                  <>
                    <Typography
                      sx={{
                        mt: 1,
                        color: "text.secondary",
                      }}
                    >
                      Selected Class
                    </Typography>

                    <Typography
                      sx={{ fontWeight: 600 }}
                    >
                      {formData.classType}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 2,
                        fontSize: "1.5rem",
                        fontWeight: 700,
                      }}
                    >
                      Amount: ₹{getFee()}
                    </Typography>
                  </>
                ) : (
                  <Typography
                    sx={{
                      mt: 1,
                      color: "text.secondary",
                    }}
                  >
                    Please select a class to see the
                    payment amount.
                  </Typography>
                )}

                {/* ADD YOUR UPI / QR CODE HERE */}
                <Box
                  sx={{
                    mt: 2,
                    p: 2,
                    borderRadius: 2,
                    border: "1px dashed",
                    borderColor: "divider",
                    textAlign: "center",
                  }}
                >
                  <Typography sx={{fontWeight:600}} >
                    Pay using UPI
                  </Typography>

                  <Typography
                    sx={{
                      color: "text.secondary",
                      mb: 1,
                    }}
                  >
                    Scan QR Code to make payment
                  </Typography>

                  <Box
                    component="img"
                    src={qrImage}
                    alt="UPI QR Code"
                    sx={{
                      width: {
                        // xs: 130,  // mobile
                        sm: 250,  // tablet
                        md: 500,  // desktop
                      },
                      height: {
                        // xs: 130,
                        sm: 250,
                        md: 400,
                      },
                      objectFit: "contain",
                      borderRadius: 2,
                      mx: "auto",
                    }}
                  />
                </Box>
              </Box>

              {/* SCREENSHOT UPLOAD */}
              <Box>
                <Typography
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  Upload Payment Screenshot *
                </Typography>

                <Button
                  component="label"
                  variant="outlined"
                  startIcon={
                    <CloudUploadOutlinedIcon />
                  }
                  fullWidth
                  sx={{
                    py: 1.5,
                    borderStyle: "dashed",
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
                  <FormHelperText>
                    Screenshot selected successfully
                  </FormHelperText>
                )}
              </Box>

              {/* SUBMIT */}
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 700,
                }}
              >
                {loading ? (
                  <CircularProgress
                    size={24}
                    color="inherit"
                  />
                ) : (
                  RegisterArtClass.isPending ? "Submitting..." : "Submit Registration"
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