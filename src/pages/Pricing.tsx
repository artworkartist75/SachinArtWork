import { useState } from "react";
import { Box, Button, Divider, Typography } from "@mui/material";
import SEO from "../services/SEO";
import DialogBox from "../layouts/DialogBox";

const priceSections = [
  {
    id: "graphite",
    title: "CHARCOAL GRAPHITE PENCIL",
    subtitle: "(BLACK & WHITE)",
    color: "#2f4d4d",
    bg: "#d9d2c8",
    rows: [
      { label: "A1 (59.4cm X 84.1cm)", price: "₹ 5,000" },
      { label: "Dual subject", price: "₹ 8,000" },
      { label: "A2 (42cm X 59.4cm)", price: "₹ 3,200" },
      { label: "Dual subject", price: "₹ 4,200" },
      { label: "A3 (29.7cm X 42cm)", price: "₹ 2,200" },
      { label: "Dual subject", price: "₹ 3,200" },
      { label: "A4 (21cm X 29.7cm)", price: "₹ 1,200" },
      { label: "Dual subject", price: "₹ 1,800" },
    ],
    footer: "Mediums: Charcoal / Graphite / Pencil",
  },
  {
    id: "charcoal",
    title: "CHARCOAL PENCIL",
    subtitle: "",
    color: "#2f5d89",
    bg: "#d7e6f0",
    rows: [
      { label: "A2 (42cm X 59.4cm)", price: "₹ 15,000" },
      { label: "Dual subject", price: "₹ 20,000" },
      { label: "A3 (29.7cm X 42cm)", price: "₹ 9,000" },
      { label: "Dual subject", price: "₹ 12,000" },
      { label: "A4 (21cm X 29.7cm)", price: "₹ 5,000" },
    ],
    footer: "Mediums: Charcoal Pencil / Coloured Pencil",
  },
  {
    id: "acrylic",
    title: "ACRYLIC PAINTING",
    subtitle: "(COLOUR)",
    color: "#b75e55",
    bg: "#f0d9d4",
    rows: [
      { label: "A1 (59.4cm X 84.1cm)", price: "₹ 15,000" },
      { label: "Dual subject", price: "₹ 25,000" },
      { label: "A2 (42cm X 59.4cm)", price: "₹ 8,000" },
      { label: "Dual subject", price: "₹ 15,000" },
      { label: "A3 (29.7cm X 42cm)", price: "₹ 5,000" },
      { label: "Dual subject", price: "₹ 9,000" },
      { label: "A4 (21cm X 29.7cm)", price: "₹ 2,500" },
    ],
    footer: "Mediums: Acrylic on Canvas / Paper",
  },
  {
    id: "oil",
    title: "OIL PAINTING",
    subtitle: "(COLOUR)",
    color: "#a26336",
    bg: "#e6d0b6",
    rows: [
      { label: "A1 (59.4cm X 84.1cm)", price: "₹ 15,000" },
      { label: "Dual subject", price: "₹ 25,000" },
      { label: "A2 (42cm X 59.4cm)", price: "₹ 8,000" },
      { label: "Dual subject", price: "₹ 15,000" },
      { label: "A3 (29.7cm X 42cm)", price: "₹ 6,000" },
      { label: "Dual subject", price: "₹ 9,000" },
      { label: "A4 (21cm X 29.7cm)", price: "₹ 3,000" },
    ],
    footer: "Mediums: Oil on Canvas / Board",
  },
  
];

function Pricing() {
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <>
      <SEO
        title="Artwork Pricing | Sachin Artwork"
        description="Explore pricing options for portrait sketches, acrylic paintings, charcoal pencil artwork, and custom commissions."
        keywords="artwork pricing, portrait menu, charcoal pencil price, acrylic painting price, Sachin Artwork"
        url="https://sachinartwork.vercel.app/pricing"
      />

      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          background: "#d8d1c8",
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 10, md: 12 },
          color: "#233128",
        }}
      >
        <Box
          sx={{
            maxWidth: 1220,
            mx: "auto",
            background: "#efe9e2",
            border: "1px solid rgba(0,0,0,0.12)",
            boxShadow: "0 14px 32px rgba(16,24,40,0.08)",
            p: { xs: 1.5, sm: 2, md: 3 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              flexWrap: "wrap",
              mb: 2,
              pb: 1,
            }}
          >
            <Box sx={{ flex: 1, textAlign: "center" }}>
              <Typography
                sx={{
                  fontSize: { xs: "2.2rem", sm: "3rem", md: "5rem" },
                  fontWeight: 900,
                  letterSpacing: "-0.06em",
                  lineHeight: 1,
                  textTransform: "uppercase",
                  fontFamily: '"Arial Black", sans-serif',
                  color: "#1f4d45",
                }}
              >
                PORTRAIT MENU
              </Typography>
            </Box>
          </Box>

          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Typography
              sx={{
                fontSize: { xs: "0.72rem", md: "0.85rem" },
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#3d4d46",
                fontWeight: 700,
              }}
            >
              Portrait • Art • Illustration
            </Typography>
            <Typography
              sx={{
                mt: 1,
                fontSize: { xs: "0.9rem", md: "1.15rem" },
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#2f3d34",
                fontWeight: 700,
              }}
            >
              Handcrafted • Realistic • Original
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                fontFamily: '"Segoe Print", cursive',
                color: "#2d3a2d",
                fontSize: { xs: "1.2rem", md: "2rem" },
                fontStyle: "italic",
              }}
            >
              Your Story • My Art
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.15fr 0.9fr 1.15fr" },
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {priceSections.slice(0, 2).map((section) => (
                <PricePanel key={section.id} section={section} />
              ))}
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <UseMaterialPanel />
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {priceSections.slice(2).map((section) => (
                <PricePanel key={section.id} section={section} />
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              mt: 3,
              background: "linear-gradient(180deg, #dfe8e0 0%, #cddad4 100%)",
              borderRadius: "999px",
              px: 2,
              py: 1.5,
              textAlign: "center",
              border: "1px solid rgba(0,0,0,0.08)",
              textTransform: "uppercase",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "#233128",
            }}
          >
            All artworks will be created on high-quality, professional-grade paper or canvas.
          </Box>

          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Typography
              sx={{
                fontSize: { xs: "1.9rem", md: "2.6rem" },
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#2b382f",
              }}
            >
              Thank You
            </Typography>
            <Typography
              sx={{
                mt: 1,
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#45564d",
              }}
            >
              For supporting my art
            </Typography>
          </Box>

          <Box sx={{ mt: 5, pt: 2 }}>
            <Button
              type="button"
              onClick={() => setTermsOpen(true)}
              sx={{
                display: "block",
                mx: "auto",
                textAlign: "center",
                textDecoration: "none",
                fontSize: { xs: "1.2rem", md: "2rem" },
                fontWeight: 900,
                letterSpacing: "-0.05em",
                textTransform: "uppercase",
                color: "#2c473c",
                fontFamily: '"Arial Black", sans-serif',
                transition: "opacity 0.2s ease",
                "&:hover": { opacity: 0.8 },
              }}
            >
              Terms &amp; Conditions
            </Button>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                mt: 1,
                mb: 3,
              }}
            >
              <Divider sx={{ flex: 1, borderColor: "rgba(44,71,60,0.5)" }} />
              <Typography
                sx={{
                  fontSize: { xs: "0.8rem", md: "1rem" },
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#2c473c",
                  fontWeight: 700,
                }}
              >
                Please Read Carefully
              </Typography>
              <Divider sx={{ flex: 1, borderColor: "rgba(44,71,60,0.5)" }} />
            </Box>
          </Box>
        </Box>
      </Box>

      <DialogBox termsOpen={termsOpen} setTermsOpen={setTermsOpen} />
    </>
  );
}

function PricePanel({ section }: { section: any }) {
  const isPencil = section.id === "graphite" || section.id === "charcoal";
  const isOil = section.id === "oil";
  const isAcrylic = section.id === "acrylic";

  return (
    <Box
      sx={{
        borderRadius: 3,
        background: section.bg,
        border: "1px solid rgba(0,0,0,0.05)",
        overflow: "hidden",
        boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: section.color,
          p: 1.5,
          borderBottom: "1px solid rgba(255,255,255,0.15)",
          color: "#f4efe9",
          minHeight: 62,
        }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.4rem",
            background: "rgba(255,255,255,0.08)",
          }}
        >
          {isPencil ? "✏️" : isOil ? "🖌️" : isAcrylic ? "🎨" : "??"}
        </Box>
        <Typography
          sx={{
            flex: 1,
            textAlign: "center",
            fontWeight: 900,
            letterSpacing: "-0.05em",
            fontSize: { xs: "1.2rem", md: "1.7rem" },
            textTransform: "uppercase",
            lineHeight: 1.1,
          }}
        >
          {section.title}
        </Typography>
        <Box sx={{ width: 18 }} />
      </Box>

      <Box sx={{ p: 1.5 }}>
        {section.rows.map((row: { label: string; price: string }, index: number) => (
          <Box
            key={`${section.id}-${index}`}
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 1.2,
              alignItems: "center",
              background: index % 2 === 0 ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.08)",
              borderRadius: 2,
              px: 1.4,
              py: 1,
              mt: index === 0 ? 0 : 0.8,
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "0.88rem", md: "0.96rem" },
                lineHeight: 1.4,
                color: "#1f2937",
                fontWeight: 600,
              }}
            >
              {row.label}
            </Typography>
            <Typography
              sx={{
                fontWeight: 800,
                color: "#1f2937",
                fontSize: { xs: "1rem", md: "1.15rem" },
              }}
            >
              {row.price}
            </Typography>
          </Box>
        ))}

        <Box
          sx={{
            mt: 1.5,
            textAlign: "center",
            fontSize: "0.8rem",
            color: "#2f3b35",
            fontStyle: "italic",
          }}
        >
          {section.footer}
        </Box>
      </Box>
    </Box>
  );
}

function UseMaterialPanel() {
  return (
    <Box
      sx={{
        background: "#d5e2dd",
        border: "1px solid rgba(0,0,0,0.06)",
        borderRadius: 3,
        p: 2,
        boxShadow: "0 6px 18px rgba(0,0,0,0.04)",
        minHeight: 220,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
        <Typography
          sx={{
            fontWeight: 900,
            letterSpacing: "-0.05em",
            textTransform: "uppercase",
            fontSize: { xs: "1.5rem", md: "2rem" },
            color: "#294039",
          }}
        >
          Use Material
        </Typography>
      </Box>

      <Typography sx={{ color: "#1f2937", fontSize: "0.95rem", lineHeight: 1.75 }}>
        All artworks will be created on high-quality, professional-grade paper or canvas. Premium materials for long-lasting results.
      </Typography>

      <Box
        sx={{
          mt: 3,
          textAlign: "center",
          fontFamily: '"Segoe Print", cursive',
          fontStyle: "italic",
          color: "#314c3d",
          fontSize: { xs: "1.5rem", md: "2.2rem" },
        }}
      >
        Art
        <br />
        Brings
        <br />
        Stories to Life
      </Box>
    </Box>
  );
}

export default Pricing;
