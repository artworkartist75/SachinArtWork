import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import ArtService from "../data/artServices";
import { useTheme as useAppTheme } from "../ThemeContext";

function ArtServices() {

  const icons = ["✏️", "🎨", "🖥️", "✦"];
  const { theme } = useAppTheme();
  const isDark = theme === "dark";

  return (
    <Box
      sx={{
        py: { xs: 9, md: 14 },
        background: isDark
          ? "linear-gradient(180deg, #0e0e0e 0%, #080808 100%)"
          : "linear-gradient(180deg, #f4f1ec 0%, #faf8f5 100%)",
        color: isDark ? "#fff" : "#111827",
      }}
    >

      {/* Heading */}
      <Box
        sx={{
          maxWidth: 1280,
          mx: "auto",
          mb: { xs: 5, md: 7 },
          px: { xs: 2.5, md: 6 },
        }}
      >
        <Typography sx={{ color: "#f97316", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.22em", textTransform: "uppercase" }}>
          What I can create for you
        </Typography>
        <Typography
          sx={{
            mt: 1.5,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            fontSize: { xs: "2.25rem", sm: "3rem", md: "4rem" },
            lineHeight: 1.05,
          }}
        >
          Art services<span style={{ color: "#f97316" }}>.</span>
        </Typography>
        <Typography sx={{ color: isDark ? "#a3a3a3" : "#6b7280", maxWidth: 620, mt: 2, lineHeight: 1.8, fontSize: { xs: "0.9rem", md: "1rem" } }}>
          Thoughtful, made-to-order artwork for your space, your story, or your next big idea.
        </Typography>
      </Box>

      {/* Service Grid */}
      <Grid
        container
        
        spacing={{ xs: 2, md: 3 }}
        sx={{
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 2.5, md: 6 },
        }}
      >

        {ArtService.map((service, index) => (

          <Grid
            key={service.title}

            size={{
              xs: 6,
              sm: 6,
              md: 3,
            }}
          >

            <Card
              sx={{
                background: isDark ? "#111" : "#fff",
                border: isDark ? "1px solid #ffffff14" : "1px solid #e7e5e4",

                borderRadius: {
                  xs: "20px",
                  md: "28px",
                },

                color: isDark ? "#fff" : "#111827",

                height: "100%",

                boxShadow: isDark ? "0 12px 40px #0003" : "0 12px 40px #2925240a",
                transition: "transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease",

                "&:hover": {
                  borderColor: isDark ? "#f97316" : "#fb923c",
                  transform: "translateY(-6px)",
                  boxShadow: isDark ? "0 24px 60px #0008" : "0 24px 50px #29252418",
                },
              }}
            >

              <CardContent
                sx={{
                  p: {
                    xs: 2,
                    sm: 2.5,
                    md: 4,
                  },
                }}
              >

                {/* Icon */}
                <Box
                  sx={{
                    width: {
                      xs: 52,
                      md: 60,
                    },

                    height: {
                      xs: 52,
                      md: 60,
                    },

                    borderRadius: "18px",
                    backgroundColor: isDark ? "rgba(249,115,22,0.14)" : "rgba(249,115,22,0.1)",
                    color: "#f97316",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    fontSize: {
                      xs: "1.5rem",
                      md: "2rem",
                    },

                    mb: {
                      xs: 2,
                      md: 3,
                    },
                  }}
                >
                  {icons[index]}
                </Box>

                {/* Title */}
                <Typography
                  sx={{
                    fontWeight: "bold",

                    fontSize: {
                      xs: "1rem",
                      sm: "1.2rem",
                      md: "1.6rem",
                    },

                    mb: 2,
                  }}
                >
                  {service.title}
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    color: isDark ? "#9ca3af" : "#6b7280",

                    lineHeight: {
                      xs: 1.6,
                      md: 1.8,
                    },

                    fontSize: {
                      xs: "0.78rem",
                      sm: "0.9rem",
                      md: "1rem",
                    },

                    display: "-webkit-box",

                    WebkitLineClamp: {
                      xs: 4,
                      md: 5,
                    },

                    WebkitBoxOrient: "vertical",

                    overflow: "hidden",
                  }}
                >
                  {service.description}
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

    </Box>
  );
}

export default ArtServices;