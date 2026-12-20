import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActionArea from "@mui/material/CardActionArea";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Monitor,
  Palette,
  Pencil,
} from "lucide-react";
import { useState } from "react";
import ArtService from "../data/artWorks";
import { useGetArtwork } from "../hooks/useArtwork";
import { mapFeaturedArtworks } from "../types/featured.data";
import SEO from "../services/SEO";
import { websiteJsonLdWorkPage } from "../services/JSON-LD";
import Loader from "../layouts/Loader";
import { useTheme as useAppTheme } from "../ThemeContext";
import { useNavigate } from "react-router-dom";
import { getSafeImageUrl } from "../auth/prevent";

const serviceIcons = [Pencil, Palette, Monitor, Lightbulb];
const INITIAL_VISIBLE_ITEMS = 6;

function Works() {
  const { theme } = useAppTheme();
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_ITEMS);
  const { data: artworkData, isLoading: artLoading } = useGetArtwork();
  const isDark = theme === "dark";

  if (artLoading) return <Loader />;

  const artwork = mapFeaturedArtworks(artworkData ?? []);
  const visibleArtworks = artwork.slice(0, visibleCount);
  const pageBackground = isDark ? "#090909" : "#faf8f5";
  const surfaceBackground = isDark ? "#121212" : "#ffffff";
  const borderColor = isDark ? "#292929" : "#e9e3dc";
  const secondaryText = isDark ? "#a3a3a3" : "#6b7280";

  const handleViewArtwork = (slug: string) => {
    navigate(`/work/${slug}`);
  };

  return (
    <>
      <SEO
        title="Artworks | Sachin Artwork"
        description="Browse original paintings, portraits, landscape art and custom artwork by Sachin."
        keywords="Sachin artist, sachinartist, artist,Sachin Artwork, Artworks, Paintings, Canvas Art, Portrait Sketch"
        url="https://sachinartwork.vercel.app/work"
        jsonLd={websiteJsonLdWorkPage}
      />
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          pt: { xs: 10, md: 15 },
          pb: { xs: 7, md: 12 },
          backgroundColor: pageBackground,
          color: isDark ? "#fff" : "#171717",
          transition: "background-color 250ms ease, color 250ms ease",
        }}
      >
        <Box sx={{ maxWidth: 1400, mx: "auto", px: { xs: 2, sm: 3, lg: 6 } }}>
          <Box
            component="header"
            sx={{
              mb: { xs: 6, md: 11 },
              maxWidth: 800,
            }}
          >
            <Typography
              sx={{
                color: "#f97316",
                fontSize: { xs: "0.68rem", sm: "0.75rem" },
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              The artist’s collection
            </Typography>
            <Typography
              component="h1"
              sx={{
                mt: 2,
                fontSize: { xs: "2.5rem", sm: "4rem", md: "5rem" },
                fontWeight: 900,
                letterSpacing: "-0.055em",
                lineHeight: 0.98,
              }}
            >
              Art Works<span style={{ color: "#f97316" }}>.</span>
            </Typography>
            <Typography
              sx={{
                mt: 3,
                maxWidth: 650,
                color: secondaryText,
                fontSize: { xs: "0.92rem", sm: "1.1rem" },
                lineHeight: { xs: 1.7, sm: 1.8 },
              }}
            >
              Explore original portraits, paintings, sketches, and digital
              pieces—each made with a distinct point of view and a love for
              detail.
            </Typography>
          </Box>

          <Box component="section" aria-labelledby="gallery-heading">
            <Box
              sx={{
                mb: 3,
                display: "flex",
                alignItems: { xs: "flex-start", sm: "end" },
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    color: "#f97316",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                  }}
                >
                  Selected pieces
                </Typography>
                <Typography
                  id="gallery-heading"
                  component="h2"
                  sx={{
                    mt: 1,
                    fontSize: { xs: "1.5rem", sm: "2.2rem" },
                    fontWeight: 850,
                    letterSpacing: "-0.04em",
                  }}
                >
                  Browse the collection
                </Typography>
              </Box>
              {artwork.length > 0 && (
                <Typography
                  sx={{
                    flexShrink: 0,
                    color: secondaryText,
                    fontSize: "0.875rem",
                    pb: 0.5,
                  }}
                >
                  {artwork.length} {artwork.length === 1 ? "artwork" : "artworks"}
                </Typography>
              )}
            </Box>

            {artwork.length > 0 ? (
              <Grid container spacing={{ xs: 1.75, sm: 3, lg: 4 }}>
                {visibleArtworks.map((work) => (
                  <Grid key={work.id} size={{ xs: 6, sm: 6, md: 4 }}>
                    <Card
                      elevation={0}
                      sx={{
                        height: "100%",
                        overflow: "hidden",
                        border: "1px solid",
                        borderColor,
                        borderRadius: { xs: 3, sm: 4 },
                        backgroundColor: surfaceBackground,
                        color: isDark ? "#fff" : "#171717",
                        transition:
                          "transform 250ms ease, border-color 250ms ease, box-shadow 250ms ease",
                        "&:hover": {
                          transform: "translateY(-5px)",
                          borderColor: "#f97316",
                          boxShadow: isDark
                            ? "0 22px 50px rgba(0,0,0,.35)"
                            : "0 22px 50px rgba(70,50,30,.12)",
                        },
                      }}
                    >
                      <CardActionArea
                        onClick={() => handleViewArtwork(work.slug)}
                        aria-label={`View ${work.title}`}
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "stretch",
                          "&:hover .work-image": {
                            transform: "scale(1.045)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            width: "100%",
                            aspectRatio: { xs: "1 / 1", sm: "4 / 3" },
                            overflow: "hidden",
                            backgroundColor: isDark ? "#1b1b1b" : "#eee9e2",
                          }}
                        >
                          <Box
                            className="work-image"
                            component="img"
                            src={getSafeImageUrl(work.image) || undefined}
                            alt={work.title}
                            loading="lazy"
                            sx={{
                              display: "block",
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              transition: "transform 450ms ease",
                            }}
                          />
                        </Box>
                        <CardContent
                          sx={{
                            width: "100%",
                            flexGrow: 1,
                            p: { xs: 1.5, sm: 2.5, md: 3 },
                          }}
                        >
                          <Typography
                            sx={{
                              color: "#f97316",
                              fontSize: "0.72rem",
                              fontWeight: 800,
                              letterSpacing: "0.12em",
                              textTransform: "uppercase",
                            }}
                          >
                            {work.category || "Original artwork"}
                          </Typography>
                          <Typography
                            component="h3"
                            sx={{
                              mt: 1,
                              fontSize: { xs: "1rem", sm: "1.4rem" },
                              fontWeight: 800,
                              letterSpacing: "-0.02em",
                            }}
                          >
                            {work.title}
                          </Typography>
                          <Typography
                            sx={{
                              mt: 1.2,
                              color: secondaryText,
                              fontSize: { xs: "0.76rem", sm: "0.9rem" },
                              lineHeight: { xs: 1.55, sm: 1.75 },
                              display: "-webkit-box",
                              WebkitLineClamp: { xs: 2, sm: 3 },
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {work.description}
                          </Typography>
                          <Typography
                            sx={{
                              mt: 2,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.75,
                              color: "#f97316",
                              fontSize: { xs: "0.72rem", sm: "0.85rem" },
                              fontWeight: 700,
                            }}
                          >
                            View artwork <ArrowUpRight size={16} />
                          </Typography>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box
                sx={{
                  px: 3,
                  py: { xs: 8, sm: 10 },
                  textAlign: "center",
                  border: "1px dashed",
                  borderColor,
                  borderRadius: 4,
                  backgroundColor: surfaceBackground,
                }}
              >
                <Typography sx={{ fontSize: "1.2rem", fontWeight: 800 }}>
                  New work is on the easel.
                </Typography>
                <Typography sx={{ mt: 1, color: secondaryText }}>
                  Check back soon to see the latest pieces.
                </Typography>
              </Box>
            )}
            {artwork.length > INITIAL_VISIBLE_ITEMS && (
              <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((currentCount) =>
                      currentCount >= artwork.length
                        ? INITIAL_VISIBLE_ITEMS
                        : Math.min(currentCount * 2, artwork.length),
                    )
                  }
                  aria-expanded={visibleCount > INITIAL_VISIBLE_ITEMS}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-bold transition hover:border-orange-500 hover:bg-orange-500 hover:text-white ${
                    isDark
                      ? "border-white/15 text-white"
                      : "border-gray-300 text-gray-800"
                  }`}
                >
                  {visibleCount >= artwork.length ? "Show less" : "View more"}
                  {visibleCount >= artwork.length ? (
                    <ChevronUp size={17} />
                  ) : (
                    <ChevronDown size={17} />
                  )}
                </button>
              </Box>
            )}
          </Box>

          <Box
            component="section"
            aria-labelledby="art-types-heading"
            sx={{ mt: { xs: 8, md: 15 } }}
          >
            <Box sx={{ mb: 4, maxWidth: 700 }}>
              <Typography
                sx={{
                  color: "#f97316",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                Made in many mediums
              </Typography>
              <Typography
                id="art-types-heading"
                component="h2"
                sx={{
                  mt: 1,
                  fontSize: { xs: "1.8rem", sm: "2.4rem" },
                  fontWeight: 850,
                  letterSpacing: "-0.04em",
                }}
              >
                Art forms and services
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 1.75, sm: 3 }}>
              {ArtService.map((service, index) => {
                const ServiceIcon = serviceIcons[index % serviceIcons.length];

                return (
                  <Grid key={service.id ?? service.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <Card
                      elevation={0}
                      sx={{
                        height: "100%",
                        border: "1px solid",
                        borderColor,
                        borderRadius: 3,
                        backgroundColor: surfaceBackground,
                        color: isDark ? "#fff" : "#171717",
                      }}
                    >
                      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: 2.5,
                            backgroundColor: isDark
                              ? "rgba(249,115,22,.14)"
                              : "rgba(249,115,22,.10)",
                            color: "#f97316",
                          }}
                        >
                          <ServiceIcon size={23} />
                        </Box>
                        <Typography
                          component="h3"
                          sx={{ mt: 2.5, fontSize: "1.15rem", fontWeight: 800 }}
                        >
                          {service.title}
                        </Typography>
                        <Typography
                          sx={{
                            mt: 1,
                            color: secondaryText,
                            fontSize: "0.9rem",
                            lineHeight: 1.7,
                          }}
                        >
                          {service.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Works;
