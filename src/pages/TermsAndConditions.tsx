import { Box, Divider, List, ListItem, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { useTheme as useAppTheme } from "../ThemeContext";
import SEO from "../services/SEO";

const sections = [
  {
    title: "Booking & Payment",
    accent: "#e5dcc9",
    icon: "📅",
    items: [
      "A 50% advance payment of the total amount is required to confirm all orders.",
      "The remaining 50% payment will be due before or upon delivery of the artwork.",
    ],
  },
  {
    title: "Cancellation & Refund",
    accent: "#e8c7c2",
    icon: "↩️",
    items: [
      "Cancellations are accepted within [e.g., 24 hours] of receiving the advance payment, and the full advance amount will be refunded in such online.",
      "In case of cancellation after 24 hours, the advance payment will not be refunded as the artist would have commenced work.",
      "No refunds will be issued once the artwork is completed and approved by the client.",
    ],
  },
  {
    title: "Reference Photos & Suitability",
    accent: "#cfdae3",
    icon: "📷",
    items: [
      "The client must provide clear and good quality reference photos for the creation of the portrait or artwork.",
      "Please send reference photos 6262 778 803.",
    ],
  },
  {
    title: "Client's Acceptance",
    accent: "#d5c7dc",
    icon: "🤝",
    items: [
      "By making the advance payment, the client agrees to all these terms and conditions.",
    ],
  },
  {
    title: "Bulk Order Discount",
    accent: "#dcc8a9",
    icon: "🧾",
    items: [
      "For orders of 2 or more artworks, a 10% discount will be applied per artwork.",
    ],
  },
  {
    title: "Delivery Time",
    accent: "#cfe1d9",
    icon: "🚚",
    items: [
      "Small sketching artworks (e.g., A5, A4 in Charcoal/Graphite): Typically 1-2 business days.",
      "Other artworks (larger sizes, different mediums): Generally take 7-10 business days / 2-3 weeks, depending on the size, medium, and level of detail chosen.",
      "The delivery timeline will commence after receipt of the advance payment and confirmation of reference photos.",
      "Local pickup is free. Free delivery within city limits.",
    ],
  },
  {
    title: "Other Notes",
    accent: "#d3e1eb",
    icon: "📦",
    items: [
      "For outstation orders, courier & packaging charges will be extra.",
      "Thank you for supporting my art! Your love & encouragement keeps me speed to create more.",
      "Thank you for choosing handmade art.",
    ],
  },
];

export function TermsAndConditionsContent() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      {sections.map((section) => (
        <Box
          key={section.title}
          sx={{
            borderRadius: 4,
            background: section.accent,
            border: "1px solid rgba(0,0,0,0.08)",
            px: { xs: 2.5, sm: 3 },
            py: { xs: 2.2, sm: 2.6 },
            boxShadow: "0 10px 24px rgba(17, 24, 39, 0.04)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.6, mb: 1.5 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.18)",
                border: "2px solid rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.3rem",
              }}
            >
              {section.icon}
            </Box>
            <Typography
              sx={{
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.04em",
                fontSize: { xs: "1.2rem", sm: "1.8rem" },
                color: "#0f172a",
                fontFamily: "Georgia, Times New Roman, serif",
              }}
            >
              {section.title}
            </Typography>
          </Box>

          <List disablePadding sx={{ pl: 0.5 }}>
            {section.items.map((item, index) => (
              <ListItem key={`${section.title}-${index}`} disableGutters sx={{ py: 0.5, alignItems: "flex-start" }}>
                <ListItemIcon sx={{ minWidth: 28, mt: 0.5, color: "#111827" }}>
                  <Box component="span" sx={{ fontSize: "1.1rem" }}>•</Box>
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        color: "#111827",
                        fontSize: { xs: "0.95rem", sm: "1.05rem" },
                        lineHeight: 1.7,
                        fontWeight: 500,
                      }}
                    >
                      {item}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Box>
      ))}
    </Box>
  );
}

function TermsAndConditions() {
  const { theme } = useAppTheme();
  const isDark = theme === "dark";

  return (
    <>
      <SEO
        title="Terms & Conditions | Sachin Artwork"
        description="Read the booking, payment, cancellation, delivery and commission terms for Sachin Artwork orders."
        keywords="terms and conditions, painting booking terms, artwork payment policy, cancellation policy Sachin Artwork"
        url="https://sachinartwork.vercel.app/terms-and-conditions"
      />

      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          px: { xs: 2, sm: 3, md: 6 },
          py: { xs: 12, md: 16 },
          background: isDark
            ? "linear-gradient(180deg, #0f1111 0%, #141414 100%)"
            : "linear-gradient(180deg, #f8f4ef 0%, #f3efe9 100%)",
          color: isDark ? "#f5f5f4" : "#1f2937",
        }}
      >
        <Box sx={{ maxWidth: 1100, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
            <Box
              sx={{
                display: "inline-block",
                background: "linear-gradient(180deg, #5b7c67 0%, #3f5a4d 100%)",
                px: { xs: 3, sm: 5 },
                py: 1.5,
                borderRadius: "999px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                transform: "skewX(-8deg)",
              }}
            >
              <Typography
                sx={{
                  transform: "skewX(8deg)",
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                  fontSize: { xs: "2.1rem", sm: "3rem", md: "4rem" },
                  color: "#f3efe7",
                  fontFamily: "Georgia, Times New Roman, serif",
                }}
              >
                TERMS &amp; CONDITIONS
              </Typography>
            </Box>

            <Box
              sx={{
                mt: 2,
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
                color: isDark ? "#d6d3d1" : "#334155",
                fontSize: { xs: "0.95rem", sm: "1.2rem" },
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                fontWeight: 700,
              }}
            >
              <Divider flexItem sx={{ borderColor: isDark ? "#8a8a8a" : "#444", width: 90 }} />
              <Typography sx={{ fontSize: "inherit", letterSpacing: "0.16em" }}>Please Read Carefully</Typography>
              <Divider flexItem sx={{ borderColor: isDark ? "#8a8a8a" : "#444", width: 90 }} />
            </Box>
          </Box>

          <TermsAndConditionsContent />

          <Box sx={{ mt: 5, textAlign: "center" }}>
            <Typography
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
                fontFamily: "Georgia, Times New Roman, serif",
                fontStyle: "italic",
                fontSize: { xs: "1.25rem", sm: "2rem" },
                color: isDark ? "#f5f5f4" : "#1f2937",
              }}
            >
              <span>Art</span>
              <span style={{ opacity: 0.75 }}>•</span>
              <span>Passion</span>
              <span style={{ opacity: 0.75 }}>•</span>
              <span>You</span>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default TermsAndConditions;
