import {
  ArrowLeft,
  ArrowUpRight,
  ImageOff,
} from "lucide-react";
import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Zoom } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/zoom";
import { useGetArtworkBySlug } from "../hooks/useArtwork";
import Loader from "../layouts/Loader";
import { mapFeaturedArtwork } from "../types/featured.data";
import { useTheme as useAppTheme } from "../ThemeContext";
import Review from "../components/review";
import { getSafeImageUrl } from "../auth/prevent";

const ArtworkDetail = () => {
  const { theme } = useAppTheme();
  const isDark = theme === "dark";
  const { slug } = useParams();
  const {
    data: artworkData,
    isLoading,
    isError,
  } = useGetArtworkBySlug(slug || "");

  if (isLoading) return <Loader />;

  const pageBackground = isDark ? "#090909" : "#faf8f5";
  const cardBackground = isDark ? "#121212" : "#ffffff";
  const borderColor = isDark ? "#292929" : "#e9e3dc";
  const secondaryText = isDark ? "#a3a3a3" : "#6b7280";

  if (isError || !artworkData) {
    return (
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          px: 2,
          pt: 10,
          pb: 6,
          bgcolor: pageBackground,
          color: isDark ? "#fff" : "#171717",
        }}
      >
        <Box sx={{ maxWidth: 480, textAlign: "center" }}>
          <Typography
            component="h1"
            sx={{ fontSize: "1.75rem", fontWeight: 850 }}
          >
            Artwork not found
          </Typography>
          <Typography sx={{ mt: 1, color: secondaryText, lineHeight: 1.7 }}>
            This artwork may have been removed or the link may be incorrect.
          </Typography>
          <Button
            component={Link}
            to="/work"
            startIcon={<ArrowLeft size={17} />}
            sx={{
              mt: 3,
              borderRadius: 2,
              color: "#f97316",
              fontWeight: 700,
              textTransform: "none",
            }}
          >
            Back to artworks
          </Button>
        </Box>
      </Box>
    );
  }

  const artwork = mapFeaturedArtwork(artworkData);
  const images = (
    artwork.images?.length > 0
      ? artwork.images
      : artwork.image
        ? [{ url: artwork.image }]
        : []
  ).filter((image: { url?: string }) => Boolean(image?.url));

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        pt: { xs: 10, md: 13 },
        pb: { xs: 7, md: 10 },
        bgcolor: pageBackground,
        color: isDark ? "#fff" : "#171717",
        transition: "background-color 250ms ease, color 250ms ease",
      }}
    >
      <Box sx={{ maxWidth: 1320, mx: "auto", px: { xs: 2, sm: 3, lg: 5 } }}>
        <Button
          component={Link}
          to="/work"
          startIcon={<ArrowLeft size={17} />}
          sx={{
            mb: { xs: 2.5, md: 4 },
            px: 0,
            color: secondaryText,
            fontWeight: 650,
            textTransform: "none",
            "&:hover": { color: "#f97316", bgcolor: "transparent" },
          }}
        >
          All artworks
        </Button>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 1.15fr) minmax(340px, .85fr)",
            },
            gap: { xs: 3, md: 6 },
            alignItems: "start",
          }}
        >
          <Box
            sx={{
              minWidth: 0,
              p: { xs: 1, sm: 1.5 },
              borderRadius: { xs: 3, md: 5 },
              overflow: "hidden",
              bgcolor: cardBackground,
              border: "1px solid",
              borderColor,
              boxShadow: isDark
                ? "0 24px 70px rgba(0,0,0,.35)"
                : "0 24px 70px rgba(55,38,21,.10)",
              "& .swiper-button-next, & .swiper-button-prev": {
                color: "#f97316",
                "&::after": { fontSize: { xs: 22, sm: 28 }, fontWeight: 800 },
              },
              "& .swiper-pagination-bullet-active": {
                bgcolor: "#f97316",
              },
            }}
          >
            {images.length > 0 ? (
              <Swiper
                modules={[Navigation, Pagination, Zoom]}
                navigation={images.length > 1}
                pagination={images.length > 1 ? { clickable: true } : false}
                zoom={{ maxRatio: 2 }}
                loop={images.length > 1}
                slidesPerView={1}
                aria-label={`${artwork.title} image gallery`}
              >
                {images.map((image: { _id?: string; url: string }, index: number) => (
                  <SwiperSlide key={image._id || `${image.url}-${index}`}>
                    <Box
                      className="swiper-zoom-container"
                      sx={{
                        height: { xs: "min(58svh, 520px)", md: 680 },
                        minHeight: { xs: 300, sm: 420 },
                        borderRadius: { xs: 2.5, sm: 4 },
                        overflow: "hidden",
                        bgcolor: isDark ? "#0b0b0b" : "#f3f0eb",
                      }}
                    >
                      <Box
                        component="img"
                        src={getSafeImageUrl(image.url) || undefined}
                        alt={`${artwork.title}, image ${index + 1}`}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          transition: "transform .4s ease",
                        }}
                      />
                    </Box>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <Box
                sx={{
                  minHeight: { xs: 300, sm: 420 },
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 3,
                  bgcolor: isDark ? "#0b0b0b" : "#f3f0eb",
                  color: secondaryText,
                }}
              >
                <Stack sx={{ alignItems: "center", gap: 1 }}>
                  <ImageOff size={28} />
                  <Typography variant="body2">Image unavailable</Typography>
                </Stack>
              </Box>
            )}
          </Box>

          <Box sx={{ minWidth: 0, py: { xs: 1, md: 2 } }}>
            <Typography
              sx={{
                color: "#f97316",
                fontSize: "0.72rem",
                fontWeight: 800,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Original artwork
            </Typography>
            <Typography
              component="h1"
              sx={{
                mt: 1.5,
                fontSize: { xs: "2.35rem", sm: "3rem", md: "3.7rem" },
                lineHeight: 1.04,
                fontWeight: 900,
                letterSpacing: "-.05em",
                overflowWrap: "anywhere",
              }}
            >
              {artwork.title}
            </Typography>

            <Stack
              direction="row"
              sx={{ mt: 2.5, display: "flex", gap: 1, flexWrap: "wrap" }}
            >
              {artwork.category && (
                <Chip
                  label={artwork.category}
                  sx={{
                    fontWeight: 700,
                    bgcolor: "rgba(249,115,22,.12)",
                    color: isDark ? "#ffad72" : "#c2410c",
                    borderRadius: 2,
                  }}
                />
              )}
              {artwork.tags?.map((tag: string) => (
                <Chip
                  key={tag}
                  label={tag}
                  variant="outlined"
                  sx={{
                    borderColor,
                    color: isDark ? "#ddd" : "#555",
                    borderRadius: 2,
                  }}
                />
              ))}
            </Stack>

            <Typography
              sx={{
                mt: 3,
                color: isDark ? "#c4c4c4" : "#666",
                whiteSpace: "pre-line",
                lineHeight: 1.85,
                fontSize: { xs: ".96rem", md: "1.05rem" },
              }}
            >
              {artwork.description ||
                "A unique artwork, thoughtfully created with care and attention to detail."}
            </Typography>

            <Box
              sx={{
                mt: 3.5,
                p: { xs: 2, sm: 2.5 },
                borderRadius: 3.5,
                bgcolor: cardBackground,
                border: "1px solid",
                borderColor,
              }}
            >
              <Typography sx={{ mb: 1, fontWeight: 850 }}>
                Artwork details
              </Typography>
              <Stack spacing={0}>
                <DetailRow
                  label="Medium"
                  value={artwork.medium || "Not specified"}
                  isDark={isDark}
                />
                <DetailRow
                  label="Year"
                  value={artwork.yearCreated || "—"}
                  isDark={isDark}
                />
                <DetailRow
                  label="Availability"
                  value={artwork.status || "Available"}
                  isDark={isDark}
                />
                {artwork.isForSale && (
                  <DetailRow
                    label="Price"
                    value={`₹${artwork.price}`}
                    isDark={isDark}
                    emphasize
                  />
                )}
              </Stack>
            </Box>

            <Button
              component={Link}
              to="/contact"
              variant="contained"
              endIcon={<ArrowUpRight size={17} />}
              sx={{
                mt: 2.5,
                minHeight: 48,
                px: 2.5,
                borderRadius: 2.5,
                bgcolor: "#f97316",
                fontWeight: 750,
                textTransform: "none",
                boxShadow: "0 10px 24px rgba(249,115,22,.2)",
                "&:hover": { bgcolor: "#ea580c" },
              }}
            >
              Ask about this artwork
            </Button>
          </Box>
        </Box>

        <Divider
          sx={{
            my: { xs: 6, md: 9 },
            borderColor: isDark ? "#262626" : "#e8e1d8",
          }}
        />
        <Review />
      </Box>
    </Box>
  );
};

const DetailRow = ({
  label,
  value,
  isDark,
  emphasize = false,
}: {
  label: string;
  value: string | number;
  isDark: boolean;
  emphasize?: boolean;
}) => (
  <Stack
    direction="row"
    sx={{
      justifyContent: "space-between",
      alignItems: "baseline",
      gap: 2,
      py: 1.2,
      borderBottom: "1px solid",
      borderColor: isDark ? "#292929" : "#eee7df",
      "&:last-of-type": { borderBottom: 0 },
    }}
  >
    <Typography sx={{ color: isDark ? "#a3a3a3" : "#71717a" }}>
      {label}
    </Typography>
    <Typography
      sx={{
        textAlign: "right",
        fontWeight: emphasize ? 800 : 600,
        color: emphasize ? "#f97316" : isDark ? "#fff" : "#111",
      }}
    >
      {value}
    </Typography>
  </Stack>
);

export default ArtworkDetail;
